import { Link } from "react-router-dom";
import { Cities, ConsultCta, PageHero, Quotes, Related, Rule, Section, Trusted } from "../Components/blocks";

export default function About() {
  return (
    <div className="page">
      <PageHero
        kicker="About XecureOne"
        title="A cybersecurity product company that still does the testing"
        lead="XecureOne builds security tools that tell you what to fix first, starting with VaptPal. Our certified testers run VAPT, compliance readiness and hands-on training with the same tools, so every product is shaped by real client work."
      />

      <Section
        id="story"
        title={<>Why we <span className="o">build products</span></>}
        lead="A typical scan hands you hundreds of findings and no order to fix them in. More than 48,000 vulnerabilities were published in 2025; CISA added 245 to its list of vulnerabilities confirmed as exploited. We built VaptPal to put those few at the top of every report, and we use it on every engagement. CompliancePal comes next, for the audit work that follows the testing."
      >
        <div className="need three">
          <div>
            <span className="tag2">Products</span>
            <h3>The Pal family</h3>
            <p>VaptPal is in early access. CompliancePal is coming soon. Each product does one security job and shows you what matters first.</p>
            <Link className="ul" to="/products/">
              Our products
            </Link>
          </div>
          <div>
            <span className="tag2">Services</span>
            <h3>VAPT and compliance readiness</h3>
            <p>Manual testing by certified testers (CEH, OSCP), reports ranked by VaptPal within 24 hours of testing, and a free retest.</p>
            <Link className="ul" to="/services/">
              Our services
            </Link>
          </div>
          <div>
            <span className="tag2">Training</span>
            <h3>Labs for the next testers</h3>
            <p>Hands-on ethical hacking workshops: 600+ students trained with 9 partner colleges in Tamil Nadu, Kerala and Andhra Pradesh.</p>
            <Link className="ul" to="/training/">
              Labs &amp; Training
            </Link>
          </div>
        </div>
      </Section>

      <Section id="how-we-work" title={<>How we <span className="o">work</span></>}>
        <div className="need">
          <div>
            <h3>Specifics, not slogans</h3>
            <p>Every claim on our reports and on this site comes with a number, a name or a source. If we can&apos;t back it up, we don&apos;t say it.</p>
          </div>
          <div>
            <h3>A reason for every finding</h3>
            <p>Developers see why an issue is urgent, for example &quot;actively exploited, on CISA&apos;s list since 2021&quot;, not just a severity score.</p>
          </div>
          <div>
            <h3>Fixed quotes, in writing</h3>
            <p>A fixed price for the agreed scope, with the retest included. No hourly billing and no surprise invoice.</p>
          </div>
          <div>
            <h3>Written permission, always</h3>
            <p>We test only with a signed scope and authorisation. Our products never scan anyone: they read results from tools you run.</p>
          </div>
          <div>
            <h3>Honest about where we are</h3>
            <p>Our CERT-In empanelment is applied for, not granted, and we say so. Our offices are opening soon, and we say that too.</p>
          </div>
          <div>
            <h3>Same day for critical issues</h3>
            <p>If testing finds something critical, you hear about it that day, not in the final report.</p>
          </div>
        </div>
      </Section>

      <Trusted />

      <section className="cust" id="customers">
        <div className="wrap">
          <h2 className="h2s">
            Our customers are securing
            <br />
            their <span className="o">growth</span>
          </h2>
          <Quotes />
        </div>
      </section>

      <section className="where" id="where">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            Offices in <span className="o">Coimbatore and Bengaluru</span>, testing across India
          </h2>
          <p className="lead">
            Our Coimbatore and Bengaluru offices are opening soon. Most testing is done remotely; for internal network tests, workshops and walkthroughs, we come to you.
          </p>
          <Cities />
        </div>
      </section>

      <ConsultCta />

      <Related
        links={[
          ["/products/vaptpal/", "VaptPal", "Our first product"],
          ["/services/vapt/", "VAPT services", "Penetration testing ranked by VaptPal"],
          ["/contact/", "Contact", "Book a free consultation"],
        ]}
      />
    </div>
  );
}
