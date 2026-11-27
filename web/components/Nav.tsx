"use client";

import { useEffect, useRef, useState } from "react";
import Mark, { ArrowOut } from "./Mark";
import { contactData, hero } from "../lib/data";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      menuBtn.current?.focus();
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a className="brand" href="#top" aria-label="Plinth, back to top">
          <Mark />
          plinth
        </a>
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} className="nav__link" href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--small" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            {hero.primaryCta}
            <ArrowOut />
          </a>
        </nav>
        <button
          ref={menuBtn}
          type="button"
          className="btn btn--paper btn--small nav__menu-btn"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </div>

      {open && (
        <div className="sheet" id="menu-sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet__top">
            <a className="brand" href="#top" onClick={() => setOpen(false)}>
              <Mark />
              plinth
            </a>
            <button ref={closeBtn} type="button" className="btn btn--paper btn--small" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="sheet__links" aria-label="Menu">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            {hero.primaryCta}
            <ArrowOut />
          </a>
        </div>
      )}
    </header>
  );
}
