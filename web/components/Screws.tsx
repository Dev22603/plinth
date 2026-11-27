import type { CSSProperties } from "react";

/** Four countersunk screws at the corners of a panel. Slot angles are fixed so every render matches. */
export default function Screws({ open = false }: { open?: boolean }) {
  return (
    <>
      {[18, 62, -35, 104].map((deg, i) => (
        <span
          key={i}
          className={`screw screw--${i}${open ? " screw--open" : ""}`}
          style={{ "--r": `${deg}deg` } as CSSProperties}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
