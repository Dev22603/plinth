"use client";

import { useState } from "react";
import CodeLines from "./CodeLines";
import { useView } from "./ViewProvider";

const fileName = (path: string) => path.split("/").pop() ?? path;

export default function SourceView({ files, title }: { files: readonly string[]; title: string }) {
  const { bundle, failed, retry } = useView();
  const [active, setActive] = useState(files[0]);
  const file = bundle?.files[active];

  return (
    <div className="src wrap">
      <div className="src__bar">
        <div className="src__files" role="group" aria-label={`Files that draw the ${title} section`}>
          {files.map((path) => (
            <button
              key={path}
              type="button"
              className="src__file"
              aria-pressed={path === active}
              onClick={() => setActive(path)}
            >
              {fileName(path)}
            </button>
          ))}
        </div>
        {file && (
          <p className="src__info">
            <span>{file.path}</span> · {file.total} lines · {file.notes} {file.notes === 1 ? "note" : "notes"}
          </p>
        )}
      </div>

      {file ? (
        <CodeLines lines={file.lines} label={`Source of ${file.path}`} />
      ) : failed ? (
        <p className="src__status">
          The source didn&apos;t load.{" "}
          <button type="button" className="link" onClick={retry}>
            Try again
          </button>
        </p>
      ) : (
        <p className="src__status" aria-live="polite">
          Loading source…
        </p>
      )}

      <p className="src__foot">
        Read from disk when this site was built. The yellow notes are the file&apos;s own <code>why:</code>{" "}
        comments, moved into the margin; line numbers match the file.
      </p>
    </div>
  );
}
