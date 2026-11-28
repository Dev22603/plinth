import { contactData, footerData, hero } from "../../lib/data";
import Instrument from "../instrument/Instrument";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="h1">
            {hero.title}
          </h1>
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-actions">
            <a className="key key--signal key--lg" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {hero.primary}
            </a>
            <a className="key key--plain key--lg" href={`mailto:${footerData.email}?subject=New%20project`}>
              {hero.secondary}
            </a>
          </div>
          <p className="hero-note">{contactData.note}</p>
        </div>
        <Instrument hint={hero.hint} aiLink={hero.aiLink} />
        <p className="hero-plate label">{hero.plate}</p>
      </div>
    </section>
  );
}
