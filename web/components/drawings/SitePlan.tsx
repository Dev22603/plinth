// Site plan: Red Deer and Edmonton on Highway 2, positioned from real coordinates at 1.6 units per km.
// Red Deer 52.27N 113.81W · Edmonton 53.55N 113.49W · Calgary (off sheet) 51.05N 114.07W.
const RD = { x: 220, y: 330 };
const ED = { x: 254, y: 103 };
const tick = (x: number, y: number) => `M${x - 5} ${y + 5} L${x + 5} ${y - 5}`;

export default function SitePlan() {
  return (
    <svg
      className="dwg"
      viewBox="0 0 440 480"
      style={{ overflow: "hidden" }}
      role="img"
      aria-label="Site plan of central Alberta: Red Deer and Edmonton on Highway 2, about 150 kilometres apart, with Calgary further south. Remote clients are served off sheet."
    >
      {/* North arrow */}
      <g>
        <circle className="ln ln-thin" cx="384" cy="66" r="20" />
        <path className="fill-ink" d="M384 44 L391 80 L384 74 Z" />
        <path className="ln ln-thin" d="M384 44 L377 80 L384 74" />
        <text className="t-ink" x="384" y="36" fontSize="12" textAnchor="middle">N</text>
      </g>

      {/* Highway 2 (QEII) as a double line */}
      <path d="M191 547 L220 330 L254 103 L259 70" fill="none" stroke="var(--ink)" strokeWidth="7" />
      <path d="M191 547 L220 330 L254 103 L259 70" fill="none" className="hwy-core" strokeWidth="3.6" />
      <text x="0" y="0" fontSize="11" transform="translate(249 238) rotate(-81.5)">HWY 2 · QEII</text>

      {/* Cities */}
      <circle className="fill-film ln ln-med" cx={RD.x} cy={RD.y} r="9" />
      <circle className="fill-ink" cx={RD.x} cy={RD.y} r="3.5" />
      <text className="t-ink t-big" x={RD.x + 16} y={RD.y - 8}>RED DEER</text>
      <circle className="fill-film ln ln-med" cx={ED.x} cy={ED.y} r="9" />
      <circle className="fill-ink" cx={ED.x} cy={ED.y} r="3.5" />
      <text className="t-ink t-big" x={ED.x + 18} y={ED.y + 5}>EDMONTON</text>

      {/* Distance between the two cities */}
      <path className="ln ln-dim" d="M210 328.5 L172 322.8 M244 101.5 L206 95.8" />
      <path className="ln ln-dim" d="M177.5 323.5 L211.5 96.5" />
      <path className="ln ln-dim" d={`${tick(177.5, 323.5)} ${tick(211.5, 96.5)}`} />
      <text x="0" y="0" fontSize="12" transform="translate(182 244) rotate(-81.5)">≈ 150 KM BY ROAD</text>

      {/* Remote clients continue off sheet */}
      <path className="ln ln-thin ln-hidden" d="M231 330 H408" />
      <path className="arrowhead" d="M408 326 L420 330 L408 334 Z" />
      <text x="296" y="354" fontSize="11">REMOTE CLIENTS</text>
      <text x="296" y="369" fontSize="11">OFF SHEET</text>

      {/* To Calgary */}
      <text x="214" y="468" fontSize="11">TO CALGARY</text>

      {/* Scale bar */}
      <g>
        <rect className="fill-ink" x="250" y="404" width="40" height="6" />
        <rect className="fill-film ln ln-thin" x="290" y="404" width="40" height="6" />
        <rect className="fill-ink" x="330" y="404" width="80" height="6" />
        <rect className="ln ln-thin" x="250" y="404" width="160" height="6" />
        <text x="250" y="427" fontSize="10.5" textAnchor="middle">0</text>
        <text x="330" y="427" fontSize="10.5" textAnchor="middle">50</text>
        <text x="410" y="427" fontSize="10.5" textAnchor="end">100 KM</text>
      </g>
    </svg>
  );
}
