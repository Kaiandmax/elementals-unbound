#!/usr/bin/env python3
"""Crates and the hay cart in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

The old RD pieces were drawn at a three-quarter angle (the wrong projection for the kit). These face
the camera like the kit buildings and the market stalls (tools/art/stall.py): the front face looks
down the screen and any top is seen from above. Colours come from artpx/palette.png (the stall's
wood, cloth and straw tones); light from the top left; a one-pixel dark outline. Native size
(drawn at scale 1: PX_DECO w = width / 32). Deterministic.

    python3 tools/art/props.py            # writes artpx/furn_crates, deco_cart, deco_bench, deco_sacks, deco_barge
    python3 tools/art/props.py --sheet S  # also writes a 4x preview sheet to S (next to Dad)

furn_crates = two stacked crates and a grain sack (houses, the hall, the stones binder, and a random
              pick for one-tile indoor furniture).
deco_cart   = a two-wheeled hay cart seen from the side (the mill yard).
deco_bench  = a plank bench with a backrest, facing the camera (the hall, Chapter 7's square).
deco_barge  = the river barge (Chapter 4's arrival and the landing), seen from the side.
deco_sacks  = a pile of three grain sacks (the mill); its top 22 rows are the sack Wren carries
              (rpgPxCarried in rpg/worldpx.js crops them), so the top sack must stay there.
"""
import os, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stall import Canvas, WOOD, LINE   # noqa: E402

SACK = [(106, 70, 47), (166, 122, 66), (193, 145, 74), (212, 165, 84)]   # dark .. light hessian
STRAW = [(140, 97, 54), (183, 102, 14), (193, 145, 74), (212, 165, 84), (239, 169, 36)]
IRON = [(39, 20, 14), (59, 52, 47), (96, 90, 82), (140, 132, 120)]
HERE = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(HERE, "..", "..", "artpx")


def crate(cv, x0, y0, w, fh, th):
    """A crate: the lid seen from above (th rows), then the plank front (fh rows) with a frame and a brace."""
    for y in range(y0, y0 + th):                       # lid boards run across, lit
        for x in range(x0, x0 + w):
            c = WOOD[4] if (y - y0) % 3 != 2 else WOOD[3]
            if x == x0 or x == x0 + w - 1:
                c = WOOD[3]
            cv.put(x, y, c)
    f0 = y0 + th
    cv.rect(x0, f0, x0 + w - 1, f0, WOOD[1])           # lid edge shadow
    for y in range(f0 + 1, f0 + fh):
        for x in range(x0, x0 + w):
            c = WOOD[3] if ((y - f0 - 1) // 4) % 2 == 0 else WOOD[2]
            if (y - f0 - 1) % 4 == 3:
                c = WOOD[1]
            cv.put(x, y, c)
    # frame: lit left post and top rail, dark right post and bottom rail
    cv.rect(x0, f0 + 1, x0 + 1, f0 + fh - 1, WOOD[4])
    cv.rect(x0 + w - 2, f0 + 1, x0 + w - 1, f0 + fh - 1, WOOD[1])
    cv.rect(x0, f0 + 1, x0 + w - 1, f0 + 2, WOOD[4])
    cv.rect(x0, f0 + fh - 2, x0 + w - 1, f0 + fh - 1, WOOD[1])
    # diagonal brace from bottom left to top right
    ix0, ix1, iy0, iy1 = x0 + 2, x0 + w - 3, f0 + 3, f0 + fh - 3
    n = ix1 - ix0
    for i in range(n + 1):
        x = ix0 + i
        y = round(iy1 - (iy1 - iy0) * i / max(n, 1))
        cv.put(x, y, WOOD[4]); cv.put(x, y + 1, WOOD[1])
    for x, y in ((x0, f0 + 1), (x0 + w - 2, f0 + 1), (x0, f0 + fh - 2), (x0 + w - 2, f0 + fh - 2)):
        cv.put(x + 1 if x == x0 else x, y, IRON[3])     # nail heads at the corners


def sack(cv, x0, y0, w, h):
    """A tied grain sack: a rounded body lit on the left, a gathered neck and a cord."""
    cx = x0 + w / 2 - 0.5
    neck = y0 + 4
    for y in range(neck, y0 + h):
        t = (y - neck) / max(h - (neck - y0) - 1, 1)
        half = (w / 2 - 0.5) * (0.62 + 0.38 * min(1, t * 2.2)) - (1.2 if t > 0.92 else 0)
        for x in range(x0, x0 + w):
            d = (x - cx) / max(half, 1)
            if abs(d) <= 1:
                c = SACK[3] if d < -0.45 and t < 0.8 else SACK[2] if d < 0.3 else SACK[1]
                if t > 0.85 and d > -0.2:
                    c = SACK[1]
                cv.put(x, y, c)
    for y in range(y0, neck):                           # the gathered neck and its ear
        for x in range(int(cx) - 1, int(cx) + 2):
            cv.put(x, y, SACK[2] if x < cx else SACK[1])
    cv.put(int(cx) - 2, y0, SACK[3]); cv.put(int(cx) + 2, y0 + 1, SACK[2])
    for x in range(int(cx) - 2, int(cx) + 3):          # cord
        cv.put(x, neck, WOOD[1])
    for y in range(neck + 4, y0 + h - 3, 3):            # a few hessian creases
        cv.put(int(cx) + 1 + (y % 2), y, SACK[1])


def crates():
    cv = Canvas(41, 40)
    crate(cv, 0, 17, 24, 17, 6)        # the big crate on the floor
    crate(cv, 3, 3, 18, 10, 4)         # a smaller one on top
    sack(cv, 25, 17, 15, 23)
    return cv.image(LINE)


def wheel(cv, cx, cy, r):
    """A spoked wheel seen side on: iron tyre, wooden felloe, six spokes, a hub."""
    for y in range(int(cy - r) - 1, int(cy + r) + 2):
        for x in range(int(cx - r) - 1, int(cx + r) + 2):
            d = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
            if d <= r + 0.5:
                if d > r - 1.2:
                    c = IRON[2] if (x - cx) + (y - cy) < -r * 0.5 else IRON[1]
                elif d > r - 3.2:
                    c = WOOD[3] if (x - cx) + (y - cy) < 0 else WOOD[2]
                else:
                    continue
                cv.put(x, y, c)
    import math
    for k in range(6):
        a = k * math.pi / 3 + 0.3
        for s in range(2, int(r - 2.5)):
            x, y = round(cx + math.cos(a) * s), round(cy + math.sin(a) * s)
            cv.put(x, y, WOOD[3] if math.cos(a) + math.sin(a) < 0 else WOOD[2])
    cv.disc(cx, cy, 2.2, [WOOD[0], WOOD[1], WOOD[2], WOOD[4]])
    cv.put(round(cx), round(cy), IRON[3])


def cart():
    W, H = 58, 44
    cv = Canvas(W, H)
    bx0, bx1, by0, by1 = 12, W - 3, 18, 31            # the cart bed's side boards
    # hay heaped above the bed: a mound, lit on top, with stray stalks
    for x in range(bx0 + 1, bx1):
        t = (x - bx0) / (bx1 - bx0)
        top = by0 - round(10 * (1 - (2 * t - 1) ** 2) ** 0.7) - (1 if x % 5 == 0 else 0)
        for y in range(top, by0 + 1):
            k = y - top
            c = STRAW[3] if k < 3 else STRAW[2] if k < 7 else STRAW[1]
            if (x * 7 + y * 3) % 11 == 0:
                c = STRAW[2] if k < 3 else STRAW[0]
            cv.put(x, y, c)
    for x, y in ((bx0 + 6, by0 - 6), (bx0 + 14, by0 - 10), (bx0 + 25, by0 - 9), (bx1 - 8, by0 - 5)):
        cv.put(x, y, STRAW[3]); cv.put(x + 1, y - 1, STRAW[2])
    # side boards with a top rail, uprights and a dark bottom rail
    for y in range(by0, by1 + 1):
        for x in range(bx0, bx1 + 1):
            c = WOOD[3] if ((y - by0) // 4) % 2 == 0 else WOOD[2]
            if (y - by0) % 4 == 3:
                c = WOOD[1]
            cv.put(x, y, c)
    cv.rect(bx0, by0, bx1, by0 + 1, WOOD[4])
    cv.rect(bx0, by1, bx1, by1, WOOD[0])
    for x in (bx0, bx0 + 15, bx1 - 15, bx1 - 1):
        cv.rect(x, by0, x + 1, by1, WOOD[1] if x > bx0 else WOOD[4])
        cv.put(x, by0 + 2, IRON[3])
    # shafts out to the left, resting on the ground, and a prop stick
    for i in range(0, bx0 + 2):
        y = round(by1 - 3 + (bx0 - i) * 0.55)
        cv.put(i, y, WOOD[3]); cv.put(i, y + 1, WOOD[1])
    cv.rect(0, round(by1 - 3 + bx0 * 0.55) - 1, 1, round(by1 - 3 + bx0 * 0.55) + 1, WOOD[2])
    cv.rect(5, by1 + 1, 6, H - 2, WOOD[2])
    # axle beam under the bed and the wheel in front of it
    cv.rect(bx0 + 4, by1 + 1, bx1 - 4, by1 + 2, WOOD[1])
    wheel(cv, (bx0 + bx1) / 2 + 2, H - 12, 10.5)
    return cv.image(LINE)


def bench():
    """A bench seen from the front: a backrest of two rails on posts, the seat's top lit from above,
    its front edge, two front legs and the two back legs showing between them."""
    W, H = 48, 30
    cv = Canvas(W, H)
    # back legs (behind, shorter, darker), drawn first
    for x in (6, W - 9):
        cv.rect(x, 17, x + 2, H - 4, WOOD[0])
    # backrest posts and two rails
    for x in (3, W - 6):
        cv.rect(x, 0, x + 2, 13, WOOD[2])
        cv.put(x, 0, WOOD[4]); cv.put(x + 1, 0, WOOD[3])
    for y0 in (2, 8):
        cv.rect(1, y0, W - 2, y0 + 3, WOOD[3])
        cv.rect(1, y0, W - 2, y0, WOOD[4])
        cv.rect(1, y0 + 3, W - 2, y0 + 3, WOOD[1])
        for x in range(4, W - 4, 11):                   # board joints and grain
            cv.put(x + (y0 % 3), y0 + 2, WOOD[2])
    for x in (3, W - 6):                                # posts over the rails' ends: nails
        cv.put(x + 1, 3, IRON[3]); cv.put(x + 1, 9, IRON[3])
    # gap under the backrest shows the back legs; the seat top (two boards seen from above)
    for y in range(14, 19):
        for x in range(0, W):
            c = WOOD[4] if y < 16 else WOOD[3]
            if y == 16:
                c = WOOD[2]                             # the join between the two seat boards
            if x in (0, W - 1):
                c = WOOD[3]
            cv.put(x, y, c)
    for x in range(5, W - 5, 13):
        cv.put(x, 15, WOOD[3]); cv.put(x + 6, 17, WOOD[2])
    # seat front edge
    cv.rect(0, 19, W - 1, 21, WOOD[2])
    cv.rect(0, 21, W - 1, 21, WOOD[0])
    # front legs, lit on the left, with a stretcher between them
    for x in (2, W - 6):
        cv.rect(x, 22, x + 3, H - 1, WOOD[2])
        cv.rect(x, 22, x, H - 1, WOOD[4])
        cv.rect(x + 3, 22, x + 3, H - 1, WOOD[1])
    cv.rect(6, H - 6, W - 7, H - 5, WOOD[1])
    cv.rect(6, H - 6, W - 7, H - 6, WOOD[2])
    return cv.image(LINE)


def pillow(cv, x0, y0, w, h, ears=True):
    """A grain sack lying on its side: a soft rounded block lit from the top left, a seam along the
    bottom, tied ears at both ends and a crease or two."""
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            # rounded corners: radius 4 at the top, 3 at the bottom
            r = 6 if y < y0 + h / 2 else 4
            dx = max(x0 + r - x, x - (x0 + w - 1 - r), 0)
            dy = max(y0 + r - y, y - (y0 + h - 1 - r), 0)
            if dx * dx + dy * dy > r * r + 1:
                continue
            u, v = (x - x0) / w, (y - y0) / h
            c = SACK[3] if v < 0.3 and u < 0.75 else SACK[2] if v < 0.72 else SACK[1]
            if u > 0.88 and v > 0.25:
                c = SACK[1]
            cv.put(x, y, c)
    cv.rect(x0 + 3, y0 + h - 3, x0 + w - 4, y0 + h - 3, SACK[0])       # bottom seam
    for x in range(x0 + 5, x0 + w - 5, 2):
        cv.put(x, y0 + h - 3, SACK[1])
    for k in range(3):                                                   # creases
        cx = x0 + 7 + k * (w - 14) // 2
        cv.put(cx, y0 + 4, SACK[2]); cv.put(cx + 1, y0 + 5, SACK[1]); cv.put(cx + 1, y0 + 6, SACK[1])
    if ears:
        for ex, d in ((x0 - 1, -1), (x0 + w, 1)):
            cv.put(ex, y0 + 2, SACK[2]); cv.put(ex + d, y0 + 1, SACK[3] if d < 0 else SACK[1])
            cv.put(ex, y0 + 3, WOOD[1])                                  # cord at the ear


def sacks():
    W, H = 52, 36
    cv = Canvas(W, H)
    pillow(cv, 1, 17, 24, 19)                 # bottom row: two sacks side by side
    pillow(cv, 26, 18, 25, 18)
    for x in range(10, 42):                   # shadow the top sack casts on the two below
        for y in (17, 18):
            if (x, y) in cv.px:
                cv.put(x, y, SACK[0] if y == 17 else SACK[1])
    pillow(cv, 10, 1, 32, 17)                 # the top sack (rows 0-21: the carried one)
    # its gathered neck and knot
    cv.rect(24, 0, 27, 2, SACK[2]); cv.rect(26, 0, 27, 2, SACK[1])
    cv.rect(23, 2, 28, 2, WOOD[1]); cv.put(24, 0, SACK[3])
    return cv.image(LINE)


def barrel_side(cv, cx, y0, w, h):
    """A small upright barrel for the barge's cargo: staves, two hoops, a lid ellipse from above."""
    half0 = w / 2 - 0.5
    for y in range(y0 + 2, y0 + h):
        t = (y - y0 - 2) / max(h - 3, 1)
        half = half0 - 1 + 1.2 * (1 - (2 * t - 1) ** 2)
        for x in range(int(cx - half - 1), int(cx + half + 2)):
            d = x - cx
            if abs(d) > half:
                continue
            u = (d + half) / (2 * half)
            c = WOOD[4] if u < 0.3 else WOOD[3] if u < 0.65 else WOOD[2] if u < 0.88 else WOOD[1]
            cv.put(x, y, c)
    for y in range(y0, y0 + 4):
        for x in range(int(cx - half0), int(cx + half0) + 1):
            if ((x - cx) / half0) ** 2 + ((y - y0 - 1.5) / 2) ** 2 <= 1:
                cv.put(x, y, WOOD[3] if y < y0 + 2 else WOOD[2])
    for hy in (y0 + 5, y0 + h - 4):
        for x in range(int(cx - half0), int(cx + half0) + 1):
            cv.put(x, hy, IRON[3] if x < cx - 1 else IRON[2] if x < cx + 2 else IRON[1])


def bale(cv, x0, y0, w, h):
    """A load under a tied canvas tarp: a rounded block lit on top, ropes round it."""
    CL = [(129, 122, 110), (163, 154, 137), (218, 209, 183), (231, 239, 237)]
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            # round the top corners
            if y - y0 < 3 and (min(x - x0, x0 + w - 1 - x) < 3 - (y - y0)):
                continue
            k = y - y0
            c = CL[3] if k < 2 else CL[2] if k < h * 0.45 else CL[1]
            if x - x0 < 2 and k >= 2:
                c = CL[2]
            if x0 + w - 1 - x < 3:
                c = CL[0] if k >= 2 else CL[1]
            if (x + 2 * y) % 13 == 0 and 2 < k < h - 2:
                c = CL[1]                                   # canvas folds
            cv.put(x, y, c)
    for rx in (x0 + w // 4, x0 + w * 3 // 4):               # ropes over it
        for y in range(y0 + 1, y0 + h):
            cv.put(rx, y, WOOD[2]); cv.put(rx + 1, y, WOOD[1])
    for x in range(x0 + 1, x0 + w - 1):
        cv.put(x, y0 + h // 2, WOOD[2] if (x // 2) % 2 else WOOD[1])


def barge():
    """The river barge (rpg/book1.js 'barge_arrive' and 'barge', Chapter 4-5): a flat-bottomed boat seen
    from the side like the cart, its far gunwale and floor seen from above, loaded with a tarp bale,
    crates, sacks and a barrel; a rope coil at the bow (right). Native size: drawn at scale 1 (size:1)."""
    W, H = 112, 46
    cv = Canvas(W, H)
    def gun(x):                     # near gunwale top: low amidships, rising to bow (right) and stern
        t = x / (W - 1)
        return round(27 - 8 * max(0, (t - 0.8) / 0.2) ** 1.6 - 3 * max(0, (0.12 - t) / 0.12) ** 1.4)
    def keel(x):                    # hull bottom, swept up at the bow
        t = x / (W - 1)
        return round(41 - 12 * max(0, (t - 0.82) / 0.18) ** 1.5 - 2 * max(0, (0.05 - t) / 0.05))
    def bowcut(x):                  # the bow's stem: right end of each row
        return x <= W - 1
    # the far gunwale and the floor between the gunwales, seen from above
    for x in range(2, W - 3):
        far = gun(x) - 7
        for y in range(far, gun(x)):
            if y - far < 2:
                c = WOOD[4] if y == far else WOOD[3]            # far rail, lit on top
            elif y - far == 2:
                c = WOOD[0]                                     # its shadow on the floor
            else:
                c = WOOD[2] if (y - far) % 3 else WOOD[1]       # floor boards
            cv.put(x, y, c)
    # cargo, standing on the floor (bottoms hidden by the near side drawn after)
    bale(cv, 30, 5, 30, 22)
    crate(cv, 62, 11, 17, 12, 4)
    crate(cv, 64, 3, 13, 8, 3)
    sack(cv, 80, 12, 12, 15)
    sack(cv, 18, 13, 12, 14)
    barrel_side(cv, 10.5, 12, 10, 15)
    # the near side: tarred strakes lit on their top edge, a light rail on top
    for x in range(0, W):
        g, k = gun(x), keel(x)
        if x >= W - 3 and k - g < 2:
            continue
        for y in range(g, k + 1):
            r = (y - g)
            if r < 2:
                c = WOOD[4] if r == 0 else WOOD[3]              # the rail
            elif y >= k - 1:
                c = WOOD[0]                                     # wet bottom
            else:
                s = (r - 2) % 4
                c = WOOD[2] if s == 0 else WOOD[0] if s == 3 else WOOD[1]
            cv.put(x, y, c)
    # ribs' nail lines, the stem post at the bow, the transom at the stern
    for nx in range(10, W - 16, 12):
        for y in range(gun(nx) + 3, keel(nx) - 1, 4):
            cv.put(nx, y, IRON[3])
    for y in range(gun(W - 3) - 2, keel(W - 3) + 1):
        cv.put(W - 3, y, WOOD[3]); cv.put(W - 2, y, WOOD[2])
    for y in range(gun(0), keel(0) + 1):
        cv.put(0, y, WOOD[2]); cv.put(1, y, WOOD[1])
    # a rope coil by the bow and a pole lying along the rail
    cv.disc(99, gun(99) - 3, 3, [WOOD[1], SACK[1], SACK[2], SACK[3]])
    cv.put(99, gun(99) - 3, WOOD[1])
    for x in range(22, 96):
        cv.put(x, gun(x) - 1, WOOD[3] if x % 9 else WOOD[2])
    return cv.image(LINE)


def main():
    out = {"furn_crates": crates(), "deco_cart": cart(), "deco_bench": bench(), "deco_sacks": sacks(), "deco_barge": barge()}
    for n, im in out.items():
        im.save(os.path.join(ART, n + ".png"))
        print(n, im.size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        dad = Image.open(os.path.join(ART, "char_dad.png")).convert("RGBA")
        ims = list(out.values()) + [dad]
        w = sum(i.width for i in ims) + 10 * len(ims)
        h = max(i.height for i in ims)
        s = Image.new("RGBA", (w, h), (104, 153, 77, 255))
        x = 0
        for i in ims:
            s.alpha_composite(i, (x, h - i.height))
            x += i.width + 10
        s.resize((w * 4, h * 4), Image.NEAREST).save(path)


if __name__ == "__main__":
    main()
