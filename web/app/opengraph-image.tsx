import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, drawing } from "../lib/data";

// Social card: the offer line on drafting film, with the plinth drawn in section beside it.
export const alt = `Plinth: ${hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FILM = "#EEF1EF";
const INK = "#15202B";
const LINE = "#1D4F91";
const RED = "#C8361F";

export default async function Image() {
  const [display, body] = await Promise.all([
    readFile(join(process.cwd(), "assets/og/BarlowCondensed-SemiBold.ttf")),
    readFile(join(process.cwd(), "assets/og/Barlow-Medium.ttf")),
  ]);

  const label = { fontFamily: "Barlow", fontSize: 15, letterSpacing: 2, color: LINE, textTransform: "uppercase" as const };

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: FILM, padding: 28 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", border: `2px solid ${INK}` }}>
          <div style={{ flex: 1, display: "flex" }}>
            <div style={{ width: 660, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "40px 44px 36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <svg width="44" height="44" viewBox="0 0 32 32">
                  <rect x="11" y="4.5" width="10" height="12" fill="none" stroke={INK} strokeWidth="1.6" />
                  <rect x="5.5" y="16.5" width="21" height="3.5" fill={INK} />
                  <rect x="3.5" y="20" width="25" height="7.5" fill="none" stroke={INK} strokeWidth="1.6" />
                  <path d="M6 27.5 L10 20 M11.5 27.5 L15.5 20 M17 27.5 L21 20 M22.5 27.5 L26.5 20" stroke={INK} strokeWidth=".8" />
                </svg>
                <div style={{ fontFamily: "Barlow Condensed", fontSize: 46, color: INK }}>Plinth</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ fontFamily: "Barlow Condensed", fontSize: 70, lineHeight: 1, color: INK }}>{hero.headline}</div>
                <div style={{ width: 120, height: 5, background: RED }} />
              </div>
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", borderLeft: `1px solid ${INK}` }}>
              <svg width="430" height="330" viewBox="130 70 500 384">
                <g fill="none" stroke={INK}>
                  <rect x="196" y="138" width="244" height="162" strokeWidth="3" />
                  <path d="M196 156 H440 M246 156 V300 M258 206 H428 M258 238 H428 M258 270 H428" strokeWidth="1.2" />
                  <rect x="470" y="166" width="72" height="134" rx="10" strokeWidth="3" />
                  <path d="M483 214 H529 M483 236 H529 M483 258 H515" strokeWidth="1.2" />
                  <rect x="186" y="309" width="368" height="59" strokeWidth="3" />
                  <rect x="150" y="368" width="440" height="72" strokeWidth="3" />
                  <rect x="404" y="320" width="124" height="36" strokeWidth="1.8" />
                </g>
                <rect x="170" y="300" width="400" height="9" fill={INK} />
                <path d="M110 440 H630" stroke={INK} strokeWidth="3" />
                <path d="M196 96 H542 M196 86 V106 M542 86 V106" stroke={LINE} strokeWidth="1.4" fill="none" />
                <circle cx="606" cy="338" r="15" fill={FILM} stroke={RED} strokeWidth="2" />
                <path d="M590 338 H528" stroke={RED} strokeWidth="1.4" />
              </svg>
            </div>
          </div>
          <div style={{ display: "flex", borderTop: `2px solid ${INK}`, height: 86 }}>
            {[
              ["Drawing", drawing.title],
              ["Site", drawing.site],
              ["Scale", drawing.scale],
            ].map(([k, v], i) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 4,
                  padding: "0 22px",
                  flex: i === 2 ? 0.5 : 1,
                  borderLeft: i ? `1px solid ${INK}` : "none",
                }}
              >
                <div style={label}>{k}</div>
                <div style={{ fontFamily: "Barlow Condensed", fontSize: 28, color: INK }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: display, weight: 600, style: "normal" },
        { name: "Barlow", data: body, weight: 500, style: "normal" },
      ],
    }
  );
}
