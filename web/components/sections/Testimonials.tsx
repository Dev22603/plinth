import { Ink, Overprint } from "../ink/Ink";
import { testimonials } from "../../lib/data";

// A drawn opening quote (two "6" marks), printed in both inks with the overlap in the overprint colour.
const MARK =
  "M2 24a10 10 0 1 1 20 0a10 10 0 1 1 -20 0Z M3 23C3 13 9 5 19 1.5L20.5 5C14 8.5 11 13 11.5 19Z " +
  "M28 24a10 10 0 1 1 20 0a10 10 0 1 1 -20 0Z M29 23C29 13 35 5 45 1.5L46.5 5C40 8.5 37 13 37.5 19Z";

export default function Testimonials() {
  return (
    <section className="section" id="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="head">
          <Ink as="h2" id="clients-title" className="h2">
            {testimonials.heading}
          </Ink>
        </header>
        <ul className="quotes">
          {testimonials.items.map((t) => (
            <li key={t.id}>
              <figure className="quote">
                <Overprint id={`qm-${t.id}`} className="quote__mark" viewBox="-2 -2 54 40" d={MARK} shift={[2.6, -1.8]} />
                <blockquote className="quote__text">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="quote__who">
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
