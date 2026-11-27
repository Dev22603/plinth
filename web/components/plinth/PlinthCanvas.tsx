"use client";

// Live 1-bit plinth. Pass 1 rasterises the shared scene into a small render target
// (luminance, primitive id + face, depth). Pass 2 turns that into ink/paper with an
// 8x8 Bayer matrix and draws outlines, at the same pixel grid as the still fallback.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  AMBIENT, CAMERA, DIFFUSE, FLOOR_SHADOW, INK, PAPER, STAGE_ASPECT,
  cameraEye, compose, groupBounds, labelPositions, lightDir, worldPrims,
  type Group,
} from "../../lib/plinth-scene";

const MAXP = 40;
const PX = 2; // css px per dither pixel

type Props = {
  paused: boolean;
  selected: Group["key"] | null;
  tagEls: React.RefObject<Record<string, HTMLElement | null>>;
  marqueeEl: React.RefObject<HTMLDivElement | null>;
  onReady: () => void;
  onFail: () => void;
};

const hex3 = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return new THREE.Vector3(r, g, b);
};

const SHADOW_GLSL = /* glsl */ `
#define MAXP ${MAXP}
uniform mat4 uInv[MAXP];
uniform vec3 uSize[MAXP];
uniform float uKindArr[MAXP];
uniform int uCount;
bool hitBox(vec3 o, vec3 d, vec3 h) {
  vec3 inv = 1.0 / d;
  vec3 t1 = (-h - o) * inv, t2 = (h - o) * inv;
  vec3 tn = min(t1, t2), tf = max(t1, t2);
  float a = max(max(tn.x, tn.y), tn.z), b = min(min(tf.x, tf.y), tf.z);
  return b >= a && a > 1e-4;
}
bool hitCyl(vec3 o, vec3 d, float r, float hh) {
  float a = d.x * d.x + d.z * d.z;
  if (a > 1e-9) {
    float b = 2.0 * (o.x * d.x + o.z * d.z);
    float c = o.x * o.x + o.z * o.z - r * r;
    float disc = b * b - 4.0 * a * c;
    if (disc >= 0.0) {
      float sq = sqrt(disc);
      float t = (-b - sq) / (2.0 * a);
      if (t > 1e-4 && abs(o.y + d.y * t) <= hh) return true;
      t = (-b + sq) / (2.0 * a);
      if (t > 1e-4 && abs(o.y + d.y * t) <= hh) return true;
    }
  }
  if (abs(d.y) > 1e-9) {
    for (int s = 0; s < 2; s++) {
      float sy = s == 0 ? -hh : hh;
      float t = (sy - o.y) / d.y;
      if (t > 1e-4) { vec2 q = o.xz + d.xz * t; if (dot(q, q) <= r * r) return true; }
    }
  }
  return false;
}
bool occluded(vec3 P, vec3 L) {
  for (int i = 0; i < MAXP; i++) {
    if (i >= uCount) break;
    vec3 o = (uInv[i] * vec4(P, 1.0)).xyz;
    vec3 d = mat3(uInv[i]) * L;
    d = d + vec3(1e-7);
    if (uKindArr[i] < 0.5) { if (hitBox(o, d, uSize[i])) return true; }
    else { if (hitCyl(o, d, uSize[i].x, uSize[i].y)) return true; }
  }
  return false;
}
`;

const SCENE_VERT = /* glsl */ `
out vec3 vW; out vec3 vN; out vec3 vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = mat3(modelMatrix) * normal; vL = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const SCENE_FRAG = /* glsl */ `
precision highp float;
layout(location = 0) out highp vec4 outColor;
in vec3 vW; in vec3 vN; in vec3 vL;
uniform float uAlbedo; uniform float uId; uniform float uMeshKind; uniform float uEmit;
uniform vec3 uLight; uniform vec3 uCam;
${SHADOW_GLSL}
void main() {
  vec3 N = normalize(vN);
  float lum; float face = 0.0; float depth;
  if (uMeshKind > 1.5) {
    lum = occluded(vec3(vW.x, 0.0005, vW.z), uLight) ? ${FLOOR_SHADOW.toFixed(3)} : 1.0;
    depth = 1.0;
  } else {
    if (uMeshKind < 0.5) {
      vec3 an = abs(vL);
      if (an.x > an.y && an.x > an.z) face = vL.x > 0.0 ? 0.0 : 1.0;
      else if (an.y > an.z) face = vL.y > 0.0 ? 2.0 : 3.0;
      else face = vL.z > 0.0 ? 4.0 : 5.0;
    } else {
      face = abs(vL.y) > 0.5 ? (vL.y > 0.0 ? 1.0 : 2.0) : 0.0;
    }
    if (uEmit > 0.5) lum = uAlbedo;
    else {
      float ndl = max(dot(N, uLight), 0.0);
      float sh = 1.0;
      if (ndl > 0.0 && occluded(vW + N * 0.003, uLight)) sh = 0.0;
      lum = uAlbedo * (${AMBIENT.toFixed(3)} + ${DIFFUSE.toFixed(3)} * ndl * sh);
    }
    depth = clamp(length(vW - uCam) / 40.0, 0.0, 0.999);
  }
  float d255 = depth * 255.0;
  outColor = vec4(lum, (uId * 6.0 + face + 0.5) / 255.0, floor(d255) / 255.0, fract(d255));
}`;

const POST_VERT = /* glsl */ `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const POST_FRAG = /* glsl */ `
precision highp float;
layout(location = 0) out highp vec4 outColor;
uniform sampler2D tScene; uniform vec2 uRes; uniform float uReveal;
uniform float uSelLo; uniform float uSelHi; uniform vec3 uInk; uniform vec3 uPaper;
float bayer(int x, int y) {
  int i = x & 7, j = y & 7, xr = i ^ j;
  int v = ((xr & 1) << 5) | ((j & 1) << 4) | ((xr & 2) << 2) | ((j & 2) << 1) | ((xr & 4) >> 1) | ((j & 4) >> 2);
  return (float(v) + 0.5) / 64.0;
}
struct S { float lum; float id; float face; float depth; };
S get(ivec2 p) {
  vec4 c = texelFetch(tScene, p, 0);
  float v = floor(c.g * 255.0 + 0.5);
  float id = floor(v / 6.0);
  return S(c.r, id, v - id * 6.0, c.b + c.a / 255.0);
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int W = int(uRes.x), H = int(uRes.y);
  int yTop = H - 1 - p.y;
  if (bayer(p.x + 3, yTop + 5) > uReveal) discard;
  S c = get(p);
  bool edge = false;
  // neighbours in image space: right, left, down, up  (image down = gl y - 1)
  ivec2 nb[4] = ivec2[4](ivec2(1, 0), ivec2(-1, 0), ivec2(0, -1), ivec2(0, 1));
  for (int k = 0; k < 4; k++) {
    ivec2 q = p + nb[k];
    if (q.x < 0 || q.y < 0 || q.x >= W || q.y >= H) continue;
    S n = get(q);
    if (abs(n.id - c.id) > 0.5 && c.depth < n.depth) edge = true;
    if (k != 1 && k != 3 && abs(n.id - c.id) < 0.5 && c.id > 0.5 && abs(n.face - c.face) > 0.5) edge = true;
  }
  bool ink = c.lum < bayer(p.x, yTop);
  if (edge) ink = c.lum > 0.3;
  if (c.id >= uSelLo && c.id <= uSelHi) ink = !ink;
  outColor = vec4(ink ? uInk : uPaper, 1.0);
}`;

export default function PlinthCanvas({ paused, selected, tagEls, marqueeEl, onReady, onFail }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ paused, selected, visible: true, kick: () => {} });
  state.current.paused = paused;
  state.current.selected = selected;

  useEffect(() => {
    state.current.kick();
  }, [paused, selected]);

  useEffect(() => {
    const canvas = ref.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
    } catch {
      onFail();
      return;
    }
    renderer.setPixelRatio(1);
    renderer.autoClear = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA.fov, STAGE_ASPECT, 0.1, 80);
    let rt = new THREE.WebGLRenderTarget(2, 2, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });

    const shared = {
      uInv: { value: Array.from({ length: MAXP }, () => new THREE.Matrix4()) },
      uSize: { value: Array.from({ length: MAXP }, () => new THREE.Vector3()) },
      uKindArr: { value: new Array(MAXP).fill(0) },
      uCount: { value: 0 },
      uLight: { value: new THREE.Vector3(...lightDir()) },
      uCam: { value: new THREE.Vector3() },
    };
    const makeMat = (albedo: number, id: number, kind: number, emit: boolean) =>
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: SCENE_VERT,
        fragmentShader: SCENE_FRAG,
        uniforms: { ...shared, uAlbedo: { value: albedo }, uId: { value: id }, uMeshKind: { value: kind }, uEmit: { value: emit ? 1 : 0 } },
      });

    const prims0 = worldPrims();
    shared.uCount.value = prims0.length;
    const meshes = prims0.map((p, i) => {
      const geo = p.kind === "box" ? new THREE.BoxGeometry(p.size[0], p.size[1], p.size[2]) : new THREE.CylinderGeometry(p.size[0], p.size[0], p.size[1], 48, 1);
      const m = new THREE.Mesh(geo, makeMat(p.albedo, p.id, p.kind === "box" ? 0 : 1, !!p.emit));
      m.matrixAutoUpdate = false;
      shared.uKindArr.value[i] = p.kind === "box" ? 0 : 1;
      shared.uSize.value[i].set(p.kind === "box" ? p.size[0] / 2 : p.size[0], p.size[1] / 2, p.kind === "box" ? p.size[2] / 2 : 0);
      scene.add(m);
      return m;
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), makeMat(1, 0, 2, false));
    floor.matrixAutoUpdate = false;
    floor.matrix.fromArray(compose([0, 0, 0], [-Math.PI / 2, 0, 0]));
    scene.add(floor);

    // id ranges per group for the selection invert
    const ranges: Record<string, [number, number]> = {};
    for (const p of prims0) {
      const r = (ranges[p.group] ??= [p.id, p.id]);
      r[0] = Math.min(r[0], p.id); r[1] = Math.max(r[1], p.id);
    }

    const post = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: POST_VERT,
      fragmentShader: POST_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: rt.texture },
        uRes: { value: new THREE.Vector2(2, 2) },
        uReveal: { value: 0 },
        uSelLo: { value: -1 },
        uSelHi: { value: -2 },
        uInk: { value: hex3(INK) },
        uPaper: { value: hex3(PAPER) },
      },
    });
    const postScene = new THREE.Scene();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post);
    quad.frustumCulled = false;
    postScene.add(quad);
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // sizing: one dither pixel = PX css px
    const resize = () => {
      const w = canvas.clientWidth || 360;
      const W = Math.max(60, Math.round(w / PX));
      const H = Math.max(54, Math.round(W / STAGE_ASPECT));
      renderer.setSize(W, H, false);
      rt.dispose();
      rt = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
      post.uniforms.tScene.value = rt.texture;
      post.uniforms.uRes.value.set(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);

    // pointer (smoothed)
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ptr.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let t = 0;
    let reveal = 0;
    let last = performance.now();
    let readySent = false;

    const draw = () => {
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;
      const yaw = Math.sin(t * 0.11) * 0.06 - ptr.x * 0.1;
      const pitch = ptr.y * 0.05;
      const eye = cameraEye(yaw, pitch);
      camera.position.set(...eye);
      camera.lookAt(...CAMERA.target);
      shared.uCam.value.set(...eye);
      shared.uLight.value.set(...lightDir(Math.sin(t * 0.23) * 0.32 + ptr.x * 0.45, -ptr.y * 0.12));

      const prims = worldPrims({ t });
      prims.forEach((p, i) => {
        meshes[i].matrix.fromArray(p.world);
        meshes[i].matrixWorldNeedsUpdate = true;
        shared.uInv.value[i].fromArray(p.inv);
      });

      const sel = state.current.selected;
      const range = sel ? ranges[sel] : null;
      post.uniforms.uSelLo.value = range ? range[0] : -1;
      post.uniforms.uSelHi.value = range ? range[1] : -2;
      post.uniforms.uReveal.value = reveal;

      renderer.setRenderTarget(rt);
      renderer.setClearColor(new THREE.Color(1, 0, 1), 1); // alpha 1: three premultiplies the clear colour
      renderer.clear();
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(postScene, postCam);

      // DOM overlays follow the camera
      const tags = tagEls.current;
      if (tags) for (const l of labelPositions(eye)) {
        const el = tags[l.key];
        if (el) { el.style.left = `${(l.x * 100).toFixed(2)}%`; el.style.top = `${(l.y * 100).toFixed(2)}%`; }
      }
      const mq = marqueeEl.current;
      if (mq && sel) {
        const b = groupBounds(eye, STAGE_ASPECT, prims)[sel];
        if (b) {
          mq.style.left = `${(b.x0 * 100 - 1.5).toFixed(2)}%`;
          mq.style.top = `${(b.y0 * 100 - 1.5).toFixed(2)}%`;
          mq.style.width = `${((b.x1 - b.x0) * 100 + 3).toFixed(2)}%`;
          mq.style.height = `${((b.y1 - b.y0) * 100 + 3).toFixed(2)}%`;
        }
      }
    };

    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = state.current;
      if (!s.paused) t += dt;
      if (reveal < 1) reveal = Math.min(1, reveal + dt / 0.7);
      draw();
      if (reveal >= 1 && !readySent) { readySent = true; onReady(); }
      // stop the loop when nothing moves: paused, revealed and pointer settled
      const settled = Math.abs(ptr.tx - ptr.x) < 0.001 && Math.abs(ptr.ty - ptr.y) < 0.001;
      if ((s.paused && reveal >= 1 && settled) || !s.visible || document.hidden) renderer.setAnimationLoop(null);
    };
    const start = () => { last = performance.now(); renderer.setAnimationLoop(loop); };
    state.current.kick = () => { if (state.current.visible && !document.hidden) start(); else draw(); };

    const io = new IntersectionObserver(([e]) => {
      state.current.visible = e.isIntersecting;
      if (e.isIntersecting) start();
    });
    io.observe(canvas);
    const onVis = () => { if (!document.hidden && state.current.visible) start(); };
    document.addEventListener("visibilitychange", onVis);
    const onLost = (e: Event) => { e.preventDefault(); renderer.setAnimationLoop(null); onFail(); };
    canvas.addEventListener("webglcontextlost", onLost);
    const kickPtr = () => state.current.kick();
    window.addEventListener("pointermove", kickPtr, { passive: true });

    try {
      draw();
    } catch {
      onFail();
      return;
    }
    start();

    return () => {
      renderer.setAnimationLoop(null);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", kickPtr);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      meshes.forEach((m) => { m.geometry.dispose(); (m.material as THREE.Material).dispose(); });
      floor.geometry.dispose(); (floor.material as THREE.Material).dispose();
      quad.geometry.dispose(); post.dispose(); rt.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} className="stage-canvas" aria-hidden="true" />;
}
