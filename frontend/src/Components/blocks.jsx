// Page building blocks shared by the homepage and the inner pages. Styles live in theme/sections.css.
import { Link, useLocation } from "react-router-dom";
import pagesMeta from "../pages-meta.json";
import { crumbsFor, slash } from "../lib/crumbs";
import { useSignup } from "./Signup";
import { CITIES, CLIENTS, COLLEGES, PRICES, QUOTES, WE_NEED, YOU_RECEIVE } from "../content/company";

export const Rule = () => <div className="rule" />;

export const Shield = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
  </svg>
);
export const Tick = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M5 12l4 4 10-10" />
  </svg>
);
export const Cap = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M3 9l9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5" />
  </svg>
);

const clean = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

/** Breadcrumbs from pages-meta.json (the same trail scripts/pages.mjs publishes as search data). */
export function Breadcrumbs() {
  const { pathname } = useLocation();
  const trail = crumbsFor(clean(pathname), pagesMeta.pages);
  if (!trail.length) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((c, i) => (
          <li key={c.path}>{i < trail.length - 1 ? <Link to={slash(c.path)}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** The top of an inner page: breadcrumbs, kicker, the one <h1>, a lead paragraph and calls to action. */
export function PageHero({ kicker, title, lead, tone, children }) {
  return (
    <section className={tone ? `phero t-${tone}` : "phero"}>
      <div className="wrap">
        <Breadcrumbs />
        {kicker && <div className="kicker">{kicker}</div>}
        <h1>{title}</h1>
        {lead && <p className="sub">{lead}</p>}
        {children && <div className="ctas">{children}</div>}
      </div>
    </section>
  );
}

/** A section with the violet rule and an <h2>. */
export function Section({ id, title, lead, className, big = true, children }) {
  return (
    <section id={id} className={className}>
      <div className="wrap">
        <Rule />
        <h2 className={big ? "h2s big" : "h2s"}>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** FAQ as native <details>. The same list is published as FAQPage search data, so pass the page's own JSON. */
export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(({ q, a }, i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Trusted() {
  return (
    <div className="trusted">
      <div className="wrap">
        <h2 className="kicker">Trusted by</h2>
        <ul className="row">
          {CLIENTS.map(([src, name], i) => (
            <li key={i}>
              <img src={src} alt={name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Quotes() {
  return (
    <div className="quotes">
      {QUOTES.map(([logo, name, text]) => (
        <figure className="q" key={name}>
          <div className="qlogo">
            <img src={logo} alt={name} loading="lazy" />
          </div>
          <div className="t">
            <blockquote>“{text}”</blockquote>
            <figcaption>
              {name}
              <span>Team</span>
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}

/** The office and city cards; cities with a page of their own link to it. */
export function Cities() {
  return (
    <ul className="cities">
      {CITIES.map(([city, note, page]) => (
        <li key={city} className={note.startsWith("Office") ? "office" : undefined}>
          {page ? (
            <Link to={page}>
              <b>{city}</b>
              <span>{note}</span>
              <span className="go">VAPT in {city} →</span>
            </Link>
          ) : (
            <>
              <b>{city}</b>
              <span>{note}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The partner colleges (all of them, or the list given). */
export function Colleges({ list = COLLEGES }) {
  return (
    <ul className="colleges">
      {list.map(([name, place, state]) => (
        <li key={name}>
          {name}
          <small>
            {place}, {state}
          </small>
        </li>
      ))}
    </ul>
  );
}

export function GetLists() {
  return (
    <div className="getlists" id="receive">
      <div>
        <h3>What we need from you</h3>
        <ul>
          {WE_NEED.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>What you receive</h3>
        <ul>
          {YOU_RECEIVE.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** "A fixed quote, in writing" with the three VAPT scopes (no prices). */
export function FixedQuote({ id = "pricing" }) {
  return (
    <section id={id}>
      <div className="wrap">
        <Rule />
        <h2 className="h2s big">
          A fixed quote, <span className="o">in writing before we start</span>
        </h2>
        <p className="lead">
          Tell us what to test on a free 30-minute call. You get a fixed price for that scope, with the retest included. No hourly billing, no surprise invoice at the end.
        </p>
        <div className="price">
          {PRICES.map(([title, items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link className="pill sm" to="/contact/#book">
                Get a quote →
              </Link>
            </div>
          ))}
        </div>
        <p className="drivers">
          <b>What shapes the quote:</b> number of pages or API endpoints, user roles, login methods (OTP, SSO), environments (staging and production), and deadlines.
        </p>
      </div>
    </section>
  );
}

/** The closing call to action on inner pages. */
export function ConsultCta({ title = "Talk to a tester, not a salesperson", text, children }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <h2 className="h2s">{title}</h2>
        <p className="lead">
          {text ||
            "A free 30-minute call: tell us what you need tested and why. You get a fixed quote in writing, and we reply within one working day."}
        </p>
        <div className="ctas">
          {children || (
            <Link className="pill" to="/contact/#book">
              Book a consultation →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Buttons that open a sign-up dialog (see Signup.jsx). */
export function SignupButton({ kind, product, className = "pill", children }) {
  const open = useSignup();
  return (
    <button type="button" className={className} onClick={() => open(kind, product ? { product } : {})}>
      {children}
    </button>
  );
}

/** Links to 2–3 related pages at the end of a page (SEO plan: every page links onward). */
export function Related({ links }) {
  return (
    <nav className="related" aria-label="Related pages">
      <div className="wrap">
        <h2 className="kicker">Related</h2>
        <ul>
          {links.map(([to, title, note]) => (
            <li key={to}>
              <Link to={to}>
                <b>{title}</b>
                {note && <small>{note}</small>}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
