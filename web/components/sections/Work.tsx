import "./work.css";
import { caseStudies } from "../../lib/data";
import { diagrams } from "./WorkDiagrams";

const Check = () => (
  <svg className="tasks__box" viewBox="0 0 18 18" aria-hidden="true">
    <rect x="0.75" y="0.75" width="16.5" height="16.5" rx="3.5" />
    <path d="M4.5 9.4 7.6 12.3 13.5 5.8" />
  </svg>
);

export default function Work() {
  return (
    <div className="work wrap">
      <header className="work__head">
        <h2 id="work-title">Read how we built it before you call us.</h2>
        <p>
          Two projects, start to finish: the data model, the logins, the scraping, and the step where a
          language model did useful work.
        </p>
      </header>

      {caseStudies.map((study) => {
        const Diagram = diagrams[study.id];
        return (
          <article key={study.id} className="case" aria-labelledby={`case-${study.id}`}>
            <div className="case__text">
              <h3 id={`case-${study.id}`}>{study.label}</h3>
              <p className="case__project">{study.project}</p>
              <p className="case__desc">{study.description}</p>

              <ul className="case__stack" aria-label="Built with">
                {study.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>

              {/* why: written as a ticked task list because each item is a
                  thing that was finished, taken from the project write-up. */}
              <ul className="tasks" aria-label="What we did">
                {study.steps.map((step) => (
                  <li key={step}>
                    <Check />
                    {step}
                  </li>
                ))}
              </ul>

              <p className="case__takeaway">{study.takeaway}</p>

              <details className="case__more">
                <summary>Read the full write-up</summary>
                {study.prose.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </details>
            </div>

            <div className="case__visual">{Diagram && <Diagram />}</div>
          </article>
        );
      })}
    </div>
  );
}
