// 1-bit CSS backgrounds, generated from the same Bayer matrix the hero shader uses.
import { bayer8, INK, PAPER } from "./plinth-scene";

const enc = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/**
 * A vertical ordered-dither ramp, 8 cells wide (tiles on x).
 * from/to are coverage of `ink` (0..1) at the top and bottom rows.
 */
export function ramp(rows: number, from = 0, to = 1, px = 2, ink = INK) {
  let rects = "";
  for (let y = 0; y < rows; y++) {
    const level = from + ((to - from) * (y + 0.5)) / rows;
    for (let x = 0; x < 8; x++)
      if (bayer8(x, y) < level) rects += `<rect x="${x * px}" y="${y * px}" width="${px}" height="${px}"/>`;
  }
  return enc(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${8 * px}" height="${rows * px}" shape-rendering="crispEdges"><g fill="${ink}">${rects}</g></svg>`,
  );
}

/** a flat ordered-dither tile at one coverage level (0..1) */
export function tone(level: number, px = 2, ink = INK) {
  let rects = "";
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++)
      if (bayer8(x, y) < level) rects += `<rect x="${x * px}" y="${y * px}" width="${px}" height="${px}"/>`;
  return enc(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${8 * px}" height="${8 * px}" shape-rendering="crispEdges"><g fill="${ink}">${rects}</g></svg>`,
  );
}

export { INK, PAPER };
