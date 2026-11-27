"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { processData } from "../../lib/data";
import { LINE_ORDER } from "../../lib/network";
import { Bullet, SignHeading } from "../Signage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Route() {
  const root = useRef<HTMLDivElement>(null);
  const steps = processData.steps;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const markers = Array.from(el.querySelectorAll<HTMLElement>(".route__marker"));
      const items = Array.from(el.querySelectorAll<HTMLElement>(".route__stop"));
      const readout = el.querySelector<HTMLElement>(".route__next-name");
      let pos: number[] = [];
      let vertical = false;
      const state = { p: 0 };

      const measure = () => {
        vertical = getComputedStyle(el).getPropertyValue("--vertical").trim() === "1";
        const box = el.getBoundingClientRect();
        pos = markers.map((m) => {
          const b = m.getBoundingClientRect();
          return vertical ? b.top + b.height / 2 - box.top : b.left + b.width / 2 - box.left;
        });
        el.style.setProperty("--a", `${pos[0]}px`);
      };
      const render = () => {
        if (!pos.length) return;
        const a = pos[0];
        const b = pos[pos.length - 1];
        const t = a + (b - a) * state.p;
        el.style.setProperty("--t", `${t}px`);
        let next = pos.findIndex((x) => x > t + 2);
        if (next === -1) next = pos.length - 1;
        items.forEach((it, i) => {
          it.dataset.state = pos[i] <= t + 2 ? "passed" : i === next ? "next" : "ahead";
        });
        if (readout) readout.textContent = steps[next].name;
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.dataset.live = "1";
        measure();
        render();
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.6,
            onRefresh: () => {
              measure();
              render();
            },
          },
        });
        return () => {
          delete el.dataset.live;
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="process" className="section section--route" aria-labelledby="process-title">
      <div className="wrap">
        <SignHeading id="process-title" dir="right">
          {processData.title}
        </SignHeading>
        <p className="section__intro">{processData.intro}</p>
        <div className="route" ref={root}>
          <div className="route__fill" aria-hidden="true" />
          <div className="route__train" aria-hidden="true">
            <span className="route__car" />
            <span className="route__readout">
              {processData.nextStop} <span className="route__next-name">{steps[0].name}</span>
            </span>
          </div>
          <ol className="route__stops">
            {steps.map((s) => (
              <li key={s.id} className="route__stop" data-state="ahead">
                <span className="route__marker" />
                <h3 className="route__name">
                  {s.name}
                  {s.id === "build" && (
                    <span className="route__split">
                      {LINE_ORDER.map((l) => (
                        <Bullet key={l} line={l} size="sm" />
                      ))}
                    </span>
                  )}
                </h3>
                <p className="route__body">{s.body}</p>
                <p className="route__leave">
                  <span>{processData.leaveWith}</span>
                  {s.leaveWith}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
