import "./services.css";
import { services } from "../../lib/data";

export default function Services() {
  return (
    <div className="services wrap">
      <header className="services__head">
        <h2 id="services-title">What we build, and what it replaces.</h2>
        <p>
          Four kinds of work, each with an everyday example. The red line is a job someone does by hand
          today. The green line is what we would build instead.
        </p>
      </header>

      <ul className="services__list">
        {services.map((service) => (
          <li key={service.id} className="svc">
            <div className="svc__text">
              <h3>{service.label}</h3>
              <p className="svc__lead">{service.heading}</p>
              <p className="svc__body">{service.body}</p>
            </div>

            {/* why: a before-and-after written as a diff. Anyone can read it,
                and it names a real chore where a feature list would not. */}
            <div className="svc__diff">
              <p className="svc__line svc__line--del">
                <span className="svc__sign" aria-hidden="true">−</span>
                <span className="sr-only">Today: </span>
                <span className="svc__strike">{service.today}</span>
              </p>
              <p className="svc__line svc__line--add">
                <span className="svc__sign" aria-hidden="true">+</span>
                <span className="sr-only">What we would build: </span>
                {service.after}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
