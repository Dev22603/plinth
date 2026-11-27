import {
  BRAID,
  ENTRY,
  FRAME,
  PLINTHS,
  TONES,
  WALL_LABEL,
  WALL_Z,
  braidPoint,
  project,
  type Shot,
  type Vec3,
} from "./scene";

// The still that stands in for the WebGL room: the same plinths and sculptures,
// projected through the same entrance camera, so the render fades in on top of it
// without a jump. Pure maths, rendered on the server.

const f = (n: number) => Math.round(n * 10000) / 10000;

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `rgb(${c.join(",")})`;
}

type Face = { pts: string; fill: string; depth: number };

// Visible faces of a box rotated about Y, flat-shaded for light from the upper left front.
function boxFaces(shot: Shot, c: Vec3, s: Vec3, rotY: number, base: string): Face[] {
  const [hx, hy, hz] = [s[0] / 2, s[1] / 2, s[2] / 2];
  const cos = Math.cos(rotY);
  const sin = Math.sin(rotY);
  const w = (x: number, y: number, z: number): Vec3 => [c[0] + x * cos + z * sin, c[1] + y, c[2] - x * sin + z * cos];
  const faces: { n: Vec3; corners: Vec3[]; k: number }[] = [
    { n: [0, 1, 0], k: 1.03, corners: [w(-hx, hy, hz), w(hx, hy, hz), w(hx, hy, -hz), w(-hx, hy, -hz)] },
    { n: [sin, 0, cos], k: 0.95, corners: [w(-hx, -hy, hz), w(hx, -hy, hz), w(hx, hy, hz), w(-hx, hy, hz)] },
    { n: [-sin, 0, -cos], k: 0.9, corners: [w(-hx, -hy, -hz), w(hx, -hy, -hz), w(hx, hy, -hz), w(-hx, hy, -hz)] },
    { n: [cos, 0, -sin], k: 0.86, corners: [w(hx, -hy, hz), w(hx, -hy, -hz), w(hx, hy, -hz), w(hx, hy, hz)] },
    { n: [-cos, 0, sin], k: 0.99, corners: [w(-hx, -hy, hz), w(-hx, -hy, -hz), w(-hx, hy, -hz), w(-hx, hy, hz)] },
  ];
  const out: Face[] = [];
  for (const face of faces) {
    const ctr = face.corners.reduce<Vec3>((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4, a[2] + p[2] / 4], [0, 0, 0]);
    const toCam = [shot.pos[0] - ctr[0], shot.pos[1] - ctr[1], shot.pos[2] - ctr[2]];
    if (face.n[0] * toCam[0] + face.n[1] * toCam[1] + face.n[2] * toCam[2] <= 0) continue;
    const pts = face.corners.map((p) => project(shot, p).map(f).join(",")).join(" ");
    out.push({ pts, fill: shade(base, face.k), depth: ctr[2] });
  }
  return out.sort((a, b) => a.depth - b.depth);
}

function Still({ shot, variant }: { shot: Shot; variant: "desktop" | "mobile" }) {
  const [, vj] = project(shot, [0, 0, WALL_Z]);
  const blur = `fb-blur-${variant}`;
  const pool = `fb-pool-${variant}`;
  return (
    <svg className={`fb-still fb-still--${variant}`} viewBox="-2 0 4 1" aria-hidden="true" focusable="false">
      <defs>
        <filter id={blur} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.012" />
        </filter>
        <radialGradient id={pool}>
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* the floor tone the render actually shows near the wall, so the two agree */}
      <rect x="-2" y={f(vj)} width="4" height={f(1 - vj)} fill="#ece6dc" />
      {PLINTHS.map((p) => {
        const [pu, pv] = project(shot, [p.x, p.h + 0.75, WALL_Z]);
        const k = 2 * Math.tan((shot.fov / 360) * Math.PI) * (shot.pos[2] - p.z);
        const top = p.h;
        const [bu, bv] = project(shot, [p.x + 0.16, 0, p.z - p.d * 0.15]);
        const [lu, lv] = project(shot, [p.x + WALL_LABEL.dx, WALL_LABEL.y, WALL_Z + 0.01]);
        const kl = 2 * Math.tan((shot.fov / 360) * Math.PI) * (shot.pos[2] - WALL_Z);
        return (
          <g key={p.id} className="fb-p" data-id={p.id}>
            <ellipse cx={f(pu)} cy={f(pv)} rx={f(0.55 / k)} ry={f(0.85 / k)} fill={`url(#${pool})`} />
            <rect
              x={f(lu - WALL_LABEL.w / 2 / kl)}
              y={f(lv - WALL_LABEL.h / 2 / kl)}
              width={f(WALL_LABEL.w / kl)}
              height={f(WALL_LABEL.h / kl)}
              fill={TONES.label}
            />
            {p.id === "reserved" && <circle cx={f(lu + WALL_LABEL.w / 2 / kl - 0.016 / kl)} cy={f(lv - WALL_LABEL.h / 2 / kl + 0.016 / kl)} r={f(0.008 / kl)} fill={TONES.red} />}
            <ellipse cx={f(bu)} cy={f(bv)} rx={f((p.w * 0.85) / k)} ry={f(0.05 / k)} fill="rgba(40,36,30,0.32)" filter={`url(#${blur})`} />
            {boxFaces(shot, [p.x, top / 2, p.z], [p.w, top, p.d], 0, p.tone === "grey" ? TONES.plinthGrey : TONES.plinthWhite).map((face, i) => (
              <polygon key={i} points={face.pts} fill={face.fill} />
            ))}
            {p.id === "dsa-tracker" && <Braid shot={shot} at={[p.x, top, p.z]} k={k} />}
            {p.id === "ecommerce" && <Frame shot={shot} at={[p.x, top, p.z]} k={k} />}
          </g>
        );
      })}
    </svg>
  );
}

function Braid({ shot, at, k }: { shot: Shot; at: Vec3; k: number }) {
  const strands = [0, 1, 2].map((s) => {
    const pts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const b = braidPoint(s, i / 48);
      pts.push(project(shot, [at[0] + b[0], at[1] + b[1], at[2] + b[2]]).map(f).join(","));
    }
    return pts.join(" ");
  });
  const [su, sv] = project(shot, [at[0], at[1] + BRAID.height - 0.02, at[2]]);
  const [eu, ev] = project(shot, [at[0], at[1] + BRAID.height + BRAID.stem, at[2]]);
  const sw = f((BRAID.tube * 2) / k);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {strands.map((d, i) => (
        <polyline key={i} points={d} stroke={shade(TONES.bronze, i === 1 ? 0.8 : 1)} strokeWidth={sw} />
      ))}
      <line x1={f(su)} y1={f(sv)} x2={f(eu)} y2={f(ev)} stroke={TONES.bronze} strokeWidth={sw} />
    </g>
  );
}

function Frame({ shot, at, k }: { shot: Shot; at: Vec3; k: number }) {
  const h = FRAME.size / 2;
  const cos = Math.cos(FRAME.rest);
  const sin = Math.sin(FRAME.rest);
  const w = (x: number, y: number, z: number): Vec3 => [at[0] + x * cos + z * sin, at[1] + y, at[2] - x * sin + z * cos];
  const c: Vec3[] = [];
  for (const y of [0, FRAME.size]) for (const z of [-h, h]) for (const x of [-h, h]) c.push(w(x, y, z));
  const edges = [
    [0, 1], [2, 3], [4, 5], [6, 7],
    [0, 2], [1, 3], [4, 6], [5, 7],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const coreZ = at[2];
  const line = (e: number[], i: number) => {
    const [a, b] = [project(shot, c[e[0]]), project(shot, c[e[1]])];
    return <line key={i} x1={f(a[0])} y1={f(a[1])} x2={f(b[0])} y2={f(b[1])} />;
  };
  const back = edges.filter((e) => (c[e[0]][2] + c[e[1]][2]) / 2 < coreZ);
  const front = edges.filter((e) => (c[e[0]][2] + c[e[1]][2]) / 2 >= coreZ);
  return (
    <g>
      <g stroke={TONES.frame} strokeWidth={f(FRAME.bar / k)} strokeLinecap="square">{back.map(line)}</g>
      {boxFaces(shot, [at[0], at[1] + FRAME.core / 2, at[2]], [FRAME.core, FRAME.core, FRAME.core], FRAME.rest, TONES.core).map((face, i) => (
        <polygon key={i} points={face.pts} fill={face.fill} />
      ))}
      <g stroke={TONES.frame} strokeWidth={f(FRAME.bar / k)} strokeLinecap="square">{front.map(line)}</g>
    </g>
  );
}


export default function StageFallback() {
  const [a, b] = ENTRY.desktop.shift;
  const [, , cm] = ENTRY.mobile.shift;
  return (
    <div
      className="fb"
      style={
        {
          "--fb-left-d": `calc(${f((0.5 + a) * 100)}cqw + ${f(b * 100)}cqh - 200cqh)`,
          "--fb-top-m": `${f(cm * 100)}cqh`,
        } as React.CSSProperties
      }
    >
      <Still shot={ENTRY.desktop} variant="desktop" />
      <Still shot={ENTRY.mobile} variant="mobile" />
    </div>
  );
}
