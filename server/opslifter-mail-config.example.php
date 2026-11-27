<?php
// Microsoft 365 settings for the OpsLifter website forms.
// 1. Copy this file to opslifter-mail-config.php and fill in the 4 values from Siva S.
// 2. Upload it to the CubeSimple GoDaddy hosting in the HOME folder (/home/<cpanel-user>/),
//    i.e. next to public_html — NOT inside public_html, so it can never be opened from the web.
// 3. Keep it out of email/chat/Git: it contains a secret.
return [
  'tenant_id'     => '',   // Directory (tenant) ID of CubeSimple's Microsoft 365
  'client_id'     => '',   // Application (client) ID of the "OpsLifter website mailer" app
  'client_secret' => '',   // Client secret VALUE (not the secret ID)
  'sender'        => 'no-reply@cubesimple.com',   // mailbox the app may send from
];
