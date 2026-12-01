// After the client and server builds: write every page's own HTML file with its full pre-rendered text,
// its title, description and share preview, and links to that page's CSS and JavaScript (so nothing flashes
// unstyled). GitHub Pages then answers 200 (not 404) and search engines read each page without running
// JavaScript. Also writes 404.html and sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const meta = JSON.parse(readFileSync(join(root, "src/pages-meta.json"), "utf8"));
const manifest = JSON.parse(readFileSync(join(dist, ".vite/manifest.json"), "utf8"));
const shell = readFileSync(join(dist, "index.html"), "utf8");
const faq = JSON.parse(readFileSync(join(root, "src/content/faq.json"), "utf8"));
const { render } = await import(pathToFileURL(join(root, "dist-ssr/entry-server.js")).href);

// GitHub Pages serves folder pages at "/path/" (it redirects "/path" there), so that is the canonical address.
const pageUrl = (path) => meta.site + (path === "/" ? "/" : `${path}/`);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TITLE = "<title>XecureOne</title>";
const ROOT = '<div id="root"></div>';
for (const marker of [TITLE, ROOT, "</head>"]) if (!shell.includes(marker)) throw new Error(`index.html: ${marker} not found`);

// The CSS and JavaScript chunks a lazily loaded page module needs (beyond what the main entry already loads).
function assetsFor(module) {
  const key = join("src", module).replace(/\\/g, "/");
  if (!manifest[key]) throw new Error(`manifest has no entry for ${key}`);
  const css = new Set();
  const js = new Set();
  const walk = (k) => {
    const chunk = manifest[k];
    if (!chunk || js.has(chunk.file) || chunk.isEntry) return;
    js.add(chunk.file);
    (chunk.css || []).forEach((c) => css.add(c));
    (chunk.imports || []).forEach(walk);
  };
  walk(key);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ];
}

// Search data (JSON-LD) a page lists under "structuredData" in pages-meta.json.
const STRUCTURED = {
  organization: () => meta.organization,
  faq: () => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }),
};
// "<" is escaped so no text inside the data can close the script tag.
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

async function page(path, { title, description, module, structuredData = [] }, { noindex = false, url = path } = {}) {
  const canonical = pageUrl(path);
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="XecureOne" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${meta.site}${meta.defaultImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...structuredData.map((name) => {
      if (!STRUCTURED[name]) throw new Error(`${path}: unknown structuredData "${name}"`);
      return jsonLd(STRUCTURED[name]());
    }),
  ].join("\n    ");
  // After the main stylesheet, in the same order the browser would add them when the page loads its module.
  const assets = assetsFor(module).join("\n    ");
  const body = await render(url);
  if (!body.includes('id="main"')) throw new Error(`pre-render of ${url} produced no page`);
  return shell
    .replace(TITLE, tags)
    .replace("</head>", `  ${assets}\n  </head>`)
    .replace(ROOT, `<div id="root">${body}</div>`);
}

for (const [path, info] of Object.entries(meta.pages)) {
  const file = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, await page(path, info));
}

// Unknown addresses: GitHub Pages serves 404.html with a real 404 status; the app shows "Page not found".
writeFileSync(join(dist, "404.html"), await page("/404", meta.notFound, { noindex: true, url: "/404" }));

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(meta.pages)
  .map((p) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

// The manifest is a build detail; don't publish it.
rmSync(join(dist, ".vite"), { recursive: true, force: true });

console.log(`pages: ${Object.keys(meta.pages).length} pre-rendered HTML files, 404.html and sitemap.xml written`);
