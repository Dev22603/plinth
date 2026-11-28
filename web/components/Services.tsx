import DetailFig from "./drawings/DetailFig";
import { services, servicesIntro, sheetNo, pad2 } from "../lib/data";

export default function Services() {
  const { n } = sheetNo("services");
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-title">
            <span className="h-ref">{servicesIntro.ref}:</span> {servicesIntro.heading}
          </h2>
          <p>{servicesIntro.lede}</p>
        </div>

        <div className="sched">
          {services.map((s, i) => (
            <article className="det" id={`detail-${s.id}`} key={s.id} aria-labelledby={`det-${s.id}`}>
              <div className="det-fig">
                <div className="det-ref">
                  <span className="bubble" aria-hidden="true">
                    <span>{i + 1}</span>
                    <span>{pad2(n)}</span>
                  </span>
                  <span className="det-name">
                    Detail {i + 1}
                    <br />
                    {s.label}
                  </span>
                </div>
                <DetailFig id={s.id} label={s.label} />
              </div>
              <div className="det-title">
                <h3 id={`det-${s.id}`}>{s.heading}</h3>
              </div>
              <div className="det-body">
                <p>{s.body}</p>
                {s.skip ? (
                  <p className="det-skip">
                    <strong>When we’d say skip it:</strong> {s.skip}
                  </p>
                ) : null}
              </div>
              <dl className="det-stack">
                <dt>Typical parts</dt>
                <dd>
                  <ul>
                    {s.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
