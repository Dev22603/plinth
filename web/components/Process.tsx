import { processSteps, sections } from "../lib/data";

const T = sections.process;

// Heading in the margin, the steps as ruled lines: the same margin-and-body layout as the draft.
export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap process-grid">
        <div className="process-head">
          <h2 id="process-title" className="sec-title">{T.title}</h2>
          <p className="sec-lede">{T.lede}</p>
        </div>
        <ol className="steps">
          {processSteps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
