import { caseStudies, services, workHeading, workIntro } from "../../lib/data";
import Screws from "../Screws";

type Step = { label: string; note: string; hot?: boolean };
type Schematic = { inputs: string[]; steps: Step[]; hotLabel: string };

/** Signal-flow drawing of a build. Orange marks the part of the system that took the most care. */
function SchematicView({ s, title }: { s: Schematic; title: string }) {
  const hot = s.steps.filter((x) => x.hot);
  const cold = s.steps.filter((x) => !x.hot);
  return (
    <figure className="schematic" aria-label={`How ${title} fits together`}>
      <ul className="sch-inputs" role="list" style={{ gridTemplateColumns: `repeat(${s.inputs.length}, minmax(0, 1fr))` }}>
        {s.inputs.map((i) => (
          <li key={i} className="sch-node sch-node--in">
            {i}
          </li>
        ))}
      </ul>
      <div className="sch-bus" aria-hidden="true" />
      <div className="sch-group sch-group--hot">
        <p className="sch-hot-label">{s.hotLabel}</p>
        <ol className="sch-steps" role="list">
          {hot.map((x) => (
            <li key={x.label} className="sch-node">
              <span className="sch-name">{x.label}</span>
              <span className="sch-note">{x.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <ol className="sch-steps" role="list">
        {cold.map((x) => (
          <li key={x.label} className="sch-node">
            <span className="sch-name">{x.label}</span>
            <span className="sch-note">{x.note}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** The chassis lights the module LEDs a build used. Unlit means that module was not part of it. */
function ModuleStrip({ used, note }: { used: string[]; note: string }) {
  return (
    <div className="case-modules">
      <p className="sr-only">Modules used: {used.map((id) => services.find((s) => s.id === id)?.label).join(", ")}.</p>
      <p className="label" aria-hidden="true">
        Modules used
      </p>
      <ul className="legend legend--case" role="list" aria-hidden="true">
        {services.map((s) => {
          const on = used.includes(s.id);
          return (
            <li key={s.id} className="legend-cell" data-on={on}>
              <span className="legend-code">
                <span className="led" data-on={on} />
                {s.knob}
              </span>
              <span className="legend-name">{s.legend}</span>
            </li>
          );
        })}
      </ul>
      {note && <p className="case-modules-note">{note}</p>}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="section section--chassis" aria-labelledby="work-title">
      <Screws open />
      <div className="wrap">
        <header className="section-head">
          <h2 id="work-title" className="h2">
            {workHeading}
          </h2>
          <p className="section-lede">{workIntro}</p>
        </header>

        {caseStudies.map((c) => (
          <article key={c.id} className="case" aria-labelledby={`case-${c.id}`}>
            <div className="case-copy">
              <h3 id={`case-${c.id}`} className="case-title">
                {c.label}
                <span className="case-sub">{c.project}</span>
              </h3>
              <p className="case-fit">
                <span className="label label--ink">Relevant if</span> {c.relevant}
              </p>
              <p className="case-lede">{c.description}</p>
              {c.prose.map((p) => (
                <p key={p.slice(0, 24)} className="case-p">
                  {p}
                </p>
              ))}
              <dl className="spec spec--row">
                <div>
                  <dt className="label">Stack</dt>
                  <dd>{c.stack.join(", ")}</dd>
                </div>
              </dl>
              {(c.links.live || c.links.demo) && (
                <p className="case-links">
                  {c.links.live && (
                    <a className="link" href={c.links.live}>
                      Visit the live site
                    </a>
                  )}
                  {c.links.demo && (
                    <a className="link" href={c.links.demo}>
                      Watch the demo
                    </a>
                  )}
                </p>
              )}
            </div>
            <div className="case-side">
              <ModuleStrip used={c.modules} note={c.modulesNote} />
              <SchematicView s={c.schematic} title={c.label} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
