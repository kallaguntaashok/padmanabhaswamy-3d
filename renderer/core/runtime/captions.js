/**
 * explainer-video · core/runtime/captions.js
 * Caption layout for both aspects. Telugu needs the bundled font (core/runtime/fonts.js);
 * every helper here stays inside the stage safe area so a caption never sits under a
 * platform UI bar on 9:16 or off the edge on 16:9.
 */

import { TEXT_STACK } from "./fonts.js";

export function captionFont(size, weight = 600) {
  return `${weight} ${Math.round(size)}px ${TEXT_STACK}`;
}

/** Word-wrap for space separated scripts (Telugu, English). Returns the lines. */
export function wrapLines(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

/**
 * Draws a caption block inside the safe area.
 * opts: { size, weight, color, stroke, lineGap, alpha, align, band }
 * Returns { height, lines } so a scene (or readcheck) can reserve room.
 */
export function drawCaption(st, text, opts = {}) {
  const {
    size = null,
    weight = 600,
    color = "#f4f8fb",
    stroke = "rgba(6,10,14,0.82)",
    lineGap = 1.32,
    alpha = 1,
    align = "center",
    band = null,
  } = opts;
  if (alpha <= 0.01 || !text) return { height: 0, lines: [] };
  const g = st.ctx;
  const safe = st.safe;
  // 9:16 gets a smaller type size relative to the frame than 16:9 at the same pixel size
  const fontSize = size || Math.round(st.isPortrait ? 46 : 44);
  const lineHeight = Math.round(fontSize * lineGap);
  g.save();
  g.font = captionFont(fontSize, weight);
  g.textAlign = align === "center" ? "center" : align;
  g.textBaseline = "middle";
  const maxWidth = safe.w - (st.isPortrait ? 24 : 48);
  const lines = wrapLines(g, text, maxWidth);
  const blockHeight = lines.length * lineHeight;
  const cx = align === "center" ? safe.x + safe.w / 2 : safe.x;
  const lastBaseline = safe.y + safe.h - Math.round(fontSize * 0.35);
  const firstBaseline = lastBaseline - (lines.length - 1) * lineHeight;

  if (band) {
    const pad = Math.round(fontSize * 0.7);
    const top = firstBaseline - lineHeight / 2 - pad * 0.35;
    const h = blockHeight + pad;
    const grad = g.createLinearGradient(0, top - pad, 0, top + h + pad);
    grad.addColorStop(0, "rgba(6,9,13,0)");
    grad.addColorStop(0.45, `rgba(6,9,13,${0.55 * band})`);
    grad.addColorStop(1, `rgba(6,9,13,${0.8 * band})`);
    g.globalAlpha = alpha;
    g.fillStyle = grad;
    g.fillRect(0, top - pad, st.W, h + pad * 2);
    g.globalAlpha = 1;
  }

  g.globalAlpha = alpha;
  g.lineJoin = "round";
  lines.forEach((line, i) => {
    const y = firstBaseline + i * lineHeight;
    if (stroke) {
      g.lineWidth = Math.max(2, fontSize * 0.13);
      g.strokeStyle = stroke;
      g.strokeText(line, cx, y);
    }
    g.fillStyle = color;
    g.fillText(line, cx, y);
  });
  g.restore();
  return { height: blockHeight, lines };
}

/** A small label used for part callouts; same font stack, so Telugu part names work. */
export function drawLabel(st, text, x, y, opts = {}) {
  const { size = 40, weight = 600, color = "#f4f8fb", stroke = "rgba(6,10,14,0.85)", alpha = 1, align = "left" } = opts;
  if (alpha <= 0.01) return;
  const g = st.ctx;
  g.save();
  g.globalAlpha = alpha;
  g.font = captionFont(size, weight);
  g.textAlign = align;
  g.textBaseline = "middle";
  if (stroke) {
    g.lineWidth = Math.max(2, size * 0.14);
    g.strokeStyle = stroke;
    g.strokeText(text, x, y);
  }
  g.fillStyle = color;
  g.fillText(text, x, y);
  g.restore();
}
