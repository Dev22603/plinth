import { ImageResponse } from "next/og";
import { hero, meta, services } from "../lib/data";

export const alt = `${meta.siteName}: ${hero.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINES = [
  { l: "M", c: "#0B7A3E", t: "#fff" },
  { l: "W", c: "#1D4FB8", t: "#fff" },
  { l: "A", c: "#D6291F", t: "#fff" },
  { l: "D", c: "#F2B705", t: "#141414" },
];
const nameOf = Object.fromEntries(services.map((s) => [s.letter, s.short]));

// The share card is the station sign: black panel, white rule, the offer,
// the four lines it serves, and the line bundle running into a terminus.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#141414",
          color: "#F6F6F3",
          padding: "28px 0 0",
        }}
      >
        <div style={{ display: "flex", height: 4, background: "#F6F6F3" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "44px 72px 0", flexGrow: 1 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            {meta.siteName}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            {hero.title}
          </div>
          <div style={{ display: "flex", gap: 28, marginTop: 44 }}>
            {LINES.map((x) => (
              <div key={x.l} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26 }}>
                <div
                  style={{
                    display: "flex",
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    background: x.c,
                    color: x.t,
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  {x.l}
                </div>
                {nameOf[x.l]}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, gap: 4 }}>
            {LINES.map((x) => (
              <div key={x.l} style={{ display: "flex", height: 8, background: x.c }} />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              width: 34,
              height: 58,
              marginLeft: -17,
              marginRight: 72,
              borderRadius: 17,
              background: "#141414",
              border: "5px solid #F6F6F3",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
