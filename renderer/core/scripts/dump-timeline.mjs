#!/usr/bin/env node
/**
 * explainer-video · core/scripts/dump-timeline.mjs
 * Loads a scene the same way the renderer does and writes its shot timeline to JSON,
 * so narration-check can compare the picture against the measured narration.
 *
 *   node core/scripts/dump-timeline.mjs <style-or-html> --aspect 16:9 --out timeline.json
 */

import fs from "node:fs";
import path from "node:path";
import { startStaticServer, REPO_ROOT } from "../render/server.mjs";
import { launchHeadlessBrowser, resolveTargetUrl } from "../render/browser.mjs";

const args = process.argv.slice(2);
const getOpt = (flag, def = null) => {
  const i = args.indexOf(flag);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : def;
};
const target = args[0];
if (!target) {
  console.error("usage: node core/scripts/dump-timeline.mjs <style-or-html> [--aspect 16:9] [--out timeline.json]");
  process.exit(2);
}
const aspect = getOpt("--aspect", "16:9");
const out = getOpt("--out", "timeline.json");

const resolved = resolveTargetUrl(target, "", REPO_ROOT);
const srv = await startStaticServer({ rootDir: REPO_ROOT, extraMount: resolved.extraMount });
const browser = await launchHeadlessBrowser();
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const extra = resolved.extraQuery ? `&${resolved.extraQuery}` : "";
  const url = `${srv.baseUrl}${resolved.urlPath}?aspect=${encodeURIComponent(aspect)}&capture=1${extra}`;
  await page.goto(url, { waitUntil: "networkidle", timeout: Number(process.env.EXPLAINER_GOTO_TIMEOUT_MS || 60000) });
  await page.waitForFunction(() => window.READY === true, null, { timeout: Number(process.env.EXPLAINER_READY_TIMEOUT_MS || 120000) });
  const timeline = await page.evaluate(() => ({
    duration: window.DUR,
    aspect: window.STAGE ? window.STAGE.aspect : null,
    shots: window.SHOT_TIMELINE || (window.STAGE && window.STAGE.meta && window.STAGE.meta.chapters) || [],
  }));
  fs.writeFileSync(path.resolve(out), JSON.stringify(timeline, null, 2) + "\n");
  console.log(JSON.stringify({ ok: true, out: path.resolve(out), shots: timeline.shots.length, duration: timeline.duration }, null, 2));
  await context.close();
} finally {
  await browser.close();
  await srv.close();
}
