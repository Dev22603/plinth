// The Plinth mark: one block standing on a base. Drawn geometry, no illustration.
export default function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 34 34" aria-hidden="true" focusable="false">
      <rect x="9.5" y="4.5" width="15" height="14" rx="3.2" fill="#ff90e8" stroke="#0e0e0e" strokeWidth="2.6" />
      <rect x="3" y="21" width="28" height="9.5" rx="2" fill="#0e0e0e" />
    </svg>
  );
}

export function ArrowOut() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M5 3h8v8M13 3 3.5 12.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
