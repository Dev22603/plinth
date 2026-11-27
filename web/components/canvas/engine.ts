"use client";

/* Tiny shared state for the canvas: global pause + scripted packets.
   The hero demo calls send(); CanvasStage runs the ambient packets. */

type Listener = () => void;
const listeners = new Set<Listener>();
let paused = false;

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function isPaused() {
  return paused;
}

export function setPaused(p: boolean) {
  paused = p;
  if (typeof document !== "undefined") document.documentElement.toggleAttribute("data-paused", p);
  listeners.forEach((l) => l());
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Wait `ms` of un-paused time. `alive()` lets callers cancel. */
export async function wait(ms: number, alive: () => boolean = () => true) {
  let left = ms;
  while (left > 0 && alive()) {
    const step = Math.min(100, left);
    await sleep(step);
    if (!paused) left -= step;
  }
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/* Move one packet along a routed wire. Resolves when it arrives.
   Falls back to a plain wait when the wire isn't drawn (stacked layout). */
export function send(wireId: string, ms: number, alive: () => boolean = () => true): Promise<void> {
  const path = document.querySelector<SVGPathElement>(`path.w-over[data-wire="${wireId}"]`);
  const g = path?.parentNode as SVGGElement | null;
  if (!path || !g || !path.getAttribute("d") || reducedMotion()) return wait(ms, alive);
  let len = 0;
  try {
    len = path.getTotalLength();
  } catch {
    return wait(ms, alive);
  }
  if (!len) return wait(ms, alive);
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("r", "5.5");
  c.setAttribute("class", "pk pk--lead");
  g.appendChild(c);
  g.setAttribute("data-live", "");
  return new Promise<void>((resolve) => {
    let t = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!paused) t += dt / ms;
      if (!alive() || t >= 1) {
        c.remove();
        g.removeAttribute("data-live");
        resolve();
        return;
      }
      const p = path.getPointAtLength(ease(Math.min(1, t)) * len);
      c.setAttribute("cx", String(p.x));
      c.setAttribute("cy", String(p.y));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
