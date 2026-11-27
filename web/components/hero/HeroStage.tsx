"use client";

import { useEffect, useRef } from "react";
import type { BlockSpec } from "../../lib/data";

type Props = {
  blocks: BlockSpec[];
  kinds: { id: string; label: string }[];
  hint: string;
  restack: string;
};

// The resting composition: used as-is on phones, tablets and with reduced motion,
// and as the landing targets when the blocks are dropped live.
// Rows are listed top to bottom; the drop order in site.config.json runs bottom to top.
const ROWS: { ids: string[]; shift: number }[] = [
  { ids: ["agents"], shift: 1.6 },
  { ids: ["ios-android", "llms"], shift: 0.5 },
  { ids: ["flutter", "apis"], shift: -0.6 },
  { ids: ["nextjs", "auth"], shift: 0.4 },
  { ids: ["postgres", "pipelines"], shift: 0 },
];
const LEAN: Record<string, number> = {};

type Controller = { restack: () => void; destroy: () => void };

export default function HeroStage({ blocks, kinds, hint, restack }: Props) {
  const liveRef = useRef<HTMLDivElement>(null);
  const towerRef = useRef<HTMLDivElement>(null);
  const plinthRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<Controller | null>(null);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, b]));

  useEffect(() => {
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const stop = () => {
      ctrl.current?.destroy();
      ctrl.current = null;
      root.removeAttribute("data-physics");
    };

    const start = async () => {
      if (ctrl.current || !wide.matches || still.matches) return;
      root.setAttribute("data-physics", root.getAttribute("data-physics") || "pending");
      try {
        const mod = await import("matter-js");
        const Matter = ((mod as unknown as { default?: typeof mod }).default ?? mod) as typeof import("matter-js");
        await document.fonts?.ready;
        if (cancelled || !wide.matches || still.matches) return;
        const live = liveRef.current!;
        const hero = live.closest(".hero") as HTMLElement;
        const nav = document.querySelector(".nav") as HTMLElement | null;
        const { startPhysics } = await import("./physics");
        if (cancelled) return;
        ctrl.current = startPhysics(Matter, {
          hero,
          blocks: Array.from(live.querySelectorAll<HTMLElement>(".block")),
          shadows: Array.from(live.querySelectorAll<HTMLElement>(".live__shadow")),
          targets: blocks.map((b) => towerRef.current!.querySelector<HTMLElement>(`[data-id="${b.id}"]`)!),
          plinth: plinthRef.current!,
          copy: hero.querySelector<HTMLElement>("[data-collide]"),
          ceilingY: nav ? nav.offsetHeight : 0,
        });
        root.setAttribute("data-physics", "live");
      } catch {
        stop();
      }
    };

    const onChange = () => {
      if (wide.matches && !still.matches) start();
      else stop();
    };

    if (root.hasAttribute("data-physics")) start();
    wide.addEventListener("change", onChange);
    still.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      wide.removeEventListener("change", onChange);
      still.removeEventListener("change", onChange);
      ctrl.current?.destroy();
      ctrl.current = null;
    };
  }, [blocks]);

  return (
    <>
      <div className="tower" ref={towerRef} aria-hidden="true">
        {ROWS.map((row) => (
          <div className="tower__row" key={row.ids.join("-")} style={{ transform: `translateX(${row.shift}em)`, fontSize: "var(--bfs)" }}>
            {row.ids.map((id) => {
              const b = byId[id];
              if (!b) return null;
              return (
                <span
                  key={id}
                  className="block"
                  data-id={id}
                  data-kind={b.kind}
                  data-size={b.size}
                  style={LEAN[id] ? { transform: `rotate(${LEAN[id]}deg)`, transformOrigin: "100% 100%" } : undefined}
                >
                  {b.label}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <div className="plinth" ref={plinthRef}>
        <div className="plinth__cap" />
        <div className="plinth__face">
          <div className="legend-wrap">
            <span className="legend__title" id="legend-title">
              Block colours
            </span>
            <ul className="legend" aria-labelledby="legend-title">
              {kinds.map((k) => (
                <li key={k.id} data-kind={k.id}>
                  {k.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="plinth__tools">
            <span>{hint}</span>
            <button type="button" className="btn btn--paper btn--small" onClick={() => ctrl.current?.restack()}>
              {restack}
            </button>
          </div>
        </div>
      </div>

      <div className="live" ref={liveRef} aria-hidden="true">
        {blocks.map((b) => (
          <span key={`s-${b.id}`} className="live__shadow" />
        ))}
        {blocks.map((b) => (
          <span key={b.id} className="block" data-kind={b.kind} data-size={b.size}>
            {b.label}
          </span>
        ))}
      </div>
    </>
  );
}
