"use client";

import { useEffect, useState } from "react";
import { contactData, footerData } from "../../lib/data";
import ViewSwitch from "../source/ViewSwitch";
import { useView } from "../source/ViewProvider";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { global, setGlobal } = useView();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.documentElement.classList.add("is-locked");
    window.addEventListener("keydown", close);
    return () => {
      document.documentElement.classList.remove("is-locked");
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__bar wrap">
        <a className="logo" href="#top" aria-label="Plinth, back to the top">
          Plinth
        </a>

        <nav className="nav__links" aria-label="Sections">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <span className="nav__hint" aria-hidden="true">
            All sections
          </span>
          <ViewSwitch value={global} onChange={setGlobal} label="Whole page: show page or source" />
          <a className="btn btn--primary btn--sm nav__cta" href={contactData.formUrl} target="_blank" rel="noopener">
            Start a project
          </a>
          <button
            type="button"
            className="nav__menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div id="menu" className="menu" hidden={!open}>
        <nav className="menu__links wrap" aria-label="Sections">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn--primary" href={contactData.formUrl} target="_blank" rel="noopener">
            Start a project
          </a>
          <a className="link" href={`mailto:${footerData.email}`}>
            {footerData.email}
          </a>
        </nav>
      </div>
    </header>
  );
}
