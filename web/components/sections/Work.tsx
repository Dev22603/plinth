import type { JSX } from "react";
import { Ink } from "../ink/Ink";
import { DsaFigure, ShopFigure } from "./Figures";
import { caseStudies } from "../../lib/data";

const FIGS: Record<string, () => JSX.Element> = {
  "dsa-tracker": DsaFigure,
  ecommerce: ShopFigure,
};

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="sec-head">
          <Ink as="h2" id="work-title" className="h2">
            Things we’ve built
          </Ink>
          <p className="lede">
            Two platforms, start to finish. Where the inks overlap in each drawing is where the systems join.
          </p>
        </header>

        {caseStudies.map((c, i) => {
          const Fig = FIGS[c.id];
          return (
            <article className={`case${i % 2 ? " case--flip" : ""}`} key={c.id} aria-labelledby={`case-${c.id}`}>
              <figure className="case__fig">{Fig ? <Fig /> : null}</figure>
              <div className="case__text">
                <h3 className="case__title" id={`case-${c.id}`}>
                  {c.label}
                </h3>
                <p className="case__sub">{c.project}</p>
                <p className="case__desc">{c.description}</p>
                <div className="case__prose">
                  {c.prose.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <ul className="case__stack" aria-label="Stack">
                  {c.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {c.links.live || c.links.demo ? (
                  <p style={{ marginTop: 20 }}>
                    {c.links.live ? (
                      <a className="tlink" href={c.links.live} target="_blank" rel="noopener noreferrer">
                        Visit {c.label}
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
