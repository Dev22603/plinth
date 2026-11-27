import { Fragment } from "react";
import { hero, services, contactData, footerData, networkCopy } from "../../lib/data";
import { LINE_ORDER } from "../../lib/network";
import NetworkMap from "../NetworkMap";
import StopDiagram from "../StopDiagram";
import { Bullet, SignLink } from "../Signage";

const byLetter = Object.fromEntries(services.map((s) => [s.letter, s]));

function Key() {
  const k = networkCopy.legend;
  return (
    <dl className="key">
      <div>
        <dt>
          <svg viewBox="0 0 30 20" aria-hidden="true">
            <rect x="0" y="6" width="30" height="8" fill="var(--line-w)" />
            <circle cx="15" cy="10" r="6.5" className="key-stop" />
          </svg>
        </dt>
        <dd>{k.stop}</dd>
      </div>
      <div>
        <dt>
          <svg viewBox="0 0 30 36" aria-hidden="true">
            <rect x="0" y="4" width="30" height="7" fill="var(--line-a)" />
            <rect x="0" y="25" width="30" height="7" fill="var(--line-d)" />
            <rect x="9.5" y="7" width="11" height="22" fill="var(--ink)" />
            <rect x="13" y="7" width="4" height="22" fill="var(--ground)" />
            <circle cx="15" cy="7.5" r="7" className="key-stop" />
            <circle cx="15" cy="28.5" r="7" className="key-stop" />
          </svg>
        </dt>
        <dd>{k.change}</dd>
      </div>
      <div>
        <dt>
          <svg viewBox="0 0 30 36" aria-hidden="true">
            <rect x="0" y="6" width="30" height="5" fill="var(--line-m)" />
            <rect x="0" y="13" width="30" height="5" fill="var(--line-w)" />
            <rect x="0" y="20" width="30" height="5" fill="var(--line-a)" />
            <rect x="0" y="27" width="30" height="5" fill="var(--line-d)" />
            <rect x="8" y="2" width="14" height="34" rx="7" className="key-stop" />
          </svg>
        </dt>
        <dd>{k.trunk}</dd>
      </div>
      <div>
        <dt>
          <svg viewBox="0 0 30 20" aria-hidden="true">
            <rect x="0" y="6" width="30" height="8" fill="var(--line-w)" />
            <circle cx="15" cy="10" r="7.5" fill="var(--ink)" stroke="var(--ground)" strokeWidth="2.5" />
          </svg>
        </dt>
        <dd>{k.project}</dd>
      </div>
    </dl>
  );
}

function LineLegend() {
  return (
    <ul className="legend" aria-label="Lines">
      {LINE_ORDER.map((l) => (
        <li key={l}>
          <a href={`#line-${l}`} data-legend={l}>
            <Bullet line={l} decorative />
            <span>{byLetter[l].label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__band">
        <div className="wrap hero__grid">
          <h1 id="hero-title" className="hero__title">
            {hero.title}
          </h1>
          <div className="hero__side">
            <p className="hero__lede">
              {hero.lede} {hero.offer}{" "}
              {services.map((s, i) => (
                <Fragment key={s.id}>
                  <span className="nowrap">
                    <Bullet line={s.letter} size="sm" decorative /> {s.short}
                  </span>
                  {i < services.length - 2 ? ", " : i === services.length - 2 ? " and " : "."}
                </Fragment>
              ))}
            </p>
            <div className="hero__actions">
              <SignLink href={contactData.formUrl} external tone="light">
                {hero.cta}
              </SignLink>
              <a className="hero__mail" href={`mailto:${footerData.email}`}>
                {footerData.email}
              </a>
            </div>
            <p className="hero__note">{contactData.note}</p>
          </div>
        </div>
      </div>

      <div className="wrap netmap">
        <div className="netmap__desk">
          <NetworkMap labelledBy="map-title" />
          <div className="netmap__title">
            <h2 id="map-title">{hero.mapTitle}</h2>
            <p>{hero.mapNote}</p>
          </div>
          <div className="netmap__legend">
            <LineLegend />
          </div>
          <div className="netmap__key">
            <Key />
          </div>
        </div>
        <div className="netmap__mob">
          <div className="netmap__mob-head">
            <h2>{hero.mapTitle}</h2>
            <p>{hero.mapNote}</p>
            <LineLegend />
          </div>
          <StopDiagram />
          <Key />
        </div>
      </div>
    </section>
  );
}
