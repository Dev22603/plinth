import { testimonials } from "../lib/data";

type Item = (typeof testimonials.items)[number];

function Quote({ q, big }: { q: Item; big?: boolean }) {
  return (
    <figure className={`quote${big ? " quote--big" : ""}`} id={`quote-${q.id}`} data-kind={q.kind}>
      <span className="quote__topic">{q.topic}</span>
      <blockquote>
        <p>{q.quote}</p>
      </blockquote>
      <figcaption>
        <span className="quote__name">{q.name}</span>
        <span className="quote__role">{q.role}</span>
      </figcaption>
    </figure>
  );
}

export default function Quotes() {
  const [t1, t2, t3] = testimonials.items;
  return (
    <section className="section quotes on-colour" id="clients" aria-labelledby="quotes-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="quotes-title">{testimonials.heading}</h2>
        </div>
        <div className="quotes__grid">
          <Quote q={t3} big />
          <div className="quotes__side">
            <Quote q={t1} />
            <Quote q={t2} />
          </div>
        </div>
      </div>
    </section>
  );
}
