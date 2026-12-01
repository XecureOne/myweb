import React, { lazy, Suspense, useEffect, useState } from "react";

import { Routes, Route, useLocation } from "react-router-dom";
import pagesMeta from "./pages-meta.json";
import { AnimatePresence } from "framer-motion";
const HomePage = lazy(() => import("./Pages/HomePage"));
const AboutPage = lazy(() => import("./Pages/AboutPage"));
const ContactPageFinal = lazy(() => import("./Pages/ContactPageFinal"));

const PenTesting = lazy(() => import("./Pages/Services/Penetration Testing"));
const Endpointsecurity = lazy(() => import("./Pages/Services/Endpointsecurity"));
const NextGenerationFirewall = lazy(() => import("./Pages/Services/Next-Gen Firewall"));
const Emailsecurity = lazy(() => import("./Pages/Services/Email Security Proactive"));
const MalwareAnalysis = lazy(() => import("./Pages/Services/Malware Analysis"));
const CyberLegelSupport = lazy(() => import("./Pages/Services/Cyberlegal Support"));
const CyberSecurityTraining = lazy(() => import("./Pages/Services/CyberSecurity Training"));
const SecureCodeReview = lazy(() => import("./Pages/Services/Secure Code Review"));
const ThreatIntelligence = lazy(() => import("./Pages/Services/Threat Intelligence"));

import Header from "./Components/Header";
import Intro from "./Components/Intro";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "react-datepicker/dist/react-datepicker.css";
import ScrollToTop from "./ScrollToTop";

const NotFound = lazy(() => import("./Pages/NotFound"));

// The intro plays once per visit, only on the home page, and never for people who ask for less motion.
function introWanted() {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem("introSeen");
  } catch {
    return true;
  }
}

// Keep the tab title right when moving between pages without a reload (each page's HTML sets it on first load).
function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pagesMeta.pages[pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname];
    if (page) document.title = page.title;
  }, [pathname]);
}

function WebsiteRouter() {
  const [showIntro, setShowIntro] = useState(introWanted);
  usePageTitle();

  if (showIntro) {
    return (
      <Intro
        onFinish={() => {
          try {
            sessionStorage.setItem("introSeen", "1");
          } catch {
            /* private mode: the intro just plays again next time */
          }
          setShowIntro(false);
        }}
      />
    );
  }

  return (
    <div>
      <div className="head">
        <Header />
      </div>
      <ScrollToTop/>
      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPageFinal />} />
          <Route path="/PenTesting" element={<PenTesting />} />
          <Route path="/EndpointSecurity" element={<Endpointsecurity />} />
          <Route
            path="/NextGenerationFirewall"
            element={<NextGenerationFirewall />}
          />
          <Route path="/EmailSecurity" element={<Emailsecurity />} />
          <Route path="/MalwareAnalysis" element={<MalwareAnalysis />} />
          <Route path="/CyberLegelSupport" element={<CyberLegelSupport />} />
          <Route
            path="/CyberSecurityTraining"
            element={<CyberSecurityTraining />}
          />
          <Route path="/SecureCodeReview" element={<SecureCodeReview />} />
          <Route path="/ThreatIntelligence" element={<ThreatIntelligence />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </AnimatePresence>
    </div>
  );
}

export default WebsiteRouter;
