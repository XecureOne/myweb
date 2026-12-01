// Sends contact, booking and sign-up requests to the leads Worker (worker/ in this repo).
// If the Worker isn't configured or can't be reached, the visitor's email app opens with the request filled
// in, so a lead is never silently lost.

const ENDPOINT = import.meta.env.VITE_LEADS_ENDPOINT || "";
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
export const LEADS_EMAIL = "support@xecureone.com";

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

/**
 * @param {"contact" | "booking" | "newsletter" | "early_access" | "notify" | "training"} kind
 * @param {Record<string, string>} fields
 * @param {string} [turnstileToken]
 * @returns {Promise<"sent" | "email-app">}
 */
export async function sendLead(kind, fields, turnstileToken = "") {
  if (ENDPOINT) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, fields, turnstileToken }),
      });
      if (res.ok) return "sent";
      if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        throw new LeadError(data.error || "Please check the form and try again.");
      }
    } catch (err) {
      if (err instanceof LeadError) throw err;
      // Network or server trouble: fall through to the email app.
    }
  }
  openEmailApp(kind, fields);
  return "email-app";
}

export class LeadError extends Error {}

// The same subject lines the Worker uses (worker/src/handler.js), so the inbox can filter either way.
const SUBJECTS = {
  contact: "Website enquiry",
  booking: "Consultation request",
  newsletter: "Newsletter sign-up",
  early_access: "VaptPal early access",
  notify: "Notify me",
  training: "Training enquiry",
};

function openEmailApp(kind, fields) {
  const subject = SUBJECTS[kind] || "Website enquiry";
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${LABELS[k] || k}: ${v}`)
    .join("\n");
  window.location.href =
    `mailto:${LEADS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
