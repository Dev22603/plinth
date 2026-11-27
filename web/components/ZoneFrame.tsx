// A drawing-sheet border with zone markers (1–n across, A–n down), as on any engineering sheet.
const LETTERS = "ABCDEFGH";

export default function ZoneFrame({
  cols = 8,
  rows = 4,
  children,
  className = "",
}: {
  cols?: number;
  rows?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const nums = Array.from({ length: cols }, (_, i) => String(i + 1));
  const lets = Array.from({ length: rows }, (_, i) => LETTERS[i]);
  return (
    <div className={`zf ${className}`}>
      <div className="zf-band zf-top" aria-hidden="true">{nums.map((n) => <span key={n}>{n}</span>)}</div>
      <div className="zf-band zf-left" aria-hidden="true">{lets.map((l) => <span key={l}>{l}</span>)}</div>
      <div className="zf-inner">{children}</div>
      <div className="zf-band zf-right" aria-hidden="true">{lets.map((l) => <span key={l}>{l}</span>)}</div>
      <div className="zf-band zf-bottom" aria-hidden="true">{nums.map((n) => <span key={n}>{n}</span>)}</div>
    </div>
  );
}
