"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { services, drawing } from "../../lib/data";

/*
  SECTION A–A, a typical Plinth build (not to scale).
  Everything drawn here is a real part of what Plinth builds:
    footing   = data (PostgreSQL schema), fed by pipelines from the left, holding your documents
    base      = logic: APIs, business rules, and the AI service
    cap       = sign-in and roles, drawn solid like a membrane: everything above passes through it
    on top    = the screens people use: a web platform and a Flutter app
  Callouts 1–4 are the four services and link to their details on sheet 02.
*/

const W = 760;
const H = 500;

// Architectural dimension tick (45° slash) centred on x,y
const tick = (x: number, y: number) => `M${x - 5} ${y + 5} L${x + 5} ${y - 5}`;

type Callout = { n: number; cx: number; cy: number; lead: string };
const CALLOUTS: Callout[] = [
  { n: 1, cx: 506, cy: 122, lead: "M506 135 V166" },
  { n: 2, cx: 158, cy: 172, lead: "M171 174 L196 180" },
  { n: 3, cx: 120, cy: 338, lead: "M120 351 V378" },
  { n: 4, cx: 606, cy: 338, lead: "M593 338 H528" },
];

const CHAIN = [138, 300, 309, 368, 440];

// Three feeds into the footing: centre line y, label
const PIPES = [
  { y: 383, label: "FORMS" },
  { y: 404, label: "SHEETS" },
  { y: 425, label: "APIS" },
];

const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
// On touch screens and phones, a first tap marks a part instead of jumping away from the drawing.
const tapMode = () => typeof window !== "undefined" && window.matchMedia("(hover: none), (max-width: 700px)").matches;

export default function HeroDrawing() {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const touched = useRef(false);
  const [hot, setHot] = useState(0);
  const [tapped, setTapped] = useState(0);

  // Keep annotation lettering at a readable size whatever width the drawing renders at:
  // --k is user units per CSS pixel, used by .d-label in globals.css.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) svg.style.setProperty("--k", Math.max(W / width, H / height).toFixed(3));
    });
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const root = boxRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      // The drawing ships fully drawn in the HTML. It is only hidden and redrawn here, when motion is allowed,
      // and only if the page came alive early enough that the redraw reads as the drawing appearing.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
        const early = performance.now() < 1000;
        if (early) {
          tl.from(q(".s-con"), { drawSVG: 0, duration: 0.7, stagger: 0.08 }, 0)
            .from(q(".s-fade"), { opacity: 0, duration: 0.6 }, 0.1)
            .from(q(".s-ground"), { drawSVG: "50% 50%", duration: 0.55 }, 0.25)
            .from(q(".s-ink"), { drawSVG: 0, duration: 0.34, stagger: 0.11 }, 0.5)
            .from(q(".s-detail"), { drawSVG: 0, duration: 0.22, stagger: 0.022 }, 1.15)
            .from(q(".s-pipe"), { drawSVG: 0, duration: 0.45, stagger: 0.05, ease: "power1.out" }, 1.35)
            .from(q(".s-fill"), { opacity: 0, duration: 0.45, stagger: 0.05 }, 1.65)
            .from(q(".s-hidden"), { opacity: 0, duration: 0.3, stagger: 0.06 }, 1.85)
            .from(q(".s-dim"), { drawSVG: 0, duration: 0.22, stagger: 0.018 }, 1.95)
            .from(q(".s-text"), { opacity: 0, duration: 0.3, stagger: 0.03 }, 2.0)
            .from(q(".s-co"), { drawSVG: 0, duration: 0.3, stagger: 0.08 }, 2.1)
            .from(q(".s-conum"), { opacity: 0, duration: 0.2, stagger: 0.08 }, 2.3);
        }
        // Then redline one callout once, so visitors find out the parts answer back.
        tl.call(() => !touched.current && setHot((h) => (h === 0 ? 4 : h)), [], early ? 3.0 : 1.2).call(
          () => !touched.current && setHot((h) => (h === 4 ? 0 : h)),
          [],
          early ? 5.4 : 3.6
        );
        return () => tl.kill();
      });
    },
    { scope: boxRef }
  );

  const mark = (n: number) => {
    touched.current = true;
    setHot(n);
  };

  // Shared behaviour for every way into a service: callouts, parts, and the key.
  const handlers = (n: number, isLink = true) => ({
    onMouseEnter: () => canHover() && mark(n),
    onMouseLeave: () => canHover() && setHot(0),
    onFocus: (e: React.FocusEvent<Element>) => e.currentTarget.matches(":focus-visible") && mark(n),
    onBlur: () => canHover() && setHot(0),
    onClick: (e: React.MouseEvent<Element>) => {
      if (!tapMode()) return;
      if (!isLink || tapped !== n) {
        e.preventDefault();
        setTapped(n);
        mark(n);
      }
    },
  });

  const active = hot ? services[hot - 1] : null;
  const picked = tapped ? services[tapped - 1] : null;

  return (
    <>
      <div className="dwg-box" ref={boxRef} style={{ position: "relative" }}>
        <svg
          ref={svgRef}
          className="dwg hero-dwg"
          viewBox={`0 0 ${W} ${H}`}
          data-hot={hot || undefined}
          role="img"
          aria-labelledby="hero-dwg-title hero-dwg-desc"
        >
          <title id="hero-dwg-title">Section A–A: a typical Plinth build</title>
          <desc id="hero-dwg-desc">
            A plinth drawn in section. Its footing is the data layer, a PostgreSQL schema fed by pipelines from forms,
            spreadsheets and APIs and holding your documents. Above it, the logic layer holds the APIs and an AI service.
            A solid cap marks sign-in and role checks. Standing on the plinth are a web platform and a Flutter mobile app.
          </desc>
          <defs>
            <pattern id="hx45" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M-1 1 L1 -1 M0 7 L7 0 M6 8 L8 6" stroke="var(--ink)" strokeWidth=".6" />
            </pattern>
            <pattern id="concrete" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M0 16 L16 0 M-2 2 L2 -2 M14 18 L18 14" stroke="var(--ink)" strokeWidth=".55" />
              <circle cx="4" cy="5" r=".9" fill="var(--ink)" />
              <circle cx="11.5" cy="11" r=".7" fill="var(--ink)" />
              <path d="M10 3.4 L12.6 3.4 L11.3 1.4 Z" fill="none" stroke="var(--ink)" strokeWidth=".5" />
              <path d="M2.5 12.6 L5 12.6 L3.7 10.6 Z" fill="none" stroke="var(--ink)" strokeWidth=".5" />
            </pattern>
            <pattern id="earth" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M1 11 L5 7 M7 12 L11 8 M5 5 L7 3" stroke="var(--ink)" strokeWidth=".6" />
            </pattern>
          </defs>

          {/* Construction lines (non-photo blue) and the plinth's centre line */}
          <g>
            <line className="ln ln-construct s-con" x1="20" y1="138" x2="740" y2="138" />
            <line className="ln ln-construct s-con" x1="20" y1="300" x2="740" y2="300" />
            <line className="ln ln-construct s-con" x1="20" y1="368" x2="740" y2="368" />
            <line className="ln ln-construct s-con" x1="150" y1="60" x2="150" y2="480" />
            <line className="ln ln-construct s-con" x1="590" y1="60" x2="590" y2="480" />
            <line className="ln ln-center s-fade" x1="370" y1="112" x2="370" y2="486" />
            <text className="s-fade" x="376" y="484" fontSize="10">℄</text>
          </g>

          {/* Ground */}
          <rect className="s-fill" x="110" y="440" width="520" height="16" fill="url(#earth)" />
          <line className="ln ln-thick s-ground" x1="110" y1="440" x2="630" y2="440" />

          {/* Plinth bodies (opaque) + section hatching */}
          <rect className="fill-film s-fill" x="150" y="368" width="440" height="72" />
          <rect className="s-fill" x="150" y="368" width="440" height="72" fill="url(#concrete)" />
          <rect className="fill-film s-fill" x="186" y="309" width="368" height="59" />
          <rect className="s-fill" x="186" y="309" width="368" height="59" fill="url(#hx45)" />
          <rect className="fill-ink s-fill" x="170" y="300" width="400" height="9" />

          {/* Masks inside the section for chambers and labels */}
          <rect className="fill-film s-fill" x="236" y="378" width="78" height="52" />
          <rect className="fill-film s-fill" x="440" y="383" width="54" height="37" />
          <rect className="fill-film s-fill" x="500" y="395" width="88" height="20" />
          <rect className="fill-film s-fill" x="404" y="320" width="124" height="36" />

          {/* Plinth outlines: footing (data), base (logic), cap (auth) */}
          <rect className="ln ln-thick s-ink" x="150" y="368" width="440" height="72" />
          <rect className="ln ln-thick s-ink" x="186" y="309" width="368" height="59" />
          <rect className="ln ln-med s-ink" x="170" y="300" width="400" height="9" />

          {/* 2 — Web platform */}
          <g data-part="2" {...handlers(2, false)}>
            <rect className="fill-film s-fill" x="196" y="138" width="244" height="162" />
            <rect className="ln ln-thick s-ink" x="196" y="138" width="244" height="162" />
            <path className="ln ln-thin s-detail" d="M196 156 H440" />
            <rect className="ln ln-thin s-detail" x="208" y="143" width="120" height="8" />
            <path className="ln ln-thin s-detail" d="M246 156 V300" />
            <path className="ln ln-thin s-detail" d="M206 172 H236 M206 186 H232 M206 200 H236 M206 214 H228" />
            <rect className="ln ln-thin s-detail" x="258" y="168" width="170" height="22" />
            <path
              className="ln ln-thin s-detail"
              d="M258 206 H428 M258 222 H428 M258 238 H428 M258 254 H428 M258 270 H428 M258 286 H428"
            />
            <path className="ln ln-thin s-detail" d="M330 198 V292 M384 198 V292" />
          </g>

          {/* 1 — Flutter app */}
          <g data-part="1" {...handlers(1, false)}>
            <rect className="fill-film s-fill" x="470" y="166" width="72" height="134" rx="10" />
            <rect className="ln ln-thick s-ink" x="470" y="166" width="72" height="134" rx="10" />
            <rect className="ln ln-thin s-detail" x="477" y="181" width="58" height="104" rx="2" />
            <path className="ln ln-thin s-detail" d="M498 173.5 H514" />
            <rect className="ln ln-thin s-detail" x="483" y="188" width="46" height="14" />
            <path className="ln ln-thin s-detail" d="M483 214 H529 M483 228 H529 M483 242 H529 M483 256 H515" />
            <rect className="ln ln-thin s-detail" x="483" y="266" width="46" height="12" />
            <path className="ln ln-thin s-detail" d="M496 292 H516" />
          </g>

          {/* 3 — Pipelines in from forms, sheets and APIs; hidden runs to the cleaning step inside the footing */}
          <g data-part="3" {...handlers(3, false)}>
            {PIPES.map((p) => (
              <g key={p.y}>
                <path className="ln ln-med s-pipe" d={`M96 ${p.y - 4} H150 M96 ${p.y + 4} H150`} />
                <path className="ln ln-thin s-detail" d={`M96 ${p.y - 7} V${p.y + 7}`} />
                <path className="arrowhead s-fill" d={`M118 ${p.y - 3} L128 ${p.y} L118 ${p.y + 3} Z`} />
                <text className="d-label s-text" x="88" y={p.y + 4.5} textAnchor="end">
                  {p.label}
                </text>
              </g>
            ))}
            <path className="ln ln-thin ln-hidden s-hidden" d="M150 383 H236 M150 404 H236 M150 425 H236" />
            <rect className="ln ln-thin ln-hidden s-hidden" x="236" y="378" width="78" height="52" />
            <text className="t-ink s-text" x="275" y="408" fontSize="12" textAnchor="middle">CLEAN</text>
            <path className="ln ln-thin ln-hidden s-hidden" d="M314 404 H360" />
          </g>

          {/* 4 — AI service in the logic course, reading your documents in the footing */}
          <g data-part="4" {...handlers(4, false)}>
            <rect className="ln ln-med s-ink" x="404" y="320" width="124" height="36" />
            <text className="t-ink s-text" x="466" y="342.5" fontSize="12" textAnchor="middle">AI SERVICE</text>
            <path className="ln ln-thin ln-hidden s-hidden" d="M466 356 V383" />
            <path className="ln ln-thin s-detail" d="M440 383 H486 L494 391 V420 H440 Z M486 383 V391 H494" />
            <text className="t-ink s-text" x="466" y="408" fontSize="12" textAnchor="middle">DOCS</text>
          </g>

          <text className="t-ink s-text" x="544" y="409" fontSize="12" textAnchor="middle">POSTGRESQL</text>

          {/* Dimension chain: the four layers */}
          <g>
            <path className="ln ln-dim s-dim" d="M446 138 H646 M576 300 H646 M560 309 H646 M596 368 H646 M634 440 H646" />
            <path className="ln ln-dim s-dim" d="M640 138 V440" />
            <path className="ln ln-dim s-dim" d={CHAIN.map((y) => tick(640, y)).join(" ")} />
            <text className="d-label s-text" x="652" y="223">{drawing.layers[0].label.toUpperCase()}</text>
            <text className="d-label s-text" x="652" y="309">{drawing.layers[1].label.toUpperCase()}</text>
            <text className="d-label s-text" x="652" y="343">{drawing.layers[2].label.toUpperCase()}</text>
            <text className="d-label s-text" x="652" y="409">{drawing.layers[3].label.toUpperCase()}</text>
          </g>

          {/* Overall dimension across the screens */}
          <g>
            <path className="ln ln-dim s-dim" d="M196 132 V88 M542 160 V88" />
            <path className="ln ln-dim s-dim" d="M190 96 H548" />
            <path className="ln ln-dim s-dim" d={`${tick(196, 96)} ${tick(542, 96)}`} />
            <text className="d-label s-text" x="369" y="86" textAnchor="middle">
              WEB + MOBILE · ONE BACKEND
            </text>
          </g>

          {/* Callouts → details on sheet 02 */}
          {CALLOUTS.map((c) => {
            const s = services[c.n - 1];
            return (
              <a key={c.n} href={`#detail-${s.id}`} className="co" data-co={c.n} aria-label={`Detail ${c.n}: ${s.label}`} {...handlers(c.n)}>
                <path className="co-lead s-co" d={c.lead} />
                <circle className="co-ring s-co" cx={c.cx} cy={c.cy} r="13" />
                <g className="s-conum">
                  <text className="co-num" x={c.cx} y={c.cy + 0.5}>{c.n}</text>
                </g>
              </a>
            );
          })}
        </svg>

        <div className={`annot${active ? " on" : ""}`} aria-hidden="true">
          {active ? (
            <>
              <span className="mono">Detail {hot} · {active.label}</span>
              <p>{active.heading}</p>
            </>
          ) : null}
        </div>
      </div>

      <ol className="key" aria-label="Key to callouts">
        {services.map((s, i) => (
          <li key={s.id}>
            <a href={`#detail-${s.id}`} className={hot === i + 1 ? "is-hot" : undefined} {...handlers(i + 1)}>
              <span className="n">{i + 1}</span>
              {s.callout}
            </a>
          </li>
        ))}
      </ol>

      {/* Touch screens: what a tapped number is, with the way on to its detail */}
      <div className="key-note" aria-live="polite">
        {picked ? (
          <>
            <span className="mono">Detail {tapped} · {picked.label}</span>
            <p>{picked.heading}</p>
            <a href={`#detail-${picked.id}`}>Read detail {tapped}</a>
          </>
        ) : (
          <p className="key-hint">Tap a number to mark it on the drawing.</p>
        )}
      </div>
    </>
  );
}
