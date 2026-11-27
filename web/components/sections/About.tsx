import { about, socialLinks } from "../../lib/data";
import { bayer8 } from "../../lib/plinth-scene";

// Alberta, rasterised to a 1-bit cell grid at build time (lon, lat; BC border approximated along the divide).
const ALBERTA: [number, number][] = [
  [-120, 60], [-110, 60], [-110, 49], [-114.07, 49], [-114.45, 49.3], [-114.7, 49.63], [-114.68, 50.05],
  [-115.05, 50.6], [-115.6, 50.95], [-116.29, 51.45], [-116.9, 51.78], [-117.32, 52.17], [-117.8, 52.47],
  [-118.47, 52.89], [-118.85, 53.17], [-119.4, 53.55], [-120, 53.8],
];
const CITIES = [
  { name: "Edmonton", lon: -113.49, lat: 53.55 },
  { name: "Red Deer", lon: -113.81, lat: 52.27 },
];
const PER_DEG = 9;
const KX = Math.cos((54.5 * Math.PI) / 180);
const CELL = 6;
const COLS = Math.ceil(10 * KX * PER_DEG) + 2;
const ROWS = 11 * PER_DEG + 2;
const toCell = (lon: number, lat: number) => [Math.round((lon + 120) * KX * PER_DEG) + 1, Math.round((60 - lat) * PER_DEG) + 1] as const;

function inside(x: number, y: number) {
  // point in polygon, in cell space
  const pts = ALBERTA.map(([lo, la]) => [(lo + 120) * KX * PER_DEG + 1, (60 - la) * PER_DEG + 1]);
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

function buildMap() {
  const grid: boolean[][] = Array.from({ length: ROWS }, (_, y) => Array.from({ length: COLS }, (_, x) => inside(x + 0.5, y + 0.5)));
  const ink: boolean[][] = grid.map((row, y) =>
    row.map((v, x) => {
      if (!v) return false;
      const edge = !grid[y - 1]?.[x] || !grid[y + 1]?.[x] || !row[x - 1] || !row[x + 1];
      return edge || bayer8(x, y) < 0.08;
    }),
  );
  // Highway 2 between the two cities
  const [ax, ay] = toCell(CITIES[0].lon, CITIES[0].lat);
  const [bx, by] = toCell(CITIES[1].lon, CITIES[1].lat);
  const steps = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
  for (let i = 0; i <= steps; i++) {
    const x = Math.round(ax + ((bx - ax) * i) / steps), y = Math.round(ay + ((by - ay) * i) / steps);
    ink[y][x] = true;
    if (ink[y][x + 1] !== undefined) ink[y][x + 1] = false;
    if (ink[y][x - 1] !== undefined) ink[y][x - 1] = false;
  }
  for (const c of CITIES) {
    const [cx, cy] = toCell(c.lon, c.lat);
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) ink[cy + dy][cx + dx] = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
  }
  // merge horizontal runs into rects
  let rects = "";
  ink.forEach((row, y) => {
    let x = 0;
    while (x < COLS) {
      if (!row[x]) { x++; continue; }
      let e = x;
      while (e < COLS && row[e]) e++;
      rects += `M${x * CELL} ${y * CELL}h${(e - x) * CELL}v${CELL}h-${(e - x) * CELL}z`;
      x = e;
    }
  });
  return rects;
}

const PATH = buildMap();

export default function About() {
  const linkedin = socialLinks.find((s) => s.platform === "LinkedIn");
  const W = COLS * CELL, H = ROWS * CELL;
  const [ex, ey] = toCell(CITIES[0].lon, CITIES[0].lat);
  const [rx, ry] = toCell(CITIES[1].lon, CITIES[1].lat);
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2 id="about-title">{about.heading}</h2>
          {about.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <dl className="facts">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          {linkedin && (
            <p>
              <a className="link" href={linkedin.href} target="_blank" rel="noopener noreferrer">
                The founder on LinkedIn
              </a>
            </p>
          )}
        </div>
        <svg
          className="map"
          viewBox={`0 0 ${W + 140} ${H}`}
          width={W + 140}
          height={H}
          role="img"
          aria-label="Map of Alberta marking Edmonton and Red Deer, about 150 km apart on Highway 2."
          shapeRendering="crispEdges"
        >
          <path d={PATH} fill="currentColor" />
          {[[ex, ey], [rx, ry]].map(([cx, cy]) => (
            <rect key={cy} x={(cx + 3) * CELL} y={cy * CELL + CELL / 2 - 1} width={W + 6 - (cx + 3) * CELL} height={2} fill="currentColor" />
          ))}
          <text x={W + 12} y={ey * CELL + CELL / 2 + 5}>Edmonton</text>
          <text x={W + 12} y={ry * CELL + CELL / 2 + 5}>Red Deer</text>
          <text className="map-small" x={W + 12} y={((ey + ry) / 2) * CELL + CELL / 2 + 5}>≈150 km, Hwy 2</text>
        </svg>
      </div>
    </section>
  );
}
