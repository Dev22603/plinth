import { Mark } from "../ui/Icons";
import { footerData, serviceAreas, socialLinks } from "../../lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <a className="nav__brand nav__brand--footer" href="#top" aria-label="Plinth, back to top">
            <Mark />
            <span>{footerData.logo}</span>
          </a>
          <p>{footerData.tagline}</p>
        </div>
        <div className="footer__col">
          <h2 className="footer__h">Contact</h2>
          <a className="footer__link" href={`mailto:${footerData.email}`}>{footerData.email}</a>
          {socialLinks.map((s) => (
            <a key={s.platform} className="footer__link" href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
        <div className="footer__col">
          <h2 className="footer__h">Working in</h2>
          <p>{serviceAreas.map((a) => a.city).join(" · ")} · Remote</p>
          <p>Alberta, {serviceAreas[0]?.country}</p>
        </div>
      </div>
      <div className="wrap footer__base">
        <p>{footerData.copyright}</p>
      </div>
    </footer>
  );
}
