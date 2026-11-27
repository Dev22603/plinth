import { contactData, footerData } from "../lib/data";
import { ArrowOut } from "./Mark";

export default function Contact() {
  return (
    <section className="section contact on-colour" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div>
          <h2 id="contact-title">{contactData.heading}</h2>
          <p className="contact__lede">{contactData.lede}</p>
          <div className="contact__actions">
            <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {contactData.formCta}
              <ArrowOut />
            </a>
            <a className="btn btn--paper" href={`mailto:${footerData.email}`}>
              {contactData.emailCta}
            </a>
          </div>
          <p className="contact__email">
            Email: <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
          </p>
        </div>
        <ol className="steps" aria-label="What happens next">
          {contactData.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
