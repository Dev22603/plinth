import { Ink, CropMarks } from "../ink/Ink";
import HeroRegister from "./HeroRegister";
import { hero, contactData, footerData } from "../../lib/data";

/** The plinth's top face: rows of pink dots growing toward the front edge. */
function PlinthFace() {
  const cell = 7;
  const rows = 6;
  return (
    <svg className="hero__face" viewBox="0 0 1440 42" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        {Array.from({ length: rows }, (_, j) => {
          const t = 0.07 + (j / (rows - 1)) ** 1.6 * 0.88; // coverage
          const r = Math.min(cell * 0.62, Math.sqrt((t * cell * cell) / Math.PI));
          return (
            <pattern key={j} id={`face-${j}`} width={cell} height={cell} patternUnits="userSpaceOnUse" x={j % 2 ? cell / 2 : 0} y={j * cell}>
              <circle cx={cell / 2} cy={cell / 2} r={r.toFixed(2)} fill="var(--pink)" />
            </pattern>
          );
        })}
      </defs>
      {Array.from({ length: rows }, (_, j) => (
        <rect key={j} x="0" y={j * cell} width="1440" height={cell} fill={`url(#face-${j})`} />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <CropMarks />
      <div className="hero__top">
        <div className="wrap hero__grid">
          <Ink as="h1" id="hero-title" className="hero__h1" live>
            {hero.lines.map((l, i) => (
              <span className="ln" key={l}>
                {l}
                {i < hero.lines.length - 1 ? " " : null}
              </span>
            ))}
          </Ink>
          <p className="hero__intro">{hero.intro}</p>
        </div>
        <PlinthFace />
      </div>

      <div className="hero__slab">
        <div className="flood flood--pink" aria-hidden="true" />
        <div className="wrap hero__slab-in">
          <ul className="hero__offer" aria-label="Services">
            {hero.offer.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <div className="hero__act">
            <div className="hero__btns">
              <a className="btn btn--deep" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                {hero.cta}
              </a>
              <a className="btn btn--paper" href={`mailto:${footerData.email}`}>
                {hero.emailCta}
              </a>
            </div>
            <p className="hero__note">{contactData.note}</p>
          </div>
        </div>
      </div>
      <HeroRegister />
    </section>
  );
}
