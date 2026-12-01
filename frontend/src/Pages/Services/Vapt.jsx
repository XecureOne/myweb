import { Link } from "react-router-dom";
import { NEEDS } from "../../content/company";
import Engagement from "../../Components/Engagement";
import { ConsultCta, FixedQuote, GetLists, PageHero, Quotes, Related, Rule, Section, Shield, Trusted } from "../../Components/blocks";

// Each kind of test has its own part of the page (with its own id), ready to become a separate page later
// (SEO plan: /services/web-application-vapt/ and so on).
const KINDS = [
  {
    id: "web",
    name: "Web application VAPT",
    standard: "OWASP Top 10 and business logic",
    time: "3–5 working days",
    text: "Your web app tested the way an attacker would, logged in as each of your user roles. Scanners find missing headers; we find one customer reading another customer's invoices.",
    tests: ["Broken access control between users and roles", "Injection: SQL, command, template", "Login, session, OTP and password reset flaws", "Payment, coupon and workflow abuse", "File upload and server-side request forgery"],
  },
  {
    id: "mobile",
    name: "Android & iOS app VAPT",
    standard: "OWASP MASVS",
    time: "4–6 working days",
    text: "The app on a real device and the API behind it. We look at what the app stores, what it sends, and what a modified app can make your server do.",
    tests: ["Data stored on the device: tokens, keys, personal data", "Traffic interception and certificate pinning", "Reverse engineering and tampering", "The API the app talks to", "Deep links, WebViews and permissions"],
  },
  {
    id: "api",
    name: "API security testing",
    standard: "OWASP API Security Top 10",
    time: "Scoped by number of endpoints",
    text: "REST and GraphQL APIs tested for the flaws that let one user reach another user's data: broken object-level authorisation tops the OWASP API Security Top 10.",
    tests: ["Object-level and function-level authorisation", "Authentication and token handling", "Mass assignment and excessive data exposure", "Rate limits and resource abuse", "GraphQL introspection and query abuse"],
  },
  {
    id: "network-cloud",
    name: "Network & cloud VAPT",
    standard: "CIS benchmarks for cloud",
    time: "2–5 working days, by size",
    text: "Your external network as the internet sees it, your internal network from the inside, or one AWS, Azure or GCP account reviewed against CIS benchmarks.",
    tests: ["Exposed services and known-exploited software", "Weak and default credentials", "Internal movement and privilege escalation", "Cloud identity, storage and network misconfiguration", "VPN, firewall and remote-access exposure"],
  },
];

export default function Vapt() {
  return (
    <div className="page">
      <PageHero
        tone="vapt"
        kicker="Services · VAPT"
        title="VAPT services in India: penetration testing that tells you what to fix first"
        lead="Manual testing by certified testers (CEH, OSCP) for web, mobile, API, network and cloud. Report ready within 24 hours of testing, every finding ranked by VaptPal, and a free retest."
      >
        <Link className="pill" to="/contact/#book">
          Get a fixed quote →
        </Link>
        <a className="ul" href="#kinds">
          What we test
        </a>
      </PageHero>

      <div className="facts">
        <div className="wrap">
          <dl>
            <div>
              <dt>CEH · OSCP</dt>
              <dd>Certified testers</dd>
            </div>
            <div>
              <dt>3–5 days</dt>
              <dd>Web app testing</dd>
            </div>
            <div>
              <dt>24 hours</dt>
              <dd>From testing to report</dd>
            </div>
            <div>
              <dt>Free</dt>
              <dd>Retest and retest report</dd>
            </div>
            <div>
              <dt>Applied</dt>
              <dd>CERT-In empanelment</dd>
            </div>
          </dl>
        </div>
      </div>

      <section id="kinds" className="kinds">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            What we <span className="o">test</span>
          </h2>
          <nav className="jump" aria-label="Kinds of VAPT">
            {KINDS.map((k) => (
              <a key={k.id} href={`#${k.id}`}>
                {k.name}
              </a>
            ))}
            <a href="#source-code">Source code review</a>
          </nav>
          {KINDS.map((k) => (
            <article className="kind" id={k.id} key={k.id}>
              <div>
                <h3>
                  <Shield color="#ffcb2f" />
                  {k.name}
                </h3>
                <p>{k.text}</p>
                <dl className="kmeta">
                  <div>
                    <dt>Standard</dt>
                    <dd>{k.standard}</dd>
                  </div>
                  <div>
                    <dt>Testing time</dt>
                    <dd>{k.time}</dd>
                  </div>
                  <div>
                    <dt>Report</dt>
                    <dd>Within 24 hours, free retest</dd>
                  </div>
                </dl>
              </div>
              <ul className="list">
                {k.tests.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="kind" id="source-code">
            <div>
              <h3>
                <Shield color="#ffcb2f" />
                Source code review <small>Add-on to a VAPT</small>
              </h3>
              <p>
                Testing shows what an attacker can reach from outside; reading the code shows why, and where else the same mistake was made. Added to a web, mobile or API test, it turns one finding into every instance of it.
              </p>
            </div>
            <ul className="list">
              <li>Manual review of authentication, authorisation and data handling</li>
              <li>Secrets and keys committed to the code</li>
              <li>Vulnerable third-party libraries</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            So you know <span className="o">what to fix first.</span>
          </h2>
          <Engagement />
          <GetLists />
        </div>
      </section>

      <FixedQuote />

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

      <section className="cust">
        <div className="wrap">
          <h2 className="h2s">
            What our <span className="o">clients say</span>
          </h2>
          <Quotes />
        </div>
      </section>

      <ConsultCta>
        <Link className="pill" to="/contact/#book">
          Book a consultation →
        </Link>
        <Link className="ul" to="/#faq">
          VAPT questions, answered
        </Link>
      </ConsultCta>

      <Related
        links={[
          ["/services/compliance-readiness/", "Compliance readiness", "VAPT for ISO 27001, SOC 2 and DPDP"],
          ["/products/vaptpal/", "VaptPal", "How findings are ranked"],
          ["/vapt-services-coimbatore/", "VAPT in Coimbatore", "Office opening soon"],
        ]}
      />
    </div>
  );
}
