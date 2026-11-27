"use client";

import { useRef } from "react";
import { useGSAP, ScrollTrigger } from "../lib/gsap";
import SheetStrip from "./SheetStrip";
import { testimonials } from "../lib/data";

type Item = (typeof testimonials.items)[number];

// The client's words are kept verbatim; the red pencil only underlines what they said.
function Quote({ item, lead }: { item: Item; lead?: boolean }) {
  const [before, after] = item.highlight ? item.quote.split(item.highlight) : [item.quote, ""];
  const found = item.highlight && item.quote.includes(item.highlight);
  return (
    <figure className={`quote${lead ? " lead" : ""}`}>
      <blockquote>
        <p>
          {found ? (
            <>
              {before}
              <mark className="hl">{item.highlight}</mark>
              {after}
            </>
          ) : (
            item.quote
          )}
        </p>
      </blockquote>
      <figcaption className="who">
        <b>{item.name}</b>
        <span>{item.role}</span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const [first, ...rest] = testimonials.items;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      el.classList.add("pen-ready");
      const st = ScrollTrigger.create({
        trigger: el.querySelector(".quotes"),
        start: "top 75%",
        once: true,
        onEnter: () => el.classList.add("pen-drawn"),
      });
      return () => st.kill();
    },
    { scope: ref }
  );

  return (
    <section className="section" id="clients" ref={ref} aria-labelledby="clients-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="clients-title">{testimonials.heading}</h2>
        </div>
        <div className="quotes">
          <Quote item={first} lead />
          <div className="quote-side">
            {rest.map((t) => (
              <Quote key={t.id} item={t} />
            ))}
          </div>
        </div>
        <SheetStrip id="clients" extra="Comments received" />
      </div>
    </section>
  );
}
