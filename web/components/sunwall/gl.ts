// Sunlit concrete wall: two tiny WebGL1 programs.
// 1) BAKE (once per resize): board-formed concrete — mottle, pores, formwork joints, tie holes,
//    and an optional bush-hammered plinth below `uPlinth`. Writes albedo + surface tilt to a texture.
// 2) LIGHT (only when the sun moves): a raking shaft of sunlight plus long shadows from the
//    headline letters, ray-marched through a text mask drawn from the real DOM words.

const VERT = `
attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const COMMON = `
precision highp float;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return v; }
`;

const BAKE = `${COMMON}
uniform vec2 uRes; uniform float uScale; uniform float uPlinth; uniform float uSeed; uniform vec2 uPanel; uniform float uLift;
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale;
  vec2 tilt = vec2(0.0);
  float a;
  if (uPlinth > 0.0 && p.y > uPlinth) {
    // bush-hammered plinth: coarse, exposed aggregate
    float y = p.y - uPlinth;
    float coarse = noise(p * 0.55) * 0.6 + noise(p * 1.3) * 0.4;
    float agg = step(0.86, noise(p * 0.32 + 7.0));
    a = 0.80 + (fbm(p * 0.006) - 0.5) * 0.05 + (coarse - 0.5) * 0.055 + agg * 0.018;
    tilt = (vec2(noise(p * 0.9 + 3.1), noise(p * 0.9 + 9.7)) - 0.5) * 0.22;
    if (y < 9.0) { a = 0.88 + (coarse - 0.5) * 0.04; tilt = vec2(0.0, -0.93); }   // top face of the slab
    else if (y < 11.0) { a *= 0.86; }                                             // arris shadow line
    a += uLift;
  } else {
    vec2 cell = floor(p / uPanel);
    vec2 q = p - cell * uPanel;
    float panelTone = (hash(cell + uSeed) - 0.5) * 0.04;
    float big = fbm(p * 0.0032 + cell * 0.37 + uSeed);
    float mid = fbm(p * 0.017 + 4.0);
    float fine = noise(p * 0.85) * 0.5 + noise(p * 2.3) * 0.5;
    a = 0.80 + panelTone + (big - 0.5) * 0.085 + (mid - 0.5) * 0.04 + (fine - 0.5) * 0.03;
    // pores (bugholes)
    vec2 g = floor(p / 8.0);
    vec2 r = vec2(hash(g + 0.7), hash(g + 3.1));
    float pr = step(0.958, hash(g + 7.7)) * (0.7 + 1.3 * hash(g + 1.3));
    float d = length(p - (g + 0.2 + r * 0.6) * 8.0);
    a -= (1.0 - smoothstep(pr * 0.5, pr, d)) * step(0.01, pr) * 0.09;
    // formwork joints: a dark seam with a lit lip
    float j = min(min(q.x, uPanel.x - q.x), min(q.y, uPanel.y - q.y));
    a -= (1.0 - smoothstep(0.0, 1.1, j)) * 0.12;
    a += (smoothstep(1.0, 1.6, j) - smoothstep(1.6, 2.6, j)) * 0.03;
    // tie holes: 3 x 2 per panel, shallow cones with a recessed plug
    vec2 step3 = uPanel / vec2(3.0, 2.0);
    vec2 h = (floor(q / step3) + 0.5) * step3;
    vec2 dv = q - h; float rr = length(dv); float R = 5.8;
    if (rr < R) {
      tilt = -dv / max(rr, 0.001) * 0.5 * smoothstep(0.0, R, rr);
      a = mix(a * 0.8, a * 0.93, smoothstep(R * 0.4, R, rr));
    }
    // AO where the wall meets the slab
    if (uPlinth > 0.0) { a -= (1.0 - smoothstep(0.0, 34.0, uPlinth - p.y)) * 0.05; }
  }
  gl_FragColor = vec4(clamp(a, 0.0, 1.0), tilt * 0.5 + 0.5, 1.0);
}
`;

const LIGHT = `${COMMON}
uniform sampler2D uAlb; uniform sampler2D uMask;
uniform vec2 uRes; uniform float uScale; uniform float uMaskScale; uniform vec2 uMaskRes;
uniform float uT; uniform float uIntro; uniform float uDusk;
void main(){
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = frag / uScale;
  vec2 size = uRes / uScale;
  vec4 A = texture2D(uAlb, gl_FragCoord.xy / uRes);
  float alb = A.r;
  vec2 tilt = A.gb * 2.0 - 1.0;
  vec3 n = vec3(tilt, sqrt(max(1.0 - dot(tilt, tilt), 0.0)));

  float t = uT;
  float az = mix(0.66, 0.30, t);          // sun swings lower and flatter as t grows
  float tanE = mix(0.60, 0.25, t);
  vec2 toSun = -vec2(cos(az), sin(az));
  vec3 S = normalize(vec3(toSun, tanE));
  float diff = clamp(dot(n, S) / S.z, 0.0, 2.2);

  // the shaft: a slanted band with soft edges
  float slope = 0.40;
  float cx = mix(0.30, 0.78, t) * size.x - (1.0 - uIntro) * 0.6 * size.x;
  float hw = max(110.0, size.x * 0.165) * mix(1.0, 1.12, t);
  float x = p.x - (cx + (p.y - size.y * 0.42) * slope);
  float soft = 24.0;
  float band = smoothstep(-hw - soft, -hw + soft, x) * (1.0 - smoothstep(hw - soft, hw + soft, x));

  // long shadows: letters stand 9px off the wall and are 15px deep; buttons sit 7px proud
  float sh = 0.0;
  if (band > 0.002) {
    float s0 = 9.0 / tanE; float s1 = 24.0 / tanE;
    vec2 k = uMaskScale / uMaskRes;
    for (int i = 0; i < 28; i++) {
      float f = (float(i) + 0.5) / 28.0;
      vec4 m = texture2D(uMask, (p + toSun * mix(s0, s1, f)) * k);
      sh = max(sh, mix(m.r, m.b, f));
    }
    float b1 = 7.0 / tanE;
    for (int i = 0; i < 8; i++) {
      float f = (float(i) + 0.5) / 8.0;
      sh = max(sh, texture2D(uMask, (p + toSun * b1 * f) * k).g);
    }
  }

  vec3 amb = mix(vec3(0.975, 0.962, 0.94) * 0.88, vec3(0.96, 0.95, 0.94) * 0.70, uDusk);
  vec3 sunC = mix(vec3(1.0, 0.86, 0.64), vec3(1.0, 0.70, 0.38), clamp(t * 0.7 + uDusk * 0.45, 0.0, 1.0));
  float K = mix(0.42, 0.62, uDusk);
  float lit = band * (1.0 - sh * 0.94) * uIntro;
  float glow = (smoothstep(-hw * 2.4, 0.0, x) * (1.0 - smoothstep(0.0, hw * 2.4, x))) * 0.045 * uIntro;
  vec3 col = alb * (amb + sunC * (lit * K * diff + glow));
  vec2 v = frag / uRes - 0.5;
  col *= 1.0 - dot(v, v) * 0.16;
  col += (hash(frag + t) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

export type Wall = {
  resize: (cssW: number, cssH: number, scale: number, plinth: number) => void;
  setMask: (src: HTMLCanvasElement, maskScale: number) => void;
  render: (t: number, intro: number) => void;
  destroy: () => void;
};

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
  return s;
}
function program(gl: WebGLRenderingContext, frag: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  return p;
}
function tex(gl: WebGLRenderingContext) {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

export function createWall(canvas: HTMLCanvasElement, dusk: boolean, seed: number): Wall | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: "low-power" }) as WebGLRenderingContext | null;
  } catch { gl = null; }
  if (!gl) return null;
  let bake: WebGLProgram, light: WebGLProgram;
  try { bake = program(gl, BAKE); light = program(gl, LIGHT); } catch { return null; }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const albTex = tex(gl);
  const maskTex = tex(gl);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  const fbo = gl.createFramebuffer();
  let maskScale = 0.5, maskW = 1, maskH = 1, scale = 1;

  const U = (p: WebGLProgram, n: string) => gl!.getUniformLocation(p, n);
  const lu = {
    alb: U(light, "uAlb"), mask: U(light, "uMask"), res: U(light, "uRes"), scale: U(light, "uScale"),
    maskScale: U(light, "uMaskScale"), maskRes: U(light, "uMaskRes"), t: U(light, "uT"), intro: U(light, "uIntro"), dusk: U(light, "uDusk"),
  };

  return {
    resize(cssW, cssH, s, plinth) {
      const g = gl!;
      scale = s;
      canvas.width = Math.max(1, Math.round(cssW * s));
      canvas.height = Math.max(1, Math.round(cssH * s));
      g.bindTexture(g.TEXTURE_2D, albTex);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, canvas.width, canvas.height, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      g.bindFramebuffer(g.FRAMEBUFFER, fbo);
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, albTex, 0);
      g.viewport(0, 0, canvas.width, canvas.height);
      g.useProgram(bake);
      g.uniform2f(U(bake, "uRes"), canvas.width, canvas.height);
      g.uniform1f(U(bake, "uScale"), s);
      g.uniform1f(U(bake, "uPlinth"), plinth);
      g.uniform1f(U(bake, "uSeed"), seed);
      g.uniform1f(U(bake, "uLift"), dusk ? 0.1 : 0.0);
      const panelW = cssW < 700 ? 360 : 540;
      g.uniform2f(U(bake, "uPanel"), panelW, panelW / 2);
      g.drawArrays(g.TRIANGLES, 0, 3);
      g.bindFramebuffer(g.FRAMEBUFFER, null);
    },
    setMask(src, ms) {
      const g = gl!;
      maskScale = ms; maskW = src.width; maskH = src.height;
      g.bindTexture(g.TEXTURE_2D, maskTex);
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
    },
    render(t, intro) {
      const g = gl!;
      g.viewport(0, 0, canvas.width, canvas.height);
      g.useProgram(light);
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, albTex);
      g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, maskTex);
      g.uniform1i(lu.alb, 0); g.uniform1i(lu.mask, 1);
      g.uniform2f(lu.res, canvas.width, canvas.height);
      g.uniform1f(lu.scale, scale);
      g.uniform1f(lu.maskScale, maskScale);
      g.uniform2f(lu.maskRes, maskW, maskH);
      g.uniform1f(lu.t, t); g.uniform1f(lu.intro, intro); g.uniform1f(lu.dusk, dusk ? 1 : 0);
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
    destroy() {
      const g = gl!;
      g.deleteTexture(albTex); g.deleteTexture(maskTex); g.deleteFramebuffer(fbo); g.deleteBuffer(buf);
      g.deleteProgram(bake); g.deleteProgram(light);
    },
  };
}

// Draws the cast-shadow mask from the live DOM: R = letters (sharp), B = letters (soft, for the
// far end of the penumbra), G = flat blocks such as buttons. Coordinates are relative to `root`.
export function drawMask(root: HTMLElement, ms: number): HTMLCanvasElement {
  const r = root.getBoundingClientRect();
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(r.width * ms));
  c.height = Math.max(1, Math.ceil(r.height * ms));
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  const ext = ctx as unknown as { fontStretch?: string; letterSpacing?: string };
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = "lighter";
  ctx.setTransform(ms, 0, 0, ms, 0, 0);

  const stretch: Record<string, string> = { "112.5%": "semi-expanded", "125%": "expanded", "100%": "normal", "87.5%": "semi-condensed" };
  root.querySelectorAll<HTMLElement>("[data-cast]").forEach((el) => {
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ("fontStretch" in ctx) ext.fontStretch = stretch[cs.fontStretch] || "normal";
    if ("letterSpacing" in ctx) ext.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    ctx.textBaseline = "alphabetic";
    const words = el.querySelectorAll<HTMLElement>(".w");
    const passes: [string, string][] = [["#ff0000", "blur(0.6px)"], ["#0000ff", "blur(3.5px)"]];
    for (const [fill, filter] of passes) {
      ctx.fillStyle = fill;
      ctx.filter = filter;
      words.forEach((w) => {
        const text = w.textContent || "";
        const wr = w.getBoundingClientRect();
        const m = ctx.measureText(text);
        const asc = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
        const desc = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
        const base = wr.top - r.top + (wr.height - (asc + desc)) / 2 + asc;
        ctx.fillText(text, wr.left - r.left, base);
      });
    }
  });
  ctx.filter = "blur(0.8px)";
  ctx.fillStyle = "#00ff00";
  root.querySelectorAll<HTMLElement>("[data-cast-box]").forEach((el) => {
    const b = el.getBoundingClientRect();
    ctx.fillRect(b.left - r.left, b.top - r.top, b.width, b.height);
  });
  ctx.filter = "none";
  return c;
}
