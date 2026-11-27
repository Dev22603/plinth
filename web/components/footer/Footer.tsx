import { footerData, socialLinks, serviceAreas } from "../../lib/data";
import Mark from "../ui/Mark";

export default function Footer() {
  return (
    <footer className="footer land land--night">
      <div className="footer__horizon" aria-hidden="true">
        <span className="glow glow--a" />
        <span className="glow glow--b" />
      </div>
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <p className="footer__logo">
            <Mark className="footer__mark" />
            {footerData.logo}
          </p>
          <p>{footerData.tagline}</p>
        </div>
        <div>
          <h2 className="footer__h">Contact</h2>
          <ul>
            <li><a className="link" href={`mailto:${footerData.email}`}>{footerData.email}</a></li>
            {socialLinks.map((s) => (
              <li key={s.href}>
                <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__h">Where we work</h2>
          <ul>
            {serviceAreas.map((a) => (
              <li key={a.city}>{a.city}, Alberta</li>
            ))}
            <li>Remote, anywhere</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__legal">
        <p>{footerData.copyright}</p>
        <p>Mountain Time</p>
      </div>
    </footer>
  );
}
