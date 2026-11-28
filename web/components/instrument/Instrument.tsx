"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { dialServices, services } from "../../lib/data";
import { instrument, useInstrument, type DialId } from "./store";
import Screws from "../Screws";

const ORDER: DialId[] = ["flutter", "full-stack", "data"];
const ANGLE: Record<DialId, number> = { flutter: -50, "full-stack": 0, data: 50 };
// Firm detent: a hair of overshoot, then it sits. No bounce.
const DETENT = { stiffness: 560, damping: 34, mass: 0.9 };

let cancelBoot = () => {};

/** Power-on ritual: LCD self-test, a calibration sweep of the dial, then the AI module engages. */
function useBoot() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.boot !== "1") {
      instrument.set({ ai: true, booted: true });
      return;
    }
    const timers: number[] = [];
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      delete html.dataset.boot;
      instrument.set({ booted: true });
    };
    cancelBoot = finish;
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    html.dataset.boot = "test";
    at(360, () => {
      html.dataset.boot = "run";
      instrument.set({ service: "flutter" });
    });
    at(680, () => instrument.set({ service: "data" }));
    at(1000, () => instrument.set({ service: "full-stack" }));
    at(1400, () => {
      instrument.set({ ai: true });
      finish();
    });
    return () => {
      timers.forEach(clearTimeout);
      delete html.dataset.boot;
    };
  }, []);
}

function Lcd() {
  const { service, ai, booted } = useInstrument();
  const s = dialServices.find((x) => x.id === service) ?? dialServices[0];
  return (
    <div className="lcd-window">
      <div className="lcd-glass" aria-live={booted ? "polite" : "off"} aria-atomic="true">
        <div className="lcd-content" key={`${service}-${ai}`}>
          <p className="lcd-row lcd-status" style={{ "--i": 0 } as CSSProperties}>
            <span>{s.knob}</span>
            <span>AI {ai ? "ON" : "OFF"}</span>
          </p>
          <p className="lcd-row lcd-title" style={{ "--i": 1 } as CSSProperties}>
            {s.label}
          </p>
          {s.readout.lines.map((line, i) => (
            <p className="lcd-row" key={line} style={{ "--i": i + 2 } as CSSProperties}>
              {line}
            </p>
          ))}
          <p className={`lcd-row lcd-ai${ai ? " is-on" : ""}`} style={{ "--i": 4 } as CSSProperties}>
            {ai ? `+ ${s.readout.ai}` : "Switch on the AI module"}
          </p>
        </div>
      </div>
    </div>
  );
}

function Dial() {
  const { service } = useInstrument();
  const reduce = useReducedMotion();
  const rot = useSpring(ANGLE[service], DETENT);
  const knobRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  useEffect(() => {
    if (drag.current?.moved) return; // the pointer owns the knob while dragging
    if (reduce) rot.jump(ANGLE[service]);
    else rot.set(ANGLE[service]);
  }, [service, reduce, rot]);

  const angleAt = (e: RPointerEvent) => {
    const r = knobRef.current!.getBoundingClientRect();
    const a = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    return Math.max(-66, Math.min(66, a));
  };
  const nearest = (a: number) =>
    ORDER.reduce((best, id) => (Math.abs(ANGLE[id] - a) < Math.abs(ANGLE[best] - a) ? id : best), ORDER[0]);

  return (
    <fieldset className="dial">
      <legend className="label label--ink dial-legend">Service</legend>
      <div className="dial-body">
        <svg className="dial-scale" viewBox="-120 -120 240 240" aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => -60 + i * 10).map((a) => {
            const major = a === -50 || a === 0 || a === 50;
            const r1 = major ? 86 : 89;
            const r2 = 96;
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={Math.sin(rad) * r1}
                y1={-Math.cos(rad) * r1}
                x2={Math.sin(rad) * r2}
                y2={-Math.cos(rad) * r2}
                strokeWidth={major ? 2 : 1}
              />
            );
          })}
        </svg>
        <div
          ref={knobRef}
          className="knob"
          aria-hidden="true"
          onPointerDown={(e) => {
            // No capture yet: the knob sits in the thumb's scroll path on phones (touch-action: pan-y),
            // so a vertical swipe stays a page scroll. The knob only takes the pointer once a turn starts.
            drag.current = { x: e.clientX, y: e.clientY, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            if (!d.moved) {
              const dx = e.clientX - d.x;
              const dy = e.clientY - d.y;
              if (Math.hypot(dx, dy) < 8) return;
              if (e.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx) * 1.2) {
                drag.current = null; // a scroll, not a turn
                return;
              }
              d.moved = true;
              cancelBoot();
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            const a = angleAt(e);
            rot.jump(a);
            const n = nearest(a);
            if (n !== instrument.get().service) instrument.set({ service: n });
          }}
          onPointerUp={() => {
            const d = drag.current;
            drag.current = null;
            if (!d) return;
            if (!d.moved) {
              cancelBoot();
              const i = ORDER.indexOf(instrument.get().service);
              instrument.set({ service: ORDER[(i + 1) % ORDER.length] });
            } else {
              rot.set(ANGLE[instrument.get().service]);
            }
          }}
          onPointerCancel={() => {
            const moved = drag.current?.moved;
            drag.current = null;
            if (moved) rot.set(ANGLE[instrument.get().service]);
          }}
        >
          <motion.div className="knob-rot" style={{ rotate: rot }}>
            <span className="knob-grip" />
            <span className="knob-pointer" />
          </motion.div>
          <span className="knob-light" />
        </div>
        {dialServices.map((s) => (
          <label
            key={s.id}
            className="dial-pos"
            data-on={service === s.id}
            style={{ "--a": `${ANGLE[s.id as DialId]}deg` } as CSSProperties}
          >
            <input
              type="radio"
              name="service"
              value={s.id}
              checked={service === s.id}
              onChange={() => {
                cancelBoot();
                instrument.set({ service: s.id as DialId });
              }}
            />
            <span className="dial-text">
              {s.knob}
              <span className="sr-only">: {s.label}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function AiSwitch() {
  const { ai } = useInstrument();
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ai}
      aria-labelledby="ai-switch-label"
      className="switch"
      onClick={() => {
        cancelBoot();
        instrument.set({ ai: !instrument.get().ai });
      }}
    >
      <span className="switch-head">
        <span id="ai-switch-label" className="label label--ink">
          AI module
        </span>
        <span className="led" data-on={ai} aria-hidden="true" />
      </span>
      <span className="switch-slot" aria-hidden="true">
        <motion.span
          className="switch-thumb"
          initial={false}
          animate={{ x: ai ? 44 : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 700, damping: 38 }}
        />
      </span>
      <span className="switch-legend" aria-hidden="true">
        <span>Off</span>
        <span>On</span>
      </span>
    </button>
  );
}

/** Printed legend under the controls: all four modules, readable without touching anything. */
function Legend() {
  const { service, ai } = useInstrument();
  return (
    <ul className="legend" role="list" aria-label="Services">
      {services.map((s) => (
        <li key={s.id} className="legend-cell">
          <span className="legend-code">
            <span className="led" data-on={s.id === "ai" ? ai : service === s.id} aria-hidden="true" />
            {s.knob}
          </span>
          <span className="legend-name">{s.legend}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Instrument({ hint, aiLink }: { hint: string; aiLink: string }) {
  useBoot();
  return (
    <div className="instrument">
      <Screws />
      <Lcd />
      <div className="instrument-controls">
        <Dial />
        <div className="instrument-side">
          <AiSwitch />
          <p className="instrument-hint">{hint}</p>
          <a className="instrument-link" href="#ai">
            <span>{aiLink}</span>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
      <Legend />
    </div>
  );
}
