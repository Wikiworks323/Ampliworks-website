import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./topbar.css";
import webLogo from "../../img/Ampliworks logo 230725-01 1.png";
import { servicesByGroup } from "../../data/services";

const columns = [
  ["HR technology", servicesByGroup("hr")],
  ["Platforms", servicesByGroup("platforms")],
  ["Data, AI and apps", servicesByGroup("more")],
];

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef(null);
  const triggerRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();

  // Close menus whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close menus on outside click or Escape, returning focus to the control that opened them.
  useEffect(() => {
    if (!servicesOpen && !menuOpen) return;
    const onDown = (e) => {
      if (!servicesRef.current?.contains(e.target)) setServicesOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        triggerRef.current?.focus();
      } else {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen, menuOpen]);

  // Close the services panel when keyboard focus leaves it.
  const onServicesBlur = (e) => {
    if (!servicesRef.current?.contains(e.relatedTarget)) setServicesOpen(false);
  };

  const serviceActive = columns.flatMap(([, items]) => items).some((s) => s.path === pathname);

  return (
    <header className="aw-topbar">
      <a className="aw-skip" href="#main">
        Skip to content
      </a>
      <div className="aw-topbar__inner">
        <Link to="/" className="aw-topbar__logo" aria-label="AmpliWorks home">
          <img height={30} src={webLogo} alt="AmpliWorks" />
        </Link>

        <button
          ref={toggleRef}
          className="aw-topbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="aw-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true"></i>
          <span className="aw-sr">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>

        <nav id="aw-nav" className={`aw-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main">
          <ul className="aw-nav__list">
            <li>
              <NavLink end to="/" className="aw-nav__link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/aboutUs" className="aw-nav__link">
                About us
              </NavLink>
            </li>
            <li className="aw-nav__services" ref={servicesRef} onBlur={onServicesBlur}>
              <button
                ref={triggerRef}
                className={`aw-nav__link aw-nav__trigger ${serviceActive ? "active" : ""}`}
                aria-expanded={servicesOpen}
                aria-controls="aw-services-panel"
                onClick={() => setServicesOpen((o) => !o)}
              >
                Services <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
              </button>
              <div id="aw-services-panel" className={`aw-panel ${servicesOpen ? "is-open" : ""}`}>
                {columns.map(([label, items]) => (
                  <div key={label} className="aw-panel__col">
                    <p className="aw-panel__label">{label}</p>
                    {items.map((s) => (
                      <NavLink key={s.slug} to={s.path} className="aw-panel__link">
                        {s.nav}
                      </NavLink>
                    ))}
                  </div>
                ))}
              </div>
            </li>
            <li>
              <NavLink to="/careers" className="aw-nav__link">
                Careers
              </NavLink>
            </li>
            <li>
              <NavLink to="/contactUs" className="aw-nav__link">
                Contact us
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="aw-topbar__contact">
          <span>
            <i className="fa-solid fa-phone" aria-hidden="true"></i>{" "}
            <a href="tel:+13208533351">+1-320-853-3351</a> /{" "}
            <a href="tel:+13025585877">+1-302-558-5877</a>
          </span>
          <a href="mailto:sales@ampliworks.com">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i> sales@ampliworks.com
          </a>
        </div>
      </div>
    </header>
  );
}
