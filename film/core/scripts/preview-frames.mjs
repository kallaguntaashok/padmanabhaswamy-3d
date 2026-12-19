#!/usr/bin/env node
/**
 * explainer-video · core/scripts/preview-frames.mjs
 * Renders a handful of stills from a scene at given times, for checking framing without
 * paying for a full render.
 *
 *   TARGET=styles/<style>/demo/index.html ASPECT=16:9 QS="aa=0&rs=0.55" OUTD=/tmp/shots \
 *     node core/scripts/preview-frames.mjs 1.0 4.0 6.2
 */
import fs from "node:fs";
import { startStaticServer, REPO_ROOT } from "../render/server.mjs";
import { chromium } from "playwright-core";
const times = process.argv.slice(2).map(Number);
const qs = process.env.QS || "aa=0&shadowmap=1024&shadowtype=pcf";
const TARGET = process.env.TARGET || "styles/ro-purifier-3d/demo/index.html";
const ASPECT = process.env.ASPECT || "9:16";
const VW = ASPECT === "9:16" ? 1080 : 1920;
const VH = ASPECT === "9:16" ? 1920 : 1080;
const outDir = process.env.OUTD || "/tmp/shots";
fs.mkdirSync(outDir, { recursive: true });
const t0 = Date.now();
const srv = await startStaticServer({ rootDir: REPO_ROOT, extraMount: null });
const browser = await chromium.launch({ headless: true, executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox","--disable-dev-shm-usage","--enable-webgl","--ignore-gpu-blocklist","--use-gl=angle","--use-angle=swiftshader","--hide-scrollbars","--mute-audio","--disable-gpu-watchdog"] });
const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("CONSOLE", m.type(), m.text().slice(0,300)); });
page.on("pageerror", (e) => console.log("PAGEERROR", e.message.slice(0,500)));
await page.goto(`${srv.baseUrl}/${TARGET}?aspect=${encodeURIComponent(ASPECT)}&capture=1&${qs}`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
console.log("ready in", Date.now()-t0, "ms");
for (const t of times) {
  const s = Date.now();
  await page.evaluate((x) => window.seekTo(x), t);
  const buf = await page.screenshot({ type: "jpeg", quality: 92 });
  fs.writeFileSync(`${outDir}/t${String(t).padStart(5,"0")}.jpg`, buf);
  console.log(`t=${t} ${Date.now()-s}ms ${buf.length}b`);
}
await ctx.close(); await browser.close(); await srv.close();
