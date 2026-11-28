// Deterministic rules that turn three answers into a draft scope.
// No prices, no dates: only phases, deliverables, stack, a first milestone and open questions.
import { scoper, footerData } from "./data";
import type { NeedId, StageId, WorryId } from "./data";

export type ScopeInput = { needs: NeedId[]; stage: StageId; worries: WorryId[] };
export type Phase = { id: string; name: string; detail: string; gives: string };
export type Concern = { id: WorryId; title: string; answer: string };
export type Question = { id: string; text: string };
export type Scope = {
  empty: boolean;
  title: string;
  phases: Phase[];
  milestone: string;
  concerns: Concern[];
  stack: string[];
  stackNote: string;
  questions: Question[];
  bigNote: string | null;
  ai: boolean;
};

type PhaseCopy = { name: string; detail: string; gives: string; detailWithWeb?: string };
const PHASES = scoper.phases as Record<string, PhaseCopy>;
export const NEEDS = scoper.needs as {
  id: NeedId; label: string; hint: string; phrase: string; stack: string[]; question: string;
  milestone: Record<StageId, string>;
}[];
export const STAGES = scoper.stages as { id: StageId; label: string; hint: string; phrase: string; question: string }[];
export const WORRIES = scoper.worries as {
  id: WorryId; label: string; title: string; answer: string; answerWithoutAi?: string; question: string;
}[];

export const PRESETS = scoper.presets as { id: string; label: string; needs: NeedId[]; stage: StageId; worries: WorryId[] }[];

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
/** The preset whose answers match the current input exactly, if any. */
export function matchPreset(i: ScopeInput): string | null {
  const p = PRESETS.find((x) => x.stage === i.stage && sameSet(x.needs, i.needs) && sameSet(x.worries, i.worries) && x.needs[0] === i.needs[0]);
  return p ? p.id : null;
}

export const NEED_IDS = NEEDS.map((n) => n.id);
export const STAGE_IDS = STAGES.map((s) => s.id);
export const WORRY_IDS = WORRIES.map((w) => w.id);

export const DEFAULT_INPUT: ScopeInput = { needs: ["web"], stage: "idea", worries: [] };

const need = (id: NeedId) => NEEDS.find((n) => n.id === id)!;
const stageOf = (id: StageId) => STAGES.find((s) => s.id === id)!;

export function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function buildScope({ needs, stage, worries }: ScopeInput): Scope {
  const st = stageOf(stage);
  const has = (n: NeedId) => needs.includes(n);
  const orderedWorries = WORRIES.filter((w) => worries.includes(w.id));

  if (needs.length === 0) {
    return {
      empty: true, title: "", phases: [], milestone: "", concerns: [], stack: [], stackNote: "",
      questions: [], bigNote: null, ai: false,
    };
  }

  // Phases: a true sequence. Opening depends on the stage, then prep, then builds in the
  // order the visitor picked them (first pick ships first), then checks, then release.
  const ids: string[] = [];
  ids.push(stage === "idea" ? "define" : stage === "designs" ? "review" : "audit");
  if (has("data")) ids.push("sources");
  if (has("ai")) ids.push("testset");
  if (stage === "idea" && (has("web") || has("mobile"))) ids.push("prototype");
  if (stage === "live") ids.push("foundations");
  for (const n of needs) ids.push(`build-${n}`);
  if (has("data")) ids.push("parallel");
  if (has("ai")) ids.push("pilot");
  if (has("mobile")) ids.push("stores");
  if (has("web") || has("ai")) ids.push(stage === "live" ? "rollout" : "launch");
  else if (!has("mobile")) ids.push(stage === "live" ? "rollout" : "switch");

  const phases: Phase[] = ids.map((id) => {
    const p = PHASES[id];
    const detail = id === "build-mobile" && has("web") && p.detailWithWeb ? p.detailWithWeb : p.detail;
    return { id, name: p.name, detail, gives: p.gives };
  });

  const primary = need(needs[0]);
  const milestone = primary.milestone[stage];

  const concerns: Concern[] = orderedWorries.map((w) => ({
    id: w.id,
    title: w.title,
    answer: w.id === "accuracy" && !has("ai") && w.answerWithoutAi ? w.answerWithoutAi : w.answer,
  }));

  const stack: string[] = [];
  for (const n of needs) {
    for (const s of need(n).stack) if (!stack.includes(s)) stack.push(s);
    if (n === "mobile" && !has("web")) for (const s of ["REST API", "PostgreSQL"]) if (!stack.includes(s)) stack.push(s);
  }

  // Questions, most useful first, capped at five.
  const qs: Question[] = [{ id: `need-${primary.id}`, text: primary.question }, { id: `stage-${stage}`, text: st.question }];
  for (const n of needs.slice(1)) qs.push({ id: `need-${n}`, text: need(n).question });
  for (const w of orderedWorries) qs.push({ id: `worry-${w.id}`, text: w.question });
  const questions = qs.slice(0, 5);

  const title = `${cap(joinList(needs.map((n) => need(n).phrase)))}, ${st.phrase}.`;
  const bigNote = needs.length >= 3 ? scoper.sheet.bigScope.replace("{first}", primary.label.toLowerCase()) : null;

  return {
    empty: false,
    title,
    phases,
    milestone,
    concerns,
    stack,
    stackNote: stage === "live" ? scoper.sheet.stackNoteLive : scoper.sheet.stackNote,
    questions,
    bigNote,
    ai: has("ai"),
  };
}

// ─── URL state ────────────────────────────────────────────────────────────
export function inputToQuery(i: ScopeInput): string {
  const p = new URLSearchParams();
  p.set("need", i.needs.join(","));
  p.set("start", i.stage);
  if (i.worries.length) p.set("worry", i.worries.join(","));
  return `?${p.toString().replace(/%2C/g, ",")}`;
}

export function queryToInput(search: string): ScopeInput | null {
  const p = new URLSearchParams(search);
  if (!p.has("need") && !p.has("start")) return null;
  const needs = (p.get("need") || "").split(",").filter((x): x is NeedId => (NEED_IDS as string[]).includes(x));
  const s = p.get("start") as StageId;
  const stage = (STAGE_IDS as string[]).includes(s) ? s : DEFAULT_INPUT.stage;
  const worries = (p.get("worry") || "").split(",").filter((x): x is WorryId => (WORRY_IDS as string[]).includes(x));
  return { needs: [...new Set(needs)], stage, worries: [...new Set(worries)] };
}

// ─── Plain-text export (clipboard + email body) ─────────────────────────────
export function scopeToText(i: ScopeInput, s: Scope, link?: string): string {
  if (s.empty) return "";
  const lines: string[] = [];
  lines.push(`Building: ${joinList(i.needs.map((n) => need(n).phrase))}`);
  lines.push(`Starting from: ${stageOf(i.stage).label.toLowerCase()}`);
  if (s.concerns.length) lines.push(`Worried about: ${s.concerns.map((c) => c.title.toLowerCase()).join(", ")}`);
  lines.push("", "What you'd build first:");
  s.phases.forEach((p, n) => lines.push(`${n + 1}. ${p.name} (${p.gives.toLowerCase()})`));
  lines.push("", `First milestone: ${s.milestone}`);
  lines.push("", "Your questions, with my answers:");
  for (const q of s.questions) lines.push(`- ${q.text}`, "  ");
  if (link) lines.push("", `Draft link: ${link}`);
  return lines.join("\n");
}

export function mailtoHref(i: ScopeInput, s: Scope, link?: string): string {
  const email = footerData.email;
  if (s.empty) return `mailto:${email}`;
  const subject = `Draft scope: ${s.title.replace(/\.$/, "")}`;
  const body = ["Hi Plinth,", "", "Here's the draft scope from your site.", "", scopeToText(i, s, link), "", "Anything else:", "", ""].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
}
