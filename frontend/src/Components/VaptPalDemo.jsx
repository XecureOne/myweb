// VaptPal's real sample run: the four steps, the terminal output and what the product does. Shown on the
// homepage and the VaptPal page. Figures are from VaptPal's synthetic sample engagement (see the note under it).

export default function VaptPalDemo() {
  return (
    <>
      <ol className="flow">
        <li>
          <span>1 · Import</span>
          <b>5 files</b>
          <small>Nessus, OpenVAS, Burp Suite, OWASP ZAP, Trivy</small>
        </li>
        <li>
          <span>2 · Merge</span>
          <b>108 → 55</b>
          <small>53 duplicates reported by more than one scanner, merged</small>
        </li>
        <li>
          <span>3 · Rank</span>
          <b>12 fix now</b>
          <small>6 on CISA&apos;s exploited list, 6 with high exploit odds on internet-facing hosts</small>
        </li>
        <li>
          <span>4 · Report</span>
          <b>1 HTML report</b>
          <small>Top 5 for this week, evidence and fix steps for every finding</small>
        </li>
      </ol>
      <div className="vp-grid">
        <figure className="term">
          <figcaption className="tbar">
            <i />
            <i />
            <i />
            <span>vaptpal import engagement/* --client &quot;Sample Fintech&quot; --exposure internet</span>
          </figcaption>
          <pre>
            {"burp-portal.xml: Burp, 6 results\nnessus-external-internal.nessus: Nessus, 26 results\nopenvas-internal.xml: OpenVAS, 23 results\ntrivy-payments-api.json: Trivy, 6 results\nzap-portal.json: ZAP, 47 results\n\nSample Fintech Pvt Ltd · "}
            <b>55 findings</b>
            {" from 5 files\n(108 results, 53 duplicates merged)\n  "}
            <span className="r">FIX NOW     12</span>
            {"   (6 actively exploited, 6 high exploit\n                     chance on internet-facing hosts)\n  "}
            <span className="y">FIX SOON     9</span>
            {"\n  "}
            <span className="bl">PLAN        20</span>
            {"\n  "}
            <span className="gy">TRACK       14</span>
            {"\nTop 5 to fix this week:\n  1. Apache Log4j RCE (CVE-2021-44228) · api · tcp/8080\n     "}
            <span className="r">Actively exploited (CISA KEV since 10 Dec 2021)</span>
            {"\n  2. PAN-OS GlobalProtect (CVE-2024-3400) · vpn · tcp/443\n     "}
            <span className="r">Actively exploited (CISA KEV since 12 Apr 2024)</span>
            {"\n  3. Jenkins file read (CVE-2024-23897) · build · tcp/8080\n     "}
            <span className="r">Actively exploited (CISA KEV since 19 Aug 2024)</span>
            {"\nReport: out/report.html   Data: out/findings.json"}
          </pre>
        </figure>
        <div className="feat">
          <div>
            <h3>Ranked by real attacks</h3>
            <p>CISA&apos;s Known Exploited Vulnerabilities list and FIRST&apos;s EPSS exploit-likelihood score, weighed by whether the host faces the internet.</p>
          </div>
          <div>
            <h3>A reason for every finding</h3>
            <p>&quot;Actively exploited (CISA KEV since 10 Dec 2021)&quot;. Developers see why it&apos;s urgent, not just a CVSS number.</p>
          </div>
          <div>
            <h3>Duplicates merged across scanners</h3>
            <p>The same Log4j issue found by Nessus and OpenVAS becomes one finding, with both pieces of evidence.</p>
          </div>
          <div>
            <h3>Blocks risky releases in CI</h3>
            <p>
              <code>--fail-on fix-now</code> stops a build when a container has an actively exploited vulnerability.
            </p>
          </div>
          <div>
            <h3>Never scans anyone</h3>
            <p>VaptPal only reads results from tools you already run under your own authorisation. Works offline with a saved copy of the exploit data.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export function DemoSource() {
  return (
    <p className="src note">
      Figures from VaptPal&apos;s sample engagement (synthetic data, &quot;Sample Fintech Pvt Ltd&quot;); exploit data from CISA KEV of 27 Nov 2026 and EPSS of 28 Nov 2026.
    </p>
  );
}
