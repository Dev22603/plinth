import Mark from "./Mark";
import { footerData, socialLinks } from "../lib/data";

export default function Footer() {
  return (
      <footer className="footer print">
      <div className="wrap">
        <div className="footer-row">
          <div>
            <a className="brand" href="#top" aria-label="Plinth, back to top">
              <Mark />
              <span>{footerData.logo}</span>
            </a>
            <p>{footerData.tagline}</p>
          </div>
          <ul>
            <li>
              <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
            </li>
            {socialLinks.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-small mono">
          <span>{footerData.copyright}</span>
          <span>{footerData.colophon}</span>
        </div>
      </div>
    </footer>
  );
}
