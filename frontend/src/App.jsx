import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import pagesMeta from "./pages-meta.json";
import SiteHeader, { Announcement } from "./Components/SiteHeader";
import SiteFooter from "./Components/SiteFooter";
import { Newsletter, SignupProvider } from "./Components/Signup";

// Every page is listed once, in pages-meta.json, with its module. The router, the build-time
// pre-renderer and scripts/pages.mjs all read that list.
const modules = import.meta.glob("./Pages/**/*.jsx");
const page = (module) => {
  if (!modules[module]) throw new Error(`pages-meta.json: no such page module ${module}`);
  return lazy(modules[module]);
};
const routes = Object.entries(pagesMeta.pages).map(([path, p]) => ({ path, Page: page(p.module) }));
const NotFound = page(pagesMeta.notFound.module);

const clean = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

// Keep the tab title right and start each new page at the top when moving between pages without a reload.
function usePageChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = Object.entries(pagesMeta.pages).find(([p]) => p.toLowerCase() === clean(pathname).toLowerCase());
    document.title = (meta ? meta[1] : pagesMeta.notFound).title;
    window.scrollTo(0, 0);
  }, [pathname]);
}

export default function App() {
  usePageChange();
  return (
    <SignupProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Announcement />
      <SiteHeader />
      <main id="main">
        <Suspense fallback={null}>
          <Routes>
            {routes.map((r) => (
              <Route key={r.path} path={r.path} element={<r.Page />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Newsletter />
      <SiteFooter />
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar closeButton={false} theme="dark" />
    </SignupProvider>
  );
}
