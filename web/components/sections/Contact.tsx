import { contactData, footerData, socialLinks, hero } from "../../lib/data";
import { SignLink } from "../Signage";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__main">
          <h2 id="contact-title" className="contact__title">
            {contactData.title}
          </h2>
          <p className="contact__body">{contactData.body}</p>
          <div className="contact__actions">
            <SignLink href={contactData.formUrl} external tone="light">
              {hero.cta}
            </SignLink>
            <a className="contact__mail" href={`mailto:${footerData.email}`}>
              {footerData.email}
            </a>
          </div>
        </div>
        <div className="contact__board">
          <h3>{contactData.stepsTitle}</h3>
          <ol>
            {contactData.steps.map((s, i) => (
              <li key={i}>
                <span className="contact__num">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="contact__social">
            {socialLinks.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
