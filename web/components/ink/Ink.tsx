import type { ElementType, ReactNode, CSSProperties, Ref } from "react";

type InkProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Live overprint: Pink drum multiplied over the Blue key (hero only). */
  live?: boolean;
  /** One drum only, in the overprint ink (for type sitting on the pink flood). */
  solo?: boolean;
  /** No ink-grain mask (for small sizes, where grain turns to speckle). */
  fine?: boolean;
  id?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
};

/**
 * Display type printed with two drums.
 * - `live`: the Blue key carries the text and the Pink drum is multiplied on top a hair
 *   out of register (true overprint; reserved for the hero so the cursor can turn the knob).
 * - default ("baked"): the same look without blending. Pink and Blue copies sit underneath,
 *   shifted apart, and the overprint colour prints on top, so only the fringes show.
 */
export function Ink({ as: Tag = "span", className = "", children, live = false, solo = false, fine = false, id, style, ref }: InkProps) {
  const mode = live ? "ink--live" : solo ? "ink--solo" : "ink--baked";
  const cls = `ink ${mode}${fine ? " ink--fine" : ""} ${className}`.trim();
  if (live) {
    return (
      <Tag ref={ref} id={id} style={style} className={cls}>
        <span className="ink__k">{children}</span>
        <span className="ink__p" aria-hidden="true">
          {children}
        </span>
      </Tag>
    );
  }
  if (solo) {
    return (
      <Tag ref={ref} id={id} style={style} className={cls}>
        <span className="ink__k">{children}</span>
      </Tag>
    );
  }
  return (
    <Tag ref={ref} id={id} style={style} className={cls}>
      <span className="ink__p" aria-hidden="true">
        {children}
      </span>
      <span className="ink__b" aria-hidden="true">
        {children}
      </span>
      <span className="ink__k">{children}</span>
    </Tag>
  );
}

/** Paper letters reversed out of a two-ink flood, with the fringes a riso leaves. */
export function Knock({ as: Tag = "span", className = "", children, id }: InkProps) {
  return (
    <Tag id={id} className={`knock ${className}`.trim()}>
      <span className="knock__p" aria-hidden="true">
        {children}
      </span>
      <span className="knock__b" aria-hidden="true">
        {children}
      </span>
      <span className="knock__t">{children}</span>
    </Tag>
  );
}

export function CropMarks() {
  return (
    <div className="crops" aria-hidden="true">
      <span className="crop crop--tl" />
      <span className="crop crop--tr" />
      <span className="crop crop--bl" />
      <span className="crop crop--br" />
    </div>
  );
}

/**
 * Two overlapping shapes printed in two inks, with the overlap in the overprint colour.
 * The overlap is drawn exactly (pink shape clipped to the blue shape), so nothing blends.
 */
export function Overprint({
  id,
  viewBox,
  d,
  shift = [2.5, -1.8],
  className,
}: {
  id: string;
  viewBox: string;
  d: string;
  shift?: [number, number];
  className?: string;
}) {
  const t = `translate(${shift[0]} ${shift[1]})`;
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill="var(--blue)" />
      <path d={d} fill="var(--pink)" transform={t} />
      <g clipPath={`url(#${id})`}>
        <path d={d} fill="var(--over)" transform={t} />
      </g>
    </svg>
  );
}
