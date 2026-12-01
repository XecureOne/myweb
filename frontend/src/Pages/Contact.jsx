import { CONTACT } from "../site";
import LeadForm from "../Components/LeadForm";
import { PageHero, Rule } from "../Components/blocks";

const PURPOSES = ["VAPT quote", "Compliance readiness", "Training or a workshop", "VaptPal", "Something else"];

// The visitor's own local time with their time zone, so nobody has to convert.
// (dateStyle can't be combined with timeZoneName, so the zone is added separately.)
function readableWhen(value) {
  if (!value) return value;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  return `${new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} ${zone}`.trim();
}

export default function Contact() {
  return (
    <div className="page contact">
      <PageHero
        kicker="Contact"
        title="Talk to XecureOne"
        lead="Tell us what you need tested, made audit-ready or taught. We reply within one working day."
      />

      <section className="forms">
        <div className="wrap two">
          <LeadForm
            id="book"
            kind="booking"
            title="Book a free 30-minute consultation"
            intro="Pick a time that suits you. We'll confirm by email, then on the call we scope the work and send a fixed quote in writing."
            submitLabel="Request this time"
            done="Thanks! We'll confirm your consultation by email."
            prepare={(v) => ({ ...v, when: readableWhen(v.when) })}
            fields={[
              { name: "name", label: "Your name", required: true, autoComplete: "name" },
              { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
              { name: "purpose", label: "What is it about?", type: "select", required: true, options: PURPOSES },
              { name: "when", label: "Preferred date and time", type: "datetime-local", required: true },
              { name: "message", label: "Anything we should know?", type: "textarea" },
            ]}
          />
          <LeadForm
            kind="contact"
            title="Or send us a message"
            intro="Questions, a security questionnaire to answer, or a scope to price: write to us here."
            done="Thanks! We'll get back to you within one working day."
            fields={[
              { name: "name", label: "Your name", required: true, autoComplete: "name" },
              { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
              { name: "company", label: "Company", autoComplete: "organization", half: true },
              { name: "location", label: "City", autoComplete: "address-level2", half: true },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]}
          />
        </div>
      </section>

      <section className="reach">
        <div className="wrap">
          <Rule />
          <h2 className="h2s">Reach us directly</h2>
          <ul className="reach-grid">
            <li>
              <span>Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer">
                {CONTACT.whatsapp.label}
              </a>
            </li>
          </ul>
          <h3 className="sub-h">Offices</h3>
          <ul className="cities two-up">
            <li className="office">
              <b>Coimbatore</b>
              <span>Tamil Nadu · opening soon</span>
            </li>
            <li className="office">
              <b>Bengaluru</b>
              <span>Karnataka · opening soon</span>
            </li>
          </ul>
          <p className="lead">
            Most testing is done remotely. For internal network tests, workshops and report walkthroughs, we come to you.
          </p>
          <p className="src">
            Found a security issue on this site?{" "}
            <a className="ul" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Security vulnerability report")}`}>
              Report it privately
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
