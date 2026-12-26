#!/usr/bin/env python3
"""Interior furniture in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

The old RD table, counter and cabinet were drawn at a three-quarter angle (the wrong projection for the
kit) and all five sat off the master palette. These face the camera like the kit buildings, the stalls
and the bench (tools/art/stall.py, props.py): the front looks down the screen and any top is seen from
above. Colours come from artpx/palette.png; light from the top left; a one-pixel dark outline. Sized to
the table-tile groups they fill so they draw at about scale 1 (rpg/worldpx.js furniture loop and PX_DECO).
Deterministic.

    python3 tools/art/furniture.py            # writes artpx/furn_table, furn_counter, furn_cabinet, furn_shelf, furn_plant, deco_rug, deco_bed, deco_wardrobe, deco_banner
    python3 tools/art/furniture.py --sheet S  # also writes a 4x preview sheet to S (next to Dad)

furn_table   = a plank table with a cloth runner (2x2 't' groups: the mill house, the inn, the tanner's).
               Bare on top: scene props (@plate, @bowl, candle_table) go on it.
furn_counter = a panelled counter with a ledger and an inkwell (3x1 groups: the hall desks, the inn bar).
furn_cabinet = a chest of three drawers with a jug on top (one tile against a wall).
furn_shelf   = a bookcase: books, a jar and rolled papers (one tile against a wall).
furn_plant   = a potted fern (PX_DECO plant).
"""
import math, os, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stall import Canvas, WOOD, LINE, LEAF, CREAM, RED   # noqa: E402

IRON = [(39, 20, 14), (59, 52, 47), (96, 90, 82), (140, 132, 120)]
CLAY = [(88, 35, 27), (127, 51, 41), (158, 63, 47), (208, 144, 97)]      # terracotta, dark .. light
BLUE = [(24, 54, 93), (47, 59, 76), (61, 110, 153)]
GREEN = [(31, 62, 52), (55, 85, 54), (79, 120, 69)]
OCHRE = [(106, 54, 24), (183, 102, 14), (239, 169, 36)]
STONE = [(59, 52, 47), (88, 82, 79), (129, 122, 110), (163, 154, 137)]
HERE = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(HERE, "..", "..", "artpx")


def boards_top(cv, x0, y0, x1, y1, step=5):
    """A plank top seen from above: boards running across, lit, with joints and a little grain."""
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            k = (y - y0) % step
            c = WOOD[4] if k < step - 2 else WOOD[3]
            if k == step - 1:
                c = WOOD[2]
            if k == 1 and ((x // 3) * 37 + (y - y0) // step * 101) % 13 == 0:
                c = WOOD[3]                                     # grain streaks along the board
            cv.put(x, y, c)
    if x1 - x0 > 70:                                            # long tops: one board end per row
        for y in range(y0 + 1, y1 - 1, step):
            jx = x0 + 20 + ((y - y0) // step * 29) % max(x1 - x0 - 40, 1)
            cv.put(jx, y, WOOD[2]); cv.put(jx, y + 1, WOOD[2])
    cv.rect(x0, y0, x0, y1, WOOD[4])                            # lit left edge, dark right edge
    cv.rect(x1, y0, x1, y1, WOOD[2])


def leg(cv, x, y0, y1, w=3):
    cv.rect(x, y0, x + w - 1, y1, WOOD[2])
    cv.rect(x, y0, x, y1, WOOD[3])
    cv.rect(x + w - 1, y0, x + w - 1, y1, WOOD[1])


def table():
    W, H = 66, 56
    cv = Canvas(W, H)
    top0, top1 = 0, 33
    # back legs show under the apron, darker and shorter
    for x in (7, W - 10):
        cv.rect(x, top1 + 6, x + 2, H - 5, WOOD[0])
    boards_top(cv, 0, top0, W - 1, top1, step=6)
    # a cloth runner down the middle, seen from above, hanging over the front edge
    rx0, rx1 = W // 2 - 8, W // 2 + 7
    for y in range(top0 + 2, top1 + 1):
        for x in range(rx0, rx1 + 1):
            c = CREAM[1] if x < rx1 - 2 else CREAM[0]
            if (y - top0) % 7 == 3 and rx0 + 2 <= x <= rx1 - 3:
                c = CREAM[2] if x < rx1 - 4 else CREAM[1]      # a woven stripe
            cv.put(x, y, c)
    for x in (rx0 + 1, rx0 + 5, rx1 - 5, rx1 - 1):
        cv.put(x, top0 + 4, RED[1])                             # red border threads
        cv.put(x, top1 - 2, RED[1])
    # apron (front edge of the top)
    cv.rect(0, top1 + 1, W - 1, top1 + 5, WOOD[2])
    cv.rect(0, top1 + 1, W - 1, top1 + 1, WOOD[3])
    cv.rect(0, top1 + 5, W - 1, top1 + 5, WOOD[0])
    for y in range(top1 + 1, top1 + 9):                          # the runner hangs over the edge
        for x in range(rx0, rx1 + 1):
            c = CREAM[1] if x < rx1 - 2 else CREAM[0]
            if y == top1 + 8 and x % 2:
                continue                                        # fringe
            cv.put(x, y, c)
    # front legs and a low stretcher
    for x in (2, W - 6):
        leg(cv, x, top1 + 6, H - 1, 4)
    cv.rect(6, H - 9, W - 7, H - 8, WOOD[1])
    cv.rect(6, H - 9, W - 7, H - 9, WOOD[2])
    return cv.image(LINE)


def panel(cv, x0, y0, x1, y1):
    """A raised panel: lit top and left bevel, dark bottom and right."""
    cv.rect(x0, y0, x1, y1, WOOD[2])
    cv.rect(x0, y0, x1, y0, WOOD[1])
    cv.rect(x0, y0, x0, y1, WOOD[1])
    cv.rect(x0 + 1, y1, x1, y1, WOOD[4])
    cv.rect(x1, y0 + 1, x1, y1, WOOD[3])
    cv.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, WOOD[3])
    cv.rect(x0 + 2, y0 + 2, x1 - 2, y0 + 2, WOOD[4])


def counter():
    W, H = 98, 50
    cv = Canvas(W, H)
    top1 = 15
    boards_top(cv, 0, 0, W - 1, top1, step=5)
    # a ledger lying open, left of centre
    lx0, ly0 = 14, 3
    cv.rect(lx0 - 1, ly0 - 1, lx0 + 24, ly0 + 9, GREEN[0])      # cover
    for x in range(lx0, lx0 + 24):
        for y in range(ly0, ly0 + 9):
            c = CREAM[2] if x < lx0 + 11 else CREAM[1]
            if x in (lx0 + 11, lx0 + 12):
                c = CREAM[0]                                    # the spine fold
            elif y % 2 == 1 and (x - lx0) % 12 not in (0, 1, 10, 11):
                c = IRON[3] if x < lx0 + 11 else STONE[3]       # lines of writing
            cv.put(x, y, c)
    # an inkwell with a quill, right of the ledger
    cv.disc(46, 8, 2.8, [IRON[0], IRON[0], IRON[1], IRON[2]])
    for i in range(7):
        cv.put(47 + i, 7 - i, CREAM[2] if i > 2 else CREAM[1])
        if i > 2:
            cv.put(48 + i, 7 - i, CREAM[1])
    # a stack of papers at the far end
    for k in range(3):
        cv.rect(70 + k, 4 - k, 84 + k, 9 - k, CREAM[1] if k < 2 else CREAM[2])
        cv.rect(70 + k, 9 - k, 84 + k, 9 - k, CREAM[0])
    # front edge and panelled front
    cv.rect(0, top1 + 1, W - 1, top1 + 3, WOOD[3])
    cv.rect(0, top1 + 1, W - 1, top1 + 1, WOOD[4])
    cv.rect(0, top1 + 3, W - 1, top1 + 3, WOOD[1])
    f0 = top1 + 4
    cv.rect(0, f0, W - 1, H - 1, WOOD[2])
    n = 4
    pw = (W - 4 - 3 * (n - 1)) // n
    for i in range(n):
        px = 2 + i * (pw + 3)
        panel(cv, px, f0 + 3, px + pw - 1, H - 6)
    for x in (0, W - 3):                                        # end posts
        cv.rect(x, f0, x + 2, H - 1, WOOD[3] if x == 0 else WOOD[1])
    cv.rect(0, H - 3, W - 1, H - 1, WOOD[1])                    # plinth
    cv.rect(0, H - 3, W - 1, H - 3, WOOD[2])
    return cv.image(LINE)


def cabinet():
    W, H = 32, 40
    cv = Canvas(W, H)
    # a clay jug on top
    for y in range(0, 10):
        half = [2, 1.5, 1.5, 2.5, 3.5, 4, 4.5, 4.5, 4, 3][y]
        for x in range(9, 20):
            d = x - 14
            if abs(d) <= half:
                cv.put(x, y, CLAY[3] if d < -half * 0.3 else CLAY[2] if d < half * 0.5 else CLAY[1])
    cv.rect(13, 0, 15, 0, CLAY[0])
    for y in (3, 4, 5, 6):                                      # handle
        cv.put(19, y, CLAY[1])
    cv.put(20, 4, CLAY[1]); cv.put(20, 5, CLAY[1])
    t0 = 10
    boards_top(cv, 0, t0, W - 1, t0 + 4, step=5)
    cv.rect(0, t0 + 5, W - 1, t0 + 5, WOOD[1])
    b0 = t0 + 6
    cv.rect(1, b0, W - 2, H - 4, WOOD[2])
    cv.rect(1, b0, 1, H - 4, WOOD[3]); cv.rect(W - 2, b0, W - 2, H - 4, WOOD[1])
    dh = (H - 4 - b0 - 1 - 2 * 2) // 3
    for i in range(3):
        y0 = b0 + 1 + i * (dh + 2)
        panel(cv, 3, y0, W - 4, y0 + dh - 1)
        cy = y0 + dh // 2
        cv.rect(W // 2 - 2, cy, W // 2 + 1, cy, IRON[1])        # drawer pull
        cv.put(W // 2 - 2, cy - 1, IRON[2])
    for x in (1, W - 5):                                        # short feet
        cv.rect(x, H - 3, x + 3, H - 1, WOOD[1])
        cv.put(x, H - 3, WOOD[2])
    return cv.image(LINE)


BOOKS = [BLUE, RED, GREEN, OCHRE, [WOOD[0], WOOD[1], WOOD[2]], [CLAY[0], CLAY[1], CLAY[2]]]


def book_row(cv, x0, x1, y_floor, h, seed):
    """Books standing on a shelf at y_floor, with one leaning and gaps for a jar or papers."""
    x, i = x0, seed
    while x <= x1:
        i = (i * 7 + 3) % 31
        w = 2 + i % 3
        bh = h - (i % 4)
        if x + w - 1 > x1:
            break
        col = BOOKS[i % len(BOOKS)]
        for bx in range(x, x + w):
            for by in range(y_floor - bh + 1, y_floor + 1):
                c = col[2] if bx == x else col[1]
                if bx == x + w - 1:
                    c = col[0]
                cv.put(bx, by, c)
        band = y_floor - bh + 2 + (i % 2)
        for bx in range(x, x + w):
            cv.put(bx, band, OCHRE[1] if col is not OCHRE else CREAM[0])  # a gilt band on the spine
        x += w + (1 if i % 5 == 0 else 0)


def shelf():
    W, H = 32, 52
    cv = Canvas(W, H)
    cv.rect(0, 0, W - 1, H - 1, WOOD[2])
    cv.rect(0, 0, W - 1, 2, WOOD[4])                            # top
    cv.rect(0, 3, W - 1, 3, WOOD[1])
    cv.rect(0, 0, 2, H - 1, WOOD[3]); cv.rect(W - 3, 0, W - 1, H - 1, WOOD[1])   # sides
    floors = [15, 27, 39]
    inner0, inner1 = 3, W - 4
    prev = 4
    for f in floors + [H - 4]:
        cv.rect(inner0, prev, inner1, f - 1, WOOD[0])           # the dark back of each bay
        cv.rect(inner0, prev, inner1, prev, (39, 20, 14))
        cv.rect(inner0, f, inner1, f + 1, WOOD[3])              # shelf board
        cv.rect(inner0, f + 1, inner1, f + 1, WOOD[1])
        prev = f + 2
    book_row(cv, inner0 + 1, inner1 - 1, floors[0] - 1, 10, 1)
    book_row(cv, inner0 + 1, inner0 + 14, floors[1] - 1, 9, 4)
    cv.disc(inner1 - 5, floors[1] - 4, 3.2, [BLUE[0], BLUE[0], BLUE[2], (104, 118, 134), (231, 239, 237)])  # a glass jar
    cv.rect(inner1 - 7, floors[1] - 9, inner1 - 3, floors[1] - 8, WOOD[3])                                 # its cork
    for k in range(3):                                          # rolled papers lying down
        y = floors[2] - 2 - k * 3 if k < 2 else floors[2] - 5
        x0 = inner0 + 2 + (k == 2) * 4
        cv.rect(x0, y - 1, x0 + 12, y + 1, CREAM[1])
        cv.rect(x0, y - 1, x0 + 12, y - 1, CREAM[2])
        cv.rect(x0 + 12, y - 1, x0 + 13, y + 1, CREAM[0])
    book_row(cv, inner1 - 10, inner1 - 1, floors[2] - 1, 9, 9)
    book_row(cv, inner0 + 1, inner1 - 1, H - 5, 9, 13)
    cv.rect(0, H - 3, W - 1, H - 1, WOOD[1])                    # plinth
    return cv.image(LINE)


def plant():
    W, H = 30, 36
    cv = Canvas(W, H)
    import math
    # fronds: arcs from the pot's mouth, back ones darker, drawn first
    fronds = [(-2.5, 15, 0), (2.5, 15, 0), (-1.9, 17, 1), (1.9, 17, 1), (-1.2, 18, 2), (1.2, 18, 2), (-0.5, 19, 3), (0.5, 17, 3), (0.0, 20, 3)]
    cx, cy = W / 2 - 0.5, 22
    for a, ln, tone in fronds:
        ang = -math.pi / 2 + a * 0.55
        for s in range(ln):
            t = s / ln
            bend = a * 0.09 * s * t                               # tips droop outward and down
            x = cx + math.cos(ang) * s + bend * 1.2
            y = cy + math.sin(ang) * s + (t ** 2) * abs(a) * 4
            col = LEAF[min(3, tone)] if t < 0.85 else LEAF[max(0, tone - 1)]
            cv.put(round(x), round(y), col)
            if s % 2 == 0 and 0.15 < t < 0.9:                     # leaflets either side
                for side in (-1, 1):
                    lx = x + side * math.cos(ang + math.pi / 2) * 2
                    ly = y + side * math.sin(ang + math.pi / 2) * 2 + 0.5
                    cv.put(round(lx), round(ly), LEAF[max(0, tone - (side > 0))])
    # the pot: a rim, then a tapered body lit on the left
    cv.rect(7, 22, W - 8, 24, CLAY[2])
    cv.rect(7, 22, W - 8, 22, CLAY[3])
    cv.rect(7, 24, W - 8, 24, CLAY[0])
    for y in range(25, H):
        t = (y - 25) / (H - 26)
        x0, x1 = round(8 + t * 2), round(W - 9 - t * 2)
        for x in range(x0, x1 + 1):
            u = (x - x0) / max(x1 - x0, 1)
            cv.put(x, y, CLAY[3] if u < 0.22 else CLAY[2] if u < 0.68 else CLAY[1])
    cv.rect(9, H - 1, W - 10, H - 1, CLAY[0])
    return cv.image(LINE)


def rug():
    """A braided rag rug lying on the floor (PX_DECO rug, flat): concentric oval bands seen from above,
    a twisted braid round the edge and a small diamond-weave centre. Replaces the off-palette RD rug."""
    W, H = 82, 56
    cv = Canvas(W, H)
    cx, cy = (W - 1) / 2, (H - 1) / 2
    rx, ry = W / 2 - 0.5, H / 2 - 0.5
    # bands from the edge inward: (outer radius fraction, tones dark/mid/light)
    bands = [(1.00, None), (0.86, RED), (0.74, CREAM), (0.66, RED), (0.56, BLUE), (0.47, RED),
             (0.39, OCHRE), (0.31, RED), (0.22, None)]
    for y in range(H):
        for x in range(W):
            dx, dy = (x - cx) / rx, (y - cy) / ry
            d = (dx * dx + dy * dy) ** 0.5
            if d > 1.0:
                continue
            ang = math.atan2(dy * ry, dx * rx)
            sp = ang * 30                                       # arc position in about pixels
            rp = d * ry                                         # radius in about pixels (short axis)
            if d > 0.86:                                        # the braid: slanted strands, cream and red
                t = (sp + rp * 1.6) % 6
                strand = CREAM if (sp - rp * 1.6) % 12 < 6 else RED
                c = strand[2] if t < 2.2 else strand[1] if t < 4.5 else strand[0]
            elif d <= 0.22:                                     # centre: a diamond weave
                k = (abs(x - round(cx)) + abs(y - round(cy))) % 4
                c = (OCHRE[1], RED[2], CREAM[1], RED[1])[k]
            else:
                tones = next(b[1] for i, b in enumerate(bands[1:-1], 1) if d > bands[i + 1][0])
                lit = -(dx + dy * 0.8)                          # lit top left, shaded bottom right
                c = tones[2] if lit > 0.45 else tones[0] if lit < -0.6 else tones[1]
                coil = int(rp / 2)                              # coils 2 px wide; stitches step along each
                if (int(sp / 3) + coil) % 2 == 0 and c is tones[1]:
                    c = tones[2] if coil % 2 else tones[0]
            cv.put(x, y, c)
    return cv.image(LINE)


def bed():
    """A wooden bed seen from above (PX_DECO bed): headboard against the wall at the top, the mattress running
    down the screen with a pillow and a patchwork quilt, a low footboard at the bottom. The old RD bed was
    drawn at an angle (the wrong projection for the kit)."""
    W, H = 34, 54
    cv = Canvas(W, H)
    # headboard: posts with round caps and a panel between them, standing up from the wall
    cv.rect(0, 2, W - 1, 11, WOOD[2])
    cv.rect(0, 2, W - 1, 2, WOOD[4])
    for px in (0, W - 4):
        cv.rect(px, 0, px + 3, 13, WOOD[3])
        cv.rect(px, 0, px, 13, WOOD[4]); cv.rect(px + 3, 0, px + 3, 13, WOOD[1])
        cv.rect(px + 1, 0, px + 2, 0, WOOD[4])
    panel(cv, 5, 4, W - 6, 10)
    # frame sides seen from above, mattress between
    m0, m1 = 12, H - 8
    cv.rect(0, m0, 1, m1 + 2, WOOD[3]); cv.rect(W - 2, m0, W - 1, m1 + 2, WOOD[1])
    cv.rect(2, m0, W - 3, m1, CREAM[1])
    cv.rect(2, m0, 2, m1, CREAM[2])
    # pillow
    cv.rect(5, m0 + 1, W - 6, m0 + 7, CREAM[2])
    cv.rect(5, m0 + 7, W - 6, m0 + 7, CREAM[0])
    cv.rect(W - 6, m0 + 1, W - 6, m0 + 7, CREAM[0])
    cv.rect(9, m0 + 4, W - 10, m0 + 4, CREAM[1])                # its dent
    # quilt: folded back edge, then patchwork squares, lit left
    q0 = m0 + 10
    cv.rect(2, q0, W - 3, q0 + 2, CREAM[2])
    cv.rect(2, q0 + 2, W - 3, q0 + 2, CREAM[0])
    patches = [RED, BLUE, OCHRE, GREEN, [CREAM[0], CREAM[1], CREAM[2]]]
    sz = 6
    for y in range(q0 + 3, m1 + 1):
        for x in range(2, W - 2):
            i = ((x - 2) // sz) + ((y - q0 - 3) // sz) * 2
            col = patches[(i * 3 + (y - q0 - 3) // sz) % len(patches)]
            c = col[1]
            if (x - 2) % sz == 0 or (y - q0 - 3) % sz == 0:
                c = col[0]                                      # the seams
            elif x < 6:
                c = col[2] if len(col) > 2 else col[1]
            cv.put(x, y, c)
    cv.rect(W - 3, q0 + 3, W - 3, m1, (39, 20, 14))             # quilt hangs over the right edge: shade
    # footboard: a low rail across the bottom with two short posts
    f0 = m1 + 1
    cv.rect(0, f0, W - 1, H - 3, WOOD[2])
    cv.rect(0, f0, W - 1, f0, WOOD[4])
    cv.rect(0, f0 + 1, W - 1, f0 + 1, WOOD[3])
    for px in (0, W - 4):
        cv.rect(px, f0 - 1, px + 3, H - 1, WOOD[3])
        cv.rect(px, f0 - 1, px, H - 1, WOOD[4]); cv.rect(px + 3, f0 - 1, px + 3, H - 1, WOOD[1])
    cv.rect(4, H - 3, W - 5, H - 3, WOOD[1])
    return cv.image(LINE)


def wardrobe():
    """A tall two-door wardrobe against the wall (PX_DECO wardrobe), front-facing like the cabinet."""
    W, H = 36, 58
    cv = Canvas(W, H)
    cv.rect(0, 0, W - 1, 5, WOOD[3])                            # cornice, top seen from above
    cv.rect(0, 0, W - 1, 1, WOOD[4])
    cv.rect(0, 5, W - 1, 5, WOOD[1])
    b0, b1 = 6, H - 5
    cv.rect(1, b0, W - 2, b1, WOOD[2])
    cv.rect(1, b0, 2, b1, WOOD[3]); cv.rect(W - 3, b0, W - 2, b1, WOOD[1])
    mid = W // 2
    for x0, x1 in ((4, mid - 1), (mid + 1, W - 5)):             # two doors, each with two panels
        panel(cv, x0, b0 + 3, x1, b0 + 20)
        panel(cv, x0, b0 + 24, x1, b1 - 3)
    cv.rect(mid, b0 + 1, mid, b1 - 1, WOOD[0])                  # the gap between the doors
    for x in (mid - 3, mid + 2):                                # iron pulls
        cv.rect(x, b0 + 20, x + 1, b0 + 25, IRON[1])
        cv.put(x, b0 + 20, IRON[3])
    cv.rect(0, b1 + 1, W - 1, b1 + 2, WOOD[3])                  # plinth
    cv.rect(0, b1 + 1, W - 1, b1 + 1, WOOD[4])
    for x in (1, W - 6):                                        # bun feet
        cv.rect(x, b1 + 3, x + 4, H - 1, WOOD[1])
        cv.put(x + 1, b1 + 3, WOOD[2])
    return cv.image(LINE)


def banner():
    """A hunters' hall banner hanging on the wall (PX_DECO banner, hang): a pole with knobs, a green cloth
    with an ochre border cut to a point, and a gold leaf-and-card mark (no lettering)."""
    W, H = 26, 46
    cv = Canvas(W, H)
    cv.rect(0, 1, W - 1, 2, WOOD[3])                            # pole
    cv.rect(0, 1, W - 1, 1, WOOD[4])
    for x in (0, W - 2):
        cv.rect(x, 0, x + 1, 3, OCHRE[1]); cv.put(x, 0, OCHRE[2])
    x0, x1, top, sq = 2, W - 3, 3, H - 10
    cx = (x0 + x1) / 2
    for y in range(top, H):
        half = (x1 - x0) / 2 if y < sq else (x1 - x0) / 2 * (H - 1 - y) / (H - 1 - sq)
        for x in range(x0, x1 + 1):
            d = abs(x - cx)
            if d > half + 0.3:
                continue
            edge = d > half - 2.2 or y < top + 2
            if edge:
                c = OCHRE[2] if x < cx else OCHRE[1]
            else:
                fold = (x - x0) % 7                             # soft vertical folds
                c = GREEN[2] if fold < 2 else GREEN[0] if fold == 6 else GREEN[1]
            cv.put(x, y, c)
    # the mark: a card with a leaf on it
    mx, my = int(cx) - 5, 13
    cv.rect(mx, my, mx + 8, my + 12, OCHRE[1])
    cv.rect(mx, my, mx + 8, my, OCHRE[2]); cv.rect(mx, my, mx, my + 12, OCHRE[2])
    cv.rect(mx + 8, my, mx + 8, my + 12, OCHRE[0]); cv.rect(mx, my + 12, mx + 8, my + 12, OCHRE[0])
    for k in range(7):                                          # the leaf: a slanted oval with a vein
        lx, ly = mx + 2 + k * 0.7, my + 9 - k
        for dx in (-1, 0, 1):
            cv.put(int(lx + dx + 1), int(ly), GREEN[2] if dx < 0 else GREEN[1])
        cv.put(int(lx + 1), int(ly), CREAM[1] if k % 2 else GREEN[0])
    return cv.image(LINE)


def main():
    out = {"furn_table": table(), "furn_counter": counter(), "furn_cabinet": cabinet(),
           "furn_shelf": shelf(), "furn_plant": plant(), "deco_rug": rug(),
           "deco_bed": bed(), "deco_wardrobe": wardrobe(), "deco_banner": banner()}
    for n, im in out.items():
        im.save(os.path.join(ART, n + ".png"))
        print(n, im.size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        dad = Image.open(os.path.join(ART, "char_dad.png")).convert("RGBA")
        ims = list(out.values()) + [dad]
        w = sum(i.width for i in ims) + 10 * len(ims)
        h = max(i.height for i in ims)
        s = Image.new("RGBA", (w, h), (129, 81, 57, 255))
        x = 0
        for i in ims:
            s.alpha_composite(i, (x, h - i.height))
            x += i.width + 10
        s.resize((w * 4, h * 4), Image.NEAREST).save(path)


if __name__ == "__main__":
    main()
