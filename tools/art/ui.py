"""Interface icons: 16x16 each, in one row, in this order (CSS relies on it):
0 town 1 home 2 people 3 family 4 collect 5 journal 6 menu 7 coin 8 heart 9 flower 10 play 11 pause"""
from kit import Spr, Image

ORDER = ['town', 'home', 'people', 'family', 'collect', 'journal', 'menu', 'coin', 'heart', 'flower', 'play', 'pause']

def icon(name):
    s = Spr(16, 16)
    if name == 'town':        # tree
        s.ellipse(8, 6.5, 6, 5.5, 'l1'); s.ellipse(7, 5.5, 4.5, 4, 'l2'); s.ellipse(6, 4.5, 2, 1.6, 'l3'); s.set(5, 3, 'l4')
        s.rect(7, 11, 3, 4, 'w1'); s.vline(7, 11, 14, 'w2'); s.set(4, 7, 'fr'); s.set(11, 8, 'fr')
    elif name == 'home':      # cottage
        s.poly([(1, 8), (8, 1), (15, 8)], 'r2'); s.hline(3, 12, 7, 'r1'); s.hline(5, 10, 4, 'r3')
        s.rect(3, 8, 10, 7, 'c2'); s.rect(7, 10, 3, 5, 'w2'); s.rect(4, 9, 2, 2, 'gl1'); s.rect(11, 9, 1, 2, 'gl1'); s.vline(12, 8, 14, 'c1')
        s.rect(11, 2, 2, 4, 's1')
    elif name == 'people':    # letter with heart
        s.rect(1, 4, 14, 10, 'linen'); s.vline(14, 4, 13, 'linen2'); s.hline(1, 14, 13, 'linen2')
        s.line(1, 4, 8, 9, 's2'); s.line(14, 4, 8, 9, 's2')
        for (x, y) in [(6, 9), (7, 9), (9, 9), (10, 9), (6, 10), (7, 10), (8, 10), (9, 10), (10, 10), (7, 11), (8, 11), (9, 11), (8, 12)]:
            s.set(x, y, 'fp')
    elif name == 'family':    # sprout in pot
        s.rect(4, 10, 8, 5, 'h1'); s.hline(3, 12, 10, 'h2'); s.hline(4, 11, 14, 'h0')
        s.vline(8, 4, 9, 'l1'); s.ellipse(5.5, 5, 3, 2, 'l2'); s.ellipse(11, 3.5, 3, 2, 'l3'); s.set(4, 4, 'l4'); s.set(10, 2, 'l4')
    elif name == 'collect':   # butterfly
        s.ellipse(4.5, 6, 3.5, 4, 'fo'); s.ellipse(11.5, 6, 3.5, 4, 'fo'); s.ellipse(5, 11, 2.5, 2.4, 'h1'); s.ellipse(11, 11, 2.5, 2.4, 'h1')
        s.set(4, 5, 'fy'); s.set(11, 5, 'fy'); s.vline(8, 4, 13, 'out2'); s.vline(7, 4, 13, 'out2'); s.set(6, 2, 'out2'); s.set(9, 2, 'out2')
    elif name == 'journal':   # scroll
        s.rect(3, 3, 10, 10, 'p4'); s.rect(2, 2, 12, 2, 'p2'); s.rect(2, 12, 12, 2, 'p2'); s.hline(2, 13, 2, 'p3')
        for y in (6, 8, 10):
            s.hline(5, 11 if y != 10 else 9, y, 'w1')
        s.set(12, 12, 'fr'); s.set(13, 13, 'fr')
    elif name == 'menu':      # gear
        s.ellipse(8, 8, 5.5, 5.5, 's2'); s.ellipse(8, 8, 2.2, 2.2, 'linen')
        for (x, y) in [(7, 1), (8, 1), (7, 14), (8, 14), (1, 7), (1, 8), (14, 7), (14, 8), (3, 3), (12, 3), (3, 12), (12, 12)]:
            s.set(x, y, 's2')
        s.set(5, 5, 's4'); s.set(6, 4, 's3')
    elif name == 'coin':
        s.ellipse(8, 8, 6, 6, 'gold'); s.ellipse(8, 8, 4, 4, 'h2'); s.vline(8, 5, 10, 'gold2'); s.set(5, 4, 'gold2'); s.set(4, 5, 'gold2')
    elif name == 'heart':
        for y, (a, b) in enumerate([(3, 6), (2, 7), (2, 13), (2, 13), (3, 12), (4, 11), (5, 10), (6, 9), (7, 8)]):
            pass
        rows = ["..##...##..", ".####.####.", "###########", "###########", ".#########.", "..#######..", "...#####...", "....###....", ".....#....."]
        s.stamp(2, 3, rows, {'#': 'fp'}); s.set(3, 4, 'b3'); s.set(4, 4, 'b3'); s.set(3, 5, 'b3')
    elif name == 'flower':
        for (dx, dy) in [(0, -4), (-4, 0), (4, 0), (0, 4), (-3, -3), (3, 3), (3, -3), (-3, 3)]:
            s.ellipse(8 + dx, 8 + dy, 2.2, 2.2, 'fp')
        s.ellipse(8, 8, 2.5, 2.5, 'fy'); s.set(7, 7, 'gold2')
    elif name == 'play':
        s.poly([(5, 3), (13, 8), (5, 13)], 'fw')
    elif name == 'pause':
        s.rect(4, 3, 3, 10, 'fw'); s.rect(9, 3, 3, 10, 'fw')
    s.outline('out')
    return s

def build_png(path):
    im = Image.new('RGBA', (16 * len(ORDER), 16))
    for i, n in enumerate(ORDER):
        im.paste(icon(n).image(), (i * 16, 0))
    im.save(path)
