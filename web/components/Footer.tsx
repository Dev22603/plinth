import { contactData, footerData, serviceAreas, socialLinks } from "../lib/data";
import { PlinthMark } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer on-dusk">
      <div className="wrap pt-[clamp(64px,8vw,112px)] pb-10">
        <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5">
            <p className="m-0 flex items-center gap-3 mark__word"><PlinthMark size={22} /> {footerData.logo}</p>
            <p className="mt-5 mb-0 max-w-[26em] text-[var(--paper-2)]">{footerData.tagline}</p>
          </div>
          <nav aria-label="Contact" className="md:col-span-3 md:col-start-7">
            <p className="label m-0 text-[var(--paper-2)]">Contact</p>
            <ul className="list-none p-0 mt-3 mb-0 grid gap-1">
              <li><a href={`mailto:${footerData.email}`} className="link link--draw inline-block py-2 break-all">{footerData.email}</a></li>
              <li><a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="link link--draw inline-block py-2">Project form</a></li>
              {socialLinks.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="link link--draw inline-block py-2">{s.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label m-0 text-[var(--paper-2)]">Service areas</p>
            <ul className="list-none p-0 mt-3 mb-0 grid gap-1">
              {serviceAreas.map((a) => <li key={a.city} className="py-2">{a.city}, Alberta</li>)}
              <li className="py-2">Remote, anywhere</li>
            </ul>
          </div>
        </div>
        <p className="footer__word m-0 mt-[clamp(56px,8vw,104px)]" aria-hidden="true">{footerData.logo}</p>
        <p className="mt-6 mb-0 text-[0.9rem] text-[var(--paper-2)]">{footerData.copyright}</p>
      </div>
    </footer>
  );
}
