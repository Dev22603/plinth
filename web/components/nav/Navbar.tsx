"use client";

import { useEffect, useState } from "react";
import { Mark } from "../ui/Icons";
import { contactData } from "../../lib/data";

const LINKS = [
  { href: "#layers", label: "Layers" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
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
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav__bar">
        <a className="nav__brand" href="#top" aria-label="Plinth, back to top" onClick={() => setOpen(false)}>
          <Mark />
          <span>Plinth</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn--primary btn--sm nav__cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          Start a project<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-lines" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="mobile-menu" className="menu" hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn--primary menu__cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Start a project<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
