import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createHighlighter, type Highlighter, type ThemedToken, type ThemeRegistration } from "shiki";
import type { Line, SourceFile, Token } from "./source-types";

// Server-only. Runs at build time; nothing here ships to the browser.

// Each colour below is a sentinel that maps to one CSS class (t-k, t-s, ...).
// The visible palette lives in app/globals.css.
const CLASS: Record<string, string> = {
  "#000001": "c", // comment
  "#000002": "k", // keyword, number, constant
  "#000003": "s", // string, css value
  "#000004": "g", // tag, component, property name
  "#000005": "a", // attribute, css selector, css variable
  "#000006": "f", // function name
  "#000007": "u", // punctuation and operators
};

const theme: ThemeRegistration = {
  name: "plinth",
  type: "light",
  colors: { "editor.background": "#ffffff", "editor.foreground": "#000000" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#000001" } },
    {
      scope: ["keyword", "storage", "variable.language", "constant.language", "constant.numeric", "keyword.other.unit"],
      settings: { foreground: "#000002" },
    },
    {
      scope: ["string", "punctuation.definition.string", "support.constant.property-value", "constant.other.color"],
      settings: { foreground: "#000003" },
    },
    {
      scope: ["entity.name.tag", "support.class.component", "entity.name.type", "support.type.property-name"],
      settings: { foreground: "#000004" },
    },
    { scope: ["entity.other.attribute-name", "variable.css", "variable.argument.css"], settings: { foreground: "#000005" } },
    { scope: ["entity.name.function", "support.function"], settings: { foreground: "#000006" } },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator", "punctuation.definition.tag"],
      settings: { foreground: "#000007" },
    },
  ],
};

let highlighter: Promise<Highlighter> | undefined;
function getHighlighter() {
  highlighter ??= createHighlighter({ themes: [theme], langs: ["tsx", "css", "json"] });
  return highlighter;
}

const langOf = (path: string) => (path.endsWith(".css") ? "css" : path.endsWith(".json") ? "json" : "tsx");

export function readSource(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8").replace(/\r\n/g, "\n").replace(/\n+$/, "");
}

const NOTE_START = /^\s*(?:\/\/|\{?\/\*)\s*why:\s?/;
const NOTE_MORE = /^\s*\/\/\s{2,}/;

/** Finds `// why:` and `/* why: *\/` comments and the line each one explains (the next line). */
export function findNotes(lines: string[]) {
  const noteLines = new Set<number>();
  const notes = new Map<number, string>();
  for (let i = 0; i < lines.length; i++) {
    if (!NOTE_START.test(lines[i])) continue;
    const isBlock = !lines[i].trim().startsWith("//");
    const parts = [lines[i].replace(NOTE_START, "")];
    noteLines.add(i);
    let j = i;
    if (isBlock) {
      while (!lines[j].includes("*/") && j + 1 < lines.length) {
        j++;
        noteLines.add(j);
        parts.push(lines[j].replace(/^\s*\*?\s*/, ""));
      }
    } else {
      while (j + 1 < lines.length && NOTE_MORE.test(lines[j + 1])) {
        j++;
        noteLines.add(j);
        parts.push(lines[j].replace(/^\s*\/\/\s*/, ""));
      }
    }
    const text = parts
      .join(" ")
      .replace(/\*\/\s*\}?/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const target = j + 1;
    notes.set(target, notes.has(target) ? `${notes.get(target)} ${text}` : text);
    i = j;
  }
  return { noteLines, notes };
}

function toTokens(row: ThemedToken[]): Token[] {
  const out: Token[] = [];
  for (const tok of row) {
    const cls = CLASS[(tok.color ?? "").toLowerCase()] ?? "";
    const last = out[out.length - 1];
    if (last && last[0] === cls) last[1] += tok.content;
    else out.push([cls, tok.content]);
  }
  return out;
}

/** The whole file, highlighted, with note comments lifted out into `note` fields. */
export async function highlightFile(path: string): Promise<SourceFile> {
  const code = readSource(path);
  const raw = code.split("\n");
  const { noteLines, notes } = findNotes(raw);
  const { tokens } = (await getHighlighter()).codeToTokens(code, { lang: langOf(path), theme });
  const lines: Line[] = [];
  tokens.forEach((row, i) => {
    if (noteLines.has(i)) return;
    const line: Line = { n: i + 1, t: toTokens(row) };
    const note = notes.get(i);
    if (note) line.note = note;
    lines.push(line);
  });
  return { path, total: raw.length, notes: notes.size, lines };
}

/** Lines `from`..`to` (1-based, inclusive) of a file, highlighted, with their real numbers. */
export async function highlightRange(path: string, from: number, to: number): Promise<Line[]> {
  const code = readSource(path);
  const { tokens } = (await getHighlighter()).codeToTokens(code, { lang: langOf(path), theme });
  return tokens.slice(from - 1, to).map((row, i) => ({ n: from + i, t: toTokens(row) }));
}
