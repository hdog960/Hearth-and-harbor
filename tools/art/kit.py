"""Hearth & Harbor pixel-art kit.

Every sprite in assets/art is drawn by code in this folder, pixel by pixel, from one shared
palette, so the whole game stays consistent. Run `python3 tools/art/build.py` to rebuild
all sheets and the manifest the game reads (pixel-art-manifest.js).

Conventions
- 1 art pixel = 3 game units. Sprites are anchored bottom-centre (their "feet").
- Light comes from the upper left. Silhouettes get a 1px dark plum outline (OUT).
- Only palette colours are used, so palette swaps (seasons, roofs, outfits) are exact.
"""
from PIL import Image

def hx(c):
    c = c.lstrip('#')
    return (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)

# ---------------------------------------------------------------- palette
P = {
 'out': '#3b2b3a', 'out2': '#4f3a4a', 'shadow': '#24413a',
 # grass / foliage
 'g0': '#2d5a47', 'g1': '#3e7a52', 'g2': '#579a57', 'g3': '#7db862', 'g4': '#a9d47a',
 'l0': '#28503f', 'l1': '#3a714e', 'l2': '#549a56', 'l3': '#82c068', 'l4': '#b6de88',
 'b0': '#a1456c', 'b1': '#cf6b8d', 'b2': '#ee9fb4', 'b3': '#fad0da',
 # path / sand
 'p0': '#8a6a55', 'p1': '#b48e69', 'p2': '#d6b688', 'p3': '#ead3a6', 'p4': '#f6e8cc',
 # wood
 'w0': '#523530', 'w1': '#7a4f3e', 'w2': '#a06d4d', 'w3': '#c69868', 'w4': '#e2c190',
 # stone
 's0': '#4f4d61', 's1': '#727086', 's2': '#9896a8', 's3': '#c0beca', 's4': '#e3e1e8',
 # plaster
 'c0': '#c4a184', 'c1': '#dfc6a8', 'c2': '#f1e0c4', 'c3': '#fbf2df',
 # roofs
 'r0': '#6b2d43', 'r1': '#984258', 'r2': '#c65f6e', 'r3': '#e78c8b',
 't0': '#234858', 't1': '#2e6c7b', 't2': '#4a959d', 't3': '#7dc0bc',
 'u0': '#3d3056', 'u1': '#5c497b', 'u2': '#7f679e', 'u3': '#a991c3',
 'h0': '#76472b', 'h1': '#ab6a39', 'h2': '#d6954d', 'h3': '#f0c26e',
 # water
 'a0': '#2b4868', 'a1': '#346d8d', 'a2': '#4a9aad', 'a3': '#7bc6c6', 'a4': '#c2ebde',
 # glass & light
 'gl0': '#3f6a80', 'gl1': '#6fa8bd', 'gl2': '#b9e0e6', 'warm': '#f6d68a', 'warm2': '#fbeab8',
 # flowers & accents
 'fy': '#f4d05c', 'fw': '#f7f1e6', 'fp': '#ee8eaf', 'fl': '#a68dd4', 'fr': '#dc5d58', 'fo': '#ee9a4b', 'fb': '#77a4de',
 'gold': '#e9b84f', 'gold2': '#f7dd8e', 'iron': '#3d4a57', 'iron2': '#5d6f7c',
 'cloth0': '#7c3f4e', 'cloth1': '#b9586a', 'cloth2': '#e7909a', 'cloth3': '#f6c4c4',
 'linen': '#f7efe0', 'linen2': '#e6d9c4',
 # character recolour keys (replaced at runtime with the character's own colours)
 'K_skin0': '#ff00a0', 'K_skin1': '#ff00b0', 'K_skin2': '#ff00c0',
 'K_hair0': '#00ffa0', 'K_hair1': '#00ffb0', 'K_hair2': '#00ffc0',
 'K_cl0': '#a0ff00', 'K_cl1': '#b0ff00', 'K_cl2': '#c0ff00',
 'eye': '#2b2236', 'eyehi': '#ffffff', 'blush': '#f0a0a8', 'mouth': '#9a4a55',
 'shoe0': '#4a3340', 'shoe1': '#6e4d5c', 'sock': '#f7efe0',
 'denim0': '#2f4f78', 'denim1': '#46709e', 'denim2': '#6e98c4',
}
C = {k: hx(v) for k, v in P.items()}
CLEAR = (0, 0, 0, 0)

class Spr:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.px = [[CLEAR] * w for _ in range(h)]

    # -- basic
    def get(self, x, y):
        return self.px[y][x] if 0 <= x < self.w and 0 <= y < self.h else CLEAR

    def set(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h and c is not None:
            self.px[y][x] = C[c] if isinstance(c, str) else c

    def rect(self, x, y, w, h, c):
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                self.set(xx, yy, c)

    def hline(self, x0, x1, y, c):
        for x in range(min(x0, x1), max(x0, x1) + 1):
            self.set(x, y, c)

    def vline(self, x, y0, y1, c):
        for y in range(min(y0, y1), max(y0, y1) + 1):
            self.set(x, y, c)

    def line(self, x0, y0, x1, y1, c):
        x0, y0, x1, y1 = (int(round(v)) for v in (x0, y0, x1, y1))
        dx, dy = abs(x1 - x0), -abs(y1 - y0)
        sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
        err = dx + dy
        while True:
            self.set(x0, y0, c)
            if x0 == x1 and y0 == y1:
                break
            e2 = 2 * err
            if e2 >= dy:
                err += dy; x0 += sx
            if e2 <= dx:
                err += dx; y0 += sy

    def ellipse(self, cx, cy, rx, ry, c):
        for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for x in range(int(cx - rx) - 1, int(cx + rx) + 2):
                if rx > 0 and ry > 0 and ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1:
                    self.set(x, y, c)

    def poly(self, pts, c):
        ys = [p[1] for p in pts]
        for y in range(int(min(ys)), int(max(ys)) + 1):
            xs = []
            n = len(pts)
            for i in range(n):
                (x0, y0), (x1, y1) = pts[i], pts[(i + 1) % n]
                if (y0 <= y + .5 < y1) or (y1 <= y + .5 < y0):
                    xs.append(x0 + (y + .5 - y0) * (x1 - x0) / (y1 - y0))
            xs.sort()
            for a, b in zip(xs[::2], xs[1::2]):
                for x in range(int(round(a)), int(round(b))):
                    self.set(x, y, c)

    def stamp(self, x, y, rows, key, flip=False):
        """Draw an ASCII picture. key maps characters to palette names; '.' and ' ' are transparent."""
        for j, row in enumerate(rows):
            for i, ch in enumerate(row):
                if ch in '. ':
                    continue
                xx = x + (len(row) - 1 - i if flip else i)
                self.set(xx, y + j, key[ch])

    def dither(self, x, y, w, h, c, density=0.5, seed=1, mask=None):
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                if mask and self.get(xx, yy) != C[mask]:
                    continue
                if noise(xx, yy, seed) < density:
                    self.set(xx, yy, c)

    def replace(self, a, b, x=0, y=0, w=None, h=None):
        w = self.w if w is None else w
        h = self.h if h is None else h
        A = C[a]
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                if self.get(xx, yy) == A:
                    self.set(xx, yy, b)

    # -- outline: 1px around every opaque pixel, without touching the inside
    def outline(self, c='out', diagonal=False):
        add = []
        for y in range(self.h):
            for x in range(self.w):
                if self.px[y][x][3]:
                    continue
                nb = [(1, 0), (-1, 0), (0, 1), (0, -1)] + ([(1, 1), (-1, -1), (1, -1), (-1, 1)] if diagonal else [])
                if any(self.get(x + dx, y + dy)[3] for dx, dy in nb):
                    add.append((x, y))
        for x, y in add:
            self.set(x, y, c)

    def paste(self, other, ox, oy, flip=False):
        for y in range(other.h):
            for x in range(other.w):
                p = other.px[y][other.w - 1 - x if flip else x]
                if p[3]:
                    self.set(ox + x, oy + y, p)

    def flipped(self):
        s = Spr(self.w, self.h)
        s.paste(self, 0, 0, flip=True)
        return s

    def swap(self, mapping):
        """Return a copy with palette names swapped: {'r1':'t1', ...}."""
        s = Spr(self.w, self.h)
        m = {C[a]: C[b] for a, b in mapping.items()}
        for y in range(self.h):
            for x in range(self.w):
                p = self.px[y][x]
                s.px[y][x] = m.get(p, p)
        return s

    def image(self):
        im = Image.new('RGBA', (self.w, self.h))
        im.putdata([p for row in self.px for p in row])
        return im


def noise(x, y, seed=0):
    n = (x * 374761393 + y * 668265263 + seed * 2246822519) & 0xffffffff
    n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff
    return ((n ^ (n >> 16)) & 0xffff) / 65535.0


class Sheet:
    """Packs sprites into one PNG and records rects + anchors for the game."""
    def __init__(self, name):
        self.name, self.items = name, []

    def add(self, key, spr, ax=None, ay=None):
        self.items.append((key, spr, spr.w // 2 if ax is None else ax, spr.h if ay is None else ay))

    def build(self, folder, width=512):
        x = y = rowh = 0
        placed = []
        for key, s, ax, ay in self.items:
            if x + s.w > width:
                x, y, rowh = 0, y + rowh + 1, 0
            placed.append((key, s, x, y, ax, ay))
            x += s.w + 1
            rowh = max(rowh, s.h)
        im = Image.new('RGBA', (width, y + rowh))
        frames = {}
        for key, s, px, py, ax, ay in placed:
            im.paste(s.image(), (px, py))
            frames[key] = [px, py, s.w, s.h, ax, ay]
        im.save(f'{folder}/{self.name}.png', optimize=True)
        return frames
