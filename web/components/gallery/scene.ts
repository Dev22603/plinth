// One description of the gallery, shared by the WebGL scene and the vector still
// that stands in for it. Units are metres; the floor is y = 0, the back wall is a
// plane at z = WALL_Z, and every shot is a pinhole camera with an optional lens
// shift (like an architectural shift lens), so the still and the render line up.

export type Vec3 = [number, number, number];

export const WALL_Z = -1.6;

export type PlinthSpec = {
  id: "dsa-tracker" | "ecommerce" | "reserved";
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  tone: "white" | "grey";
};

export const PLINTHS: PlinthSpec[] = [
  { id: "dsa-tracker", x: 0, z: 0.3, w: 0.62, d: 0.62, h: 1.0, tone: "white" },
  { id: "ecommerce", x: 1.5, z: -0.15, w: 0.74, d: 0.74, h: 0.84, tone: "grey" },
  { id: "reserved", x: 3.0, z: 0.15, w: 0.56, d: 0.56, h: 1.1, tone: "white" },
];

// Colours (sRGB). The CSS tokens use the same values.
export const TONES = {
  wall: "#f2f2ee",
  floor: "#cfcac1",
  plinthWhite: "#eeece7",
  plinthGrey: "#cdc8bf",
  bronze: "#8c6a45",
  frame: "#1b1b1b",
  core: "#f3f1ec",
  label: "#e4e2dc",
  red: "#d0231b",
};

// Sculpture 1 — three strands (the three sources) braid into one stem.
export const BRAID = { height: 0.62, stem: 0.12, radius: 0.2, tube: 0.032, turns: 0.8 };
export function braidPoint(strand: number, t: number): Vec3 {
  const a = (strand / 3) * Math.PI * 2 + t * BRAID.turns * Math.PI * 2;
  const r = BRAID.radius * Math.pow(1 - t, 0.9) + 0.004;
  return [r * Math.cos(a), t * BRAID.height, r * Math.sin(a)];
}

// Sculpture 2 — an open frame around a solid core (access around the data).
export const FRAME = { size: 0.5, bar: 0.034, core: 0.2, rest: 0.52 };

// Wall labels hung beside each plinth.
export const WALL_LABEL = { w: 0.16, h: 0.11, y: 1.42, dx: 0.62 };

export type Shot = {
  pos: Vec3;
  target: Vec3;
  fov: number;
  // lens shift: content moves right by a*W + b*H px and down by c*H px
  shift: [number, number, number];
};

const FOV = 24;
const tanHalf = (fov: number) => Math.tan(((fov / 2) * Math.PI) / 180);

// Desktop entrance: eye 1.55 m, 9 m back, row of plinths pinned so the far plinth's
// right edge sits at 96% of the width whatever the aspect ratio.
const ENTRY_D: Shot = (() => {
  const pos: Vec3 = [0.6, 1.55, 9];
  const p3 = PLINTHS[2];
  const ax = p3.x + p3.w / 2;
  const az = p3.z + p3.d / 2;
  const u = (ax - pos[0]) / ((pos[2] - az) * 2 * tanHalf(FOV));
  return { pos, target: [pos[0], pos[1], 0], fov: FOV, shift: [0.46, -u, 0] };
})();

const ENTRY_M: Shot = { pos: [0.75, 0.95, 13], target: [0.75, 0.95, 0], fov: FOV, shift: [0, 0, 0] };

const [P1, P2, P3] = PLINTHS;

export const SHOTS: { desktop: Shot[]; mobile: Shot[] } = {
  desktop: [
    ENTRY_D,
    { pos: [P1.x + 0.22, 1.42, P1.z + 2.6], target: [P1.x + 0.22, 1.3, P1.z], fov: FOV, shift: [0, 0, 0] },
    { pos: [P2.x - 0.34, 1.25, P2.z + 2.5], target: [P2.x - 0.34, 1.08, P2.z], fov: FOV, shift: [0, 0, 0] },
    { pos: [P3.x - 0.25, 1.45, P3.z + 2.9], target: [P3.x - 0.25, 1.2, P3.z], fov: FOV, shift: [0, 0, 0] },
  ],
  mobile: [
    ENTRY_M,
    { pos: [P1.x, 1.45, P1.z + 4.4], target: [P1.x, 1.3, P1.z], fov: FOV, shift: [0, 0, -0.18] },
    { pos: [P2.x, 1.35, P2.z + 4.2], target: [P2.x, 1.15, P2.z], fov: FOV, shift: [0, 0, -0.18] },
    { pos: [P3.x, 1.4, P3.z + 4.4], target: [P3.x, 1.2, P3.z], fov: FOV, shift: [0, 0, -0.26] },
  ],
};

// Below this width/height ratio the portrait shots are used (JS and CSS agree).
export const PORTRAIT_BELOW = 1;

// ─── Projection for the vector still ───────────────────────────────────────
// Entrance shots look straight ahead (no pitch, no yaw), so a world point maps to
// (u, v) in units of the stage height: u = 0 is the camera axis, v = 0 the top edge.
export function project(shot: Shot, p: Vec3): [number, number] {
  const k = 2 * tanHalf(shot.fov) * (shot.pos[2] - p[2]);
  return [(p[0] - shot.pos[0]) / k, 0.5 - (p[1] - shot.pos[1]) / k];
}

export const ENTRY = { desktop: ENTRY_D, mobile: ENTRY_M };

// Smooth hold-and-move between stops: rest near each stop, glide between.
export function shotAt(shots: Shot[], progress: number): Shot {
  const n = shots.length - 1;
  const x = Math.min(Math.max(progress, 0), 1) * n;
  const i = Math.min(Math.floor(x), n - 1);
  const raw = x - i;
  const s = Math.min(Math.max((raw - 0.14) / 0.72, 0), 1);
  const t = s * s * s * (s * (s * 6 - 15) + 10);
  const a = shots[i];
  const b = shots[i + 1];
  const mix = (p: number, q: number) => p + (q - p) * t;
  return {
    pos: [mix(a.pos[0], b.pos[0]), mix(a.pos[1], b.pos[1]), mix(a.pos[2], b.pos[2])],
    target: [mix(a.target[0], b.target[0]), mix(a.target[1], b.target[1]), mix(a.target[2], b.target[2])],
    fov: mix(a.fov, b.fov),
    shift: [mix(a.shift[0], b.shift[0]), mix(a.shift[1], b.shift[1]), mix(a.shift[2], b.shift[2])],
  };
}

// Shared, mutable walk state: written by the scroll handler, read every frame.
export const walk = { progress: 0, listeners: new Set<() => void>() };
export function setWalkProgress(p: number) {
  if (Math.abs(p - walk.progress) < 1e-5) return;
  walk.progress = p;
  walk.listeners.forEach((fn) => fn());
}
