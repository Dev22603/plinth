"use client";

import { useEffect, useState } from "react";
import { contactData } from "../../lib/data";
import Mark from "./Mark";

const LINKS = [
  { href: "#services", label: "Services" },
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
      <div className="wrap nav-row">
        <a className="wordmark" href="#top" aria-label="Plinth, back to top">
          <Mark />
          <span>Plinth</span>
        </a>
        <nav aria-label="Main" className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn-sm nav-cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          Start a project
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="menu-sheet" className="menu-sheet" hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <a className="btn btn-inverse" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          Start a project
        </a>
      </div>
    </header>
  );
}
