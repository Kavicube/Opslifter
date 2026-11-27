# opslifter.com

The OpsLifter website: Next.js (React) exported as a static site and hosted on GoDaddy at **https://opslifter.com**.

## Run it on your laptop

Needs Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Demo videos are not in Git. To see them locally, copy the three `.mp4` files from the server's `media` folder (or a teammate) into `public/media/`.

## How we work (3 people)

1. **Get the latest code:** `git checkout main` then `git pull`.
2. **Make a branch for your change:** `git checkout -b yourname/short-description` (for example `kavi/pricing-text`).
3. **Commit small, clear changes:** `git add .` then `git commit -m "Update pricing text"`.
4. **Push and open a Pull Request:** `git push -u origin yourname/short-description`, then click **Compare & pull request** on GitHub.
5. **Review:** one teammate checks it. GitHub builds the site on every PR. A red ❌ means the build failed: fix it before merging.
6. **Merge into `main`:** when merged, GitHub builds and uploads the site to GoDaddy automatically (about 2–3 minutes). Check the **Actions** tab, then open opslifter.com with Ctrl+Shift+R.

Rules: never push straight to `main`; pull `main` before starting; one change per branch; ask before editing the same file as someone else.

## Where things are

| What | Where |
|---|---|
| Page text, pricing, FAQ, videos list | `data/*.json` |
| Pages | `app/` |
| Sections and parts | `components/` |
| Images and logos | `public/brand`, `public/screens`, `public/thumbs` |
| Form email handler (PHP on GoDaddy) | `public/demo-request.php` |
| Apache settings (https, caching) | `public/.htaccess` |
| Microsoft 365 mailer (not in use yet) | `server/` |
| Auto build and deploy | `.github/workflows/deploy.yml` |

## Deployment setup (one time, done by the repo admin)

1. **cPanel → FTP Accounts → Create FTP account**: username `deploy`, directory `public_html/opslifter.com`, strong password.
2. **GitHub repo → Settings → Secrets and variables → Actions → New repository secret**, add:
   - `FTP_SERVER`: the FTP server shown in cPanel (for example `ftp.opslifter.com`)
   - `FTP_USERNAME`: the full FTP username (for example `deploy@opslifter.com`)
   - `FTP_PASSWORD`: its password
3. **Settings → Branches → Add rule** for `main`: require a pull request and 1 approval, and require the **build** check to pass.
4. Run it once: **Actions → Build and deploy → Run workflow**.

The deploy never touches `media/*.mp4`, `.well-known` or `cgi-bin` on the server. Never commit passwords, FTP details or `server/opslifter-mail-config.php`.
