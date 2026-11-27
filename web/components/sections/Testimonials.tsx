type Item = { id: string; quote: string; name: string; role: string; initials: string };

export default function Testimonials({ title, items }: { title: string; items: Item[] }) {
  const [lead, ...rest] = items;
  return (
    <section id="clients" className="quotes" aria-labelledby="quotes-title">
      <span className="sky-mark" data-sky="golden" data-sky-at="0.55" />
      <div className="wrap">
        <h2 id="quotes-title" className="h2 quotes__title">{title}</h2>
        <div className="quotes__grid">
          {lead && (
            <figure className="quote quote--lead">
              <blockquote>
                <p>{lead.quote}</p>
              </blockquote>
              <figcaption>
                <span className="quote__name">{lead.name}</span>
                <span className="quote__role">{lead.role}</span>
              </figcaption>
            </figure>
          )}
          <div className="quotes__side">
            {rest.map((q) => (
              <figure key={q.id} className="quote">
                <blockquote>
                  <p>{q.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="quote__name">{q.name}</span>
                  <span className="quote__role">{q.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        {/* Golden hour holds until the last quote is in the top quarter; dark ink keeps >=4.65:1 until the colour midpoint, by which time the quotes are gone. */}
        <span className="sky-mark" data-sky="golden" data-sky-at="0.25" />
      </div>
    </section>
  );
}
