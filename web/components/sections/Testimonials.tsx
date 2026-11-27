import { PartIcon } from "../stack/Stack";
import { LAYER_NAMES, testimonials, type LayerId } from "../../lib/data";

type Item = (typeof testimonials.items)[number];

export default function Testimonials({ items }: { items: Item[] }) {
  return (
    <section className="section quotes" aria-labelledby="quotes-title">
      <div className="wrap">
        <h2 id="quotes-title" className="h2">{testimonials.title}</h2>
        <ul className="quotes__list">
          {items.map((t) => (
            <li key={t.id} className="quote">
              <figure>
                <blockquote>
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption>
                  <span className="quote__name">{t.name}</span>
                  <span className="quote__role">{t.role}</span>
                </figcaption>
              </figure>
              <ul className="quote__layers" aria-label="Layers this quote is about">
                {(t.layers as LayerId[]).map((id) => (
                  <li key={id}>
                    <PartIcon part={id} state="lit" />
                    {LAYER_NAMES[id]}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
