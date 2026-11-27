import { about, socialLinks, footerData } from "../lib/data";
import FitStatic from "./FitStatic";

export default function About() {
  return (
    <section id="about" className="section about" data-field="rose" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about__grid">
          <div className="about__text">
            <h2 id="about-title" className="sec-title">
              {about.heading}
            </h2>
            {about.body.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {about.facts.map((f) => (
              <div className="facts__row" key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            <div className="facts__row">
              <dt>Reach us</dt>
              <dd>
                <a className="tlink" href={`mailto:${footerData.email}`}>
                  {footerData.email}
                </a>
                {socialLinks.map((s) => (
                  <a key={s.href} className="tlink" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <FitStatic className="cities" lines={["Red Deer", "Edmonton"]} weights={[860, 300]} ariaHidden />
      </div>
    </section>
  );
}
