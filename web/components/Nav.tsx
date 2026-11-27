"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#system", label: "Example", i: 0 },
  { href: "#services", label: "What we build", i: 1 },
  { href: "#work", label: "Work", i: 2 },
  { href: "#clients", label: "Clients", i: 3 },
  { href: "#about", label: "About", i: 4 },
];

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 26 22" aria-hidden="true" focusable="false">
      <rect x="0" y="16" width="26" height="6" rx="1.2" />
      <rect x="5" y="10" width="16" height="6" rx="0.8" className="logo__top" />
      <circle cx="13" cy="5.4" r="3.6" className="logo__sock" />
    </svg>
  );
}

export default function Nav() {
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onActive = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener("plinth:active", onActive);
    // flow mode: follow sections with an observer
    const io = new IntersectionObserver(
      (entries) => {
        if (document.documentElement.classList.contains("cam")) return;
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const c = (en.target as HTMLElement).closest<HTMLElement>(".cluster");
            if (c) setActive(Number(c.dataset.cluster));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll(".cluster__sec").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("plinth:active", onActive);
      io.disconnect();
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
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav">
      <a className="brand" href="#system" aria-label="Plinth, back to the top">
        <Logo />
        <span>plinth</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        <ul>
          {LINKS.slice(1).map((l) => (
            <li key={l.href}>
              <a href={l.href} aria-current={active === l.i ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn--primary btn--sm nav__cta" href="#start" aria-current={active === 5 ? "true" : undefined}>
        Start a project
        <span className="btn__sock" aria-hidden="true" />
      </a>
      <button
        ref={btnRef}
        type="button"
        className="nav__menu"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div id="menu" className="menu">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary btn--lg" href="#start" onClick={() => setOpen(false)}>
            Start a project
            <span className="btn__sock" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
