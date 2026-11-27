import { services, networkCopy } from "../../lib/data";
import { LINE_ORDER, stopsForLine, type LineId } from "../../lib/network";
import { Bullet, SignHeading } from "../Signage";

const names = networkCopy.stations as Record<string, string>;

function Strip({ line, label }: { line: LineId; label: string }) {
  const stops = stopsForLine(line);
  return (
    <ol className="strip" aria-label={`Stops on the ${label} line`} style={{ "--n": stops.length } as React.CSSProperties}>
      {stops.map((st) => {
        const others = LINE_ORDER.filter((l) => l !== line && st.lines.includes(l));
        const isEnd = st.kind === "trunk";
        return (
          <li key={st.id} className={`strip__stop strip__stop--${st.kind}`}>
            <span className="strip__marker" aria-hidden="true" />
            <span className="strip__name">
              {st.kind === "project" ? <span className="strip__tag">{names[st.id]}</span> : names[st.id]}
            </span>
            {!isEnd && others.length > 0 && (
              <span className="strip__change">
                {st.kind === "change" ? networkCopy.changeFor : networkCopy.alsoOn}
                {others.map((o) => (
                  <Bullet key={o} line={o} size="sm" />
                ))}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default function Lines() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <SignHeading id="services-title" lines={services.map((s) => s.letter)}>
          {networkCopy.servicesTitle}
        </SignHeading>
        <div className="lines">
          {services.map((s) => (
            <article key={s.id} className="line" id={`line-${s.letter}`} data-line={s.letter}>
              <header className="line__head">
                <Bullet line={s.letter} size="xl" decorative />
                <h3>{s.label}</h3>
              </header>
              <div className="line__copy">
                <p className="line__statement">{s.heading}</p>
                <p className="line__body">{s.body}</p>
              </div>
              <Strip line={s.letter as LineId} label={s.label} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
