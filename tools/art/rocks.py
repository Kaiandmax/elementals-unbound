#!/usr/bin/env python3
"""Rocks in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

Writes artpx/rock1.png, rock2.png and rock3.png at native size (one art pixel = one screen pixel,
drawn at scale 1 by rpg/worldpx.js). Each rock is a few overlapping domes, lit from the top left,
posterised to four stone tones, with a couple of cracks, a moss cap in the kit's bush greens and a
one-pixel blue-grey outline. Deterministic: run it again and you get the same files.

    python3 tools/art/rocks.py            # writes the three PNGs
    python3 tools/art/rocks.py --sheet S  # also writes a 4x preview sheet to S
"""
import math, random, sys
from PIL import Image

STONE = [(84, 80, 84), (122, 117, 112), (160, 153, 140), (198, 191, 172)]   # shadow .. highlight
CRACK = (64, 60, 66)
MOSS = [(61, 124, 70), (88, 149, 78), (132, 199, 88)]                     # from artpx/bush.png
LINE = (38, 34, 42)                                                       # outline: blue-black of the stone's hue
LIGHT = (-0.55, -0.7, 0.95)                                               # from the top left, a little above

# name: (width, height, seed, domes as (cx, cy, rx, ry) in 0..1 of the box, moss amount)
ROCKS = {
    "rock1": (30, 24, 11, [(0.5, 0.58, 0.46, 0.4), (0.38, 0.45, 0.3, 0.32)], 0.25),
    "rock2": (40, 32, 23, [(0.46, 0.56, 0.44, 0.42), (0.66, 0.66, 0.3, 0.3), (0.4, 0.4, 0.3, 0.3)], 0.4),
    "rock3": (48, 30, 37, [(0.34, 0.56, 0.32, 0.42), (0.7, 0.66, 0.27, 0.32), (0.5, 0.74, 0.22, 0.24)], 0.15),
}


def norm(v):
    l = math.sqrt(sum(a * a for a in v)) or 1
    return tuple(a / l for a in v)


def height(domes, x, y):
    h = 0.0
    for cx, cy, rx, ry in domes:
        d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
        if d < 1:
            h = max(h, math.sqrt(1 - d) * ry)
    return h


def rock(w, h, seed, domes, moss):
    rnd = random.Random(seed)
    L = norm(LIGHT)
    # jitter the domes a touch so the silhouette isn't a clean ellipse
    domes = [(cx + rnd.uniform(-.03, .03), cy + rnd.uniform(-.03, .03), rx, ry) for cx, cy, rx, ry in domes]
    iw, ih = w - 2, h - 2   # leave room for the outline
    H = [[height(domes, (x + .5) / iw, (y + .5) / ih) for x in range(iw)] for y in range(ih)]
    # facets: split the rock into flat chips (Voronoi cells), each lit as one plane, like chipped stone
    cells = [(rnd.uniform(0, iw), rnd.uniform(0, ih)) for _ in range(max(5, iw * ih // 70))]
    def cell(x, y):
        return min(range(len(cells)), key=lambda i: (x - cells[i][0]) ** 2 + ((y - cells[i][1]) * 1.3) ** 2)
    acc = {}
    for y in range(ih):
        for x in range(iw):
            if H[y][x] <= 0:
                continue
            gx = (H[y][min(x + 1, iw - 1)] - H[y][max(x - 1, 0)]) * iw * 0.5
            gy = (H[min(y + 1, ih - 1)][x] - H[max(y - 1, 0)][x]) * ih * 0.5
            i = cell(x, y)
            a = acc.setdefault(i, [0, 0, 0])
            a[0] += gx; a[1] += gy; a[2] += 1
    px = {}
    for y in range(ih):
        for x in range(iw):
            if H[y][x] <= 0:
                continue
            a = acc[cell(x, y)]
            n = norm((-a[0] / a[2], -a[1] / a[2], 1.0))
            lam = max(0.0, sum(p * q for p, q in zip(n, L)))
            lam -= 0.15 * (y / ih) ** 2          # the foot sits in its own shade
            t = 0 if lam < 0.3 else 1 if lam < 0.62 else 2 if lam < 0.86 else 3
            px[(x, y)] = [STONE[t], t, n]
    # cracks: short dark lines from the edge inward, darkest tone, never on the highlight
    for _ in range(2 + (w > 36)):
        pts = [p for p in px if px[p][1] >= 1]
        if not pts:
            break
        x, y = rnd.choice(pts)
        dx, dy = rnd.choice([(1, 1), (-1, 1), (1, 0), (0, 1)])
        for i in range(rnd.randint(3, 5)):
            if (x, y) in px and px[(x, y)][1] < 3:
                px[(x, y)][0] = CRACK
            x += dx if rnd.random() < 0.8 else 0
            y += dy if rnd.random() < 0.7 else 0
    # moss: on upward faces near the top, in clumps
    if moss:
        tops = sorted(px, key=lambda p: p[1])[: int(len(px) * moss)]
        seeds = rnd.sample(tops, max(1, len(tops) // 18))
        for (x, y) in tops:
            if px[(x, y)][2][1] > 0.2:
                continue   # only faces turned up toward the light
            if min(abs(x - sx) + abs(y - sy) * 1.5 for sx, sy in seeds) < 3.2 + rnd.random() * 1.5:
                lit = px[(x, y)][1]
                px[(x, y)][0] = MOSS[2 if lit >= 3 else 1 if lit >= 1 else 0]
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    for (x, y), (c, _, _) in px.items():
        im.putpixel((x + 1, y + 1), c + (255,))
    # one-pixel outline all the way round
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
    for name, (w, h, seed, domes, moss) in ROCKS.items():
        out[name] = rock(w, h, seed, domes, moss)
        out[name].save(f"artpx/{name}.png")
        print(name, out[name].size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        extra = [Image.open(f"artpx/{f}.png").convert("RGBA") for f in ("bush", "char_dad")]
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
