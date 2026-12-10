"""Cottage furniture. Each sprite matches the old item's footprint so saved positions still line up."""
from kit import Spr, noise

def bed():
    s = Spr(50, 34)
    s.rect(1, 2, 48, 9, 'w1'); s.hline(1, 48, 2, 'w3'); s.rect(3, 4, 44, 5, 'w2')    # headboard
    for x in range(6, 46, 8):
        s.vline(x, 4, 8, 'w1')
    s.rect(2, 10, 46, 22, 'w1')                                                     # frame
    s.rect(3, 10, 44, 20, 'linen'); s.hline(3, 46, 10, 'fw')
    for x0 in (5, 26):                                                              # pillows
        s.rect(x0, 11, 19, 7, 'fw'); s.hline(x0, x0 + 18, 17, 'linen2'); s.hline(x0 + 1, x0 + 17, 11, 'linen')
        s.set(x0, 11, 'linen2'); s.set(x0 + 18, 11, 'linen2')
    s.rect(3, 19, 44, 11, 'cloth2')                                                 # quilt
    for x in range(3, 47, 4):
        for y in range(19, 30, 4):
            s.set(x, y, 'cloth1'); s.set(x + 2, y + 2, 'cloth3')
    s.hline(3, 46, 19, 'cloth3'); s.hline(3, 46, 29, 'cloth0')
    s.rect(2, 30, 46, 3, 'w1'); s.hline(2, 47, 30, 'w2')
    s.outline('out')
    return s

def sofa():
    s = Spr(44, 30)
    s.rect(3, 2, 38, 13, 'cloth1'); s.hline(3, 40, 2, 'cloth2'); s.rect(5, 4, 34, 9, 'cloth2')    # back
    for x0 in (5, 23):
        s.rect(x0, 13, 16, 8, 'cloth2'); s.hline(x0, x0 + 15, 13, 'cloth3'); s.hline(x0, x0 + 15, 20, 'cloth1')   # seat cushions
    s.rect(0, 8, 6, 17, 'cloth1'); s.rect(38, 8, 6, 17, 'cloth1')                   # arms
    s.hline(0, 5, 8, 'cloth2'); s.hline(38, 43, 8, 'cloth2'); s.vline(5, 9, 24, 'cloth0'); s.vline(38, 9, 24, 'cloth0')
    s.rect(4, 21, 36, 5, 'cloth0'); s.hline(4, 39, 21, 'cloth1')
    s.rect(9, 6, 8, 6, 'warm2'); s.rect(27, 6, 8, 6, 'gl2')                         # throw pillows
    s.set(9, 6, 'warm'); s.set(34, 11, 'gl1')
    for x in (3, 39):
        s.rect(x, 26, 2, 3, 'w0')
    s.outline('out')
    return s

def kitchen():
    s = Spr(60, 34)
    s.rect(1, 4, 58, 26, 'w2'); s.rect(1, 2, 58, 4, 'p3'); s.hline(1, 58, 2, 'p4'); s.hline(1, 58, 5, 'p1')   # counter top
    for i, x in enumerate(range(3, 57, 13)):                                         # cupboard doors
        s.rect(x, 8, 11, 19, 'w3'); s.vline(x, 8, 26, 'w4'); s.hline(x, x + 10, 26, 'w1')
        s.set(x + (8 if i % 2 == 0 else 2), 17, 'gold')
    s.rect(32, 0, 13, 5, 'iron'); s.rect(34, 1, 4, 2, 'iron2'); s.rect(39, 1, 4, 2, 'iron2')   # stove top
    s.ellipse(36, 1, 3, 1.3, 'fr'); s.set(36, 0, 'fo')
    s.rect(6, 0, 10, 3, 's3'); s.rect(8, 1, 6, 1, 'gl1')                              # sink
    s.rect(20, -1, 4, 4, 'fw'); s.set(21, 0, 'b2')                                    # cup
    s.rect(1, 29, 58, 3, 'w1'); s.hline(1, 58, 29, 'w0')
    s.outline('out')
    return s

def books():
    s = Spr(30, 48)
    s.rect(1, 1, 28, 46, 'w1'); s.rect(3, 3, 24, 42, 'w0'); s.hline(1, 28, 1, 'w3'); s.vline(1, 1, 46, 'w2')
    cols = ['r2', 't2', 'fy', 'u2', 'l2', 'h2', 'b2']
    for row, y in enumerate((4, 15, 26, 37)):
        x = 4
        k = row * 3
        while x < 26:
            w = 2 + int(noise(x, y, 4) * 2)
            h = 8 - int(noise(x, y, 5) * 3)
            c = cols[k % len(cols)]; k += 1
            s.rect(x, y + 9 - h, w, h, c); s.vline(x, y + 9 - h, y + 8, 'out2'); s.set(x + w - 1, y + 9 - h, 'fw')
            x += w + (1 if noise(x, y, 6) > .7 else 0)
        s.rect(3, y + 9, 24, 2, 'w2'); s.hline(3, 26, y + 9, 'w3')
    s.rect(0, 46, 30, 2, 'w1')
    s.outline('out')
    return s

def chair():
    s = Spr(18, 22)
    s.rect(3, 1, 12, 10, 'w2'); s.hline(3, 14, 1, 'w3'); s.vline(6, 3, 10, 'w1'); s.vline(11, 3, 10, 'w1')
    s.rect(2, 10, 14, 5, 'cloth2'); s.hline(2, 15, 10, 'cloth3'); s.hline(2, 15, 14, 'cloth1')
    for x in (3, 13):
        s.rect(x, 15, 2, 6, 'w1')
    s.outline('out')
    return s

def plant():
    s = Spr(16, 22)
    s.rect(4, 14, 8, 7, 'h1'); s.hline(3, 12, 14, 'h2'); s.hline(4, 11, 20, 'h0'); s.vline(4, 15, 19, 'h2')
    for (x, y, l) in [(8, 3, 'l3'), (4, 6, 'l2'), (12, 6, 'l2'), (2, 10, 'l1'), (13, 10, 'l1'), (7, 8, 'l3'), (10, 11, 'l2'), (5, 12, 'l2')]:
        s.ellipse(x, y, 2.5, 2, l)
    s.vline(8, 5, 13, 'l1'); s.set(7, 2, 'l4'); s.set(3, 5, 'l3')
    s.outline('out')
    return s

def floor_lamp():
    s = Spr(20, 38)
    s.rect(9, 12, 2, 23, 'w1'); s.vline(9, 12, 34, 'w2')
    s.rect(5, 34, 10, 3, 'w1'); s.hline(5, 14, 34, 'w2')
    s.poly([(4, 12), (16, 12), (14, 2), (6, 2)], 'warm'); s.hline(6, 13, 2, 'warm2'); s.hline(4, 15, 11, 'h2')
    for y in range(3, 11):
        s.set(6 + (y - 2) // 5, y, 'warm2')
    s.outline('out')
    return s

def rug():
    s = Spr(46, 24)
    s.ellipse(23, 12, 22.5, 11.5, 'cloth1'); s.ellipse(23, 12, 19, 9, 'warm2'); s.ellipse(23, 12, 15, 6.5, 'l3'); s.ellipse(23, 12, 10, 4, 'warm2')
    for i in range(16):
        import math
        a = 2 * math.pi * i / 16
        s.set(int(23 + math.cos(a) * 17), int(12 + math.sin(a) * 8), 'cloth2')
    return s

def vase():
    s = Spr(12, 20)
    s.rect(3, 12, 6, 7, 'gl1'); s.hline(2, 9, 12, 'gl2'); s.vline(8, 13, 18, 'gl0'); s.hline(3, 8, 18, 'gl0')
    for (x, y, c) in [(2, 3, 'fp'), (6, 1, 'fy'), (9, 4, 'fl'), (4, 6, 'fw'), (8, 8, 'fp')]:
        s.line(6, 12, x, y + 1, 'l1'); s.set(x, y, c); s.set(x + 1, y, c); s.set(x, y + 1, c); s.set(x + 1, y + 1, 'gold')
    s.outline('out')
    return s

def pot_plant():
    s = Spr(20, 22)
    s.rect(4, 13, 12, 8, 'r1'); s.hline(3, 16, 13, 'r2'); s.hline(4, 15, 20, 'r0'); s.vline(4, 14, 19, 'r2')
    for (x, y, l) in [(10, 4, 'l3'), (5, 7, 'l2'), (15, 7, 'l2'), (3, 11, 'l1'), (16, 11, 'l1'), (10, 9, 'l2')]:
        s.ellipse(x, y, 3.5, 3, l)
    s.set(9, 2, 'l4'); s.set(4, 5, 'l3'); s.set(14, 5, 'l3')
    s.outline('out')
    return s

def build(sheet):
    sheet.add('bed', bed(), ay=33)
    sheet.add('sofa', sofa(), ay=29)
    sheet.add('kitchen', kitchen(), ay=32)
    sheet.add('books', books(), ay=47)
    sheet.add('chair', chair(), ay=21)
    sheet.add('plant', plant(), ay=21)
    sheet.add('lamp', floor_lamp(), ay=37)
    sheet.add('rug', rug(), ay=12)
    sheet.add('flowers', vase(), ay=19)
    sheet.add('potplant', pot_plant(), ay=21)
