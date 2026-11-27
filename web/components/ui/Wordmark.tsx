// The name standing on its base: the word, and a plinth slightly wider than it.
export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`wordmark${className ? ` ${className}` : ""}`}>
      <span className="wordmark-word">Plinth</span>
      <span className="wordmark-base" aria-hidden="true" />
    </span>
  );
}
