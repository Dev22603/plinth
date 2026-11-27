// One drawn icon, one stroke weight. Used where a link leaves the page (the Google Form).
export function OutArrow({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      className="icon"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}
