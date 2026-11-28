"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useInstrument } from "./store";

/** LED on a service module: lit when the hero dial (or the AI switch) points at it. */
export function ModuleLed({ id }: { id: string }) {
  const { service, ai } = useInstrument();
  const on = id === "ai" ? ai : service === id;
  return <span className="led" data-on={on} aria-hidden="true" />;
}

type Job = { in: string; out: string; check: string };
type Level = { id: string; label: string; text: string; job: Job };

/** Three-detent fader for the AI module: how much the AI does before a person checks it. */
export function AutonomyFader({ label, caption, levels }: { label: string; caption: string; levels: Level[] }) {
  const [v, setV] = useState(1);
  const reduce = useReducedMotion();
  const max = levels.length - 1;
  const pos = useSpring(1, { stiffness: 520, damping: 34, mass: 0.9 });
  const left = useTransform(pos, (x) => `${(x / max) * 100}%`);

  useEffect(() => {
    if (reduce) pos.jump(v);
    else pos.set(v);
  }, [v, reduce, pos]);

  const level = levels[v];
  return (
    <div className="fader">
      <label htmlFor="autonomy" className="label label--ink fader-label">
        {label}
      </label>
      <div className="fader-track">
        <span className="fader-slot" aria-hidden="true" />
        {levels.map((l, i) => (
          <span key={l.id} className="fader-tick" style={{ left: `${(i / max) * 100}%` }} aria-hidden="true" />
        ))}
        <motion.span className="fader-cap" style={{ left }} aria-hidden="true" />
        <input
          id="autonomy"
          className="fader-input"
          type="range"
          min={0}
          max={max}
          step={1}
          value={v}
          aria-valuetext={`${level.label}. ${level.text}`}
          onChange={(e) => setV(Number(e.target.value))}
        />
      </div>
      <div className="fader-legend" aria-hidden="true">
        {levels.map((l, i) => (
          <span
            key={l.id}
            data-on={i === v}
            style={{ "--x": `${(i / max) * 100}%` } as CSSProperties}
            onClick={() => setV(i)}
          >
            {l.label}
          </span>
        ))}
      </div>
      {/* All three readouts share one cell, so the panel keeps the height of the longest and never jumps. */}
      <div className="lcd-window lcd-window--small">
        <div className="lcd-glass lcd-stack">
          {levels.map((l, i) => (
            <div key={l.id} className={`lcd-content${i === v ? " is-on" : ""}`} aria-hidden={i !== v}>
              <p className="lcd-row lcd-status" style={{ "--i": 0 } as CSSProperties}>
                <span>Mode</span>
                <span>{l.label}</span>
              </p>
              <p className="lcd-lead" style={{ "--i": 1 } as CSSProperties}>
                {l.text}
              </p>
              <dl className="lcd-job">
                {(["in", "out", "check"] as const).map((k, j) => (
                  <div key={k} style={{ "--i": j + 2 } as CSSProperties}>
                    <dt>{k}</dt>
                    <dd>{l.job[k]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
      <p className="fader-caption">{caption}</p>
    </div>
  );
}

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", ...opts });

/** Live clock in Mountain Time, so remote clients can see when we are at our desks. */
export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(t);
  }, []);
  const time = now ? fmt({ hour: "2-digit", minute: "2-digit", hour12: false }).format(now) : "--:--";
  const zone = now
    ? (fmt({ timeZoneName: "short" }).formatToParts(now).find((p) => p.type === "timeZoneName")?.value ?? "MT")
    : "MT";
  const day = now ? fmt({ weekday: "short" }).format(now) : "";
  return (
    <div className="lcd-window lcd-window--small lcd-window--clock">
      <div className="lcd-glass">
        <p className="lcd-row lcd-status">
          <span>Red Deer</span>
          <span>{day}</span>
        </p>
        <p className="lcd-clock">
          <time aria-label={time}>
            <span aria-hidden="true">
              {time.slice(0, 2)}
              <span className="lcd-colon" />
              {time.slice(3, 5)}
            </span>
          </time>{" "}
          <span className="lcd-zone">{zone}</span>
        </p>
      </div>
    </div>
  );
}

/** Email address on a readout, with a copy key that reports back on the display. */
export function EmailReadout({ email }: { email: string }) {
  const [msg, setMsg] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (msg === "idle") return;
    const t = window.setTimeout(() => setMsg("idle"), 2200);
    return () => window.clearTimeout(t);
  }, [msg]);
  return (
    <div className="email">
      <div className="lcd-window lcd-window--small">
        <div className="lcd-glass">
          <p className="lcd-row lcd-status">
            <span>Email</span>
            <span role="status">{msg === "copied" ? "Copied" : msg === "failed" ? "Copy failed" : ""}</span>
          </p>
          <p className="lcd-email">{email}</p>
        </div>
      </div>
      <div className="email-keys">
        <button
          type="button"
          className="key key--plain"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(email);
              setMsg("copied");
            } catch {
              setMsg("failed");
            }
          }}
        >
          Copy address
        </button>
        <a className="key key--plain" href={`mailto:${email}?subject=New%20project`}>
          Open in email
        </a>
      </div>
    </div>
  );
}
