// After `vite build`: give every page its own HTML file with its own title, description and share preview,
// so GitHub Pages answers 200 (not 404) and search engines index each page. Also writes sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const meta = JSON.parse(readFileSync(join(root, "src/pages-meta.json"), "utf8"));
const shell = readFileSync(join(dist, "index.html"), "utf8");

// GitHub Pages serves folder pages at "/path/" (it redirects "/path" there), so that is the canonical address.
const pageUrl = (path) => meta.site + (path === "/" ? "/" : `${path}/`);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(path, { title, description }, { noindex = false } = {}) {
  const url = pageUrl(path);
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="XecureOne" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${meta.site}${meta.defaultImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
  if (!shell.includes("<title>XecureOne</title>")) throw new Error("index.html <title> placeholder not found");
  return shell.replace("<title>XecureOne</title>", tags);
}

for (const [path, page] of Object.entries(meta.pages)) {
  const file = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(path, page));
}

// Unknown addresses: GitHub Pages serves 404.html with a real 404 status; the app shows "Page not found".
writeFileSync(
  join(dist, "404.html"),
  render("/404", { title: "Page not found · XecureOne", description: "This page doesn't exist or has moved." }, { noindex: true })
);

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(meta.pages)
  .map((p) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

console.log(`pages: ${Object.keys(meta.pages).length} HTML files, 404.html and sitemap.xml written`);
