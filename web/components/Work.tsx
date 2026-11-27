"use client";

import { useRef } from "react";
import { caseStudies, workIntro } from "../lib/data";
import { gsap, SplitText, useGSAP } from "../lib/gsap";

type Study = (typeof caseStudies)[number];

// Plinth diagrams: what was built, standing on the base it was built on.
function Diagram({ study }: { study: Study }) {
  const d = study.diagram as {
    from?: string[];
    to?: string;
    left?: string;
    right?: string;
    leftNote?: string;
    rightNote?: string;
    gate?: string;
    base?: string;
  };
  if (d.from) {
    return (
      <div className="pd">
        <p className="pd__note">Three sources</p>
        <ul className="pd__cols">
          {d.from.map((s) => (
            <li key={s} className="pd__col">
              {s}
            </li>
          ))}
        </ul>
        <p className="pd__base">{d.to}</p>
      </div>
    );
  }
  return (
    <div className="pd">
      <p className="pd__note">Two sides, one gate</p>
      <ul className="pd__cols pd__cols--gate">
        <li className="pd__col">
          <span className="pd__colnote">{d.leftNote}</span>
          {d.left}
        </li>
        <li className="pd__gate">
          <span>{d.gate}</span>
        </li>
        <li className="pd__col">
          <span className="pd__colnote">{d.rightNote}</span>
          {d.right}
        </li>
      </ul>
      <p className="pd__base">{d.base}</p>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLElement>(null);

  // Each title arrives as a weight ripple: letters start hairline and fill in left to
  // right. Every frame is readable; nothing moves position.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".case__title").forEach((title) => {
          SplitText.create(title, {
            type: "chars",
            charsClass: "ch",
            onSplit(self) {
              return gsap.fromTo(
                self.chars,
                { "--wg": 140 },
                {
                  "--wg": 780,
                  duration: 0.7,
                  ease: "power3.out",
                  stagger: 0.025,
                  scrollTrigger: { trigger: title, start: "top 88%", once: true },
                },
              );
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="work" ref={ref} className="section work" data-field="rose" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="work-title" className="sec-title sec-title--wide">
            {workIntro.heading}
          </h2>
          <p className="lede">{workIntro.lede}</p>
        </header>

        {caseStudies.map((c) => (
          <article className="case" key={c.id} aria-labelledby={`case-${c.id}`}>
            <div className="case__head">
              <h3 className="case__title" id={`case-${c.id}`}>
                {c.title.map((line) => (
                  <span className="case__line" key={line}>
                    {line}{" "}
                  </span>
                ))}
              </h3>
              <p className="case__summary">{c.summary}</p>
            </div>
            <div className="case__body">
              <Diagram study={c} />
              <div className="case__prose">
                {c.prose.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {c.aiNote ? <p className="case__ai">{c.aiNote}</p> : null}
                <dl className="case__stack">
                  <dt>Built with</dt>
                  <dd>
                    <ul>
                      {c.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </dd>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
