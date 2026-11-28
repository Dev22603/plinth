import { hero, services, contactData, footerData } from "../../lib/data";
import { LINE_ORDER } from "../../lib/network";
import NetworkMap from "../NetworkMap";
import StopDiagram from "../StopDiagram";
import { Bullet, SignLink } from "../Signage";

const byLetter = Object.fromEntries(services.map((s) => [s.letter, s]));

/** Small drawings of the map's own markers, used to explain how to read it. */
function Glyph({ kind }: { kind: string }) {
  switch (kind) {
    case "trunk":
      return (
        <svg viewBox="0 0 30 36" aria-hidden="true">
          <rect x="0" y="6" width="30" height="5" fill="var(--line-m)" />
          <rect x="0" y="13" width="30" height="5" fill="var(--line-w)" />
          <rect x="0" y="20" width="30" height="5" fill="var(--line-a)" />
          <rect x="0" y="27" width="30" height="5" fill="var(--line-d)" />
          <rect x="8" y="2" width="14" height="34" rx="7" className="key-stop" />
        </svg>
      );
    case "line":
      return (
        <svg viewBox="0 0 30 36" aria-hidden="true">
          <rect x="0" y="4" width="30" height="6" fill="var(--line-m)" />
          <rect x="0" y="12" width="30" height="6" fill="var(--line-w)" />
          <rect x="0" y="20" width="30" height="6" fill="var(--line-a)" />
          <rect x="0" y="28" width="30" height="6" fill="var(--line-d)" />
        </svg>
      );
    case "change":
      return (
        <svg viewBox="0 0 30 36" aria-hidden="true">
          <rect x="0" y="4" width="30" height="7" fill="var(--line-a)" />
          <rect x="0" y="25" width="30" height="7" fill="var(--line-d)" />
          <rect x="9.5" y="7" width="11" height="22" fill="var(--ink)" />
          <rect x="13" y="7" width="4" height="22" fill="var(--ground)" />
          <circle cx="15" cy="7.5" r="7" className="key-stop" />
          <circle cx="15" cy="28.5" r="7" className="key-stop" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 30 36" aria-hidden="true">
          <rect x="0" y="14" width="30" height="8" fill="var(--line-w)" />
          <circle cx="15" cy="18" r="8" fill="var(--ink)" stroke="var(--ground)" strokeWidth="2.5" />
        </svg>
      );
  }
}

export default function Hero() {
  const lines = LINE_ORDER.map((l) => byLetter[l]);
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__band">
        <div className="wrap">
          <h1 id="hero-title" className="hero__title">
            {hero.title}
          </h1>
          <div className="hero__row">
            <ul className="hero__lines" aria-label={hero.linesLabel}>
              {lines.map((s) => (
                <li key={s.id}>
                  <a href={`#line-${s.letter}`} data-legend={s.letter}>
                    <Bullet line={s.letter} size="md" decorative />
                    <span className="hero__line-text">
                      <span className="hero__line-name">{s.short}</span>
                      <span className="hero__line-job">{s.job}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="hero__actions">
              <div className="hero__buttons">
                <SignLink href={contactData.formUrl} external tone="light">
                  {hero.cta}
                </SignLink>
                <a className="hero__mail" href={`mailto:${footerData.email}`}>
                  {hero.emailCta}
                </a>
              </div>
              <p className="hero__note">{hero.note}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap netmap">
        <div className="netmap__guide">
          <h2 id="map-title">{hero.mapTitle}</h2>
          <ul className="guide">
            {hero.guide.map((g) => (
              <li key={g.glyph}>
                <Glyph kind={g.glyph} />
                <span>{g.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="netmap__desk">
          <NetworkMap labelledBy="map-title" />
        </div>
        <div className="netmap__mob">
          <StopDiagram
            collapsible
            label="Network map. All four lines stop at Discovery, Design, Launch and Support. Between Design and Launch each line makes its own stops, and where two lines meet they share a part of the system."
          />
        </div>
      </div>
    </section>
  );
}
