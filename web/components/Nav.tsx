"use client";

import { useEffect, useRef, useState } from "react";
import { Ink } from "./ink/Ink";
import { contactData, footerData } from "../lib/data";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    menuBtn.current?.focus();
  };

  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a href="#top" className="logo" aria-label="Plinth, back to top">
          <Ink fine>Plinth</Ink>
        </a>
        <nav aria-label="Main">
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a className="btn btn--pink" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                {contactData.cta}
              </a>
            </li>
          </ul>
          <div className="nav__menu">
            <button
              ref={menuBtn}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="menu-sheet"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div id="menu-sheet" className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet__top">
            <span className="logo">Plinth</span>
            <button ref={closeBtn} type="button" className="menu-btn" onClick={close}>
              Close
            </button>
          </div>
          <ul className="sheet__list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="sheet__foot">
            <a className="btn btn--pink" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {contactData.cta}
            </a>
            <a className="btn btn--line" href={`mailto:${footerData.email}`}>
              Email us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
