import { LINE_ORDER, ROW_ORDER, stationById } from "../lib/network";
import { networkCopy, hero } from "../lib/data";

const names = networkCopy.stations as Record<string, string>;
const notes = networkCopy.notes as Record<string, string>;

/**
 * The same network as the desktop map, drawn the way platform signs show
 * stopping patterns: four lines run side by side, each row is a station, and
 * the marker sits only on the lines that stop there.
 */
export default function StopDiagram() {
  return (
    <div className="stops" role="img" aria-label="Plinth network as a list of stations" aria-describedby="net-desc-m">
      <p id="net-desc-m" className="sr-only">
        All four lines stop at Discovery, Design, Launch and Support. Between Design and Launch each line makes its own
        stops; where two lines meet they share a part of the system.
      </p>
      <span className="stops__lines" aria-hidden="true">
        {LINE_ORDER.map((l) => (
          <span key={l} data-line={l} />
        ))}
      </span>
      <ol aria-hidden="true">
        {ROW_ORDER.map((id, i) => {
          const s = stationById(id);
          const cols = s.lines.map((l) => LINE_ORDER.indexOf(l));
          const c0 = Math.min(...cols);
          const c1 = Math.max(...cols);
          return (
            <li
              key={id}
              className={`stops__row stops__row--${s.kind}`}
              style={{ "--c0": c0, "--c1": c1, "--i": i } as React.CSSProperties}
            >
              <span className="stops__marker" />
              <span className="stops__name">
                {s.kind === "project" ? <span className="stops__tag">{names[id]}</span> : names[id]}
                {id === "discovery" && <span className="stops__here">{hero.youAreHere}</span>}
              </span>
              {notes[id] && <span className="stops__note">{notes[id]}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
