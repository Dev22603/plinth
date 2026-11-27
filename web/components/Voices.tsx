import { testimonials } from "../lib/data";

export default function Voices() {
  return (
    <section id="voices" className="section voices" data-field="ink" aria-labelledby="voices-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="voices-title" className="sec-title">
            {testimonials.heading}
          </h2>
        </header>
        <ul className="quotes">
          {testimonials.items.map((t) => (
            <li className="quote" key={t.id}>
              <figure className="quote__fig">
                <blockquote className="quote__text">
                  <p>
                    <span className="quote__open" aria-hidden="true">
                      &ldquo;
                    </span>
                    {t.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="quote__who">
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
