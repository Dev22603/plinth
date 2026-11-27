"use client";

import { useEffect, useState } from "react";
import { navLinks, contactData, hero } from "../lib/data";
import { Arrow, Mark } from "./Signage";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a href="#top" className="nav__brand" aria-label="Plinth, back to top">
          <Mark className="nav__mark" />
          <span>Plinth</span>
        </a>
        <nav aria-label="Main" className="nav__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          <span className="nav__cta-tile">
            <Arrow dir="right" />
          </span>
          {hero.cta}
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-bars" aria-hidden="true" data-open={open} />
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="menu" className="menu" data-open={open} hidden={!open}>
        <nav aria-label="Mobile" className="wrap menu__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              <span className="menu__tile">
                <Arrow dir="down" />
              </span>
              {l.label}
            </a>
          ))}
          <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="menu__cta">
            <span className="menu__tile">
              <Arrow dir="right" />
            </span>
            {hero.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
