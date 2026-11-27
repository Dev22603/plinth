import { services, servicesIntro } from "../lib/data";

export default function Services() {
  return (
    <section className="section services on-dark" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="services-title">{servicesIntro.heading}</h2>
          <p>{servicesIntro.lede}</p>
        </div>
        <div className="services__list">
          {services.map((s) => (
            <article className="service" key={s.id} id={`service-${s.id}`} data-kind={s.kind} aria-labelledby={`svc-${s.id}`}>
              <div>
                <h3 id={`svc-${s.id}`}>{s.label}</h3>
                <ul className="parts" aria-label={`${s.label}: typical parts`}>
                  {s.parts.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="service__lead">{s.heading}</p>
                <p className="service__body">{s.body}</p>
              </div>
              <a className="link service__proof" href={s.proof.href}>
                {s.proof.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
