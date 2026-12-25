#!/usr/bin/env python3
"""Draw artpx/tex_field.png, the Ford fields ground ('F' tiles), in the kit style (artpx/STYLE.md).

The old RD texture was hard orange stripes, far louder than the grass beside it. This one is drawn in
code like tex_cobble: a seamless 64x64 tile of ripe crop rows running down the screen. Each 16 px row is
a ridge of stalk clumps (lit from the top left, a few heads catching the light) and a shaded furrow of
earth; a little green shows at the stalk bases and the odd weed. Muted golds from artpx/palette.png so
the fields sit with the grass and the lanes instead of glowing.

    python3 tools/art/field.py            # writes artpx/tex_field.png
    python3 tools/art/field.py --preview P  # also writes a 3x3 tiled preview at 4x to P

Deterministic (fixed hash), seamless on both axes (64 is a multiple of the 16 px row and every noise
lookup wraps).
"""
import os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "artpx", "tex_field.png")
N = 64
ROW = 16

# Palette colours (artpx/palette.png): furrow earth dark -> light, stalks dark -> light, greens.
EARTH = [(60, 36, 28), (85, 57, 40), (106, 70, 47)]
STALK = [(140, 97, 54), (166, 122, 66), (193, 145, 74), (212, 165, 84)]   # dark -> light, the golds of the palette
HEAD = (218, 209, 183)
GREEN = [(88, 111, 39), (121, 136, 39)]


def h(x, y, s=0):
    """Wrapped integer hash in [0, 1)."""
    x %= N; y %= N
    v = (x * 374761393 + y * 668265263 + s * 2147483647) & 0xFFFFFFFF
    v = ((v ^ (v >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFF) / 65536.0


def hr(i, s):
    """Unwrapped hash of a counter, for scattering strokes."""
    return h(i % N, (i // N) * 17 + s, s)


def smooth(x, y, s, cell=8):
    """Wrapped value noise on a cell grid (cell divides N)."""
    gx, gy = x // cell, y // cell
    fx, fy = (x % cell) / cell, (y % cell) / cell
    c = N // cell
    def g(i, j):
        return h((i % c) * 7, (j % c) * 13, s)
    a = g(gx, gy) * (1 - fx) + g(gx + 1, gy) * fx
    b = g(gx, gy + 1) * (1 - fx) + g(gx + 1, gy + 1) * fx
    return a * (1 - fy) + b * fy


def draw():
    im = Image.new("RGB", (N, N))
    px = im.load()
    ridge = lambda x: x % ROW >= 3
    # Base: furrows of earth, ridges of mid stalk with slow riper / greener patches.
    for y in range(N):
        for x in range(N):
            col = x % ROW
            if col <= 2:
                c = EARTH[1] if col == 1 else EARTH[2]
                if col == 1 and h(x, y, 1) < 0.25:
                    c = EARTH[2]
            else:
                ripe = smooth(x, y, 3, 16)
                c = STALK[2] if ripe > 0.3 else (STALK[1] if h(x, y, 8) < 0.4 else STALK[2])
                if col == ROW - 1:
                    c = STALK[1]                      # the ridge's shaded right side
            px[x, y] = c
    # Stalks: short upright strokes, a light tip, a dark foot; they overlap into a soft crop texture.
    count = 0
    i = 0
    while count < 1500:
        i += 1
        x = int(hr(i, 11) * N); y = int(hr(i, 12) * N)
        if not ridge(x):
            if x % ROW == 2 and hr(i, 13) < 0.5:
                pass                                  # a stalk leaning into the furrow
            else:
                continue
        count += 1
        ripe = smooth(x, y, 3, 16)
        ln = 3 + int(hr(i, 14) * 2)
        lit = (x % ROW) < 9 or hr(i, 15) < 0.4   # left of the ridge catches more light
        body = STALK[3] if lit else STALK[1]
        tip = (211, 163, 103) if ripe > 0.2 else GREEN[1]
        if ripe > 0.5 and hr(i, 16) < 0.12:
            tip = HEAD
        px[x, (y + ln) % N] = STALK[0] if ripe > 0.2 else GREEN[0]
        for k in range(1, ln):
            px[x, (y + k) % N] = body
        px[x, y] = tip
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
