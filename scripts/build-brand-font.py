#!/usr/bin/env python3
"""Genera src/fonts/neokult.woff2 a partir de los contornos de scripts/neokult-glyphs.json.

Requiere: pip install fonttools brotli
"""
import json
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen

ROOT = Path(__file__).resolve().parent
data = json.loads((ROOT / "neokult-glyphs.json").read_text())

UPM, CAP = 1000, data["capHeight"]
names = [".notdef", "space", *data["glyphs"]]
charstrings, metrics = {}, {}

for name in names:
    glyph = data["glyphs"].get(name)
    advance = glyph["advance"] if glyph else 260
    pen = T2CharStringPen(advance, None)
    for contour in glyph["contours"] if glyph else []:
        pen.moveTo(contour[0][0])
        for segment in contour[1:]:
            if len(segment) == 1:
                pen.lineTo(segment[0])
            else:
                pen.curveTo(*segment)
        pen.closePath()
    charstrings[name] = pen.getCharString()
    metrics[name] = (advance, 0)

cmap = {32: "space"}
for letter in data["glyphs"]:
    cmap[ord(letter)] = cmap[ord(letter.lower())] = letter

fb = FontBuilder(UPM, isTTF=False)
fb.setupGlyphOrder(names)
fb.setupCharacterMap(cmap)
fb.setupCFF("NeokultDisplay", {"FullName": "Neokult Display"}, charstrings, {})
fb.setupHorizontalMetrics(metrics)
fb.setupHorizontalHeader(ascent=800, descent=-200)
fb.setupNameTable({"familyName": "Neokult Display", "styleName": "Regular"})
fb.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200, sCapHeight=CAP)
fb.setupPost()
fb.font.flavor = "woff2"
out = ROOT.parent / "src" / "fonts" / "neokult.woff2"
fb.save(out)
print(out, out.stat().st_size, "bytes")
