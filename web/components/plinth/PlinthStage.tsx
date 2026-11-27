"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { cameraEye, groupBounds, labelPositions, type Group } from "../../lib/plinth-scene";

const PlinthCanvas = dynamic(() => import("./PlinthCanvas"), { ssr: false, loading: () => null });

export default function PlinthStage() {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<Group["key"] | null>(null);
  const tagEls = useRef<Record<string, HTMLElement | null>>({});
  const marqueeEl = useRef<HTMLDivElement>(null);

  // the still (and SSR) pose
  const eye = useMemo(() => cameraEye(), []);
  const tags = useMemo(() => labelPositions(eye), [eye]);
  const bounds = useMemo(() => groupBounds(eye), [eye]);

  useEffect(() => {
    // the pre-dithered still covers first paint and reduced motion; WebGL only joins later
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setLive(true), 350);
    return () => window.clearTimeout(id);
  }, []);

  const b = selected ? bounds[selected] : null;

  return (
    <div className={`stage${ready ? " is-live" : ""}`}>
      <picture>
        <source media="(max-width: 640px)" srcSet="/still/plinth-180.png" />
        <source media="(min-width: 1000px)" srcSet="/still/plinth-300.png" />
        <img
          className="stage-still"
          src="/still/plinth-360.png"
          width={360}
          height={324}
          alt="A 1-bit drawing of a stone plinth. On it stand a browser window, a phone on a dock, a database, and a stack of documents with a speech bubble above it."
          fetchPriority="high"
        />
      </picture>
      {live && (
        <PlinthCanvas
          paused={paused}
          selected={selected}
          tagEls={tagEls}
          marqueeEl={marqueeEl}
          onReady={() => setReady(true)}
          onFail={() => setLive(false)}
        />
      )}
      <div
        ref={marqueeEl}
        className="marquee"
        hidden={!selected}
        aria-hidden="true"
        style={b ? { left: `${b.x0 * 100 - 1.5}%`, top: `${b.y0 * 100 - 1.5}%`, width: `${(b.x1 - b.x0) * 100 + 3}%`, height: `${(b.y1 - b.y0) * 100 + 3}%` } : undefined}
      />
      <ul className="stage-tags" aria-label="What we build">
        {tags.map((t) => (
          <li
            key={t.key}
            data-side={t.side}
            ref={(el) => { tagEls.current[t.key] = el; }}
            style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%` }}
          >
            <a
              href={t.href}
              onMouseEnter={() => setSelected(t.key)}
              onMouseLeave={() => setSelected(null)}
              onFocus={() => setSelected(t.key)}
              onBlur={() => setSelected(null)}
            >
              {t.label}
            </a>
          </li>
        ))}
      </ul>
      {live && (
        <button type="button" className="stage-toggle" aria-pressed={!paused} onClick={() => setPaused((p) => !p)}>
          <span className="box" aria-hidden="true" />
          Scene motion
        </button>
      )}
    </div>
  );
}
