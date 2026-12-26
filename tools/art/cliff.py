#!/usr/bin/env python3
"""Draw artpx/tex_cliff.png, the rock of cliff faces (outdoor '^' / 'G' faces and cave rock walls), in the kit style
(artpx/STYLE.md).

The old RD texture was a murky olive smear off the master palette (the audit's OFF list). The renderer only shows
the last ~10 px of raised ground above lower ground as a rock face (rpgPxBake, `c.cliff`), shaded darker towards the
foot, so any 10 px slice of this tile has to read as rock: it is drawn as fractured facets (a wrapped Voronoi
stretched sideways into ledges, about 16x8 px each), each with a lit top edge, a dark crack beneath, a shaded right
side, dithered shading that darkens downwards, and a few moss pixels on top. Stone tones are the palette greys the rocks (tools/art/rocks.py) use, so faces and boulders match.

    python3 tools/art/cliff.py              # writes artpx/tex_cliff.png
    python3 tools/art/cliff.py --preview P  # also writes a 3x3 tiled preview at 4x to P

Deterministic (fixed hash), seamless on both axes (seed grid and distances wrap at 64).
"""
import os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "artpx", "tex_cliff.png")
N = 64

# Palette colours (artpx/palette.png).
SEAM = (59, 52, 47)
SHADE, BODY, LIGHT, TOP = (88, 82, 79), (129, 122, 110), (163, 154, 137), (218, 209, 183)
WARM = (106, 70, 47)                       # earthy stain in the deepest cracks
MOSS = [(55, 117, 68), (79, 120, 69)]
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def h(x, y, s=0):
    """Wrapped integer hash in [0, 1)."""
    x %= N; y %= N
    v = (x * 374761393 + y * 668265263 + s * 2147483647) & 0xFFFFFFFF
    v = ((v ^ (v >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFF) / 65536.0


def cells():
    """Jittered seed points, one per 16x10 cell (wrapped), for horizontally stretched Voronoi facets."""
    pts = []
    for gy in range(0, N, 8):
        for gx in range(0, N, 16):
            pts.append((gx + h(gx, gy, 3) * 16, gy + h(gx, gy, 5) * 8))
    return pts


def draw():
    im = Image.new("RGB", (N, N))
    px = im.load()
    pts = cells()
    own = [[0] * N for _ in range(N)]
    for y in range(N):
        for x in range(N):
            best, bi = 1e9, 0
            for i, (sx, sy) in enumerate(pts):
                dx = min(abs(x - sx), N - abs(x - sx)) * 0.55     # stretched sideways: ledges, not cobbles
                dy = min(abs(y - sy), N - abs(y - sy))
                d = dx * dx + dy * dy
                if d < best: best, bi = d, i
            own[y][x] = bi
    o = lambda x, y: own[y % N][x % N]
    for y in range(N):
        for x in range(N):
            c0 = o(x, y)
            tone = h(c0, 1, 7)
            t = BAYER[y % 4][x % 4] / 16.0
            if o(x, y + 1) != c0:                                 # lower seam: the crack under a facet
                c = WARM if h(x, y, 9) < 0.15 else SEAM
            elif o(x, y - 1) != c0:                               # lit upper edge of the facet
                c = TOP if h(x, y, 13) > 0.35 else LIGHT
            elif o(x + 1, y) != c0:                               # shaded right side
                c = SHADE
            elif o(x - 1, y) != c0:                               # left side catches light
                c = LIGHT
            else:
                sy = pts[c0][1]
                dy = ((y - sy + N // 2) % N) - N // 2             # below or above the seed
                s = 0.45 + 0.06 * dy + 0.3 * (tone - 0.5) + 0.15 * (h(x // 2, y // 2, c0) - 0.5)
                c = LIGHT if s < 0.32 + 0.12 * t else BODY if s < 0.66 + 0.12 * t else SHADE
            px[x, y] = c
    # moss on a few facet tops
    for y in range(N):
        for x in range(N):
            if o(x, y - 1) != o(x, y) and h(x, y, 23) < 0.07:
                px[x, y] = MOSS[int(h(x, y, 29) * 2)]
                if h(x, y, 31) < 0.5: px[(x + 1) % N, y] = MOSS[0]
    return im


def main():
    im = draw()
    im.save(OUT, optimize=True)
    if "--preview" in sys.argv:
        p = sys.argv[sys.argv.index("--preview") + 1]
        big = Image.new("RGB", (N * 3, N * 3))
        for i in range(3):
            for j in range(3):
                big.paste(im, (i * N, j * N))
        big.resize((N * 12, N * 12), Image.NEAREST).save(p)
    print("wrote", OUT)


if __name__ == "__main__":
    main()
