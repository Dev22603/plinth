// The Plinth mark: a block standing on a two-course base, drawn in elevation.
export default function Mark({ title }: { title?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <rect x="11" y="4.5" width="10" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="5.5" y="16.5" width="21" height="3.5" fill="currentColor" />
      <rect x="3.5" y="20" width="25" height="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 27.5 L10 20 M11.5 27.5 L15.5 20 M17 27.5 L21 20 M22.5 27.5 L26.5 20" stroke="currentColor" strokeWidth=".8" />
    </svg>
  );
}
