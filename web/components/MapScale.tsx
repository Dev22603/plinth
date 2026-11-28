"use client";

import { useEffect } from "react";

/**
 * Keeps map lettering at sign size. Each network map scales with the page, so
 * this writes --k (map units per CSS pixel) on every map; labels multiply their
 * size by it. Without JS the CSS defaults are close enough.
 */
export default function MapScale() {
  useEffect(() => {
    const maps = Array.from(document.querySelectorAll<SVGSVGElement>("svg.net"));
    const set = (svg: SVGSVGElement) => {
      const w = svg.getBoundingClientRect().width;
      const vb = svg.viewBox.baseVal;
      if (w > 0 && vb && vb.width) svg.style.setProperty("--k", (vb.width / w).toFixed(3));
    };
    const ro = new ResizeObserver((entries) => entries.forEach((e) => set(e.target as SVGSVGElement)));
    maps.forEach((m) => {
      set(m);
      ro.observe(m);
    });
    return () => ro.disconnect();
  }, []);
  return null;
}
