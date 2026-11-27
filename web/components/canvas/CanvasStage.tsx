"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { isPaused, setPaused, subscribe } from "./engine";

/* ─── The canvas ──────────────────────────────────────────────────────────
   Wide screens with motion allowed ("camera mode"): every cluster is placed
   on one big 2D canvas and native scroll position drives a camera across it.
   Nothing intercepts the wheel; scrollY maps to (x, y, zoom).
   Everything else ("flow mode", incl. reduced motion and phones): clusters
   sit in normal document flow, joined by short vertical wires. */

const CAM_MQ = "(min-width: 1240px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const GRAPH_MQ = `${CAM_MQ}, (min-width: 1400px)`;
const NAV_H = 60;
const GAP_X = 460;
const OVERLAP = 300;
const PADX = 32;
const PADY = 30;
const REST = 0.42;
const TRANSIT = 0.8;
const DIP = 0.38;
const GRID = 28;
const MAP_W = 112;
const MAP_H = 34;

type Rect = { x: number; y: number; w: number; h: number };
type Cam = { cx: number; cy: number; z: number };
type Seg =
  | { kind: "dwell"; i: number; s0: number; s1: number; cx: number; cy0: number; cy1: number; z: number }
  | { kind: "transit"; i: number; s0: number; s1: number; a: Cam; b: Cam };

function relPos(el: HTMLElement, host: HTMLElement) {
  let x = 0;
  let y = 0;
  let e: HTMLElement | null = el;
  while (e && e !== host) {
    x += e.offsetLeft;
    y += e.offsetTop;
    e = e.offsetParent as HTMLElement | null;
  }
  if (e !== host) return null;
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
}

function dirOf(el: HTMLElement): [number, number] {
  const d = getComputedStyle(el).getPropertyValue("--dir").trim();
  if (d === "l") return [-1, 0];
  if (d === "t") return [0, -1];
  if (d === "b") return [0, 1];
  return [1, 0];
}

const f = (n: number) => n.toFixed(1);

function routeAll(world: HTMLElement) {
  const socks = new Map<string, HTMLElement>();
  world.querySelectorAll<HTMLElement>("[data-sock]").forEach((s) => socks.set(s.dataset.sock!, s));
  world.querySelectorAll<SVGSVGElement>("svg[data-wires]").forEach((svg) => {
    const host = svg.parentElement as HTMLElement;
    svg.querySelectorAll<SVGPathElement>("path.w-under").forEach((under) => {
      const g = under.parentNode as SVGGElement;
      const over = g.querySelector<SVGPathElement>("path.w-over")!;
      const a = socks.get(under.dataset.from || "");
      const b = socks.get(under.dataset.to || "");
      const pa = a && a.offsetParent ? relPos(a, host) : null;
      const pb = b && b.offsetParent ? relPos(b, host) : null;
      if (!a || !b || !pa || !pb) {
        under.removeAttribute("d");
        over.removeAttribute("d");
        g.setAttribute("data-off", "");
        return;
      }
      g.removeAttribute("data-off");
      const [ax, ay] = dirOf(a);
      const [bx, by] = dirOf(b);
      const dist = Math.hypot(pb.x - pa.x, pb.y - pa.y);
      const k = Math.max(26, Math.min(300, dist * 0.42));
      const d = `M${f(pa.x)} ${f(pa.y)} C${f(pa.x + ax * k)} ${f(pa.y + ay * k)} ${f(pb.x + bx * k)} ${f(pb.y + by * k)} ${f(pb.x)} ${f(pb.y)}`;
      under.setAttribute("d", d);
      over.setAttribute("d", d);
      if (g.closest(".cluster--hero")) g.style.setProperty("--len", String(Math.ceil(over.getTotalLength()) + 2));
    });
  });
  // stacked layout: each spine packet travels to the next node's socket
  world.querySelectorAll<HTMLElement>(".graph").forEach((gr) => {
    const nodes = Array.from(gr.querySelectorAll<HTMLElement>(":scope > .node"));
    nodes.forEach((n, i) => {
      const nx = nodes[i + 1];
      n.style.setProperty("--seg", nx ? `${nx.offsetTop - n.offsetTop}px` : "0px");
    });
  });
}

function buildPath(rects: Rect[], vw: number, vh: number) {
  const H = vh - NAV_H;
  const segs: Seg[] = [];
  let s = 0;
  const dwells: Extract<Seg, { kind: "dwell" }>[] = [];
  rects.forEach((c, i) => {
    const z = Math.min(1, (vw - 2 * PADX) / c.w);
    const viewH = H / z;
    const top = c.y - PADY / z;
    const bottom = c.y + c.h + PADY / z;
    let cy0 = top + viewH / 2;
    let cy1 = bottom - viewH / 2;
    if (cy1 < cy0) cy0 = cy1 = i === 0 ? top + viewH / 2 : c.y + c.h / 2;
    const len = (cy1 - cy0) * z + REST * vh;
    const d = { kind: "dwell" as const, i, s0: s, s1: s + len, cx: c.x + c.w / 2, cy0, cy1, z };
    segs.push(d);
    dwells.push(d);
    s += len;
    if (i < rects.length - 1) {
      segs.push({ kind: "transit", i, s0: s, s1: s + TRANSIT * vh, a: { cx: 0, cy: 0, z: 1 }, b: { cx: 0, cy: 0, z: 1 } });
      s += TRANSIT * vh;
    }
  });
  segs.forEach((g) => {
    if (g.kind !== "transit") return;
    const d0 = dwells[g.i];
    const d1 = dwells[g.i + 1];
    g.a = { cx: d0.cx, cy: d0.cy1, z: d0.z };
    g.b = { cx: d1.cx, cy: d1.cy0, z: d1.z };
  });
  return { segs, dwells, total: s };
}

const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function camAt(segs: Seg[], s: number): { cam: Cam; active: number } {
  const last = segs[segs.length - 1];
  const sc = Math.max(0, Math.min(s, last.s1));
  for (const g of segs) {
    if (sc > g.s1) continue;
    if (g.kind === "dwell") {
      const cy = Math.min(g.cy1, g.cy0 + (sc - g.s0) / g.z);
      return { cam: { cx: g.cx, cy, z: g.z }, active: g.i };
    }
    const t = (sc - g.s0) / (g.s1 - g.s0);
    const e = easeIO(t);
    const z = (g.a.z + (g.b.z - g.a.z) * e) * (1 - DIP * Math.sin(Math.PI * t));
    return {
      cam: { cx: g.a.cx + (g.b.cx - g.a.cx) * e, cy: g.a.cy + (g.b.cy - g.a.cy) * e, z },
      active: t < 0.5 ? g.i : g.i + 1,
    };
  }
  return { cam: { cx: 0, cy: 0, z: 1 }, active: 0 };
}

type MapState = { rects: Rect[]; scale: number; labels: string[] } | null;

export default function CanvasStage({ children, count }: { children: ReactNode; count: number }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const mapVpRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLSpanElement>(null);
  const flyRef = useRef<(i: number) => void>(() => {});
  const [map, setMap] = useState<MapState>(null);
  const [active, setActive] = useState(0);
  const [paused, setP] = useState(false);

  useEffect(() => subscribe(() => setP(isPaused())), []);

  useEffect(() => {
    const stage = stageRef.current!;
    const view = viewRef.current!;
    const world = worldRef.current!;
    const html = document.documentElement;
    const mqCam = window.matchMedia(CAM_MQ);
    const mqGraph = window.matchMedia(GRAPH_MQ);
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let cam = false;
    let segs: Seg[] = [];
    let dwells: Extract<Seg, { kind: "dwell" }>[] = [];
    let rects: Rect[] = [];
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let cur: Cam = { cx: 0, cy: 0, z: 1 };
    let first = true;
    let activeIdx = -1;
    let flyingUntil = 0;
    let moving = false;
    let stillFrames = 0;
    let raf = 0;
    let map_scale = 0;
    let measureQueued = false;
    const visible = new Set<number>();

    type Pk = { path: SVGPathElement; len: number; c: SVGCircleElement; off: number; speed: number; cl: number };
    const pkByPath = new WeakMap<SVGPathElement, Pk>();
    let packets: Pk[] = [];

    function collectPackets() {
      const next: Pk[] = [];
      if (!mqReduce.matches) {
        world.querySelectorAll<SVGGElement>("g.wire[data-ambient]").forEach((g) => {
          const path = g.querySelector<SVGPathElement>("path.w-over");
          if (!path) return;
          let pk = pkByPath.get(path);
          if (g.hasAttribute("data-off") || !path.getAttribute("d")) {
            if (pk) pk.c.style.opacity = "0";
            return;
          }
          const len = path.getTotalLength();
          if (len < 24) return;
          if (!pk) {
            const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            c.setAttribute("r", "4");
            c.setAttribute("class", "pk");
            c.style.opacity = "0";
            g.appendChild(c);
            const host = g.closest<HTMLElement>(".cluster");
            pk = { path, len, c, off: Math.random() * len, speed: 58 + Math.random() * 30, cl: host ? Number(host.dataset.cluster) : -1 };
            pkByPath.set(path, pk);
          }
          pk.len = len;
          next.push(pk);
        });
      }
      packets = next;
    }

    function clusters() {
      return Array.from(world.querySelectorAll<HTMLElement>(":scope .cluster"));
    }

    function measure() {
      measureQueued = false;
      vw = window.innerWidth;
      vh = window.innerHeight;
      cam = mqCam.matches;
      html.classList.toggle("cam", cam);
      html.classList.toggle("graph", mqGraph.matches);
      const els = clusters();
      if (cam) {
        const next: Rect[] = [];
        els.forEach((el, i) => {
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          const p = next[i - 1];
          const x = p ? p.x + p.w + GAP_X : 0;
          const y = p ? Math.max(0, p.y + p.h - OVERLAP) : 0;
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
          next.push({ x, y, w, h });
        });
        // the page footer rides under the last cluster
        const foot = world.querySelector<HTMLElement>(":scope > footer");
        const l = next[next.length - 1];
        if (foot && l) {
          foot.style.left = `${l.x}px`;
          foot.style.top = `${l.y + l.h + 28}px`;
          foot.style.width = `${l.w}px`;
          next[next.length - 1] = { ...l, h: l.h + 28 + foot.offsetHeight };
        }
        rects = next;
        const built = buildPath(rects, vw, vh);
        segs = built.segs;
        dwells = built.dwells;
        stage.style.height = `${Math.ceil(built.total + vh)}px`;
        const maxX = Math.max(...rects.map((r) => r.x + r.w));
        const maxY = Math.max(...rects.map((r) => r.y + r.h));
        map_scale = Math.min(MAP_W / maxX, MAP_H / maxY);
        setMap({ rects: rects.map((r) => ({ ...r })), scale: map_scale, labels: els.map((e) => e.dataset.label || "") });
      } else {
        map_scale = 0;
        els.forEach((el) => {
          el.style.left = "";
          el.style.top = "";
        });
        const foot = world.querySelector<HTMLElement>(":scope > footer");
        if (foot) foot.style.cssText = "";
        stage.style.height = "";
        world.style.transform = "";
        view.style.backgroundSize = "";
        view.style.backgroundPosition = "";
        segs = [];
        setMap(null);
      }
      routeAll(world);
      collectPackets();
      first = true;
      kick();
    }

    function queueMeasure() {
      if (measureQueued) return;
      measureQueued = true;
      requestAnimationFrame(measure);
    }

    function applyCam(c: Cam) {
      const H = vh - NAV_H;
      const tx = vw / 2 - c.cx * c.z;
      const ty = NAV_H + H / 2 - c.cy * c.z;
      world.style.transform = `translate3d(${f(tx)}px, ${f(ty)}px, 0) scale(${c.z.toFixed(4)})`;
      view.style.backgroundSize = `${f(GRID * c.z)}px ${f(GRID * c.z)}px`;
      view.style.backgroundPosition = `${f(tx)}px ${f(ty)}px`;
      const vp = mapVpRef.current;
      if (vp && map_scale) {
        const m = map_scale;
        const w = (vw / c.z) * m;
        const h = (vh / c.z) * m;
        vp.style.transform = `translate(${f((c.cx - vw / 2 / c.z) * m)}px, ${f((c.cy - (NAV_H + H / 2) / c.z) * m)}px)`;
        vp.style.width = `${f(w)}px`;
        vp.style.height = `${f(h)}px`;
      }
      if (zoomRef.current) zoomRef.current.textContent = `${Math.round(c.z * 100)}%`;
    }

    function setActiveIdx(i: number) {
      if (i === activeIdx) return;
      activeIdx = i;
      setActive(i);
      window.dispatchEvent(new CustomEvent("plinth:active", { detail: i }));
    }

    function loop(now: number) {
      raf = 0;
      let again = false;
      if (cam && segs.length) {
        const { cam: target, active: a } = camAt(segs, window.scrollY);
        setActiveIdx(a);
        if (first) {
          cur = { ...target };
          first = false;
        } else {
          const k = 0.2;
          cur = { cx: cur.cx + (target.cx - cur.cx) * k, cy: cur.cy + (target.cy - cur.cy) * k, z: cur.z + (target.z - cur.z) * k };
        }
        const settled = Math.abs(target.cx - cur.cx) < 0.3 && Math.abs(target.cy - cur.cy) < 0.3 && Math.abs(target.z - cur.z) < 0.0005;
        if (settled) cur = target;
        applyCam(cur);
        if (!settled) {
          again = true;
          stillFrames = 0;
          if (!moving) {
            moving = true;
            world.classList.add("is-moving");
          }
        } else if (moving && ++stillFrames > 10) {
          moving = false;
          world.classList.remove("is-moving");
        } else if (moving) again = true;
      }
      if (packets.length && !isPaused() && !document.hidden) {
        const t = now / 1000;
        for (const p of packets) {
          if (p.cl >= 0 && !visible.has(p.cl)) continue;
          const d = (p.off + t * p.speed) % (p.len + 160);
          if (d > p.len) {
            p.c.style.opacity = "0";
            continue;
          }
          const pt = p.path.getPointAtLength(d);
          p.c.setAttribute("cx", f(pt.x));
          p.c.setAttribute("cy", f(pt.y));
          p.c.style.opacity = "1";
        }
        again = true;
      }
      if (again) raf = requestAnimationFrame(loop);
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function scrollForWorldY(i: number, y: number) {
      const d = dwells[i];
      if (!d) return 0;
      const cy = Math.max(d.cy0, Math.min(d.cy1, y));
      return d.s0 + (cy - d.cy0) * d.z;
    }

    function fly(i: number, smooth = true) {
      const d = dwells[i];
      if (!d) return;
      flyingUntil = performance.now() + 1600;
      window.scrollTo({ top: d.s0 + 1, behavior: smooth ? "smooth" : "instant" });
    }
    flyRef.current = (i) => fly(i);

    function onClick(e: MouseEvent) {
      if (!cam) return;
      const a = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el || !world.contains(el)) return;
      e.preventDefault();
      const cl = el.closest<HTMLElement>(".cluster");
      const i = cl ? Number(cl.dataset.cluster) : 0;
      fly(i);
      history.pushState(null, "", `#${id}`);
      const h = (cl?.querySelector("h1, h2") as HTMLElement | null) || el;
      h.setAttribute("tabindex", "-1");
      h.focus({ preventScroll: true });
    }

    function onFocusIn(e: FocusEvent) {
      if (!cam || performance.now() < flyingUntil) return;
      const el = e.target as HTMLElement;
      const cl = el.closest<HTMLElement>(".cluster");
      if (!cl) return;
      view.scrollTop = 0;
      view.scrollLeft = 0;
      const p = relPos(el, world);
      if (!p) return;
      const H = vh - NAV_H;
      const sy = (p.y - cur.cy) * cur.z + NAV_H + H / 2;
      const sx = (p.x - cur.cx) * cur.z + vw / 2;
      if (sy > NAV_H + 24 && sy < vh - 24 && sx > 24 && sx < vw - 24 && Number(cl.dataset.cluster) === activeIdx) return;
      const top = scrollForWorldY(Number(cl.dataset.cluster), p.y);
      first = true;
      window.scrollTo({ top, behavior: "instant" });
      kick();
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const i = Number((en.target as HTMLElement).dataset.cluster);
          if (en.isIntersecting) visible.add(i);
          else visible.delete(i);
        });
        kick();
      },
      { rootMargin: "120px" },
    );
    clusters().forEach((c) => io.observe(c));

    const ro = new ResizeObserver(() => queueMeasure());
    clusters().forEach((c) => ro.observe(c));
    world.querySelectorAll(".node").forEach((n) => ro.observe(n));

    const onScroll = () => kick();
    const onResize = () => queueMeasure();
    const onVis = () => kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("click", onClick);
    world.addEventListener("focusin", onFocusIn);
    mqCam.addEventListener("change", queueMeasure);
    mqGraph.addEventListener("change", queueMeasure);
    const unsub = subscribe(kick);

    measure();
    document.fonts?.ready.then(() => queueMeasure());
    // honour a hash on load
    if (location.hash && cam) {
      const el = document.getElementById(location.hash.slice(1));
      const cl = el?.closest<HTMLElement>(".cluster");
      if (cl) setTimeout(() => fly(Number(cl.dataset.cluster), false), 60);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("click", onClick);
      world.removeEventListener("focusin", onFocusIn);
      mqCam.removeEventListener("change", queueMeasure);
      mqGraph.removeEventListener("change", queueMeasure);
      unsub();
    };
  }, []);

  const flow = Array.from({ length: count - 1 }, (_, i) => i);

  return (
    <div className="stage" ref={stageRef}>
      <div className="viewport" ref={viewRef}>
        <div className="world" ref={worldRef}>
          <svg className="wires wires--flow" data-wires="" aria-hidden="true" focusable="false">
            {flow.map((i) => (
              <g key={i} className="wire" data-type="flow" data-ambient="">
                <path className="w-under" data-from={`flow-out-${i}`} data-to={`flow-in-${i + 1}`} />
                <path className="w-over" data-wire={`flow-${i}`} />
              </g>
            ))}
          </svg>
          {children}
        </div>
      </div>
      {map && (
        <nav className="minimap" aria-label="Canvas map">
          <div className="minimap__field" style={{ width: MAP_W, height: MAP_H }}>
            {map.rects.map((r, i) => (
              <button
                key={i}
                type="button"
                className="minimap__c"
                data-on={i === active ? "" : undefined}
                aria-label={`Go to ${map.labels[i]}`}
                aria-current={i === active ? "true" : undefined}
                style={{ left: r.x * map.scale, top: r.y * map.scale, width: r.w * map.scale, height: r.h * map.scale }}
                onClick={() => flyRef.current(i)}
              />
            ))}
            <div className="minimap__vp" ref={mapVpRef} />
          </div>
          <span className="minimap__zoom" ref={zoomRef} aria-label="Zoom level">100%</span>
          <button type="button" className="minimap__pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </nav>
      )}
    </div>
  );
}
