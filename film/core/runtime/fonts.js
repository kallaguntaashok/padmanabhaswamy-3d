/**
 * explainer-video · core/runtime/fonts.js
 * Bundled webfonts, loaded before the stage reports READY so a render is identical
 * on every machine instead of depending on whatever the host has installed.
 *
 * Noto Sans Telugu (subset) is shipped under the SIL Open Font License 1.1.
 * See core/runtime/fonts/NotoSansTelugu-OFL.txt and core/runtime/fonts/FONTS.md.
 */

export const BUNDLED_FONTS = [
  {
    family: "Noto Sans Telugu",
    url: "/topics/padmanabhaswamy/core/runtime/fonts/NotoSansTelugu-subset.woff2",
    descriptors: { weight: "100 900", style: "normal", display: "block" },
  },
];

let _promise = null;

export function ensureFonts(timeoutMs = 8000) {
  if (_promise) return _promise;
  _promise = (async () => {
    if (typeof document === "undefined" || !document.fonts) {
      window.FONTS_READY = false;
      return { loaded: [], failed: ["no document.fonts"] };
    }
    const loaded = [];
    const failed = [];
    for (const font of BUNDLED_FONTS) {
      try {
        const face = new FontFace(font.family, `url(${font.url})`, font.descriptors);
        await face.load();
        document.fonts.add(face);
        loaded.push(font.family);
      } catch (err) {
        failed.push(`${font.family}: ${err && err.message ? err.message : err}`);
      }
    }
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
    window.FONTS_READY = failed.length === 0;
    window.FONTS_LOADED = loaded;
    window.FONTS_FAILED = failed;
    if (failed.length) console.error("[fonts] failed to load:", failed.join(" | "));
    return { loaded, failed };
  })();
  return _promise;
}

/** Font stack for canvas text: bundled Telugu first, then the host's sans stack. */
export const TEXT_STACK = '"Noto Sans Telugu", Inter, "Segoe UI", Roboto, "Noto Sans", sans-serif';
