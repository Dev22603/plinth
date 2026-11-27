import { processSteps } from "../../lib/data";

/** The project sequence printed as a dial scale: order matters here, so the steps are numbered. */
export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="process-title" className="h2">
            How a project runs
          </h2>
        </header>
        <ol className="scale" role="list">
          {processSteps.map((s, i) => (
            <li key={s.title} className="scale-step">
              <span className="scale-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="scale-title">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="scale-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
