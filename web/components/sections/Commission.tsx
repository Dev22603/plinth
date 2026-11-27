import { contactData, footerData, reserved } from "../../lib/data";

// The last room: the headline stands on a plinth, and the contact details are set
// into its face like an engraved label.
export default function Commission() {
  return (
    <section className="section commission" id="contact" aria-labelledby="contact-title">
      <div className="wrap commission-wrap">
        <div className="commission-wall">
          <h2 id="contact-title" className="commission-title">
            {contactData.heading}
          </h2>
          <p className="commission-tag">
            <span className="red-dot" aria-hidden="true" />
            {reserved.tag} for your project
          </p>
        </div>
        <div className="commission-plinth">
          <div className="commission-top" aria-hidden="true" />
          <div className="commission-face">
            <div className="commission-act">
              <p className="commission-body">{contactData.body}</p>
              <div className="actions">
                <a className="btn" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                  <span className="btn-dot" aria-hidden="true" />
                  Start a project
                  <span className="sr-only"> (opens the project form in a new tab)</span>
                </a>
                <a className="text-link" href={`mailto:${footerData.email}`}>
                  {footerData.email}
                </a>
              </div>
            </div>
            <div className="commission-include">
              <p className="caps">Worth including</p>
              <ul>
                {contactData.include.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
