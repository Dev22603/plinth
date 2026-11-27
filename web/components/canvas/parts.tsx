import type { CSSProperties, ReactNode } from "react";
import type { DataType } from "../../lib/data";

/* ─── Shared node-editor primitives ──────────────────────────────────────
   A node is a panel with a header and sockets on its edges. Socket colour
   = the kind of data that flows through it (see the key in "What we build").
   Positions (x/y/w) only apply in the wide "graph" layout; on narrow
   screens nodes stack into a vertical flow with a spine wire in the gutter. */

export type SockDef = { id: string; type: DataType; y?: number };

type NodeProps = {
  id: string;
  title: string;
  tech?: string;
  type: DataType;
  x?: number;
  y?: number;
  w?: number;
  ins?: SockDef[];
  outs?: SockDef[];
  spine?: DataType;
  as?: "h3" | "p";
  className?: string;
  active?: boolean;
  children?: ReactNode;
};

export function Node({
  id, title, tech, type, x = 0, y = 0, w = 240, ins = [], outs = [], spine,
  as = "p", className = "", active, children,
}: NodeProps) {
  const style = {
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--w": `${w}px`,
    "--t": `var(--t-${type})`,
    ...(spine ? { "--spine": `var(--t-${spine})` } : {}),
  } as CSSProperties;
  const Title = as;
  return (
    <div
      className={`node ${className}`}
      data-node={id}
      data-spine={spine ? "" : undefined}
      data-active={active ? "" : undefined}
      style={style}
    >
      <div className="node__head">
        <Title className="node__title">{title}</Title>
        {tech && <span className="node__tech">{tech}</span>}
      </div>
      {children && <div className="node__body">{children}</div>}
      {ins.map((s) => (
        <span
          key={s.id}
          className="sock sock--in"
          data-sock={`${id}:${s.id}`}
          data-type={s.type}
          style={s.y != null ? { top: s.y } : undefined}
        />
      ))}
      {outs.map((s) => (
        <span
          key={s.id}
          className="sock sock--out"
          data-sock={`${id}:${s.id}`}
          data-type={s.type}
          style={s.y != null ? { top: s.y } : undefined}
        />
      ))}
      {spine && <span className="spine-pk" aria-hidden="true" />}
    </div>
  );
}

/* A labelled socket row (Blender-style): the dot sits on the node edge. */
export function SockRow({
  sock, side, type, label,
}: { sock: string; side: "in" | "out"; type: DataType; label: string }) {
  return (
    <div className={`srow srow--${side}`}>
      <span className="sock" data-sock={sock} data-type={type} />
      <span className="srow__label">{label}</span>
    </div>
  );
}

export type WireDef = { id: string; from: string; to: string; type: DataType; ambient?: boolean };

/* Wire layer. Paths are routed by CanvasStage from live socket positions. */
export function Wires({ wires, className = "" }: { wires: WireDef[]; className?: string }) {
  return (
    <svg className={`wires ${className}`} data-wires="" aria-hidden="true" focusable="false">
      {wires.map((w) => (
        <g key={w.id} className="wire" data-type={w.type} data-ambient={w.ambient === false ? undefined : ""}>
          <path className="w-under" data-from={w.from} data-to={w.to} />
          <path className="w-over" data-wire={w.id} />
        </g>
      ))}
    </svg>
  );
}

/* A section of the canvas. In camera mode it is placed in world space by
   CanvasStage; otherwise it sits in normal document flow. */
export function Cluster({
  id, index, w = 1280, frame = true, label, children, className = "",
}: {
  id: string; index: number; w?: number; frame?: boolean; label: string;
  children: ReactNode; className?: string;
}) {
  return (
    <div
      className={`cluster ${frame ? "cluster--frame" : ""} ${className}`}
      data-cluster={index}
      data-label={label}
      style={{ "--cw": `${w}px` } as CSSProperties}
    >
      {index > 0 && <span className="sock sock--flow flow-in" data-sock={`flow-in-${index}`} data-type="flow" />}
      <span className="sock sock--flow flow-out" data-sock={`flow-out-${index}`} data-type="flow" />
      <section id={id} aria-labelledby={`${id}-h`} className="cluster__sec">
        {children}
      </section>
    </div>
  );
}

export function TypeDot({ type }: { type: DataType }) {
  return <span className="tdot" data-type={type} aria-hidden="true" />;
}
