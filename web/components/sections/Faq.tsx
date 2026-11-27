import { faq } from "../../lib/data";

export default function Faq() {
  return (
    <section id="faq" className="section section--tight" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <h2 id="faq-title" className="h2">
          Questions people ask first
        </h2>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>
                <span>{f.q}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
