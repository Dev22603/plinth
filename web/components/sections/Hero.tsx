import PlinthStage from "../plinth/PlinthStage";
import { hero, contactData, footerData } from "../../lib/data";

// The headline resolves like a bitmap loading (mask steps in globals.css, levels from page.tsx).
function lines(text: string) {
  const w = text.split(" ");
  return [w.slice(0, 2).join(" "), w.slice(2, 4).join(" "), w.slice(4).join(" ")].filter(Boolean);
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            {lines(hero.heading).map((l, i) => (
              <span key={l} className="line resolve" style={{ "--d": `${80 + i * 150}ms` } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </h1>
          <p className="hero-lede">{hero.lede}</p>
          <p className="hero-fact">{hero.fact}</p>
          <div className="actions">
            <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {hero.primary}
            </a>
            <a className="link" href={`mailto:${footerData.email}`}>
              or email {footerData.email}
            </a>
          </div>
          <p className="note">{contactData.note}</p>
        </div>
        <div className="hero-stage">
          <PlinthStage />
        </div>
      </div>
    </section>
  );
}
