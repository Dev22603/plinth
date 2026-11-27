import type { CSSProperties, ReactNode } from "react";
import type { LayerId } from "../../lib/data";

/*
 * Isometric (2:1 dimetric) drawing of the Plinth stack.
 * Local coordinates: the plinth's top-face centre sits at (0, 0); y grows downward.
 * Layers are listed top → bottom; they explode upward along the vertical axis.
 */

export type PartState = "solid" | "lit" | "phantom";
export type PartId = LayerId | "base";

export const LAYER_A = 120; // half-width of a layer's top rhombus
export const LAYER_B = 60; // half-height (2:1)
export const BASE = { a: 150, b: 75, t: 46 };
export const THICK: Record<LayerId, number> = { interface: 14, logic: 18, ai: 12, data: 22 };
export const ORDER_TOP_DOWN: LayerId[] = ["interface", "logic", "ai", "data"];
export const ORDER_BOTTOM_UP: LayerId[] = ["data", "ai", "logic", "interface"];
export const LEVEL: Record<LayerId, number> = { data: 1, ai: 2, logic: 3, interface: 4 };

/** Top-face centre y of each layer when assembled (resting on the one below). */
export const REST_Y: Record<LayerId, number> = (() => {
  const out = {} as Record<LayerId, number>;
  let floor = 0;
  for (const id of ORDER_BOTTOM_UP) {
    out[id] = floor - THICK[id];
    floor = out[id];
  }
  return out;
})();

export const layerY = (id: LayerId, gap: number) => REST_Y[id] - LEVEL[id] * gap;

/** Bounding box of a stack exploded by `gap`, padded. */
export function stackBox(gap: number, pad = 12) {
  const top = layerY("interface", gap) - LAYER_B - pad;
  const bottom = BASE.b + BASE.t + pad;
  const half = BASE.a + pad;
  return { x: -half, y: top, w: half * 2, h: bottom - top };
}

function facePaths(a: number, b: number, t: number, cy: number) {
  return {
    top: `M0 ${cy - b}L${a} ${cy}L0 ${cy + b}L${-a} ${cy}Z`,
    left: `M${-a} ${cy}L0 ${cy + b}L0 ${cy + b + t}L${-a} ${cy + t}Z`,
    right: `M0 ${cy + b}L${a} ${cy}L${a} ${cy + t}L0 ${cy + b + t}Z`,
  };
}

/* Engravings on each top face, drawn in a 100×100 square mapped onto the rhombus. */
function TopDetail({ id, cy }: { id: LayerId; cy: number }) {
  const m = `matrix(${LAYER_A / 100} ${LAYER_B / 100} ${-LAYER_A / 100} ${LAYER_B / 100} 0 ${cy - LAYER_B})`;
  let body: ReactNode = null;
  if (id === "interface") {
    body = (
      <>
        <rect className="etch" x="8" y="8" width="84" height="12" />
        <rect className="etch" x="8" y="28" width="38" height="36" />
        <rect className="etch" x="54" y="28" width="38" height="36" />
        <rect className="etch etch--strong" x="8" y="74" width="30" height="12" />
        <rect className="etch" x="46" y="77" width="46" height="6" />
      </>
    );
  } else if (id === "logic") {
    body = (
      <>
        <path className="wire" d="M8 22H40L52 34H92M8 50H92M8 78H36L48 66H92" />
        {[
          [8, 22], [92, 34], [8, 50], [92, 50], [8, 78], [92, 66],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} className="node" cx={x} cy={y} r="3.4" />
        ))}
      </>
    );
  } else if (id === "ai") {
    body = (
      <>
        <path
          className="wire"
          d="M8 18L14 14L20 19L27 13L33 18L40 15M8 38L13 42L19 35L26 40L31 36L38 40M8 58L15 54L21 60L28 55L34 59L40 55M8 78L12 82L19 75L25 80L32 76L36 80"
        />
        <path className="wire wire--strong" d="M46 38L55 47L46 56" />
        {[14, 34, 54, 74].map((y) => (
          <g key={y}>
            <rect className="etch etch--strong" x="62" y={y} width="9" height="7" />
            <rect className="etch" x="74" y={y} width="18" height="7" />
          </g>
        ))}
      </>
    );
  } else {
    body = (
      <>
        <rect className="etch" x="8" y="8" width="84" height="20" />
        <path className="wire" d="M8 8H92V92H8ZM36 8V92M64 8V92M8 28H92M8 49H92M8 70H92" />
      </>
    );
  }
  return (
    <g className="detail" transform={m}>
      {body}
    </g>
  );
}

function Layer({ id, state, detail }: { id: LayerId; state: PartState; detail: boolean }) {
  const cy = REST_Y[id];
  const f = facePaths(LAYER_A, LAYER_B, THICK[id], cy);
  return (
    <g className={`part part--${state}`}>
      <path className="f-left" d={f.left} />
      <path className="f-right" d={f.right} />
      <path className="f-top" d={f.top} />
      {detail && state !== "phantom" && <TopDetail id={id} cy={cy} />}
    </g>
  );
}

function Base({ state, wordmark }: { state: PartState; wordmark: boolean }) {
  const { a, b, t } = BASE;
  const f = facePaths(a, b, t, 0);
  return (
    <g className={`part part--${state} part--base`}>
      <path className="f-left" d={f.left} />
      <path className="f-right" d={f.right} />
      <path className="f-top" d={f.top} />
      {state !== "phantom" && (
        <path className="cap" d={`M${-a} 8L0 ${b + 8}L${a} 8`} />
      )}
      {wordmark && state !== "phantom" && (
        <text className="engrave" transform={`matrix(1 0.5 0 1 ${-a + 24} 49)`}>
          PLINTH
        </text>
      )}
    </g>
  );
}

export interface StackPartsProps {
  gap?: number;
  states?: Partial<Record<LayerId, PartState>>;
  base?: PartState;
  detail?: boolean;
  wordmark?: boolean;
  hot?: PartId | null;
  /** wrap each part for the CSS load animation */
  drop?: boolean;
  /** extra lift per layer (process diagram: a part being lowered into place) */
  lift?: Partial<Record<LayerId, number>>;
  /** leave the transform off the layer groups so GSAP can own them */
  gsapOwned?: boolean;
  axis?: boolean;
}

export function StackParts({
  gap = 0,
  states = {},
  base = "lit",
  detail = true,
  wordmark = true,
  hot = null,
  drop = false,
  lift = {},
  gsapOwned = false,
  axis = false,
}: StackPartsProps) {
  const wrap = (key: string, i: number, node: ReactNode) =>
    drop ? (
      <g key={key} className={`drop drop--${key}`} style={{ "--i": i } as CSSProperties}>
        {node}
      </g>
    ) : (
      <g key={key}>{node}</g>
    );

  const top = layerY("interface", gap) - LAYER_B - 40;
  return (
    <g>
      {axis && <line className="axis" x1="0" y1={BASE.b + BASE.t + 26} x2="0" y2={top} />}
      {wrap(
        "base",
        0,
        <g className={`layer${hot === "base" ? " is-hot" : ""}`} data-part="base">
          <Base state={base} wordmark={wordmark} />
        </g>,
      )}
      {ORDER_BOTTOM_UP.map((id, i) => {
        const dy = -LEVEL[id] * gap - (lift[id] ?? 0);
        return wrap(
          id,
          i + 1,
          <g
            className={`layer${hot === id ? " is-hot" : ""}`}
            data-part={id}
            {...(gsapOwned || dy === 0 ? {} : { transform: `translate(0 ${dy})` })}
          >
            <Layer id={id} state={states[id] ?? "solid"} detail={detail} />
          </g>,
        );
      })}
    </g>
  );
}

export interface StackProps extends StackPartsProps {
  pad?: number;
  className?: string;
  title?: string;
  topExtra?: number;
}

/** A self-contained SVG whose viewBox hugs the (exploded) stack. */
export function Stack({ pad = 14, className, title, topExtra = 0, ...parts }: StackProps) {
  const g = parts.gap ?? 0;
  const maxLift = Math.max(0, ...Object.values(parts.lift ?? {}).map((v) => v ?? 0));
  const box = stackBox(g, pad);
  const y = box.y - maxLift - topExtra - (parts.axis ? 30 : 0);
  const h = box.h + (box.y - y);
  return (
    <svg
      className={`stack ${className ?? ""}`}
      viewBox={`${box.x} ${y} ${box.w} ${h}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <StackParts {...parts} />
    </svg>
  );
}

/** One layer drawn on its own, used as a key/tag next to text. */
export function PartIcon({ part, state = "solid", className }: { part: PartId; state?: PartState; className?: string }) {
  if (part === "base") {
    const f = facePaths(40, 20, 14, 0);
    return (
      <svg className={`part-icon ${className ?? ""}`} viewBox="-44 -24 88 62" aria-hidden="true" focusable="false">
        <g className={`part part--${state} part--base`}>
          <path className="f-left" d={f.left} />
          <path className="f-right" d={f.right} />
          <path className="f-top" d={f.top} />
        </g>
      </svg>
    );
  }
  const t = Math.max(8, THICK[part] * 0.55);
  const f = facePaths(40, 20, t, 0);
  return (
    <svg className={`part-icon ${className ?? ""}`} viewBox={`-44 -24 88 ${48 + t}`} aria-hidden="true" focusable="false">
      <g className={`part part--${state}`}>
        <path className="f-left" d={f.left} />
        <path className="f-right" d={f.right} />
        <path className="f-top" d={f.top} />
      </g>
    </svg>
  );
}
