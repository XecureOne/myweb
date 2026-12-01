import { Link } from "react-router-dom";
import { ConsultCta, PageHero, Related, Rule, SignupButton } from "../../Components/blocks";

export default function ProductsHub() {
  return (
    <div className="page">
      <PageHero
        kicker="Products"
        title="Security products that show you what matters first"
        lead="Each XecureOne product does one security job well, with its own sign-up. Our testers use the same tools on every client engagement."
      />

      <section className="products-hub">
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">The Pal family</h2>
          <div className="prods">
            <Link className="prod live" to="/products/vaptpal/">
              <span className="ptop">
                <span className="badge">Early access</span>
              </span>
              <h3>VaptPal</h3>
              <span className="what">Vulnerability prioritisation</span>
              <span className="p">
                Imports Nessus, OpenVAS, Burp Suite, ZAP and Trivy results, merges duplicates, and ranks every finding by CISA KEV and EPSS into a fix-this-week list.
              </span>
              <span className="go">See how it works →</span>
            </Link>
            <Link className="prod next" to="/products/compliancepal/">
              <span className="ptop">
                <span className="badge">Coming soon</span>
              </span>
              <h3>CompliancePal</h3>
              <span className="what">Compliance readiness</span>
              <span className="p">
                Tracks ISO 27001, SOC 2 and DPDP Act controls and evidence in one place, next to the findings VaptPal ranks. Know how ready you are before the auditor asks.
              </span>
              <span className="go">See what&apos;s coming →</span>
            </Link>
            <SignupButton kind="notify" product="New products" className="prod soon">
              <span className="ptop">
                <span className="badge dim">More on the way</span>
              </span>
              <h3>What&apos;s next</h3>
              <span className="what">One job, done well</span>
              <span className="p">Every XecureOne product does one security job and shows you what matters first. Join the list to hear about new tools before they launch.</span>
              <span className="go">Join the list →</span>
            </SignupButton>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Rule />
          <h2 className="h2s big">
            Products and services, <span className="o">one team</span>
          </h2>
          <div className="need three">
            <div>
              <span className="tag2">Clients</span>
              <h3>Included in every VAPT we deliver</h3>
              <p>Every XecureOne VAPT report is ranked by VaptPal. You get the ranked list and the reason for each finding, with nothing to install.</p>
            </div>
            <div>
              <span className="tag2">Teams</span>
              <h3>Run the products yourself</h3>
              <p>Security teams and VAPT firms can run VaptPal on their own scanner output. It is in early access now.</p>
            </div>
            <div>
              <span className="tag2">Safety</span>
              <h3>Never scans anyone</h3>
              <p>Our products only read results from tools you already run under your own authorisation. Testing itself is done by our testers, with written permission.</p>
            </div>
          </div>
        </div>
      </section>

      <ConsultCta
        title="Want VaptPal on your own scans?"
        text="Tell us which scanners you run. Early access is open to security teams and VAPT firms, and we reply within one working day."
      >
        <SignupButton kind="early_access">Request early access →</SignupButton>
      </ConsultCta>

      <Related
        links={[
          ["/services/vapt/", "VAPT services", "Penetration testing ranked by VaptPal"],
          ["/services/compliance-readiness/", "Compliance readiness", "ISO 27001, SOC 2 and DPDP evidence"],
          ["/services/", "All services", "VAPT, compliance and training"],
        ]}
      />
    </div>
  );
}
