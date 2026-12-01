import{j as e}from"./index-CfuPH2pT.js";function n(){return e.jsxs(e.Fragment,{children:[e.jsxs("ol",{className:"flow",children:[e.jsxs("li",{children:[e.jsx("span",{children:"1 · Import"}),e.jsx("b",{children:"5 files"}),e.jsx("small",{children:"Nessus, OpenVAS, Burp Suite, OWASP ZAP, Trivy"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"2 · Merge"}),e.jsx("b",{children:"108 → 55"}),e.jsx("small",{children:"53 duplicates reported by more than one scanner, merged"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"3 · Rank"}),e.jsx("b",{children:"12 fix now"}),e.jsx("small",{children:"6 on CISA's exploited list, 6 with high exploit odds on internet-facing hosts"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"4 · Report"}),e.jsx("b",{children:"1 HTML report"}),e.jsx("small",{children:"Top 5 for this week, evidence and fix steps for every finding"})]})]}),e.jsxs("div",{className:"vp-grid",children:[e.jsxs("figure",{className:"term",children:[e.jsxs("figcaption",{className:"tbar",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("span",{children:'vaptpal import engagement/* --client "Sample Fintech" --exposure internet'})]}),e.jsxs("pre",{children:[`burp-portal.xml: Burp, 6 results
nessus-external-internal.nessus: Nessus, 26 results
openvas-internal.xml: OpenVAS, 23 results
trivy-payments-api.json: Trivy, 6 results
zap-portal.json: ZAP, 47 results

Sample Fintech Pvt Ltd · `,e.jsx("b",{children:"55 findings"}),` from 5 files
(108 results, 53 duplicates merged)
  `,e.jsx("span",{className:"r",children:"FIX NOW     12"}),`   (6 actively exploited, 6 high exploit
                     chance on internet-facing hosts)
  `,e.jsx("span",{className:"y",children:"FIX SOON     9"}),`
  `,e.jsx("span",{className:"bl",children:"PLAN        20"}),`
  `,e.jsx("span",{className:"gy",children:"TRACK       14"}),`
Top 5 to fix this week:
  1. Apache Log4j RCE (CVE-2021-44228) · api · tcp/8080
     `,e.jsx("span",{className:"r",children:"Actively exploited (CISA KEV since 10 Dec 2021)"}),`
  2. PAN-OS GlobalProtect (CVE-2024-3400) · vpn · tcp/443
     `,e.jsx("span",{className:"r",children:"Actively exploited (CISA KEV since 12 Apr 2024)"}),`
  3. Jenkins file read (CVE-2024-23897) · build · tcp/8080
     `,e.jsx("span",{className:"r",children:"Actively exploited (CISA KEV since 19 Aug 2024)"}),`
Report: out/report.html   Data: out/findings.json`]})]}),e.jsxs("div",{className:"feat",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"Ranked by real attacks"}),e.jsx("p",{children:"CISA's Known Exploited Vulnerabilities list and FIRST's EPSS exploit-likelihood score, weighed by whether the host faces the internet."})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"A reason for every finding"}),e.jsx("p",{children:`"Actively exploited (CISA KEV since 10 Dec 2021)". Developers see why it's urgent, not just a CVSS number.`})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Duplicates merged across scanners"}),e.jsx("p",{children:"The same Log4j issue found by Nessus and OpenVAS becomes one finding, with both pieces of evidence."})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Blocks risky releases in CI"}),e.jsxs("p",{children:[e.jsx("code",{children:"--fail-on fix-now"})," stops a build when a container has an actively exploited vulnerability."]})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Never scans anyone"}),e.jsx("p",{children:"VaptPal only reads results from tools you already run under your own authorisation. Works offline with a saved copy of the exploit data."})]})]})]})]})}function i(){return e.jsx("p",{className:"src note",children:`Figures from VaptPal's sample engagement (synthetic data, "Sample Fintech Pvt Ltd"); exploit data from CISA KEV of 27 Nov 2026 and EPSS of 28 Nov 2026.`})}export{i as D,n as V};
