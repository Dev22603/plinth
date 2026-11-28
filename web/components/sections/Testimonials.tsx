import { serviceById } from "../../lib/data";
import { ModuleLed } from "../instrument/Parts";

type Item = { id: string; quote: string; name: string; role: string; service: string };

/** Each quote sits on the plate of the module it speaks to; the hero dial lights the matching LED. */
export default function Testimonials({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <section id="clients" className="section" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="clients-title" className="h2">
            {heading}
          </h2>
        </header>
        <ul className="quotes" role="list">
          {items.map((t) => {
            const s = serviceById(t.service);
            return (
              <li key={t.id} className="quote">
                {s && (
                  <div className="module-plate quote-plate">
                    <ModuleLed id={s.id} />
                    <span className="module-knob">{s.knob}</span>
                    <span className="module-name">
                      <span className="sr-only">About our </span>
                      {s.label}
                    </span>
                  </div>
                )}
                <figure>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    <span className="quote-name">{t.name}</span>
                    <span className="quote-role">{t.role}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
