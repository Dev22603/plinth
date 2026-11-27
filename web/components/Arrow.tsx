// A drafting arrow: hairline shaft with a slim filled head (3:1), used on primary actions only.
export default function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 22 10" aria-hidden="true">
      <path d="M0 5 H15" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 1.6 L22 5 L13 8.4 Z" fill="currentColor" />
    </svg>
  );
}
