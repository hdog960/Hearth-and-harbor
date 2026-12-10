"""Characters: one adult body and one child body, drawn in layers.

Adult frame: 20 x 34 art px (= 60 x 102 game units). Child frame: 16 x 27.
Directions: front, back, side (facing right; the game mirrors it for left).
Frames: 0 stand, 1 step (left foot forward), 2 stand, 3 step (right foot forward).
Recolour keys K_skin*, K_hair*, K_cl* are swapped at runtime for each character's own colours,
so the player's chosen outfit, hair colour and skin tone all still work.
"""
from kit import Spr

KINDS = ['dress', 'overalls', 'apron', 'sweater']
DIRS = ['front', 'back', 'side']
EMOTES = ['neutral', 'happy', 'surprised']
SK = {'a': 'K_skin2', 'b': 'K_skin1', 'c': 'K_skin0'}
HK = {'1': 'K_hair2', '2': 'K_hair1', '3': 'K_hair0'}

# ----------------------------------------------------------------------------------- heads
HEAD_FRONT = [
    "...bbbbbbbb...",
    "..baaaaaaaab..",
    ".baaaaaaaaaab.",
    ".baaaaaaaaaab.",
    "baaaaaaaaaaabb",
    "baaaaaaaaaaabb",
    "baaaaaaaaaaabc",
    ".baaaaaaaaaab.",
    ".baaaaaaaaabc.",
    "..baaaaaaabc..",
    "...bbbbbbbc...",
    ".....cccc.....",
]
HEAD_SIDE = [
    "..bbbbbbbb...",
    ".baaaaaaaab..",
    "baaaaaaaaaab.",
    "baaaaaaaaaab.",
    "baaaaaaaaaaab",
    "baaaaaaaaaaab",
    "baaaaaaaaaab.",
    "cbaaaaaaaab..",
    ".cbaaaaaaab..",
    "..cbbbbbbb...",
    "....cccc.....",
]
def head(s, d, ox, oy, emote, child=False):
    if d == 'side':
        s.stamp(ox + 1, oy, HEAD_SIDE, SK)
        # eye, blush, mouth toward the front (right) of the profile
        ex, ey = ox + 9, oy + 5
        if emote == 'happy':
            s.set(ex - 1, ey, 'eye'); s.set(ex, ey, 'eye')
        else:
            s.set(ex, ey, 'eyehi'); s.set(ex, ey + 1, 'eye'); s.set(ex - 1, ey + 1, 'eye')
            if emote == 'surprised':
                s.set(ex - 1, ey, 'eye')
        s.set(ex - 1, ey + 3, 'blush')
        s.set(ex + 1, ey + 4, 'mouth' if emote != 'neutral' else 'K_skin0')
        if emote == 'surprised':
            s.set(ex + 1, ey + 5, 'mouth')
        return
    s.stamp(ox, oy, HEAD_FRONT if d != 'back' else HEAD_FRONT[:10] + ["......bc......", "......cc......"], SK)
    if d == 'back':
        return
    # eyes: 2x2 with a white sparkle; happy = closed arcs; surprised = taller
    for ex in (ox + 3, ox + 9):
        ey = oy + 5
        if emote == 'happy':
            s.set(ex, ey + 1, 'eye'); s.set(ex + 1, ey + 1, 'eye'); s.set(ex, ey, 'K_skin1'); s.set(ex + 1, ey, 'K_skin1')
            s.set(ex - 1, ey + 2, 'eye') if ex == ox + 3 else s.set(ex + 2, ey + 2, 'eye')
        else:
            s.set(ex, ey, 'eyehi'); s.set(ex + 1, ey, 'eye')
            s.set(ex, ey + 1, 'eye'); s.set(ex + 1, ey + 1, 'eye')
            if emote == 'surprised':
                s.set(ex, ey - 1, 'eye'); s.set(ex + 1, ey - 1, 'eye')
    s.set(ox + 2, oy + 8, 'blush'); s.set(ox + 11, oy + 8, 'blush')
    if emote == 'happy':
        s.hline(ox + 6, ox + 7, oy + 9, 'mouth'); s.set(ox + 5, oy + 8, 'mouth'); s.set(ox + 8, oy + 8, 'mouth')
    elif emote == 'surprised':
        s.set(ox + 6, oy + 9, 'mouth'); s.set(ox + 7, oy + 9, 'mouth'); s.set(ox + 6, oy + 10, 'mouth'); s.set(ox + 7, oy + 10, 'mouth')
    else:
        s.hline(ox + 6, ox + 7, oy + 9, 'mouth')

# ----------------------------------------------------------------------------------- hair
# Each style: dict dir -> (rows, x offset, y offset) drawn over the head. 1 light, 2 mid, 3 dark.
HAIR = {
 # 16-wide stamps; the head occupies columns 1..14. Row index 0 sits 2px above the head.
 0: {  # bob
  'front': (["....22222222....", "..221111111122..", ".22111111111122.", "2211111111111122", "2112111211121122", "212.2..2..2.2122", "22............22", "22............22", "22............22", "22............22", "32............23", ".3............3."], 0, -2),
  'back':  (["....22222222....", "..221111111122..", ".22111111111122.", "2211111111111122", "2111111111111112", "2111111111111112", "2211111111111122", "2221111111111222", "2222111111112222", "2222222222222222", "3222222222222223", ".33333333333333."], 0, -2),
  'side':  (["...22222222.....", ".2211111111222..", "221111111111122.", "2111111112222122", "21111112222..2..", "2111112.........", "211112..........", "22112...........", "2222............", "3222............", ".333............"], 0, -2),
 },
 1: {  # side part (sweeps to one side)
  'front': (["....2222222222..", "..22111111112222", ".221111111122223", "2211111111222223", "2111112222.22233", "212.2.......2.33", "22............32", "22............3.", "3.............3."], 0, -2),
  'back':  (["....2222222222..", "..22111111112222", ".221111111111223", "2211111111111223", "2111111111111123", "2211111111111223", "2221111111112223", "3222222222222223", ".33333333333333."], 0, -2),
  'side':  (["..2222222222....", ".22111111122....", "2211111111122...", "2111111122223...", "21111122........", "2111122.........", "22222...........", "3223............", ".33............."], 0, -2),
 },
 2: {  # tousled short
  'front': (["...2.22.22.2....", "..222222222222..", ".22211111111222.", "2221121111211222", "2212.12..2.21122", "22.2........2.22", "2..............2"], 0, -2),
  'back':  (["...2.22.22.2....", "..222222222222..", ".22211111111222.", "2221111111111222", "2211111111111122", "2221111111111222", "2222111111112222", "3222222222222223", ".33333333333333."], 0, -2),
  'side':  (["..2.22.22.2.....", ".222222222222...", "2221111111222...", "2211111122.2....", "211112..........", "21112...........", "2222............", "322.............", ".3.............."], 0, -2),
 },
 3: {  # ponytail
  'front': (["....22222222....", "..221111111122..", ".22111111111122.", "2211111111111122", "2112222222221122", "212.........2122", "22............22", "2..............2"], 0, -2),
  'back':  (["....22222222....", "..221111111122..", ".22111111111122.", "2211111111111122", "2111111111111112", "2211111111111122", "2221111221111222", "2222222112222222", ".3333321123333..", "......2112......", "......2112......", "......2112......", "......3223......", ".......33......."], 0, -2),
  'side':  (["....22222222.....", "..2211111111222..", ".221111111111122.", "22111111111222212", "2112111222...2112", "2112112.......212", "322112........322", ".3222.........32.", "..33............."], -3, -2),
 },
 4: {  # buns
  'front': ([".222........222..", "21112......21112.", "21112222222221112", ".2221111111112222", ".2211111111111122", "22111111111111122", "2112122221222112", "212.2.......2.212", "22.............22", "3...............3"], -1, -5),
  'back':  ([".222........222..", "21112......21112.", "21112222222221112", ".2221111111112222", ".2211111111111122", "22111111111111122", "21111111111111112", "22111111111111122", "22211111111112222", "32222222222222223", ".333333333333333."], -1, -5),
  'side':  (["....222.........", "...21112........", "...21112........", "..222222222.....", ".22111111122....", "2211111111122...", "2111111122223...", "21111122........", "2111122.........", "22222...........", "3223............", ".33............."], 0, -5),
 },
}

def hair(s, d, style, ox, oy):
    rows, dx, dy = HAIR[style][d]
    s.stamp(ox + dx, oy + dy, rows, HK)

# ----------------------------------------------------------------------------------- bodies
def legs(s, d, frame, ox, oy, top, child=False):
    """Legs + shoes from y=top down to the feet at oy. Frame 1/3 lift one foot."""
    L = 3 if child else 4  # leg length in px above the shoe
    if d == 'side':
        fwd = {0: 0, 1: 2, 2: 0, 3: -2}[frame]
        for k, (lx, shift) in enumerate(((ox + 8, fwd), (ox + 10, -fwd))):
            x = lx + shift
            s.rect(x, top, 2, L, 'K_skin1'); s.set(x + 1, top, 'K_skin0')
            s.rect(x, oy - 2, 3, 2, 'shoe0'); s.set(x, oy - 2, 'shoe1'); s.set(x + 1, oy - 2, 'shoe1')
        return
    lift = {0: (0, 0), 1: (1, 0), 2: (0, 0), 3: (0, 1)}[frame]
    for k, lx in enumerate((ox + 6, ox + 10)):
        up = lift[k]
        s.rect(lx, top, 2, L - up, 'K_skin1'); s.set(lx + 1, top, 'K_skin0')
        s.rect(lx - (1 if k == 0 else 0), oy - 2 - up, 3, 2, 'shoe0')
        s.set(lx - (1 if k == 0 else 0), oy - 2 - up, 'shoe1'); s.set(lx + (0 if k == 0 else 1), oy - 2 - up, 'shoe1')
        if not child:
            s.set(lx, oy - 3 - up, 'sock'); s.set(lx + 1, oy - 3 - up, 'sock')

def arms(s, d, frame, ox, y0, length, sleeve, child=False):
    """Sleeve then skin, with a swing on walking frames."""
    swing = {0: 0, 1: 1, 2: 0, 3: -1}[frame]
    if d == 'side':
        x = ox + 9 + swing
        sl = length - 2
        s.rect(x, y0, 2, sl, 'K_cl2'); s.vline(x + 1, y0 + 1, y0 + sl - 1, 'K_cl1'); s.vline(x - 1, y0 + 1, y0 + sl - 1, 'K_cl0')
        s.rect(x, y0 + sl, 2, 2, 'K_skin1'); s.set(x + 1, y0 + sl + 1, 'K_skin0')
        return
    for k, x in enumerate(((ox + 3, ox + 13) if not child else (ox + 3, ox + 12))):
        sw = swing if k == 0 else -swing
        yy = y0 + max(0, sw)
        s.rect(x, yy, 2, sleeve, 'K_cl1'); s.set(x + (0 if k == 0 else 1), yy, 'K_cl2' if k == 0 else 'K_cl0')
        s.rect(x, yy + sleeve, 2, length - sleeve, 'K_skin1')
        s.set(x + (1 if k == 0 else 0), yy + length - 1, 'K_skin0')

def torso(s, kind, d, ox, y0, h, child=False):
    """Clothing: shoulders at y0, waist at y0+h. Returns hem y for the legs."""
    side = d == 'side'
    x0, w = (ox + 6, 7) if side else (ox + 5, 8)
    if child:
        x0, w = (ox + 6, 6) if side else (ox + 5, 7)
    s.rect(x0, y0, w, h, 'K_cl1')
    s.vline(x0, y0 + 1, y0 + h - 1, 'K_cl2'); s.vline(x0 + w - 1, y0 + 1, y0 + h - 1, 'K_cl0')
    s.hline(x0 + 1, x0 + w - 2, y0, 'K_cl2')
    if d == 'front':
        s.set(x0 + w // 2 - 1, y0, 'K_skin0'); s.set(x0 + w // 2, y0, 'K_skin0')  # neckline
    hem = y0 + h
    if kind == 'dress':
        # A-line skirt flaring 1px each side, with a shaded fold
        sk = 3 if child else 4
        for i in range(sk):
            s.hline(x0 - (1 if i else 0) - (i > 1), x0 + w - 1 + (1 if i else 0) + (i > 1), hem + i, 'K_cl1')
            s.set(x0 - (1 if i else 0) - (i > 1), hem + i, 'K_cl2'); s.set(x0 + w - 1 + (1 if i else 0) + (i > 1), hem + i, 'K_cl0')
        if not side:
            s.vline(x0 + w // 2, hem, hem + sk - 1, 'K_cl0')
        s.hline(x0 - 2, x0 + w + 1, hem + sk - 1, 'K_cl0')
        if d == 'front':
            s.hline(x0 + 2, x0 + w - 3, y0 + 1, 'linen')  # collar
        return hem + sk
    if kind == 'overalls':
        # shirt in the outfit colour, denim bib + trousers
        bx0, bw = (x0 + 1, w - 2)
        s.rect(bx0, y0 + 3, bw, h - 3, 'denim1')
        s.vline(bx0, y0 + 3, y0 + h - 1, 'denim2'); s.vline(bx0 + bw - 1, y0 + 3, y0 + h - 1, 'denim0')
        if d == 'front':
            s.vline(x0 + 2, y0, y0 + 3, 'denim1'); s.vline(x0 + w - 3, y0, y0 + 3, 'denim1')
            s.set(x0 + 2, y0 + 3, 'gold'); s.set(x0 + w - 3, y0 + 3, 'gold')
            s.rect(x0 + w // 2 - 1, y0 + 5, 2, 2, 'denim0')
        elif d == 'back':
            s.line(x0 + 2, y0, x0 + w - 3, y0 + 3, 'denim1'); s.line(x0 + w - 3, y0, x0 + 2, y0 + 3, 'denim1')
        s.rect(x0, hem, w, 3 if child else 4, 'denim1')
        s.vline(x0, hem, hem + (2 if child else 3), 'denim2'); s.vline(x0 + w - 1, hem, hem + (2 if child else 3), 'denim0')
        if not side:
            s.vline(x0 + w // 2, hem + 1, hem + (2 if child else 3), 'denim0')
        return hem + (2 if child else 3)
    if kind == 'apron':
        sk = 3 if child else 4
        for i in range(sk):
            s.hline(x0 - (1 if i else 0), x0 + w - 1 + (1 if i else 0), hem + i, 'K_cl1')
            s.set(x0 - (1 if i else 0), hem + i, 'K_cl2'); s.set(x0 + w - 1 + (1 if i else 0), hem + i, 'K_cl0')
        if d != 'back':
            ax0 = x0 + (2 if not side else 3)
            aw = w - 4 if not side else w - 3
            s.rect(ax0, y0 + 2, aw, h - 2 + sk - 1, 'linen')
            s.vline(ax0 + aw - 1, y0 + 2, hem + sk - 2, 'linen2')
            s.hline(ax0, ax0 + aw - 1, hem - 1, 'linen2')
            s.rect(ax0 + 1, hem + 1, 2, 1, 'linen2')
        else:
            s.hline(x0 + 1, x0 + w - 2, hem - 1, 'linen'); s.set(x0 + w // 2, hem, 'linen'); s.set(x0 + w // 2 - 1, hem + 1, 'linen')
        return hem + sk - 1
    if kind == 'sweater':
        s.hline(x0, x0 + w - 1, hem - 1, 'K_cl0')  # ribbed hem
        for x in range(x0 + 1, x0 + w - 1, 2):
            s.set(x, hem - 1, 'K_cl1')
        if d == 'front':
            s.hline(x0 + 3, x0 + w - 4, y0 + 1, 'K_cl0')
            s.set(x0 + 2, y0 + 4, 'K_cl2'); s.set(x0 + w - 3, y0 + 5, 'K_cl2')
        s.rect(x0, hem, w, 3 if child else 4, 's0')  # trousers
        s.vline(x0, hem, hem + (2 if child else 3), 's1')
        if not side:
            s.vline(x0 + w // 2, hem + 1, hem + (2 if child else 3), 'out2')
        return hem + (2 if child else 3)
    return hem


def character(kind, style, d, frame, emote, child=False):
    W, H = (16, 27) if child else (20, 34)
    s = Spr(W, H)
    ox = 0 if child else 1
    feet = H - 1                     # feet rest on the bottom row (outline added later)
    bob = 1 if frame in (1, 3) else 0
    if child:
        head_y, sh_y, th, arm_len, sleeve = 2 + bob, 13 + bob, 6, 6, 2
    else:
        head_y, sh_y, th, arm_len, sleeve = 3 + bob, 15 + bob, 8, 8, 3
    hx0 = ox + (1 if child else 2)
    # back hair that sits behind the head (ponytail/buns are part of the style stamp)
    hem = torso(s, kind, d, ox - (1 if child else 0), sh_y, th, child)
    legs(s, d, frame, ox - (1 if child else 0), feet + 1, hem, child)
    arms(s, d, frame, ox - (1 if child else 0) - (1 if child and d != 'side' else 0), sh_y, arm_len, sleeve, child)
    if child and d != 'side':
        # child arms sit closer to the narrower body
        pass
    if child:
        child_head(s, d, hx0 - 1, head_y, emote)
        child_hair(s, d, style, hx0 - (0 if d == 'side' else 1), head_y)
    else:
        head(s, d, hx0, head_y, emote)
        hair(s, d, style, hx0 - (0 if d == 'side' else 1), head_y)
    s.outline('out')
    return s

# ---------------------------------------------------------------------------- child head/hair
CHILD_HEAD = [
    "..bbbbbbbb..",
    ".bbaaaaaabb.",
    "bbaaaaaaaabc",
    "baaaaaaaaabc",
    "baaaaaaaaabc",
    "baaaaaaaaabc",
    "bbaaaaaaabbc",
    ".bbaaaaabbc.",
    "..bbbbbbcc..",
    "...cccccc...",
]
CHILD_SIDE = [
    "..bbbbbbb..",
    ".bbaaaaaabb",
    "bbaaaaaaaab",
    "baaaaaaaaab",
    "baaaaaaaaabb",
    "baaaaaaaaab",
    "cbaaaaaaabb",
    ".cbbaaaabb.",
    "..ccbbbcc..",
    "...ccccc...",
]

def child_head(s, d, ox, oy, emote):
    if d == 'side':
        s.stamp(ox + 2, oy, CHILD_SIDE, SK)
        ex, ey = ox + 10, oy + 4
        if emote == 'happy':
            s.set(ex - 1, ey + 1, 'eye'); s.set(ex, ey + 1, 'eye')
        else:
            s.set(ex, ey, 'eyehi'); s.set(ex, ey + 1, 'eye'); s.set(ex - 1, ey + 1, 'eye')
        s.set(ex - 1, ey + 3, 'blush'); s.set(ex + 1, ey + 4, 'mouth')
        return
    s.stamp(ox + 1, oy, CHILD_HEAD if d != 'back' else CHILD_HEAD[:8] + ["....bc......", "....cc......"], SK)
    if d == 'back':
        return
    for ex in (ox + 3, ox + 8):
        ey = oy + 4
        if emote == 'happy':
            s.set(ex, ey + 1, 'eye'); s.set(ex + 1, ey + 1, 'eye')
        else:
            s.set(ex, ey, 'eyehi'); s.set(ex + 1, ey, 'eye'); s.set(ex, ey + 1, 'eye'); s.set(ex + 1, ey + 1, 'eye')
    s.set(ox + 2, oy + 6, 'blush'); s.set(ox + 11, oy + 6, 'blush')
    s.hline(ox + 6, ox + 7, oy + 7, 'mouth')

CHILD_HAIR = {
 3: {  # Pip: tufted with a little top knot
  'front': ([".....22.....", "....2112....", "..22222222..", ".2211111122.", "221212112122", "213.3..3.312", "23........32", "3..........3"], 1, -3),
  'back':  ([".....22.....", "....2112....", "..22222222..", ".2211111122.", "221111111122", "221111111122", "222111111222", "322222222223", ".3333333333."], 1, -3),
  'side':  (["....22......", "...2112.....", ".222222222..", "22111111122.", "2111212222..", "21111123....", "2222223.....", ".3333......."], 1, -3),
 },
 0: {  # Wren: two little braids
  'front': (["..22222222..", ".2211111122.", "221111111122", "221222222122", "213......312", "23........32", "32........23", "22........22", "11........11", "33........33"], 1, -2),
  'back':  (["..22222222..", ".2211111122.", "221111111122", "221111111122", "222111111222", "222222222222", "32222222222 3", "22........22", "11........11", "33........33"], 1, -2),
  'side':  (["..2222222...", ".221111122..", "22111111122.", "2111122223..", "21112.......", "2222........", "322.........", "22..........", "11..........", "33.........."], 1, -2),
 },
}

def child_hair(s, d, style, ox, oy):
    rows, dx, dy = CHILD_HAIR.get(style, CHILD_HAIR[3])[d]
    s.stamp(ox + dx, oy + dy, rows, HK)


def build(sheet):
    for kind in KINDS:
        for style in range(5):
            for d in DIRS:
                for frame in range(4):
                    sheet.add(f'adult:{kind}:{style}:{d}:{frame}:neutral', character(kind, style, d, frame, 'neutral'), ay=34)
                for emote in ('happy', 'surprised'):
                    sheet.add(f'adult:{kind}:{style}:{d}:0:{emote}', character(kind, style, d, 0, emote), ay=34)
    for kind, style in (('overalls', 3), ('dress', 0)):
        for d in DIRS:
            for frame in range(4):
                sheet.add(f'child:{kind}:{style}:{d}:{frame}:neutral', character(kind, style, d, frame, 'neutral', child=True), ay=27)
            sheet.add(f'child:{kind}:{style}:{d}:0:happy', character(kind, style, d, 0, 'happy', child=True), ay=27)
