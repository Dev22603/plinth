type Item = { id: string; quote: string; name: string; role: string; initials: string };

export default function Testimonials({ items }: { items: Item[] }) {
  return (
    <section className="quotes" aria-labelledby="quotes-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="quotes-title">What clients say</h2>
        </header>
        <ul className="quote-list">
          {items.map((t) => (
            <li key={t.id} className="quote">
              <figure>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="initials" aria-hidden="true">{t.initials}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <span className="role">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
