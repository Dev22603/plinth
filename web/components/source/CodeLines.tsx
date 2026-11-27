"use client";

import { useEffect, useRef } from "react";
import type { Line } from "../../lib/source-types";

type Props = { lines: Line[]; label: string };

// why: on wide screens the notes sit in the margin, pinned to their line.
//      Two notes close together would overlap, so each one is nudged
//      below the one before it. On phones they sit inline and need nothing.
function stackNotes(list: HTMLOListElement) {
  const notes = [...list.querySelectorAll<HTMLElement>(".note")];
  let floor = -Infinity;
  for (const note of notes) {
    note.style.transform = "";
    if (getComputedStyle(note).position !== "absolute") continue;
    const top = note.getBoundingClientRect().top;
    const shift = Math.max(0, floor + 12 - top);
    note.style.transform = `translateY(${shift}px)`;
    floor = top + shift + note.offsetHeight;
  }
}

export default function CodeLines({ lines, label }: Props) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const run = () => stackNotes(list);
    run();
    const observer = new ResizeObserver(run);
    observer.observe(list);
    return () => observer.disconnect();
  }, [lines]);

  return (
    <ol className="code" ref={ref} aria-label={label}>
      {lines.map((line) => (
        <li key={line.n} className={line.note ? "code__row has-note" : "code__row"}>
          <span className="code__n" aria-hidden="true">
            {line.n}
          </span>
          <code className="code__text">
            {line.t.map(([cls, text], i) =>
              cls ? (
                <span key={i} className={`t-${cls}`}>
                  {text}
                </span>
              ) : (
                text
              ),
            )}
          </code>
          {/* why: a note is a real comment from the file, lifted out of the
              code and shown beside the line it explains. */}
          {line.note && (
            <span className="code__slot">
              <span className="note">{line.note}</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
