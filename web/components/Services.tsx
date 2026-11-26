"use client";

import { useScope } from "./ScopeContext";
import Pictogram from "./Pictogram";
import { services } from "../lib/data";
import type { NeedId } from "../lib/data";
import { NEEDS, STAGES } from "../lib/scope";

export default function Services() {
  const { input, toggleNeed } = useScope();
  const stage = STAGES.find((s) => s.id === input.stage)!;

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-title" className="sec-title">What you can pick, and when we&apos;d talk you out of it.</h2>
          <p className="sec-lede">
            The same four options as the draft above. Adding one here adds it there, and the first milestone
            follows your answer to where you&apos;re starting ({stage.label.toLowerCase()}).
          </p>
        </div>

        <div className="svc-table">
          <div className="svc-cols" aria-hidden="true">
            <span>Service</span>
            <span>What we build</span>
            <span>First milestone, from {stage.label.toLowerCase()}</span>
            <span>When we&apos;d talk you out of it</span>
          </div>
          <ul className="svc-list">
            {services.map((s) => {
              const id = s.id as NeedId;
              const on = input.needs.includes(id);
              const need = NEEDS.find((n) => n.id === id)!;
              return (
                <li key={s.id} className="svc" data-on={on || undefined}>
                  <div className="svc-name">
                    <Pictogram id={id} size={30} className="svc-pic" />
                    <h3 className="svc-h">{s.heading}</h3>
                    <button
                      type="button"
                      className="svc-add"
                      aria-pressed={on}
                      onClick={() => toggleNeed(id)}
                    >
                      <span className="svc-add-box" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="14" height="14">
                          {on ? <path d="M3.5 8.5l3 3 6-7" /> : <path d="M8 3.5v9M3.5 8h9" />}
                        </svg>
                      </span>
                      {on ? "In your draft" : "Add to draft"}
                      <span className="sr-only">: {s.label}</span>
                    </button>
                  </div>
                  <p className="svc-body">{s.body}</p>
                  <p className="svc-first">
                    <span className="svc-k">First milestone, from {stage.label.toLowerCase()}</span>
                    {need.milestone[input.stage]}
                  </p>
                  <p className="svc-not">
                    <span className="svc-k">When we&apos;d talk you out of it</span>
                    {s.notFor}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
