import { processSteps } from "../lib/data";

export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="process-title" className="sec-title">What happens after you send it.</h2>
          <p className="sec-lede">Four steps, in this order. Price and dates are agreed at step three, in writing, for the first milestone only.</p>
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
