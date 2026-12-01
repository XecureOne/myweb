// The breadcrumb trail for a page, from pages-meta.json: each inner page names its short "crumb" label and,
// optionally, its "parent" page. Used by the visible breadcrumbs and by the BreadcrumbList search data, so the
// two always agree. Plain JavaScript: scripts/pages.mjs imports it too.

/** @returns {{ path: string, name: string }[]} Home first, the page itself last. Empty for the homepage. */
export function crumbsFor(path, pages) {
  if (path === "/" || !pages[path]) return [];
  const trail = [];
  for (let p = path; p && p !== "/"; p = pages[p].parent) {
    if (!pages[p] || trail.some((c) => c.path === p)) throw new Error(`pages-meta.json: bad parent chain at ${p}`);
    trail.unshift({ path: p, name: pages[p].crumb || pages[p].title });
  }
  return [{ path: "/", name: "Home" }, ...trail];
}

/** The address a page is served at: GitHub Pages serves folder pages at "/path/". */
export const slash = (path) => (path === "/" ? "/" : `${path}/`);
