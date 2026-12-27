#!/usr/bin/env python3
"""Standing stones in the kit style (artpx/STYLE.md), drawn in code: no Retro Diffusion.

Writes artpx/stone_standing.png, stone_standing2.png and stone_standing3.png at native size (drawn at
scale 1 by rpg/worldpx.js for the 'I' tile; the ring at the stones binder picks one by a tile hash).
Each stone is an upright weathered slab seen from the front-top: a flattened column whose front face
turns from the top-left light into shade on the right, a rounded worn top lit from above, chipped
into flat facets like the rocks (tools/art/rocks.py, same four stone tones and outline), with pale
lichen and a moss foot in the kit's bush greens, and on one stone a faint carved spiral.
Deterministic: run it again and you get the same files.

    python3 tools/art/stones.py            # writes the three PNGs
    python3 tools/art/stones.py --sheet S  # also writes a 4x preview sheet to S
"""
import math, random, sys
from PIL import Image

sys.path.insert(0, __file__.rsplit("/", 1)[0])
from rocks import STONE, CRACK, MOSS, LINE, LIGHT, norm  # noqa: E402

LICHEN = [(176, 178, 150), (206, 204, 170)]   # pale grey-green crust, inside the palette's stone/straw range

# name: (width, height, seed, top roundness 0..1, taper, lean in px, carved)
STONES = {
    "stone_standing":  (22, 50, 5, 0.55, 0.18, 1, False),
    "stone_standing2": (26, 44, 17, 0.8, 0.10, -1, True),
    "stone_standing3": (20, 56, 29, 0.35, 0.24, 2, False),
}


def stone(w, h, seed, round_top, taper, lean, carved):
    rnd = random.Random(seed)
    L = norm(LIGHT)
    iw, ih = w - 2, h - 2
    ph = [rnd.uniform(0, 6.3) for _ in range(4)]
    def wob(v, k):                            # smooth wobble, so edges are worn rather than jagged
        return math.sin(v * 0.35 + ph[k]) * 0.6 + math.sin(v * 0.9 + ph[k + 1]) * 0.3
    # silhouette: half-width per row, tapering toward the top, a little lean
    rows = [(iw / 2) * (1 - taper * (1 - y / ih)) + wob(y, 0) for y in range(ih)]
    # the top edge per column: one shoulder higher than the other, rounded off at the sides
    hi, lo = ih * 0.0, ih * (0.10 + 0.12 * (1 - round_top))
    if lean < 0:
        hi, lo = lo, hi
    def top(x):
        f = x / iw
        return hi + (lo - hi) * f + (2 * f - 1) ** 2 * iw * (0.25 + 0.45 * round_top) + wob(x, 2)
    foot = [3 + 2.5 * (1 + wob(x * 2.2, 1)) for x in range(iw)]
    cells = [(rnd.uniform(0, iw), rnd.uniform(0, ih)) for _ in range(max(6, iw * ih // 45))]
    def cell(x, y):
        return min(range(len(cells)), key=lambda i: ((x - cells[i][0]) * 1.5) ** 2 + (y - cells[i][1]) ** 2)
    px, acc, norms, crown = {}, {}, {}, set()
    for y in range(ih):
        cx = iw / 2 + lean * (1 - y / ih)
        for x in range(iw):
            u = (x + 0.5 - cx) / max(rows[y], 0.5)
            ty = top(x)
            if abs(u) > 1 or y < ty:
                continue
            nx = math.copysign(abs(u) ** 1.3, u)
            ny = -0.08
            if y < ty + 3.5:                  # the worn top faces the sky
                ny = -0.9
                crown.add((x, y))
            n = (nx, ny, 1.0)
            norms[(x, y)] = n
            i = cell(x, y)
            a = acc.setdefault(i, [0.0, 0.0, 0])
            a[0] += nx; a[1] += ny; a[2] += 1
    for (x, y), n0 in norms.items():
        a = acc[cell(x, y)]
        n = norm((0.55 * a[0] / a[2] + 0.45 * n0[0], 0.55 * a[1] / a[2] + 0.45 * n0[1], 1.0))
        lam = max(0.0, sum(p * q for p, q in zip(n, L)))
        lam -= 0.22 * (y / ih) ** 3              # the foot sits in grass shade
        t = 0 if lam < 0.4 else 1 if lam < 0.64 else 2 if lam < 0.86 else 3
        px[(x, y)] = [STONE[t], t]
    # weathering cracks: mostly vertical, following the grain of the slab
    for _ in range(3):
        pts = [p for p in px if 1 <= px[p][1] <= 2 and p not in crown and p[1] < ih - 6]
        if not pts:
            break
        x, y = rnd.choice(pts)
        for _ in range(rnd.randint(4, 8)):
            if (x, y) in px and px[(x, y)][1] < 3:
                px[(x, y)][0] = CRACK
            y += 1
            x += rnd.choice((0, 0, 0, 1, -1))
    # a faint carved spiral on the lit half of the face
    if carved:
        sx, sy = iw * 0.42, ih * 0.42
        for k in range(46):
            ang = k * 0.42
            r = 0.5 + k * 0.11
            p = (int(round(sx + math.cos(ang) * r)), int(round(sy + math.sin(ang) * r * 1.15)))
            if p in px:
                px[p][0] = STONE[max(0, px[p][1] - 1)]
    # lichen: pale crusts on the lit face, in clumps
    face = [p for p in px if px[p][1] >= 2 and p not in crown]
    for _ in range(2):
        if not face:
            break
        sx, sy = rnd.choice(face)
        for (x, y) in face:
            d = abs(x - sx) * 1.2 + abs(y - sy)
            if d < 1.6 + rnd.random() * 1.2:
                px[(x, y)][0] = LICHEN[1 if px[(x, y)][1] >= 3 else 0]
    # moss creeping up the foot and over the shaded side of the crown
    for (x, y), v in px.items():
        if (ih - y) < foot[x] or ((x, y) in crown and v[1] <= 1 and rnd.random() < 0.6):
            v[0] = MOSS[2 if v[1] >= 3 else 1 if v[1] >= 1 else 0]
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    for (x, y), (c, _) in px.items():
        im.putpixel((x + 1, y + 1), c + (255,))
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
    for name, args in STONES.items():
        out[name] = stone(*args)
        out[name].save(f"artpx/{name}.png")
        print(name, out[name].size)
    if "--sheet" in sys.argv:
        path = sys.argv[sys.argv.index("--sheet") + 1]
        extra = [Image.open(f"artpx/{f}.png").convert("RGBA") for f in ("rock2", "bush", "char_dad")]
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
