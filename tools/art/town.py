"""Town props. Sizes match each object's existing footprint (1 art px = 3 game units)."""
from kit import Spr, noise

ROOFS = {0: {}, 1: {'r0': 't0', 'r1': 't1', 'r2': 't2', 'r3': 't3'},
         2: {'r0': 'u0', 'r1': 'u1', 'r2': 'u2', 'r3': 'u3'}, 3: {'r0': 'h0', 'r1': 'h1', 'r2': 'h2', 'r3': 'h3'}}

def window(s, x, y, w=10, h=10, lit=False, shutters='r1'):
    s.rect(x - 1, y - 1, w + 2, h + 2, 'w1')                 # frame
    s.rect(x, y, w, h, 'gl1' if not lit else 'warm')
    s.rect(x, y, w, 2, 'gl0' if not lit else 'h2')           # top shade inside
    s.vline(x + w // 2, y, y + h - 1, 'w2'); s.hline(x, x + w - 1, y + h // 2, 'w2')
    s.set(x + 1, y + 3, 'gl2'); s.set(x + 2, y + 2, 'gl2'); s.set(x + w // 2 + 2, y + h // 2 + 2, 'gl2')
    s.hline(x - 1, x + w, y - 2, 'c3')                       # lintel highlight
    if shutters:
        for sx in (x - 4, x + w + 1):
            s.rect(sx, y - 1, 3, h + 2, shutters); s.vline(sx + 1, y, y + h - 1, 'r0' if shutters == 'r1' else shutters)
            s.set(sx, y - 1, 'r2' if shutters == 'r1' else shutters)
    # flower box
    s.rect(x - 2, y + h + 1, w + 4, 3, 'w2'); s.hline(x - 2, x + w + 1, y + h + 3, 'w1')
    for i in range(w + 2):
        c = ['fp', 'fy', 'fw', 'fl'][i % 4] if noise(x + i, y, 7) > .45 else 'l2'
        s.set(x - 1 + i, y + h, c)
        if i % 2 == 0:
            s.set(x - 1 + i, y + h - 1 if noise(i, y, 3) > .6 else y + h, 'l3')

def door(s, x, y, w=12, h=18):
    s.rect(x - 2, y - 2, w + 4, h + 2, 's1')                 # stone surround
    s.hline(x - 2, x + w + 1, y - 2, 's3'); s.vline(x - 2, y - 2, y + h - 1, 's2')
    s.rect(x, y, w, h, 'w2')
    for xx in range(x + 2, x + w, 3):
        s.vline(xx, y + 1, y + h - 1, 'w1')
    s.hline(x, x + w - 1, y, 'w3')
    s.rect(x + 3, y + 3, w - 6, 5, 'gl1'); s.set(x + 4, y + 4, 'gl2')   # little window
    s.set(x + w - 3, y + h // 2 + 2, 'gold'); s.set(x + w - 3, y + h // 2 + 1, 'gold2')
    s.rect(x - 3, y + h, w + 6, 2, 's2'); s.hline(x - 3, x + w + 2, y + h, 's3')  # step

def house(kind=0, sign=None):
    W, H = 82, 86
    s = Spr(W, H)
    wl, wr, top, base = 6, 75, 44, 83          # wall box
    # --- wall
    s.rect(wl, top, wr - wl + 1, base - top + 1, 'c2')
    for y in range(top + 6, base - 6, 7):                    # faint plaster texture
        for x in range(wl + 3 + (y % 3), wr - 8, 9):
            s.set(x, y, 'c1')
    s.rect(wr - 6, top, 7, base - top + 1, 'c1')            # side shade
    s.vline(wr - 7, top, base, 'c0')
    # timber beams
    for x in (wl, wl + 20, wr - 21, wr - 7):
        s.vline(x, top + 2, base - 6, 'w1')
    s.hline(wl, wr, top + 2, 'w1'); s.hline(wl, wr, top + 3, 'w2')
    # stone footing
    s.rect(wl - 1, base - 5, wr - wl + 3, 6, 's2')
    for x in range(wl - 1, wr + 2, 5):
        s.vline(x, base - 5, base, 's1')
        s.set(x + 2, base - 3, 's1')
    s.hline(wl - 1, wr + 1, base - 5, 's3'); s.hline(wl - 1, wr + 1, base, 's0')
    # windows + door
    window(s, wl + 6, top + 11, 10, 10, lit=kind in (1,))
    window(s, wr - 21, top + 11, 10, 10, lit=kind in (1,))
    door(s, (W - 12) // 2, base - 23, 12, 18)
    # --- roof (front-facing, big and cosy, shingle rows)
    rl, rr, rtop, rbot = 1, 80, 6, 45
    for y in range(rtop, rbot + 1):
        inset = max(0, (rtop + 10 - y)) * 2 // 3
        s.hline(rl + inset, rr - inset, y, 'r2')
    for y in range(rtop + 3, rbot, 4):                       # shingle courses
        inset = max(0, (rtop + 10 - y)) * 2 // 3
        s.hline(rl + inset, rr - inset, y, 'r1')
        for x in range(rl + inset + (y // 4) % 3, rr - inset, 6):
            s.set(x, y + 1, 'r1'); s.set(x, y + 2, 'r1')
    for y in range(rtop + 1, rbot - 1, 4):                   # sunlit tile edges on each course
        inset = max(0, (rtop + 10 - y)) * 2 // 3
        s.hline(rl + inset + 1, rl + inset + 10, y, 'r3')
    s.hline(rl + 6, rr - 6, rtop, 'r3'); s.hline(rl + 6, rr - 6, rtop - 1, 'r0')   # ridge cap
    s.rect(rl, rbot - 1, rr - rl + 1, 2, 'r0')               # eave
    s.hline(wl, wr, rbot + 1, 'c0')                          # shadow under eave
    s.hline(wl, wr, rbot + 2, 'c1')
    # front gable with round window
    gx = W // 2
    for i in range(13):
        s.hline(gx - i - 1, gx + i, rtop + 8 + i, 'c2')
    for i in range(13):
        s.set(gx - i - 2, rtop + 8 + i, 'r0'); s.set(gx + i + 1, rtop + 8 + i, 'r0')
        s.set(gx - i - 3, rtop + 8 + i, 'r3'); s.set(gx + i + 2, rtop + 9 + i, 'r1')
    s.ellipse(gx, rtop + 15, 3.6, 3.6, 'w1'); s.ellipse(gx, rtop + 15, 2.6, 2.6, 'gl1'); s.set(gx - 1, rtop + 14, 'gl2')
    # chimney
    s.rect(62, 2, 7, 12, 's1'); s.rect(61, 1, 9, 2, 's2'); s.vline(62, 3, 13, 's2'); s.vline(68, 3, 13, 's0')
    for y in range(4, 13, 3):
        s.hline(63, 67, y, 's0')
    s.outline('out')
    s = s.swap(ROOFS[kind % 4])
    if sign:
        hanging_sign(s, 12, top + 26, sign)
    return s

def hanging_sign(s, x, y, icon):
    s.hline(x, x + 10, y - 3, 'iron'); s.vline(x, y - 3, y - 1, 'iron'); s.vline(x + 10, y - 3, y - 1, 'iron')
    s.rect(x - 1, y - 1, 13, 10, 'out'); s.rect(x, y, 11, 8, 'w3'); s.hline(x, x + 10, y, 'w4'); s.hline(x, x + 10, y + 7, 'w2')
    if icon == 'cup':
        s.rect(x + 3, y + 3, 4, 3, 'fw'); s.set(x + 7, y + 4, 'fw'); s.hline(x + 2, x + 8, y + 6, 'w1'); s.set(x + 4, y + 1, 's3'); s.set(x + 5, y + 2, 's3')
    elif icon == 'book':
        s.rect(x + 2, y + 2, 3, 4, 'r2'); s.rect(x + 6, y + 2, 3, 4, 't2'); s.vline(x + 5, y + 2, y + 5, 'w1')
    elif icon == 'bell':
        s.rect(x + 4, y + 2, 3, 3, 'gold'); s.hline(x + 3, x + 7, y + 5, 'gold'); s.set(x + 5, y + 6, 'w1'); s.set(x + 4, y + 2, 'gold2')
    elif icon == 'heart':
        s.set(x + 3, y + 2, 'fp'); s.set(x + 4, y + 2, 'fp'); s.set(x + 6, y + 2, 'fp'); s.set(x + 7, y + 2, 'fp')
        s.hline(x + 3, x + 7, y + 3, 'fp'); s.hline(x + 4, x + 6, y + 4, 'fp'); s.set(x + 5, y + 5, 'fp'); s.set(x + 3, y + 2, 'b3')

# ------------------------------------------------------------------------------- trees
def tree(kind=0):
    W, H = 46, 66
    s = Spr(W, H)
    pal = {'0': 'l0', '1': 'l1', '2': 'l2', '3': 'l3', '4': 'l4'}
    if kind == 2:
        pal = {'0': 'b0', '1': 'b0', '2': 'b1', '3': 'b2', '4': 'b3'}
    # trunk with roots
    s.rect(20, 40, 7, 24, 'w1'); s.vline(20, 40, 63, 'w2'); s.vline(26, 42, 63, 'w0')
    s.rect(17, 61, 13, 3, 'w1'); s.set(17, 61, 'w2'); s.set(29, 62, 'w0')
    for y in range(44, 60, 5):
        s.set(23, y, 'w0'); s.set(24, y + 1, 'w0')
    # canopy: overlapping leaf clusters, darker at the bottom/right
    blobs = [(23, 22, 19, 17), (12, 30, 10, 9), (34, 30, 10, 9), (17, 14, 10, 9), (30, 14, 10, 9), (23, 33, 14, 8)]
    for cx, cy, rx, ry in blobs:
        s.ellipse(cx, cy, rx, ry, pal['1'])
    for cx, cy, rx, ry in blobs:
        s.ellipse(cx - 1, cy - 2, rx - 2, ry - 2, pal['2'])
    for cx, cy, rx, ry in blobs[3:5] + blobs[:1]:
        s.ellipse(cx - 3, cy - 4, rx - 6, ry - 5, pal['3'])
    # leaf texture: little clusters and highlights
    for y in range(4, 42):
        for x in range(3, 44):
            p = s.get(x, y)
            if not p[3]:
                continue
            n = noise(x, y, kind + 3)
            if n > .86:
                s.set(x, y, pal['3'] if y < 24 else pal['2'])
            elif n < .07 and y > 14:
                s.set(x, y, pal['0'])
    for (x, y) in [(13, 12), (24, 8), (31, 11), (9, 22), (18, 19)]:
        s.set(x, y, pal['4']); s.set(x + 1, y, pal['4']); s.set(x, y + 1, pal['3'])
    if kind == 1:  # fruit tree
        for (x, y) in [(10, 28), (17, 33), (28, 24), (35, 31), (22, 17), (31, 37), (14, 21)]:
            s.set(x, y, 'fo'); s.set(x + 1, y, 'fr'); s.set(x, y + 1, 'fr'); s.set(x, y - 1, 'l1')
    if kind == 2:
        for (x, y) in [(11, 36), (33, 40), (26, 44)]:
            s.set(x, y + 8, 'b2')
    s.outline('out')
    return s

def shrub(kind=0):
    s = Spr(18, 13)
    s.ellipse(9, 7.5, 8.5, 5.5, 'l1'); s.ellipse(8, 6, 6.5, 4, 'l2'); s.ellipse(6, 5, 3, 2, 'l3')
    for x in range(1, 17):
        for y in range(2, 12):
            if s.get(x, y)[3] and noise(x, y, 11 + kind) > .82:
                s.set(x, y, 'l3')
    if kind == 1:
        for (x, y) in [(4, 6), (8, 4), (12, 7), (14, 5), (7, 9)]:
            s.set(x, y, 'fp'); s.set(x + 1, y, 'b3')
    s.outline('out')
    return s

FLOWER_COLS = [('fy', 'gold'), ('fp', 'b1'), ('fw', 's3'), ('fl', 'u2'), ('fr', 'r1')]

def flower(kind=0):
    s = Spr(9, 11)
    a, b = FLOWER_COLS[kind % 5]
    s.vline(4, 4, 10, 'l1'); s.set(3, 7, 'l2'); s.set(2, 6, 'l2'); s.set(5, 8, 'l2'); s.set(6, 7, 'l2')
    for (x, y) in [(4, 1), (3, 2), (5, 2), (4, 3)]:
        s.set(x, y, a)
    s.set(3, 1, a); s.set(5, 3, b); s.set(4, 2, 'gold' if kind != 0 else 'h1')
    s.outline('out')
    return s

def flowerbed(kind=0):
    s = Spr(46, 22)
    s.ellipse(23, 13, 22, 8, 'w1'); s.ellipse(23, 12, 21, 7, 'p0'); s.ellipse(23, 11.5, 20, 6, 'g1')
    s.ellipse(22, 10, 17, 4.5, 'g2')
    cols = [FLOWER_COLS[(kind + i) % 5][0] for i in range(3)]
    for i in range(26):
        x = 5 + int(noise(i, kind, 5) * 36); y = 6 + int(noise(i, kind, 6) * 10)
        if s.get(x, y)[3]:
            c = cols[i % 3]
            s.set(x, y, c); s.set(x + 1, y, c); s.set(x, y - 1, c); s.set(x + 1, y - 1, 'gold' if i % 2 else c)
            s.set(x, y + 1, 'l1')
    for x in range(3, 44, 4):                                 # stone edging
        y = 13 + int(7 * (1 - ((x - 23) / 22) ** 2) ** .5)
        s.set(x, y, 's3'); s.set(x + 1, y, 's2')
    s.outline('out')
    return s

def bench():
    s = Spr(42, 26)
    for x in (5, 34):
        s.rect(x, 14, 3, 11, 'iron'); s.vline(x, 14, 24, 'iron2')
    s.rect(2, 13, 38, 4, 'w3'); s.hline(2, 39, 13, 'w4'); s.hline(2, 39, 16, 'w1')
    for y in (3, 7):
        s.rect(3, y, 36, 3, 'w3'); s.hline(3, 38, y, 'w4'); s.hline(3, 38, y + 2, 'w2')
    s.vline(5, 3, 13, 'iron'); s.vline(36, 3, 13, 'iron')
    s.rect(1, 18, 4, 2, 'iron'); s.rect(37, 18, 4, 2, 'iron')
    s.outline('out')
    return s

def lamp():
    s = Spr(15, 40)
    s.rect(6, 12, 3, 26, 'iron'); s.vline(6, 12, 37, 'iron2')
    s.rect(4, 36, 7, 3, 'iron'); s.hline(4, 10, 36, 'iron2')
    s.rect(3, 3, 9, 9, 'iron'); s.rect(4, 4, 7, 7, 'warm'); s.rect(5, 5, 3, 4, 'warm2'); s.vline(7, 4, 10, 'h2')
    s.hline(2, 12, 2, 'iron'); s.hline(4, 10, 1, 'iron'); s.set(7, 0, 'iron2')
    s.hline(3, 11, 11, 'iron2'); s.rect(5, 15, 5, 1, 'iron2')
    s.outline('out')
    return s

def fence():
    s = Spr(58, 22)
    s.rect(0, 8, 58, 3, 'w3'); s.hline(0, 57, 8, 'w4'); s.hline(0, 57, 10, 'w2')
    s.rect(0, 15, 58, 3, 'w3'); s.hline(0, 57, 15, 'w4'); s.hline(0, 57, 17, 'w2')
    for x in range(2, 57, 7):
        s.rect(x, 3, 4, 18, 'w3'); s.vline(x, 3, 20, 'w4'); s.vline(x + 3, 4, 20, 'w1')
        s.set(x + 1, 2, 'w3'); s.set(x + 2, 2, 'w3'); s.hline(x, x + 3, 20, 'w1')
    s.outline('out')
    return s

def stall():
    s = Spr(56, 48)
    # counter + crates of produce
    s.rect(4, 28, 48, 16, 'w2'); s.hline(4, 51, 28, 'w4'); s.hline(4, 51, 29, 'w3'); s.hline(4, 51, 43, 'w0')
    for x in range(6, 50, 8):
        s.vline(x, 31, 42, 'w1')
    for i, (x, c, d) in enumerate([(6, 'fr', 'r1'), (17, 'fo', 'h1'), (28, 'fy', 'h1'), (39, 'l3', 'l1')]):
        s.rect(x, 24, 10, 5, 'w1'); s.hline(x, x + 9, 24, 'w3')
        for j in range(5):
            xx = x + 1 + j * 2
            s.set(xx, 23, c); s.set(xx + 1, 23, d); s.set(xx, 22, c)
    # posts and striped awning
    for x in (4, 49):
        s.rect(x, 10, 3, 34, 'w1'); s.vline(x, 10, 43, 'w2')
    for y in range(2, 13):
        inset = (12 - y) // 3
        for x in range(1 + inset, 55 - inset):
            s.set(x, y, 'cloth1' if (x // 5) % 2 == 0 else 'linen')
    s.hline(1, 54, 12, 'cloth0')
    for x in range(1, 55, 5):                                # scalloped edge
        s.set(x + 1, 13, 'cloth1' if (x // 5) % 2 == 0 else 'linen'); s.set(x + 2, 13, 'cloth1' if (x // 5) % 2 == 0 else 'linen'); s.set(x + 2, 14, 'cloth0')
    s.hline(4, 50, 2, 'cloth2')
    s.outline('out')
    return s

def picnic():
    s = Spr(56, 36)
    s.rect(4, 22, 48, 4, 'w2'); s.hline(4, 51, 22, 'w3')                   # benches
    s.rect(6, 6, 44, 12, 'w3'); s.hline(6, 49, 6, 'w4'); s.hline(6, 49, 17, 'w1')
    for y in range(8, 17, 3):
        s.hline(6, 49, y, 'w2')
    s.rect(14, 5, 28, 10, 'cloth2')                                          # gingham cloth
    for x in range(14, 42, 2):
        for y in range(5, 15, 2):
            s.set(x, y, 'cloth1')
    s.hline(14, 41, 15, 'cloth0')
    s.rect(26, 7, 5, 3, 'fw'); s.set(27, 6, 'fy'); s.set(29, 6, 'fr')        # little basket
    for x in (9, 45):
        s.rect(x, 17, 3, 16, 'w1'); s.vline(x, 17, 32, 'w2')
    s.rect(2, 26, 52, 3, 'w2'); s.hline(2, 53, 26, 'w3')
    s.outline('out')
    return s

def board():
    s = Spr(42, 37)
    for x in (7, 32):
        s.rect(x, 18, 3, 18, 'w1'); s.vline(x, 18, 35, 'w2')
    s.rect(2, 3, 38, 20, 'w2'); s.rect(4, 5, 34, 16, 'w4'); s.hline(2, 39, 3, 'w3'); s.hline(2, 39, 22, 'w0')
    s.dither(4, 5, 34, 16, 'w3', .12, 21)
    for (x, y, w, h, c) in [(6, 7, 8, 6, 'linen'), (16, 6, 9, 7, 'b3'), (27, 8, 8, 6, 'gl2'), (9, 15, 10, 4, 'fw'), (23, 15, 11, 5, 'warm2')]:
        s.rect(x, y, w, h, c); s.set(x + w // 2, y, 'fr')
        s.hline(x + 1, x + w - 2, y + 2, 's2'); s.hline(x + 1, x + w - 3, y + 3, 's3')
    s.rect(1, 0, 40, 3, 'r1'); s.hline(1, 40, 0, 'r2')                     # little roof
    s.outline('out')
    return s

def arch():
    s = Spr(62, 72)
    for x in (4, 53):
        s.rect(x, 22, 5, 48, 'w3'); s.vline(x, 22, 69, 'w4'); s.vline(x + 4, 22, 69, 'w1')
    for i in range(60):
        import math
        a = math.pi * i / 59
        cx, cy = 31 + math.cos(a) * 25, 26 - math.sin(a) * 20
        s.ellipse(cx, cy, 5, 4, 'l1')
    for i in range(60):
        import math
        a = math.pi * i / 59
        cx, cy = 31 + math.cos(a) * 25, 25 - math.sin(a) * 20
        s.ellipse(cx - 1, cy - 1, 3, 2.5, 'l2')
    for i in range(18):
        import math
        a = math.pi * (i + .5) / 18
        x, y = int(31 + math.cos(a) * 25), int(24 - math.sin(a) * 20)
        c = ['fp', 'fw', 'b2'][i % 3]
        s.set(x, y, c); s.set(x + 1, y, c); s.set(x, y + 1, 'b1' if c != 'fw' else 's3')
    for y in (36, 46, 56):                                    # climbing vines on posts
        for x in (3, 58):
            s.ellipse(x + 1, y, 3, 2, 'l2'); s.set(x + 1, y - 1, 'fp')
    s.outline('out')
    return s


def build(sheet):
    for k, sign in enumerate(['heart', 'cup', 'book', 'bell']):
        sheet.add(f'house:{k}', house(k, sign))
        sheet.add(f'residence:{k}', house((k + 1) % 4, None))
    for k in range(3):
        sheet.add(f'tree:{k}', tree(k), ay=64)
    for k in range(2):
        sheet.add(f'shrub:{k}', shrub(k), ay=12)
    for k in range(5):
        sheet.add(f'flower:{k}', flower(k), ay=10)
        sheet.add(f'flowerbed:{k}', flowerbed(k), ay=19)
    sheet.add('bench', bench(), ay=24)
    sheet.add('lamp', lamp(), ay=39)
    sheet.add('fence', fence(), ay=21)
    sheet.add('stall', stall(), ay=46)
    sheet.add('picnic', picnic(), ay=33)
    sheet.add('board', board(), ay=36)
    sheet.add('arch', arch(), ay=70)
