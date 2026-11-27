// One scene, two renderers.
// The live hero (components/plinth/PlinthCanvas.tsx) rasterises these primitives with three.js;
// scripts/render-stills.ts ray-casts the same primitives in Node to produce the pre-dithered
// 1-bit PNG fallbacks in /public/still. Both share the camera, light, lighting model, edge rule
// and Bayer matrix below, so the first live frame and the fallback image match.

export type V3 = [number, number, number];
export type M4 = number[]; // column-major, same layout as THREE.Matrix4.elements

export type Prim = {
  kind: "box" | "cyl";
  /** box: width, height, depth. cyl: radius, height, (unused) */
  size: V3;
  pos: V3;
  rot?: V3;
  albedo: number;
  /** self-lit (screens): luminance = albedo, ignores the light */
  emit?: boolean;
};

export type Group = {
  key: "web" | "mobile" | "data" | "ai" | "plinth";
  label?: string;
  href?: string;
  pos: V3;
  rot?: V3;
  prims: Prim[];
  /** label anchor, in group space */
  anchor?: V3;
  /** which side of the anchor the tag sits on */
  side?: "up" | "left" | "down" | "right";
};

export type WorldPrim = Prim & { id: number; group: Group["key"]; world: M4; inv: M4 };

// ─── tiny matrix kit ──────────────────────────────────────────────────────────
export function compose(pos: V3, rot: V3 = [0, 0, 0]): M4 {
  // identical to THREE.Matrix4.makeRotationFromEuler (order XYZ) + setPosition
  const [x, y, z] = rot;
  const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
  const ae = a * e, af = a * f, be = b * e, bf = b * f;
  return [
    c * e, af + be * d, bf - ae * d, 0,
    -c * f, ae - bf * d, be + af * d, 0,
    d, -b * c, a * c, 0,
    pos[0], pos[1], pos[2], 1,
  ];
}

export function mul(A: M4, B: M4): M4 {
  const o = new Array(16).fill(0);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += A[k * 4 + r] * B[c * 4 + k];
      o[c * 4 + r] = s;
    }
  return o;
}

export function invertRigid(M: M4): M4 {
  // rotation + translation only (no scale in this scene)
  const r = [M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]];
  const t = [M[12], M[13], M[14]];
  const o: M4 = [
    r[0], r[3], r[6], 0,
    r[1], r[4], r[7], 0,
    r[2], r[5], r[8], 0,
    0, 0, 0, 1,
  ];
  o[12] = -(o[0] * t[0] + o[4] * t[1] + o[8] * t[2]);
  o[13] = -(o[1] * t[0] + o[5] * t[1] + o[9] * t[2]);
  o[14] = -(o[2] * t[0] + o[6] * t[1] + o[10] * t[2]);
  return o;
}

export const xfPoint = (M: M4, p: V3): V3 => [
  M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12],
  M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13],
  M[2] * p[0] + M[6] * p[1] + M[10] * p[2] + M[14],
];
export const xfDir = (M: M4, p: V3): V3 => [
  M[0] * p[0] + M[4] * p[1] + M[8] * p[2],
  M[1] * p[0] + M[5] * p[1] + M[9] * p[2],
  M[2] * p[0] + M[6] * p[1] + M[10] * p[2],
];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

// ─── lighting model (shared with the GLSL in PlinthCanvas) ───────────────────
export const AMBIENT = 0.3;
export const DIFFUSE = 0.85;
export const FLOOR_SHADOW = 0.58;
export const INK = "#101010";
export const PAPER = "#F3F3EF";

/** light direction (towards the light) for an azimuth offset in radians */
export function lightDir(azimuth = 0, elevation = 0): V3 {
  const az = -0.62 + azimuth; // base: from the upper left, slightly in front
  const el = 0.98 + elevation;
  return norm([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]);
}

/** Bayer 8x8 threshold in (0,1), x/y in pixels from the top-left */
export function bayer8(x: number, y: number) {
  const i = x & 7, j = y & 7;
  const xr = i ^ j;
  const v = ((xr & 1) << 5) | ((j & 1) << 4) | ((xr & 2) << 2) | ((j & 2) << 1) | ((xr & 4) >> 1) | ((j & 4) >> 2);
  return (v + 0.5) / 64;
}

// ─── camera ────────────────────────────────────────────────────────────────────
export const STAGE_ASPECT = 10 / 9; // width / height of the hero stage
export const CAMERA = { fov: 27, target: [0.06, 1.36, 0] as V3, radius: 8.9, yaw: 0.45, pitch: 0.24 };

export function cameraEye(yawOffset = 0, pitchOffset = 0): V3 {
  const yaw = CAMERA.yaw + yawOffset, pitch = CAMERA.pitch + pitchOffset, r = CAMERA.radius;
  const t = CAMERA.target;
  return [t[0] + Math.sin(yaw) * Math.cos(pitch) * r, t[1] + Math.sin(pitch) * r, t[2] + Math.cos(yaw) * Math.cos(pitch) * r];
}

export function cameraBasis(eye: V3, target: V3 = CAMERA.target) {
  const f = norm(sub(target, eye));
  const r = norm(cross(f, [0, 1, 0]));
  const u = cross(r, f);
  return { f, r, u };
}

/** world point -> [x, y] in 0..1 of the stage (top-left origin) */
export function project(p: V3, eye: V3, aspect = STAGE_ASPECT, fov = CAMERA.fov, target: V3 = CAMERA.target) {
  const { f, r, u } = cameraBasis(eye, target);
  const d = sub(p, eye);
  const z = dot(d, f);
  const th = Math.tan((fov * Math.PI) / 360);
  const x = dot(d, r) / (z * th * aspect);
  const y = dot(d, u) / (z * th);
  return [(x + 1) / 2, (1 - y) / 2] as [number, number];
}

// ─── the still life ────────────────────────────────────────────────────────────
// A tall plinth: base, die, cap. Top surface at y = TOP.
export const TOP = 1.54;

const plinth: Group = {
  key: "plinth",
  pos: [0, 0, 0],
  prims: [
    { kind: "box", size: [2.96, 0.18, 2.04], pos: [0, 0.09, 0], albedo: 0.9 },
    { kind: "box", size: [2.56, 1.2, 1.64], pos: [0, 0.78, 0], albedo: 0.9 },
    { kind: "box", size: [2.76, 0.16, 1.84], pos: [0, 1.46, 0], albedo: 0.96 },
  ],
};

// Web platform: a browser window on a stand, at the back.
const web: Group = {
  key: "web",
  label: "Web platform",
  href: "#service-full-stack",
  pos: [-0.42, TOP, -0.4],
  rot: [0, 0.1, 0],
  anchor: [-0.3, 1.36, 0],
  side: "up",
  prims: [
    { kind: "box", size: [0.6, 0.04, 0.38], pos: [0, 0.02, 0.02], albedo: 0.5 },
    { kind: "box", size: [0.12, 0.3, 0.07], pos: [0, 0.17, -0.03], albedo: 0.5 },
    // frame and screen
    { kind: "box", size: [1.4, 0.96, 0.07], pos: [0, 0.82, -0.02], albedo: 0.3 },
    { kind: "box", size: [1.3, 0.78, 0.02], pos: [0, 0.79, 0.024], albedo: 0.97, emit: true },
    // address bar
    { kind: "box", size: [1.3, 0.1, 0.03], pos: [0, 1.22, 0.024], albedo: 0.58, emit: true },
    // sidebar
    { kind: "box", size: [0.28, 0.66, 0.03], pos: [-0.47, 0.78, 0.03], albedo: 0.74, emit: true },
    // content
    { kind: "box", size: [0.8, 0.11, 0.03], pos: [0.17, 1.06, 0.035], albedo: 0.18, emit: true },
    { kind: "box", size: [0.8, 0.07, 0.03], pos: [0.17, 0.9, 0.035], albedo: 0.62, emit: true },
    { kind: "box", size: [0.8, 0.07, 0.03], pos: [0.17, 0.78, 0.035], albedo: 0.62, emit: true },
    { kind: "box", size: [0.8, 0.07, 0.03], pos: [0.17, 0.66, 0.035], albedo: 0.62, emit: true },
    { kind: "box", size: [0.36, 0.12, 0.03], pos: [-0.05, 0.52, 0.035], albedo: 0.12, emit: true },
  ],
};

// Data pipeline: a database (three discs) at the back right, piped into the window.
const data: Group = {
  key: "data",
  label: "Data pipeline",
  href: "#service-data",
  pos: [0.5, TOP, 0.44],
  anchor: [0, 0.0, 0.3],
  side: "down",
  prims: [
    { kind: "cyl", size: [0.3, 0.16, 0], pos: [0, 0.09, 0], albedo: 0.84 },
    { kind: "cyl", size: [0.3, 0.16, 0], pos: [0, 0.29, 0], albedo: 0.84 },
    { kind: "cyl", size: [0.3, 0.16, 0], pos: [0, 0.49, 0], albedo: 0.84 },
    // pipe into the back of the window
    { kind: "cyl", size: [0.05, 0.5, 0], pos: [-0.3, 0.29, -0.42], rot: [Math.PI / 2, 0, 0.5], albedo: 0.35 },
  ],
};

// Mobile app: a phone on a dock, front right, turned towards the viewer.
const mobile: Group = {
  key: "mobile",
  label: "Flutter app",
  href: "#service-flutter",
  pos: [0.86, TOP, -0.3],
  rot: [0, -0.3, 0],
  anchor: [0, 1.0, 0],
  side: "up",
  prims: [
    { kind: "box", size: [0.5, 0.07, 0.32], pos: [0, 0.035, 0], albedo: 0.42 },
    { kind: "box", size: [0.44, 0.9, 0.07], pos: [0, 0.5, -0.04], albedo: 0.16 },
    { kind: "box", size: [0.37, 0.76, 0.02], pos: [0, 0.51, 0.0], albedo: 0.97, emit: true },
    { kind: "box", size: [0.29, 0.07, 0.02], pos: [0, 0.78, 0.008], albedo: 0.2, emit: true },
    { kind: "box", size: [0.29, 0.13, 0.02], pos: [0, 0.63, 0.008], albedo: 0.66, emit: true },
    { kind: "box", size: [0.29, 0.13, 0.02], pos: [0, 0.47, 0.008], albedo: 0.66, emit: true },
    { kind: "box", size: [0.2, 0.07, 0.02], pos: [0, 0.28, 0.008], albedo: 0.1, emit: true },
  ],
};

// AI assistant: a stack of documents with an answer bubble above it.
const ai: Group = {
  key: "ai",
  label: "AI assistant",
  href: "#service-ai",
  pos: [-0.86, TOP, 0.42],
  rot: [0, 0.25, 0],
  anchor: [-0.47, 0.76, 0],
  side: "left",
  prims: [
    { kind: "box", size: [0.54, 0.04, 0.7], pos: [0, 0.02, 0], albedo: 0.97 },
    { kind: "box", size: [0.54, 0.04, 0.7], pos: [0.02, 0.06, 0.01], rot: [0, 0.08, 0], albedo: 0.97 },
    { kind: "box", size: [0.54, 0.04, 0.7], pos: [-0.01, 0.1, -0.01], rot: [0, -0.06, 0], albedo: 0.97 },
    { kind: "box", size: [0.54, 0.04, 0.7], pos: [0.01, 0.14, 0], rot: [0, 0.03, 0], albedo: 0.97 },
    // text lines on the top sheet
    { kind: "box", size: [0.36, 0.014, 0.05], pos: [0.0, 0.164, -0.2], rot: [0, 0.03, 0], albedo: 0.15 },
    { kind: "box", size: [0.36, 0.014, 0.05], pos: [0.0, 0.164, -0.08], rot: [0, 0.03, 0], albedo: 0.15 },
    { kind: "box", size: [0.24, 0.014, 0.05], pos: [-0.06, 0.164, 0.04], rot: [0, 0.03, 0], albedo: 0.15 },
    // the answer bubble (indices 7+ float in the live scene)
    { kind: "box", size: [0.66, 0.36, 0.1], pos: [-0.12, 0.76, 0.0], albedo: 0.98 },
    { kind: "box", size: [0.13, 0.13, 0.08], pos: [0.02, 0.56, 0.0], rot: [0, 0, Math.PI / 4], albedo: 0.98 },
    { kind: "box", size: [0.48, 0.05, 0.02], pos: [-0.12, 0.83, 0.055], albedo: 0.12, emit: true },
    { kind: "box", size: [0.32, 0.05, 0.02], pos: [-0.2, 0.71, 0.055], albedo: 0.12, emit: true },
  ],
};

export const GROUPS: Group[] = [plinth, web, data, mobile, ai];
export const LABELLED = GROUPS.filter((g) => g.label) as Required<Group>[];

export type Pose = {
  /** seconds, drives the small idle motions */
  t?: number;
  /** extra translation per group, e.g. the bubble bob */
  only?: Group["key"][];
};

/** All primitives in world space, with ids (1-based; 0 is floor/sky). */
export function worldPrims(pose: Pose = {}): WorldPrim[] {
  const t = pose.t ?? 0;
  const out: WorldPrim[] = [];
  let id = 1;
  for (const g of GROUPS) {
    if (pose.only && !pose.only.includes(g.key)) continue;
    let gpos = g.pos;
    let grot = g.rot ?? [0, 0, 0];
    if (g.key === "mobile") grot = [grot[0], grot[1] + Math.sin(t * 0.5) * 0.12, grot[2]];
    if (g.key === "web") grot = [grot[0], grot[1] + Math.sin(t * 0.33 + 1) * 0.05, grot[2]];
    const G = compose(gpos, grot);
    g.prims.forEach((p, i) => {
      let ppos = p.pos;
      // the answer bubble floats
      if (g.key === "ai" && i >= 7) ppos = [p.pos[0], p.pos[1] + Math.sin(t * 1.1) * 0.035, p.pos[2]];
      const world = mul(G, compose(ppos, p.rot));
      out.push({ ...p, id: id++, group: g.key, world, inv: invertRigid(world) });
    });
    gpos = g.pos;
  }
  return out;
}

/** label anchors projected to the stage, 0..1 */
export function labelPositions(eye: V3, aspect = STAGE_ASPECT) {
  return LABELLED.map((g) => {
    const G = compose(g.pos, g.rot ?? [0, 0, 0]);
    const p = xfPoint(G, g.anchor);
    const [x, y] = project(p, eye, aspect);
    return { key: g.key, label: g.label, href: g.href, side: g.side ?? "up", x, y };
  });
}

/** screen-space bounding boxes (0..1) of each labelled group, for the selection marquee */
export function groupBounds(eye: V3, aspect = STAGE_ASPECT, prims: WorldPrim[] = worldPrims()) {
  const res: Record<string, { x0: number; y0: number; x1: number; y1: number }> = {};
  for (const p of prims) {
    const hx = p.kind === "box" ? p.size[0] / 2 : p.size[0];
    const hy = p.size[1] / 2;
    const hz = p.kind === "box" ? p.size[2] / 2 : p.size[0];
    const b = (res[p.group] ??= { x0: 1, y0: 1, x1: 0, y1: 0 });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const w = xfPoint(p.world, [sx * hx, sy * hy, sz * hz]);
      const [x, y] = project(w, eye, aspect);
      b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x);
      b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y);
    }
  }
  return res;
}
