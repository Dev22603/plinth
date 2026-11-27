"use client";

import { Fragment, useEffect, useRef } from "react";
import { hero, contactData, footerData } from "../lib/data";
import { FitBlock, mountFit, prefersReducedMotion } from "../lib/fit";
import { gsap } from "../lib/gsap";
import { OutArrow } from "./Icon";

// Every line starts light and takes on weight from the top down, ending as a stack
// that is heaviest at its base: a plinth made of the headline. The width axis holds
// each line to the same measure the whole time, so the message never reflows.
const START = 300;
const GRADED_WIDE = [380, 640, 900];
const GRADED_NARROW = [360, 600, 820];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const readM = useRef<HTMLSpanElement>(null);
  const readW = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

    const reduce = prefersReducedMotion();
    const mqNarrow = window.matchMedia("(max-width: 899px)");
    const graded = () => (mqNarrow.matches ? GRADED_NARROW : GRADED_WIDE);
    const n = hero.lines.length;
    const cur: number[] = new Array(n).fill(START);
    const intro = Array.from({ length: n }, () => ({ p: reduce ? 1 : 0 }));
    const pointer = { y: 0, mix: 0 };
    let fb: FitBlock | null = null;
    let raf = 0;
    let lastRead = "";
    const tweens: gsap.core.Tween[] = [];

    const desired = (i: number, g: number[], rects: DOMRect[] | null) => {
      const base = START + (g[i] - START) * intro[i].p;
      if (!rects) return base;
      const r = rects[i];
      const d = (pointer.y - (r.top + r.height / 2)) / (r.height || 1);
      const target = 240 + 660 * Math.exp(-(d * d) / 0.9);
      return base + (target - base) * pointer.mix;
    };

    const frame = () => {
      raf = 0;
      if (!fb) return;
      const g = graded();
      const rects = pointer.mix > 0.001 ? fb.els.map((e) => e.getBoundingClientRect()) : null;
      const k = rects ? 0.22 : 1;
      let moving = false;
      for (let i = 0; i < n; i++) {
        const want = desired(i, g, rects);
        const next = reduce ? want : cur[i] + (want - cur[i]) * k;
        if (Math.abs(next - cur[i]) > 0.05) moving = true;
        cur[i] = next;
      }
      fb.apply(cur);
      const text = `${Math.round(fb.els[0].clientWidth).toLocaleString("en-CA")} px`;
      const wtext = `wght ${cur.map((w) => Math.round(w)).join(" · ")}`;
      if (text + wtext !== lastRead) {
        lastRead = text + wtext;
        if (readM.current) readM.current.textContent = `Measure ${text}`;
        if (readW.current) readW.current.textContent = wtext;
      }
      if (moving || tweens.some((t) => t.isActive())) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const stop = mountFit(title, cur, (block) => {
      fb = block;
      fb.onResize = kick;
      if (!reduce) {
        tweens.push(
          gsap.to(intro, { p: 1, duration: 1.5, ease: "expo.out", stagger: 0.16, delay: 0.05, onUpdate: kick }),
        );
      }
      kick();
    });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.y = e.clientY;
      if (pointer.mix < 1 && !tweens.some((t) => t.vars.mix === 1 && t.isActive())) {
        tweens.push(gsap.to(pointer, { mix: 1, duration: 0.7, ease: "power2.out", overwrite: true, onUpdate: kick }));
      }
      kick();
    };
    const onLeave = () => {
      tweens.push(gsap.to(pointer, { mix: 0, duration: 1.1, ease: "power2.inOut", overwrite: true, onUpdate: kick }));
    };
    if (!reduce) {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
    }
    mqNarrow.addEventListener("change", kick);

    return () => {
      stop();
      cancelAnimationFrame(raf);
      tweens.forEach((t) => t.kill());
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      mqNarrow.removeEventListener("change", kick);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="hero" data-field="paper" aria-labelledby="hero-title">
      <div className="wrap hero__inner">
        <div className="hero__titlewrap">
          <h1 id="hero-title" ref={titleRef} className="hero__title">
            {hero.lines.map((line, i) => (
              <Fragment key={line}>
                <span className={`fit-line hl${i}`} data-fit>
                  {line}
                </span>
                {i < hero.lines.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <div className="measure" aria-hidden="true">
            <span ref={readM}>One measure</span>
            <span ref={readW}>wght 300 · 300 · 300</span>
          </div>
        </div>

        <div className="hero__foot">
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__actions">
            <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {hero.primary}
              <OutArrow />
            </a>
            <a className="tlink" href={`mailto:${footerData.email}`}>
              {hero.secondary}
            </a>
          </div>
          <ul className="hero__where" aria-label="Where we work">
            {hero.where.map((w) => (
              <li key={w}>{w}</li>
            ))}
            <li>{hero.timezone}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
