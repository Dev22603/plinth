import { testimonials } from "../../lib/data";

type Item = (typeof testimonials.items)[number];

export default function Reviews({ items }: { items: Item[] }) {
  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" className="h2 reviews-title">
          {testimonials.heading}
        </h2>
        <ul className="reviews-list">
          {items.map((t) => (
            <li key={t.id} className="review">
              <figure>
                <blockquote className="review-quote">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="review-by">
                  <span className="review-name">{t.name}</span>
                  <span className="review-role">{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
