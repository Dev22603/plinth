export function ArrowOut({ className }: { className?: string }) {
  return (
    <svg className={`icon ${className ?? ""}`} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={`icon ${className ?? ""}`} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/** Logo mark: two layers on a red plinth, in the same isometric as the page drawings. */
export function Mark({ className }: { className?: string }) {
  const slab = (cy: number, t: number, a: number, cls: string) => {
    const b = a / 2;
    return (
      <g className={cls}>
        <path className="f-left" d={`M${-a} ${cy}L0 ${cy + b}L0 ${cy + b + t}L${-a} ${cy + t}Z`} />
        <path className="f-right" d={`M0 ${cy + b}L${a} ${cy}L${a} ${cy + t}L0 ${cy + b + t}Z`} />
        <path className="f-top" d={`M0 ${cy - b}L${a} ${cy}L0 ${cy + b}L${-a} ${cy}Z`} />
      </g>
    );
  };
  return (
    <svg className={`mark ${className ?? ""}`} viewBox="-15 -14 30 30" aria-hidden="true" focusable="false">
      {slab(4, 6, 13, "part part--lit")}
      {slab(-3, 3.5, 10, "part part--solid")}
      {slab(-9, 3.5, 10, "part part--solid")}
    </svg>
  );
}
