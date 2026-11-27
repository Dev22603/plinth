// Renders the pre-dithered 1-bit fallbacks for the hero and the service figures.
// Run from web/:  node scripts/render-stills.ts   (Node 22.18+, type stripping)
// Same scene, camera, light, edge rule and Bayer matrix as the live three.js renderer.
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import {
  AMBIENT, DIFFUSE, FLOOR_SHADOW, CAMERA, GROUPS, INK, PAPER, STAGE_ASPECT,
  bayer8, cameraBasis, cameraEye, compose, dot, invertRigid, lightDir, mul, norm, xfDir, xfPoint,
  type Group, type V3, type WorldPrim,
} from "../lib/plinth-scene.ts";

type Hit = { t: number; n: V3 } | null;

function hitBox(o: V3, d: V3, h: V3): Hit {
  let tmin = -Infinity, tmax = Infinity, axis = -1, sign = 1;
  for (let a = 0; a < 3; a++) {
    if (Math.abs(d[a]) < 1e-9) {
      if (o[a] < -h[a] || o[a] > h[a]) return null;
      continue;
    }
    let t1 = (-h[a] - o[a]) / d[a], t2 = (h[a] - o[a]) / d[a];
    let s = -1;
    if (t1 > t2) { [t1, t2] = [t2, t1]; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = a; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (tmax < 1e-4 || axis < 0) return null;
  if (tmin < 1e-4) return null; // origin inside: ignore (no self-hits for shading rays)
  const n: V3 = [0, 0, 0];
  n[axis] = sign;
  return { t: tmin, n };
}

function hitCyl(o: V3, d: V3, r: number, hh: number): Hit {
  let best: Hit = null;
  const a = d[0] * d[0] + d[2] * d[2];
  if (a > 1e-12) {
    const b = 2 * (o[0] * d[0] + o[2] * d[2]);
    const c = o[0] * o[0] + o[2] * o[2] - r * r;
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      for (const t of [(-b - sq) / (2 * a), (-b + sq) / (2 * a)]) {
        if (t > 1e-4) {
          const y = o[1] + d[1] * t;
          if (Math.abs(y) <= hh) {
            if (!best || t < best.t) best = { t, n: [(o[0] + d[0] * t) / r, 0, (o[2] + d[2] * t) / r] };
            break;
          }
        }
      }
    }
  }
  if (Math.abs(d[1]) > 1e-12) {
    for (const s of [-1, 1]) {
      const t = (s * hh - o[1]) / d[1];
      if (t > 1e-4) {
        const x = o[0] + d[0] * t, z = o[2] + d[2] * t;
        if (x * x + z * z <= r * r && (!best || t < best.t)) best = { t, n: [0, s, 0] };
      }
    }
  }
  return best;
}

function intersect(p: WorldPrim, o: V3, d: V3): Hit {
  const lo = xfPoint(p.inv, o), ld = xfDir(p.inv, d);
  return p.kind === "box"
    ? hitBox(lo, ld, [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2])
    : hitCyl(lo, ld, p.size[0], p.size[1] / 2);
}

function faceOf(p: WorldPrim, n: V3) {
  if (p.kind === "cyl") return Math.abs(n[1]) > 0.5 ? (n[1] > 0 ? 1 : 2) : 0;
  const ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]);
  if (ax > ay && ax > az) return n[0] > 0 ? 0 : 1;
  if (ay > az) return n[1] > 0 ? 2 : 3;
  return n[2] > 0 ? 4 : 5;
}

function buildPrims(groups: Group[]): WorldPrim[] {
  const out: WorldPrim[] = [];
  let id = 1;
  for (const g of groups) {
    const G = compose(g.pos, g.rot);
    for (const p of g.prims) {
      const world = mul(G, compose(p.pos, p.rot));
      out.push({ ...p, id: id++, group: g.key, world, inv: invertRigid(world) });
    }
  }
  return out;
}

type Cam = { target: V3; eye: V3; fov: number };

function render(groups: Group[], cam: Cam, W: number, H: number, light = lightDir()) {
  const prims = buildPrims(groups);
  const { f, r, u } = cameraBasis(cam.eye, cam.target);
  const th = Math.tan((cam.fov * Math.PI) / 360), aspect = W / H;
  const lum = new Float32Array(W * H), ids = new Int32Array(W * H), face = new Int32Array(W * H), depth = new Float32Array(W * H);
  const occluded = (o: V3, d: V3) => prims.some((p) => intersect(p, o, d) !== null);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const nx = ((x + 0.5) / W) * 2 - 1, ny = 1 - ((y + 0.5) / H) * 2;
      const d = norm([
        f[0] + nx * th * aspect * r[0] + ny * th * u[0],
        f[1] + nx * th * aspect * r[1] + ny * th * u[1],
        f[2] + nx * th * aspect * r[2] + ny * th * u[2],
      ]);
      let best: { t: number; n: V3; p: WorldPrim } | null = null;
      for (const p of prims) {
        const h = intersect(p, cam.eye, d);
        if (h && (!best || h.t < best.t)) best = { t: h.t, n: h.n, p };
      }
      const i = y * W + x;
      if (!best) {
        ids[i] = 0; face[i] = 0; depth[i] = 1e9; lum[i] = 1;
        if (d[1] < 0) {
          const t = -cam.eye[1] / d[1];
          const P: V3 = [cam.eye[0] + d[0] * t, 0.0005, cam.eye[2] + d[2] * t];
          lum[i] = occluded(P, light) ? FLOOR_SHADOW : 1;
        }
        continue;
      }
      const P: V3 = [cam.eye[0] + d[0] * best.t, cam.eye[1] + d[1] * best.t, cam.eye[2] + d[2] * best.t];
      const N = norm(xfDir(best.p.world, best.n));
      const ndl = Math.max(dot(N, light), 0);
      const sh = ndl > 0 && occluded([P[0] + N[0] * 0.003, P[1] + N[1] * 0.003, P[2] + N[2] * 0.003], light) ? 0 : 1;
      lum[i] = best.p.emit ? best.p.albedo : best.p.albedo * (AMBIENT + DIFFUSE * ndl * sh);
      ids[i] = best.p.id; face[i] = faceOf(best.p, best.n); depth[i] = best.t;
    }
  // edges + dither -> 1 = ink
  const bits = new Uint8Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let edge = false;
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dx, dy] of nb) {
        const qx = x + dx, qy = y + dy;
        if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
        const q = qy * W + qx;
        if (ids[q] !== ids[i] && depth[i] < depth[q]) edge = true;
        if ((dx === 1 || dy === 1) && ids[q] === ids[i] && ids[i] !== 0 && face[q] !== face[i]) edge = true;
      }
      let ink = lum[i] < bayer8(x, y);
      if (edge) ink = lum[i] > 0.3;
      bits[i] = ink ? 1 : 0;
    }
  return bits;
}

// ─── 1-bit indexed PNG ───────────────────────────────────────────────────────
const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(buf: Uint8Array) {
  let c = -1;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, data.length);
  out.set(new TextEncoder().encode(type), 4);
  out.set(data, 8);
  dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function png(bits: Uint8Array, W: number, H: number, colors: [string, string], transparentPaper = false) {
  const stride = Math.ceil(W / 8);
  const raw = new Uint8Array((stride + 1) * H);
  for (let y = 0; y < H; y++) {
    raw[y * (stride + 1)] = 0;
    for (let x = 0; x < W; x++) if (bits[y * W + x]) raw[y * (stride + 1) + 1 + (x >> 3)] |= 0x80 >> (x & 7);
  }
  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, W); dv.setUint32(4, H);
  ihdr.set([1, 3, 0, 0, 0], 8);
  const parts = [
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("PLTE", new Uint8Array([...hex(colors[0]), ...hex(colors[1])])),
    ...(transparentPaper ? [chunk("tRNS", new Uint8Array([0, 255]))] : []),
    chunk("IDAT", new Uint8Array(deflateSync(raw, { level: 9 }))),
    chunk("IEND", new Uint8Array(0)),
  ];
  const len = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(len);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

// ─── outputs ─────────────────────────────────────────────────────────────────
const OUT = new URL("../public/still/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const save = (name: string, bits: Uint8Array, W: number, H: number, colors: [string, string] = [PAPER, INK], transparent = false) => {
  const buf = png(bits, W, H, colors, transparent);
  writeFileSync(new URL(name, OUT), buf);
  console.log(`${name} ${W}x${H} ${buf.length} bytes`);
};

const heroCam: Cam = { target: CAMERA.target, eye: cameraEye(), fov: CAMERA.fov };
for (const [name, W] of [["plinth-360.png", 360], ["plinth-300.png", 300], ["plinth-180.png", 180]] as const) {
  const H = Math.round(W / STAGE_ASPECT);
  save(name, render(GROUPS, heroCam, W, H), W, H);
}

// the empty plinth for the closing section, inverted (paper on ink)
{
  const W = 360, H = Math.round(W / STAGE_ASPECT);
  save("plinth-empty-inverse.png", render([GROUPS[0]], heroCam, W, H), W, H, [INK, PAPER]);
}

// each service object alone on a small pedestal, square frame
const pedestal = (w: number, d: number): Group => ({
  key: "plinth", pos: [0, 0, 0], prims: [
    { kind: "box", size: [w + 0.2, 0.12, d + 0.2], pos: [0, 0.06, 0], albedo: 0.9 },
    { kind: "box", size: [w, 0.5, d], pos: [0, 0.37, 0], albedo: 0.9 },
    { kind: "box", size: [w + 0.12, 0.1, d + 0.12], pos: [0, 0.67, 0], albedo: 0.92 },
  ],
});
const solo: Record<string, { pw: number; pd: number; target: V3; radius: number; rot?: number }> = {
  web: { pw: 1.7, pd: 1.0, target: [0, 1.0, 0], radius: 6.9 },
  mobile: { pw: 0.9, pd: 0.8, target: [0, 0.76, 0], radius: 5.1 },
  data: { pw: 1.0, pd: 1.0, target: [0, 0.68, 0], radius: 4.7 },
  ai: { pw: 1.1, pd: 1.1, target: [0, 0.86, 0], radius: 5.6 },
};
for (const g of GROUPS.filter((g) => g.key !== "plinth")) {
  const s = solo[g.key];
  const top = 0.72;
  const obj: Group = {
    ...g, pos: [0, top, 0], rot: [0, (g.rot?.[1] ?? 0) * 0.5, 0],
    // drop the pipe stub on the database when it stands alone
    prims: g.key === "data" ? g.prims.slice(0, 3) : g.prims,
  };
  const yaw = CAMERA.yaw, pitch = 0.3;
  const eye: V3 = [s.target[0] + Math.sin(yaw) * Math.cos(pitch) * s.radius, s.target[1] + Math.sin(pitch) * s.radius, s.target[2] + Math.cos(yaw) * Math.cos(pitch) * s.radius];
  for (const W of [240, 160]) {
    const name = W === 240 ? `obj-${g.key}.png` : `obj-${g.key}-${W}.png`;
    save(name, render([pedestal(s.pw, s.pd), obj], { target: s.target, eye, fov: 26 }, W, W), W, W);
  }
}

// optional: nearest-neighbour x3 previews for eyeballing (PREVIEW_DIR=/some/dir)
if (process.env.PREVIEW_DIR) {
  const { readdirSync, readFileSync } = await import("node:fs");
  const { inflateSync } = await import("node:zlib");
  for (const f of readdirSync(OUT).filter((f) => f.endsWith(".png"))) {
    const buf = readFileSync(new URL(f, OUT));
    const dv = new DataView(buf.buffer, buf.byteOffset);
    const W = dv.getUint32(16), H = dv.getUint32(20);
    let o = 8; const idat: Uint8Array[] = []; let pal: [string, string] = [PAPER, INK];
    while (o < buf.length) {
      const len = dv.getUint32(o), type = buf.subarray(o + 4, o + 8).toString();
      const data = buf.subarray(o + 8, o + 8 + len);
      if (type === "IDAT") idat.push(data);
      if (type === "PLTE") pal = [0, 3].map((i) => "#" + [...data.subarray(i, i + 3)].map((v) => v.toString(16).padStart(2, "0")).join("")) as [string, string];
      o += 12 + len;
    }
    const raw = inflateSync(Buffer.concat(idat)); const stride = Math.ceil(W / 8);
    const S = 3, bits = new Uint8Array(W * S * H * S);
    for (let y = 0; y < H * S; y++) for (let x = 0; x < W * S; x++) {
      const sx = Math.floor(x / S), sy = Math.floor(y / S);
      bits[y * W * S + x] = (raw[sy * (stride + 1) + 1 + (sx >> 3)] >> (7 - (sx & 7))) & 1;
    }
    writeFileSync(`${process.env.PREVIEW_DIR}/x3-${f}`, png(bits, W * S, H * S, pal));
  }
}
