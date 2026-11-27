"use client";

import { useEffect, useRef, useState } from "react";
import { contactData, footerData } from "../lib/data";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const [field, setField] = useState("paper");
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  // The bar takes the colour field of whatever section is under it.
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const y = 32;
      const sections = document.querySelectorAll<HTMLElement>("main [data-field], footer[data-field]");
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          setField(s.dataset.field || "paper");
          return;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav" data-field={open ? "ink" : field}>
      <div className="wrap nav__inner">
        <a className="nav__mark" href="#top" aria-label="Plinth, back to top" onClick={() => setOpen(false)}>
          Plinth
        </a>
        <nav aria-label="Main" className="nav__main">
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--sm nav__cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          Start a project
        </a>
        <button
          ref={btnRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="menu" className="menu" data-field="ink" hidden={!open}>
        <nav aria-label="Menu" className="wrap menu__inner">
          <ul className="menu__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu__foot">
            <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              Start a project
            </a>
            <a className="tlink" href={`mailto:${footerData.email}`}>
              {footerData.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
