import { about, serviceAreas, socialLinks } from "../../lib/data";
import { LocalTime } from "../instrument/Parts";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2 id="about-title" className="h2">
            {about.heading}
          </h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "about-lede" : "about-p"}>
              {p}
            </p>
          ))}
        </div>
        <aside className="about-panel" aria-label="Where we work">
          <LocalTime />
          <dl className="spec">
            <div>
              <dt className="label">Based in</dt>
              {serviceAreas.map((a) => (
                <dd key={a.city}>
                  {a.city}, Alberta, {a.country}
                </dd>
              ))}
            </div>
            <div>
              <dt className="label">Also working with</dt>
              <dd>{about.remote}</dd>
            </div>
            <div>
              <dt className="label">Elsewhere</dt>
              {socialLinks.map((s) => (
                <dd key={s.href}>
                  <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </dd>
              ))}
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
