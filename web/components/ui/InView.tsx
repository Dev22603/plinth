"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type State = "idle" | "armed" | "in";

/**
 * Marks its box "armed" while it is still below the fold, then "in" once it
 * scrolls into view. CSS decides what that means. Without JavaScript, with
 * reduced motion, or if the box is already on screen, nothing is ever hidden.
 */
export default function InView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    setState("armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("in");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-inview={state}>
      {children}
    </div>
  );
}
