import faq from "../../content/faq-vaptpal.json";
import VaptPalDemo, { DemoSource } from "../../Components/VaptPalDemo";
import { ConsultCta, Faq, PageHero, Related, Rule, Section, SignupButton } from "../../Components/blocks";

export default function VaptPal() {
  return (
    <div className="page">
      <PageHero
        tone="vp"
        kicker="Product · VaptPal · Early access"
        title="VaptPal: from scanner output to what to fix this week"
        lead="Every VAPT produces hundreds of scanner results, many of them the same issue reported twice. VaptPal imports them all, merges the duplicates, and ranks each finding with a plain-English reason, so your team starts with the issues attackers are using today."
      >
        <SignupButton kind="early_access">Request early access →</SignupButton>
        <a className="ul" href="#demo">
          See a real run
        </a>
      </PageHero>

      <section className="vp-band" id="demo">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            One sample engagement: <span className="o">108 results, 12 to fix now</span>
          </h2>
          <p className="vp-lead">
            Five scanner files from a sample fintech engagement go in. One ranked report comes out, with the top five issues for this week and evidence and fix steps for every finding.
          </p>
          <VaptPalDemo />
          <DemoSource />
        </div>
      </section>

      <Section id="ranking" title={<>How the <span className="o">ranking</span> works</>}>
        <p className="lead">The same rules on every run, so two people ranking the same scan get the same answer. Each finding lands in one of four groups, with the reason written out.</p>
        <div className="need">
          <div>
            <span className="tag2">Fix now</span>
            <h3>Exploited now, or very likely to be</h3>
            <p>On CISA&apos;s Known Exploited Vulnerabilities list, or an EPSS exploit chance of 50% or more on an internet-facing system. Fix this week.</p>
          </div>
          <div>
            <span className="tag2">Fix soon</span>
            <h3>Serious, or a notable chance of exploitation</h3>
            <p>Critical severity (CVSS 9 or more), an EPSS chance of 10% or more, or a high-severity issue on a critical system. Fix within 30 days.</p>
          </div>
          <div>
            <span className="tag2">Plan</span>
            <h3>Moderate risk</h3>
            <p>Medium severity (CVSS 4 or more) with no sign of active exploitation. Fix in the next planned maintenance window.</p>
          </div>
          <div>
            <span className="tag2">Track</span>
            <h3>Low risk or informational</h3>
            <p>Kept on the list so nothing is lost. Review and fix when convenient.</p>
          </div>
        </div>
      </Section>

      <Section id="who" title={<>Who VaptPal is <span className="o">for</span></>}>
        <div className="vp-who">
          <div>
            <b>For XecureOne clients</b>
            <span>Every VAPT report we deliver is ranked by VaptPal. Included, nothing to install.</span>
          </div>
          <div>
            <b>For security teams and VAPT firms</b>
            <span>Run VaptPal on your own scanner output. Now in early access.</span>
          </div>
          <div className="ctas">
            <SignupButton kind="early_access">Request early access →</SignupButton>
          </div>
        </div>
      </Section>

      <section id="faq" className="faq-sec">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            VaptPal questions, <span className="o">answered</span>
          </h2>
          <Faq items={faq} />
        </div>
      </section>

      <ConsultCta
        title="Try VaptPal on your own scans"
        text="Tell us which scanners you run and roughly how many findings a typical engagement produces. We reply within one working day."
      >
        <SignupButton kind="early_access">Request early access →</SignupButton>
      </ConsultCta>

      <Related
        links={[
          ["/services/vapt/", "VAPT services", "Every report ranked by VaptPal"],
          ["/products/compliancepal/", "CompliancePal", "Coming soon: compliance readiness"],
          ["/products/", "All products", "The Pal family"],
        ]}
      />
    </div>
  );
}
