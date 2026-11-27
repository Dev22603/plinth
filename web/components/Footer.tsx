import { contactData, footerData, serviceAreas, socialLinks } from "../lib/data";
import Wordmark from "./Wordmark";

/** The footer is the plinth: the dark base the whole page stands on. */
export default function Footer() {
  return (
    <footer className="plinth">
      <div className="plinth-top" aria-hidden="true" />
      <div className="wrap plinth-grid">
        <div className="plinth-brand">
          <Wordmark className="wordmark--lg" />
          <p>{footerData.tagline}</p>
        </div>
        <div>
          <p className="label label--light">Start</p>
          <ul role="list">
            <li>
              <a className="link link--light" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                Project form
              </a>
            </li>
            <li>
              <a className="link link--light" href={`mailto:${footerData.email}`}>
                {footerData.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="label label--light">Elsewhere</p>
          <ul role="list">
            {socialLinks.map((s) => (
              <li key={s.href}>
                <a className="link link--light" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label label--light">Where</p>
          <ul role="list">
            {serviceAreas.map((a) => (
              <li key={a.city}>
                {a.city}, {a.country}
              </li>
            ))}
            <li>Remote</li>
          </ul>
        </div>
      </div>
      <div className="wrap plinth-base">
        <p>{footerData.copyright}</p>
        <a className="link link--light" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
