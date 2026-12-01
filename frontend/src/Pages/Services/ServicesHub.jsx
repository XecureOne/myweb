import { Link } from "react-router-dom";
import { NEEDS } from "../../content/company";
import { Cap, ConsultCta, PageHero, Related, Section, Shield, Tick, Trusted } from "../../Components/blocks";

const SERVICES = [
  {
    to: "/services/vapt/",
    tone: "vapt",
    icon: <Shield color="#ffcb2f" />,
    name: "VAPT",
    title: "Vulnerability assessment and penetration testing",
    text: "Manual testing by certified testers against OWASP Top 10, OWASP API Security Top 10 and OWASP MASVS, plus the business-logic flaws scanners miss.",
    items: ["Web application VAPT", "Android & iOS app VAPT", "API security testing", "Network and cloud VAPT", "Source code review (add-on)"],
  },
  {
    to: "/services/compliance-readiness/",
    tone: "comp",
    icon: <Tick color="#1fd19a" />,
    name: "Compliance Readiness",
    title: "The testing and evidence your auditor asks for",
    text: "Each finding mapped to the controls in scope, fixes tracked, and a retest report that shows the issues are closed.",
    items: ["ISO 27001 Annex A", "SOC 2", "DPDP Act 2023", "RBI / SEBI vendor requirements", "Customer security questionnaires"],
  },
  {
    to: "/training/",
    tone: "labs",
    icon: <Cap color="#ff7a45" />,
    name: "Labs & Training",
    title: "Hands-on workshops for colleges and teams",
    text: "Students attack real vulnerable labs, not slides, and the content comes from our client engagements. 600+ students trained across 9 partner colleges.",
    items: ["Web app hacking", "Bug bounty bootcamp", "Secure coding for developers", "Faculty development programmes"],
  },
];

export default function ServicesHub() {
  return (
    <div className="page">
      <PageHero
        kicker="Services"
        title="Security services, delivered with our own products"
        lead="VAPT, compliance readiness and hands-on training from certified testers. Every VAPT report is ranked by VaptPal, so you know what to fix first."
      >
        <Link className="pill" to="/contact/#book">
          Book a consultation →
        </Link>
      </PageHero>

      <section className="svc-cards">
        <div className="wrap">
          <ul>
            {SERVICES.map((s) => (
              <li key={s.to} className={`t-${s.tone}`}>
                <Link to={s.to}>
                  <span className="svc-name">
                    {s.icon}
                    {s.name}
                  </span>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <ul className="list">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <span className="go">Explore {s.name} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section className="need-sec" title={<>When do you need a <span className="o">VAPT?</span></>}>
        <div className="need">
          {NEEDS.map(([tag, title, text]) => (
            <div key={tag}>
              <span className="tag2">{tag}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Trusted />

      <ConsultCta />

      <Related
        links={[
          ["/products/vaptpal/", "VaptPal", "How every report gets ranked"],
          ["/about/", "About XecureOne", "A product company that tests"],
          ["/contact/", "Contact", "Offices in Coimbatore and Bengaluru"],
        ]}
      />
    </div>
  );
}
