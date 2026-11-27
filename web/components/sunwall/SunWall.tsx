"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createWall, drawMask } from "./gl";

type Props = {
  id?: string;
  tone: "day" | "dusk";
  /** "top": the sun moves as the page scrolls away from this wall (hero).
   *  "pass": the sun moves as this wall travels up through the viewport. */
  mode: "top" | "pass";
  className?: string;
  labelledBy?: string;
  children: ReactNode;
};

const MASK_SCALE = 0.5;
const INTRO_MS = 3400;

export default function SunWall({ id, tone, mode, className = "", labelledBy, children }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wall = createWall(canvas, tone === "dusk", tone === "dusk" ? 3.7 : 1.3);
    if (!wall) { root.dataset.gl = "off"; return; }

    let raf = 0, visible = true, ready = false, disposed = false;
    let introStart = -1, intro = reduce ? 1 : 0;
    let cur = 0, last = 0;

    const target = () => {
      if (reduce) return mode === "top" ? 0.28 : 0.72;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      if (mode === "top") return 0.2 + 0.8 * Math.min(1, Math.max(0, -r.top / (r.height * 0.95)));
      return 0.45 + 0.55 * Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.35)));
    };

    const frame = (now: number) => {
      raf = 0;
      if (!ready || !visible || disposed) return;
      const dt = last ? Math.min(100, now - last) : 16;
      last = now;
      if (intro < 1) {
        if (introStart < 0) introStart = now;
        intro = Math.min(1, (now - introStart) / INTRO_MS);
      }
      const easedIntro = 1 - Math.pow(1 - intro, 3);
      const tg = target();
      cur += (tg - cur) * (1 - Math.exp(-dt / 320));
      wall.render(cur, easedIntro);
      if (intro < 1 || Math.abs(tg - cur) > 0.0006) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const kick = () => { if (!raf && ready && visible) raf = requestAnimationFrame(frame); };

    const layout = () => {
      const r = root.getBoundingClientRect();
      const plinthEl = root.querySelector<HTMLElement>("[data-plinth]");
      const plinth = plinthEl ? plinthEl.getBoundingClientRect().top - r.top : -1;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      wall.resize(r.width, r.height, scale, plinth);
      wall.setMask(drawMask(root, MASK_SCALE), MASK_SCALE);
    };

    const start = async () => {
      try { await document.fonts.ready; } catch {}
      if (disposed) return;
      layout();
      cur = target();
      ready = true;
      root.dataset.gl = "on";
      if (reduce) wall.render(cur, 1);
      kick();
    };
    start();

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      if (!ready) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { layout(); wall.render(cur, 1 - Math.pow(1 - intro, 3)); kick(); }, 140);
    });
    ro.observe(root);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: "80px" });
    io.observe(root);

    const onScroll = () => { if (!reduce) kick(); };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onLost = (e: Event) => { e.preventDefault(); disposed = true; root.dataset.gl = "off"; };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("webglcontextlost", onLost);
      wall.destroy();
    };
  }, [tone, mode]);

  return (
    <section ref={rootRef} id={id} aria-labelledby={labelledBy} className={`sunwall sunwall--${tone} ${className}`}>
      <canvas ref={canvasRef} className="sunwall__canvas" aria-hidden="true" />
      {children}
    </section>
  );
}

/** Splits a line of display text into word spans so the shadow mask can find each word. */
export function CastWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w">{w}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
