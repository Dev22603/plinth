"use client";

import { useScope } from "./ScopeContext";
import Pictogram from "./Pictogram";
import { sections, services } from "../lib/data";
import type { NeedId } from "../lib/data";
import { NEEDS, STAGES } from "../lib/scope";

const T = sections.services;

export default function Services() {
  const { input, toggleNeed } = useScope();
  const stage = STAGES.find((s) => s.id === input.stage)!.label.toLowerCase();
  const fill = (s: string) => s.replace("{stage}", stage);
  const [colService, colBuild, colFirst, colNot] = T.cols.map(fill);

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head sec-head-stack">
          <h2 id="services-title" className="sec-title">{T.title}</h2>
          <p className="sec-lede">{fill(T.lede)}</p>
        </div>

        <div className="svc-table">
          <div className="svc-cols" aria-hidden="true">
            <span>{colService}</span>
            <span>{colBuild}</span>
            <span>{colFirst}</span>
            <span>{colNot}</span>
          </div>
          <ul className="svc-list">
            {services.map((s) => {
              const id = s.id as NeedId;
              const on = input.needs.includes(id);
              const need = NEEDS.find((n) => n.id === id)!;
              return (
                <li key={s.id} className="svc" data-on={on || undefined}>
                  <div className="svc-name">
                    <h3 className="svc-h">
                      <Pictogram id={id} size={22} className="svc-pic" />
                      {s.heading}
                    </h3>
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
                      {on ? T.added : T.add}
                      <span className="sr-only">: {s.label}</span>
                    </button>
                  </div>
                  <p className="svc-body">{s.body}</p>
                  <p className="svc-first">
                    <span className="svc-k">{colFirst}</span>
                    {need.milestone[input.stage]}
                  </p>
                  <p className="svc-not">
                    <span className="svc-k">{colNot}</span>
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
