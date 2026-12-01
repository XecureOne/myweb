import { Link } from "react-router-dom";
import { ConsultCta, GetLists, PageHero, Related, Rule, Section, SignupButton } from "../../Components/blocks";

const FRAMEWORKS = [
  ["ISO 27001", "Annex A technical controls", "Certification audits expect regular technical testing and proof that what it found was fixed. We test the systems in scope and map each finding to the Annex A controls it affects."],
  ["SOC 2", "Security criteria", "SOC 2 auditors look for vulnerability management that works: testing, triage and fixes on a schedule. The report and retest report are the evidence."],
  ["DPDP Act 2023", "Reasonable security safeguards", "India's Digital Personal Data Protection Act expects reasonable security safeguards for personal data. Regular VAPT, with fixes confirmed, is the simplest way to show them."],
  ["RBI / SEBI", "Vendor requirements", "Banks, NBFCs and brokers pass their security requirements on to vendors. We scope the test to what your regulated client asks for and write the report for their review."],
  ["Questionnaires", "Customer security reviews", "Enterprise customers send long security questionnaires and ask for a recent third-party penetration test. We help you answer the technical questions with evidence."],
];

export default function ComplianceReadiness() {
  return (
    <div className="page">
      <PageHero
        tone="comp"
        kicker="Services · Compliance Readiness"
        title="Compliance readiness: VAPT for ISO 27001, SOC 2 and DPDP"
        lead="The technical testing and evidence your auditor or enterprise customer asks for. We map each finding to the controls in scope, track the fixes, and hand you a retest report that shows the issues are closed."
      >
        <Link className="pill" to="/contact/#book">
          Talk to us about your audit →
        </Link>
      </PageHero>

      <Section
        id="scope"
        title={<>What <span className="o">readiness</span> means here</>}
        lead="We don't certify you: your certification body or auditor does that. We make sure the technical part of the audit holds up, so the questions about testing, findings and fixes have clear answers with evidence behind them."
      >
        <div className="need">
          {FRAMEWORKS.map(([tag, title, text]) => (
            <div key={tag}>
              <span className="tag2">{tag}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section id="how">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            From first test to <span className="o">clean retest</span>
          </h2>
          <ol className="steps">
            <li>
              <b>Scope against the audit</b>
              <span>A free call to agree which systems and controls are in scope, and what your auditor or client expects to see.</span>
            </li>
            <li>
              <b>Test and rank</b>
              <span>Manual VAPT by certified testers, every finding ranked by VaptPal so the fixes that matter come first.</span>
            </li>
            <li>
              <b>Map to controls</b>
              <span>Each finding linked to the controls it affects, so the report reads the way your auditor reads.</span>
            </li>
            <li>
              <b>Fix and retest</b>
              <span>Your team fixes, we retest for free and issue a retest report showing which issues are closed.</span>
            </li>
          </ol>
          <GetLists />
        </div>
      </section>

      <div className="facts">
        <div className="wrap">
          <dl>
            <div>
              <dt>Applied</dt>
              <dd>CERT-In empanelment</dd>
            </div>
            <div>
              <dt>CEH · OSCP</dt>
              <dd>Certified testers</dd>
            </div>
            <div>
              <dt>24 hours</dt>
              <dd>From testing to report</dd>
            </div>
            <div>
              <dt>Free</dt>
              <dd>Retest report</dd>
            </div>
          </dl>
        </div>
      </div>

      <ConsultCta
        title="Audit coming up?"
        text="Tell us the framework, the date and what is in scope. On a free 30-minute call we'll tell you what the auditor is likely to ask for and send a fixed quote in writing."
      >
        <Link className="pill" to="/contact/#book">
          Book a consultation →
        </Link>
        <SignupButton kind="notify" product="CompliancePal" className="ul">
          Get notified when CompliancePal launches
        </SignupButton>
      </ConsultCta>

      <Related
        links={[
          ["/services/vapt/", "VAPT services", "Web, mobile, API, network and cloud"],
          ["/products/compliancepal/", "CompliancePal", "Coming soon: controls and evidence in one place"],
          ["/services/", "All services", "VAPT, compliance and training"],
        ]}
      />
    </div>
  );
}
