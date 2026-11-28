import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero, meta } from "../lib/data";

export const alt = `${meta.siteName}: ${meta.ogLine} Web platforms, Flutter apps, data pipelines and AI features, from Red Deer and Edmonton.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F7F6F1";
const PINK = "#FF48B0";
const BLUE = "#0078BF";
const OVER = "#002284";
const DEEP = "#001F7A";

// The share card is the hero, printed: headline in two inks with the overprint on top, standing on the pink plinth.
export default async function OpengraphImage() {
  const dir = join(process.cwd(), "app", "fonts");
  const [mattone, apfel] = await Promise.all([
    readFile(join(dir, "Mattone-Black.woff")),
    readFile(join(dir, "Apfel-Fett.woff")),
  ]);

  const FS = 104;
  const layer = (color: string, dx: number, dy: number) => (
    <div style={{ position: "absolute", left: dx, top: dy, display: "flex", flexDirection: "column", color }}>
      {hero.lines.map((l) => (
        <div key={l} style={{ display: "flex" }}>
          {l}
        </div>
      ))}
    </div>
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, fontFamily: "Apfel" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "40px 64px 0",
            color: DEEP,
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Mattone", fontSize: 34, color: OVER }}>Plinth</div>
          <div style={{ display: "flex" }}>Red Deer & Edmonton, Alberta</div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "flex-end", padding: "0 64px 34px" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              width: 1072,
              height: Math.round(hero.lines.length * 0.92 * FS),
              fontFamily: "Mattone",
              fontSize: FS,
              lineHeight: 0.92,
              letterSpacing: "-1.5px",
            }}
          >
            {layer(PINK, 4, -3)}
            {layer(BLUE, -3, 2)}
            {layer(OVER, 0, 0)}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            height: 150,
            alignItems: "center",
            padding: "0 64px",
            background: PINK,
            color: DEEP,
            fontSize: 30,
          }}
        >
          Web platforms · Flutter apps · Data pipelines · AI features
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mattone", data: mattone, weight: 900, style: "normal" },
        { name: "Apfel", data: apfel, weight: 700, style: "normal" },
      ],
    },
  );
}
