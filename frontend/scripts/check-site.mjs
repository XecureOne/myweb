// Checks the built site in dist/ (run after `npm run build`; CI runs it on every PR):
//  1. every page is pre-rendered: its HTML has the header, footer, an <h1> and real text, without JavaScript;
//  2. every page has its own title and canonical address, and 404.html is noindex;
//  3. search data (JSON-LD) parses, every page has the business details and inner pages their breadcrumbs;
//  4. every link inside the site points to a page or file that exists, never to an old (forwarded) address;
//  5. every old address has its forwarding page;
//  6. JavaScript stays within its size budget.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const meta = JSON.parse(readFileSync(join(root, "src/pages-meta.json"), "utf8"));

// Gzipped size limits in KB. The main bundle holds React, the router, the header and footer; each page's own
// code loads separately. Raise these only on purpose.
const BUDGET = { entry: 110, chunk: 30 };

const problems = [];
const fail = (msg) => problems.push(msg);
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

const files = Object.keys(meta.pages).map((p) => [p, p === "/" ? "index.html" : `${p.slice(1)}/index.html`]);
files.push(["/404", "404.html"]);

for (const [path, file] of files) {
  const full = join(dist, file);
  if (!existsSync(full)) {
    fail(`${path}: ${file} missing`);
    continue;
  }
  const html = readFileSync(full, "utf8");
  const app = html.slice(html.indexOf('<div id="root">'));
  const info = path === "/404" ? meta.notFound : meta.pages[path];

  // 1. Pre-rendered content.
  if (!/<header class="site-header"/.test(app)) fail(`${path}: header not pre-rendered`);
  if (!/<footer class="site-footer"/.test(app)) fail(`${path}: footer not pre-rendered`);
  const h1 = app.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!h1 || !text(h1[1]).trim()) fail(`${path}: no pre-rendered <h1>`);
  const main = app.match(/<main id="main">([\s\S]*?)<\/main>/);
  const words = main ? text(main[1]).trim().split(" ").length : 0;
  if (words < (path === "/404" ? 10 : 100)) fail(`${path}: only ${words} words pre-rendered in <main>`);

  // 2. Head tags.
  if (!html.includes(`<title>${info.title.replace(/&/g, "&amp;")}</title>`)) fail(`${path}: wrong or missing <title>`);
  if ((html.match(/<title>/g) || []).length !== 1) fail(`${path}: more than one <title>`);
  if (path === "/404") {
    if (!html.includes('name="robots" content="noindex"')) fail("404.html: not noindex");
  } else if (!html.includes(`<link rel="canonical" href="${meta.site}${path === "/" ? "/" : `${path}/`}"`)) {
    fail(`${path}: wrong or missing canonical`);
  }

  // 3. Search data: each block parses, the page has the blocks it lists, and FAQ data matches the visible FAQ.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== (info.structuredData || []).length) {
    fail(`${path}: ${blocks.length} JSON-LD blocks, expected ${(info.structuredData || []).length}`);
  }
  const types = [];
  for (const [, json] of blocks) {
    try {
      const data = JSON.parse(json);
      types.push(data["@type"]);
      if (data["@context"] !== "https://schema.org" || !data["@type"]) fail(`${path}: JSON-LD without @context or @type`);
      if (data["@type"] === "FAQPage") {
        const shown = [...app.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((m) => text(m[1]).trim());
        const listed = data.mainEntity.map((q) => q.name);
        if (JSON.stringify(shown) !== JSON.stringify(listed)) fail(`${path}: FAQ search data doesn't match the questions on the page`);
      }
    } catch (e) {
      fail(`${path}: JSON-LD does not parse (${e.message})`);
    }
  }
  if (path !== "/404") {
    if (!types.includes(meta.organization["@type"])) fail(`${path}: no business details (organization) in search data`);
    if (path !== "/" && !types.includes("BreadcrumbList")) fail(`${path}: no breadcrumbs in search data`);
  }

  // 4. Internal links.
  for (const [, href] of app.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    const clean = href.split(/[?#]/)[0];
    const target = join(dist, decodeURIComponent(clean));
    const ok =
      clean === "/" ||
      (existsSync(target) && statSync(target).isFile()) ||
      existsSync(join(target, "index.html"));
    if (!ok) fail(`${path}: link to ${href} goes nowhere`);
    const bare = clean.replace(/\/+$/, "");
    if (meta.redirects[bare]) fail(`${path}: links to old address ${href}; link to ${meta.redirects[bare]}/ instead`);
  }
}

// 5. Forwarding pages at the old addresses.
for (const [from, to] of Object.entries(meta.redirects)) {
  const file = join(dist, from.slice(1), "index.html");
  if (!existsSync(file)) {
    fail(`${from}: forwarding page missing`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (!html.includes(`<link rel="canonical" href="${meta.site}${to}/"`)) fail(`${from}: forwarding page doesn't point to ${to}/`);
  if (!html.includes('name="robots" content="noindex"')) fail(`${from}: forwarding page not noindex`);
  if (!existsSync(join(dist, to.slice(1), "index.html"))) fail(`${from}: forwards to ${to}/, which doesn't exist`);
}

// 6. JavaScript budget.
const entry = readFileSync(join(dist, "index.html"), "utf8").match(/<script type="module" crossorigin src="\/(assets\/[^"]+\.js)"/);
if (!entry) fail("index.html: main script not found");
for (const f of readdirSync(join(dist, "assets")).filter((f) => f.endsWith(".js"))) {
  const kb = gzipSync(readFileSync(join(dist, "assets", f))).length / 1024;
  const limit = entry && entry[1] === `assets/${f}` ? BUDGET.entry : BUDGET.chunk;
  if (kb > limit) fail(`assets/${f}: ${kb.toFixed(1)} KB gzipped, over the ${limit} KB budget`);
}

if (problems.length) {
  console.error(`Site check failed:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `Site check passed: ${files.length} pages pre-rendered, links resolve, ${Object.keys(meta.redirects).length} old addresses forward, JavaScript within budget.`
);
