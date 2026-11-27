import type { CSSProperties } from "react";
import { highlightRange, readSource } from "../../lib/highlight";

const FILE = "lib/site.config.json";

// why: these are the real lines of the content file, found by searching
//      for the "hero" block at build time. Change the copy and this diff,
//      its line numbers and the headline beside it all change together.
function findHeroBlock() {
  const lines = readSource(FILE).split("\n");
  const start = lines.findIndex((line) => line.startsWith('  "hero": {')) + 1;
  const end = lines.findIndex((line, i) => i >= start && line.startsWith("  }")) + 1;
  return { start, end };
}

const keyOf = (text: string) => text.match(/^\s*"(\w+)"\s*:/)?.[1];

export default async function HeroDiff() {
  const { start, end } = findHeroBlock();
  const rows = await highlightRange(FILE, start - 1, end + 2);
  const added = end - start + 1;

  return (
    <figure className="diff" aria-label={`Lines ${start} to ${end} of ${FILE}, which make up this introduction`}>
      <div className="diff__tab">
        <span className="diff__file">{FILE}</span>
        <span className="diff__stat">
          <span className="diff__plus">+{added}</span> <span className="diff__minus">−0</span>
        </span>
      </div>
      <p className="diff__hunk">
        @@ -{start - 1},3 +{start - 1},{added + 3} @@ &quot;hero&quot;
      </p>

      <ol className="diff__lines">
        {rows.map((row) => {
          const isAdded = row.n >= start && row.n <= end;
          const text = row.t.map(([, s]) => s).join("");
          // why: --d is the line's turn in the patch. hero.css uses the same
          //      number to time the matching part of the headline.
          const style = { "--d": row.n - start + 1 } as CSSProperties;
          return (
            <li
              key={row.n}
              className={isAdded ? "dl dl--add" : "dl"}
              data-k={isAdded ? keyOf(text) : undefined}
              style={isAdded ? style : undefined}
            >
              <span className="dl__n" aria-hidden="true">
                {row.n}
              </span>
              <span className="dl__sign" aria-hidden="true">
                {isAdded ? "+" : ""}
              </span>
              <code className="dl__code">
                {row.t.map(([cls, s], i) =>
                  cls ? (
                    <span key={i} className={`t-${cls}`}>
                      {s}
                    </span>
                  ) : (
                    s
                  ),
                )}
              </code>
            </li>
          );
        })}
      </ol>

      <p className="diff__hint">Point at a line to find what it draws.</p>
    </figure>
  );
}
