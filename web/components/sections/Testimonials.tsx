import "./testimonials.css";

type Item = { id: string; quote: string; name: string; role: string; initials: string };

export default function Testimonials({ items }: { items: Item[] }) {
  return (
    <div className="quotes wrap">
      <h2 id="testimonials-title">What clients said.</h2>

      {/* why: laid out as a comment thread, quoted word for word. Nothing is
          trimmed or reworded, so each quote reads as the client wrote it. */}
      <ol className="thread">
        {items.map((item) => (
          <li key={item.id} className="thread__item">
            <span className="thread__avatar" aria-hidden="true">
              {item.initials}
            </span>
            <figure className="thread__body">
              <figcaption>
                <b>{item.name}</b> <span>{item.role}</span>
              </figcaption>
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
            </figure>
          </li>
        ))}
      </ol>
    </div>
  );
}
