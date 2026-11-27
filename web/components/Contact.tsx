"use client";

import { useEffect, useRef } from "react";
import { contactData, footerData, socialLinks } from "../lib/data";
import { FitBlock, mountFit, prefersReducedMotion } from "../lib/fit";
import { gsap } from "../lib/gsap";
import { OutArrow } from "./Icon";

// The call to action is the biggest line on the page. Point at it and it takes on
// weight (pressing in condenses it) while it keeps the full measure.
const REST = 480;
const HOVER = 820;
const PRESS = 900;

export default function Contact() {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;
    const reduce = prefersReducedMotion();
    const state = { w: REST };
    let fb: FitBlock | null = null;
    let tween: gsap.core.Tween | null = null;
    const render = () => fb?.apply([state.w]);
    const go = (w: number) => {
      tween?.kill();
      if (reduce) {
        state.w = w;
        render();
        return;
      }
      tween = gsap.to(state, { w, duration: w === PRESS ? 0.18 : 0.6, ease: "expo.out", onUpdate: render });
    };
    const stop = mountFit(link, [REST], (block) => {
      fb = block;
    });
    const enter = () => go(HOVER);
    const leave = () => go(REST);
    const down = () => go(PRESS);
    const up = () => go(link.matches(":hover") ? HOVER : REST);
    link.addEventListener("pointerenter", enter);
    link.addEventListener("pointerleave", leave);
    link.addEventListener("pointerdown", down);
    link.addEventListener("pointerup", up);
    link.addEventListener("focus", enter);
    link.addEventListener("blur", leave);
    return () => {
      stop();
      tween?.kill();
      link.removeEventListener("pointerenter", enter);
      link.removeEventListener("pointerleave", leave);
      link.removeEventListener("pointerdown", down);
      link.removeEventListener("pointerup", up);
      link.removeEventListener("focus", enter);
      link.removeEventListener("blur", leave);
    };
  }, []);

  return (
    <section id="contact" className="section contact" data-field="forest" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="cta">
          <a ref={linkRef} className="cta__link" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            <span className="fit-line" data-fit>
              {contactData.heading}
            </span>
          </a>
        </h2>
        <div className="contact__grid">
          <p className="lede contact__lede">{contactData.lede}</p>
          <div className="contact__do">
            <a className="btn btn--hi" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              Open the project form
              <OutArrow />
            </a>
            <p className="contact__note">{contactData.note}</p>
          </div>
          <div className="contact__alt">
            <p className="contact__label">Rather write it yourself?</p>
            <a className="contact__email" href={`mailto:${footerData.email}`}>
              {footerData.email}
            </a>
            {socialLinks.map((s) => (
              <a key={s.href} className="tlink" href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
