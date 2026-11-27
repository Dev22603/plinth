"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";
import ZoneFrame from "./ZoneFrame";
import { DsaDrawing, EcomDrawing } from "./drawings/CaseDrawings";
import type { CaseStudy } from "../lib/data";

// Where each part's note appears, in drawing units (x, y) and which side it hangs from.
const ANCHORS: Record<string, { x: number; y: number; side: "l" | "c" | "r" }> = {
  sources: { x: 16, y: 190, side: "l" },
  llm: { x: 277, y: 70, side: "c" },
  search: { x: 277, y: 142, side: "c" },
  ext: { x: 277, y: 246, side: "c" },
  db: { x: 465, y: 252, side: "c" },
  app: { x: 670, y: 264, side: "r" },
  store: { x: 40, y: 76, side: "l" },
  admin: { x: 640, y: 76, side: "r" },
  jwt: { x: 16, y: 112, side: "l" },
  rbac: { x: 664, y: 164, side: "r" },
  schema: { x: 340, y: 196, side: "c" },
};

const VIEW: Record<string, { w: number; h: number }> = {
  "dsa-tracker": { w: 680, h: 340 },
  ecommerce: { w: 680, h: 380 },
};

export default function CaseSheet({
  study,
  sheet,
  total,
}: {
  study: CaseStudy;
  sheet: number;
  total: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<string | null>(null);
  const view = VIEW[study.id] ?? { w: 680, h: 360 };
  const part = study.parts.find((p) => p.id === hot) ?? null;

  useGSAP(
    () => {
      const root = boxRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });
        tl.from(q(".s-d"), { drawSVG: 0, duration: 0.4, stagger: 0.02 }, 0).from(
          q(".s-f"),
          { opacity: 0, duration: 0.35, stagger: 0.012 },
          0.25
        );
        root.classList.add("is-ready");
        const st = ScrollTrigger.create({ trigger: root, start: "top 95%", once: true, onEnter: () => tl.play() });
        return () => {
          st.kill();
          tl.kill();
        };
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        root.classList.add("is-ready");
      });
    },
    { scope: boxRef }
  );

  const hover = (id: string) => ({
    "data-p": id,
    className: hot === id ? "hot" : undefined,
    onMouseEnter: () => setHot(id),
    onMouseLeave: () => setHot(null),
  });

  const a = hot ? ANCHORS[hot] : null;
  const noteStyle: React.CSSProperties = a
    ? {
        left: `${(a.x / view.w) * 100}%`,
        top: `${(a.y / view.h) * 100}%`,
        translate: a.side === "c" ? "-50% 0" : a.side === "r" ? "-100% 0" : "0 0",
      }
    : {};

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <article className="case" id={`work-${study.id}`} aria-labelledby={`case-${study.id}`}>
      <ZoneFrame cols={8} rows={4}>
        <div className="case-grid">
          <div className="case-dwg">
            <div className="pan">
              <div style={{ position: "relative" }} ref={boxRef} data-drawing>
                <svg
                  className="dwg"
                  viewBox={`0 0 ${view.w} ${view.h}`}
                  role="img"
                  aria-label={`${study.drawingTitle}: ${study.parts.map((p) => p.label).join(", ")}`}
                  data-hot={hot ?? undefined}
                >
                  {study.id === "dsa-tracker" ? <DsaDrawing hover={hover} /> : <EcomDrawing hover={hover} />}
                </svg>
                <div className={`part-note${part ? " on" : ""}`} style={noteStyle} aria-hidden="true">
                  {part ? (
                    <>
                      <span className="mono">{part.label}</span>
                      {part.note}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
            <p className="case-hint mono">
              <span className="point">Point at a part to read its note</span>
              <span className="touch">Swipe sideways to see the whole drawing</span>
            </p>
            <dl className="tb tb-print" aria-label="Title block">
              <div>
                <dt>Project</dt>
                <dd>{study.label}</dd>
              </div>
              <div>
                <dt>Drawing</dt>
                <dd>{study.drawingTitle}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{study.stack.join(" · ")}</dd>
              </div>
              <div>
                <dt>Sheet</dt>
                <dd>
                  {pad(sheet)} of {pad(total)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="case-info">
            <div className="case-text">
              <h3 id={`case-${study.id}`}>{study.project}</h3>
              <p className="lede">{study.description}</p>
              <div className="case-paras">
                {study.prose.map((t, i) => (
                  <p key={i} className={part?.para === i ? "on" : undefined}>
                    {t}
                  </p>
                ))}
              </div>
              {study.links.live || study.links.demo ? (
                <p>
                  {study.links.live ? <a href={study.links.live}>Visit the live site</a> : null}
                  {study.links.demo ? <a href={study.links.demo}>Watch the demo</a> : null}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </ZoneFrame>
    </article>
  );
}
