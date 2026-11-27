import "./craft.css";
import { craft } from "../../lib/data";
import { highlightFile } from "../../lib/highlight";
import CodeLines from "../source/CodeLines";

export default async function Craft() {
  // why: the excerpt is the real file, highlighted while the site builds.
  //      If someone edits SourceSection.tsx, this section shows the edit.
  const file = await highlightFile(craft.file);

  return (
    <div className="craft wrap">
      <header className="craft__head">
        <h2 id="craft-title">{craft.heading}</h2>
        <div className="craft__body">
          {craft.body.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </header>

      <div className="craft__panel">
        <p className="craft__file">
          <span>{file.path}</span>
          <span>
            {file.total} lines · {file.notes} notes
          </span>
        </p>
        <CodeLines lines={file.lines} label={`Source of ${file.path}`} />
      </div>
    </div>
  );
}
