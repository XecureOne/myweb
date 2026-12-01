import { formatLead, handle } from "./handler.js";

export default {
  async fetch(request, env) {
    return handle(request, env, {
      send: (lead) => sendEmail(env, lead),
      verifyTurnstile: (token, ip) => verifyTurnstile(env.TURNSTILE_SECRET, token, ip),
    });
  },
};

// xecureone.com mail is on Microsoft 365, so leads are sent through Microsoft Graph from the company's own
// mailbox: no new mail provider and no DNS changes. Setup is in README.md.
let cachedToken = { value: "", expires: 0 };

async function graphToken(env) {
  if (cachedToken.value && Date.now() < cachedToken.expires) return cachedToken.value;
  const body = new URLSearchParams({
    client_id: env.MS_CLIENT_ID,
    client_secret: env.MS_CLIENT_SECRET,
    scope: "https://graph.microsoft.com/.default",
    grant_type: "client_credentials",
  });
  const res = await fetch(`https://login.microsoftonline.com/${env.MS_TENANT_ID}/oauth2/v2.0/token`, {
    method: "POST",
    body,
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  const data = await res.json();
  cachedToken = { value: data.access_token, expires: Date.now() + (data.expires_in - 120) * 1000 };
  return cachedToken.value;
}

async function sendEmail(env, lead) {
  const { subject, text } = formatLead(lead);
  const token = await graphToken(env);
  const res = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(env.FROM_ADDRESS)}/sendMail`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: {
        subject,
        body: { contentType: "Text", content: text },
        toRecipients: [{ emailAddress: { address: env.TO_ADDRESS } }],
        replyTo: [{ emailAddress: { address: lead.fields.email, name: lead.fields.name } }],
      },
      saveToSentItems: false,
    }),
  });
  if (!res.ok) throw new Error(`sendMail ${res.status}`);
}

async function verifyTurnstile(secret, token, ip) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  return data.success === true;
}
