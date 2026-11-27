import {
  BUNDLE_Y,
  LINE_COLOR,
  LINE_ORDER,
  MAP_H,
  MAP_W,
  STATIONS,
  TRACK_Y,
  linePath,
  type LineId,
  type Station,
} from "../lib/network";
import { networkCopy, hero } from "../lib/data";

const names = networkCopy.stations as Record<string, string>;
const notes = networkCopy.notes as Record<string, string>;

const TRUNK_TOP = BUNDLE_Y.M - 14;
const TRUNK_BOTTOM = BUNDLE_Y.D + 14;

const tagWidth = (text: string) => Math.round(text.length * 7.6 + 20);
const delay = (x: number) => (0.35 + (1.5 * (x - 40)) / 1200).toFixed(2);

function Label({ s, k = 1 }: { s: Station; k?: number }) {
  const name = names[s.id];
  const ys = s.lines.map((l) => TRACK_Y[l]);
  const top = Math.min(...ys);
  const bottom = Math.max(...ys);
  if (s.kind === "trunk") {
    const anchor = s.id === "discovery" ? "start" : s.id === "support" ? "end" : "middle";
    const x = s.id === "discovery" ? s.x - 13 : s.id === "support" ? s.x + 13 : s.x;
    return (
      <text className="net-label net-label--trunk" x={x} y={TRUNK_TOP - 14} textAnchor={anchor}>
        {name}
      </text>
    );
  }
  if (s.label === "above")
    return (
      <text className="net-label" x={s.x} y={top - 17} textAnchor="middle">
        {name}
      </text>
    );
  if (s.label === "below")
    return (
      <text className="net-label" x={s.x} y={bottom + 29} textAnchor="middle">
        {name}
      </text>
    );
  if (s.label === "right")
    return (
      <text className="net-label" x={s.x + 20} y={(top + bottom) / 2 + 5}>
        {name}
      </text>
    );
  const w = tagWidth(name) * k;
  const h = 26 * k;
  const tx = s.label === "tag-above" ? s.x - w / 2 : s.x + 16 + 4 * k;
  const ty = s.label === "tag-above" ? top - 21 - h : (ys[0] + (ys[1] ?? ys[0])) / 2 - h / 2;
  return (
    <g className="net-tag">
      <rect x={tx} y={ty} width={w} height={h} rx={3 * k} />
      <text x={tx + w / 2} y={ty + h * 0.67} textAnchor="middle">
        {name}
      </text>
    </g>
  );
}

function Marker({ s }: { s: Station }) {
  if (s.kind === "trunk")
    return (
      <rect
        className="net-trunk"
        x={s.x - 13}
        y={TRUNK_TOP}
        width={26}
        height={TRUNK_BOTTOM - TRUNK_TOP}
        rx={13}
      />
    );
  const ys = s.lines.map((l) => TRACK_Y[l]);
  const top = Math.min(...ys);
  const bottom = Math.max(...ys);
  if (s.kind === "stop") return <circle className="net-stop" cx={s.x} cy={top} r={6.5} />;
  const project = s.kind === "project";
  return (
    <g className={project ? "net-project" : "net-change"}>
      {bottom > top && (
        <>
          <rect className="net-conn" x={s.x - 6} y={top} width={12} height={bottom - top} />
          {!project && <rect className="net-conn-in" x={s.x - 2.25} y={top} width={4.5} height={bottom - top} />}
        </>
      )}
      {ys.map((y) => (
        <circle key={y} cx={s.x} cy={y} r={9} />
      ))}
    </g>
  );
}

export default function NetworkMap({
  variant = "full",
  highlight,
  project,
  labelledBy,
}: {
  variant?: "full" | "mini";
  highlight?: LineId[];
  project?: string;
  labelledBy?: string;
}) {
  const full = variant === "full";
  const on = (lines: LineId[]) => !highlight || lines.some((l) => highlight.includes(l));
  const desc =
    "Four service lines, Flutter apps, full-stack web, AI features and data automation, share the Discovery and Design stations, split onto their own tracks for the build, and rejoin for Launch and Support. " +
    STATIONS.filter((s) => s.kind === "change" || s.kind === "project")
      .map((s) => `${names[s.id]}: ${notes[s.id]}`)
      .join(" ");

  return (
    <svg
      className={`net net--${variant}`}
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : "Plinth network map"}
      aria-describedby={full ? "net-desc" : undefined}
    >
      {full && <desc id="net-desc">{desc}</desc>}
      <g className="net-lines">
        {LINE_ORDER.map((l) => (
          <path
            key={l}
            className={`net-line${on([l]) ? "" : " is-muted"}`}
            data-line={l}
            d={linePath(l)}
            stroke={on([l]) ? LINE_COLOR[l] : undefined}
            pathLength={full ? 1 : undefined}
          />
        ))}
      </g>
      {STATIONS.map((s) => {
        const showLabel = full || s.id === project;
        return (
          <g
            key={s.id}
            className={`st${on(s.lines) ? "" : " is-muted"}${s.id === project ? " is-current" : ""}`}
            data-lines={s.lines.join(" ")}
            style={full ? ({ "--d": `${delay(s.x)}s` } as React.CSSProperties) : undefined}
          >
            {full && notes[s.id] && <title>{`${names[s.id]}. ${notes[s.id]}`}</title>}
            <Marker s={s} />
            {showLabel && <Label s={s} k={full ? 1 : 1.9} />}
          </g>
        );
      })}
      {full && (
        <g className="net-here st" style={{ "--d": "0.2s" } as React.CSSProperties}>
          <path d={`M${40 - 6} ${TRUNK_BOTTOM + 9} l6 -7 l6 7 z`} />
          <rect x={27} y={TRUNK_BOTTOM + 9} width={tagWidth(hero.youAreHere) - 4} height={26} rx={3} />
          <text x={27 + (tagWidth(hero.youAreHere) - 4) / 2} y={TRUNK_BOTTOM + 26.5} textAnchor="middle">
            {hero.youAreHere}
          </text>
        </g>
      )}
    </svg>
  );
}
