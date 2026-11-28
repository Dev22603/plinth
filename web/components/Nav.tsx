"use client";

import { useEffect, useRef, useState } from "react";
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
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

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
    // Focus moves into the menu when it opens and back to its button when it closes.
    if (open) menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    else if (wasOpen.current) btn.current?.focus();
    wasOpen.current = open;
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
          <svg className="nav-draft-ico" viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M1.5 0.75h9v12.5h-9z M3.5 4.5h5 M3.5 7h5 M3.5 9.5h3" /></svg>
          {scope.empty ? "Start your draft" : <>Your draft <span className="nav-draft-n">· {scope.phases.length} steps</span></>}
        </a>
        <button
          ref={btn}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div id="menu" ref={menu} className="menu" data-open={open || undefined} hidden={!open}>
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
