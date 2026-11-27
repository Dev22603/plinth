"use client";

import { useEffect } from "react";

/**
 * The cursor nudges the Pink drum of the hero headline, like turning the
 * registration knob on the press. Blue stays put. Fine pointers only; off
 * under reduced motion.
 */
export default function HeroRegister() {
  useEffect(() => {
    const h1 = document.getElementById("hero-title");
    const hero = h1?.closest("section");
    if (!h1 || !hero) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      h1.style.setProperty("--cx", `${x.toFixed(2)}px`);
      h1.style.setProperty("--cy", `${y.toFixed(2)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const b = hero.getBoundingClientRect();
      if (e.clientY > b.bottom) return;
      tx = ((e.clientX - b.left) / b.width - 0.5) * 22;
      ty = ((e.clientY - b.top) / b.height - 0.5) * 12;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
