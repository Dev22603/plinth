"use client";

import { useEffect, useRef } from "react";
import { Knock } from "../ink/Ink";
import { contactData, footerData, socialLinks } from "../../lib/data";

/**
 * Both drums, full flood. When the section comes into view the Pink pass lands,
 * then the Blue pass multiplies over it. Without JS or with reduced motion it is
 * simply printed.
 */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return; // already on screen: leave it printed
    el.dataset.print = "pending";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.print = "run";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const linkedin = socialLinks.find((s) => s.platform === "LinkedIn");

  return (
    <section ref={ref} className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true" />
      <div className="flood flood--pink" aria-hidden="true" />
      <div className="flood flood--blue" aria-hidden="true" />
      <div className="wrap contact__grid">
        <Knock as="h2" id="contact-title" className="contact__h">
          {contactData.heading}
        </Knock>
        <div>
          <p className="contact__body">{contactData.body}</p>
          <div className="contact__act">
            <a className="btn btn--pink" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">
              {contactData.cta}
            </a>
            <a className="contact__mail" href={`mailto:${footerData.email}`}>
              {footerData.email}
            </a>
            <p className="contact__note">
              {contactData.note}
              {linkedin ? (
                <>
                  {" "}
                  Or find us on{" "}
                  <a className="tlink" href={linkedin.href} target="_blank" rel="noopener noreferrer">
                    {linkedin.label}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
