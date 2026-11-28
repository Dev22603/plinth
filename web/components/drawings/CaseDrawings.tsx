// As-built drawings for the two case studies. Every box is a part named in the case study prose.
// Each has a landscape sheet and a portrait re-composition for phones (no sideways panning).
// Classes: s-d = stroke drawn on reveal, s-f = faded in on reveal. data-p = part id (hover, tap, key).

export type HoverProps = (id: string) => {
  "data-p": string;
  className?: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
};

const tick = (x: number, y: number) => `M${x - 5} ${y + 5} L${x + 5} ${y - 5}`;
const headR = (x: number, y: number) => `M${x - 8} ${y - 3.2} L${x} ${y} L${x - 8} ${y + 3.2} Z`;
const headD = (x: number, y: number) => `M${x - 3.2} ${y - 8} L${x} ${y} L${x + 3.2} ${y - 8} Z`;
const headL = (x: number, y: number) => `M${x + 8} ${y - 3.2} L${x} ${y} L${x + 8} ${y + 3.2} Z`;
// crow's foot ("many") arriving at an entity's top edge at x, y
const crowTop = (x: number, y: number) => `M${x - 7} ${y} L${x} ${y - 11} L${x + 7} ${y} M${x} ${y} V${y - 11}`;
const crowSide = (x: number, y: number, dir: 1 | -1) =>
  `M${x} ${y - 7} L${x - 11 * dir} ${y} L${x} ${y + 7} M${x} ${y} H${x - 11 * dir}`;

// crow's foot leaving an entity's bottom edge at x, y
const crowBottom = (x: number, y: number) => `M${x - 7} ${y} L${x} ${y + 11} L${x + 7} ${y} M${x} ${y} V${y + 11}`;

type BoxProps = { x: number; y: number; w: number; h: number; title: string; sub?: string; size?: number };

function Box({ x, y, w, h, title, sub, size = 12 }: BoxProps) {
  return (
    <>
      <rect className="fill-film s-f" x={x} y={y} width={w} height={h} />
      <rect className="ln ln-med s-d" x={x} y={y} width={w} height={h} />
      <text
        className="t-ink s-f"
        x={x + w / 2}
        y={y + (sub ? h / 2 - 2 : h / 2 + size / 3)}
        fontSize={size}
        textAnchor="middle"
      >
        {title}
      </text>
      {sub ? (
        <text className="s-f" x={x + w / 2} y={y + h / 2 + 13} fontSize={size - 2} textAnchor="middle">
          {sub}
        </text>
      ) : null}
    </>
  );
}

export function DsaDrawing({ hover }: { hover: HoverProps }) {
  return (
    <>
      {/* Sources */}
      <g {...hover("sources")}>
        <Box x={16} y={40} w={132} h={36} title="LEETCODE" />
        <Box x={16} y={92} w={132} h={36} title="GEEKSFORGEEKS" />
        <Box x={16} y={144} w={132} h={36} title="CODE360" />
        <path className="ln ln-thin s-d" d="M148 58 H166 M148 110 H166 M148 162 H166 M166 58 V162 M166 110 H188" />
        <path className="arrowhead s-f" d={headR(196, 110)} />
      </g>

      {/* Automated dataset generation boundary */}
      <rect className="ln ln-thin ln-hidden s-f" x="184" y="8" width="186" height="248" />
      <text className="s-f" x="277" y="272" fontSize="9" textAnchor="middle">AUTOMATED DATASET GENERATION</text>

      <g {...hover("llm")}>
        <Box x={206} y={22} w={142} h={42} title="LLM" sub="REFINES EACH QUERY" />
        <path className="ln ln-thin s-d" d="M277 64 V84" />
        <path className="arrowhead s-f" d={headD(277, 92)} />
      </g>
      <g {...hover("search")}>
        <Box x={196} y={92} w={162} h={44} title="SEARCH APIS" sub="AGGREGATE SHEETS" />
        <path className="ln ln-thin s-d" d="M358 114 H402" />
        <path className="arrowhead s-f" d={headR(410, 114)} />
      </g>
      <g {...hover("ext")}>
        <Box x={196} y={196} w={162} h={44} title="EXTENSION" sub="COMPANY TAGS" />
        <path className="ln ln-thin s-d" d="M358 218 H402" />
        <path className="arrowhead s-f" d={headR(410, 218)} />
      </g>

      {/* Schema */}
      <g {...hover("db")}>
        <path className="fill-film s-f" d="M410 92 V236 A55 11 0 0 0 520 236 V92 Z" />
        <ellipse className="fill-film s-f" cx="465" cy="92" rx="55" ry="11" />
        <ellipse className="ln ln-med s-d" cx="465" cy="92" rx="55" ry="11" />
        <path className="ln ln-med s-d" d="M410 92 V236 A55 11 0 0 0 520 236 V92" />
        <text className="t-ink s-f" x="465" y="128" fontSize="11" textAnchor="middle">POSTGRESQL</text>
        <path className="ln ln-thin s-d" d="M424 140 H506 M424 162 H506 M424 184 H506 M424 206 H506" />
        <text className="s-f" x="465" y="156" fontSize="8.5" textAnchor="middle">PROBLEMS</text>
        <text className="s-f" x="465" y="178" fontSize="8.5" textAnchor="middle">COMPANY TAGS</text>
        <text className="s-f" x="465" y="200" fontSize="8.5" textAnchor="middle">PROGRESS</text>
        <path className="ln ln-thin s-d" d="M520 160 H540" />
        <path className="arrowhead s-f" d={headR(548, 160)} />
      </g>

      {/* App */}
      <g {...hover("app")}>
        <rect className="fill-film s-f" x="548" y="44" width="122" height="214" />
        <rect className="ln ln-med s-d" x="548" y="44" width="122" height="214" />
        <path className="ln ln-thin s-d" d="M548 58 H670" />
        <path
          className="ln ln-thin s-d"
          d="M558 74 H660 M558 92 H660 M558 110 H660 M558 196 H660 M558 214 H660 M558 232 H660"
        />
        <rect className="fill-film s-f" x="562" y="122" width="94" height="62" />
        <rect className="ln ln-med s-d" x="562" y="122" width="94" height="62" />
        <path className="ln ln-thin s-d" d="M570 136 H618 M570 150 H646 M570 162 H646 M570 174 H630" />
        <path className="ln ln-thin ln-hidden s-f" d="M609 258 V284" />
        <path className="arrowhead s-f" d={headD(609, 292)} />
        <text className="t-ink s-f" x="609" y="38" fontSize="11" textAnchor="middle">NEXT.JS APP</text>
      </g>

      {/* Dimension chain: what each stretch of the system does */}
      <path className="ln ln-dim s-d" d="M16 186 V328 M184 262 V328 M410 248 V328 M548 262 V328 M670 262 V328" />
      <path className="ln ln-dim s-d" d="M10 322 H676" />
      <path className="ln ln-dim s-d" d={[16, 184, 410, 548, 670].map((x) => tick(x, 322)).join(" ")} />
      <text className="s-f" x="100" y="314" fontSize="9.5" textAnchor="middle">3 SOURCES</text>
      <text className="s-f" x="297" y="314" fontSize="9.5" textAnchor="middle">DATASET</text>
      <text className="s-f" x="479" y="314" fontSize="9.5" textAnchor="middle">SCHEMA</text>
      <text className="s-f" x="609" y="314" fontSize="9.5" textAnchor="middle">SCREENS</text>
      <text className="s-f" x="609" y="306" fontSize="8" textAnchor="middle" dy="30">INFINITE SCROLL</text>
    </>
  );
}

export function EcomDrawing({ hover }: { hover: HoverProps }) {
  return (
    <>
      <g {...hover("store")}>
        <Box x={40} y={14} w={200} h={56} title="STOREFRONT" sub="CUSTOMERS" />
        <path className="ln ln-thin s-d" d="M140 70 V194" />
        <path className="arrowhead s-f" d={headD(140, 202)} />
      </g>
      <g {...hover("admin")}>
        <Box x={440} y={14} w={200} h={56} title="ADMIN DASHBOARD" sub="STAFF" />
        <path className="ln ln-thin s-d" d="M540 70 V194" />
        <path className="arrowhead s-f" d={headD(540, 202)} />
      </g>

      {/* Wall 1: JWT sign-in, with a door on each route */}
      <g {...hover("jwt")}>
        <path className="ln ln-thick s-d" d="M16 104 H124 M156 104 H524 M556 104 H664" />
        <path className="ln ln-thin s-d" d="M124 104 V72 M124 72 A32 32 0 0 1 156 104" />
        <path className="ln ln-thin s-d" d="M524 104 V72 M524 72 A32 32 0 0 1 556 104" />
        <text className="t-ink s-f" x="18" y="96" fontSize="10">JWT SIGN-IN</text>
      </g>

      {/* Wall 2: role check, only the admin route passes */}
      <g {...hover("rbac")}>
        <path className="ln ln-thick s-d" d="M360 156 H524 M556 156 H664" />
        <path className="ln ln-thin s-d" d="M556 156 V124 M556 124 A32 32 0 0 0 524 156" />
        <text className="t-ink s-f" x="362" y="148" fontSize="10">ROLE CHECK</text>
        <text className="s-f" x="574" y="148" fontSize="8.5">ADMIN ONLY</text>
      </g>

      {/* Schema: entity relationships, crow's feet mark the "many" end */}
      <g {...hover("schema")}>
        <rect className="ln ln-thin ln-hidden s-f" x="16" y="190" width="648" height="180" />
        <text className="s-f" x="24" y="206" fontSize="9">POSTGRESQL SCHEMA</text>

        <Box x={292} y={208} w={96} h={30} title="USERS" />
        <path className="ln ln-thin s-d" d="M140 202 V223 H292 M540 202 V223 H388" />

        <Box x={40} y={296} w={110} h={30} title="ADDRESSES" />
        <Box x={196} y={296} w={96} h={30} title="CARTS" />
        <Box x={388} y={296} w={96} h={30} title="ORDERS" />
        <Box x={540} y={296} w={110} h={30} title="PRODUCTS" />

        {/* users 1—n addresses, users 1—1 carts, users 1—n orders */}
        <path className="ln ln-thin s-d" d="M312 238 V262 H95 V296 M330 238 V270 H244 V296 M368 238 V270 H436 V296" />
        <path className="ln ln-thin s-d" d={`${crowTop(95, 296)} ${crowTop(436, 296)} M238 288 H250 M306 246 H318 M324 246 H336 M362 246 H374`} />
        {/* orders n—n products, carts n—n products */}
        <path className="ln ln-thin s-d" d="M484 311 H540" />
        <path className="ln ln-thin s-d" d={`${crowSide(484, 311, -1)} ${crowSide(540, 311, 1)}`} />
        <path className="ln ln-thin s-d" d="M244 326 V346 H595 V326" />
        <path className="ln ln-thin s-d" d="M237 337 L244 326 L251 337 M588 337 L595 326 L602 337" />
        <text className="s-f" x="420" y="362" fontSize="8.5" textAnchor="middle">REFERENTIAL INTEGRITY</text>
      </g>
      <path className="arrowhead s-f" d={headL(388, 223)} />
      <path className="arrowhead s-f" d={headR(292, 223)} />
    </>
  );
}

// ─── Portrait re-compositions for phones: read top to bottom, sources first, the schema below ───

export function DsaPortrait({ hover }: { hover: HoverProps }) {
  return (
    <>
      <g {...hover("sources")}>
        <Box x={6} y={8} w={90} h={32} title="LEETCODE" />
        <Box x={105} y={8} w={90} h={32} title="GFG" />
        <Box x={204} y={8} w={90} h={32} title="CODE360" />
        <path className="ln ln-thin s-d" d="M51 40 V54 M150 40 V54 M249 40 V54 M51 54 H249 M220 54 V88" />
        <path className="arrowhead s-f" d={headD(220, 96)} />
      </g>

      <rect className="ln ln-thin ln-hidden s-f" x="6" y="66" width="288" height="152" />
      <text className="s-f" x="14" y="82" fontSize="9">AUTOMATED DATASET GENERATION</text>

      <g {...hover("llm")}>
        <Box x={16} y={96} w={124} h={44} title="LLM" sub="REFINES QUERIES" />
        <path className="ln ln-thin s-d" d="M140 118 H152" />
        <path className="arrowhead s-f" d={headR(160, 118)} />
      </g>
      <g {...hover("search")}>
        <Box x={160} y={96} w={124} h={44} title="SEARCH APIS" sub="AGGREGATE SHEETS" />
        <path className="ln ln-thin s-d" d="M220 140 V239" />
        <path className="arrowhead s-f" d={headD(220, 247)} />
      </g>
      <g {...hover("ext")}>
        <Box x={16} y={160} w={124} h={44} title="EXTENSION" sub="COMPANY TAGS" />
        <path className="ln ln-thin s-d" d="M78 204 V240" />
        <path className="arrowhead s-f" d={headD(78, 248)} />
      </g>

      <g {...hover("db")}>
        <path className="fill-film s-f" d="M50 256 V356 A100 12 0 0 0 250 356 V256 Z" />
        <ellipse className="fill-film s-f" cx="150" cy="256" rx="100" ry="12" />
        <ellipse className="ln ln-med s-d" cx="150" cy="256" rx="100" ry="12" />
        <path className="ln ln-med s-d" d="M50 256 V356 A100 12 0 0 0 250 356 V256" />
        <text className="t-ink s-f" x="150" y="286" fontSize="12" textAnchor="middle">POSTGRESQL</text>
        <path className="ln ln-thin s-d" d="M66 296 H234 M66 316 H234 M66 336 H234" />
        <text className="s-f" x="150" y="310" fontSize="10" textAnchor="middle">PROBLEMS</text>
        <text className="s-f" x="150" y="330" fontSize="10" textAnchor="middle">COMPANY TAGS</text>
        <text className="s-f" x="150" y="350" fontSize="10" textAnchor="middle">PROGRESS</text>
        <path className="ln ln-thin s-d" d="M150 368 V388" />
        <path className="arrowhead s-f" d={headD(150, 396)} />
      </g>

      <g {...hover("app")}>
        <text className="t-ink s-f" x="160" y="388" fontSize="12">NEXT.JS APP</text>
        <rect className="fill-film s-f" x="40" y="396" width="220" height="146" />
        <rect className="ln ln-med s-d" x="40" y="396" width="220" height="146" />
        <path className="ln ln-thin s-d" d="M40 410 H260 M50 424 H250 M50 440 H250 M50 516 H250 M50 530 H250" />
        <rect className="fill-film s-f" x="64" y="452" width="172" height="52" />
        <rect className="ln ln-med s-d" x="64" y="452" width="172" height="52" />
        <path className="ln ln-thin s-d" d="M74 466 H150 M74 480 H222 M74 492 H200" />
        <text className="s-f" x="150" y="564" fontSize="10" textAnchor="middle">INFINITE SCROLL · MODALS</text>
      </g>
    </>
  );
}

export function EcomPortrait({ hover }: { hover: HoverProps }) {
  return (
    <>
      <g {...hover("store")}>
        <Box x={8} y={10} w={132} h={52} title="STOREFRONT" sub="CUSTOMERS" />
        <path className="ln ln-thin s-d" d="M74 62 V241 H94" />
        <path className="arrowhead s-f" d={headR(102, 241)} />
      </g>
      <g {...hover("admin")}>
        <Box x={160} y={10} w={132} h={52} title="ADMIN DASHBOARD" sub="STAFF" size={11} />
        <path className="ln ln-thin s-d" d="M226 62 V241 H206" />
        <path className="arrowhead s-f" d={headL(198, 241)} />
      </g>

      {/* Wall 1: JWT sign-in, a door on each route */}
      <g {...hover("jwt")}>
        <path className="ln ln-thick s-d" d="M4 104 H58 M90 104 H210 M242 104 H296" />
        <path className="ln ln-thin s-d" d="M58 104 V72 M58 72 A32 32 0 0 1 90 104" />
        <path className="ln ln-thin s-d" d="M210 104 V72 M210 72 A32 32 0 0 1 242 104" />
        <text className="t-ink s-f" x="98" y="122" fontSize="11">JWT SIGN-IN</text>
      </g>

      {/* Wall 2: role check, only the admin route passes */}
      <g {...hover("rbac")}>
        <path className="ln ln-thick s-d" d="M100 160 H210 M242 160 H296" />
        <path className="ln ln-thin s-d" d="M242 160 V128 M242 128 A32 32 0 0 0 210 160" />
        <text className="t-ink s-f" x="100" y="152" fontSize="11">ROLE CHECK</text>
        <text className="s-f" x="218" y="177" fontSize="9" textAnchor="end">ADMIN ONLY</text>
      </g>

      {/* Schema: crow's feet mark the "many" end */}
      <g {...hover("schema")}>
        <rect className="ln ln-thin ln-hidden s-f" x="4" y="196" width="292" height="296" />
        <text className="s-f" x="12" y="213" fontSize="9.5">POSTGRESQL SCHEMA</text>
        <Box x={102} y={226} w={96} h={30} title="USERS" />
        <Box x={6} y={316} w={90} h={30} title="ADDRESSES" size={11} />
        <Box x={105} y={316} w={90} h={30} title="CARTS" size={11} />
        <Box x={204} y={316} w={90} h={30} title="ORDERS" size={11} />
        <Box x={105} y={410} w={90} h={30} title="PRODUCTS" size={11} />
        {/* users 1—n addresses, users 1—1 carts, users 1—n orders */}
        <path className="ln ln-thin s-d" d="M126 256 V286 H51 V316 M150 256 V316 M174 256 V286 H249 V316" />
        <path
          className="ln ln-thin s-d"
          d={`${crowTop(51, 316)} ${crowTop(249, 316)} M120 264 H132 M144 264 H156 M168 264 H180 M144 306 H156`}
        />
        {/* carts n—n products, orders n—n products */}
        <path className="ln ln-thin s-d" d="M150 346 V410 M249 346 V425 H195" />
        <path
          className="ln ln-thin s-d"
          d={`${crowBottom(150, 346)} ${crowTop(150, 410)} ${crowBottom(249, 346)} ${crowSide(195, 425, -1)}`}
        />
        <text className="s-f" x="150" y="474" fontSize="9.5" textAnchor="middle">REFERENTIAL INTEGRITY</text>
      </g>
    </>
  );
}
