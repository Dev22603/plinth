// Geometry of the Plinth network map. Copy (station names, notes) lives in
// site.config.json; this file only says where things sit and which lines stop.
//
// The structure is the claim: every line shares Discovery, Design, Launch and
// Support; lines split for the build; an interchange means two services share a
// real part of the system; a black marker is a past project that used those lines.

export type LineId = "M" | "W" | "A" | "D";

/** Top-to-bottom order on the map and left-to-right column order on mobile. */
export const LINE_ORDER: LineId[] = ["M", "W", "A", "D"];

export const LINE_COLOR: Record<LineId, string> = {
  M: "var(--line-m)",
  W: "var(--line-w)",
  A: "var(--line-a)",
  D: "var(--line-d)",
};

export const SERVICE_BY_LINE: Record<LineId, string> = {
  M: "flutter",
  W: "full-stack",
  D: "data",
  A: "ai",
};

export const MAP_W = 1280;
/** The drawing is cropped to what is actually drawn (labels included), so no
 *  empty band sits above or below the network. */
export const MAP_Y0 = 54;
export const MAP_H = 404;
/** Case-study maps crop to the build section, where the lines run apart. */
export const MINI_X0 = 236;
export const MINI_W = 848;
const X0 = 40;
const X1 = 1240;

/** y of each line's own track during the build */
export const TRACK_Y: Record<LineId, number> = { M: 96, W: 196, A: 316, D: 416 };
/** y of each line inside the shared bundle (8px lines, 12px apart) */
export const BUNDLE_Y: Record<LineId, number> = { M: 238, W: 250, A: 262, D: 274 };
/** leave bundle, reach track, leave track, rejoin bundle (45° diagonals) */
const BENDS: Record<LineId, [number, number, number, number]> = {
  M: [260, 402, 918, 1060],
  W: [265, 319, 1001, 1055],
  A: [265, 319, 1001, 1055],
  D: [260, 402, 918, 1060],
};

type Pt = [number, number];

function rounded(points: Pt[], cut = 11): string {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const l1 = Math.hypot(x - px, y - py);
    const l2 = Math.hypot(nx - x, ny - y);
    const a: Pt = [x - ((x - px) / l1) * cut, y - ((y - py) / l1) * cut];
    const b: Pt = [x + ((nx - x) / l2) * cut, y + ((ny - y) / l2) * cut];
    d += ` L${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${x} ${y} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

export function linePath(l: LineId): string {
  const b = BUNDLE_Y[l];
  const t = TRACK_Y[l];
  const [s0, s1, s2, s3] = BENDS[l];
  return rounded([
    [X0, b],
    [s0, b],
    [s1, t],
    [s2, t],
    [s3, b],
    [X1, b],
  ]);
}

export type StationKind = "trunk" | "stop" | "change" | "project";
export type LabelPos = "above" | "below" | "right" | "left" | "tag-above" | "tag-left";

export interface Station {
  id: string;
  x: number;
  lines: LineId[];
  kind: StationKind;
  label: LabelPos;
}

export const ALL: LineId[] = ["M", "W", "A", "D"];

export const STATIONS: Station[] = [
  { id: "discovery", x: 40, lines: ALL, kind: "trunk", label: "above" },
  { id: "design", x: 170, lines: ALL, kind: "trunk", label: "above" },
  { id: "interface", x: 380, lines: ["W"], kind: "stop", label: "below" },
  { id: "docs", x: 400, lines: ["A"], kind: "stop", label: "above" },
  { id: "collect", x: 460, lines: ["D"], kind: "stop", label: "below" },
  { id: "screens", x: 470, lines: ["M"], kind: "stop", label: "above" },
  { id: "database", x: 520, lines: ["W", "A"], kind: "change", label: "right" },
  { id: "clean", x: 570, lines: ["D"], kind: "stop", label: "below" },
  { id: "ios", x: 610, lines: ["M"], kind: "stop", label: "above" },
  { id: "agents", x: 620, lines: ["A"], kind: "stop", label: "above" },
  { id: "shop", x: 650, lines: ["W"], kind: "project", label: "tag-above" },
  { id: "structured", x: 720, lines: ["A", "D"], kind: "change", label: "left" },
  { id: "api", x: 760, lines: ["M", "W"], kind: "change", label: "right" },
  { id: "reports", x: 800, lines: ["D"], kind: "stop", label: "below" },
  { id: "dsa", x: 880, lines: ["W", "A", "D"], kind: "project", label: "tag-left" },
  { id: "launch", x: 1130, lines: ALL, kind: "trunk", label: "above" },
  { id: "support", x: 1240, lines: ALL, kind: "trunk", label: "above" },
];

export const stationById = (id: string) => STATIONS.find((s) => s.id === id)!;

/** Order of rows in the vertical (mobile) stopping-pattern diagram. */
export const ROW_ORDER = [
  "discovery",
  "design",
  "screens",
  "interface",
  "docs",
  "collect",
  "ios",
  "clean",
  "database",
  "agents",
  "shop",
  "structured",
  "api",
  "reports",
  "dsa",
  "launch",
  "support",
];

/** Rows shown in the services diagram: the build section, Design to Launch. */
export const BUILD_ROWS = ROW_ORDER.filter((id) => id !== "discovery" && id !== "support");

/** The stops a single line makes, in map order (trunk ends trimmed to Design and Launch). */
export function stopsForLine(l: LineId) {
  return STATIONS.filter(
    (s) => s.lines.includes(l) && s.id !== "discovery" && s.id !== "support",
  );
}

/** Project station id for each case study id */
export const PROJECT_STATION: Record<string, string> = {
  "dsa-tracker": "dsa",
  ecommerce: "shop",
};
