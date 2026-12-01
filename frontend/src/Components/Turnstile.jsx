import { useEffect, useRef } from "react";
import { TURNSTILE_SITE_KEY } from "../lib/leads";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading;

function loadScript() {
  if (window.turnstile) return Promise.resolve();
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return loading;
}

/** Cloudflare's spam check. Renders nothing until a site key is configured. */
export default function Turnstile({ onToken }) {
  const box = useRef(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return undefined;
    let id;
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !box.current) return;
        id = window.turnstile.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "auto",
          callback: onToken,
          "expired-callback": () => onToken(""),
        });
      })
      .catch(() => onToken(""));
    return () => {
      cancelled = true;
      if (id !== undefined) window.turnstile?.remove(id);
    };
  }, [onToken]);

  return TURNSTILE_SITE_KEY ? <div ref={box} style={{ margin: "0.5rem 0" }} /> : null;
}
