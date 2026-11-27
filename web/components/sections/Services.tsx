import { services, servicesIntro } from "../../lib/data";

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <span className="sky-mark" data-sky="noon" data-sky-at="0.15" />
      <div className="wrap services__head">
        <h2 id="services-title" className="h2">{servicesIntro.title}</h2>
        <p className="lede">{servicesIntro.lede}</p>
      </div>

      <div className="land land--canola">
        <div className="fence" aria-hidden="true" />
        <div className="wrap services__grid">
          {services.map((s) => (
            <article key={s.id} id={`service-${s.id}`} className={`svc svc--${s.id}`}>
              <p className="svc__short" aria-hidden="true">{s.short}</p>
              <h3 className="svc__title">{s.heading}</h3>
              {"points" in s && s.points ? (
                <>
                  <p>{s.intro}</p>
                  <ul className="svc__points">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p>{s.body}</p>
                </>
              ) : (
                <p>{s.body}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
