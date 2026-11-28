// Usage: node verify.mjs <webDir> <name> [--skip-build]
// Queued (2 slots, RAM-limited machine) build -> next start -> playwright captures -> contact sheets.
// ponytail: mkdir-based lock, fine for one machine; stale locks (>25 min) are reclaimed.
import { spawn, spawnSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SLOTS = Number(process.env.VERIFY_SLOTS || 2);
const [webDir, name] = process.argv.slice(2);
const skipBuild = process.argv.includes("--skip-build");
if (!webDir || !name) { console.error("usage: node verify.mjs <webDir> <name> [--skip-build]"); process.exit(2); }
const out = path.join(HERE, "..", "shots", name);
const lockRoot = path.join(HERE, "locks");
fs.mkdirSync(lockRoot, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let slot = -1, server = null;

async function acquire() {
  let waited = 0;
  for (;;) {
    for (let i = 0; i < SLOTS; i++) {
      const d = path.join(lockRoot, `slot${i}`);
      try { fs.mkdirSync(d); fs.writeFileSync(path.join(d, "owner"), `${name} ${process.pid}`); return i; }
      catch {
        try {
          const pid = Number(fs.readFileSync(path.join(d, "owner"), "utf8").split(" ")[1]);
          let dead = false; try { process.kill(pid, 0); } catch { dead = true; }
          if (dead || Date.now() - fs.statSync(d).mtimeMs > 25 * 60e3) fs.rmSync(d, { recursive: true, force: true });
        } catch {}
      }
    }
    if (waited % 60000 === 0) console.log(`[verify] queued, waiting for a build slot (${waited / 1000}s)`);
    await sleep(3000); waited += 3000;
  }
}
function cleanup() {
  if (server) { try { execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" }); } catch {} server = null; }
  if (slot >= 0) { fs.rmSync(path.join(lockRoot, `slot${slot}`), { recursive: true, force: true }); slot = -1; }
}
process.on("exit", cleanup);
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => { cleanup(); process.exit(1); });

async function chunks(page, prefix, max) {
  const vp = page.viewportSize(); const files = []; let stuck = 0;
  await page.evaluate(() => window.scrollTo(0, 0)); await sleep(500);
  for (let i = 0; i < max; i++) {
    await sleep(1000);
    const f = `${prefix}-${String(i).padStart(2, "0")}.png`;
    await page.screenshot({ path: path.join(out, f) }); files.push(f);
    const atEnd = await page.evaluate(() => window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4);
    if (atEnd) break;
    const y = await page.evaluate(() => window.scrollY);
    await page.mouse.move(vp.width / 2, vp.height / 2);
    await page.mouse.wheel(0, Math.round(vp.height * 0.85));
    await sleep(700);
    if ((await page.evaluate(() => window.scrollY)) === y) {
      await page.evaluate(() => window.scrollBy(0, Math.round(innerHeight * 0.85))); await sleep(500);
      if ((await page.evaluate(() => window.scrollY)) === y && ++stuck >= 2) break;
    }
  }
  return files;
}

async function sheet(browser, files, cols, tileW, file, title) {
  const tiles = files.map((f, i) => `<figure><img src="${f}"><figcaption>${i}</figcaption></figure>`).join("");
  const html = `<html><body style="margin:0;background:#888;font:12px monospace"><div style="padding:6px;color:#fff">${title}</div>
  <div style="display:grid;grid-template-columns:repeat(${cols},${tileW}px);gap:6px;padding:6px">${tiles}</div>
  <style>figure{margin:0;position:relative}img{width:100%;display:block;outline:1px solid #000}figcaption{position:absolute;top:0;left:0;background:#000;color:#fff;padding:1px 4px}</style></body></html>`;
  const p = await browser.newPage({ viewport: { width: cols * (tileW + 6) + 12, height: 400 } });
  const tmp = path.join(out, "_sheet.html"); fs.writeFileSync(tmp, html);
  await p.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await p.screenshot({ path: path.join(out, file), fullPage: true }); await p.close(); fs.rmSync(tmp);
}
const paged = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

const t0 = Date.now();
slot = await acquire();
console.log(`[verify] slot ${slot} acquired for ${name}`);
const report = { name, webDir, build: "skipped", consoleErrors: [], notes: [] };
try {
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  if (!skipBuild) {
    const b = spawnSync("npm", ["run", "build"], { cwd: webDir, shell: true, encoding: "utf8", maxBuffer: 64e6, env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
    const log = (b.stdout || "") + (b.stderr || "");
    fs.writeFileSync(path.join(out, "build.log"), log);
    if (b.status !== 0) { console.log("[verify] BUILD FAILED. Last lines:\n" + log.split("\n").slice(-70).join("\n")); process.exit(1); }
    report.build = "ok";
  }
  const port = 4100 + slot;
  server = spawn(process.execPath, [path.join(webDir, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(port)], { cwd: webDir, stdio: "ignore" });
  const url = `http://localhost:${port}/`;
  for (let i = 0; ; i++) { try { if ((await fetch(url)).ok) break; } catch {} if (i > 60) throw new Error("server did not start"); await sleep(1000); }

  const browser = await chromium.launch();
  const watch = (page, tag) => {
    page.on("console", (m) => { if (m.type() === "error") report.consoleErrors.push(`${tag}: ${m.text().slice(0, 300)}`); });
    page.on("pageerror", (e) => report.consoleErrors.push(`${tag} pageerror: ${String(e).slice(0, 300)}`));
  };
  // 1) hero load filmstrip
  const d = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await d.newPage(); watch(page, "desktop");
  await page.goto(url, { waitUntil: "domcontentloaded" });
  const film = []; let last = 0;
  for (const t of [100, 400, 800, 1300, 2200, 4000]) { await sleep(t - last); last = t; const f = `film-${t}.png`; await page.screenshot({ path: path.join(out, f) }); film.push(f); }
  fs.copyFileSync(path.join(out, film.at(-1)), path.join(out, "fold-desktop.png"));
  // 2) desktop scroll chunks
  const dFiles = await chunks(page, "d", 26);
  report.desktopChunks = dFiles.length;
  report.desktopHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  await d.close();
  // 3) mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  page = await m.newPage(); watch(page, "mobile");
  await page.goto(url, { waitUntil: "load" }); await sleep(3000);
  await page.screenshot({ path: path.join(out, "fold-mobile.png") });
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (ov > 1) report.notes.push(`MOBILE HORIZONTAL OVERFLOW: page is ${ov}px wider than the 390px viewport`);
  const mFiles = await chunks(page, "m", 22);
  report.mobileChunks = mFiles.length;
  await m.close();
  // 4) reduced motion: is content visible without animation?
  const r = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  page = await r.newPage(); watch(page, "reduced");
  await page.goto(url, { waitUntil: "load" }); await sleep(1500);
  await page.screenshot({ path: path.join(out, "reduced-fold.png") });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.45)); await sleep(1200);
  await page.screenshot({ path: path.join(out, "reduced-mid.png") });
  const hidden = await page.evaluate(() => {
    let n = 0; const all = [...document.querySelectorAll("h1,h2,h3,p,li,a,button")];
    for (const el of all) { const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !el.textContent.trim()) continue;
      let e = el, o = 1; while (e) { o *= Number(getComputedStyle(e).opacity); e = e.parentElement; } if (o < 0.1) n++; }
    return n; });
  if (hidden) report.notes.push(`REDUCED MOTION: ${hidden} text elements in view are invisible (opacity<0.1) with prefers-reduced-motion`);
  await r.close();
  // 5) contact sheets
  await sheet(browser, film, 3, 600, "sheet-filmstrip.png", `${name} — hero load at 100/400/800/1300/2200/4000ms`);
  const dp = paged(dFiles, 9); for (let i = 0; i < dp.length; i++) await sheet(browser, dp[i], 3, 600, `sheet-desktop-${i + 1}.png`, `${name} — desktop 1440x900 scroll chunks (page ${i + 1}/${dp.length})`);
  const mp = paged(mFiles, 10); for (let i = 0; i < mp.length; i++) await sheet(browser, mp[i], 5, 300, `sheet-mobile-${i + 1}.png`, `${name} — mobile 390x844 scroll chunks (page ${i + 1}/${mp.length})`);
  await browser.close();
} catch (e) {
  report.notes.push(`VERIFY ERROR: ${e.message}`); console.log(`[verify] error: ${e.stack}`);
} finally {
  cleanup();
}
report.seconds = Math.round((Date.now() - t0) / 1000);
fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
console.log(`[verify] done in ${report.seconds}s -> ${out}`);
console.log(JSON.stringify({ ...report, consoleErrors: report.consoleErrors.slice(0, 12) }, null, 2));
console.log("Files: " + fs.readdirSync(out).filter((f) => f.startsWith("sheet") || f.startsWith("fold") || f.startsWith("reduced")).join(", "));
