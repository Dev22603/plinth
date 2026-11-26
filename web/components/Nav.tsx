"use client";

import { useEffect, useState } from "react";
import { useScope } from "./ScopeContext";
import { PlinthMark } from "./Pictogram";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "How it runs" },
  { href: "#about", label: "Studio" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { scope } = useScope();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="nav" data-scrolled={scrolled || undefined}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap nav-in">
        <a href="#scope" className="brand" aria-label="Plinth, back to the top">
          <PlinthMark size={22} />
          <span>Plinth</span>
        </a>
        <nav aria-label="Main" className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a href="#draft" className="nav-draft">
          <span className="nav-draft-dot" aria-hidden="true" />
          {scope.empty ? "Start your draft" : <>Your draft <span className="nav-draft-n">{scope.phases.length} steps</span></>}
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="menu" className="menu" data-open={open || undefined} hidden={!open}>
        <nav aria-label="Mobile">
          <a href="#scope" onClick={() => setOpen(false)}>Scope tool</a>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
