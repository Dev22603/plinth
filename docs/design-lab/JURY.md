# Jury brief — pick the 5 best of 14

LAB = C:\Users\devba\AppData\Local\Temp\claude\24c4eeed94836677\b95665bc-5cba-414c-aeac-5c3f9b6701a0\scratchpad

14 candidate redesigns of the Plinth studio site were built in parallel (intended concepts: LAB\DIRECTIONS.md; the
client brief: LAB\BRIEF.md). The client is a small software studio in Red Deer/Edmonton, Alberta selling custom
software (web, Flutter apps, data/automation) AND AI features/agents to founders and SMBs. The client currently has
the site shown in LAB\shots\baseline-v2\ and loves its energy. You are one of three jurors, each with a different
lens. Your scores will be combined; be decisive and comparative — use the full 1–10 range, no grade inflation.

Candidates: museum, blueprint, workshop, scope-builder, node-canvas, instrument, riso, one-bit, exploded-stack,
kinetic-type, source-view, concrete, prairie, transit.

## Evidence (look at ALL of it before scoring)
1. Lineups: LAB\shots\_lineup\folds-desktop.png, folds-mobile.png, reduced-mid.png (all candidates side by side).
2. Per candidate, LAB\shots\<name>\: sheet-filmstrip.png (hero load), sheet-desktop-1.png (+ -2 if present),
   sheet-mobile-1.png, report.json. Open fold-desktop.png or individual d-XX.png when you need detail.
3. Builder notes LAB\notes\<name>.md (self-reported — verify against screenshots). Existing deep critiques for a few
   candidates are in LAB\critiques\ (one reviewer's opinion; don't just copy them).
4. Slop checklist: LAB\research\references-and-slop.md section 2.
Do not run builds/servers/tsc/lint (RAM-limited machine). Do not edit code.

## Output (write to LAB\critiques\jury-<your-lens>.md and return it)
1. Score table: all 14, one row each: `name | score /10 | one-line reason`, sorted best→worst.
2. Your top 5, each with: why it deserves to ship, and its 5 most important fixes through your lens (concrete,
   locatable — a builder will act on them).
3. Near-misses (ranks 6–8): what single change would have put each in your top 5.
4. Convergence: which candidates feel like the same idea or share tells (e.g. identical headlines), and which
   ideas from losing candidates are worth stealing into finalists.
