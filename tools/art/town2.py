"""Town landmarks: festival stand, notice boards, bug stand, museum, grove gate, nature finds."""
import math, os, re
from kit import Spr, noise

# --- the same 3x5 pixel face the game uses (parsed from pixel-font-v33.js so there is one source)
_src = open(os.path.join(os.path.dirname(__file__), '..', '..', 'pixel-font-v33.js')).read()
_block = _src[_src.find('const S={'):_src.find('};', _src.find('const S={'))]
SMALL = {k: v.split("','") for k, v in re.findall(r"'(.)':\['([^\]]*)'\]", _block)}

def text(s, x, y, msg, col):
    cx = x
    for ch in msg.upper():
        g = SMALL.get(ch, SMALL.get(' '))
        for r, row in enumerate(g):
            for c, p in enumerate(row):
                if p == '#':
                    s.set(cx + c, y + r, col)
        cx += len(g[0]) + 1
    return cx - x - 1

def text_w(msg):
    return sum(len(SMALL.get(ch, SMALL[' '])[0]) + 1 for ch in msg.upper()) - 1

def plank_board(s, x, y, w, h, title, band='l2', band2='l1'):
    s.rect(x, y, w, h, 'w2'); s.rect(x + 2, y + 2, w - 4, h - 4, 'w4')
    s.hline(x, x + w - 1, y, 'w3'); s.hline(x, x + w - 1, y + h - 1, 'w0'); s.vline(x, y, y + h - 1, 'w3')
    s.dither(x + 2, y + 2, w - 4, h - 4, 'p3', .1, 31)
    s.rect(x + 2, y + 2, w - 4, 7, band); s.hline(x + 2, x + w - 3, y + 8, band2)
    tw = text_w(title)
    text(s, x + (w - tw) // 2, y + 3, title, 'fw')

def festival_stand(season):
    s = Spr(42, 46)
    band, band2, icon = [('cloth1', 'cloth0', 'blossom'), ('h2', 'h1', 'sun'), ('fo', 'h0', 'leaf'), ('t2', 't1', 'snow')][season]
    for x in (7, 32):
        s.rect(x, 14, 3, 31, 'w1'); s.vline(x, 14, 44, 'w2')
    s.rect(1, 2, 40, 17, 'w2'); s.rect(3, 4, 36, 13, 'linen'); s.hline(1, 40, 2, 'w3'); s.hline(1, 40, 18, 'w0')
    for x in range(3, 39):                                     # bunting
        if (x // 3) % 2 == 0:
            s.set(x, 4, band); s.set(x, 5, band if (x % 3) else band2)
        else:
            s.set(x, 4, 'fy')
    cx, cy = 21, 11
    if icon == 'blossom':
        for dx, dy in ((0, -2), (-2, 0), (2, 0), (0, 2), (-1, -1), (1, 1), (1, -1), (-1, 1)):
            s.set(cx + dx, cy + dy, 'fp')
        s.set(cx, cy, 'fy')
    elif icon == 'sun':
        s.ellipse(cx, cy, 2.5, 2.5, 'fy'); s.set(cx - 1, cy - 1, 'warm2')
        for dx, dy in ((0, -4), (0, 4), (-4, 0), (4, 0)):
            s.set(cx + dx, cy + dy, 'h2')
    elif icon == 'leaf':
        s.poly([(cx - 3, cy + 2), (cx, cy - 3), (cx + 3, cy + 2)], 'fo'); s.line(cx, cy - 2, cx, cy + 3, 'h0')
    else:
        for i in range(-3, 4):
            s.set(cx + i, cy, 'fw'); s.set(cx, cy + i, 'fw')
        for i in (-2, 2):
            s.set(cx + i, cy + i, 'gl2'); s.set(cx + i, cy - i, 'gl2')
    text(s, 7, 21, 'FESTIVAL', 'fw')                         # plaque
    s.rect(5, 20, 32, 7, band2); s.hline(5, 36, 20, band)
    text(s, 7, 21, 'FESTIVAL', 'fw')
    s.outline('out')
    return s

def notice_board(title, band, band2, notes):
    s = Spr(36, 42)
    for x in (6, 27):
        s.rect(x, 18, 3, 23, 'w1'); s.vline(x, 18, 40, 'w2')
    plank_board(s, 0, 2, 36, 22, title, band, band2)
    for (x, y, w, h, c) in notes:
        s.rect(x, y, w, h, c); s.set(x + w // 2, y, 'fr'); s.hline(x + 1, x + w - 2, y + 2, 's2')
    s.rect(1, 0, 34, 2, 'w1'); s.hline(1, 34, 0, 'w2')
    s.outline('out')
    return s

def bug_stand():
    s = Spr(28, 38)
    for x in (5, 21):
        s.rect(x, 16, 3, 21, 'w1'); s.vline(x, 16, 36, 'w2')
    s.rect(1, 3, 26, 15, 'w2'); s.rect(3, 5, 22, 11, 'p4'); s.hline(1, 26, 3, 'w3'); s.hline(1, 26, 17, 'w0')
    # butterfly icon
    for (x, y, c) in [(10, 7, 'fo'), (9, 8, 'fo'), (10, 8, 'fy'), (9, 9, 'fo'), (17, 7, 'fo'), (18, 8, 'fo'), (17, 8, 'fy'), (18, 9, 'fo'),
                      (10, 11, 'h1'), (17, 11, 'h1'), (11, 10, 'fo'), (16, 10, 'fo')]:
        s.set(x, y, c)
    for y in range(7, 13):
        s.set(13, y, 'out2'); s.set(14, y, 'out2')
    s.set(12, 6, 'out2'); s.set(15, 6, 'out2')
    s.line(23, 2, 26, 0, 'w1'); s.ellipse(26, 3, 3, 3, 'fw')     # little net
    s.outline('out')
    return s

def museum():
    W, H = 98, 66
    s = Spr(W, H)
    l, r, top, base = 6, 91, 22, 59
    s.rect(l, top, r - l + 1, base - top + 1, 'c2')
    for y in range(top + 2, base, 4):                          # ashlar stone courses
        s.hline(l, r, y, 'c1')
        for x in range(l + (y // 4 % 2) * 4, r, 8):
            s.set(x, y + 1, 'c1'); s.set(x, y + 2, 'c1'); s.set(x, y + 3, 'c1')
    s.rect(r - 5, top, 6, base - top + 1, 'c1'); s.vline(r - 6, top, base, 'c0')
    # columns
    for cx in (14, 30, 67, 83):
        s.rect(cx - 2, top + 4, 5, base - top - 8, 'c3'); s.vline(cx + 2, top + 4, base - 5, 'c1'); s.vline(cx - 2, top + 4, base - 5, 'fw')
        s.rect(cx - 3, top + 3, 7, 2, 'c1'); s.rect(cx - 3, base - 5, 7, 2, 'c1')
    # arched windows between columns
    for wx in (22, 75):
        s.rect(wx - 4, top + 12, 9, 14, 'gl1'); s.ellipse(wx + .5, top + 12, 4.5, 4, 'gl1'); s.vline(wx, top + 9, top + 25, 'w2')
        s.hline(wx - 4, wx + 4, top + 18, 'w2'); s.set(wx - 2, top + 11, 'gl2'); s.set(wx - 3, top + 13, 'gl2')
        s.hline(wx - 5, wx + 5, top + 26, 'c3')
    # grand door
    dx = W // 2
    s.rect(dx - 9, top + 12, 19, base - top - 12, 's1'); s.ellipse(dx + .5, top + 13, 9.5, 7, 's1')
    s.rect(dx - 7, top + 14, 15, base - top - 14, 'w2'); s.ellipse(dx + .5, top + 14, 7.5, 5, 'w2')
    s.vline(dx, top + 10, base - 1, 'w1'); s.set(dx - 2, top + 28, 'gold'); s.set(dx + 2, top + 28, 'gold')
    s.rect(dx - 5, top + 13, 4, 5, 'gl1'); s.rect(dx + 2, top + 13, 4, 5, 'gl1')
    # copper-green roof with pediment
    s.rect(1, 14, W - 2, 8, 't2'); s.hline(1, W - 2, 14, 't3'); s.hline(1, W - 2, 21, 't0'); s.hline(1, W - 2, 22, 'c0')
    for x in range(3, W - 2, 4):
        s.vline(x, 16, 20, 't1')
    for i in range(14):
        s.hline(dx - 3 * i - 2, dx + 3 * i + 2, 1 + i, 't2')
        s.set(dx - 3 * i - 2, 1 + i, 't3'); s.set(dx + 3 * i + 2, 1 + i, 't0')
    for i in range(3, 12):
        s.hline(dx - 3 * i + 7, dx + 3 * i - 7, 1 + i, 'c2') if i > 4 else None
    s.ellipse(dx, 9, 3, 3, 'gold'); s.set(dx - 1, 8, 'gold2'); s.set(dx, 9, 'h1')     # emblem
    # steps
    s.rect(dx - 16, base + 1, 33, 2, 's2'); s.hline(dx - 16, dx + 16, base + 1, 's3')
    s.rect(dx - 19, base + 3, 39, 2, 's2'); s.hline(dx - 19, dx + 19, base + 3, 's3')
    s.rect(l - 2, base - 1, r - l + 5, 3, 's1'); s.hline(l - 2, r + 2, base - 1, 's2')
    # planters
    for px_ in (3, 91):
        s.rect(px_, base - 6, 5, 6, 'r1'); s.ellipse(px_ + 2.5, base - 8, 3.5, 3, 'l2'); s.set(px_ + 1, base - 9, 'fp'); s.set(px_ + 3, base - 10, 'fy')
    s.outline('out')
    return s

def grove_gate(season):
    s = Spr(56, 60)
    leaf = {0: ('l1', 'l2', 'l3', 'fp'), 1: ('l1', 'l2', 'l3', 'fy'), 2: ('h0', 'fo', 'h2', 'fr'), 3: ('s2', 's3', 'fw', 'gl2')}[season]
    for x in (5, 47):
        s.rect(x, 18, 4, 41, 'w2'); s.vline(x, 18, 58, 'w3'); s.vline(x + 3, 18, 58, 'w1')
    for i in range(48):
        a = math.pi * i / 47
        x, y = 28 + math.cos(a) * 21, 22 - math.sin(a) * 17
        s.ellipse(x, y, 4.5, 3.5, leaf[0])
    for i in range(48):
        a = math.pi * i / 47
        x, y = 28 + math.cos(a) * 21, 21 - math.sin(a) * 17
        s.ellipse(x - .5, y - .5, 3, 2.3, leaf[1])
    for i in range(0, 48, 5):
        a = math.pi * i / 47
        x, y = int(28 + math.cos(a) * 21), int(19 - math.sin(a) * 17)
        s.set(x, y, leaf[2]); s.set(x + 1, y, leaf[3] if i % 10 == 0 else leaf[2])
    # sign plank
    s.rect(2, 24, 52, 11, 'w1'); s.rect(3, 25, 50, 9, 'w4'); s.hline(3, 52, 25, 'p4'); s.hline(3, 52, 33, 'w3')
    t = 'CLOVERBANK'
    text(s, 3 + (50 - text_w(t)) // 2, 27, t, 'w0')
    s.outline('out')
    return s

def find(kind):
    s = Spr(13, 13)
    c0, c1, c2 = 'K_cl0', 'K_cl1', 'K_cl2'
    if kind == 'leaf':
        s.poly([(2, 9), (6, 2), (11, 4), (9, 10)], c1); s.line(3, 10, 9, 4, c0); s.set(5, 4, c2); s.set(6, 3, c2)
    elif kind == 'stone':
        s.ellipse(6.5, 7, 5, 3.6, c1); s.ellipse(5.5, 6, 2.6, 1.6, c2); s.hline(3, 9, 10, c0); s.set(4, 5, 'fw')
    elif kind == 'shell':
        s.ellipse(6.5, 7.5, 5, 4, c1)
        for i in range(-3, 4, 2):
            s.line(6, 11, 6 + i * 1.3, 4, c0)
        s.set(5, 4, c2); s.rect(5, 10, 3, 2, c0)
    elif kind == 'butterfly':
        s.ellipse(3.5, 5, 3, 3.2, c1); s.ellipse(9.5, 5, 3, 3.2, c1); s.ellipse(4, 9, 2.2, 2, c0); s.ellipse(9, 9, 2.2, 2, c0)
        s.vline(6, 3, 10, 'out2'); s.set(5, 1, 'out2'); s.set(7, 1, 'out2'); s.set(3, 4, c2); s.set(9, 4, c2)
    elif kind == 'flower':
        s.vline(6, 7, 12, 'l1'); s.set(5, 10, 'l2'); s.set(7, 9, 'l2')
        for dx, dy in ((0, -3), (-3, 0), (3, 0), (0, 3), (-2, -2), (2, 2), (2, -2), (-2, 2)):
            s.set(6 + dx, 5 + dy, c1)
        s.set(6, 5, 'fy'); s.set(5, 3, c2)
    elif kind == 'beetle':
        s.ellipse(6.5, 7, 4, 4.5, c1); s.vline(6, 3, 11, c0); s.ellipse(6.5, 2.5, 2, 1.5, 'out2'); s.set(4, 5, c2); s.set(5, 4, c2)
        for y in (5, 8, 10):
            s.set(2, y, 'out2'); s.set(10, y, 'out2')
    elif kind == 'acorn':
        s.ellipse(6.5, 8, 3.5, 3.8, c1); s.rect(3, 3, 7, 3, 'w1'); s.hline(3, 9, 3, 'w2'); s.set(6, 1, 'w0'); s.set(6, 2, 'w0'); s.set(5, 7, c2)
    elif kind == 'mushroom':
        s.rect(5, 7, 3, 5, 'linen'); s.ellipse(6.5, 5.5, 5, 3.3, c1); s.set(4, 4, 'fw'); s.set(8, 5, 'fw'); s.set(6, 3, 'fw'); s.hline(2, 10, 7, c0)
    s.outline('out')
    return s

def build(sheet):
    for k in range(4):
        sheet.add(f'festivalstand:{k}', festival_stand(k), ay=45)
        sheet.add(f'grovegate:{k}', grove_gate(k), ay=59)
    sheet.add('tradeboard', notice_board('TRADES', 'l2', 'l1', [(4, 12, 8, 9, 'linen'), (14, 11, 8, 10, 'warm2'), (24, 12, 8, 9, 'b3')]), ay=41)
    sheet.add('projectboard', notice_board('PROJECTS', 't2', 't1', [(4, 12, 9, 9, 'gl2'), (15, 11, 7, 10, 'linen'), (24, 12, 8, 9, 'warm2')]), ay=41)
    sheet.add('bugstand', bug_stand(), ay=37)
    sheet.add('museum', museum(), ay=63)
    for k in ['leaf', 'stone', 'shell', 'butterfly', 'flower', 'beetle', 'acorn', 'mushroom']:
        sheet.add(f'find:{k}', find(k), ay=12)
