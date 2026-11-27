import { contactData, footerData } from "../../lib/data";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <span className="sky-mark" data-sky="night" data-sky-at="0.35" />
      <div className="wrap contact__inner">
        <h2 id="contact-title" className="contact__title">{contactData.title}</h2>
        <p className="lede contact__lede">{contactData.lede}</p>
        <div className="actions">
          <a className="btn btn--primary btn--big" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
            {contactData.cta}
            <span className="sr-only"> (opens the project form in a new tab)</span>
          </a>
          <a className="link link--email" href={`mailto:${footerData.email}`}>
            {footerData.email}
          </a>
        </div>
        <p className="contact__note">{contactData.note}</p>
      </div>
    </section>
  );
}
