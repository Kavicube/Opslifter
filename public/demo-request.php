<?php
// OpsLifter "Request a demo" form handler — runs on the GoDaddy (cPanel) hosting.
// Emails each request to the address below. Change TO_EMAIL to send requests elsewhere.
// A backup log is written outside the web folder: /home/<cpanel-user>/opslifter-demo-requests.log
const TO_EMAIL   = 'opslifter@cubesimple.com';
const FROM_EMAIL = 'no-reply@opslifter.com';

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
$subject = 'OpsLifter ' . (stripos($source, 'Contact') === 0 ? 'contact request' : 'demo request') . ': ' . $clean($company);
$body = "New demo request from opslifter.com\n\n"
      . "Form:      $source\nName:      $name\nEmail:     $email\nCompany:   $company\nRole:      $role\nEmployees: $size\n\nMessage:\n$message\n\n"
      . "Sent: " . gmdate('Y-m-d H:i') . " UTC · IP " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";
$headers = "From: OpsLifter website <" . FROM_EMAIL . ">\r\nReply-To: " . $clean($name) . " <" . $clean($email) . ">\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$ok = @mail(TO_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM_EMAIL);
@file_put_contents(__DIR__ . '/../../opslifter-demo-requests.log', gmdate('c') . "\t$source\t$name\t$email\t$company\t" . ($ok ? 'sent' : 'FAILED') . "\n", FILE_APPEND);
if (!$ok) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Sorry, we could not send your request. Please email ' . TO_EMAIL . '.']); exit; }
echo json_encode(['ok'=>true]);
