"use client";

import { useEffect, useState } from "react";
import Mark from "./Mark";
import { contactData, sheets, pad2 } from "../lib/data";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // The mobile menu is the drawing-set index: every sheet, in order.
  const index = sheets.filter((s) => s.label);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Plinth, back to top">
          <Mark />
          <span>Plinth</span>
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary nav-cta" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
          {contactData.formLabel}
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="sheet-index"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="menu" id="sheet-index">
          <ol aria-label="Sheet index">
            {index.map((s) => {
              const n = sheets.findIndex((x) => x.id === s.id) + 1;
              const href = s.id === "work-dsa-tracker" ? "#work" : `#${s.id}`;
              return (
                <li key={s.id}>
                  <a href={href} onClick={() => setOpen(false)}>
                    {s.label}
                    <span className="mono">Sheet {pad2(n)}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <a className="btn btn-primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {contactData.formLabel}
          </a>
        </div>
      ) : null}
    </header>
  );
}
