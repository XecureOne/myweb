# Leads Worker

Receives the website's **contact** and **booking** forms and emails each one to `support@xecureone.com`
(change `TO_ADDRESS` in `wrangler.toml` for another inbox),
with the visitor's address as Reply-To so you can answer straight from your inbox.

- Runs on Cloudflare Workers at `forms.xecureone.com` (free plan is plenty).
- Sends through the company's **Microsoft 365** (Microsoft Graph), from a `forms@xecureone.com` mailbox:
  no new mail provider, no DNS changes. (Cloudflare Email Routing was ruled out: it would replace the
  domain's Microsoft 365 MX records and break company email.)
- Accepts requests only from `xecureone.com`; validates every field; blocks email header injection;
  10 KB size limit; hidden bot trap; optional Cloudflare Turnstile spam check.
- Until it is deployed, the website opens the visitor's email app with the form filled in, so no lead is lost.

## One-time setup (about 20 minutes, in Microsoft 365 and Cloudflare)

1. **Microsoft 365 (admin centre + Entra ID):**
   1. Create a **shared mailbox** `forms@xecureone.com` (Exchange admin centre → Recipients → Mailboxes → Add a shared mailbox). Shared mailboxes need no licence.
   2. Entra ID → App registrations → **New registration**, name `xecureone-leads`, single tenant.
      Note the **Directory (tenant) ID** and **Application (client) ID**.
   3. In that app: API permissions → Add → Microsoft Graph → **Application permissions** → `Mail.Send` →
      **Grant admin consent**.
   4. **Limit it to the forms mailbox only** (otherwise the app could send as anyone in the company).
      In Exchange Online PowerShell:
      ```powershell
      New-ApplicationAccessPolicy -AppId <client-id> -PolicyScopeGroupId forms@xecureone.com -AccessRight RestrictAccess -Description "Leads Worker sends only as forms@"
      ```
   5. Certificates & secrets → **New client secret** (24 months). Copy the value once; it's shown only once.
2. **Deploy:** from this folder:
   ```bash
   npx wrangler login
   npx wrangler secret put MS_TENANT_ID
   npx wrangler secret put MS_CLIENT_ID
   npx wrangler secret put MS_CLIENT_SECRET
   npx wrangler deploy
   ```
   Paste each value when asked; they're stored encrypted in Cloudflare, never in this repo.
3. **Point the site at it:** in GitHub → XecureOne/myweb → Settings → Secrets and variables → Actions →
   **Variables**, add `VITE_LEADS_ENDPOINT` = `https://forms.xecureone.com`. The next deploy uses it.
4. **Optional spam check (recommended once live):** Cloudflare → Turnstile → add a widget for
   xecureone.com. Put the **site key** in a GitHub variable `VITE_TURNSTILE_SITE_KEY`, and the **secret key** in the Worker:
   ```bash
   npx wrangler secret put TURNSTILE_SECRET
   ```

## Tests

```bash
npm test
```
