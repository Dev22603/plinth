"use client";

import { useState } from "react";
import { BASE, LAYER_A, ORDER_TOP_DOWN, StackParts, layerY, type PartId } from "./Stack";
import { foundation, services, type LayerId } from "../../lib/data";

/* Exploded-view plate: the stack plus leader lines and labels.
 * All positions are in a fixed 960×780 viewBox so the HTML labels can be
 * placed with percentages that match the drawing at any width. */

export const VB_W = 960;
export const VB_H = 780;
export const GAP = 108;
export const FINAL = { x: 170, y: 636, s: 1 };
export const INITIAL = { x: 480, y: 404, s: 2.15 };
const LEADER_END = 400;
const LABEL_X = 414;

type Row = { id: PartId; name: string; service: string; line: string; y: number; x1: number };

const serviceFor = (id: LayerId) => services.find((s) => s.layer === id)!;

export const PLATE_ROWS: Row[] = [
  ...ORDER_TOP_DOWN.map((id) => {
    const s = serviceFor(id);
    return { id, name: s.layerName, service: s.label, line: s.body, y: FINAL.y + layerY(id, GAP), x1: FINAL.x + LAYER_A };
  }),
  { id: "base" as const, name: foundation.name, service: foundation.label, line: foundation.line, y: FINAL.y, x1: FINAL.x + BASE.a },
];

export default function Plate({ mode }: { mode: "stage" | "final" }) {
  const [hot, setHot] = useState<PartId | null>(null);
  const stage = mode === "stage";
  const t = stage ? INITIAL : FINAL;

  return (
    <div className={`plate plate--${mode}`}>
      <svg className="plate__svg" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" focusable="false">
        <line className="axis js-axis" x1={FINAL.x} y1={FINAL.y + 40} x2={FINAL.x} y2={FINAL.y + layerY("interface", GAP) - 74} />
        <g className="js-stack" transform={`translate(${t.x} ${t.y}) scale(${t.s})`}>
          <StackParts gap={stage ? 0 : GAP} gsapOwned={stage} drop={stage} hot={hot} />
        </g>
        <g className="leaders">
          {PLATE_ROWS.map((r) => (
            <g key={r.id} className={`leader js-leader${hot === r.id ? " is-hot" : ""}`} data-for={r.id}>
              <line x1={r.x1} y1={r.y} x2={LEADER_END} y2={r.y} />
              <circle cx={r.x1} cy={r.y} r="3.5" />
            </g>
          ))}
        </g>
      </svg>
      <ul className="plate__labels">
        {PLATE_ROWS.map((r) => (
          <li
            key={r.id}
            className={`plate__label js-label${hot === r.id ? " is-hot" : ""}`}
            style={{ top: `${(r.y / VB_H) * 100}%`, left: `${(LABEL_X / VB_W) * 100}%` }}
            onMouseEnter={() => setHot(r.id)}
            onMouseLeave={() => setHot(null)}
          >
            <p className="plate__name">
              <strong>{r.name}</strong>
              <span>{r.service}</span>
            </p>
            <p className="plate__line">{r.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
