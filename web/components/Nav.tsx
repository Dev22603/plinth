"use client";

import { useEffect, useRef, useState } from "react";
import { contactData, footerData } from "../lib/data";
import { ArrowOut, PlinthMark } from "./Icons";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="nav" data-solid={solid}>
        <div className="wrap flex items-center justify-between h-[76px]">
          <a href="#top" className="mark" aria-label="Plinth, back to top">
            <PlinthMark size={24} />
            <span className="mark__word">Plinth</span>
          </a>
          <nav aria-label="Main" className="hidden md:flex items-center gap-9">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="nav__link">{l.label}</a>
            ))}
            <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="btn-sun btn-sun--sm">
              Start a project <ArrowOut size={14} />
            </a>
          </nav>
          <button
            ref={toggleRef}
            type="button"
            className="md:hidden min-h-[44px] min-w-[44px] px-3 -mr-3 font-[family-name:var(--font-display)] font-semibold [font-stretch:112.5%]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="menu on-dusk" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex items-center justify-between h-[76px]">
            <span className="mark"><PlinthMark size={24} /><span className="mark__word">Plinth</span></span>
            <button
              type="button"
              className="min-h-[44px] min-w-[44px] px-3 -mr-3 font-[family-name:var(--font-display)] font-semibold [font-stretch:112.5%]"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => { setOpen(false); toggleRef.current?.focus(); }}
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 flex flex-col justify-center gap-2 pb-10">
            {LINKS.map((l, i) => (
              <a key={l.href} ref={i === 0 ? firstLinkRef : undefined} href={l.href} className="menu__link" onClick={close}>
                {l.label}
              </a>
            ))}
            <div className="mt-10 flex flex-col gap-5 items-start">
              <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="btn-sun">
                Start a project <ArrowOut />
              </a>
              <a href={`mailto:${footerData.email}`} className="link text-[var(--paper)] py-2">{footerData.email}</a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
