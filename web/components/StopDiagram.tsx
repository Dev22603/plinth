"use client";

import { useState } from "react";
import { LINE_ORDER, ROW_ORDER, stationById } from "../lib/network";
import { networkCopy, hero } from "../lib/data";

const names = networkCopy.stations as Record<string, string>;
const notes = networkCopy.notes as Record<string, string>;

/**
 * The same network as the desktop map, drawn the way platform signs show
 * stopping patterns: four lines run side by side, each row is a station, and
 * the marker sits only on the lines that stop there.
 *
 * `collapsible` starts with the main stations only (where every line stops,
 * where lines meet, and past projects); ordinary stops sit behind a toggle.
 */
export default function StopDiagram({
  rows = ROW_ORDER,
  collapsible = false,
  showNotes = true,
  label = "Plinth network as a list of stations",
}: {
  rows?: string[];
  collapsible?: boolean;
  showNotes?: boolean;
  label?: string;
}) {
  const [all, setAll] = useState(!collapsible);
  const extra = rows.filter((id) => stationById(id).kind === "stop").length;

  return (
    <div className="stops-wrap">
      <div className="stops" data-all={all || undefined} role="img" aria-label={label}>
        <span className="stops__lines" aria-hidden="true">
          {LINE_ORDER.map((l) => (
            <span key={l} data-line={l} />
          ))}
        </span>
        <ol aria-hidden="true">
          {rows.map((id, i) => {
            const s = stationById(id);
            const cols = s.lines.map((l) => LINE_ORDER.indexOf(l));
            const c0 = Math.min(...cols);
            const c1 = Math.max(...cols);
            return (
              <li
                key={id}
                className={`stops__row stops__row--${s.kind}`}
                data-lines={s.lines.join(" ")}
                style={{ "--c0": c0, "--c1": c1, "--i": i } as React.CSSProperties}
              >
                <span className="stops__marker" />
                <span className="stops__name">
                  {s.kind === "project" ? <span className="stops__tag">{names[id]}</span> : names[id]}
                  {id === "discovery" && <span className="stops__here">{hero.youAreHere}</span>}
                </span>
                {showNotes && notes[id] && <span className="stops__note">{notes[id]}</span>}
              </li>
            );
          })}
        </ol>
      </div>
      {collapsible && extra > 0 && (
        <button type="button" className="stops__toggle" aria-expanded={all} onClick={() => setAll((a) => !a)}>
          <span className="stops__toggle-mark" aria-hidden="true" />
          {all ? hero.showFewerStops : `${hero.showAllStops} (${rows.length})`}
        </button>
      )}
    </div>
  );
}
