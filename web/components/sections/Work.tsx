import { caseStudies } from "../../lib/data";

function Arrow() {
  return (
    <svg className="flow-arrow" width="14" height="22" viewBox="0 0 7 11" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="0" width="1" height="7" fill="currentColor" />
      <rect x="0" y="6" width="7" height="1" fill="currentColor" />
      <rect x="1" y="7" width="5" height="1" fill="currentColor" />
      <rect x="2" y="8" width="3" height="1" fill="currentColor" />
      <rect x="3" y="9" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

export default function Work() {
  return (
    <section id="work" className="work ink" aria-labelledby="work-title">
      <div className="ramp ramp-in" aria-hidden="true" />
      <div className="wrap">
        <header className="sec-head">
          <h2 id="work-title">Two builds, start to finish</h2>
          <p className="sec-lede">What we built, how the data moves through it, and what it runs on.</p>
        </header>
        {caseStudies.map((c) => (
          <article key={c.id} className="case" aria-labelledby={`case-${c.id}`}>
            <div className="case-copy">
              <h3 id={`case-${c.id}`} className="case-title">{c.label}</h3>
              <p className="case-project">{c.project}</p>
              <p className="case-desc">{c.description}</p>
              {c.prose.map((p) => <p key={p.slice(0, 24)} className="case-prose">{p}</p>)}
              <ul className="stack" aria-label="Stack">
                {c.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
              {(c.links.live || c.links.demo) && (
                <p className="case-links">
                  {c.links.live && <a className="link" href={c.links.live}>Visit the live site</a>}
                  {c.links.demo && <a className="link" href={c.links.demo}>Watch the demo</a>}
                </p>
              )}
            </div>
            <figure className="flow" aria-label={`How data moves through the ${c.label}`}>
              {c.flow.map((row, i) => (
                <div key={row.label} className="flow-step">
                  {i > 0 && <Arrow />}
                  <div className="flow-row">
                    <span className="flow-label">{row.label}</span>
                    <div className="flow-nodes">
                      {row.nodes.map((n) => (
                        <span key={n} className={`node${row.label === "Database" ? " node-db" : ""}`}>{n}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </figure>
          </article>
        ))}
      </div>
      <div className="ramp ramp-out" aria-hidden="true" />
    </section>
  );
}
