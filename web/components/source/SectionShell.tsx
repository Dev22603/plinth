"use client";

import type { ReactNode } from "react";
import SourceView from "./SourceView";
import ViewSwitch from "./ViewSwitch";
import { useView } from "./ViewProvider";

type Props = {
  id: string;
  title: string;
  files: readonly string[];
  lines: number;
  notes: number;
  tone?: "paper" | "white" | "mark";
  children: ReactNode;
};

export default function SectionShell({ id, title, files, lines, notes, tone = "paper", children }: Props) {
  const { viewOf, setSection } = useView();
  const view = viewOf(id);
  const path = files[0];
  const slash = path.lastIndexOf("/") + 1;

  return (
    <section id={id} className={`sec sec--${tone}`} data-shell data-view={view} aria-labelledby={`${id}-title`}>
      <div className="sec__tab wrap">
        <p className="sec__path">
          <span className="sec__dir">{path.slice(0, slash)}</span>
          <span className="sec__name">{path.slice(slash)}</span>
        </p>
        <p className="sec__meta">
          {lines} lines · {notes} {notes === 1 ? "note" : "notes"}
        </p>
        <ViewSwitch value={view} onChange={(v) => setSection(id, v)} label={`${title}: show page or source`} />
      </div>

      <div className="sec__page" hidden={view === "source"}>
        {children}
      </div>
      {view === "source" && <SourceView files={files} title={title} />}
    </section>
  );
}
