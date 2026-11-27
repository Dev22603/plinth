type Item = { id: string; quote: string; name: string; role: string };

export default function Testimonials({ items }: { items: Item[] }) {
  return (
    <section id="clients" className="section" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="clients-title" className="h2">
            From the people we built for
          </h2>
        </header>
        <ul className="quotes" role="list">
          {items.map((t) => (
            <li key={t.id} className="quote">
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
          ))}
        </ul>
      </div>
    </section>
  );
}
