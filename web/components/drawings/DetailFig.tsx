// Details 1–4: each service enlarged from the general arrangement on sheet 01.
// Each figure shows the actual mechanism of the service, not an icon.

const head = (x: number, y: number, dir: "r" | "d" | "u") =>
  dir === "r"
    ? `M${x - 7} ${y - 3} L${x} ${y} L${x - 7} ${y + 3} Z`
    : dir === "d"
      ? `M${x - 3} ${y - 7} L${x} ${y} L${x + 3} ${y - 7} Z`
      : `M${x - 3} ${y + 7} L${x} ${y} L${x + 3} ${y + 7} Z`;

function Phone({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect className="ln ln-med" x={x} y={y} width="42" height="80" rx="7" />
      <rect className="ln ln-thin" x={x + 5} y={y + 10} width="32" height="60" rx="1.5" />
      <path className="ln ln-thin" d={`M${x + 15} ${y + 5} H${x + 27} M${x + 9} ${y + 20} H${x + 33} M${x + 9} ${y + 30} H${x + 33} M${x + 9} ${y + 40} H${x + 27}`} />
      <rect className="ln ln-thin" x={x + 9} y={y + 52} width="24" height="10" />
    </g>
  );
}

export default function DetailFig({ id, label }: { id: string; label: string }) {
  return (
    <svg className="dwg" viewBox="0 0 260 170" role="img" aria-label={`Detail drawing: ${label}`}>
      {id === "flutter" && (
        <g>
          <rect className="ln ln-med" x="12" y="58" width="76" height="54" />
          <text className="t-ink" x="50" y="82" fontSize="10" textAnchor="middle">DART</text>
          <text x="50" y="98" fontSize="8.5" textAnchor="middle">1 CODEBASE</text>
          <path className="ln ln-thin" d="M88 85 H118 V62 H143 M118 85 V146 H225 V109" />
          <path className="arrowhead" d={head(150, 62, "r")} />
          <path className="arrowhead" d={head(225, 102, "u")} />
          <Phone x={150} y={22} />
          <Phone x={204} y={22} />
          <text x="171" y="14" fontSize="9" textAnchor="middle">IOS</text>
          <text x="225" y="14" fontSize="9" textAnchor="middle">ANDROID</text>
        </g>
      )}

      {id === "full-stack" && (
        <g>
          <rect className="ln ln-med" x="12" y="20" width="122" height="88" />
          <path className="ln ln-thin" d="M12 32 H134 M40 32 V108 M18 44 H34 M18 54 H32 M18 64 H34" />
          <rect className="ln ln-thin" x="48" y="40" width="78" height="14" />
          <path className="ln ln-thin" d="M48 66 H126 M48 76 H126 M48 86 H126 M48 96 H126" />
          <text x="73" y="126" fontSize="9" textAnchor="middle">NEXT.JS</text>
          <path className="ln ln-thin" d="M134 54 H155" />
          <path className="arrowhead" d={head(162, 54, "r")} />
          <rect className="ln ln-med" x="162" y="34" width="84" height="40" />
          <text className="t-ink" x="204" y="52" fontSize="10" textAnchor="middle">API</text>
          <text x="204" y="66" fontSize="8.5" textAnchor="middle">JWT · RBAC</text>
          <path className="ln ln-thin" d="M204 74 V99" />
          <path className="arrowhead" d={head(204, 106, "d")} />
          <ellipse className="ln ln-med" cx="204" cy="112" rx="32" ry="7" />
          <path className="ln ln-med" d="M172 112 V152 A32 7 0 0 0 236 152 V112" />
          <text x="204" y="139" fontSize="8.5" textAnchor="middle">POSTGRESQL</text>
        </g>
      )}

      {id === "data" && (
        <g>
          <text x="10" y="37" fontSize="8.5">FORMS</text>
          <text x="10" y="77" fontSize="8.5">SHEETS</text>
          <text x="10" y="117" fontSize="8.5">APIS</text>
          <path className="ln ln-med" d="M10 42 H100 M10 82 H100 M10 122 H100" />
          <path className="ln ln-med" d="M100 30 L142 62 V102 L100 134 Z" />
          <text className="t-ink" x="122" y="85" fontSize="8.5" textAnchor="middle">CLEAN</text>
          <path className="ln ln-thin" d="M142 82 H160" />
          <path className="arrowhead" d={head(167, 82, "r")} />
          <rect className="ln ln-med" x="168" y="40" width="80" height="84" />
          <path className="ln ln-thin" d="M168 56 H248 M168 72 H248 M168 88 H248 M168 104 H248 M194 40 V124" />
          <rect className="fill-ink" x="168" y="40" width="80" height="3" />
          <circle className="ln ln-thin" cx="176" cy="150" r="8" />
          <path className="ln ln-thin" d="M176 145 V150 H180" />
          <text x="190" y="153" fontSize="8.5">SCHEDULED</text>
        </g>
      )}

      {id === "ai" && (
        <g>
          <path className="ln ln-thin" d="M20 30 H66 L72 36 V102" />
          <path className="ln ln-med" d="M12 38 H58 L66 46 V112 H12 Z M58 38 V46 H66" />
          <path className="ln ln-thin" d="M20 58 H58 M20 68 H58 M20 78 H50 M20 88 H58 M20 98 H44" />
          <text x="40" y="130" fontSize="8.5" textAnchor="middle">YOUR DOCS</text>
          <path className="ln ln-thin" d="M72 74 H93" />
          <path className="arrowhead" d={head(100, 74, "r")} />
          <rect className="ln ln-med" x="100" y="54" width="62" height="40" />
          <text className="t-ink" x="131" y="78" fontSize="10" textAnchor="middle">LLM</text>
          <path className="ln ln-thin" d="M162 74 H179" />
          <path className="arrowhead" d={head(186, 74, "r")} />
          <rect className="ln ln-thin" x="186" y="34" width="64" height="18" />
          <rect className="ln ln-thin" x="186" y="58" width="64" height="18" />
          <rect className="ln ln-thin" x="186" y="82" width="64" height="18" />
          <path className="ln ln-thin" d="M208 34 V100" />
          <text x="197" y="46" fontSize="7.5" textAnchor="middle">A</text>
          <text x="197" y="70" fontSize="7.5" textAnchor="middle">B</text>
          <text x="197" y="94" fontSize="7.5" textAnchor="middle">C</text>
          <path className="ln ln-med" d="M188 124 L194 130 L204 116" />
          <text x="212" y="128" fontSize="8.5">TESTED</text>
          <text x="186" y="146" fontSize="8.5">ON REAL CASES</text>
        </g>
      )}
    </svg>
  );
}
