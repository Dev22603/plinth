import { processData, faq } from "../../lib/data";

export default function Process() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="process-title">{processData.heading}</h2>
          <p className="sec-lede">{processData.lede}</p>
        </header>
        <div className="progress" aria-hidden="true">
          <div className="progress-fill" />
        </div>
        <ol className="steps">
          {processData.steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className="step-gives">
                <strong>You get:</strong> {s.gives}
              </p>
            </li>
          ))}
        </ol>
        <div className="faq">
          <h3 className="faq-title">Questions owners ask</h3>
          <div className="faq-list">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>
                  <span className="tri" aria-hidden="true" />
                  {f.q}
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
