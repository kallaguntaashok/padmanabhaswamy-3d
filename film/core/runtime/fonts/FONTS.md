# Bundled fonts

Renders must look the same on every machine, so the fonts a scene depends on are
shipped here instead of being borrowed from the host.

## Noto Sans Telugu

- Family: `Noto Sans Telugu`
- File: `NotoSansTelugu-subset.woff2` (subset used by the renderer)
- Source file: `NotoSansTelugu.ttf` (the upstream variable font, kept so the subset can be rebuilt)
- Upstream: https://github.com/google/fonts/tree/main/ofl/notosanstelugu
- Licence: SIL Open Font License, Version 1.1. Full text: `NotoSansTelugu-OFL.txt`
  (the OFL requires the licence to travel with the font, which is why it lives in this folder)
- Copyright: Copyright 2022 The Noto Project Authors (https://github.com/notofonts/telugu)

## What the subset keeps

Telugu (U+0C00-U+0C7F, 100 codepoints), basic Latin (U+0020-U+007E), NBSP, ZWNJ/ZWJ
(U+200C, U+200D, required for correct Telugu shaping), general punctuation and dashes,
quotes, bullet, ellipsis, and the rupee sign (U+20B9).

All OpenType layout features are retained (`--layout-features="*"`), so the Indic
conjuncts, vowel signs, half forms and reordering rules survive subsetting.

## Rebuilding the subset

    pip install fonttools brotli
    pyftsubset core/runtime/fonts/NotoSansTelugu.ttf \
      --unicodes="U+0C00-0C7F,U+0020-007E,U+00A0,U+200C,U+200D,U+2010-2015,U+2018-201F,U+2022,U+2026,U+20B9" \
      --layout-features="*" \
      --flavor=woff2 \
      --output-file=core/runtime/fonts/NotoSansTelugu-subset.woff2

If a scene needs a character outside that set, add its codepoint and rebuild; a missing
glyph falls back to the host font, which is exactly the non-determinism this avoids.
