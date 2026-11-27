"use client";

import { useEffect, useRef } from "react";

type Layer = { label: string; kind: string; note: string };

// A case study drawn as the layers it's built from, top of the stack first.
// When it scrolls into view the layers drop in from the base up (motion allowed only).
export default function StackDiagram({ layers, sources, title }: { layers: Layer[]; sources?: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // only arm diagrams that are still below the fold, so nothing visible ever disappears
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.dataset.armed = "1";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "1";
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="stackdiagram" ref={ref} aria-label={`How ${title} is built, layer by layer`} style={{ margin: 0 }}>
      {sources && sources.length > 0 && (
        <div className="stackdiagram__sources">
          <span>Pulls from</span>
          <ul>
            {sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}
      <ol className="stackdiagram__rows" reversed>
        {layers.map((l, i) => (
          <li className="stackdiagram__row" key={l.label} style={{ "--d": layers.length - 1 - i } as React.CSSProperties}>
            <span className="block" data-kind={l.kind}>
              {l.label}
            </span>
            <span className="stackdiagram__note">{l.note}</span>
          </li>
        ))}
      </ol>
      <div className="stackdiagram__base" aria-hidden="true" />
    </figure>
  );
}
