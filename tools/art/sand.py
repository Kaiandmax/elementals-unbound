#!/usr/bin/env python3
"""Draw artpx/tex_sand.png, sand and bank ground (':' tiles, the tinted 'N' / 'K' variants and the marsh blend),
in the kit style (artpx/STYLE.md).

The old RD texture was a flat bright yellow with hard orange blots, off the master palette (the audit's OFF list).
This one is drawn in code like tex_field: a seamless 64x64 tile of warm sand in palette tones, soft darker
patches broken up with an ordered dither, low wind ripples (a lit crest over a shaded trough, lit from the
top left), a scatter of pebbles with a one-pixel outline and highlight, and fine grains.

    python3 tools/art/sand.py              # writes artpx/tex_sand.png
    python3 tools/art/sand.py --preview P  # also writes a 3x3 tiled preview at 4x to P

Deterministic (fixed hash), seamless on both axes (every noise lookup and stroke wraps at 64).
"""
import math, os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "artpx", "tex_sand.png")
N = 64

# Palette colours (artpx/palette.png).
DEEP, SHADE, BASE, LIGHT = (166, 122, 66), (193, 145, 74), (211, 163, 103), (217, 162, 131)
CREST = (218, 209, 183)
STONE = [(88, 82, 79), (129, 122, 110), (163, 154, 137)]   # outline, body, highlight
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def h(x, y, s=0):
    """Wrapped integer hash in [0, 1)."""
    x %= N; y %= N
    v = (x * 374761393 + y * 668265263 + s * 2147483647) & 0xFFFFFFFF
    v = ((v ^ (v >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFF) / 65536.0


def smooth(x, y, s, cell=16):
    """Wrapped value noise on a cell grid (cell divides N), smoothstepped."""
    c = N // cell
    gx, gy = x // cell, y // cell
    fx, fy = (x % cell) / cell, (y % cell) / cell
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    g = lambda i, j: h((i % c) * 7, (j % c) * 13, s)
    a = g(gx, gy) * (1 - fx) + g(gx + 1, gy) * fx
    b = g(gx, gy + 1) * (1 - fx) + g(gx + 1, gy + 1) * fx
    return a * (1 - fy) + b * fy


def draw():
    im = Image.new("RGB", (N, N))
    px = im.load()
    # Base: warm sand, with slow darker (damper) and lighter patches dithered in.
    for y in range(N):
        for x in range(N):
            n = 0.65 * smooth(x, y, 1, 32) + 0.35 * smooth(x, y, 2, 16)
            t = BAYER[y % 4][x % 4] / 16.0
            if n < 0.38 + 0.12 * t:
                c = SHADE
            elif n > 0.7 + 0.15 * t:
                c = LIGHT
            else:
                c = BASE
            px[x, y] = c
    # Wind ripples: gentle wavy lines across the tile, a lit crest above a shaded trough.
    for k in range(6):
        y0 = k * (N // 6) + int(h(k, 3, 4) * 4)
        amp, ph = 1.5 + h(k, 5, 6) * 1.5, h(k, 7, 8) * math.tau
        start, length = int(h(k, 9, 10) * N), 18 + int(h(k, 11, 12) * 22)
        for i in range(length):
            x = (start + i) % N
            y = int(round(y0 + amp * math.sin(ph + x * math.tau / N * 2)))
            if 0 < i < length - 1 or h(x, k, 13) < 0.5:
                px[x, y % N] = CREST if h(x, y, 14) < 0.3 else LIGHT
                px[x, (y + 1) % N] = SHADE
    # Pebbles: small rounded stones, outlined, lit top left.
    for i in range(9):
        cx, cy = int(h(i, 21, 22) * N), int(h(i, 23, 24) * N)
        if h(i, 25, 26) < 0.6:   # a tiny stone: 2x2 body, highlight, outline below and right
            for dx, dy, c in ((0, 0, STONE[2]), (1, 0, STONE[1]), (0, 1, STONE[1]), (1, 1, STONE[1]),
                              (0, 2, STONE[0]), (1, 2, STONE[0]), (2, 1, DEEP), (2, 2, DEEP)):
                px[(cx + dx) % N, (cy + dy) % N] = c
            continue
        r = 2
        for dy in range(-r - 1, r + 2):
            for dx in range(-r - 1, r + 2):
                d = (dx * dx) / ((r + 0.6) ** 2) + (dy * dy) / ((r + 0.2) ** 2)
                if d <= 1.0:
                    c = STONE[1]
                    if dx < 0 and dy < 0:
                        c = STONE[2]
                    px[(cx + dx) % N, (cy + dy) % N] = c
                elif d <= 1.9 and dy >= 0:
                    px[(cx + dx) % N, (cy + dy) % N] = STONE[0] if dy > 0 else DEEP
    # Grains: single dark and light specks.
    for i in range(140):
        x, y = int(h(i, 31, 32) * N), int(h(i, 33, 34) * N)
        if px[x, y] in (BASE, LIGHT, SHADE):
            px[x, y] = DEEP if h(i, 35, 36) < 0.55 else CREST
    return im


def main():
    im = draw()
    im.quantize(colors=16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(OUT, optimize=True)
    print("wrote", os.path.relpath(OUT, ROOT))
    if "--preview" in sys.argv:
        p = sys.argv[sys.argv.index("--preview") + 1]
        sheet = Image.new("RGB", (N * 3, N * 3))
        for i in range(3):
            for j in range(3):
                sheet.paste(im, (i * N, j * N))
        sheet.resize((N * 12, N * 12), Image.NEAREST).save(p)
        print("preview", p)


if __name__ == "__main__":
    main()
