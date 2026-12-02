#!/usr/bin/env python3
"""
Draws the "CC" favicon as outlined paths, so it doesn't depend on any font
being available where the icon is rendered. (An SVG used as a favicon is
rendered as an image: it can't load web fonts, so live <text> falls back to
whatever the OS has, which is how the previous single-"C" icon ended up in
Georgia.)

The letters are Playfair Display, the site's display face, taken from the
same self-hosted file the page uses, at a heavy weight: Playfair is a Didone,
and at tab size its hairlines vanish at the regular weight. Colours are the
dark chapters' (#171614 ground, #EDE8DF ink).

Needs fonttools and brotli (the font is a woff2); neither is a project
dependency, so run it from a throwaway venv:

    python3 -m venv /tmp/v && /tmp/v/bin/pip install fonttools brotli
    /tmp/v/bin/python tools/make-favicon.py

Writes:
  src/app/icon.svg        rounded, for browser tabs. Next serves it by file
                          convention.
  tools/apple-icon.svg    square and full-bleed (iOS applies its own mask);
                          only the source for the PNG below.

Safari and older browsers ignore SVG favicons, so src/app/favicon.ico
(16/32/48px, from icon.svg) and src/app/apple-icon.png (180px, from
apple-icon.svg) are raster copies, made by loading each SVG as an <img> at
the target size in headless Chromium and screenshotting it. Re-run that step
after changing anything here, or the two sets drift apart.
"""

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "src" / "fonts" / "playfair-display-latin-wght-normal.woff2"
OUT_DIR = ROOT / "src" / "app"

WEIGHT = 800
BG = "#171614"
INK = "#EDE8DF"
SIZE = 64
# Space kept clear around the letters, as a fraction of the icon.
MARGIN = 0.09
# Pull the second C in toward the first, as a fraction of the em. Negative
# tracking reads as a monogram rather than two separate letters.
TRACKING = -0.045


def build_paths() -> tuple[str, tuple[float, float, float, float]]:
    font = instantiateVariableFont(TTFont(FONT), {"wght": WEIGHT})
    glyphs = font.getGlyphSet()
    name = font.getBestCmap()[ord("C")]
    upm = font["head"].unitsPerEm
    advance = glyphs[name].width

    # Layout in font units, y up: two Cs, the second tucked in.
    step = advance + TRACKING * upm
    placements = [0.0, step]

    # Ink bounds of the pair, to centre on the ink rather than the advance.
    bp = BoundsPen(glyphs)
    for dx in placements:
        glyphs[name].draw(TransformPen(bp, (1, 0, 0, 1, dx, 0)))
    xmin, ymin, xmax, ymax = bp.bounds
    ink_w, ink_h = xmax - xmin, ymax - ymin

    inner = SIZE * (1 - 2 * MARGIN)
    scale = min(inner / ink_w, inner / ink_h)
    # Centre the ink in the icon; flip y (font units are y-up, SVG is y-down).
    tx = (SIZE - ink_w * scale) / 2 - xmin * scale
    ty = (SIZE + ink_h * scale) / 2 + ymin * scale

    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    for dx in placements:
        glyphs[name].draw(
            TransformPen(pen, (scale, 0, 0, -scale, tx + dx * scale, ty))
        )
    return pen.getCommands(), (xmin, ymin, xmax, ymax)


def main() -> None:
    d, _ = build_paths()
    letters = f'<path d="{d}" fill="{INK}"/>'

    tab = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">\n'
        f'  <rect width="{SIZE}" height="{SIZE}" rx="14" fill="{BG}"/>\n'
        f"  {letters}\n"
        f"</svg>\n"
    )
    apple = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}">\n'
        f'  <rect width="{SIZE}" height="{SIZE}" fill="{BG}"/>\n'
        f"  {letters}\n"
        f"</svg>\n"
    )
    (OUT_DIR / "icon.svg").write_text(tab)
    (ROOT / "tools" / "apple-icon.svg").write_text(apple)
    print(f"wrote src/app/icon.svg, tools/apple-icon.svg ({len(d)} bytes of path)")


if __name__ == "__main__":
    main()
