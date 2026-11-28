// node lineup.mjs name1 name2 ... -> shots/_lineup/{folds-desktop,folds-mobile,films}.png
// Side-by-side comparison sheets for jurors.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const SHOTS = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "shots");
const out = path.join(SHOTS, "_lineup");
fs.mkdirSync(out, { recursive: true });
const names = process.argv.slice(2).filter((n) => fs.existsSync(path.join(SHOTS, n, "fold-desktop.png")));

const browser = await chromium.launch();
async function sheet(file, img, cols, tileW, title) {
  const tiles = names.map((n) => `<figure><img src="${pathToFileURL(path.join(SHOTS, n, img)).href}"><figcaption>${n}</figcaption></figure>`).join("");
  const html = `<html><body style="margin:0;background:#777;font:bold 16px monospace"><div style="padding:8px;color:#fff">${title}</div>
  <div style="display:grid;grid-template-columns:repeat(${cols},${tileW}px);gap:10px;padding:8px">${tiles}</div>
  <style>figure{margin:0;position:relative}img{width:100%;display:block;outline:2px solid #000}figcaption{position:absolute;top:0;left:0;background:#000;color:#fff;padding:2px 8px}</style></body></html>`;
  const tmp = path.join(out, "_tmp.html"); fs.writeFileSync(tmp, html);
  const p = await browser.newPage({ viewport: { width: cols * (tileW + 10) + 16, height: 400 } });
  await p.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await p.screenshot({ path: path.join(out, file), fullPage: true }); await p.close(); fs.rmSync(tmp);
}
await sheet("folds-desktop.png", "fold-desktop.png", 4, 560, "Desktop first viewport (1440x900) — all candidates");
await sheet("folds-mobile.png", "fold-mobile.png", 7, 250, "Mobile first viewport (390x844) — all candidates");
await sheet("reduced-mid.png", "reduced-mid.png", 4, 560, "Mid-page with prefers-reduced-motion — all candidates");
await browser.close();
console.log(`lineup of ${names.length}: ${names.join(", ")} -> ${out}`);
