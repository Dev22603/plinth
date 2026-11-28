import { Ink } from "../ink/Ink";
import { processData } from "../../lib/data";

/** Five proof slips laid out on the pink flood. The flood carries the heading; the reading happens on paper. */
export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="flood flood--pink" aria-hidden="true" />
      <div className="wrap">
        <header className="head">
          <Ink as="h2" id="process-title" className="h2" solo>
            {processData.heading}
          </Ink>
          <p className="lede process__lede">{processData.lede}</p>
        </header>
        <ol className="slips">
          {processData.steps.map((s, i) => (
            <li className="slip" key={s.id}>
              <span className="slip__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="slip__name">{s.name}</h3>
              <p className="slip__body">{s.body}</p>
              <p className="slip__out">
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
