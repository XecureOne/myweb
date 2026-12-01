import { Link } from "react-router-dom";
import { CONTACT, FOOTER } from "../site";
import { Logo } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo />
            <p>Security products, starting with VaptPal, plus VAPT, compliance readiness and hands-on training.</p>
            <p>Offices: {CONTACT.offices}</p>
            <p>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <br />
              <a href={CONTACT.phone.href}>{CONTACT.phone.label}</a>
              <br />
              <a href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer">
                WhatsApp {CONTACT.whatsapp.label}
              </a>
            </p>
          </div>
          {FOOTER.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.to ? <Link to={l.to}>{l.label}</Link> : l.label}
                    {l.note && <small> {l.note}</small>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="legal">
          <span suppressHydrationWarning>© {new Date().getFullYear()} XecureOne</span>
          <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Security vulnerability report")}`}>
            Report a vulnerability
          </a>
        </div>
      </div>
    </footer>
  );
}
