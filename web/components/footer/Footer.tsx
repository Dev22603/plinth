import { contactData, footerData, serviceAreas, socialLinks } from "../../lib/data";
import Wordmark from "../ui/Wordmark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Wordmark className="wordmark--large" />
          <p>{footerData.tagline}</p>
        </div>
        <div className="footer-col">
          <p className="caps">Contact</p>
          <a className="text-link" href={`mailto:${footerData.email}`}>
            {footerData.email}
          </a>
          <a className="text-link" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            Project form
          </a>
          {socialLinks.map((s) => (
            <a key={s.href} className="text-link" href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <div className="footer-col">
          <p className="caps">Studio</p>
          {serviceAreas.map((a) => (
            <span key={a.city}>
              {a.city}, Alberta
            </span>
          ))}
          <span>Remote clients welcome</span>
        </div>
        <p className="footer-legal">{footerData.copyright}</p>
      </div>
    </footer>
  );
}
