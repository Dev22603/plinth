"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useScope } from "./ScopeContext";
import Sheet from "./Sheet";
import SendDraft from "./SendDraft";
import Pictogram from "./Pictogram";
import { hero, scoper, sendCopy } from "../lib/data";
import { matchPreset, NEEDS, PRESETS, STAGES, WORRIES } from "../lib/scope";

const Q = scoper.questions;

export default function Hero() {
  const { input, scope, toggleNeed, setStage, toggleWorry, applyPreset } = useScope();
  const stage = STAGES.find((s) => s.id === input.stage)!;
  const multi = input.needs.length > 1;
  const preset = matchPreset(input);

  // Phone: a bar that says the draft exists below, until the draft is on screen.
  const [barOn, setBarOn] = useState(false);
  useEffect(() => {
    const el = document.getElementById("draft");
    if (!el) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      setBarOn(window.innerWidth < 960 && r.top > window.innerHeight - 40);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="scope" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-intro">
        <h1 id="hero-title" className="hero-title">{hero.title}</h1>
        <p className="hero-lede">{hero.lede}</p>
      </div>
      <div className="wrap hero-grid">
        <div className="hero-controls">
          <div className="tool">
            <h2 id="tool-title" className="tool-title">{hero.toolTitle}</h2>
            <form className="scoper" onSubmit={(e) => e.preventDefault()} aria-labelledby="tool-title">
              <fieldset className="q">
                <legend className="q-legend"><span>{Q.presets.legend}</span></legend>
                <div className="presets">
                  {PRESETS.map((p) => (
                    <button key={p.id} type="button" className="preset" aria-pressed={preset === p.id}
                      onClick={() => applyPreset({ needs: p.needs, stage: p.stage, worries: p.worries })}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="q">
                <legend className="q-legend">
                  <span>{Q.needs.legend}</span>
                  <span className="q-hint">{Q.needs.hint}</span>
                </legend>
                <div className="needs">
                  {NEEDS.map((n) => {
                    const on = input.needs.includes(n.id);
                    const first = multi && input.needs[0] === n.id;
                    return (
                      <label key={n.id} className="need" data-on={on || undefined}>
                        <input type="checkbox" name="need" value={n.id} checked={on} onChange={() => toggleNeed(n.id)} />
                        <span className="need-top">
                          <Pictogram id={n.id} size={22} className="need-pic" />
                          <span className="need-label">{n.label}</span>
                          <span className="tick" aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 8.5l3 3 6-7" /></svg>
                          </span>
                        </span>
                        <span className="need-hint">{n.hint}</span>
                        {first && <span className="need-first">Ships first</span>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="q">
                <legend className="q-legend"><span>{Q.stage.legend}</span></legend>
                <div className="seg">
                  {STAGES.map((s) => {
                    const on = input.stage === s.id;
                    return (
                      <label key={s.id} className="seg-opt" data-on={on || undefined}>
                        <input type="radio" name="stage" value={s.id} checked={on} onChange={() => setStage(s.id)} />
                        {on && <motion.span layoutId="seg-pill" className="seg-pill" transition={{ type: "spring", bounce: 0, duration: 0.38 }} />}
                        <span className="seg-label">{s.label}</span>
                      </label>
                    );
                  })}
                </div>
                <p className="seg-hint">{stage.hint}</p>
              </fieldset>

              <fieldset className="q">
                <legend className="q-legend">
                  <span>{Q.worries.legend}</span>
                  <span className="q-hint">{Q.worries.hint}</span>
                </legend>
                <div className="chips">
                  {WORRIES.map((w) => {
                    const on = input.worries.includes(w.id);
                    return (
                      <label key={w.id} className="chip" data-on={on || undefined}>
                        <input type="checkbox" name="worry" value={w.id} checked={on} onChange={() => toggleWorry(w.id)} />
                        <span className="chip-box" aria-hidden="true" />
                        {w.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </form>

            {/* Desktop only: on a phone the sheet's own send button comes after the draft. */}
            <div className="hero-cta">
              <SendDraft label={sendCopy.heroButton} className="btn btn-primary btn-lg" formLink={scoper.sheet.formLink} />
              <p className="fine">{hero.sendNote}</p>
            </div>
          </div>
        </div>

        <Sheet />
      </div>

      <a href="#draft" className="draft-bar" data-on={barOn || undefined} aria-hidden={!barOn} tabIndex={barOn ? 0 : -1}>
        <span>
          <strong>Your draft</strong>
          {scope.empty ? " is waiting for an answer" : `: ${scope.phases.length} steps, first milestone set`}
        </span>
        <span className="draft-bar-go">View draft</span>
      </a>
    </section>
  );
}
