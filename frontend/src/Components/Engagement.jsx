// "How an engagement works": the five steps from scoping call to free retest. Homepage and VAPT page.

export default function Engagement() {
  return (
    <>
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
    </>
  );
}
