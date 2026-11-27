import { footerData, serviceAreas, socialLinks } from "../../lib/data";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="footer ink">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <p className="wordmark">
            <Mark />
            <span>{footerData.logo}</span>
          </p>
          <p>{footerData.tagline}</p>
        </div>
        <ul className="foot-links" aria-label="Contact">
          <li><a className="link" href={`mailto:${footerData.email}`}>{footerData.email}</a></li>
          {socialLinks.map((s) => (
            <li key={s.href}>
              <a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            </li>
          ))}
        </ul>
        <p className="foot-areas">{serviceAreas.map((a) => a.city).join(" · ")} · Remote</p>
        <p className="foot-copy">{footerData.copyright}</p>
      </div>
    </footer>
  );
}
