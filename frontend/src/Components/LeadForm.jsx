import { useCallback, useId, useState } from "react";
import { toast } from "react-toastify";
import { LEADS_EMAIL, LeadError, sendLead } from "../lib/leads";
import Turnstile from "./Turnstile";

// A form on the page that sends a lead (see lib/leads.js): the contact form and the consultation booking.
// fields: [{ name, label, type?: "text"|"email"|"textarea"|"select"|"datetime-local", required?, options?, ... }]
// prepare(values) can turn what was typed into what is sent (for example, a readable date and time).
export default function LeadForm({ kind, title, intro, fields, submitLabel = "Send", done, prepare = (v) => v, id }) {
  const uid = useId();
  const [values, setValues] = useState({});
  const [website, setWebsite] = useState(""); // hidden field: only bots fill it in
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const onToken = useCallback((t) => setToken(t), []);
  const set = (name) => (e) => setValues({ ...values, [name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await sendLead(kind, { ...prepare(values), website }, token);
      if (result === "sent") toast.success(done);
      else toast.info(`Your email app has opened with the details. Press send, or write to ${LEADS_EMAIL}.`, { autoClose: 8000 });
      setValues({});
    } catch (err) {
      toast.error(err instanceof LeadError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="lead-form" id={id} onSubmit={submit} aria-labelledby={`${uid}-t`}>
      <h2 id={`${uid}-t`}>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
      {fields.map((f) => {
        const fid = `${uid}-${f.name}`;
        const common = { id: fid, name: f.name, required: f.required, value: values[f.name] || "", onChange: set(f.name) };
        return (
          <div className={f.half ? "field half" : "field"} key={f.name}>
            <label htmlFor={fid}>
              {f.label}
              {f.required ? <i aria-hidden="true"> *</i> : <small> (optional)</small>}
            </label>
            {f.type === "textarea" ? (
              <textarea rows={4} {...common} />
            ) : f.type === "select" ? (
              <select {...common}>
                <option value="" disabled>
                  Choose one
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input type={f.type || "text"} autoComplete={f.autoComplete} {...common} />
            )}
          </div>
        );
      })}
      <div aria-hidden="true" className="trap">
        <label>
          Leave this empty
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      <Turnstile onToken={onToken} />
      <button type="submit" className="pill" disabled={busy}>
        {busy ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
