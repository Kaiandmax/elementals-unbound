#!/usr/bin/env python3
"""Big Brindle Ford: a 96x54-tile layout (four 48x27 quarters, each one 512x288 RD painting at 3x).
Writes plan.png (1024x576 flat colour plan), q_nw.png ... q_se.png (512x288 crops) and plan.txt (tile chars)."""
import random
from PIL import Image
random.seed(7)
W, H = 96, 54
g = [["g"] * W for _ in range(H)]
def put(x, y, c):
    if 0 <= x < W and 0 <= y < H: g[y][x] = c
def rect(x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): put(x, y, c)
def free(x0, y0, x1, y1):
    return all(0 <= x < W and 0 <= y < H and g[y][x] == "g" for y in range(y0, y1 + 1) for x in range(x0, x1 + 1))
# fields south of the wall, trees outside
rect(0, 0, 95, 53, "t")
rect(3, 1, 92, 48, "g")
rect(4, 50, 40, 53, "f"); rect(54, 50, 90, 53, "f")
# palisade x 5..90, y 2..47 (south wall 2 thick)
rect(5, 2, 90, 2, "w"); rect(5, 46, 90, 47, "w"); rect(5, 2, 5, 47, "w"); rect(90, 2, 90, 47, "w")
rect(6, 3, 89, 45, "g")
# river x 46-49 through everything (the seam between quarters falls in the middle of it)
rect(46, 0, 49, 53, "~")
# lanes
rect(6, 4, 45, 4, "d"); rect(50, 4, 89, 4, "d")            # inside the north wall
rect(6, 26, 45, 28, "d"); rect(50, 26, 89, 28, "d")        # the long lane on the horizontal seam
rect(6, 44, 45, 44, "d"); rect(50, 44, 89, 44, "d")        # inside the south wall
rect(12, 0, 13, 4, "d")                                     # mill gate (north-west) and the road up to the mill
rect(24, 28, 25, 53, "d")                                   # south gate road through the fields
rect(90, 14, 95, 15, "d")                                   # east gate, the Toll Road
rect(50, 14, 89, 15, "d"); rect(68, 4, 69, 44, "d"); rect(80, 15, 81, 26, "d")
rect(6, 36, 45, 37, "d"); rect(50, 36, 89, 37, "d")
rect(12, 4, 13, 44, "d"); rect(36, 28, 37, 36, "d")
# bridges (not on the seam cross)
rect(46, 14, 49, 15, "b"); rect(46, 36, 49, 37, "b")
# the branch hall and its square (west of the river, north quarter)
rect(18, 6, 34, 13, "R"); rect(18, 14, 34, 14, "H"); put(26, 14, "D")
rect(14, 15, 45, 25, "c")                                   # cobbled square, its east edge the landing on the river
rect(36, 6, 44, 13, "g")
# houses: fill the blocks between lanes
def houses(x0, y0, x1, y1, tries=500):
    for _ in range(tries):
        w, h = random.choice([(3, 3), (4, 3), (3, 4), (5, 3), (4, 4), (2, 3)])
        x = random.randint(x0, x1 - w + 1); y = random.randint(y0, y1 - h + 1)
        if not free(x - 1, y - 1, x + w, y + h): continue
        roof = random.choice("RRTTTB")
        rect(x, y, x + w - 1, y + h - 2, roof); rect(x, y + h - 1, x + w - 1, y + h - 1, "H"); put(x + w // 2, y + h - 1, "D")
    # gardens in what's left of big blocks
    for _ in range(6):
        w, h = random.choice([(3, 2), (4, 3), (2, 2)]); x = random.randint(x0, x1 - w + 1); y = random.randint(y0, y1 - h + 1)
        if free(x - 1, y - 1, x + w, y + h): rect(x, y, x + w - 1, y + h - 1, "v")
for blk in [(6, 6, 11, 24), (36, 6, 44, 12), (14, 30, 35, 34), (6, 30, 11, 42), (14, 39, 35, 42), (38, 30, 44, 34), (38, 38, 44, 42),
            (51, 6, 67, 12), (70, 6, 88, 12), (51, 17, 67, 24), (70, 17, 79, 24), (82, 17, 88, 24),
            (51, 30, 67, 34), (70, 30, 78, 34), (80, 30, 88, 34), (51, 39, 67, 42), (70, 39, 88, 42)]:
    houses(*blk)
for (x, y) in [(15, 8), (16, 11), (36, 13), (70, 13), (88, 25), (52, 25), (8, 25)]:
    if g[y][x] == "g": put(x, y, "t")
COL = { "g":(98,168,64), "t":(40,98,44), "f":(222,196,92), "w":(104,70,40), "~":(52,120,206), "d":(196,152,96),
        "b":(140,96,56), "c":(150,150,150), "R":(184,52,40), "T":(196,160,96), "B":(120,84,56), "H":(96,66,42),
        "D":(52,36,24), "v":(84,120,52) }
K = 32 / 3
im = Image.new("RGB", (1024, 576))
px = im.load()
for Y in range(576):
    for X in range(1024):
        px[X, Y] = COL[g[min(H - 1, int(Y / K))][min(W - 1, int(X / K))]]
im.save("plan.png")
for name, (x0, y0) in {"nw": (0, 0), "ne": (512, 0), "sw": (0, 288), "se": (512, 288)}.items():
    im.crop((x0, y0, x0 + 512, y0 + 288)).save(f"q_{name}.png")
open("plan.txt", "w").write("\n".join("".join(r) for r in g))
