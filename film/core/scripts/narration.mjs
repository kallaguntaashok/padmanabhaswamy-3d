#!/usr/bin/env node
/**
 * explainer-video · core/scripts/narration.mjs
 *
 * Turns a narration script + one audio file per line into the timing file a scene reads.
 * Shot boundaries come from the measured audio, never from a guess.
 *
 *   node core/scripts/narration.mjs --script narration/<piece>/script.json
 *
 * script.json:
 * {
 *   "piece": "hyderabad-water",
 *   "fps": 30,
 *   "gap": 0.30,            // silence between lines (seconds)
 *   "lead": 0.40,           // silence before the first line
 *   "tail": 0.80,           // silence after the last line
 *   "lines": [
 *     { "shot": "wide", "text": "తెలుగు వాక్యం", "audio": "line_01.wav" },
 *     ...
 *   ]
 * }
 *
 * Writes <piece>/timings.json (per line: measured duration, start, end; per shot the same)
 * and <piece>/narration.wav (all lines + gaps concatenated, ready for --audio).
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_SCRIPTS = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT_DIR = path.resolve(REPO_SCRIPTS, "../..");

const args = process.argv.slice(2);
const getOpt = (flag, def = null) => {
  const i = args.indexOf(flag);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : def;
};

const scriptPath = getOpt("--script");
if (!scriptPath) {
  console.error("usage: node core/scripts/narration.mjs --script <script.json> [--audio-dir <dir>] [--out <timings.json>] [--gap s] [--lead s] [--tail s]");
  process.exit(2);
}
const scriptAbs = path.resolve(scriptPath);
const scriptDir = path.dirname(scriptAbs);
const script = JSON.parse(fs.readFileSync(scriptAbs, "utf8"));
const audioDir = path.resolve(getOpt("--audio-dir", path.join(scriptDir, "audio")));
const outPath = path.resolve(getOpt("--out", path.join(scriptDir, "timings.json")));
const gap = Number(getOpt("--gap", script.gap ?? 0.3));
const lead = Number(getOpt("--lead", script.lead ?? 0.4));
const tail = Number(getOpt("--tail", script.tail ?? 0.8));
const fps = Number(getOpt("--fps", script.fps ?? 30));
const lines = script.lines || [];
if (!lines.length) {
  console.error("script has no lines");
  process.exit(2);
}

function wavDuration(file) {
  const out = execFileSync("ffprobe", [
    "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file,
  ], { encoding: "utf8" }).trim();
  const d = Number(out);
  if (!Number.isFinite(d) || d <= 0) throw new Error(`could not measure ${file}`);
  return d;
}

// Every character in the script must exist in the bundled font, or the caption renders tofu
// on a machine that has no Telugu face installed. Checked here, before a frame is rendered.
const allText = lines.map((l) => l.text || "").join("\n");
try {
  const coverage = execFileSync("python3", [
    path.join(REPO_SCRIPTS, "font-coverage.py"),
    path.join(REPO_ROOT_DIR, "core/runtime/fonts/NotoSansTelugu-subset.woff2"),
  ], { input: allText, encoding: "utf8" });
  const result = JSON.parse(coverage);
  if (result.missing.length) {
    console.error(`font coverage: ${result.missing.length} character(s) missing from the bundled subset: ${result.missing.join(" ")} (${result.codepoints.join(" ")})`);
    if (args.includes("--strict")) process.exit(1);
  } else {
    console.error(`font coverage: all ${[...new Set(allText.replace(/\s/g, ""))].length} distinct characters present`);
  }
} catch (err) {
  console.error("font coverage check skipped:", err.message.split("\n")[0]);
}

const measured = [];
let cursor = lead;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const file = path.join(audioDir, line.audio || `line_${String(i + 1).padStart(2, "0")}.wav`);
  if (!fs.existsSync(file)) {
    console.error(`missing audio for line ${i + 1} (${line.shot}): ${file}`);
    process.exit(1);
  }
  const duration = wavDuration(file);
  const start = cursor;
  const end = start + duration;
  measured.push({ i, shot: line.shot, text: line.text, file: path.relative(scriptDir, file), duration: round(duration), start: round(start), end: round(end) });
  cursor = end + gap;
}
const total = round(cursor - gap + tail);

const timings = {
  piece: script.piece || path.basename(scriptDir),
  fps,
  gap,
  lead,
  tail,
  total,
  lines: measured,
  shots: measured.map((l) => ({ shot: l.shot, line: l.i, start: l.start, end: l.end, duration: l.duration, text: l.text })),
};
fs.writeFileSync(outPath, JSON.stringify(timings, null, 2) + "\n");

// Concatenate the lines with their gaps into one narration track for --audio.
const silence = path.join(scriptDir, "_silence.wav");
const buildSilence = (seconds, file) =>
  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", String(seconds), "-c:a", "pcm_s16le", file]);
buildSilence(lead, path.join(scriptDir, "_lead.wav"));
buildSilence(gap, silence);
buildSilence(tail, path.join(scriptDir, "_tail.wav"));

const inputs = [];
const filters = [];
const order = [];
let n = 0;
const push = (file) => {
  inputs.push("-i", file);
  filters.push(`[${n}:a]aresample=44100,aformat=sample_fmts=s16:channel_layouts=mono[a${n}]`);
  order.push(`[a${n}]`);
  n++;
};
push(path.join(scriptDir, "_lead.wav"));
measured.forEach((l, idx) => {
  push(path.resolve(scriptDir, l.file));
  if (idx < measured.length - 1) push(silence);
});
push(path.join(scriptDir, "_tail.wav"));
const narrationWav = path.join(scriptDir, "narration.wav");
execFileSync("ffmpeg", [
  "-y", "-v", "error", ...inputs,
  "-filter_complex", `${filters.join(";")};${order.join("")}concat=n=${n}:v=0:a=1[out]`,
  "-map", "[out]", "-c:a", "pcm_s16le", narrationWav,
]);
for (const f of ["_lead.wav", "_tail.wav", "_silence.wav"]) fs.rmSync(path.join(scriptDir, f), { force: true });

const wavTotal = wavDuration(narrationWav);
console.log(JSON.stringify({
  ok: true,
  piece: timings.piece,
  lines: measured.length,
  total: timings.total,
  narrationWav,
  narrationDuration: round(wavTotal),
  timings: outPath,
}, null, 2));

function round(v) { return Math.round(v * 1000) / 1000; }
