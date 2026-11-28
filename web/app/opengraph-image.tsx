import { ImageResponse } from "next/og";
import { hero, meta, services } from "../lib/data";

export const alt = meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card is the faceplate: offer line printed on warm aluminium, the module legend, the dark plinth below.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#bdb9b0" }}>
        <div style={{ flex: 1, display: "flex", padding: "22px 22px 0" }}>
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "#e4e2dc",
              borderRadius: "26px 26px 0 0",
              padding: "52px 64px 44px",
              color: "#171716",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <rect x="7" y="2" width="10" height="12" rx="1.5" fill="#171716" />
                  <rect x="2" y="16.5" width="20" height="5.5" rx="1.2" fill="#171716" />
                </svg>
                <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.5 }}>plinth</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: "#403e3a" }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: "#f25a1e" }} />
                AI MODULE ON
              </div>
            </div>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 980 }}>
              {hero.title}
            </div>
            <div style={{ display: "flex", borderTop: "2px solid #c7c3bb", paddingTop: 22 }}>
              {services.map((s, i) => (
                <div
                  key={s.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    gap: 8,
                    paddingLeft: i === 0 ? 0 : 20,
                    borderLeft: i === 0 ? "none" : "1px solid #c7c3bb",
                  }}
                >
                  <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 3 }}>{s.knob}</div>
                  <div style={{ fontSize: 26 }}>{s.legend}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            height: 92,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 86px",
            background: "#2a2927",
            borderTop: "14px solid #3f3d3a",
            color: "#e4e2dc",
            fontSize: 24,
          }}
        >
          <div style={{ display: "flex" }}>Red Deer · Edmonton · Remote</div>
          <div style={{ display: "flex", color: "#cfcbc2" }}>plinth.agency</div>
        </div>
      </div>
    ),
    size,
  );
}
