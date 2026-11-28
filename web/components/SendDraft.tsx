"use client";

import { useEffect, useId, useState } from "react";
import { useScope } from "./ScopeContext";
import { contactData, footerData, sendCopy } from "../lib/data";
import { mailtoHref, scopeToText } from "../lib/scope";
import { copyText } from "../lib/clipboard";

type Props = {
  label?: string;
  className?: string;
  /** Text link to the project form, shown after the button. */
  formLink?: string;
  /** Extra controls in the same row as the button (the sheet's "More"). */
  children?: React.ReactNode;
  /** Rendered under the row, above the fallback panel. */
  after?: React.ReactNode;
};

// The one primary action. mailto stays the default; on click we also copy the draft,
// and a small panel explains what to do when no mail app opens (webmail users).
export default function SendDraft({ label = sendCopy.button, className = "btn btn-primary", formLink, children, after }: Props) {
  const { input, scope, link } = useScope();
  const [help, setHelp] = useState<null | "copied" | "plain" | "empty">(null);
  const [note, setNote] = useState("");
  const id = useId();
  const href = mailtoHref(input, scope, link);
  const text = scope.empty ? "" : scopeToText(input, scope, link);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 2400);
    return () => clearTimeout(t);
  }, [note]);

  const onSend = async () => {
    if (!text) return setHelp("empty");
    setHelp((await copyText(text)) ? "copied" : "plain");
  };
  const lead = help === "copied" ? sendCopy.helpCopied : help === "plain" ? sendCopy.helpPlain : sendCopy.helpEmpty;

  return (
    <div className="send">
      <div className="send-row">
        <a className={className} href={href} onClick={onSend}>{label}</a>
        {children}
        {formLink && (
          <a className="text-link" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">{formLink}</a>
        )}
      </div>
      {after}
      {help && (
        <div className="send-help" id={`${id}-help`}>
          <p role="status">
            {lead} <strong className="send-addr">{footerData.email}</strong>.
          </p>
          <div className="send-help-actions">
            <button type="button" className="btn btn-quiet btn-sm"
              onClick={async () => setNote((await copyText(footerData.email)) ? sendCopy.copiedAddress : "")}>
              {sendCopy.copyAddress}
            </button>
            {help === "plain" && (
              <button type="button" className="btn btn-quiet btn-sm"
                onClick={async () => setNote((await copyText(text)) ? sendCopy.copiedDraft : "")}>
                {sendCopy.copyDraft}
              </button>
            )}
            <a className="text-link" href={contactData.formUrl} target="_blank" rel="noopener noreferrer">{sendCopy.form}</a>
            <button type="button" className="send-close text-link" onClick={() => setHelp(null)}>{sendCopy.close}</button>
          </div>
          <p className="send-note" aria-live="polite">{note}</p>
        </div>
      )}
    </div>
  );
}
