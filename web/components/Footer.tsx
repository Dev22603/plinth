import { footerData, serviceAreas, socialLinks } from "../lib/data";
import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__brand">
        <span className="brand brand--foot">
          <Logo />
          <span>plinth</span>
        </span>
        <p>{footerData.tagline}</p>
      </div>
      <ul className="foot__list">
        <li>
          <a className="tlink" href={`mailto:${footerData.email}`}>{footerData.email}</a>
        </li>
        {socialLinks.map((s) => (
          <li key={s.href}>
            <a className="tlink" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          </li>
        ))}
        <li>{serviceAreas.map((a) => a.city).join(" · ")}, Alberta</li>
        <li>{footerData.copyright}</li>
      </ul>
    </footer>
  );
}
