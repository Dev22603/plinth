/** The mark is the name: a block standing on a wider base. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="wordmark-mark">
        <rect x="7" y="2" width="10" height="12" rx="1.5" fill="currentColor" />
        <rect x="2" y="16.5" width="20" height="5.5" rx="1.2" fill="currentColor" />
      </svg>
      <span className="wordmark-text">plinth</span>
    </span>
  );
}
