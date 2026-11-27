import { footerData, serviceAreas, socialLinks, navLinks } from "../lib/data";
import { LINE_ORDER } from "../lib/network";
import { Mark } from "./Signage";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__end" aria-hidden="true">
          <span className="footer__bundle">
            {LINE_ORDER.map((l) => (
              <span key={l} data-line={l} />
            ))}
          </span>
          <span className="footer__terminus" />
        </div>
        <div className="footer__grid">
          <div>
            <p className="footer__brand">
              <Mark className="footer__mark" />
              {footerData.logo}
            </p>
            <p className="footer__tag">{footerData.tagline}</p>
          </div>
          <nav aria-label="Footer" className="footer__links">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="footer__contact">
            <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
            {socialLinks.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
            <span>{serviceAreas.map((a) => a.city).join(" · ")} · Remote</span>
          </div>
        </div>
        <p className="footer__copy">{footerData.copyright}</p>
      </div>
    </footer>
  );
}
