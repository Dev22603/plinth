import type { ElementType, ReactNode, CSSProperties, Ref } from "react";

type InkProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  solo?: boolean;
  id?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
};

/**
 * Display type printed with two drums. The Blue key layer carries the real text;
 * the Pink layer is a decorative duplicate, multiplied on top a hair out of register.
 * `solo` prints the Blue drum only (multiplied), for use on a pink flood.
 */
export function Ink({ as: Tag = "span", className = "", children, solo = false, id, style, ref }: InkProps) {
  return (
    <Tag ref={ref} id={id} style={style} className={`ink${solo ? " ink--solo" : ""} ${className}`.trim()}>
      <span className="ink__k">{children}</span>
      {!solo && (
        <span className="ink__p" aria-hidden="true">
          {children}
        </span>
      )}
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
