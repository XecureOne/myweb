// Receives contact, booking and sign-up requests from xecureone.com and turns them into an email.
// Kept free of Cloudflare-only imports so it can be tested with plain Node (see handler.test.js).

export const MAX_BODY = 10_000; // bytes
const LIMITS = {
  name: 100,
  email: 200,
  company: 100,
  institution: 150,
  product: 50,
  location: 100,
  purpose: 100,
  when: 100,
  message: 4000,
};
const REQUIRED = {
  contact: ["name", "email", "message"],
  booking: ["name", "email", "purpose", "when"],
  newsletter: ["email"],
  early_access: ["name", "email"],
  notify: ["email", "product"],
  training: ["name", "email", "institution"],
};
// Products people can ask to hear about. Anything else is refused, so the subject line can't be abused.
const NOTIFY_PRODUCTS = ["CompliancePal", "New products"];
const LABELS = {
  name: "Name",
  email: "Email",
  company: "Company",
  institution: "College or company",
  product: "Product",
  location: "Location",
  purpose: "Purpose",
  when: "Preferred time",
  message: "Message",
};
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/;

/**
 * @param {Request} request
 * @param {{ALLOWED_ORIGINS: string, TURNSTILE_SECRET?: string}} env
 * @param {{send: (lead: {kind: string, fields: Record<string,string>}) => Promise<void>,
 *          verifyTurnstile?: (token: string, ip: string) => Promise<boolean>}} deps
 */
export async function handle(request, env, deps) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const cors = allowed.includes(origin)
    ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
    : { Vary: "Origin" };

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: allowed.includes(origin) ? 204 : 403,
      headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" },
    });
  }
  const reply = (status, body) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

  if (request.method !== "POST") return reply(405, { error: "Method not allowed" });
  if (!allowed.includes(origin)) return reply(403, { error: "Forbidden" });

  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > MAX_BODY) return reply(413, { error: "Too large" });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "Too large" });

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, { error: "Please check the form and try again." });
  }
  const kind = data?.kind;
  if (!(kind in REQUIRED) || typeof data.fields !== "object" || data.fields === null) {
    return reply(400, { error: "Please check the form and try again." });
  }

  // Bots fill in the hidden "website" field; pretend it worked and drop it.
  if (typeof data.fields.website === "string" && data.fields.website.trim()) return reply(200, { ok: true });

  const fields = {};
  for (const [key, limit] of Object.entries(LIMITS)) {
    const value = data.fields[key];
    if (value === undefined || value === null || value === "") continue;
    if (typeof value !== "string") return reply(400, { error: `${LABELS[key]} is not valid.` });
    const clean = value.replace(/\r\n?/g, "\n").trim();
    if (clean.length > limit) return reply(400, { error: `${LABELS[key]} is too long (max ${limit} characters).` });
    // Only the message may have line breaks; everything else goes into single-line email headers or rows.
    if (key !== "message" && /[\n\u0000-\u001f]/.test(clean)) return reply(400, { error: `${LABELS[key]} is not valid.` });
    fields[key] = clean;
  }
  for (const key of REQUIRED[kind]) {
    if (!fields[key]) return reply(400, { error: `Please fill in ${LABELS[key].toLowerCase()}.` });
  }
  if (!EMAIL_RE.test(fields.email)) return reply(400, { error: "Please enter a valid email address." });
  if (kind === "notify" && !NOTIFY_PRODUCTS.includes(fields.product)) {
    return reply(400, { error: "Please check the form and try again." });
  }

  if (env.TURNSTILE_SECRET) {
    const token = typeof data.turnstileToken === "string" ? data.turnstileToken : "";
    const ip = request.headers.get("CF-Connecting-IP") || "";
    const ok = token && deps.verifyTurnstile ? await deps.verifyTurnstile(token, ip) : false;
    if (!ok) return reply(400, { error: "Please complete the spam check and try again." });
  }

  try {
    await deps.send({ kind, fields });
  } catch {
    return reply(502, { error: "Couldn't send right now." });
  }
  return reply(200, { ok: true });
}

/** The plain-text email body and subject for a lead. */
export function formatLead({ kind, fields }) {
  // Each kind gets its own subject line, so the shared inbox (support@xecureone.com) can filter them.
  const subjects = {
    contact: `Website enquiry: ${fields.name}`,
    booking: `Consultation request: ${fields.name}`,
    newsletter: `Newsletter sign-up: ${fields.email}`,
    early_access: `VaptPal early access: ${fields.name}`,
    notify: `Notify me: ${fields.product}: ${fields.email}`,
    training: `Training enquiry: ${fields.institution}`,
  };
  const subject = subjects[kind];
  const lines = Object.keys(LABELS)
    .filter((k) => fields[k] && k !== "message")
    .map((k) => `${LABELS[k]}: ${fields[k]}`);
  if (fields.message) lines.push("", "Message:", fields.message);
  lines.push("", "Reply to this email to answer them directly.");
  return { subject, text: lines.join("\n") };
}
