"""Preview helper: recolour keys like the game does and save an enlarged contact sheet."""
import colorsys
from PIL import Image
from kit import C

def ramp(hexcol):
    """Same 3-step ramp the game builds at runtime (pixel-art-v32.js: ramp())."""
    r, g, b = (int(hexcol[i:i + 2], 16) / 255 for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    def mk(dl, dh, ds):
        rr, gg, bb = colorsys.hls_to_rgb((h + dh) % 1, max(0, min(1, l + dl)), max(0, min(1, s + ds)))
        return (round(rr * 255), round(gg * 255), round(bb * 255), 255)
    return [mk(-.16, -.025, .05), mk(0, 0, 0), mk(.11, .02, -.04)]

def recolor(im, skin, hair, outfit):
    keys = {}
    for name, base in (('K_skin', skin), ('K_hair', hair), ('K_cl', outfit)):
        for i, c in enumerate(ramp(base)):
            keys[C[f'{name}{i}']] = c
    px = [keys.get(p, p) for p in im.getdata()]
    out = Image.new('RGBA', im.size); out.putdata(px)
    return out

def sheet(images, scale=6, cols=8, bg=(126, 182, 112, 255)):
    w = max(i.width for i in images); h = max(i.height for i in images)
    rows = (len(images) + cols - 1) // cols
    out = Image.new('RGBA', ((w + 2) * cols * scale, (h + 2) * rows * scale), bg)
    for k, im in enumerate(images):
        x, y = (k % cols) * (w + 2), (k // cols) * (h + 2)
        out.paste(im.resize((im.width * scale, im.height * scale), Image.NEAREST), ((x + 1) * scale, (y + 1 + h - im.height) * scale), im.resize((im.width * scale, im.height * scale), Image.NEAREST))
    return out
