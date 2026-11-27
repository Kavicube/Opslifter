# OpsLifter website forms → Microsoft 365 (for Siva S / M365 admin)

The website forms (Book a demo, Contact) send to **opslifter@cubesimple.com** (the Ops Lifter group).
Sending through GoDaddy's mail server doesn't arrive, so the form script now sends through
**Microsoft Graph** (HTTPS) as a CubeSimple mailbox. Please set up:

## 1. Sender mailbox
- Create a **shared mailbox** `no-reply@cubesimple.com` (no licence needed), or pick an existing one.

## 2. App registration (Entra ID → App registrations → New registration)
- Name: `OpsLifter website mailer` · Single tenant · no redirect URI.
- **API permissions** → Add → Microsoft Graph → **Application permissions** → `Mail.Send` → **Grant admin consent**.
- **Certificates & secrets** → New client secret (e.g. 24 months). Copy the **Value**.

## 3. Limit the app to that one mailbox (recommended)
`Mail.Send` would otherwise allow sending as anyone. In Exchange Online PowerShell:
```powershell
New-DistributionGroup -Name "OpsLifter Mailer Senders" -Alias opslifter-mailer-senders -Type Security
Add-DistributionGroupMember -Identity opslifter-mailer-senders -Member no-reply@cubesimple.com
New-ApplicationAccessPolicy -AppId <CLIENT-ID> -PolicyScopeGroupId opslifter-mailer-senders@cubesimple.com `
  -AccessRight RestrictAccess -Description "OpsLifter website mailer: only no-reply@cubesimple.com"
Test-ApplicationAccessPolicy -AppId <CLIENT-ID> -Identity no-reply@cubesimple.com   # → Granted
```

## 4. The Ops Lifter group must accept the mail
- "Allow external senders to email this group" is already on (fine either way — this sender is internal).
- So members get each request in their own inbox: group settings → "Send copies of group conversations and events to group members", or each member clicks **Follow in inbox**.

## 5. Hand over (securely — not by plain email/chat)
Tenant ID · Client ID · Client secret value · Sender address → put into
`opslifter-mail-config.php` (template: `server/opslifter-mail-config.example.php`) and upload it to
the GoDaddy home folder `/home/<cpanel-user>/` (next to `public_html`, never inside it).

Every request is also logged in `/home/<cpanel-user>/opslifter-demo-requests.log` with `graph` / `mail()` and `sent` / `FAILED <reason>`.
