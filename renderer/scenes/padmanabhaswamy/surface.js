/**
 * padmanabhaswamy-vaults · surface
 *
 * The three things that make primitive geometry read as CG, fixed in one place:
 *
 *   1. SHARP EDGES   every box gets a small chamfer (RoundedBoxGeometry), so corners catch a
 *                    highlight and the silhouette is not a razor.
 *   2. FLAT SURFACES every material gets a low-contrast procedural colour map, generated on a
 *                    canvas so the package stays self-contained (no image files).
 *   3. ONE ROUGHNESS every material gets a roughness map from the same noise, so specular
 *                    breaks up across the surface instead of sitting flat.
 *
 * Ambient occlusion is a post pass and lives in index.html (SSAOPass), not here.
 *
 * Contrast is deliberately low. Heavy procedural texture looks worse than none; the maps are
 * there to break up the flatness, not to be seen.
 */

import { RoundedBoxGeometry } from "../../node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* ------------------------------------------------------------------ bevels */

/**
 * A box with a chamfer. `radius` is a fraction of the smallest dimension, clamped so it can
 * never turn the object into soap. Segments 2 is enough for a highlight to catch the edge.
 */
export function roundedBoxGeometry(T, w, h, d, radiusFrac = 0.10) {
  const min = Math.min(w, h, d);
  // the chamfer is capped in absolute terms as well: a 20 m tower course must not round its own
  // silhouette, it only wants a chamfer a few centimetres wide to catch a highlight
  const r = Math.max(0.004, Math.min(min * radiusFrac, min * 0.45, 0.06));
  const seg = 2;
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

/* ------------------------------------------------------------------ noise */

function makeCanvas(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return [c, c.getContext("2d")];
}

// a small deterministic PRNG, so a rebuild looks the same as the last one
function prng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** soft blotches: the low-frequency variation that makes a surface look like a material */
function blotches(ctx, size, rand, count, spread, alpha) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size, y = rand() * size, r = size * (0.02 + rand() * 0.10);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const v = rand() < 0.5 ? 0 : 255;
    g.addColorStop(0, `rgba(${v},${v},${v},${alpha * (0.4 + rand() * 0.6)})`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/** fine grain: per-pixel noise, the tooth of the material */
function grain(ctx, size, rand, amp) {
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 2 * amp;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
}

function finish(T, canvas, repeat, srgb) {
  const tex = new T.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  if (srgb) tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ------------------------------------------------------------------ kinds */

const S = 512;

/** stone / plaster / concrete: grain, blotches, a few hairline cracks */
function stoneCanvases(seed) {
  const rand = prng(seed);
  const [c, x] = makeCanvas(S);
  x.fillStyle = "#d8d8d8";
  x.fillRect(0, 0, S, S);
  blotches(x, S, rand, 46, 1, 0.06);
  grain(x, S, rand, 6);
  // hairline cracks and bedding lines
  x.strokeStyle = "rgba(0,0,0,0.10)";
  for (let i = 0; i < 7; i++) {
    x.lineWidth = 0.7 + rand() * 1.1;
    x.beginPath();
    let px = rand() * S, py = rand() * S;
    x.moveTo(px, py);
    const steps = 6 + Math.floor(rand() * 8);
    let ang = rand() * Math.PI * 2;
    for (let k = 0; k < steps; k++) {
      ang += (rand() - 0.5) * 1.1;
      px += Math.cos(ang) * (8 + rand() * 22);
      py += Math.sin(ang) * (8 + rand() * 22);
      x.lineTo(px, py);
    }
    x.stroke();
  }
  const [r, rx] = makeCanvas(S);
  rx.fillStyle = "#d2d2d2";
  rx.fillRect(0, 0, S, S);
  blotches(rx, S, prng(seed + 7), 30, 1, 0.10);
  grain(rx, S, prng(seed + 11), 9);
  return { map: c, rough: r };
}

/** wood: directional figure along one axis, plus darker grain lines */
function woodCanvases(seed) {
  const rand = prng(seed);
  const [c, x] = makeCanvas(S);
  x.fillStyle = "#d4d4d4";
  x.fillRect(0, 0, S, S);
  // vertical bands of varying tone: the figure
  for (let i = 0; i < 90; i++) {
    const bx = rand() * S, bw = 1 + rand() * 9;
    const v = rand() < 0.5 ? 0 : 255;
    x.fillStyle = `rgba(${v},${v},${v},${0.03 + rand() * 0.07})`;
    x.fillRect(bx, 0, bw, S);
  }
  // grain lines: near-vertical, gently wandering
  x.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = `rgba(0,0,0,${0.05 + rand() * 0.09})`;
    x.lineWidth = 0.6 + rand() * 1.8;
    let px = rand() * S;
    x.beginPath();
    x.moveTo(px, -10);
    for (let y = 0; y < S + 10; y += 12) {
      px += (rand() - 0.5) * 5;
      x.lineTo(px, y);
    }
    x.stroke();
  }
  grain(x, S, rand, 4);
  const [r, rx] = makeCanvas(S);
  rx.fillStyle = "#c8c8c8";
  rx.fillRect(0, 0, S, S);
  for (let i = 0; i < 70; i++) {
    const bx = rand() * S, bw = 1 + rand() * 10;
    const v = rand() < 0.5 ? 0 : 255;
    rx.fillStyle = `rgba(${v},${v},${v},${0.05 + rand() * 0.10})`;
    rx.fillRect(bx, 0, bw, S);
  }
  grain(rx, S, prng(seed + 3), 8);
  return { map: c, rough: r };
}

/** metal: mottled patina plus fine scratches, and a rough map that patches */
function metalCanvases(seed) {
  const rand = prng(seed);
  const [c, x] = makeCanvas(S);
  x.fillStyle = "#dcdcdc";
  x.fillRect(0, 0, S, S);
  blotches(x, S, rand, 70, 1, 0.12);
  // scratches: short bright and dark strokes at any angle
  for (let i = 0; i < 120; i++) {
    const px = rand() * S, py = rand() * S, len = 6 + rand() * 40, ang = rand() * Math.PI * 2;
    x.strokeStyle = rand() < 0.5 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)";
    x.lineWidth = 0.5 + rand() * 0.9;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
    x.stroke();
  }
  grain(x, S, rand, 4);
  const [r, rx] = makeCanvas(S);
  rx.fillStyle = "#cfcfcf";
  rx.fillRect(0, 0, S, S);
  blotches(rx, S, prng(seed + 5), 44, 1, 0.13);
  grain(rx, S, prng(seed + 9), 10);
  return { map: c, rough: r };
}

/** cloth: a woven crosshatch, so a sack reads as cloth and not as a pot */
function clothCanvases(seed) {
  const rand = prng(seed);
  const [c, x] = makeCanvas(S);
  x.fillStyle = "#d6d6d6";
  x.fillRect(0, 0, S, S);
  const cell = 6;
  for (let i = 0; i < S / cell; i++) {
    for (let k = 0; k < S / cell; k++) {
      const up = (i + k) % 2 === 0;
      x.fillStyle = up ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.10)";
      x.fillRect(i * cell, k * cell, cell, cell);
    }
  }
  grain(x, S, rand, 5);
  blotches(x, S, rand, 20, 1, 0.05);
  const [r, rx] = makeCanvas(S);
  rx.fillStyle = "#d0d0d0";
  rx.fillRect(0, 0, S, S);
  for (let i = 0; i < S / cell; i++) {
    for (let k = 0; k < S / cell; k++) {
      const up = (i + k) % 2 === 0;
      rx.fillStyle = up ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.14)";
      rx.fillRect(i * cell, k * cell, cell, cell);
    }
  }
  grain(rx, S, prng(seed + 2), 8);
  return { map: c, rough: r };
}

const KINDS = { stone: stoneCanvases, wood: woodCanvases, metal: metalCanvases, cloth: clothCanvases };

/** cache one pair of canvases per kind, so the whole film shares the same material noise */
const cache = new Map();
function canvasesFor(kind, seed) {
  const key = `${kind}:${seed}`;
  if (!cache.has(key)) cache.set(key, KINDS[kind](seed));
  return cache.get(key);
}

/**
 * Dress a material with a procedural colour map and roughness map.
 * `repeat` is texels across the object: large ground planes want more, small props fewer.
 */
export function dress(T, mat, kind, { seed = 1, repeat = 2, mapStrength = 1, roughStrength = 1 } = {}) {
  const { map, rough } = canvasesFor(kind, seed);
  const m = finish(T, map, repeat, true);
  const r = finish(T, rough, repeat, false);
  mat.map = m;
  mat.roughnessMap = r;
  mat.color.multiplyScalar(mapStrength >= 1 ? 1 : 1);
  // the maps are low contrast; the strength knobs scale how far they move the surface
  mat.userData.mapStrength = mapStrength;
  mat.userData.roughStrength = roughStrength;
  mat.needsUpdate = true;
  return mat;
}

/**
 * The whole palette, dressed in one call. Each entry names its material kind and how coarse the
 * surface should be. Anything not listed is left alone.
 */
export function dressPalette(T, P) {
  const spec = {
    granite: ["stone", { seed: 11, repeat: 7 }],
    graniteDark: ["stone", { seed: 12, repeat: 7 }],
    stucco: ["stone", { seed: 13, repeat: 9 }],
    stuccoLight: ["stone", { seed: 14, repeat: 9 }],
    whitewash: ["stone", { seed: 15, repeat: 8 }],
    sand: ["stone", { seed: 16, repeat: 16 }],
    tarmac: ["stone", { seed: 17, repeat: 18 }],
    terracotta: ["stone", { seed: 18, repeat: 8 }],
    teak: ["wood", { seed: 21, repeat: 3 }],
    brass: ["metal", { seed: 31, repeat: 3 }],
    iron: ["metal", { seed: 32, repeat: 3 }],
    gold: ["metal", { seed: 33, repeat: 3 }],
  };
  for (const [name, [kind, opts]] of Object.entries(spec)) {
    if (P[name]) dress(T, P[name], kind, opts);
  }
  return P;
}
