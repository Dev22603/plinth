import { caseStudies, services, workSection } from "../../lib/data";
import { LINE_ORDER, PROJECT_STATION, type LineId } from "../../lib/network";
import NetworkMap from "../NetworkMap";
import { Arrow, Bullet, SignHeading } from "../Signage";

const lineName = Object.fromEntries(services.map((s) => [s.letter, s.label]));

export default function Stations() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <SignHeading id="work-title">{workSection.title}</SignHeading>
        <p className="section__intro">{workSection.intro}</p>
        {caseStudies.map((c) => {
          const lines = LINE_ORDER.filter((l) => c.lines.includes(l));
          const byLine = c.byLine as Partial<Record<LineId, string>>;
          return (
            <article key={c.id} className="station" aria-labelledby={`st-${c.id}`}>
              <header className="station__sign">
                <div>
                  <h3 id={`st-${c.id}`} className="station__name">
                    {c.label}
                  </h3>
                  <p className="station__sub">{c.project}</p>
                </div>
                <div className="station__lines">
                  <span>{workSection.linesLabel}</span>
                  <span className="station__bullets">
                    {lines.map((l) => (
                      <Bullet key={l} line={l} size="lg" />
                    ))}
                  </span>
                </div>
              </header>
              <div className="station__body">
                <div className="station__story">
                  <p className="station__lead">{c.description}</p>
                  <p className="station__relevant">
                    <span className="station__relevant-tile" aria-hidden="true">
                      <Arrow dir="right" />
                    </span>
                    <span>
                      <strong>{workSection.relevantLabel}</strong> {c.relevantIf}
                    </span>
                  </p>
                  <ul className="station__bylines">
                    {lines.map((l) => (
                      <li key={l}>
                        <Bullet line={l} size="md" decorative />
                        <div>
                          <h4>{lineName[l]}</h4>
                          <p>{byLine[l]}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="station__map">
                  <NetworkMap
                    variant="mini"
                    highlight={lines}
                    project={PROJECT_STATION[c.id]}
                    labelledBy={`st-${c.id}`}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
