import { services, networkCopy } from "../../lib/data";
import { BUILD_ROWS, LINE_ORDER, STATIONS, stopsForLine, type LineId } from "../../lib/network";
import StopDiagram from "../StopDiagram";
import { Bullet, SignHeading } from "../Signage";
import AiJob from "./AiJob";

const names = networkCopy.stations as Record<string, string>;
const notes = networkCopy.notes as Record<string, string>;
const byLetter = Object.fromEntries(services.map((s) => [s.letter, s]));

/** Interchanges on a line: where it shares a real part of the system with another line. */
function changesFor(line: LineId) {
  return STATIONS.filter((s) => s.kind === "change" && s.lines.includes(line)).map((s) => ({
    id: s.id,
    others: LINE_ORDER.filter((l) => l !== line && s.lines.includes(l)),
  }));
}

export default function Lines() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <SignHeading id="services-title" lines={LINE_ORDER}>
          {networkCopy.servicesTitle}
        </SignHeading>
        <p className="section__intro">{networkCopy.servicesIntro}</p>
        <div className="svcs">
          <div className="svcs__list">
            {LINE_ORDER.map((l) => {
              const s = byLetter[l];
              const stops = stopsForLine(l).filter((st) => st.kind !== "trunk");
              return (
                <article key={s.id} className="svc" id={`line-${l}`} data-line={l} aria-labelledby={`svc-${l}`}>
                  <header className="svc__head">
                    <Bullet line={l} size="lg" decorative />
                    <div>
                      <h3 id={`svc-${l}`}>{s.label}</h3>
                      <p className="svc__statement">{s.heading}</p>
                    </div>
                  </header>
                  <div className="svc__grid">
                    <div className="svc__about">
                      <p className="svc__body">{s.body}</p>
                      <p className="svc__stops">
                        <span>{networkCopy.stopsLabel}</span>{" "}
                        {stops.map((st) => names[st.id]).join(" · ")}
                      </p>
                      <ul className="svc__changes">
                        {changesFor(l).map((c) => (
                          <li key={c.id}>
                            <span className="svc__change-at">
                              {networkCopy.changeAt} {names[c.id]}
                              {c.others.map((o) => (
                                <Bullet key={o} line={o} size="sm" />
                              ))}
                            </span>
                            <span className="svc__change-note">{notes[c.id]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <dl className="svc__ta">
                      <div>
                        <dt>{networkCopy.today}</dt>
                        <dd>{s.today}</dd>
                      </div>
                      <div>
                        <dt>{networkCopy.after}</dt>
                        <dd>{s.after}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="svcs__map">
            <StopDiagram rows={BUILD_ROWS} showNotes={false} label="Stops on each line, from Design to Launch" />
          </div>
        </div>
        <AiJob />
      </div>
    </section>
  );
}
