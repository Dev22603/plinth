"use client";

import { useEffect, useState } from "react";
import { contactData } from "../../lib/data";
import Mark from "../ui/Mark";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "How we work", href: "#process" },
  { label: "Local", href: "#local" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav" id="site-nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav__inner">
        <a href="#top" className="nav__brand" aria-label="Plinth, back to top">
          <Mark className="nav__mark" />
          <span>Plinth</span>
        </a>

        <div className="nav__dial" aria-hidden="true">
          <svg viewBox="0 0 40 22">
            <path d="M2 20 A18 18 0 0 1 38 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
            <line x1="0" y1="20.5" x2="40" y2="20.5" stroke="currentColor" strokeWidth="1.5" />
            <g className="nav__dial-sun">
              <circle cx="38" cy="20" r="3.6" />
            </g>
          </svg>
          <span id="day-label">Dawn</span>
        </div>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
          <a className="btn btn--nav" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            {contactData.cta}
            <span className="sr-only"> (opens the project form in a new tab)</span>
          </a>
        </nav>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className="menu" hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--primary menu__cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          {contactData.cta}
          <span className="sr-only"> (opens the project form in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
