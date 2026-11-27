// A plinth: one block standing on a wider base.
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 22" aria-hidden="true">
      <rect x="8" y="0" width="12" height="13" fill="currentColor" />
      <rect x="0" y="16" width="28" height="6" fill="currentColor" />
    </svg>
  );
}
