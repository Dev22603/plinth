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

      {/* A typical AI job: an emailed order is read by an LLM into an order record.
          When the model is not sure, the order goes to a person, who confirms it into the record. */}
      {id === "ai" && (
        <g>
          {/* In: the emailed order */}
          <rect className="ln ln-med" x="8" y="44" width="58" height="38" />
          <path className="ln ln-thin" d="M8 44 L37 66 L66 44" />
          <text x="37" y="98" fontSize="8.5" textAnchor="middle">EMAILED</text>
          <text x="37" y="109" fontSize="8.5" textAnchor="middle">ORDER</text>
          <path className="ln ln-thin" d="M66 63 H81" />
          <path className="arrowhead" d={head(88, 63, "r")} />

          {/* The model reads it */}
          <rect className="ln ln-med" x="88" y="46" width="56" height="34" />
          <text className="t-ink" x="116" y="62" fontSize="10" textAnchor="middle">LLM</text>
          <text x="116" y="74" fontSize="7.5" textAnchor="middle">READS IT</text>
          <path className="ln ln-thin" d="M144 63 H159" />
          <path className="arrowhead" d={head(166, 63, "r")} />

          {/* Out: the order record, field by field */}
          <rect className="ln ln-med" x="166" y="22" width="86" height="78" />
          <rect className="fill-ink" x="166" y="22" width="86" height="3" />
          <text className="t-ink" x="209" y="36" fontSize="8" textAnchor="middle">ORDER RECORD</text>
          <path className="ln ln-thin" d="M166 41 H252 M166 60 H252 M166 79 H252 M222 41 V100" />
          <text x="171" y="54" fontSize="7.5">CUSTOMER</text>
          <text x="171" y="73" fontSize="7.5">ITEMS</text>
          <text x="171" y="92" fontSize="7.5">DATE</text>
          <path className="ln ln-thin" d="M227 51 H247 M227 70 H243 M227 89 H239" />

          {/* Check: not sure → a person confirms */}
          <path className="ln ln-thin ln-hidden" d="M116 80 V130 H143" />
          <path className="arrowhead" d={head(150, 130, "r")} />
          <text x="121" y="108" fontSize="8">NOT SURE</text>
          <rect className="ln ln-med" x="150" y="118" width="102" height="24" />
          <text className="t-ink" x="201" y="134" fontSize="8.5" textAnchor="middle">A PERSON CHECKS</text>
          <path className="ln ln-thin" d="M236 118 V107" />
          <path className="arrowhead" d={head(236, 100, "u")} />

          <path className="ln ln-med" d="M8 156 L13 161 L21 150" />
          <text x="27" y="160" fontSize="8">TESTED ON REAL EXAMPLES</text>
        </g>
      )}
    </svg>
  );
}
