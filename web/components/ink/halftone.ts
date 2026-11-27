// Halftone helpers: dot screens computed at render time (server side), emitted as one SVG path.

const r2 = (n: number) => Math.round(n * 100) / 100;

function circle(x: number, y: number, r: number) {
  return `M${r2(x - r)} ${r2(y)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0`;
}

/**
 * Dots on a 45-degree screen (every other row shifted half a cell) inside a box.
 * `tone(x, y)` returns ink coverage 0..1 for that point; dot area follows coverage.
 */
export function halftonePath(
  box: { x: number; y: number; w: number; h: number },
  cell: number,
  tone: (x: number, y: number) => number,
) {
  const parts: string[] = [];
  const rows = Math.ceil(box.h / cell) + 1;
  const cols = Math.ceil(box.w / cell) + 1;
  for (let j = 0; j < rows; j++) {
    const y = box.y + j * cell;
    const shift = j % 2 ? cell / 2 : 0;
    for (let i = 0; i < cols; i++) {
      const x = box.x + i * cell + shift;
      const t = Math.max(0, Math.min(1, tone(x, y)));
      if (t < 0.03) continue;
      // area coverage t of a cell -> radius; cap so neighbours just touch
      const r = Math.min(cell * 0.62, Math.sqrt((t * cell * cell) / Math.PI));
      parts.push(circle(x, y, r));
    }
  }
  return parts.join("");
}
