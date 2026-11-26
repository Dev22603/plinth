import { footerData, serviceAreas, socialLinks } from "../lib/data";
import { PlinthMark } from "./Pictogram";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <a href="#scope" className="brand">
            <PlinthMark size={20} />
            <span>{footerData.logo}</span>
          </a>
          <p>{footerData.tagline}</p>
        </div>
        <nav className="footer-col" aria-label="Footer">
          <a href="#scope">Scope tool</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">How it runs</a>
        </nav>
        <div className="footer-col">
          <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
          {socialLinks.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
          <span>{serviceAreas.map((a) => a.city).join(" · ")} · Remote</span>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>{footerData.copyright}</span>
      </div>
    </footer>
  );
}
