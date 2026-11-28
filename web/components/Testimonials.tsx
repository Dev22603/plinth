import { testimonials } from "../lib/data";

// The client's words, verbatim and at equal weight. No pull quotes, no markup on their numbers.
export default function Testimonials() {
  return (
    <section className="section" id="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="clients-title">
            <span className="h-ref">{testimonials.ref}:</span> {testimonials.heading}
          </h2>
        </div>
        <div className="quotes">
          {testimonials.items.map((t) => (
            <figure className="quote" key={t.id}>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="who">
                <b>{t.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
