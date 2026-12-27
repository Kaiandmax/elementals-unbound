#!/usr/bin/env python3
"""The Weir Vault's sealed door in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

The old RD piece lay at an angle (the wrong projection for the kit). This one faces the camera like
the kit buildings: a dressed-stone portal set into a grassy bank by the Old Weir, a heavy lintel with
a keystone, two jambs, and inside the recess a single sealed slab carved with a water spiral whose
grooves hold a faint blue light. Moss on the stones, a worn threshold slab at the foot.
Every colour is from artpx/palette.png; light from the top left; outline of the stone's own hue.
Native size 106 px wide so the 3x2 'V' footprint (rpg/worldpx.js PX_STRUCT, k = max(fw*1.1/w, fh/h))
draws it at scale 1. Deterministic.

    python3 tools/art/vault.py            # writes artpx/struct_vault.png
    python3 tools/art/vault.py --sheet S  # also writes a 4x preview sheet to S (next to Dad)
"""
import math, os, random, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stall import Canvas                                   # noqa: E402
from rocks import STONE, CRACK, MOSS, LINE                 # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(HERE, "..", "..", "artpx")

GRASS = [(31, 62, 52), (55, 85, 54), (79, 120, 69), (104, 153, 77), (128, 188, 85)]
EARTH = [(44, 30, 26), (85, 57, 40), (129, 81, 57)]
SLAB = [(47, 59, 76), (77, 91, 106), (104, 118, 134), (163, 154, 137)]   # the door: cooler, smoother stone
GLOW = [(24, 54, 93), (61, 110, 153), (231, 239, 237)]                    # groove, light, brightest fleck
DARK = (26, 30, 44)                                                       # the recess shadow

W, H = 104, 80
JL, JR = (12, 29), (74, 91)        # jamb columns (inclusive)
LIN = (14, 30)                     # lintel rows
DOOR = (31, 72, 33, 74)            # x0, x1, y0, y1 of the slab


def bank(cv, rnd):
    """A low grassy mound behind the portal, seen from the front-top: domed top, a lit crest, tufts."""
    cx = W / 2
    for x in range(W):
        u = (x + 0.5 - cx) / (W / 2)
        top = 3 + 15 * u * u + math.sin(x * 0.4) * 0.8
        base = 64 - 6 * u * u
        for y in range(int(top), int(base)):
            d = y - top
            if d < 2:
                c = GRASS[4] if u < 0.1 else GRASS[3]
            elif d < 7:
                c = GRASS[3] if (u < -0.2 or (x * 7 + y * 13) % 11) else GRASS[2]
            elif y < base - 6:
                c = GRASS[2] if (u < 0 or (x * 5 + y * 11) % 9 == 0) else GRASS[1]
            else:
                c = EARTH[1] if (x + y) % 3 else EARTH[0]      # earth showing at the foot of the bank
            if u > 0.55 and d > 2 and y < base - 6:
                c = GRASS[1] if c in (GRASS[2], GRASS[3]) else c   # the right flank turns away from the light
            cv.put(x, y, c)
    for _ in range(26):                                       # tufts
        x = rnd.randrange(2, W - 2)
        u = (x + 0.5 - cx) / (W / 2)
        y = int(5 + 15 * u * u) + rnd.randrange(3, 30)
        if JL[0] - 2 <= x <= JR[1] + 2 and y >= LIN[0] - 2:
            continue
        cv.put(x, y, GRASS[4]); cv.put(x - 1, y + 1, GRASS[3]); cv.put(x + 1, y + 1, GRASS[3])


def block(cv, x0, y0, x1, y1, rnd, worn=0.0):
    """One dressed block: lit top and left edge, shade on the right and bottom, a few pits."""
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if y == y1 or x == x1:
                c = STONE[0]
            elif y == y0 or x == x0:
                c = STONE[3]
            elif x >= x1 - 1 or y >= y1 - 1:
                c = STONE[1]
            else:
                c = STONE[2]
            cv.put(x, y, c)
    for _ in range(max(1, (x1 - x0) * (y1 - y0) // 30)):
        px, py = rnd.randint(x0 + 2, max(x0 + 2, x1 - 2)), rnd.randint(y0 + 2, max(y0 + 2, y1 - 2))
        cv.put(px, py, STONE[1])
        if rnd.random() < 0.5:
            cv.put(px + 1, py, CRACK)
    if worn and rnd.random() < worn:                           # a chipped corner
        cv.put(x1 - 1, y0 + 1, STONE[1]); cv.put(x1, y0, STONE[1]); cv.put(x1, y0 + 1, STONE[0])


def moss(cv, x0, x1, y, rnd, depth=3):
    for x in range(x0, x1 + 1):
        if rnd.random() < 0.6:
            d = rnd.randint(1, depth)
            for k in range(d):
                cv.put(x, y + k, MOSS[2] if k == 0 else MOSS[1] if k < d - 1 else MOSS[0])


def portal(cv, rnd):
    # recess shadow behind everything inside the frame
    cv.rect(JL[1] + 1, LIN[1] + 1, JR[0] - 1, 76, DARK)
    # jambs: four courses each, alternating long and short blocks
    for (a, b) in (JL, JR):
        y = LIN[1] + 1
        for i, hgt in enumerate((11, 10, 12, 12)):
            if i % 2:
                block(cv, a, y, b, y + hgt - 1, rnd, 0.4)
            else:
                m = a + (b - a) // 2 + (1 if a > 50 else -1)
                block(cv, a, y, m, y + hgt - 1, rnd, 0.4)
                block(cv, m + 1, y, b, y + hgt - 1, rnd, 0.4)
            y += hgt
    # lintel: three long stones and a keystone, a little wider than the jambs
    x0, x1 = JL[0] - 3, JR[1] + 3
    kx0, kx1 = W // 2 - 6, W // 2 + 5
    block(cv, x0, LIN[0] + 3, kx0 - 1, LIN[1], rnd, 0.5)
    block(cv, kx1 + 1, LIN[0] + 3, x1, LIN[1], rnd, 0.5)
    block(cv, kx0, LIN[0], kx1, LIN[1] + 2, rnd)                 # keystone stands proud
    # a small wave mark cut in the keystone
    for i, x in enumerate(range(kx0 + 3, kx1 - 2)):
        y = LIN[0] + 7 + (1 if i % 4 in (1, 2) else 0)
        cv.put(x, y, CRACK)
        cv.put(x, y - 1, STONE[1])
    # moss along the top of the lintel and on the jamb tops
    moss(cv, x0, x1, LIN[0] + 3, rnd, 3)
    moss(cv, kx0, kx1, LIN[0], rnd, 2)
    moss(cv, JL[0], JL[0] + 4, 60, rnd, 2)
    moss(cv, JR[1] - 6, JR[1], 48, rnd, 2)


def slab(cv, rnd):
    x0, x1, y0, y1 = DOOR
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2 + 1
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if x == x0 or y == y0:
                c = SLAB[3] if y == y0 else SLAB[2]
            elif x == x1 or y == y1:
                c = SLAB[0]
            else:
                c = SLAB[2] if (x - x0) < (x1 - x0) * 0.25 else SLAB[1]
                if (x * 7 + y * 3) % 23 == 0:
                    c = SLAB[0]
            cv.put(x, y, c)
    # a sunk border two pixels in
    for x in range(x0 + 3, x1 - 2):
        cv.put(x, y0 + 3, SLAB[0]); cv.put(x, y1 - 3, SLAB[3] if x < cx else SLAB[2])
    for y in range(y0 + 3, y1 - 2):
        cv.put(x0 + 3, y, SLAB[0]); cv.put(x1 - 3, y, SLAB[2])
    # the water spiral: an Archimedean curve cut as a groove, lit blue inside
    pts = []
    t = 0.0
    while t < 2.4 * 2 * math.pi:
        r = 1.0 + 3.6 * t / (2 * math.pi)
        pts.append((cx + r * math.cos(t) * 1.1, cy + r * math.sin(t)))
        t += 0.03
    seen = set()
    for i, (x, y) in enumerate(pts):
        p = (int(round(x)), int(round(y)))
        if p in seen:
            continue
        seen.add(p)
        cv.put(p[0], p[1], GLOW[1] if i % 9 else GLOW[2])
        cv.put(p[0] + 1, p[1] + 1, SLAB[0])                  # the groove's lower lip in shade
    # three wave lines below and above the spiral, the river's sign
    for row, ph in ((y0 + 8, 0), (y1 - 8, 2)):
        for x in range(x0 + 7, x1 - 6):
            y = row + (1 if (x + ph) % 6 in (2, 3, 4) else 0) - (1 if (x + ph) % 6 == 0 else 0)
            cv.put(x, y, GLOW[0])
            if (x + ph) % 6 == 3:
                cv.put(x, y, GLOW[1])
    # the seal: a hairline crack round the slab and four iron pins at the corners
    for (px, py) in ((x0 + 2, y0 + 2), (x1 - 2, y0 + 2), (x0 + 2, y1 - 2), (x1 - 2, y1 - 2)):
        cv.put(px, py, LINE); cv.put(px - 1, py - 1, SLAB[3])
    # a crack across the lower left
    x, y = x0 + 4, y1 - 12
    for _ in range(9):
        cv.put(x, y, CRACK)
        x += 1
        y += rnd.choice((0, 1))
    # moss creeping up the slab's foot
    moss(cv, x0 + 1, x0 + 10, y1 - 1, rnd, 2)


def threshold(cv, rnd):
    """A worn step slab across the foot of the doorway, its top seen from above."""
    x0, x1, y0, y1 = JL[0] - 2, JR[1] + 2, 75, 79
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if y == y1:
                c = STONE[0]
            elif y == y0:
                c = STONE[3]
            elif y == y1 - 1:
                c = STONE[1]
            else:
                c = STONE[2] if (x - x0) % 23 else STONE[0]
            cv.put(x, y, c)
    # wear hollow in the middle, where feet once went
    for x in range(W // 2 - 9, W // 2 + 9):
        cv.put(x, y0 + 1, STONE[2])
    moss(cv, x0, x0 + 6, y0, rnd, 1)
    moss(cv, x1 - 8, x1, y0, rnd, 1)


def vault():
    rnd = random.Random(86)
    cv = Canvas(W, H)
    bank(cv, rnd)
    portal(cv, rnd)
    slab(cv, rnd)
    threshold(cv, rnd)
    return cv.image(LINE)


def main():
    im = vault()
    im.save(os.path.join(ART, "struct_vault.png"))
    print("struct_vault", im.size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        dad = Image.open(os.path.join(ART, "char_dad.png")).convert("RGBA")
        w, h = im.width + dad.width + 20, max(im.height, dad.height)
        s = Image.new("RGBA", (w, h), (79, 120, 69, 255))
        s.alpha_composite(im, (0, h - im.height))
        s.alpha_composite(dad, (im.width + 10, h - dad.height))
        s.resize((w * 4, h * 4), Image.NEAREST).save(path)


if __name__ == "__main__":
    main()
