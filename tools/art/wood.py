#!/usr/bin/env python3
"""Draw artpx/tex_wood.png, plank floors (indoor 'b' / 'D' / '_' / 't' tiles, the tinted '>' exits and 'W' wall
faces), in the kit style (artpx/STYLE.md).

The old RD texture was a flat bright orange with broken dashes for seams, off the master palette (the audit's
OFF list). This one is drawn in code like tex_sand: a seamless 64x64 tile of boards running left to right, 8 px
tall (four to a 32 px tile), each board a slightly different palette brown, butt joints staggered from row to
row, a dark seam below each board and a lit top edge (lit from the top left), broken grain streaks along the
length, the odd knot, and a pair of nail heads beside each joint.

    python3 tools/art/wood.py              # writes artpx/tex_wood.png
    python3 tools/art/wood.py --preview P  # also writes a 3x3 tiled preview at 4x to P

Deterministic (fixed hash), seamless on both axes (rows divide 64 and every board wraps at 64).
"""
import os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "artpx", "tex_wood.png")
N, BH = 64, 8

# Palette colours (artpx/palette.png), dark to light.
SEAM, DARK = (73, 40, 32), (106, 70, 47)
TONES = [(140, 97, 54), (166, 122, 66), (193, 145, 74)]   # board bodies (shade, base, light)
LIT = (212, 165, 84)                                      # top edge and grain highlights
GRAIN = {TONES[0]: DARK, TONES[1]: TONES[0], TONES[2]: TONES[1]}
NAIL = (59, 52, 47)


def h(x, y, s=0):
    """Integer hash in [0, 1)."""
    v = (x * 374761393 + y * 668265263 + s * 2147483647) & 0xFFFFFFFF
    v = ((v ^ (v >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFF) / 65536.0


def joints(row):
    """Butt-joint x positions for one row of boards: one long board, or two, across 64 px; joints never line up
    with the row above (offsets step round the tile)."""
    off = (row * 23 + int(h(row, 1, 2) * 8)) % N
    cuts = [0] if h(row, 3, 4) < 0.45 else [0, 26 + int(h(row, 5, 6) * 12)]
    return [(c + off) % N for c in cuts]


def draw():
    im = Image.new("RGB", (N, N))
    px = im.load()
    for row in range(N // BH):
        y0 = row * BH
        js = sorted(joints(row))
        for bi, x0 in enumerate(js):
            x1 = js[(bi + 1) % len(js)] + (N if bi + 1 == len(js) else 0)
            r = h(row, bi, 11)
            tone = TONES[0] if r < 0.15 else TONES[2] if r > 0.8 else TONES[1]   # mostly the base brown
            g = GRAIN[tone]
            for x in range(x0, x1):
                xx = x % N
                for dy in range(BH):
                    y = y0 + dy
                    if dy == BH - 1:
                        c = SEAM                                   # gap below the board
                    elif dy == 0:
                        c = LIT if h(xx, y, 13) < 0.7 else tone    # lit top edge, a little broken
                    else:
                        c = tone
                    px[xx, y] = c
                # the joint itself: a dark line, with a lit pixel on the next board's side
                if x == x0:
                    for dy in range(BH - 1):
                        px[xx, y0 + dy] = SEAM
                    for dy in range(1, BH - 1):
                        if h(xx, y0 + dy, 14) < 0.5:
                            px[(xx + 1) % N, y0 + dy] = LIT
            # grain: two or three broken streaks along the board
            for k in range(2 + int((x1 - x0) / 24)):
                gy = y0 + 2 + int(h(row * 7 + k, bi, 16) * 4)
                start = x0 + 2 + int(h(row, bi * 5 + k, 17) * max(1, (x1 - x0) // 2))
                length = 5 + int(h(row, bi * 3 + k, 18) * 12)
                for i in range(length):
                    xx = start + i
                    if xx >= x1 - 1:
                        break
                    if h(xx, gy, 19) < 0.85:
                        px[xx % N, gy] = g
                    if i == length // 2 and h(xx, gy, 20) < 0.5:   # a little kink in the grain
                        gy += 1 if gy < y0 + BH - 3 else -1
            # a knot now and then: dark core, grain ring round it
            if x1 - x0 > 20 and h(row, bi, 21) < 0.35:
                kx, ky = x0 + 6 + int(h(row, bi, 22) * (x1 - x0 - 12)), y0 + 3 + int(h(row, bi, 23) * 2)
                for dx, dy, c in ((0, 0, DARK), (1, 0, DARK), (-1, 0, g), (2, 0, g), (0, -1, g), (1, -1, g),
                                  (0, 1, g), (1, 1, g)):
                    px[(kx + dx) % N, ky + dy] = c
            # a pair of nail heads just after each joint
            for ny in (y0 + 2, y0 + BH - 3):
                px[(x0 + 2) % N, ny] = NAIL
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
