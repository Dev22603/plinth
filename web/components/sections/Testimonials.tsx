import { testimonials, services } from "../../lib/data";
import { Bullet, SignHeading } from "../Signage";

const lineName = Object.fromEntries(services.map((s) => [s.letter, s.label]));

export default function Testimonials() {
  return (
    <section id="testimonials" className="section" aria-labelledby="t-title">
      <div className="wrap">
        <SignHeading id="t-title">{testimonials.title}</SignHeading>
        <ul className="quotes">
          {testimonials.items.map((t) => (
            <li key={t.id} className="quote" data-line={t.line}>
              <div className="quote__line">
                <Bullet line={t.line} size="lg" decorative />
                <span>{lineName[t.line]}</span>
              </div>
              <figure>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="quote__name">{t.name}</span>
                  <span className="quote__role">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
