"use client";

import { useEffect, useRef, useState } from "react";
import { contactData, footerData } from "../../lib/data";
import Wordmark from "../ui/Wordmark";

const LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#rooms", label: "What we build" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top" aria-label="Plinth, back to the top">
          <Wordmark />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--small nav-cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          <span className="btn-dot" aria-hidden="true" />
          Start a project
        </a>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Menu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="btn-dot" aria-hidden="true" />
            Start a project
          </a>
          <a className="text-link" href={`mailto:${footerData.email}`}>
            {footerData.email}
          </a>
        </div>
      </div>
    </header>
  );
}
