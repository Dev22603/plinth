import { services } from "../../lib/data";

/* Four grain elevators on the horizon, one per service, lettered the way
   prairie elevators carry their name. AI is the newest building in the
   yard: concrete, same ground. Each one links to its service. */

const G = 330; // ground line in viewBox units

type Wood = { x: number; w: number; h: number; annex: "left" | "right" };

function WoodElevator({ x, w, h, annex, label }: Wood & { label: string }) {
  const top = G - h;
  const roofH = w * 0.26;
  const cupW = w * 0.42, cupH = w * 0.34;
  const cupX = x + (w - cupW) / 2, cupTop = top - roofH - cupH * 0.55;
  const aw = w * 0.42, ah = h * 0.34;
  const ax = annex === "left" ? x - aw : x + w;
  const roofHigh = annex === "left" ? x : x + w;
  const roofLow = annex === "left" ? ax - 3 : ax + aw + 3;
  return (
    <>
      <polygon className="el-roof" points={`${roofHigh},${G - ah - aw * 0.38} ${roofLow},${G - ah + 2} ${roofHigh},${G - ah + 2}`} />
      <rect className="el-annex" x={ax} y={G - ah} width={aw} height={ah} />
      <rect className="el-body" x={x} y={top} width={w} height={h} />
      <polygon className="el-roof" points={`${x - 4},${top + 1} ${x + w / 2},${top - roofH} ${x + w + 4},${top + 1}`} />
      <rect className="el-cupola" x={cupX} y={cupTop} width={cupW} height={cupH} />
      <polygon className="el-roof" points={`${cupX - 3},${cupTop + 1} ${x + w / 2},${cupTop - cupW * 0.34} ${cupX + cupW + 3},${cupTop + 1}`} />
      <rect className="el-trim" x={x} y={top + w * 0.2} width={w} height={2} />
      <rect className="el-trim" x={x} y={top + w * 0.82} width={w} height={2} />
      <rect className="el-door" x={x + w * 0.36} y={G - 30} width={w * 0.28} height={30} />
      <text className="el-label" x={x + w / 2} y={top + w * 0.66} fontSize={w * 0.36}>
        {label}
      </text>
    </>
  );
}

function ConcreteElevator({ x, w, h, label }: { x: number; w: number; h: number; label: string }) {
  const top = G - h;
  const half = w / 2;
  const hhW = w * 0.62, hhH = 46;
  const hhX = x + (w - hhW) / 2;
  return (
    <>
      <rect className="el-concrete" x={x} y={top} width={half} height={h} rx={3} />
      <rect className="el-concrete-shade" x={x + half} y={top} width={half} height={h} rx={3} />
      <rect className="el-headhouse" x={hhX} y={top - hhH} width={hhW} height={hhH + 2} />
      <rect className="el-headhouse-cap" x={hhX - 4} y={top - hhH - 5} width={hhW + 8} height={6} />
      <rect className="el-window" x={hhX + 10} y={top - hhH + 14} width={hhW - 20} height={8} />
      <rect className="el-seam" x={x + half - 1} y={top} width={2} height={h} />
      <text className="el-label el-label--dark" x={x + w / 2} y={top + 84} fontSize={w * 0.42}>
        {label}
      </text>
      <rect className="el-door" x={x + w * 0.4} y={G - 34} width={w * 0.2} height={34} />
    </>
  );
}

export default function Skyline() {
  const byId = Object.fromEntries(services.map((s) => [s.id, s]));
  const items = [
    { id: "full-stack", kind: "wood" as const, geo: { x: 40, w: 74, h: 176, annex: "left" as const } },
    { id: "flutter", kind: "wood" as const, geo: { x: 150, w: 86, h: 222, annex: "right" as const } },
    { id: "data", kind: "wood" as const, geo: { x: 300, w: 76, h: 188, annex: "right" as const } },
    { id: "ai", kind: "concrete" as const, geo: { x: 434, w: 112, h: 238, annex: "right" as const } },
  ];
  return (
    <svg className="skyline" viewBox="0 0 560 334" role="group" aria-label="Our services, drawn as grain elevators">
      {items.map(({ id, kind, geo }) => {
        const s = byId[id];
        return (
          <a key={id} href={`#service-${id}`} className="elevator" aria-label={`${s.heading} (${s.label})`}>
            {kind === "wood" ? (
              <WoodElevator {...geo} label={s.short} />
            ) : (
              <ConcreteElevator x={geo.x} w={geo.w} h={geo.h} label={s.short} />
            )}
          </a>
        );
      })}
      <rect className="rail" x="0" y={G - 6} width="560" height="2" />
    </svg>
  );
}

export function Poles() {
  const xs = [24, 150, 256, 344, 416, 474, 520, 556, 584, 606, 624];
  const hs = [126, 102, 84, 70, 58, 49, 42, 36, 31, 27, 24];
  const base = 140;
  const wire = (k: 0 | 1) =>
    xs.slice(0, -1).map((x, i) => {
      const a = hs[i] * 0.34 * (k ? 1 : -1) * 0.5, b = hs[i + 1] * 0.34 * (k ? 1 : -1) * 0.5;
      const y1 = base - hs[i] + 6, y2 = base - hs[i + 1] + 6;
      const sag = (hs[i] + hs[i + 1]) * 0.07;
      return `M${x + a} ${y1} Q${(x + xs[i + 1]) / 2 + (a + b) / 2} ${(y1 + y2) / 2 + sag} ${xs[i + 1] + b} ${y2}`;
    }).join(" ");
  return (
    <svg className="poles" viewBox="0 0 640 140" aria-hidden="true">
      <path d={wire(0)} className="pole-wire" />
      <path d={wire(1)} className="pole-wire" />
      {xs.map((x, i) => (
        <g key={x} className="pole">
          <rect x={x - Math.max(1, hs[i] * 0.025)} y={base - hs[i]} width={Math.max(2, hs[i] * 0.05)} height={hs[i]} />
          <rect x={x - hs[i] * 0.17} y={base - hs[i] + 5} width={hs[i] * 0.34} height={Math.max(1.5, hs[i] * 0.03)} />
        </g>
      ))}
    </svg>
  );
}
