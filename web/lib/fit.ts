// Fit engine: holds a line of display type to its column's measure by solving the
// width axis (wdth) for whatever weight (wght) is currently on it.
// Widths are measured once per line at font-size 100px on a 5x5 grid of wght x wdth,
// then interpolated, so per-frame updates cost no layout reads.

const WG = [100, 300, 500, 700, 900];
const WD = [50, 75, 100, 125, 150];

export type FitTable = number[][]; // [weight index][width index] -> px at 100px

const cache = new Map<string, FitTable>();
let meter: HTMLSpanElement | null = null;

function getMeter(): HTMLSpanElement {
  if (meter && meter.isConnected) return meter;
  meter = document.createElement("span");
  meter.setAttribute("aria-hidden", "true");
  const s = meter.style;
  s.position = "absolute";
  s.left = "-99999px";
  s.top = "0";
  s.visibility = "hidden";
  s.whiteSpace = "pre";
  s.fontSize = "100px";
  s.lineHeight = "1";
  s.pointerEvents = "none";
  s.fontKerning = "normal";
  document.body.appendChild(meter);
  return meter;
}

function measureTable(text: string, family: string, lsEm: number): FitTable {
  const key = `${family}|${lsEm}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const m = getMeter();
  m.style.fontFamily = family;
  m.style.letterSpacing = `${lsEm}em`;
  m.textContent = text;
  const table = WG.map((w) =>
    WD.map((d) => {
      m.style.fontVariationSettings = `"wght" ${w}, "wdth" ${d}`;
      return m.getBoundingClientRect().width;
    }),
  );
  cache.set(key, table);
  return table;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function seg(arr: number[], v: number): [number, number] {
  if (v <= arr[0]) return [0, 0];
  const last = arr.length - 1;
  if (v >= arr[last]) return [last - 1, 1];
  for (let i = 0; i < last; i++) if (v <= arr[i + 1]) return [i, (v - arr[i]) / (arr[i + 1] - arr[i])];
  return [last - 1, 1];
}

function solveWdth(t: FitTable, wght: number, target: number): number {
  const [wi, wf] = seg(WG, wght);
  const row = WD.map((_, j) => lerp(t[wi][j], t[wi + 1][j], wf));
  if (target <= row[0]) return WD[0];
  const last = row.length - 1;
  if (target >= row[last]) return WD[last];
  for (let j = 0; j < last; j++) {
    if (target <= row[j + 1]) return WD[j] + ((target - row[j]) / (row[j + 1] - row[j])) * (WD[j + 1] - WD[j]);
  }
  return 100;
}

/** Wait until the element's own (variable) face is ready to measure. */
export async function fontReady(el: HTMLElement): Promise<void> {
  const fam = getComputedStyle(el).fontFamily;
  try {
    await document.fonts.load(`400 100px ${fam}`);
  } catch {
    /* ignore: fall through to fonts.ready */
  }
  await document.fonts.ready;
}

type Line = { el: HTMLElement; table: FitTable; target: number };

/**
 * A group of lines ([data-fit] inside root, or root itself) fitted to their own box width.
 * apply(weights) sets --wg and the solved --wd on each line.
 */
export class FitBlock {
  private lines: Line[] = [];
  private weights: number[];
  private ro: ResizeObserver | null = null;
  readonly els: HTMLElement[];
  onResize: (() => void) | null = null;

  constructor(root: HTMLElement, weights: number[]) {
    const found = Array.from(root.querySelectorAll<HTMLElement>("[data-fit]"));
    this.els = found.length ? found : [root];
    this.weights = weights.slice();
  }

  measure(): this {
    this.lines = this.els.map((el) => {
      const cs = getComputedStyle(el);
      const fs = parseFloat(cs.fontSize) || 100;
      const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing) / fs;
      return { el, table: measureTable((el.textContent || "").trim(), cs.fontFamily, ls), target: 0 };
    });
    this.size();
    return this;
  }

  /** Recompute the target width (per 100px of font-size) from each line's box. */
  size(): void {
    for (const l of this.lines) {
      const fs = parseFloat(getComputedStyle(l.el).fontSize) || 100;
      // a hair under the box so a rounding error never overflows; text-align-last closes the gap
      l.target = ((l.el.clientWidth * 0.996) / fs) * 100;
    }
  }

  apply(weights?: number[]): void {
    if (weights) this.weights = weights;
    this.lines.forEach((l, i) => {
      const w = this.weights[i] ?? this.weights[this.weights.length - 1];
      const d = solveWdth(l.table, w, l.target);
      l.el.style.setProperty("--wg", w.toFixed(1));
      l.el.style.setProperty("--wd", d.toFixed(2));
    });
  }

  get current(): number[] {
    return this.weights.slice();
  }

  observe(): this {
    this.ro = new ResizeObserver(() => {
      this.size();
      this.apply();
      this.onResize?.();
    });
    this.els.forEach((el) => this.ro!.observe(el));
    return this;
  }

  destroy(): void {
    this.ro?.disconnect();
    this.ro = null;
  }
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Mount a FitBlock once fonts are ready. Returns a cancel/cleanup function. */
export function mountFit(
  root: HTMLElement,
  weights: number[],
  onReady?: (fb: FitBlock) => void,
): () => void {
  let fb: FitBlock | null = null;
  let dead = false;
  fontReady(root).then(() => {
    if (dead) return;
    fb = new FitBlock(root, weights).measure();
    fb.apply();
    fb.observe();
    onReady?.(fb);
  });
  return () => {
    dead = true;
    fb?.destroy();
  };
}
