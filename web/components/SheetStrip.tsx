import { sheetNo, sheets, pad2 } from "../lib/data";

// The strip that closes each section: which sheet of the set you are on.
export default function SheetStrip({ id, extra }: { id: string; extra?: string }) {
  const { n, total } = sheetNo(id);
  const title = sheets[n - 1]?.title ?? "";
  return (
    <div className="strip" aria-label={`Sheet ${n} of ${total}: ${title}`}>
      <span><b>Plinth</b></span>
      <span className="strip-title">{title}</span>
      {extra ? <span className="strip-hide">{extra}</span> : <span className="strip-hide">Scale NTS</span>}
      <span>Sheet {pad2(n)}/{pad2(total)}</span>
    </div>
  );
}
