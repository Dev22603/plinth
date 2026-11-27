/** The Plinth mark: cap, die, base, on a 11x9 pixel grid. */
export default function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 9) / 11} viewBox="0 0 11 9" shapeRendering="crispEdges" aria-hidden="true" className="mark">
      <rect x="1" y="0" width="9" height="2" fill="currentColor" />
      <rect x="2" y="2" width="7" height="5" fill="currentColor" />
      <rect x="0" y="7" width="11" height="2" fill="currentColor" />
    </svg>
  );
}
