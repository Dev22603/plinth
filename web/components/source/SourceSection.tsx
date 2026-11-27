import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import SectionShell from "./SectionShell";

type Props = {
  id: string;
  title: string;
  files: readonly string[];
  tone?: "paper" | "white" | "mark";
  children: ReactNode;
};

// why: this runs on the server while the site is built, and reads the
//      section's file straight from disk. The source you open is the
//      code that drew the page, never a copy pasted in by hand.
function describe(file: string) {
  const text = readFileSync(join(process.cwd(), file), "utf8");
  const lines = text.replace(/\n+$/, "").split(/\r?\n/);
  const notes = lines.filter((line) => /^\s*(\/\/|\{?\/\*)\s*why:/.test(line));
  return { lines: lines.length, notes: notes.length };
}

export default function SourceSection({ id, title, files, tone, children }: Props) {
  const { lines, notes } = describe(files[0]);

  return (
    // why: the rendered section is passed through untouched. Switching to
    //      Source swaps what you see; it never changes how a section is made.
    <SectionShell id={id} title={title} files={files} lines={lines} notes={notes} tone={tone}>
      {children}
    </SectionShell>
  );
}
