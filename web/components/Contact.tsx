import ZoneFrame from "./ZoneFrame";
import Arrow from "./Arrow";
import CopyEmail from "./CopyEmail";
import { contactData, footerData, studio, sheetNo, pad2 } from "../lib/data";

export default function Contact() {
  const { n, total } = sheetNo("contact");
  const fact = (l: string) => studio.facts.find((f) => f.label === l)?.value;
  return (
      <section className="section close print" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <ZoneFrame cols={8} rows={3}>
            <div className="close-grid">
              <div className="close-main">
                <h2 id="contact-title">{contactData.heading}</h2>
                <p>
                  {contactData.body} {contactData.note}
                </p>
                <div className="close-actions">
                  <a className="btn btn-primary" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
                    {contactData.formLabel}
                    <Arrow />
                  </a>
                  <a className="btn btn-ghost" href={`mailto:${footerData.email}`}>
                    Email us
                  </a>
                </div>
                <p className="close-hint mono">{contactData.formHint}</p>
              </div>
              <dl className="close-side">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
                  </dd>
                  <dd>
                    <CopyEmail email={footerData.email} />
                  </dd>
                </div>
                <div>
                  <dt>Reply</dt>
                  <dd>{fact("Reply")}</dd>
                </div>
                <div>
                  <dt>Based</dt>
                  <dd>{fact("Based")}</dd>
                </div>
                <div>
                  <dt>Sheet</dt>
                  <dd>
                    {pad2(n)} of {pad2(total)} · issue for construction
                  </dd>
                </div>
              </dl>
            </div>
          </ZoneFrame>
        </div>
      </section>
  );
}
