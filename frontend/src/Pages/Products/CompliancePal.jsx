import { Link } from "react-router-dom";
import { ConsultCta, PageHero, Related, Section, SignupButton } from "../../Components/blocks";

// Coming soon. Only what the founder has confirmed about CompliancePal is stated here; the founder's own
// one-paragraph description replaces the intro when it arrives (docs/REBRAND_PLAN.md, open facts).
export default function CompliancePal() {
  return (
    <div className="page">
      <PageHero
        tone="comp"
        kicker="Product · CompliancePal · Coming soon"
        title="CompliancePal: ISO 27001, SOC 2 and DPDP readiness in one place"
        lead="CompliancePal will track your compliance controls and the evidence for each one, next to the findings VaptPal ranks. Know how ready you are before the auditor asks."
      >
        <SignupButton kind="notify" product="CompliancePal">
          Get notified at launch →
        </SignupButton>
        <Link className="ul" to="/services/compliance-readiness/">
          Need to be ready sooner?
        </Link>
      </PageHero>

      <Section id="what" title={<>What CompliancePal <span className="o">will cover</span></>}>
        <div className="need three">
          <div>
            <span className="tag2">ISO 27001</span>
            <h3>Annex A controls and evidence</h3>
            <p>Each control in scope, the evidence that shows it works, and what is still missing.</p>
          </div>
          <div>
            <span className="tag2">SOC 2</span>
            <h3>The criteria your auditor tests</h3>
            <p>Controls and evidence organised the way a SOC 2 audit looks at them, ready to share.</p>
          </div>
          <div>
            <span className="tag2">DPDP Act 2023</span>
            <h3>Reasonable security safeguards</h3>
            <p>India&apos;s Digital Personal Data Protection Act expects them. CompliancePal will help you show yours.</p>
          </div>
        </div>
      </Section>

      <Section
        id="why"
        title={<>Built next to <span className="o">VaptPal</span></>}
        lead="Auditors and enterprise customers ask two questions: what did your last test find, and have you fixed it? VaptPal already answers the first with a ranked list of findings. CompliancePal links those findings to the controls they affect, so the answer to the second sits in the same place."
      />

      <ConsultCta
        title="Have an audit before CompliancePal launches?"
        text="Our compliance readiness service does this work by hand today: the technical testing and evidence your auditor asks for, each finding mapped to the controls in scope, and a retest report that shows the issues are closed."
      >
        <Link className="pill" to="/services/compliance-readiness/">
          Explore compliance readiness →
        </Link>
        <SignupButton kind="notify" product="CompliancePal" className="ul">
          Or get notified at launch
        </SignupButton>
      </ConsultCta>

      <Related
        links={[
          ["/services/compliance-readiness/", "Compliance readiness", "Audit-ready testing today"],
          ["/products/vaptpal/", "VaptPal", "Vulnerability prioritisation, early access"],
          ["/products/", "All products", "The Pal family"],
        ]}
      />
    </div>
  );
}
