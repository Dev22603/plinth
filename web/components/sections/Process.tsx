import { Ink } from "../ink/Ink";
import { processData } from "../../lib/data";

export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="flood flood--pink" aria-hidden="true" />
      <div className="wrap">
        <header className="sec-head">
          <Ink as="h2" id="process-title" className="h2" solo>
            {processData.heading}
          </Ink>
          <p className="lede">{processData.lede}</p>
        </header>
        <ol className="ticket">
          {processData.steps.map((s, i) => (
            <li className="step" key={s.id}>
              <span className="step__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="step__name">{s.name}</h3>
              <p className="step__body">{s.body}</p>
              <p className="step__out">
                <span>You get</span>
                {s.out}
              </p>
              {s.id === "proof" ? (
                <span className="stamp" aria-hidden="true">
                  Signed off
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
