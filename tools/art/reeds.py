#!/usr/bin/env python3
"""Reeds and bulrushes in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

Writes artpx/deco_reeds.png and deco_reeds2.png at native size (one art pixel = one screen pixel;
rpg/worldpx.js sizes PX_DECO reeds as im.width / 32 tiles, so they draw at scale 1). Each clump is a
fan of tapering blades rooted in a tight base, in the kit bush greens with a few dry straw blades,
lit from the top left (left edge of a blade a tone lighter), a couple of brown bulrush heads on
thin stems, and the kit's one-pixel near-black green outline. Deterministic.

    python3 tools/art/reeds.py            # writes the two PNGs
    python3 tools/art/reeds.py --sheet S  # also writes a 4x preview sheet to S
"""
import math, random, sys
from PIL import Image

GREEN = [(27, 84, 52), (46, 109, 67), (88, 149, 78), (132, 199, 88)]   # artpx/bush.png, dark .. light
STRAW = [(110, 83, 63), (170, 140, 92), (206, 182, 120)]                # dry blades
HEAD = [(77, 58, 43), (110, 83, 63), (146, 112, 80)]                    # bulrush heads
LINE = (4, 37, 12)                                                      # bush outline

# name: (width, height, seed, blades, bulrushes)
REEDS = {
    "deco_reeds": (44, 46, 5, 13, 3),
    "deco_reeds2": (38, 42, 17, 10, 2),
}


def blade(px, rnd, w, h, base_x, tone):
    """One blade: a curve from the base up, leaning out, two px wide at the foot, one at the tip."""
    lean = rnd.uniform(-1, 1)
    tall = (0.82 - 0.32 * abs(lean) + rnd.uniform(-0.08, 0.08)) * (h - 3)   # centre blades tallest
    bend = lean * rnd.uniform(9, 16)
    droop = abs(lean) > 0.7 and rnd.random() < 0.5            # the outer ones may flop over at the tip
    n = int(tall)
    pts = []
    for i in range(n + 1):
        t = i / max(1, n)
        x = base_x + lean * 2 * t + bend * t * t
        y = h - 2 - tall * t
        if droop and t > 0.75:
            y += (t - 0.75) * tall * 0.9
            x += lean * (t - 0.75) * 10
        pts.append((x, y, t))
    for x, y, t in pts:
        wid = 2 if t < 0.35 else 1
        for k in range(wid):
            xi, yi = int(round(x)) + k, int(round(y))
            if 1 <= xi < w - 1 and 1 <= yi < h - 1:
                # left edge catches the light; the foot sits in shade
                lit = tone + (1 if k == 0 and wid == 2 else 0) - (1 if t < 0.18 else 0)
                px[(xi, yi)] = lit


def clump(w, h, seed, nblades, nheads):
    rnd = random.Random(seed)
    px = {}       # (x, y) -> colour
    tones = {}
    # back blades first (darker), front blades last (lighter): later writes win
    order = sorted(range(nblades), key=lambda i: rnd.random())
    for j, i in enumerate(order):
        front = j / max(1, nblades - 1)
        straw = rnd.random() < 0.18
        base = w / 2 + rnd.uniform(-w * 0.09, w * 0.09)
        sub = {}
        blade(sub, rnd, w, h, base, 0 if front < 0.35 else 1 if front < 0.75 else 2)
        for p, t in sub.items():
            t = max(0, min(t, 3 if not straw else 2))
            px[p] = (STRAW[min(t, 2)] if straw else GREEN[t])
    # bulrushes: a thin stem and a fat brown head, above the leaves
    for _ in range(nheads):
        x = int(w / 2 + rnd.uniform(-w * 0.14, w * 0.14))
        top = rnd.randint(1, 4)
        for y in range(top, h - 3):
            if (x, y) not in px or y < h * 0.45:
                px[(x, y)] = STRAW[0] if y < top + 9 else GREEN[1]
        hl = rnd.randint(6, 8)
        for y in range(top + 2, top + 2 + hl):
            for k in (0, 1):
                t = 2 if (k == 0 and y < top + 2 + hl - 2) else 1 if k == 0 else 0
                px[(x + k - (1 if k else 0) * 0, y)] = HEAD[t]
            px[(x + 1, y)] = HEAD[0]
        px[(x, top + 1)] = STRAW[0]
        px[(x, top)] = STRAW[0]
    # a little mud and dark water-line at the foot
    for x in range(int(w * 0.3), int(w * 0.7)):
        if rnd.random() < 0.8:
            px[(x, h - 2)] = GREEN[0]
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    for (x, y), c in px.items():
        im.putpixel((x, y), c + (255,))
    a = im.copy()
    for y in range(h):
        for x in range(w):
            if a.getpixel((x, y))[3]:
                continue
            if any(0 <= x + dx < w and 0 <= y + dy < h and a.getpixel((x + dx, y + dy))[3]
                   for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                im.putpixel((x, y), LINE + (255,))
    return im.crop(im.getbbox())


def main():
    out = {}
    for name, (w, h, seed, nb, nh) in REEDS.items():
        out[name] = clump(w, h, seed, nb, nh)
        out[name].save(f"artpx/{name}.png")
        print(name, out[name].size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        extra = [Image.open(f"artpx/{f}.png").convert("RGBA") for f in ("bush", "rock1", "char_dad")]
        ims = list(out.values()) + extra
        W = sum(i.width for i in ims) + 12 * len(ims)
        Hh = max(i.height for i in ims) + 8
        c = Image.new("RGBA", (W, Hh), (120, 150, 90, 255))
        x = 6
        for i in ims:
            c.alpha_composite(i, (x, Hh - 4 - i.height))
            x += i.width + 12
        c.resize((W * 4, Hh * 4), Image.NEAREST).save(path)


if __name__ == "__main__":
    main()
