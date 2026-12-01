# XecureOne rebrand plan: building the approved design

Status: **v2, approved by the founder on 2026-12-01.** PRs 2 (Foundation), 3 (Homepage) and 4 (Inner pages) are built on this plan.

Version 1 of this plan (approved) covered the fixes; they are done in PR 1 (XecureOne/myweb#1): working forms, a separate HTML file per page, sitemap, faster load, auto deploy. This version covers building the new design.

## 1. What we're building

The approved homepage preview is `mockups/home-v10.html`. It is not in git, so a copy is attached to PR 2.

**Positioning:** XecureOne is a **cybersecurity product company**.
- **Products:** VaptPal is the first product (early access). CompliancePal is next (coming soon), with more planned.
- **Services, delivered with those products:**
  - VAPT
  - Compliance Readiness
  - Labs & Training

**Design:** the Palo Alto Networks homepage layout.
- **Colours:** dark #141414 background, with XecureOne violet (#8c7cff) as the accent where Palo Alto uses orange. Each service section has its own colour: VAPT yellow, Compliance green, Labs orange, VaptPal violet.
- **Type:** Plus Jakarta Sans throughout.
- **No moving animations.** No photos for now, and no AI-generated images.

**Facts confirmed by the founder** (the site states nothing beyond these):
- **Offices:** Coimbatore and Bengaluru, opening soon.
- **CERT-In:** empanelment applied for. Shown as "applied", never as granted.
- **Timelines:** web app VAPT takes 3–5 working days, mobile 4–6, network and cloud 2–5. The report is ready within 24 hours, because VaptPal ranks findings as testing happens.
- **Free retest** on every VAPT.
- **No prices** on the site. The quote is fixed and in writing, after a free 30-minute call.
- **Ongoing Security is not offered.**
- **9 partner colleges** and 600+ students trained. All 9 colleges are named.
- **No team section** for now.

## 2. Site structure and addresses

| Page | Address | From the preview |
|---|---|---|
| Home | `/` | All of home-v10 |
| Products hub | `/products/` | "Our products" cards |
| VaptPal | `/products/vaptpal/` | VaptPal section with the real demo run, plus FAQ and early-access sign-up |
| CompliancePal | `/products/compliancepal/` | "Coming soon" page with a get-notified sign-up |
| Services hub | `/services/` | Service tabs |
| VAPT | `/services/vapt/` | Web, mobile, API, network and cloud, and source code review as an add-on. Each one has its own part of the page, ready to become a separate page later |
| Compliance Readiness | `/services/compliance-readiness/` | ISO 27001, SOC 2, DPDP, RBI/SEBI vendor needs |
| Labs & Training | `/training/` | Colleges (all 9), companies, workshops |
| About | `/about/` | Rewritten for the product-company story |
| Contact | `/contact/` | Contact form and consultation booking, with both offices |
| City pages | `/vapt-services-coimbatore/`, `/vapt-services-bengaluru/`, `/vapt-services-kochi/` | Real local content only (see the SEO plan) |
| Not found | 404 | Kept from PR 1 |

**Menu:** Products · Services · Training · Customers · Company, plus **Book a consultation**. Each item opens a small dropdown menu.

**Old addresses keep working:**
- `/PenTesting` and `/SecureCodeReview` go to `/services/vapt/`.
- `/CyberSecurityTraining` goes to `/training/`.
- The 6 removed services go to `/services/`: Endpoint Security, Next-Gen Firewall, Email Security, Malware Analysis, Threat Intelligence and Cyber Legal Support.

GitHub Pages can't send a true permanent ("301") redirect. Each old address therefore becomes a tiny page that forwards the visitor instantly and tells Google where the page now lives. For true 301s, which are slightly better for search ranking, you can add Cloudflare redirect rules; I'll list them in the PR.

## 3. How it's built

**Pages are pre-rendered (the SEO fix).**
- At build time, each page is drawn to finished HTML, so Google and link previews see the full text without running JavaScript.
- The browser then attaches the interactive parts (menus, FAQ, forms) to that HTML.
- This uses Vite's own server-rendering build, so no new framework is needed.
- `scripts/pages.mjs` from PR 1 keeps adding the per-page title, description, canonical address and sitemap.

**One stylesheet with named colours.**
- Today's 8 old stylesheets (about 9,000 lines, about 256 hard-coded colours) are replaced by one design file with about 15 named colours and sizes, taken from the preview.
- The old styles are deleted page by page as each page is rebuilt.

**Removed packages.** The new design doesn't use these, which makes the site much lighter:
- **Animation:** GSAP, Framer Motion, SplitType.
- **Carousel and Lottie:** Swiper, the Lottie player.
- **Date picker:** replaced by the browser's own date-and-time field.
- **The intro animation.**

**Fonts and images.**
- **Font:** Plus Jakarta Sans replaces the JekoDEMO and Sailec fonts, so their licences are no longer an issue.
- **Images:** the AI-generated images are removed.
- **Logos:** client logos are shown as white versions.
- **Share preview:** a new share picture (og-image) in the new design.

**Search data (structured data for Google).**
- **Every page:** the business details (both offices), plus breadcrumbs on inner pages.
- **Homepage and VaptPal page:** their FAQ answers.
- **VaptPal:** listed as a software product.
- **Each service page:** listed as a service.

**Forms.**
- The contact and booking forms keep the PR 1 lead service (Cloudflare Worker sending email through Microsoft 365).
- Four new sign-up types are added to that service, each with tests:
  - newsletter
  - VaptPal early access
  - CompliancePal get-notified
  - Labs & Training enquiries
- Until the Worker is set up, the forms keep falling back to opening your email app.

**Kept:** the Chatling chat widget, the WhatsApp link, and the 404 page.

**Accessibility:**
- Text contrast meets the WCAG AA standard.
- Everything works with a keyboard, with visible focus.
- Menus and the FAQ work for screen readers.
- The layout works on phones; the preview's mobile layout is checked on a 375px-wide screen.

## 4. Checks on every PR (automatic, must pass before you merge)

Kept from PR 1:
- Worker tests
- `npm audit` with no high-risk issues
- Build
- No `localhost` addresses left in the build

New:
- Every page's HTML contains its own heading and main text (proves pre-rendering works).
- Every page's search data is valid.
- Every link inside the site goes to a page that exists.
- Every old address has its forwarding page.
- Each page's JavaScript stays under a size budget.

Before asking you to merge, I also open every changed page in a browser on desktop and phone sizes and send you screenshots.

## 5. Delivery: four PRs

**PR 1 (open now) must be merged first.** It is done, has passed all checks, and is waiting for your merge. The new work builds on it.

| PR | What | What you'll see |
|---|---|---|
| **2 · Foundation** | Pre-rendering, the design file, Plus Jakarta Sans, new header (with dropdown menus), footer and announcement bar. Animation packages and AI images removed. Old pages temporarily wrapped in the new header and footer so nothing breaks | Whole site dark with the new header and footer; faster |
| **3 · Homepage** | Every home-v10 section, homepage search data, new sign-up types in the Worker | The new homepage, live |
| **4 · Inner pages** | Products hub, VaptPal, CompliancePal, Services hub, VAPT, Compliance Readiness, Training, About, Contact, 3 city pages, old-address forwarding, old pages and styles deleted | The whole new site |
| **5 · First articles** (optional, later) | The first 3 guides from the SEO plan: what a VAPT report should contain, VA vs PT, VAPT for ISO 27001 | Blog section |

Each PR:
- gets its own branch and passing checks;
- includes browser screenshots in its description;
- is merged by you, and the site goes live automatically when you do.

## 6. Decisions I need from you

1. ~~Approve this plan.~~ Approved.
2. **Merge PR 1**, then PR 2 (PR 2 is stacked on PR 1).
3. **Sign-ups:** newsletter, early-access and get-notified sign-ups go to the same inbox as enquiries (support@xecureone.com), with a clear subject line for each. This was the recommended default; say if you want otherwise before PR 3.
4. **Chatling chat widget:** kept for now (the recommended default), reviewed after launch.

## 7. Not in this plan

- The VaptPal and CompliancePal apps themselves, and where they're hosted. The SEO plan recommends the product page on `xecureone.com/products/…` and the app on its own subdomain.
- Photos and a team section (to be added when you have them).
- Google Business Profile, Search Console and reviews: your clicks, listed in the SEO plan.
- Cloudflare security headers and 301 redirect rules: your clicks, with steps in the PRs.
- New logo or name.
