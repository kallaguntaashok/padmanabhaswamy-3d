#!/usr/bin/env node
/**
 * explainer-video · core/scripts/narration-check.mjs
 *
 * Compares the picture's shot boundaries with the narration's measured line durations
 * and reports every shot that drifts. Run it after a timing change and before a render.
 *
 *   node core/scripts/narration-check.mjs --timings narration/<piece>/timings.json \
 *        --timeline timeline.json [--tolerance 0.15] [--units] [--max-shot 7.5]
 *
 * --units compares per narration line instead of per shot, for scenes that cut several
 * times inside one line. --max-shot flags any shot longer than the given seconds.
 *
 * Exit code 1 when any shot drifts past the tolerance, so a drifted cut cannot ship quietly.
 */

import fs from "node:fs";

const args = process.argv.slice(2);
const getOpt = (flag, def = null) => {
  const i = args.indexOf(flag);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : def;
};
const timingsPath = getOpt("--timings");
const timelinePath = getOpt("--timeline");
const tolerance = Number(getOpt("--tolerance", 0.15));
if (!timingsPath || !timelinePath) {
  console.error("usage: node core/scripts/narration-check.mjs --timings <timings.json> --timeline <timeline.json> [--tolerance 0.15]");
  process.exit(2);
}
const timings = JSON.parse(fs.readFileSync(timingsPath, "utf8"));
const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf8"));

// Two modes. Shot-level: one narration line per shot (timings.shots). Unit-level: several
// shots per narration line (timings.lines) - the picture may cut freely inside a line, but
// every line's span must match the picture's span for that unit, and units must tile the audio.
const unitMode = args.includes("--units") || (Array.isArray(timings.lines) && !Array.isArray(timings.shots));
const picture = unitMode
  ? (timings.lines || []).map((line, i) => {
      const group = (timeline.shots || []).filter((s) => (s.unit !== undefined ? Number(s.unit) === i : String(s.name || s.shot).split(":")[0] === line.shot));
      if (!group.length) return { name: line.shot, start: null, end: null, duration: null };
      return { name: line.shot, start: group[0].start, end: group[group.length - 1].end, duration: group[group.length - 1].end - group[0].start, shots: group.length };
    })
  : (timeline.shots || []).map((s) => ({ name: s.name || s.shot, start: s.start, end: s.end, duration: s.end - s.start }));
const narration = unitMode
  ? (timings.lines || []).map((s) => ({ name: s.shot, start: s.start, end: s.end, duration: s.duration }))
  : (timings.shots || []).map((s) => ({ name: s.shot, start: s.start, end: s.end, duration: s.duration }));

const rows = [];
let failures = 0;
let holds = 0;
const count = Math.max(picture.length, narration.length);
for (let i = 0; i < count; i++) {
  const p = picture[i];
  const n = narration[i];
  if (!p || !n || p.start === null) {
    rows.push({ i, shot: (p && p.name) || (n && n.name), picture: p ? p.duration : null, narration: n ? n.duration : null, startDrift: null, durDrift: null, status: "MISSING" });
    failures++;
    continue;
  }
  const startDrift = Math.round((p.start - n.start) * 1000) / 1000;
  const durDrift = Math.round((p.duration - n.duration) * 1000) / 1000;
  const nameMatch = p.name === n.name;
  let status = "ok";
  if (!nameMatch) status = "SHOT-MISMATCH";
  else if (Math.abs(startDrift) > tolerance) status = "DRIFT";
  else if (durDrift < -tolerance) status = "CUT-SHORT";
  else if (durDrift > tolerance) { status = "HOLD"; holds++; }
  if (status === "SHOT-MISMATCH" || status === "DRIFT" || status === "CUT-SHORT") failures++;
  rows.push({ i, shot: p.name, narrationShot: n.name, picture: round(p.duration), narration: round(n.duration), startDrift, durDrift, status });
}
// A shot that runs past the long-shot limit breaks the piece's cut rhythm.
const maxShot = Number(getOpt("--max-shot", 0));
const longShots = maxShot > 0 ? (timeline.shots || []).filter((s) => s.end - s.start > maxShot + 1e-6) : [];
const pictureTotal = picture.length ? picture[picture.length - 1].end : 0;
const narrationTotal = timings.total;
const totalDrift = round(pictureTotal - narrationTotal);

console.log("shot                 picture   narration   start   duration   status");
for (const r of rows) {
  const name = String(r.shot || "?").padEnd(20);
  const pic = r.picture === null ? "   -  " : r.picture.toFixed(2).padStart(7);
  const nar = r.narration === null ? "   -  " : r.narration.toFixed(2).padStart(9);
  const sd = r.startDrift === null ? "  -  " : (r.startDrift >= 0 ? "+" : "") + r.startDrift.toFixed(2).padStart(5);
  const dd = r.durDrift === null ? "   -   " : (r.durDrift >= 0 ? "+" : "") + r.durDrift.toFixed(2).padStart(6);
  console.log(`${name} ${pic} ${nar} ${sd} ${dd}   ${r.status}`);
}
console.log(`\npicture total ${pictureTotal.toFixed(2)}s  narration total ${narrationTotal.toFixed(2)}s  drift ${totalDrift >= 0 ? "+" : ""}${totalDrift.toFixed(2)}s  tolerance ±${tolerance}s`);
if (Math.abs(totalDrift) > tolerance) failures++;
for (const s of longShots) console.log(`LONG SHOT ${String(s.name).padEnd(28)} ${(s.end - s.start).toFixed(2)}s > ${maxShot}s`);
if (longShots.length) failures++;
if (unitMode) console.log(`mode: unit-level (${picture.length} narration lines, ${(timeline.shots || []).length} shots)`);
if (holds) console.log(`note: ${holds} shot(s) hold longer than their line (a deliberate hold is fine, a gap is not)`);
if (failures) {
  console.error(`FAIL: ${failures} problem(s)`);
  process.exit(1);
}
console.log("PASS: every shot matches its narration line");
function round(v) { return Math.round(v * 1000) / 1000; }
