import { Ink } from "../ink/Ink";
import { testimonials } from "../../lib/data";

export default function Testimonials() {
  const items = testimonials.items;
  return (
    <section className="section" id="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="sec-head">
          <Ink as="h2" id="clients-title" className="h2">
            {testimonials.heading}
          </Ink>
        </header>
        <div className="quotes">
          {items.map((t, i) => (
            <figure className={`quote${i === 0 ? " quote--lead" : ""}`} key={t.id}>
              <span className="quote__mark" aria-hidden="true">
                <Ink>“</Ink>
              </span>
              <blockquote className="quote__text">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="quote__who">
                <b>{t.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
