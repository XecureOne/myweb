import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import { toast } from "react-toastify";
import { LEADS_EMAIL, LeadError, sendLead } from "../lib/leads";
import Turnstile from "./Turnstile";

// The sign-up forms, shown in one dialog that any button on the site can open:
//   const open = useSignup(); <button onClick={() => open("early_access")}>…
const FORMS = {
  early_access: {
    title: "Request VaptPal early access",
    intro: "Tell us who you are and which scanners you use. We'll get back to you within one working day.",
    fields: [
      { name: "name", label: "Your name", required: true, autoComplete: "name" },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
      { name: "company", label: "Company", autoComplete: "organization" },
      { name: "message", label: "Which scanners do you run? (optional)", multiline: true },
    ],
    done: "Thanks! We'll be in touch about VaptPal early access.",
  },
  notify: {
    title: "Get notified",
    intro: "We'll email you once when it launches. Nothing else.",
    fields: [{ name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" }],
    done: "Thanks! We'll email you when it launches.",
  },
  training: {
    title: "Bring a workshop to your college or team",
    intro: "Hands-on ethical hacking and secure-coding workshops. Tell us a little and we'll reply within one working day.",
    fields: [
      { name: "name", label: "Your name", required: true, autoComplete: "name" },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
      { name: "institution", label: "College or company", required: true, autoComplete: "organization" },
      { name: "message", label: "What would you like? (optional)", multiline: true },
    ],
    done: "Thanks! We'll reply about the workshop within one working day.",
  },
};

const SignupContext = createContext(() => {});
// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export const useSignup = () => useContext(SignupContext);

export function SignupProvider({ children }) {
  const [form, setForm] = useState(null); // { kind, product? }
  const open = useCallback((kind, extra = {}) => setForm({ kind, ...extra }), []);
  return (
    <SignupContext.Provider value={open}>
      {children}
      {form && <SignupDialog form={form} onClose={() => setForm(null)} />}
    </SignupContext.Provider>
  );
}

function SignupDialog({ form, onClose }) {
  const spec = FORMS[form.kind];
  const ref = useRef(null);
  const titleId = useId();
  const [values, setValues] = useState({});
  const [website, setWebsite] = useState(""); // bot trap
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const onToken = useCallback((t) => setToken(t), []);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fields = { ...values, website, ...(form.product ? { product: form.product } : {}) };
      const result = await sendLead(form.kind, fields, token);
      if (result === "sent") toast.success(spec.done);
      else toast.info(`Your email app has opened with the details. Press send, or write to ${LEADS_EMAIL}.`, { autoClose: 8000 });
      onClose();
    } catch (err) {
      toast.error(err instanceof LeadError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const title = form.kind === "notify" && form.product === "CompliancePal" ? "Get notified when CompliancePal launches" : spec.title;

  return (
    <dialog ref={ref} className="signup" aria-labelledby={titleId} onClose={onClose} onCancel={onClose}>
      <form onSubmit={submit}>
        <button type="button" className="signup-x" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h2 id={titleId}>{title}</h2>
        <p>{spec.intro}</p>
        {spec.fields.map((f, i) => (
          <label key={f.name}>
            <span>
              {f.label}
              {f.required && <i aria-hidden="true"> *</i>}
            </span>
            {f.multiline ? (
              <textarea rows={3} value={values[f.name] || ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
            ) : (
              <input
                type={f.type || "text"}
                required={f.required}
                autoFocus={i === 0}
                autoComplete={f.autoComplete}
                value={values[f.name] || ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div aria-hidden="true" className="trap">
          <label>
            Leave this empty
            <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
        <Turnstile onToken={onToken} />
        <button type="submit" className="pill" disabled={busy}>
          {busy ? "Sending…" : "Send"}
        </button>
      </form>
    </dialog>
  );
}

/** The newsletter strip shown above the footer on every page. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const onToken = useCallback((t) => setToken(t), []);
  const id = useId();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await sendLead("newsletter", { email, website }, token);
      if (result === "sent") toast.success("Thanks! You're on the list.");
      else toast.info(`Your email app has opened. Press send, or write to ${LEADS_EMAIL}.`, { autoClose: 8000 });
      setEmail("");
    } catch (err) {
      toast.error(err instanceof LeadError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="news-sub" id="newsletter">
      <div className="wrap">
        <h2>Get security advisories, workshop dates and VaptPal updates.</h2>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor={id} className="sr-only">
              Business email
            </label>
            <input id={id} type="email" required placeholder="Enter your business email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="pill sm" disabled={busy}>
              Sign up →
            </button>
          </div>
          <div aria-hidden="true" className="trap">
            <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>
          <Turnstile onToken={onToken} />
          <p className="src">No spam. Unsubscribe any time by replying to any email.</p>
        </form>
      </div>
    </div>
  );
}
