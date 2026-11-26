// Word-level "tracked changes": marks the words that are new since the previous text.
type Seg = { t: string; c: boolean };

function diffWords(prev: string, next: string): Seg[] {
  const a = prev.split(/\s+/).filter(Boolean);
  const b = next.split(/\s+/).filter(Boolean);
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: Seg[] = [];
  let i = 0, j = 0;
  while (j < b.length) {
    if (i < a.length && a[i] === b[j]) { out.push({ t: b[j], c: false }); i++; j++; }
    else if (i < a.length && dp[i + 1][j] >= dp[i][j + 1]) i++;
    else { out.push({ t: b[j], c: true }); j++; }
  }
  // merge runs
  const merged: Seg[] = [];
  for (const s of out) {
    const last = merged[merged.length - 1];
    if (last && last.c === s.c) last.t += " " + s.t;
    else merged.push({ ...s });
  }
  return merged;
}

export function Diff({ text, prev, rev }: { text: string; prev: string | null; rev: number }) {
  if (prev === null || prev === text) return <>{text}</>;
  const segs = diffWords(prev, text);
  return (
    <>
      {segs.map((s, k) => (
        <span key={k}>
          {k > 0 ? " " : ""}
          {s.c ? <mark className="chg" key={`${rev}-${k}`}>{s.t}</mark> : s.t}
        </span>
      ))}
    </>
  );
}

export function Mark({ on, rev, children }: { on: boolean; rev: number; children: React.ReactNode }) {
  if (!on) return <>{children}</>;
  return <mark className="chg" key={rev}>{children}</mark>;
}
