import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import faq from "../content/faq.json";
import { useSignup } from "../Components/Signup";
import { CONTACT } from "../site";
import { NEEDS } from "../content/company";
import { Cap, Cities, Colleges, Faq, FixedQuote, GetLists, Quotes, Shield, Tick, Trusted } from "../Components/blocks";
import VaptPalDemo, { DemoSource } from "../Components/VaptPalDemo";
import Engagement from "../Components/Engagement";

// The approved preview, mockups/home-v10.html, as the live homepage. Facts and figures here are only those
// confirmed by the founder or taken from a cited source (see docs/REBRAND_PLAN.md); shared ones live in
// content/company.js.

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
      ["30 min", "Free 30-minute consultation", <Link to="/contact/#book">Book a slot →</Link>],
      ["Report", "See a sample VAPT report", <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Sample VAPT report")}`}>Ask for a sample →</a>],
      ["VaptPal", "Try VaptPal on your own scans", <button type="button" onClick={() => signup("early_access")}>Request early access →</button>],
      chat,
    ],
    Colleges: [
      ["Workshop", "A hands-on ethical hacking workshop on your campus", <button type="button" onClick={() => signup("training")}>Book a workshop →</button>],
      ["9 colleges", "See the colleges we already work with", <Link to="/training/#colleges">See the list →</Link>],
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
    <div className="page home">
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
          <Link className="pill sm" to="/contact/#book">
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
            <Link className="prod live" to="/products/vaptpal/">
              <span className="ptop">
                <span className="badge">Early access</span>
              </span>
              <h3>VaptPal</h3>
              <span className="what">Vulnerability prioritisation</span>
              <span className="p">Imports Nessus, OpenVAS, Burp Suite, ZAP and Trivy results, merges duplicates, and ranks every finding by CISA KEV and EPSS into a fix-this-week list.</span>
              <span className="go">See how it works →</span>
            </Link>
            <Link className="prod next" to="/products/compliancepal/">
              <span className="ptop">
                <span className="badge">Coming soon</span>
              </span>
              <h3>CompliancePal</h3>
              <span className="what">Compliance readiness</span>
              <span className="p">Tracks ISO 27001, SOC 2 and DPDP Act controls and evidence in one place, next to the findings VaptPal ranks. Know how ready you are before the auditor asks.</span>
              <span className="go">See what&apos;s coming →</span>
            </Link>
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
          <VaptPalDemo />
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
              <Link className="ul" to="/products/vaptpal/">
                More about VaptPal
              </Link>
            </div>
          </div>
          <DemoSource />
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
            <Link className="pill" to="/services/vapt/">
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
            <Link className="pill" to="/services/compliance-readiness/">
              Explore compliance readiness →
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
            <Colleges />
            <div className="ctas">
              <button type="button" className="pill" onClick={() => signup("training")}>
                Bring this to your college →
              </button>
              <Link className="ul" to="/training/">
                Explore Labs &amp; Training
              </Link>
            </div>
          </div>
        </div>
      </section>

      </div>

      {/* Trusted by */}
      <Trusted />

      {/* How an engagement works */}
      <section id="how">
        <div className="wrap">
          <h2 className="h2s big">
            So you know <span className="o">what to fix first.</span>
          </h2>
          <Engagement />
          <GetLists />
        </div>
      </section>

      {/* Fixed quote (no prices shown) */}
      <FixedQuote />

      {/* Customers */}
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
          <Cities />
        </div>
      </section>

      {/* FAQ (also published as FAQPage search data by scripts/pages.mjs) */}
      <section id="faq" className="faq-sec">
        <div className="wrap">
          <div className="rule" />
          <h2 className="h2s big">
            VAPT questions, <span className="o">answered</span>
          </h2>
          <Faq items={faq} />
        </div>
      </section>

      <HereForYou />
    </div>
  );
}
