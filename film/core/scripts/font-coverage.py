#!/usr/bin/env python3
"""Checks that every character a narration script uses exists in the bundled font subset.
Reads text on stdin, prints JSON: {"missing": [...], "codepoints": ["0x..."]}.

  python3 core/scripts/font-coverage.py core/runtime/fonts/NotoSansTelugu-subset.woff2 < text.txt
"""
import json
import sys
from fontTools.ttLib import TTFont

font_path = sys.argv[1]
text = sys.stdin.read()
font = TTFont(font_path)
cmap = font.getBestCmap()
missing = sorted({c for c in text if not c.isspace() and ord(c) not in cmap})
print(json.dumps({
    "font": font_path,
    "missing": missing,
    "codepoints": [hex(ord(c)) for c in missing],
}, ensure_ascii=False))
