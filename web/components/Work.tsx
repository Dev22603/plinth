import { caseStudies, workIntro } from "../lib/data";
import StackDiagram from "./StackDiagram";

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-title">{workIntro.heading}</h2>
          <p>{workIntro.lede}</p>
        </div>
        <div>
          {caseStudies.map((c) => (
            <article className="work__case" key={c.id} id={`work-${c.id}`} aria-labelledby={`case-${c.id}`}>
              <StackDiagram layers={c.layers} sources={c.sources} title={c.project} />
              <div>
                <h3 id={`case-${c.id}`}>{c.project}</h3>
                <ul className="work__meta" aria-label="Project and stack">
                  <li>{c.label}</li>
                  {c.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="work__summary">{c.summary}</p>
                <div className="work__prose">
                  {c.prose.map((p, i) => (
                    <div key={i}>
                      <h4>{c.proseLabels[i]}</h4>
                      <p>{p}</p>
                    </div>
                  ))}
                </div>
                {c.links.live && (
                  <p style={{ marginTop: 28 }}>
                    <a className="link" href={c.links.live} target="_blank" rel="noopener noreferrer">
                      Visit the live site
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
