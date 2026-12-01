import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ANNOUNCEMENT, MENU } from "../site";
import logo from "../assets/logo-mark.png";

export function Logo() {
  return (
    <Link className="brand" to="/" aria-label="XecureOne home">
      <img src={logo} alt="" width="38" height="27" />
      <b>XecureOne</b>
    </Link>
  );
}

export function Announcement() {
  return (
    <div className="announce">
      <p>
        {ANNOUNCEMENT.text} <Link className="ul" to={ANNOUNCEMENT.link.to}>{ANNOUNCEMENT.link.label}</Link>
      </p>
    </div>
  );
}

function Dropdown({ item, open, onToggle, onClose }) {
  const id = useId();
  return (
    <li className={open ? "dd open" : "dd"}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        {item.label}
      </button>
      <ul id={id} className="dd-panel">
        {item.items.map((sub) =>
          <li key={sub.label}>
            {sub.to ? (
              <Link to={sub.to} onClick={onClose}>
                <b>{sub.label}</b>
                {sub.note && <small>{sub.note}</small>}
              </Link>
            ) : (
              <span className="soon">
                <b>{sub.label}</b>
                {sub.note && <small>{sub.note}</small>}
              </span>
            )}
          </li>
        )}
      </ul>
    </li>
  );
}

export default function SiteHeader() {
  const [openItem, setOpenItem] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const { pathname } = useLocation();

  // Close menus on navigation, Escape and clicks outside the header.
  useEffect(() => {
    setOpenItem(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenItem(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenItem(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const close = () => {
    setOpenItem(null);
    setMobileOpen(false);
  };

  return (
    <header className="site-header" ref={navRef}>
      <div className="wrap nav">
        <Logo />
        <nav aria-label="Main" className={mobileOpen ? "menu open" : "menu"} id="main-menu">
          <ul>
            {MENU.map((item) => (
              <Dropdown
                key={item.label}
                item={item}
                open={openItem === item.label}
                onToggle={() => setOpenItem(openItem === item.label ? null : item.label)}
                onClose={close}
              />
            ))}
          </ul>
          <Link className="pill sm mobile-only" to="/contact/#book" onClick={close}>
            Book a consultation
          </Link>
        </nav>
        <div className="right">
          <Link className="acct" to="/contact/">Contact us</Link>
          <Link className="pill sm" to="/contact/#book">Book a consultation</Link>
          <button
            type="button"
            className="burger"
            aria-expanded={mobileOpen}
            aria-controls="main-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
