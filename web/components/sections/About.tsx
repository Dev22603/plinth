import { Ink } from "../ink/Ink";
import { about } from "../../lib/data";

// Alberta, equirectangular at 54.5°N. Points are [degrees west, degrees north].
const S = 46;
const K = Math.cos((54.5 * Math.PI) / 180);
const px = (w: number, n: number) => [30 + (120 - w) * K * S, 24 + (60 - n) * S] as const;
const BORDER: [number, number][] = [
  [120, 60], [110, 60], [110, 49], [114.06, 49],
  // Continental Divide, approximately, north-west to the 120th meridian
  [114.37, 49.3], [114.68, 49.63], [114.75, 50.1], [115.15, 50.55], [115.6, 50.95],
  [116.29, 51.45], [116.75, 51.8], [117.3, 52.2], [117.9, 52.5], [118.47, 52.88],
  [119.2, 53.3], [120, 53.8],
];
const d = BORDER.map(([w, n], i) => `${i ? "L" : "M"}${px(w, n).map((v) => v.toFixed(1)).join(" ")}`).join("") + "Z";
const EDM = px(113.49, 53.55);
const RD = px(113.81, 52.27);

function AlbertaMap() {
  return (
    <div
      className="map"
      role="img"
      aria-label="Map of Alberta marking Edmonton and Red Deer, about 150 kilometres apart on Highway 2."
    >
      <svg className="fig__blue" viewBox="0 0 360 560" aria-hidden="true">
        <defs>
          <pattern id="ab-dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="4.5" cy="4.5" r="2.5" fill="var(--blue)" />
          </pattern>
        </defs>
        <path d={d} fill="url(#ab-dots)" />
        <path d={d} fill="none" stroke="var(--blue)" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <svg className="fig__pink" viewBox="0 0 360 560" aria-hidden="true">
        <line x1={EDM[0]} y1={EDM[1]} x2={RD[0]} y2={RD[1]} stroke="var(--pink)" strokeWidth="5" />
        <circle cx={EDM[0]} cy={EDM[1]} r="11" fill="var(--pink)" />
        <circle cx={RD[0]} cy={RD[1]} r="11" fill="var(--pink)" />
      </svg>
      <svg className="fig__text" viewBox="0 0 360 560" aria-hidden="true">
        <text className="t-display" x="52" y="96" fontSize="30" fill="var(--deep)" style={{ fontFamily: "var(--f-display)" }}>
          Alberta
        </text>
        <text x={EDM[0] + 20} y={EDM[1] + 6} fontSize="19" fontWeight="700" fill="var(--deep)">
          Edmonton
        </text>
        <text x={RD[0] + 20} y={RD[1] + 6} fontSize="19" fontWeight="700" fill="var(--deep)">
          Red Deer
        </text>
        <text className="t-data" x={RD[0] + 20} y={(EDM[1] + RD[1]) / 2 + 5} fontSize="13" fill="var(--deep)">
          about 150 km
        </text>
      </svg>
    </div>
  );
}

export default function About() {
  const [first, ...rest] = about.paragraphs;
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__text">
          <Ink as="h2" id="about-title" className="h2">
            {about.heading}
          </Ink>
          <p className="about__first">{first}</p>
          {rest.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <dl className="facts">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AlbertaMap />
      </div>
    </section>
  );
}
