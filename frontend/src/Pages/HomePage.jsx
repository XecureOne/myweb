import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../theme/home.css";
import faq from "../content/faq.json";
import { useSignup } from "../Components/Signup";
import { CONTACT } from "../site";
import punexpress from "../assets/clients/punexpress.png";
import tbf from "../assets/clients/tbf.png";
import citynews from "../assets/clients/citynews.png";
import clientX from "../assets/clients/client-x.png";
import kgdigital from "../assets/clients/kgdigital.png";
import yourstutor from "../assets/clients/yourstutor.png";
import assistinfotech from "../assets/clients/assistinfotech.png";
import cyberfort from "../assets/clients/cyberfort.png";

// The approved preview, mockups/home-v10.html, as the live homepage. Facts and figures here are only those
// confirmed by the founder or taken from a cited source (see docs/REBRAND_PLAN.md).

const CLIENTS = [
  [punexpress, "Pune Xpress"],
  [tbf, "Client logo"],
  [citynews, "City News Chandigarh"],
  [clientX, "Client logo"],
  [kgdigital, "KG Digital"],
  [yourstutor, "YoursTutor"],
  [assistinfotech, "Assist Infotech"],
  [cyberfort, "CyberFort Academy"],
];

const COLLEGES = [
  ["SRM Madurai College for Engineering and Technology", "Madurai, Tamil Nadu"],
  ["Sri Venkateswara College of Engineering and Technology", "Chittoor, Andhra Pradesh"],
  ["Sri Krishna College of Engineering and Technology", "Coimbatore, Tamil Nadu"],
  ["Dr. N.G.P. Institute of Technology", "Coimbatore, Tamil Nadu"],
  ["PSG Polytechnic College", "Coimbatore, Tamil Nadu"],
  ["St. Mary's College, Puthanangadi", "Malappuram, Kerala"],
  ["MES College of Engineering", "Kuttippuram, Kerala"],
  ["De Paul Institute of Science and Technology", "Nilambur, Kerala"],
  ["KMCT College of Engineering", "Kozhikode, Kerala"],
];

const NEEDS = [
  ["Sales", "An enterprise customer sent a security questionnaire", "Banks, insurers and large companies ask vendors for a recent third-party penetration test report before they sign. We give you one they accept."],
  ["Audit", "ISO 27001 or SOC 2 audit coming up", "Auditors expect regular technical testing and proof that findings were fixed. You get the report and a clean retest report."],
  ["Regulation", "You work with RBI, SEBI or IRDAI regulated entities", "Regulated companies and their vendors must test critical applications periodically. We scope the test to what your regulator or client asks for."],
  ["Launch", "A new app or major release is going live", "Test before customers and attackers see it. We fit around your release date and report critical issues the same day."],
  ["Data", "You handle personal data under the DPDP Act", "India's Digital Personal Data Protection Act expects reasonable security safeguards. Regular VAPT is the simplest way to show them."],
  ["Incident", "Something already went wrong", "After a breach or a bug bounty report, we test the whole system so the same door isn't left open somewhere else."],
];

const QUOTES = [
  [cyberfort, "CyberFort Academy", "XecureOne's penetration testing exposed and fixed critical flaws in our systems. They explain everything clearly and are always ready to help."],
  [yourstutor, "YoursTutor", "Protecting student data was a challenge until XecureOne stepped in. They uncovered hidden flaws and fixed them thoroughly."],
  [assistinfotech, "Assist Infotech", "Protecting sensitive insurance data is crucial. XecureOne fixed vulnerabilities and secured all assets, with quick response and clear guidance."],
];

const CITIES = [
  ["Coimbatore", "Office · Tamil Nadu · opening soon", true],
  ["Bengaluru", "Office · Karnataka · opening soon", true],
  ["Chennai", "Tamil Nadu · on-site or remote"],
  ["Madurai", "Tamil Nadu · on-site or remote"],
  ["Kochi", "Kerala · on-site or remote"],
  ["Kozhikode", "Kerala · on-site or remote"],
  ["Malappuram", "Kerala · on-site or remote"],
  ["Tirupati & Chittoor", "Andhra Pradesh · on-site or remote"],
];

const PRICES = [
  ["Web application VAPT", ["One web app and its user roles", "OWASP Top 10 and business logic", "3–5 working days", "Report in 24 hours, free retest"]],
  ["Mobile app VAPT", ["Android or iOS app and its API", "OWASP MASVS", "4–6 working days", "Report in 24 hours, free retest"]],
  ["Network & cloud VAPT", ["External and internal network, or one cloud account", "CIS benchmarks for cloud", "2–5 working days, by size", "Report in 24 hours, free retest"]],
];

// Highlights the link for whichever section is on screen. No animation: it only swaps a class.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = ids.find((id) => seen.get(id));
        if (first) setActive(first);
      },
      { rootMargin: "-140px 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const SUBNAV = [
  ["why", "Why XecureOne?"],
  ["products", "Products"],
  ["services", "Services"],
  ["how", "How it works"],
  ["customers", "Proven success"],
  ["here", "Engage with us"],
];
const SUBNAV_IDS = SUBNAV.map(([id]) => id);
const SERVICE_IDS = ["vapt", "compliance", "labs"];

const Shield = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
  </svg>
);
const Tick = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M5 12l4 4 10-10" />
  </svg>
);
const Cap = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
    <path d="M3 9l9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5" />
  </svg>
);

function Ring({ value, fraction }) {
  const dash = Math.max(6, Math.round(327 * fraction));
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="#2a2a2a" strokeWidth="9" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#8c7cff" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${dash} 327`} transform="rotate(-90 60 60)" />
      <text x="60" y="68" textAnchor="middle" fill="#fff" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="21" fontWeight="500">
        {value}
      </text>
    </svg>
  );
}

function HereForYou() {
  const signup = useSignup();
  const [tab, setTab] = useState("Businesses");
  const chat = [
    "WhatsApp",
    `Prefer chat? ${CONTACT.whatsapp.label}`,
    <a href={CONTACT.whatsapp.href} target="_blank" rel="noopener noreferrer">
      Message us on WhatsApp →
    </a>,
  ];
  const cards = {
    Businesses: [
      ["30 min", "Free 30-minute consultation", <Link to="/contact/">Book a slot →</Link>],
      ["Report", "See a sample VAPT report", <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Sample VAPT report")}`}>Ask for a sample →</a>],
      ["VaptPal", "Try VaptPal on your own scans", <button type="button" onClick={() => signup("early_access")}>Request early access →</button>],
      chat,
    ],
    Colleges: [
      ["Workshop", "A hands-on ethical hacking workshop on your campus", <button type="button" onClick={() => signup("training")}>Book a workshop →</button>],
      ["9 colleges", "See the colleges we already work with", <a href="#labs">See the list →</a>],
      ["Faculty", "Faculty development programmes", <button type="button" onClick={() => signup("training")}>Ask about a programme →</button>],
      chat,
    ],
    Students: [
      ["Labs", "Web app hacking and bug bounty bootcamps", <button type="button" onClick={() => signup("training")}>Ask about a workshop →</button>],
      ["Dates", "Hear about upcoming workshop dates", <a href="#newsletter">Join the list →</a>],
    ],
    Partners: [
      ["VaptPal", "VAPT firms: rank your own scanner output", <button type="button" onClick={() => signup("early_access")}>Request early access →</button>],
      ["Partner", "Work with us on testing or training", <Link to="/contact/">Get in touch →</Link>],
    ],
  };
  return (
    <section id="here" className="here">
      <div className="wrap">
        <div className="rule" />
        <h2 className="h2s big">
          Here for you.
          <br />
          Here for <span className="o">what&apos;s next.</span>
        </h2>
        <div className="tabs" role="tablist" aria-label="Who are you?">
          {Object.keys(cards).map((name) => (
            <button key={name} type="button" role="tab" aria-selected={tab === name} className={tab === name ? "on" : ""} onClick={() => setTab(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="cards" role="tabpanel" aria-label={tab}>
          {cards[tab].map(([tag, title, action]) => (
            <div className="hcard" key={title}>
              <div className="ipanel">
                <span>{tag}</span>
              </div>
              <div className="t">
                <h3>{title}</h3>
                {action}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const signup = useSignup();
  const activeNav = useActiveSection(SUBNAV_IDS);
  const activeService = useActiveSection(SERVICE_IDS);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="glow" />
        <svg className="waves" viewBox="0 0 900 520" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="wg" x1="0" x2="1">
              <stop offset="0" stopColor="#8c7cff" stopOpacity="0" />
              <stop offset=".45" stopColor="#b9b0ff" />
              <stop offset="1" stopColor="#6b5cff" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#wg)" strokeWidth="1">
            <path d="M0 300 C150 180 300 420 450 260 S 750 120 900 240" />
            <path d="M0 310 C150 200 300 430 450 275 S 750 140 900 255" opacity=".8" />
            <path d="M0 320 C150 220 300 440 450 290 S 750 160 900 270" opacity=".65" />
            <path d="M0 330 C150 240 300 450 450 305 S 750 180 900 285" opacity=".5" />
            <path d="M0 340 C150 260 300 460 450 320 S 750 200 900 300" opacity=".4" />
            <path d="M0 290 C150 160 300 410 450 245 S 750 100 900 225" opacity=".7" />
            <path d="M0 280 C150 140 300 400 450 230 S 750 80 900 210" opacity=".5" />
            <path d="M0 350 C150 280 300 470 450 335 S 750 220 900 315" opacity=".3" />
          </g>
        </svg>
        <div className="shade" />
        <div className="wrap txt">
          <div className="kicker">Build. Secure. Succeed.</div>
          <h1>
            From hundreds of findings
            <br />
            to the few that matter
          </h1>
          <p className="sub">
            We build security tools that tell you what to fix first, starting with VaptPal. Our certified testers run VAPT, compliance readiness and hands-on training with the same tools.
          </p>
          <div className="ctas">
            <a className="pill" href="#products">
              Explore our products →
            </a>
            <a className="ul" href="#services">
              See our services
            </a>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <div className="rec">
        <div className="wrap">
          <div className="head">
            <h2 className="kicker">Recommended</h2>
          </div>
          <ul className="items">
            <li>
              <a href="#vaptpal">
                <b>Meet VaptPal: 108 results, 12 to fix now</b>
                <small>See the product</small>
              </a>
            </li>
            <li>
              <button type="button" onClick={() => signup("notify", { product: "CompliancePal" })}>
                <b>Coming soon: CompliancePal for ISO 27001 and SOC 2</b>
                <small>Get notified</small>
              </button>
            </li>
            <li>
              <a href="#receive">
                <b>What a good VAPT report should tell you</b>
                <small>See what you receive</small>
              </a>
            </li>
            <li>
              <button type="button" onClick={() => signup("training")}>
                <b>Ethical hacking workshops for colleges</b>
                <small>Book for your campus</small>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Sub-nav */}
      <nav className="subnav" aria-label="On this page">
        <div className="wrap">
          {SUBNAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? "on" : undefined} aria-current={activeNav === id ? "location" : undefined}>
              {label}
            </a>
          ))}
          <Link className="pill sm" to="/contact/">
            Book a consultation
          </Link>
        </div>
      </nav>

      {/* Products */}
      <section className="products-hub" id="products">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2">Our products</h2>
          <p className="vp-lead">Each XecureOne product solves one security job well, with its own sign-up. They share one idea: show you what matters first.</p>
          <div className="prods">
            <a className="prod live" href="#vaptpal">
              <span className="ptop">
                <span className="badge">Early access</span>
              </span>
              <h3>VaptPal</h3>
              <span className="what">Vulnerability prioritisation</span>
              <span className="p">Imports Nessus, OpenVAS, Burp Suite, ZAP and Trivy results, merges duplicates, and ranks every finding by CISA KEV and EPSS into a fix-this-week list.</span>
              <span className="go">See how it works →</span>
            </a>
            <button type="button" className="prod next" onClick={() => signup("notify", { product: "CompliancePal" })}>
              <span className="ptop">
                <span className="badge">Coming soon</span>
              </span>
              <h3>CompliancePal</h3>
              <span className="what">Compliance readiness</span>
              <span className="p">Tracks ISO 27001, SOC 2 and DPDP Act controls and evidence in one place, next to the findings VaptPal ranks. Know how ready you are before the auditor asks.</span>
              <span className="go">Get notified →</span>
            </button>
            <button type="button" className="prod soon" onClick={() => signup("notify", { product: "New products" })}>
              <span className="ptop">
                <span className="badge dim">More on the way</span>
              </span>
              <h3>The Pal family</h3>
              <span className="what">One job, done well</span>
              <span className="p">Every XecureOne product does one security job and shows you what matters first. Join the list to hear about new tools before they launch.</span>
              <span className="go">Join the list →</span>
            </button>
          </div>
        </div>
      </section>

      {/* VaptPal */}
      <section className="vp-band" id="vaptpal">
        <div className="wrap">
          <div className="rule" />
          <div className="kicker vp">Product · VaptPal</div>
          <h2 className="h2">
            From scanner output to
            <br />
            <span className="o">what to fix this week.</span>
          </h2>
          <p className="vp-lead">
            Every VAPT produces hundreds of scanner results, many of them the same issue reported twice. VaptPal imports them all, merges the duplicates, and ranks each finding with a plain-English reason, so your team starts with the issues attackers are using today.
          </p>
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
              <button type="button" className="pill" onClick={() => signup("early_access")}>
                Request early access →
              </button>
            </div>
          </div>
          <p className="src note">
            Figures from VaptPal&apos;s sample engagement (synthetic data, &quot;Sample Fintech Pvt Ltd&quot;); exploit data from CISA KEV of 27 Nov 2026 and EPSS of 28 Nov 2026.
          </p>
        </div>
      </section>

      {/* Why: the good news and the bad news */}
      <section className="news" id="why">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2">
            Thousands of vulnerabilities.
            <br />A <span className="o">handful</span> that attackers use.
          </h2>
          <div className="grid">
            <div>
              <div className="lbl">The bad news</div>
              <h3 className="h2s">A typical scan hands you hundreds of findings and no order to fix them in.</h3>
            </div>
            <div className="ring">
              <Ring value="48,000+" fraction={1} />
              <div className="n">vulnerabilities</div>
              <div className="s">published in 2025, a record</div>
            </div>
            <div className="ring">
              <Ring value="245" fraction={0} />
              <div className="n">confirmed exploited</div>
              <div className="s">added to CISA&apos;s KEV list in 2025</div>
            </div>
          </div>
          <div className="bad">
            <div>
              <div className="bar-row">
                <h4>Breaches that started by exploiting a vulnerability</h4>
                <div className="bar">
                  <i style={{ width: "78%" }} />
                  +180%
                </div>
                <div className="src">Verizon Data Breach Investigations Report 2024, year on year</div>
              </div>
              <div className="bar-row">
                <h4>Exploited vulnerabilities on CISA&apos;s KEV list, end of 2025</h4>
                <div className="bar">
                  <i style={{ width: "34%" }} />
                  1,484
                </div>
                <div className="src">CISA Known Exploited Vulnerabilities catalog</div>
              </div>
              <div className="bar-row">
                <h4>Findings in a XecureOne report that open with a reason</h4>
                <div className="bar">
                  <i style={{ width: "100%" }} />
                  100%
                </div>
                <div className="src">Every finding: priority, evidence, fix steps, and why</div>
              </div>
            </div>
            <div>
              <div className="lbl">The good news</div>
              <h3 className="h2s">VaptPal puts the ones attackers actually use at the top of your report.</h3>
              <a className="ul" href="#vaptpal">
                How VaptPal ranks findings →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* When do you need a VAPT? */}
      <section className="need-sec">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2s big">
            When do you need a <span className="o">VAPT?</span>
          </h2>
          <div className="need">
            {NEEDS.map(([tag, title, text]) => (
              <div key={tag}>
                <span className="tag2">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services: wrapped so the sticky tab bar stops at the end of the three services */}
      <div className="services-block">
      <section className="platforms-intro" id="services">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2">
            Security services,
            <br />
            delivered with our own products
          </h2>
        </div>
      </section>
      <nav className="ptabs" aria-label="Services">
        <div className="wrap">
          <a href="#vapt" className={activeService === "vapt" ? "on t-vapt" : "t-vapt"}>
            <Shield color="#ffcb2f" />
            VAPT
          </a>
          <a href="#compliance" className={activeService === "compliance" ? "on t-comp" : "t-comp"}>
            <Tick color="#1fd19a" />
            Compliance Readiness
          </a>
          <a href="#labs" className={activeService === "labs" ? "on t-labs" : "t-labs"}>
            <Cap color="#ff7a45" />
            Labs &amp; Training
          </a>
        </div>
      </nav>

      <section className="plat p-vapt" id="vapt">
        <svg className="art" viewBox="0 0 700 700" aria-hidden="true">
          <g stroke="#ffcb2f" strokeWidth="10" opacity=".55">
            <path d="M120 700 L520 300" />
            <path d="M180 700 L580 300" />
            <path d="M240 700 L640 300" />
            <path d="M300 700 L700 300" />
            <path d="M360 700 L700 360" />
            <path d="M60 700 L460 300" />
            <path d="M200 300 L520 300 L520 360" fill="none" />
          </g>
          <g fill="none" stroke="#ffcb2f" strokeWidth="2" opacity=".5">
            <rect x="380" y="80" width="200" height="200" />
            <rect x="420" y="120" width="120" height="120" />
          </g>
        </svg>
        <div className="wrap">
          <div className="cnt">
            <h3>
              Vulnerability
              <br />
              assessment &amp;
              <br />
              pen testing
            </h3>
            <p>
              Manual testing by certified testers against OWASP Top 10, OWASP API Security Top 10 and OWASP MASVS, plus business-logic flaws that scanners miss: broken access between users, payment and coupon abuse, account takeover. Every finding comes with proof, impact and fix steps.
            </p>
            <ul className="list">
              <li>Web application VAPT</li>
              <li>Android &amp; iOS app VAPT</li>
              <li>API security testing</li>
              <li>Network VAPT</li>
              <li>AWS, Azure &amp; GCP review</li>
              <li>Source code review (add-on)</li>
            </ul>
            <div className="pstats">
              <div>
                <b>CEH · OSCP</b>
                <span>Certified testers</span>
              </div>
              <div>
                <b>1 day</b>
                <span>Reply time</span>
              </div>
            </div>
            <Link className="pill" to="/PenTesting/">
              Explore VAPT →
            </Link>
          </div>
        </div>
      </section>

      <section className="plat p-comp" id="compliance">
        <svg className="art" viewBox="0 0 700 700" aria-hidden="true">
          <g fill="none" stroke="#1fd19a" strokeWidth="3" opacity=".5">
            <circle cx="420" cy="350" r="240" />
            <circle cx="420" cy="350" r="180" />
            <circle cx="420" cy="350" r="120" />
            <path d="M360 350l45 45 90-100" strokeWidth="12" />
          </g>
        </svg>
        <div className="wrap">
          <div className="cnt">
            <h3>
              Compliance
              <br />
              readiness
            </h3>
            <p>
              The technical testing and evidence your auditor or enterprise customer asks for. We map each finding to the controls in scope, track fixes, and hand you a retest report that shows the issues are closed.
            </p>
            <ul className="list">
              <li>Powered by CompliancePal (coming soon)</li>
              <li>ISO 27001 Annex A</li>
              <li>SOC 2</li>
              <li>DPDP Act 2023</li>
              <li>RBI / SEBI vendor requirements</li>
              <li>Customer security questionnaires</li>
            </ul>
            <div className="pstats">
              <div>
                <b>Applied</b>
                <span>CERT-In empanelment</span>
              </div>
              <div>
                <b>Free</b>
                <span>Retest report</span>
              </div>
            </div>
            <Link className="pill" to="/contact/">
              Talk to us about compliance →
            </Link>
          </div>
        </div>
      </section>

      <section className="plat p-labs" id="labs">
        <svg className="art" viewBox="0 0 700 700" aria-hidden="true">
          <g fill="none" stroke="#ff7a45" strokeWidth="3" opacity=".5">
            <rect x="200" y="140" width="420" height="420" />
            <rect x="260" y="200" width="300" height="300" />
            <rect x="320" y="260" width="180" height="180" />
            <rect x="380" y="320" width="60" height="60" />
          </g>
        </svg>
        <div className="wrap">
          <div className="cnt wide">
            <h3>
              Labs &amp;
              <br />
              training
            </h3>
            <p>
              Hands-on ethical hacking workshops for engineering and polytechnic colleges, and secure-coding training for development teams. Students attack real vulnerable labs, not slides, and the content comes from our client engagements.
            </p>
            <ul className="list">
              <li>Web app hacking</li>
              <li>Bug bounty bootcamp</li>
              <li>Secure coding for developers</li>
              <li>Faculty development programmes</li>
            </ul>
            <div className="pstats">
              <div>
                <b>600+</b>
                <span>Students trained</span>
              </div>
              <div>
                <b>9</b>
                <span>Partner colleges</span>
              </div>
            </div>
            <ul className="colleges">
              {COLLEGES.map(([name, place]) => (
                <li key={name}>
                  {name}
                  <small>{place}</small>
                </li>
              ))}
            </ul>
            <button type="button" className="pill" onClick={() => signup("training")}>
              Bring this to your college →
            </button>
          </div>
        </div>
      </section>

      </div>

      {/* Trusted by */}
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

      {/* How an engagement works */}
      <section id="how">
        <div className="wrap">
          <h2 className="h2s big">
            So you know <span className="o">what to fix first.</span>
          </h2>
          <div className="daily">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            How an engagement works
          </div>
          <ol className="tiles">
            <li className="tile">
              <svg className="ill" viewBox="0 0 400 210" aria-hidden="true">
                <g fill="none" stroke="#8c7cff" strokeWidth="1.5" opacity=".8">
                  <path d="M40 105h90l30-40h80l30 40h90" />
                  <path d="M40 125h90l30 40h80l30-40h90" opacity=".5" />
                  <circle cx="200" cy="105" r="30" />
                  <path d="M188 105l9 9 16-18" />
                </g>
              </svg>
              <b>Day 1</b>
              <span>Free scoping call and written authorisation</span>
            </li>
            <li className="tile violet">
              <b>3–5 days</b>
              <span>Testing, with same-day alerts for critical issues</span>
            </li>
            <li className="tile big">
              <div className="code" aria-hidden="true">
                <div>
                  <span className="g">$</span> vaptpal rank engagement.json
                </div>
                <div>&nbsp;</div>
                <div>
                  <span className="k">FIX NOW&nbsp;</span> Apache Tomcat RCE
                </div>
                <div>&nbsp;&nbsp;└ on CISA KEV · EPSS 97%</div>
                <div>
                  <span className="k">FIX NOW&nbsp;</span> OpenSSH regreSSHion
                </div>
                <div>&nbsp;&nbsp;└ exploited in the wild</div>
                <div>
                  <span className="y">FIX SOON</span> SQL injection /login
                </div>
                <div>&nbsp;&nbsp;└ confirmed by tester</div>
                <div>
                  <span className="b">PLAN&nbsp;&nbsp;&nbsp;&nbsp;</span> TLS 1.0 enabled
                </div>
                <div>&nbsp;&nbsp;└ low likelihood</div>
                <div>&nbsp;</div>
                <div>4 findings · 2 fix now · report written</div>
              </div>
              <b>Ranked by VaptPal</b>
              <span>Every finding with a plain-English reason</span>
            </li>
            <li className="tile violet">
              <b>24 hours</b>
              <span>Report ready, ranked by VaptPal, then a walkthrough call</span>
            </li>
            <li className="tile">
              <svg className="ill" viewBox="0 0 400 210" aria-hidden="true">
                <g fill="none" stroke="#8c7cff" strokeWidth="1.5" opacity=".8">
                  <rect x="140" y="40" width="120" height="140" rx="6" />
                  <path d="M165 80h70M165 105h70M165 130h40" />
                  <circle cx="250" cy="160" r="24" fill="#141414" />
                  <path d="M240 160l7 7 13-14" />
                </g>
              </svg>
              <b>Free retest</b>
              <span>A clean report for your auditor or client</span>
            </li>
          </ol>
          <div className="getlists" id="receive">
            <div>
              <h3>What we need from you</h3>
              <ul>
                <li>Signed scope and testing authorisation</li>
                <li>Test accounts for each user role</li>
                <li>URLs, app builds (APK / IPA) or IP ranges in scope</li>
                <li>One technical contact during testing</li>
              </ul>
            </div>
            <div>
              <h3>What you receive</h3>
              <ul>
                <li>Executive summary for management and auditors</li>
                <li>Every finding ranked Fix now, Fix soon, Plan or Track, with the reason</li>
                <li>Proof of concept, impact and step-by-step fixes</li>
                <li>Walkthrough call with your developers</li>
                <li>Retest report once fixes are confirmed</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed quote (no prices shown) */}
      <section id="pricing">
        <div className="wrap">
          <div className="rule" />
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
                <Link className="pill sm" to="/contact/">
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

      {/* Customers */}
      <section className="cust" id="customers">
        <div className="wrap">
          <h2 className="h2s">
            Our customers are securing
            <br />
            their <span className="o">growth</span>
          </h2>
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
        </div>
      </section>

      {/* Offices and cities */}
      <section className="where">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2s big">
            Offices in <span className="o">Coimbatore and Bengaluru</span>, testing across India
          </h2>
          <p className="lead">
            Our Coimbatore and Bengaluru offices are opening soon. Most testing is done remotely; for internal network tests, workshops and walkthroughs, we come to you.
          </p>
          <ul className="cities">
            {CITIES.map(([city, note, office]) => (
              <li key={city} className={office ? "office" : undefined}>
                <b>{city}</b>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ (also published as FAQPage search data by scripts/pages.mjs) */}
      <section id="faq" className="faq-sec">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2s big">
            VAPT questions, <span className="o">answered</span>
          </h2>
          <div className="faq">
            {faq.map(({ q, a }, i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <HereForYou />
    </div>
  );
}
