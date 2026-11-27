"use client";

import { useEffect, useRef } from "react";
import { services, servicesIntro } from "../lib/data";
import { FitBlock, mountFit, prefersReducedMotion } from "../lib/fit";

// Scroll lens: the service nearest the middle of the screen carries the weight
// (heavy, condensed, rose); the others relax to hairline and extended. Each label
// is re-fitted every frame, so the column edge never moves.
const LIGHT = 230;
const HEAVY = 900;
const REST = 560;

export default function Services() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = prefersReducedMotion();
    const items = Array.from(list.querySelectorAll<HTMLElement>(".svc"));
    const blocks: (FitBlock | null)[] = items.map(() => null);
    const stops: (() => void)[] = [];
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const mid = vh * 0.48;
      items.forEach((item, i) => {
        const fb = blocks[i];
        if (!fb) return;
        const r = fb.els[0].getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid) / (vh * 0.42);
        const t = Math.max(0, 1 - d);
        const g = t * t * (3 - 2 * t);
        fb.apply([LIGHT + (HEAVY - LIGHT) * g]);
        item.style.setProperty("--g", g.toFixed(3));
      });
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    items.forEach((item, i) => {
      const label = item.querySelector<HTMLElement>(".svc__label");
      if (!label) return;
      stops.push(
        mountFit(label, [REST], (fb) => {
          blocks[i] = fb;
          if (!reduce) {
            fb.onResize = kick;
            kick();
          }
        }),
      );
    });

    if (!reduce) {
      window.addEventListener("scroll", kick, { passive: true });
      window.addEventListener("resize", kick);
    }
    return () => {
      stops.forEach((s) => s());
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <section id="services" className="section services" data-field="forest" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="services-title" className="sec-title">
            {servicesIntro.heading}
          </h2>
          <p className="lede">{servicesIntro.lede}</p>
        </header>

        <ul className="svc-list" ref={listRef}>
          {services.map((s) => (
            <li className="svc" key={s.id}>
              <div className="svc__labelwrap">
                <h3 className="svc__label">
                  <span className="fit-line" data-fit>
                    {s.fit}
                  </span>
                </h3>
              </div>
              <div className="svc__body">
                <p className="svc__heading">{s.heading}</p>
                <p className="svc__text">{s.body}</p>
                <ul className="svc__ex" aria-label={`${s.fit}: examples`}>
                  {s.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
