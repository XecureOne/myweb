# XecureOne rebrand and fix plan

Status: **Draft, waiting for the founder's approval.** No site code changes until this is approved.

## 1. Goal

Turn xecureone.com from "a list of every security service" into a **product-led security company** site:
products first, a few core services second, labs and training as their own line, all in one dark,
confident look inspired by how Palo Alto Networks presents its platforms (structure and feel only:
none of their colours, logos, images or wording).

At the same time, fix what the review found: broken forms, pages Google can't index, slow first load,
outdated packages.

**Keep:** the current React/Vite code, layout, components, fonts, logo, animations that help.
**Change:** colours, page structure, navigation, content, and everything under "Fixes" below.

## 2. New site structure

| Section | Pages | Accent colour |
|---|---|---|
| **Products** | VaptPal | Violet (the brand colour) |
| **Services** (core only) | Penetration Testing (web, mobile, API, network) · Secure Code Review · Compliance readiness (ISO 27001 / SOC 2 / DPDP) | Cyan |
| **Labs & Training** | Hands-on labs · Training programmes (team awareness + technical) | Green |
| Company | About · Contact | Brand violet |

**Removed from the site** (redirected to Services so old links still work): Endpoint Security, Next-Gen Firewall,
Email Security, Malware Analysis, Threat Intelligence, Cyber Legal Support.

Navigation: `Products · Services · Labs & Training · About` + one button, **Book a demo**.
Each top item opens a small menu listing its pages (like Palo Alto's "Platforms" menu).

URLs become lower-case and readable: `/products/vaptpal`, `/services/penetration-testing`,
`/labs`, `/training`. Old URLs (`/PenTesting` etc.) redirect to the new ones.

## 3. Home page, section by section

Modelled on the Palo Alto pattern: one strong hero, then **one full-width block per section, each in its
own accent colour**, with a short claim, 2–3 numbers and one button.

1. **Hero** (dark): one line on what XecureOne is now, e.g. *"Security products and testing for teams that ship fast."* Buttons: **See VaptPal** · **Book a demo**.
2. **Products block** (violet): VaptPal: *"Scanner output in, ranked fix list out."* Short animated sample of the report. Numbers: scanners supported, duplicates removed in the demo, time to first report.
3. **Services block** (cyan): the three core services as cards. Number: certified testers (CEH/OSCP), engagements delivered.
4. **Labs & Training block** (green): labs and training as two cards. Numbers: lab rooms, people trained.
5. **Proof**: client testimonials (kept), partner logos.
6. **How we work**: the 5-step process (kept, restyled).
7. **Final call to action** + footer.

Numbers will only be ones you give me; no invented statistics.

## 4. Look and feel

- **Dark theme**: near-black background, white text, one accent per section, thin diagonal-line patterns as the
  graphic motif (our own, not Palo Alto's).
- **Colours become variables.** Today the CSS has ~256 hard-coded colours across 9,000 lines; they become
  about 12 named colours in one file, so the next rebrand is a one-file change.
- Every text/background pair checked for contrast (WCAG AA).
- **Intro animation**: shortened to under 1 second, played once per visit, skipped for people who prefer reduced motion.
  Content is never hidden behind it.
- Fonts and logo unchanged.

## 5. Fixes (from the review)

| Problem | Fix |
|---|---|
| Contact and booking forms send to `localhost` and never arrive | Forms post to a small Cloudflare Worker (the domain is already on Cloudflare) that emails you and appends a row to a Google Sheet. Spam protection with Cloudflare Turnstile. No server or database to run. |
| Every page except home returns "404" to Google | Each page is pre-rendered to its own HTML file at build time, with its own title, description and share preview; `sitemap.xml` added. |
| 1.5 MB of JavaScript, 51 MB of images | Pages load their code only when visited; images converted to WebP/AVIF at the right size (the 11.5 MB GIF becomes a short video or is dropped). |
| Admin panel shipped to every visitor | Removed from the public site. Leads go to email + Google Sheet instead. |
| Back end with open endpoints and CORS | Retired (replaced by the Worker). Kept in git history if ever needed. |
| 13 vulnerable packages | Updated; `npm audit` must be clean. |
| Manual deploys from a laptop | GitHub Actions builds and deploys on every merge to `main`. |
| No security headers | Added through Cloudflare: CSP, HSTS, frame and referrer rules. A security company's site should pass its own scan. |
| Typos ("Consultaion", "We are these…") | Fixed during the content rewrite. |

## 6. Delivery: four PRs, each one live after you merge it

1. **Fixes**: working forms, pre-rendered pages, auto deploy, package updates, intro shortened, images compressed. *Visible design unchanged.* This one stops losing leads immediately.
2. **Theme**: colours to variables, then the dark theme and section accents across all pages.
3. **New structure**: navigation, home page blocks, Services trimmed to three, Labs & Training section, redirects.
4. **VaptPal product page**: what it does, the sample report, how to try it.

Each PR gets a preview link to check before you merge.

## 7. What I need from you

1. **Accent colours:** keep violet as the main brand colour (recommended), or would you like to see 2–3 palette mock-ups first?
2. **Primary services:** are Penetration Testing, Secure Code Review and Compliance readiness the right three?
3. **Labs & Training:** what you offer today (lab names, course names, who it's for, online or in person). The `course_labs`, `lab_automation` and `bsoft-lms` repos suggest labs exist; tell me what's ready to show.
4. **Numbers you can stand behind** for each section (clients, tests delivered, people trained…).
5. **Where leads should go:** which inbox, and is a Google Sheet fine?
6. **Cloudflare access** for the form Worker and headers: you'll do the clicks or add me as a member; no passwords shared.
7. **Team:** JABEZ-A and Sudershan2006 are org owners. Should they review these PRs?

## 8. Not in this plan

- New logo or name.
- Blog, pricing pages, customer login.
- Any VaptPal web app (that comes after VaptPal's validation calls).
