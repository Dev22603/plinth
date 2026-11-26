"use client";

import { useState } from "react";
import { useScope } from "./ScopeContext";
import { contactData, footerData } from "../lib/data";
import { mailtoHref } from "../lib/scope";

export default function Contact() {
  const { input, scope, link } = useScope();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(footerData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* the address is visible to select by hand */
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-main">
          <h2 id="contact-title" className="contact-title">{contactData.title}</h2>
          <p className="contact-body">{contactData.body}</p>
          <div className="contact-actions">
            <a className="btn btn-marker btn-lg" href={mailtoHref(input, scope, link)}>Email this draft</a>
            <a className="btn btn-outline-light btn-lg" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              Open the project form
            </a>
          </div>
          <p className="contact-note">{contactData.note}</p>
        </div>

        <div className="contact-side">
          <div className="slip" aria-label="Your current draft">
            <p className="slip-k">Your draft right now</p>
            {scope.empty ? (
              <p className="slip-title">Nothing picked yet. <a className="text-link" href="#scope">Answer the three questions</a>.</p>
            ) : (
              <>
                <p className="slip-title">{scope.title}</p>
                <p className="slip-meta">
                  {scope.phases.length} steps · first milestone: {scope.milestone.charAt(0).toLowerCase() + scope.milestone.slice(1)}
                </p>
                <a className="text-link" href="#draft">Change the answers</a>
              </>
            )}
          </div>
          <div className="email-row">
            <span className="email-k">Or write to</span>
            <a className="email" href={`mailto:${footerData.email}`}>{footerData.email}</a>
            <button type="button" className="btn btn-quiet-light" onClick={copyEmail}>
              {copied ? "Copied" : "Copy address"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">{copied ? "Email address copied" : ""}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
