import type { NeedId } from "../lib/data";

// One stroke family for the four kinds of work. Drawn on a 24px grid, 1.5px strokes.
const PATHS: Record<NeedId, React.ReactNode> = {
  mobile: (
    <>
      <rect x="6.75" y="2.75" width="10.5" height="18.5" rx="2.25" />
      <path d="M10.5 18h3" />
      <path d="M6.75 6h10.5" />
    </>
  ),
  web: (
    <>
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2" />
      <path d="M2.75 9h18.5" />
      <path d="M5.5 6.9h.5M7.75 6.9h.5" />
      <path d="M6 12.5h5M6 15.5h3" />
      <rect x="13.5" y="12" width="4.5" height="4" rx=".5" />
    </>
  ),
  data: (
    <>
      <path d="M2.75 5.5c5.5 0 5.5 6.5 11 6.5" />
      <path d="M2.75 18.5c5.5 0 5.5-6.5 11-6.5" />
      <path d="M2.75 12h11" />
      <rect x="15.25" y="7.75" width="6" height="8.5" rx="1" />
      <path d="M15.25 10.5h6M15.25 13.5h6" />
    </>
  ),
  ai: (
    <>
      <path d="M3.75 2.75h7.5l3 3v15.5H3.75z" />
      <path d="M11.25 2.75v3h3" />
      <path d="M6.5 10h5M6.5 13h5M6.5 16h3" />
      <path d="M14.25 13h3.5a2.5 2.5 0 0 0 2.5-2.5V7.5" />
      <path d="M18.25 9.25l2-2 2 2" />
    </>
  ),
};

export default function Pictogram({ id, size = 24, className }: { id: NeedId; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[id]}
    </svg>
  );
}

export function PlinthMark({ size = 22 }: { size?: number }) {
  // The mark: an object standing on a stepped base.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="2" width="6" height="9" rx="1" fill="currentColor" />
      <rect x="5" y="13" width="14" height="3.5" fill="currentColor" />
      <rect x="2" y="18" width="20" height="4" fill="currentColor" />
    </svg>
  );
}
