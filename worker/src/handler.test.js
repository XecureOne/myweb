import { test } from "node:test";
import assert from "node:assert/strict";
import { formatLead, handle, MAX_BODY } from "./handler.js";

const ORIGIN = "https://xecureone.com";
const env = { ALLOWED_ORIGINS: `${ORIGIN},https://www.xecureone.com` };

function req(body, { origin = ORIGIN, method = "POST" } = {}) {
  return new Request("https://forms.xecureone.com/", {
    method,
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
  });
}
function deps() {
  const sent = [];
  return { sent, send: async (lead) => void sent.push(lead), verifyTurnstile: async (t) => t === "good" };
}
const contact = { kind: "contact", fields: { name: "Asha", email: "asha@example.com", message: "Need a pentest.\nThanks" } };

test("sends a valid contact request", async () => {
  const d = deps();
  const res = await handle(req(contact), env, d);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  assert.equal(d.sent.length, 1);
  assert.equal(d.sent[0].fields.message, "Need a pentest.\nThanks");
});

test("sends a valid booking request", async () => {
  const d = deps();
  const booking = { kind: "booking", fields: { name: "Asha", email: "asha@example.com", purpose: "Explore Service", when: "3 Dec 2026, 11:00 am IST" } };
  assert.equal((await handle(req(booking), env, d)).status, 200);
  assert.equal(d.sent.length, 1);
});

test("refuses other websites", async () => {
  const d = deps();
  const res = await handle(req(contact, { origin: "https://evil.example" }), env, d);
  assert.equal(res.status, 403);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), null);
  assert.equal(d.sent.length, 0);
});

test("answers the browser's preflight only for our site", async () => {
  assert.equal((await handle(req(null, { method: "OPTIONS" }), env, deps())).status, 204);
  assert.equal((await handle(req(null, { method: "OPTIONS", origin: "https://evil.example" }), env, deps())).status, 403);
});

test("drops bots that fill the hidden field, without telling them", async () => {
  const d = deps();
  const res = await handle(req({ ...contact, fields: { ...contact.fields, website: "spam.example" } }), env, d);
  assert.equal(res.status, 200);
  assert.equal(d.sent.length, 0);
});

test("blocks email header injection", async () => {
  for (const evil of [
    { name: "Asha\r\nBcc: victim@example.com" },
    { email: "asha@example.com\r\nBcc: victim@example.com" },
    { email: "a@b.c>, victim@example.com" },
  ]) {
    const d = deps();
    const res = await handle(req({ ...contact, fields: { ...contact.fields, ...evil } }), env, d);
    assert.equal(res.status, 400, JSON.stringify(evil));
    assert.equal(d.sent.length, 0);
  }
});

test("rejects missing, wrong-type and oversized fields", async () => {
  const cases = [
    { ...contact, fields: { name: "Asha", email: "asha@example.com" } },
    { ...contact, fields: { ...contact.fields, name: ["Asha"] } },
    { ...contact, fields: { ...contact.fields, message: "x".repeat(4001) } },
    { kind: "admin", fields: contact.fields },
    "not json",
  ];
  for (const body of cases) assert.equal((await handle(req(body), env, deps())).status, 400);
  assert.equal((await handle(req("x".repeat(MAX_BODY + 1)), env, deps())).status, 413);
});

test("needs a passing spam check when a Turnstile secret is set", async () => {
  const strict = { ...env, TURNSTILE_SECRET: "s" };
  assert.equal((await handle(req(contact), strict, deps())).status, 400);
  assert.equal((await handle(req({ ...contact, turnstileToken: "bad" }), strict, deps())).status, 400);
  assert.equal((await handle(req({ ...contact, turnstileToken: "good" }), strict, deps())).status, 200);
});

test("reports a sending failure without leaking details", async () => {
  const res = await handle(req(contact), env, { send: async () => { throw new Error("smtp secret detail"); } });
  assert.equal(res.status, 502);
  assert.doesNotMatch(await res.text(), /secret/);
});

test("formats a readable email", () => {
  const { subject, text } = formatLead(contact);
  assert.equal(subject, "Website enquiry: Asha");
  assert.match(text, /^Name: Asha\nEmail: asha@example.com\n\nMessage:\nNeed a pentest/);
});

test("accepts each sign-up kind with only its required fields", async () => {
  const leads = [
    { kind: "newsletter", fields: { email: "asha@example.com" } },
    { kind: "early_access", fields: { name: "Asha", email: "asha@example.com", company: "Acme" } },
    { kind: "notify", fields: { email: "asha@example.com", product: "CompliancePal" } },
    { kind: "notify", fields: { email: "asha@example.com", product: "New products" } },
    { kind: "training", fields: { name: "Asha", email: "asha@example.com", institution: "PSG Polytechnic College" } },
  ];
  for (const lead of leads) {
    const d = deps();
    assert.equal((await handle(req(lead), env, d)).status, 200, lead.kind);
    assert.equal(d.sent.length, 1, lead.kind);
  }
});

test("refuses sign-ups missing a required field", async () => {
  for (const lead of [
    { kind: "newsletter", fields: {} },
    { kind: "early_access", fields: { email: "asha@example.com" } },
    { kind: "notify", fields: { email: "asha@example.com" } },
    { kind: "training", fields: { name: "Asha", email: "asha@example.com" } },
  ]) {
    const d = deps();
    assert.equal((await handle(req(lead), env, d)).status, 400, lead.kind);
    assert.equal(d.sent.length, 0, lead.kind);
  }
});

test("only lets people ask to hear about real products", async () => {
  const d = deps();
  const res = await handle(req({ kind: "notify", fields: { email: "asha@example.com", product: "FREE MONEY" } }), env, d);
  assert.equal(res.status, 400);
  assert.equal(d.sent.length, 0);
});

test("gives every kind its own subject line", () => {
  const f = { name: "Asha", email: "asha@example.com", product: "CompliancePal", institution: "PSG Polytechnic College" };
  const subjects = ["contact", "booking", "newsletter", "early_access", "notify", "training"].map(
    (kind) => formatLead({ kind, fields: f }).subject
  );
  assert.deepEqual(subjects, [
    "Website enquiry: Asha",
    "Consultation request: Asha",
    "Newsletter sign-up: asha@example.com",
    "VaptPal early access: Asha",
    "Notify me: CompliancePal: asha@example.com",
    "Training enquiry: PSG Polytechnic College",
  ]);
  assert.ok(!subjects.some((s) => s.includes("undefined")));
});
