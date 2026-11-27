// Wayfinding arrows, drawn like museum signage: square ends, one stroke weight.
const PATHS = {
  down: "M12 3.5v16M5 12.5l7 7 7-7",
  right: "M3.5 12h16M12.5 5l7 7-7 7",
  out: "M7 17L17 7M8.5 7H17v8.5",
};

export default function Arrow({ dir = "right", className }: { dir?: keyof typeof PATHS; className?: string }) {
  return (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[dir]} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="square" />
    </svg>
  );
}
