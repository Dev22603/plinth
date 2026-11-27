import type { ReactNode } from "react";
import type { LineId } from "../lib/network";
import { services } from "../lib/data";

const NAME: Record<string, string> = Object.fromEntries(
  services.map((s) => [s.letter, s.label]),
);

/** Round line bullet, as on a platform sign. */
export function Bullet({
  line,
  size = "md",
  decorative = false,
}: {
  line: LineId | string;
  size?: "sm" | "md" | "lg" | "xl";
  decorative?: boolean;
}) {
  return (
    <span
      className={`bullet bullet--${size}`}
      data-line={line}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${NAME[line]} line`}
      aria-hidden={decorative || undefined}
    >
      {line}
    </span>
  );
}

const ROT = { right: 0, down: 90, left: 180, up: 270, "up-right": -45, "down-right": 45 } as const;

/** Wayfinding arrow: 45° head, shaft and arms the same weight. */
export function Arrow({ dir = "right", className }: { dir?: keyof typeof ROT; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <polygon
        transform={`rotate(${ROT[dir]} 12 12)`}
        points="3,10.4 15.2,10.4 10.3,5.5 12.6,3.2 21.4,12 12.6,20.8 10.3,18.5 15.2,13.6 3,13.6"
        fill="currentColor"
      />
    </svg>
  );
}

/** Plinth mark: a station capsule on the four service lines. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 28" className={className} aria-hidden="true" focusable="false">
      <rect x="0" y="7" width="30" height="2.6" fill="var(--line-m)" />
      <rect x="0" y="11.5" width="30" height="2.6" fill="var(--line-w)" />
      <rect x="0" y="16" width="30" height="2.6" fill="var(--line-a)" />
      <rect x="0" y="20.5" width="30" height="2.6" fill="var(--line-d)" />
      <rect x="9.25" y="2.25" width="11.5" height="25.5" rx="5.75" fill="var(--sign)" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

/** Section heading set as an overhead sign: arrow tile, legend, optional line bullets. */
export function SignHeading({
  id,
  children,
  lines,
  dir = "down",
}: {
  id?: string;
  children: ReactNode;
  lines?: string[];
  dir?: keyof typeof ROT;
}) {
  return (
    <div className="sign">
      <span className="sign__tile">
        <Arrow dir={dir} />
      </span>
      <h2 className="sign__text" id={id}>
        {children}
      </h2>
      {lines && lines.length > 0 && (
        <span className="sign__lines">
          {lines.map((l) => (
            <Bullet key={l} line={l} size="md" />
          ))}
        </span>
      )}
    </div>
  );
}

/** A button styled as a directional sign: arrow tile + legend. */
export function SignLink({
  href,
  children,
  tone = "light",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`signlink signlink--${tone} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="signlink__tile">
        <Arrow dir="right" />
      </span>
      <span className="signlink__text">{children}</span>
    </a>
  );
}
