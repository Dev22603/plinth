import { hero, contactData, footerData } from "../../lib/data";
import Skyline, { Poles } from "./Skyline";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <span className="sky-mark" data-sky="dawn" data-sky-at="0" />
      <div className="hero__sky">
        <div className="wrap hero__head">
          <h1 id="hero-title" className="hero__title">
            {hero.titleLines.map((line, i) => (
              <span className="rise" key={line} style={{ "--i": i } as React.CSSProperties}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
        </div>
        <div className="wrap hero__horizon">
          <Poles />
          <Skyline />
        </div>
      </div>

      <div className="land land--dawn hero__land">
        <div className="wrap hero__land-grid">
          <div className="hero__copy enter">
            <p className="hero__lede">{hero.lede}</p>
            <div className="actions">
              <a className="btn btn--primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                {hero.primaryCta}
                <span className="sr-only"> (opens the project form in a new tab)</span>
              </a>
              <a className="link" href={`mailto:${footerData.email}`}>
                {hero.secondaryCta}
              </a>
            </div>
          </div>
          <dl className="hero__where enter">
            {hero.where.map((w) => (
              <div key={w.term}>
                <dt>{w.term}</dt>
                <dd>{w.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
