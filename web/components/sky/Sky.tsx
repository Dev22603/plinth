"use client";

import { useEffect, useRef } from "react";
import skyData from "../../lib/sky-palettes.json";

/* ─── The sky ──────────────────────────────────────────────────────────────
   One fixed layer behind the page. Its colours, sun and stars are a pure
   function of scroll position: elements marked `data-sky="<palette>"` pin a
   palette to the scroll offset where that element sits at `data-sky-at`
   (0 = viewport top, 1 = viewport bottom). Between marks the engine mixes in
   OKLab. Nothing is hijacked; scrolling back reverses the day.            */

type RGB = [number, number, number];
type Pal = {
  top: string; mid: string; low: string; sun: string;
  sunX: number; sunY: number; stars: number;
  label: string; ink: string;
};
const PAL = skyData.palettes as Record<string, Pal>;
const INK = skyData.ink;

const hexRgb = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RGB;
const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const delin = (c: number) => {
  c = Math.min(1, Math.max(0, c));
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
};
const toOk = (rgb: RGB): RGB => {
  const [r, g, b] = rgb.map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const fromOk = ([L, a, b]: RGB): RGB => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    delin(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    delin(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    delin(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
};
const OK: Record<string, Record<string, RGB>> = {};
for (const [k, p] of Object.entries(PAL)) {
  OK[k] = { top: toOk(hexRgb(p.top)), mid: toOk(hexRgb(p.mid)), low: toOk(hexRgb(p.low)), sun: toOk(hexRgb(p.sun)) };
}
const mixOk = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (rgb: RGB) => `rgb(${rgb.map((v) => Math.round(v * 255)).join(" ")})`;
const lum = (rgb: RGB) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
const contrast = (a: RGB, b: RGB) => {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const DARK = hexRgb(INK.dark), LIGHT = hexRgb(INK.light);
const ease = (t: number) => t * t * (3 - 2 * t);

/* Deterministic star field (same on server and client). */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(52);
const STARS = Array.from({ length: 150 }, () => ({
  x: Math.round(rand() * 10000) / 10,
  y: Math.round(rand() * rand() * 4600) / 10,
  r: Math.round((0.5 + rand() * rand() * 1.4) * 100) / 100,
  o: Math.round((0.35 + rand() * 0.65) * 100) / 100,
}));
/* Ursa Major from RA/Dec: circumpolar at Alberta's latitude, so it is
   up every clear night over Red Deer and Edmonton. */
const DIPPER: [number, number][] = [
  [894, 60], [897, 119], [815, 149], [781, 112], [720, 124], [673, 135], [635, 197],
];

export default function Sky() {
  const skyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sky = skyRef.current;
    if (!sky) return;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let marks: { y: number; key: string }[] = [];
    let raf = 0;
    let lastLabel = "";
    // The sunrise intro only belongs at the top of the page.
    if (window.scrollY > 40) sky.classList.add("no-intro");

    const measure = () => {
      const vh = window.innerHeight;
      const max = Math.max(1, root.scrollHeight - vh);
      marks = Array.from(document.querySelectorAll<HTMLElement>("[data-sky]"))
        .map((el) => {
          const at = Number(el.dataset.skyAt ?? 0.5);
          const top = el.getBoundingClientRect().top + window.scrollY;
          return { y: Math.min(max, Math.max(0, top - at * vh)), key: el.dataset.sky as string };
        })
        .filter((m) => PAL[m.key])
        .sort((a, b) => a.y - b.y);
    };

    const paint = () => {
      raf = 0;
      if (!marks.length) return;
      const y = window.scrollY;
      let a = marks[0], b = marks[0], t = 0, raw = 0;
      if (y >= marks[marks.length - 1].y) { a = b = marks[marks.length - 1]; }
      else if (y > marks[0].y) {
        for (let i = 0; i < marks.length - 1; i++) {
          if (y >= marks[i].y && y < marks[i + 1].y) {
            a = marks[i]; b = marks[i + 1];
            raw = (y - a.y) / Math.max(1, b.y - a.y);
            t = ease(raw);
            break;
          }
        }
      }
      const A = OK[a.key], B = OK[b.key], pa = PAL[a.key], pb = PAL[b.key];
      const top = fromOk(mixOk(A.top, B.top, t));
      const s = sky.style;
      s.setProperty("--sky-top", css(top));
      s.setProperty("--sky-mid", css(fromOk(mixOk(A.mid, B.mid, t))));
      s.setProperty("--sky-low", css(fromOk(mixOk(A.low, B.low, t))));
      s.setProperty("--sun", css(fromOk(mixOk(A.sun, B.sun, t))));
      s.setProperty("--stars", String(pa.stars + (pb.stars - pa.stars) * t));
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const day = Math.min(1, y / max);
      // The sun leads the colour: it drops into the sunset sky as soon as the
      // last quote has gone, and sinks behind the land just as fast.
      const sunT = 1 - (1 - raw) ** 2.5;
      const sunY = pa.sunY + (pb.sunY - pa.sunY) * (a === b ? 0 : sunT);
      // Reduced motion: colours still follow the scroll, but nothing travels.
      s.setProperty("--sun-a", reduce.matches ? "0" : "1");
      s.setProperty("--sun-x", String(pa.sunX + (pb.sunX - pa.sunX) * (a === b ? 0 : sunT)));
      s.setProperty("--sun-y", String(sunY));

      // Nav is a strip of the same sky; nudge it until its ink passes 4.6:1.
      const useDark = contrast(top, DARK) >= contrast(top, LIGHT);
      const ink = useDark ? DARK : LIGHT;
      const bg = toOk(top);
      for (let i = 0; i < 30 && contrast(fromOk(bg), ink) < 4.6; i++) bg[0] += useDark ? 0.015 : -0.015;
      root.style.setProperty("--nav-bg", css(fromOk(bg)));
      root.style.setProperty("--nav-ink", useDark ? INK.dark : INK.light);
      root.style.setProperty("--day", String(day));
      root.dataset.navInk = useDark ? "dark" : "light";
      const label = t < 0.5 ? pa.label : pb.label;
      if (label !== lastLabel) {
        lastLabel = label;
        const el = document.getElementById("day-label");
        if (el) el.textContent = label;
      }
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const remeasure = () => { measure(); request(); };

    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", remeasure);
    reduce.addEventListener("change", request);
    document.fonts?.ready.then(remeasure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", remeasure);
      reduce.removeEventListener("change", request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="sky" ref={skyRef} aria-hidden="true">
      <div className="sky__veil" />
      <svg className="sky__stars" viewBox="0 0 1000 600" preserveAspectRatio="xMaxYMin slice">
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
        <polyline className="sky__dipper-line" points={[6, 5, 4, 3, 0, 1, 2, 3].map((i) => DIPPER[i].join(",")).join(" ")} />
        {DIPPER.map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r={2.4} />
        ))}
      </svg>
      <div className="sky__sun">
        <span />
      </div>
    </div>
  );
}
