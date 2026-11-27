"use client";

import "./contact.css";
import { useState } from "react";
import { contactData, footerData } from "../../lib/data";

export default function Contact() {
  const [draft, setDraft] = useState("");

  // why: nothing is sent from this page. The button opens your own email app
  //      with the note already in it, so you can read it once more first.
  const mailto =
    `mailto:${footerData.email}?subject=${encodeURIComponent("A project for Plinth")}` +
    `&body=${encodeURIComponent(draft)}`;

  return (
    <div className="contact wrap">
      <div className="contact__intro">
        <h2 id="contact-title">{contactData.heading}</h2>
        <p>
          Fill in the project form, or write a few lines here and send them by email. {contactData.note}
        </p>
        <div className="contact__actions">
          <a className="btn btn--ink" href={contactData.formUrl} target="_blank" rel="noopener">
            Start a project
          </a>
          <a className="link" href={`mailto:${footerData.email}`}>
            {footerData.email}
          </a>
        </div>
      </div>

      <div className="buffer">
        <div className="buffer__tab">
          <label htmlFor="project-note">new-project.md</label>
          <span>{draft.length > 0 ? `${draft.split("\n").length} lines` : "empty"}</span>
        </div>
        <textarea
          id="project-note"
          className="buffer__input"
          rows={7}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={contactData.prompt}
        />
        <div className="buffer__foot">
          <a className="btn btn--outline" href={mailto}>
            Email this note
          </a>
        </div>
      </div>
    </div>
  );
}
