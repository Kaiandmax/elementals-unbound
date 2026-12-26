#!/usr/bin/env python3
"""Market stalls and the fair tent in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

The old RD pieces were drawn at an angle (the wrong projection for the kit). These face the camera:
the front of the stall faces down the screen and the awning is seen from above, as with the kit
buildings. Every colour is taken from artpx/palette.png; light from the top left; a one-pixel dark
outline of the object's own hue. Native size (drawn at scale 1). Deterministic.

    python3 tools/art/stall.py            # writes artpx/deco_stall.png, deco_stall2.png, tent.png
    python3 tools/art/stall.py --sheet S  # also writes a 4x preview sheet to S (next to Dad and a bush)

deco_stall  = fruit and veg (apples, pears, a cabbage), used by the Prologue fair (apples / apples_down)
              and the interlude square.
deco_stall2 = bread and cheese, used by the interlude square.
tent        = the fair tent ('n' tiles on Hearthvale).
"""
import random, sys
from PIL import Image

RED = [(88, 35, 27), (127, 51, 41), (158, 63, 47)]          # awning red, dark .. light
CREAM = [(163, 154, 137), (218, 209, 183), (231, 239, 237)]  # awning / canvas cream
WOOD = [(60, 36, 28), (73, 40, 32), (106, 70, 47), (140, 97, 54), (166, 122, 66)]
BASKET = [(106, 70, 47), (140, 97, 54), (193, 145, 74)]
APPLE = [(88, 35, 27), (127, 51, 41), (158, 63, 47), (238, 176, 141)]
PEAR = [(88, 111, 39), (121, 136, 39), (128, 188, 85), (218, 209, 183)]
LEAF = [(55, 85, 54), (79, 120, 69), (104, 153, 77), (128, 188, 85)]
BREAD = [(106, 54, 24), (183, 102, 14), (193, 145, 74), (212, 165, 84)]
CHEESE = [(183, 102, 14), (239, 169, 36), (212, 165, 84)]
SHADE = (39, 20, 14)        # under the awning
LINE = (39, 20, 14)         # outline for wood and cloth
LINE_TENT = (59, 52, 47)


class Canvas:
    def __init__(self, w, h):
        self.w, self.h, self.px = w, h, {}

    def put(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.px[(x, y)] = c

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.put(x, y, c)

    def disc(self, cx, cy, r, tones):
        """A ball lit from the top left: tones = [outline, dark, mid, light, (spark)]."""
        for y in range(int(cy - r) - 1, int(cy + r) + 2):
            for x in range(int(cx - r) - 1, int(cx + r) + 2):
                d = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
                if d <= r + 0.5:
                    if d > r - 0.6:
                        c = tones[0]
                    else:
                        lx = (x - cx + (y - cy)) / max(r, 1)   # negative toward the top left
                        c = tones[3] if lx < -0.55 else tones[2] if lx < 0.35 else tones[1]
                    self.put(x, y, c)
        if len(tones) > 4 and r >= 2.5:
            self.put(int(cx - r * 0.4), int(cy - r * 0.45), tones[4])

    def image(self, line):
        im = Image.new("RGBA", (self.w + 2, self.h + 2), (0, 0, 0, 0))
        for (x, y), c in self.px.items():
            im.putpixel((x + 1, y + 1), c + (255,))
        a = im.copy()
        W, H = im.size
        for y in range(H):
            for x in range(W):
                if a.getpixel((x, y))[3]:
                    continue
                if any(0 <= x + dx < W and 0 <= y + dy < H and a.getpixel((x + dx, y + dy))[3]
                       for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    im.putpixel((x, y), line + (255,))
        return im.crop(im.getbbox())


def basket(cv, x0, y0, w, h):
    """A woven basket front: rows of alternating weave, a lit rim."""
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            k = ((x // 2) + (y // 2)) % 2
            c = BASKET[1] if k else BASKET[0]
            if x == x0:
                c = BASKET[0]
            cv.put(x, y, c)
    for x in range(x0, x0 + w):
        cv.put(x, y0, BASKET[2])
        cv.put(x, y0 + h - 1, WOOD[1])


def heap(cv, rnd, x0, x1, top, tones, r):
    """Fruit heaped above a basket rim: a back row, then a front row."""
    for row, (dy, n) in enumerate(((-r * 1.3, 0), (0, 1))):
        x = x0 + r + (r if row == 0 else 0) * 0.6
        while x <= x1 - r:
            cv.disc(x + rnd.uniform(-0.4, 0.4), top + dy - r * 0.2, r, tones)
            x += r * 2 + 0.2


def stall(kind, seed):
    rnd = random.Random(seed)
    W, H = 64, 66
    cv = Canvas(W, H)
    # back cloth in the shade of the awning, between the posts
    cv.rect(6, 20, W - 7, 44, SHADE)
    for x in range(8, W - 8, 6):                 # a few dark folds in the back cloth
        for y in range(24, 44):
            cv.put(x, y, WOOD[0])
    # posts, lit on the left
    for px0 in (4, W - 8):
        cv.rect(px0, 12, px0 + 3, H - 3, WOOD[2])
        cv.rect(px0, 12, px0, H - 3, WOOD[3])
        cv.rect(px0 + 3, 12, px0 + 3, H - 3, WOOD[1])
    # awning seen from above: vertical stripes, lighter at the back (catching the light), a fold line
    sw = 8
    for y in range(2, 17):
        for x in range(0, W):
            red = (x // sw) % 2 == 0
            tone = 2 if y < 6 else 1 if y < 14 else 0
            if not red:
                tone = min(2, tone + 0)
            c = (RED if red else CREAM)[tone]
            if x == 0 or x == W - 1:
                c = (RED if red else CREAM)[0]
            cv.put(x, y, c)
    for x in range(W):                            # the ridge at the back catches the light
        cv.put(x, 2, CREAM[2] if (x // sw) % 2 else RED[2])
    # scalloped valance hanging at the front edge, each stripe a round tongue
    for i in range(W // sw):
        red = i % 2 == 0
        cx = i * sw + sw / 2 - 0.5
        for y in range(17, 23):
            for x in range(i * sw, i * sw + sw):
                d = abs(x - cx)
                lim = 4 if y < 20 else 3 if y == 20 else 2 if y == 21 else 1
                if d <= lim:
                    tone = 1 if y < 21 else 0
                    cv.put(x, y, (RED if red else CREAM)[tone])
    # counter: the top seen from above, then the plank front
    top0, front0 = 41, 47
    cv.rect(2, top0, W - 3, front0 - 1, WOOD[4])
    cv.rect(2, front0 - 1, W - 3, front0 - 1, WOOD[3])
    for y in range(front0, H - 4):
        for x in range(2, W - 2):
            c = WOOD[3] if ((y - front0) // 4) % 2 == 0 else WOOD[2]
            if (y - front0) % 4 == 3:
                c = WOOD[1]
            if x in (2, 3):
                c = WOOD[4] if c != WOOD[1] else WOOD[2]
            cv.put(x, y, c)
    for x in (16, 32, 48):                         # front battens
        cv.rect(x, front0, x + 1, H - 5, WOOD[1])
    cv.rect(2, H - 4, W - 3, H - 4, WOOD[0])
    # nails at the batten ends
    for x in (16, 32, 48):
        cv.put(x, front0 + 1, WOOD[4]); cv.put(x, H - 6, WOOD[4])
    if kind == "fruit":
        basket(cv, 7, 35, 15, 7)
        heap(cv, rnd, 7, 22, 34, APPLE, 2.6)
        basket(cv, 25, 36, 13, 6)
        heap(cv, rnd, 25, 38, 35, PEAR, 2.4)
        cv.disc(47, 36, 5.2, LEAF)                 # a cabbage: a green ball with leaf veins
        for dy in (-3, 0, 3):
            cv.put(46, 36 + dy, LEAF[1]); cv.put(48, 35 + dy, LEAF[1])
        cv.disc(55, 39, 2.6, APPLE)                # a couple of loose apples on the counter
        cv.disc(41, 40, 2.4, APPLE)
    else:
        for i, x in enumerate((7, 18, 29)):        # loaves, long, lit on top
            for y in range(36, 42):
                for xx in range(x, x + 10):
                    e = (xx - x - 4.5) ** 2 / 25 + (y - 38.5) ** 2 / 9
                    if e <= 1:
                        c = BREAD[3] if y < 37.5 else BREAD[2] if y < 40 else BREAD[1]
                        if e > 0.75:
                            c = BREAD[0]
                        cv.put(xx, y, c)
            for k in range(3):                     # scored crust
                cv.put(x + 2 + k * 3, 37, BREAD[1]); cv.put(x + 3 + k * 3, 38, BREAD[1])
        for cx, cy in ((46, 37), (54, 39)):        # cheese wheels seen from the front-top
            for y in range(cy - 3, cy + 4):
                for x in range(cx - 5, cx + 6):
                    e = (x - cx) ** 2 / 25 + (y - cy) ** 2 / 9
                    if e <= 1:
                        c = CHEESE[2] if y < cy else CHEESE[1]
                        if e > 0.7 and y >= cy:
                            c = CHEESE[0]
                        cv.put(x, y, c)
        cv.rect(50, 35, 51, 36, CHEESE[0])         # a cut wedge
    return cv.image(LINE)


def tent():
    W, H = 46, 46
    cv = Canvas(W, H)
    peak, base = 7, H - 4
    cx = W // 2
    # canvas walls: a ridge tent seen from the front; the right half in shade
    for y in range(peak, base + 1):
        t = (y - peak) / (base - peak)
        half = int(3 + t * (W / 2 - 3))
        for x in range(cx - half, cx + half + 1):
            right = x > cx
            c = CREAM[1] if not right else CREAM[0]
            if x <= cx - half + 1:
                c = CREAM[2]
            if (x - cx) % 7 == 0 and x != cx:      # seams
                c = CREAM[0] if not right else (129, 122, 110)
            cv.put(x, y, c)
    # a red band along the hem and stripes down the ridge
    for y in range(base - 3, base + 1):
        t = (y - peak) / (base - peak)
        half = int(3 + t * (W / 2 - 3))
        for x in range(cx - half, cx + half + 1):
            cv.put(x, y, RED[2] if x <= cx else RED[1])
    for y in range(peak, base - 3):
        cv.put(cx, y, RED[1])
    # the door: a dark triangle, one flap tied back to the left
    dtop = peak + 15
    for y in range(dtop, base + 1):
        t = (y - dtop) / (base - dtop)
        half = int(t * 7)
        for x in range(cx - half, cx + half + 1):
            cv.put(x, y, SHADE if x > cx - half + 1 else WOOD[0])
    for y in range(dtop + 3, base + 1):           # tied-back flap
        t = (y - dtop - 3) / (base - dtop - 3)
        x = cx - int(t * 7) - 2
        cv.put(x, y, CREAM[2]); cv.put(x - 1, y, CREAM[1])
    cv.put(cx - 5, dtop + 9, RED[0]); cv.put(cx - 6, dtop + 9, RED[0])
    # the pole and pennant above the peak
    for y in range(0, peak + 1):
        cv.put(cx, y, WOOD[2])
    for y in range(0, 4):
        for x in range(cx + 1, cx + 1 + 7 - y * 2 + (1 if y == 0 else 0)):
            cv.put(x, y, RED[2] if y < 2 else RED[1])
    return cv.image(LINE_TENT)


def main():
    out = {"deco_stall": stall("fruit", 3), "deco_stall2": stall("bread", 9), "tent": tent()}
    for name, im in out.items():
        im.save(f"artpx/{name}.png")
        print(name, im.size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        extra = [Image.open(f"artpx/{f}.png").convert("RGBA") for f in ("char_dad", "bush")]
        ims = list(out.values()) + extra
        Wt = sum(i.width for i in ims) + 12 * len(ims)
        Ht = max(i.height for i in ims) + 8
        c = Image.new("RGBA", (Wt, Ht), (120, 150, 90, 255))
        x = 6
        for i in ims:
            c.alpha_composite(i, (x, Ht - 4 - i.height))
            x += i.width + 12
        c.resize((Wt * 4, Ht * 4), Image.NEAREST).save(path)


if __name__ == "__main__":
    main()
