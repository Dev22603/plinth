import { Stack } from "../stack/Stack";
import { ArrowOut } from "../ui/Icons";
import { contactData, footerData } from "../../lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <h2 id="contact-title" className="h2 contact__title">{contactData.title}</h2>
          <p className="body-lg">{contactData.body}</p>
          <div className="contact__actions">
            <a className="btn btn--primary btn--lg" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {contactData.formLabel}
              <ArrowOut />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--ghost btn--lg" href={`mailto:${footerData.email}`}>
              Email {footerData.email}
            </a>
          </div>
          <p className="contact__note">{contactData.note}</p>
        </div>
        <div className="contact__figure">
          <Stack
            gap={26}
            axis
            detail={false}
            states={{ interface: "phantom", logic: "phantom", ai: "phantom", data: "phantom" }}
          />
        </div>
      </div>
    </section>
  );
}
