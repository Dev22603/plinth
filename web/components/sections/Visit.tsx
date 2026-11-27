import { serviceAreas, socialLinks, visit } from "../../lib/data";
import Arrow from "../ui/Arrow";

export default function Visit() {
  return (
    <section className="section visit" id="visit" aria-labelledby="visit-title">
      <div className="wrap">
        <div className="visit-grid">
          <div className="visit-place">
            <h2 id="visit-title" className="h2">
              {visit.heading}
            </h2>
            <p className="visit-cities" aria-label={serviceAreas.map((a) => a.city).join(" and ")}>
              {serviceAreas.map((a) => (
                <span key={a.city} aria-hidden="true">
                  {a.city}
                </span>
              ))}
            </p>
            <p className="visit-region">{visit.region}, and remote</p>
          </div>
          <dl className="visit-info">
            {visit.info.map((row) => (
              <div key={row.term} className="visit-row">
                <dt>{row.term}</dt>
                <dd>{row.detail}</dd>
              </div>
            ))}
            <div className="visit-row">
              <dt>Elsewhere</dt>
              <dd>
                {socialLinks.map((s) => (
                  <a key={s.href} className="text-link" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <Arrow dir="out" className="inline-arrow" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="faq">
          <h3 className="faq-title">{visit.faqHeading}</h3>
          <div className="faq-list">
            {visit.faq.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
