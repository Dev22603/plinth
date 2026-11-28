import { ImageResponse } from "next/og";

export const alt = "Plinth: custom software and AI features for Alberta businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#141414";
const GROUND = "#E9E9E4";
const PAPER = "#FFFFFF";
const GRAPHITE = "#55574F";
const MARKER = "#FFE14D";

// A draft sheet on the desk, with the offer as its title and the highlighter on the AI part.
export default function OpengraphImage() {
  const words: { t: string; mark?: boolean }[] = [
    { t: "Custom" }, { t: "software" }, { t: "and" }, { t: "AI features", mark: true },
    { t: "for" }, { t: "Alberta" }, { t: "businesses." },
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: GROUND, padding: "64px 80px 0" }}>
        <div style={{ display: "flex", flexDirection: "column", width: "100%", background: PAPER, border: `1px solid #B9B9B1`, padding: "44px 56px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: INK }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 700 }}>
              <svg width="30" height="30" viewBox="0 0 24 24">
                <rect x="9" y="2" width="6" height="9" rx="1" fill={INK} />
                <rect x="5" y="13" width="14" height="3.5" fill={INK} />
                <rect x="2" y="18" width="20" height="4" fill={INK} />
              </svg>
              Plinth
            </div>
            <div style={{ display: "flex", color: GRAPHITE }}>Draft scope</div>
          </div>
          <div style={{ display: "flex", height: 3, background: INK, marginTop: 26 }} />
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 44, fontSize: 76, lineHeight: 1.1, color: INK, letterSpacing: -1.5 }}>
            {words.map((w, i) => (
              <span key={i} style={{ display: "flex", marginRight: 20, padding: w.mark ? "0 8px" : 0, marginLeft: w.mark ? -8 : 0, background: w.mark ? MARKER : "transparent" }}>
                {w.t}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 28, color: GRAPHITE }}>
            Web platforms, Flutter apps, data pipelines and AI. Red Deer and Edmonton.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
