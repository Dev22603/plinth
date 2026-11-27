import { contactData, footerData } from "../../lib/data";
import { EmailReadout } from "../instrument/Parts";
import Screws from "../Screws";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact">
          <Screws />
          <div className="contact-copy">
            <h2 id="contact-title" className="h2">
              {contactData.heading}
            </h2>
            <p className="contact-body">{contactData.body}</p>
            <p className="contact-note">{contactData.note}</p>
          </div>
          <div className="contact-controls">
            <a className="bigkey" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              <span className="bigkey-cap">
                <span className="bigkey-label">Start a project</span>
                <span className="bigkey-note">{contactData.formNote}</span>
              </span>
            </a>
            <EmailReadout email={footerData.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
