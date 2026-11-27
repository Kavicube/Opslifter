<?php
// OpsLifter form handler (Book a demo / Contact) — runs on the GoDaddy (cPanel) hosting.
// Sends each request to TO_EMAIL through Microsoft 365 (Microsoft Graph "sendMail"), so the email
// is sent by CubeSimple's own Microsoft 365 and lands reliably in the Ops Lifter group.
//
// Microsoft 365 settings live OUTSIDE the web folder, in /home/<cpanel-user>/opslifter-mail-config.php
// (copy server/opslifter-mail-config.example.php, fill it in, upload it next to public_html).
// If that file is missing, it falls back to the server's own mail() as before.
// A backup log is written outside the web folder: /home/<cpanel-user>/opslifter-demo-requests.log
const TO_EMAIL   = 'opslifter@cubesimple.com';
const FROM_EMAIL = 'no-reply@opslifter.com';   // only used by the mail() fallback

header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false,'error'=>'Method not allowed']); exit; }

function field($k, $max) { return trim(mb_substr(strip_tags((string)($_POST[$k] ?? '')), 0, $max)); }
$name = field('name', 120); $email = field('email', 160); $company = field('company', 160);
$role = field('role', 120); $size = field('size', 60); $message = field('message', 3000);
$source = field('source', 80) ?: 'Website form';

// Spam checks: hidden "website" field must stay empty; form must take at least 3 seconds.
if (field('website', 200) !== '' || (time() - (int)($_POST['t'] ?? 0)) < 3) { echo json_encode(['ok'=>true]); exit; }
if ($name === '' || $company === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Please fill in your name, a valid work email and your company.']); exit;
}
$clean = fn($s) => str_replace(["\r","\n"], ' ', $s);   // no header injection
$isContact = stripos($source, 'Contact') === 0;
$subject = 'OpsLifter ' . ($isContact ? 'contact request' : 'demo request') . ': ' . $clean($company);
$body = 'New ' . ($isContact ? 'contact request' : 'demo request') . " from opslifter.com\n\n"
      . "Form:      $source\nName:      $name\nEmail:     $email\nCompany:   $company\nRole:      $role\nEmployees: $size\n\nMessage:\n$message\n\n"
      . "Sent: " . gmdate('Y-m-d H:i') . " UTC · IP " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";

$cfgFile = __DIR__ . '/../../opslifter-mail-config.php';
$cfg = is_file($cfgFile) ? (include $cfgFile) : null;
$via = 'mail()'; $err = '';

if (is_array($cfg) && !empty($cfg['tenant_id']) && !empty($cfg['client_id']) && !empty($cfg['client_secret']) && !empty($cfg['sender'])) {
  $via = 'graph';
  $ok = graph_send($cfg, TO_EMAIL, $subject, $body, $email, $name, $err);
} else {
  $headers = "From: OpsLifter website <" . FROM_EMAIL . ">\r\nReply-To: " . $clean($name) . " <" . $clean($email) . ">\r\nContent-Type: text/plain; charset=UTF-8\r\n";
  $ok = @mail(TO_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM_EMAIL);
}

@file_put_contents(__DIR__ . '/../../opslifter-demo-requests.log',
  gmdate('c') . "\t$via\t$source\t$name\t$email\t$company\t" . ($ok ? 'sent' : 'FAILED ' . $err) . "\n", FILE_APPEND);
if (!$ok) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Sorry, we could not send your request. Please email ' . TO_EMAIL . '.']); exit; }
echo json_encode(['ok'=>true]);

// --- Microsoft Graph: app-only token, then POST /users/{sender}/sendMail (HTTP 202 = accepted) ---
function http_post($url, $body, $headers, &$code) {
  $ch = curl_init($url);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => $headers,
    CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_CONNECTTIMEOUT => 10]);
  $res = curl_exec($ch);
  $code = $res === false ? 0 : curl_getinfo($ch, CURLINFO_HTTP_CODE);
  if ($res === false) $res = 'curl: ' . curl_error($ch);
  curl_close($ch);
  return $res;
}

function graph_send($cfg, $to, $subject, $text, $replyEmail, $replyName, &$err) {
  $login = rtrim($cfg['login_base'] ?? 'https://login.microsoftonline.com', '/');
  $graph = rtrim($cfg['graph_base'] ?? 'https://graph.microsoft.com', '/');
  $tok = http_post("$login/" . rawurlencode($cfg['tenant_id']) . '/oauth2/v2.0/token', http_build_query([
    'client_id' => $cfg['client_id'], 'client_secret' => $cfg['client_secret'],
    'scope' => 'https://graph.microsoft.com/.default', 'grant_type' => 'client_credentials',
  ]), ['Content-Type: application/x-www-form-urlencoded'], $code);
  $t = json_decode($tok, true);
  if ($code !== 200 || empty($t['access_token'])) { $err = "token $code " . substr((string)$tok, 0, 200); return false; }

  $msg = ['message' => [
      'subject' => $subject,
      'body' => ['contentType' => 'Text', 'content' => $text],
      'toRecipients' => [['emailAddress' => ['address' => $to]]],
      'replyTo' => [['emailAddress' => ['address' => $replyEmail, 'name' => $replyName]]],
    ], 'saveToSentItems' => false];
  $res = http_post("$graph/v1.0/users/" . rawurlencode($cfg['sender']) . '/sendMail', json_encode($msg),
    ['Authorization: Bearer ' . $t['access_token'], 'Content-Type: application/json'], $code);
  if ($code !== 202) { $err = "sendMail $code " . substr((string)$res, 0, 200); return false; }
  return true;
}
