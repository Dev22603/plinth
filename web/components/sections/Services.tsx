import { Ink } from "../ink/Ink";
import { services } from "../../lib/data";

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head">
          <Ink as="h2" id="services-title" className="h2">
            What we build
          </Ink>
          <p className="lede">
            Four kinds of software, from the first screen to the database underneath. AI is one of them, built the same way as the rest.
          </p>
        </header>
        <ul className="svc-list">
          {services.map((s) => (
            <li className="svc" key={s.id} id={`svc-${s.id}`}>
              <Ink as="h3" className="svc__name">
                {s.label}
              </Ink>
              <div>
                <p className="svc__heading">{s.heading}</p>
                <p className="svc__body">{s.body}</p>
                {"note" in s && s.note ? (
                  <p className="svc__note">
                    <span className="mark">{s.note}</span>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
