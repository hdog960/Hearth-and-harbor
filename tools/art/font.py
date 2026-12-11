"""Build the Hearth Pixel web font from the 5x7 glyphs in pixel-font-v33.js.
python3 tools/art/font.py  ->  assets/fonts/hearth-pixel.ttf and .woff
One font pixel is 100 units (1000 per em), so the font is crisp at 10px, 20px and 30px."""
import os, re, json
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
# read the glyph table by running the font file in node (it is plain JS)
import subprocess
G = json.loads(subprocess.check_output(['node', '-e',
    "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.HearthPixelFont.glyphs))",
    os.path.abspath(os.path.join(ROOT, 'pixel-font-v33.js'))]))
G.setdefault("'", ['#', '#', '.', '.', '.', '.', '.'])

U = 100            # units per font pixel
ASC, DESC = 8, 2   # pixels above / below the baseline
CAP = 7            # glyph rows that sit on the baseline


def glyph(rows):
    pen = TTGlyphPen(None)
    h = len(rows)
    for r, row in enumerate(rows):
        # rows 0..6 sit above the baseline; rows 7+ are descenders
        y_top = (CAP - r) * U
        x = 0
        while x < len(row):
            if row[x] == '#':
                x0 = x
                while x < len(row) and row[x] == '#':
                    x += 1
                # clockwise rectangle for TrueType
                pen.moveTo((x0 * U, y_top)); pen.lineTo((x * U, y_top))
                pen.lineTo((x * U, y_top - U)); pen.lineTo((x0 * U, y_top - U)); pen.closePath()
            else:
                x += 1
    return pen.glyph(), (len(rows[0]) + 1) * U


def build():
    names = ['.notdef', 'space']
    cmap = {32: 'space'}
    glyphs = {'.notdef': TTGlyphPen(None).glyph(), 'space': TTGlyphPen(None).glyph()}
    metrics = {'.notdef': (600, 0), 'space': (400, 0)}
    for ch, rows in G.items():
        if ch == ' ':
            continue
        n = 'uni%04X' % ord(ch)
        g, adv = glyph(rows)
        glyphs[n] = g; metrics[n] = (adv, 0); names.append(n); cmap[ord(ch)] = n
    if ord('’') in cmap and ord("'") not in cmap:
        cmap[ord("'")] = cmap[ord('’')]
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(names)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=ASC * U, descent=-DESC * U)
    fb.setupNameTable({'familyName': 'Hearth Pixel', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=ASC * U, sTypoDescender=-DESC * U, usWinAscent=ASC * U, usWinDescent=DESC * U,
                sxHeight=5 * U, sCapHeight=7 * U)
    fb.setupPost()
    out = os.path.join(ROOT, 'assets', 'fonts')
    os.makedirs(out, exist_ok=True)
    fb.save(os.path.join(out, 'hearth-pixel.ttf'))
    fb.font.flavor = 'woff'
    fb.save(os.path.join(out, 'hearth-pixel.woff'))
    print(len(cmap), 'characters')


if __name__ == '__main__':
    build()
