import ZoneFrame from "./ZoneFrame";
import Mark from "./Mark";
import Arrow from "./Arrow";
import HeroDrawing from "./drawings/HeroDrawing";
import { hero, drawing, contactData, footerData, sheetNo, pad2 } from "../lib/data";

// Issue date = the day this page was built (the page is statically rendered at build time).
const issued = new Date().toISOString().slice(0, 10);

export default function Hero() {
  const { n, total } = sheetNo("top");
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <ZoneFrame cols={8} rows={4}>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">{hero.headline}</h1>
              <p className="hero-lede">{hero.lede}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                  {hero.primaryCta}
                  <Arrow />
                </a>
                <a className="btn btn-ghost" href={`mailto:${footerData.email}`}>
                  {hero.secondaryCta}
                </a>
              </div>
              <p className="hero-where">{hero.where}</p>
            </div>

            <div className="hero-sheet">
              <div className="hero-dwg-wrap">
                <HeroDrawing />
                <div className="dwg-title">
                  <span className="bubble" aria-hidden="true">
                    <span>A</span>
                    <span>{pad2(n)}</span>
                  </span>
                  <strong>Section A–A · typical build</strong>
                  <em>Scale {drawing.scale}</em>
                </div>
              </div>
              {/* Title block: the general notes sit in it, as they do on a real sheet */}
              <dl className="tb tb-hero" aria-label="Title block">
                <div className="tb-notes">
                  <dt>{hero.notesTitle}</dt>
                  <dd>
                    <ol>
                      {hero.notes.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ol>
                  </dd>
                </div>
                <div className="tb-brand">
                  <dt>Studio</dt>
                  <dd>
                    <Mark />
                    Plinth
                  </dd>
                </div>
                <div>
                  <dt>Drawing</dt>
                  <dd>{drawing.title}</dd>
                </div>
                <div>
                  <dt>Sheet</dt>
                  <dd>
                    {pad2(n)} of {pad2(total)}
                  </dd>
                </div>
                <div>
                  <dt>For</dt>
                  <dd>{drawing.for}</dd>
                </div>
                <div>
                  <dt>Site</dt>
                  <dd>{drawing.site}</dd>
                </div>
                <div>
                  <dt>Issued</dt>
                  <dd>
                    <time dateTime={issued}>{issued}</time>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </ZoneFrame>
      </div>
    </section>
  );
}
