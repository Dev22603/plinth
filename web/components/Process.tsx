"use client";

import { useRef } from "react";
import { processData } from "../lib/data";
import { gsap, useGSAP } from "../lib/gsap";

// A true sequence, so the numerals stay. Each step carries more weight than the last;
// when the section arrives the load builds from step one to step four.
const WEIGHTS = [200, 430, 660, 900];

export default function Process() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".step__num").forEach((el, i) => {
          gsap.fromTo(
            el,
            { "--wg": 100 },
            {
              "--wg": WEIGHTS[i],
              duration: 1.1,
              delay: i * 0.16,
              ease: "power2.out",
              scrollTrigger: { trigger: ".steps", start: "top 85%", once: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="process" ref={ref} className="section process" data-field="paper" aria-labelledby="process-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="process-title" className="sec-title">
            {processData.heading}
          </h2>
          <p className="lede">{processData.lede}</p>
        </header>
        <ol className="steps">
          {processData.steps.map((s, i) => (
            <li className="step" key={s.id}>
              <span className="step__num" aria-hidden="true" style={{ "--wg": WEIGHTS[i] } as React.CSSProperties}>
                {i + 1}
              </span>
              <h3 className="step__name">{s.name}</h3>
              <p className="step__text">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
