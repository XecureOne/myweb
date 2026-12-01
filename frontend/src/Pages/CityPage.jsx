import { Link, useLocation } from "react-router-dom";
import { CITY_PAGES } from "../content/cities";
import { COLLEGES } from "../content/company";
import { Colleges, ConsultCta, FixedQuote, PageHero, Related, Rule, Section } from "../Components/blocks";

const SERVICES = [
  ["/services/vapt/#web", "Web application VAPT", "OWASP Top 10 and business logic · 3–5 working days"],
  ["/services/vapt/#mobile", "Android & iOS app VAPT", "OWASP MASVS · 4–6 working days"],
  ["/services/vapt/#api", "API security testing", "OWASP API Security Top 10"],
  ["/services/vapt/#network-cloud", "Network & cloud VAPT", "CIS benchmarks for cloud · 2–5 working days"],
  ["/services/compliance-readiness/", "Compliance readiness", "ISO 27001, SOC 2, DPDP Act"],
  ["/training/", "Labs & Training", "Workshops for colleges and teams"],
];

const clean = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

// One template for every city page; the facts come from content/cities.js.
export default function CityPage() {
  const { pathname } = useLocation();
  const city = Object.values(CITY_PAGES).find((c) => c.path.toLowerCase() === clean(pathname).toLowerCase());
  if (!city) return null;
  const colleges = COLLEGES.filter(([, place, state]) => city.collegePlaces?.includes(place) || city.collegeStates?.includes(state));
  const others = Object.values(CITY_PAGES).filter((c) => c !== city);

  return (
    <div className="page">
      <PageHero kicker={`${city.name} · ${city.state} · ${city.status}`} title={`VAPT services in ${city.name}`} lead={city.lead}>
        <Link className="pill" to="/contact/#book">
          Book a consultation →
        </Link>
        <a className="ul" href="#services">
          What we test
        </a>
      </PageHero>

      <Section id="local" title={<>XecureOne in <span className="o">{city.name}</span></>}>
        <div className="need three">
          {city.local.map(([tag, title, text]) => (
            <div key={tag}>
              <span className="tag2">{tag}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="services"
        title={<>What we do for <span className="o">{city.name}</span> companies</>}
        lead="The same service wherever you are: manual testing by certified testers (CEH, OSCP), a report within 24 hours of testing with every finding ranked by VaptPal, and a free retest."
      >
        <ul className="svc-links">
          {SERVICES.map(([to, title, note]) => (
            <li key={to}>
              <Link to={to}>
                <b>{title}</b>
                <small>{note}</small>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {colleges.length > 0 && (
        <section id="colleges">
          <div className="wrap">
            <Rule />
            <h2 className="h2s">{city.collegesTitle}</h2>
            <Colleges list={colleges} />
            <p className="lead">
              <Link className="ul" to="/training/">
                About our workshops
              </Link>
            </p>
          </div>
        </section>
      )}

      <FixedQuote />

      <ConsultCta title={`Talk to us about VAPT in ${city.name}`} />

      <Related
        links={[
          ["/services/vapt/", "VAPT services", "Everything we test, in detail"],
          ...others.map((c) => [`${c.path}/`, `VAPT in ${c.name}`, c.status]),
        ]}
      />
    </div>
  );
}
