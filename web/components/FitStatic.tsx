"use client";

import { useEffect, useRef } from "react";
import { mountFit } from "../lib/fit";

// Lines held to their column at fixed weights (no motion, so it also runs under
// reduced motion). CSS ships a close precomputed --wd; this corrects it to the pixel.
export default function FitStatic({
  lines,
  weights,
  className,
  ariaHidden,
}: {
  lines: string[];
  weights: number[];
  className?: string;
  ariaHidden?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const key = weights.join(",");
  useEffect(() => {
    if (!ref.current) return;
    return mountFit(ref.current, key.split(",").map(Number));
  }, [key]);

  return (
    <div ref={ref} className={className} aria-hidden={ariaHidden || undefined}>
      {lines.map((l, i) => (
        <span key={l} className={`fit-line fl${i}`} data-fit>
          {l}
        </span>
      ))}
    </div>
  );
}
