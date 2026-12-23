#!/usr/bin/env python3
"""The big Brindle Ford (artpx/map_ford_big.png, 912x464 art px drawn at k = 3: 85x43 tiles of 32 px, placed at x 48, y 46 of
the Hearthvale). Builds the tile rows that match the painting and prints a JS array for rpg/regions.js (RPG_FORD_ROWS).
Water, cobbles, fields and lanes are read from the painting's colours; walls, buildings, doors, trees, bridges and gates are
placed by hand below, in painting tiles (0-84, 0-42). Run: python3 tools/art/fordbig_rows.py   (owner: Game Dev; needs Pillow)

Landmarks (painting tiles -> Hearthvale tiles = +48, +46):
  north gate 14,2 (62,48) · south gate 36,38 (84,84) · east gate 76,1 (124,47), the gap in the east quarter's palisade
  branch hall 19-27 x 5-12, door 23,12 (71,58) · the square x 16-42, y 13-24 · the landing = the square's river edge x 42
  the river x 43-49 (rows 0-19), the ford across it on rows 20-21 · the canal x 66-68, its bridge on row 11
  the channel and the lake (rows 31-33) · fields south of the walls (rows 39-42 west, 36-42 east)"""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
W, H, K = 85, 43, 32 / 3
im = Image.open(os.path.join(HERE, "..", "..", "artpx", "map_ford_big.png")).convert("RGB")
q = im.quantize(24); pal = q.getpalette()[:72]; px = q.load()
def ccls(i):
    r, g, b = pal[i*3:i*3+3]
    if b > 140 and b > r + 40: return "~"
    if abs(r-g) < 12 and abs(g-b) < 12 and r > 110: return "+"
    if r > 210 and g > 130 and b < 80: return "F"
    if r > 140 and g < 60: return "R"
    if g > r + 20 and g > b: return "g"
    if r < 125 and g < 85: return "X"
    if r > 170 and g > 150: return "T"
    return "="
C = [ccls(i) for i in range(24)]
g = [["."] * W for _ in range(H)]
for ty in range(H):
    for tx in range(W):
        n = {}
        for y in range(int(ty*K) + 1, int((ty+1)*K) - 1):
            for x in range(int(tx*K) + 1, int((tx+1)*K) - 1): c = C[px[x, y]]; n[c] = n.get(c, 0) + 1
        t = sum(n.values()); f = lambda c: n.get(c, 0) / t
        g[ty][tx] = "~" if f("~") > .5 else "F" if f("F") > .5 else "+" if f("+") > .4 else "=" if f("=") > .45 else "."
def put(x, y, ch):
    if 0 <= x < W and 0 <= y < H: g[y][x] = ch
def rect(x0, y0, x1, y1, ch):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): put(x, y, ch)
def bld(x0, y0, x1, y1, door=None):   # roof rows, then the front wall on row y1 with an optional door
    rect(x0, y0, x1, y1 - 1, "R"); rect(x0, y1, x1, y1, "H")
    if door is not None: put(door, y1, "D")
# ---- outside the walls: the wood on the west, the strip north of the wall stays walkable ----
rect(0, 0, 4, 29, "P")
# ---- palisades ----
rect(5, 2, 40, 3, "X"); rect(41, 0, 42, 3, "X")            # north wall; sealed against the river bank
rect(50, 2, 62, 2, "X"); rect(63, 0, 65, 2, "P")           # north wall east of the river; trees on the canal bank
rect(69, 0, 70, 3, "X"); rect(70, 1, 84, 1, "X")           # the east quarter's palisade
for x, y in [(71,3),(72,3),(73,4),(74,5),(75,6)]: put(x, y, "X")   # its inner diagonal
rect(77, 8, 77, 16, "X"); rect(77, 16, 84, 16, "X")        # round the north-east yard (its gate at 81,16 stays shut)
rect(84, 2, 84, 35, "X")                                    # the east edge (the town goes on past the painting: sealed)
rect(5, 0, 5, 30, "X"); rect(0, 30, 5, 30, "X"); rect(0, 31, 0, 38, "X"); rect(0, 38, 5, 38, "X"); rect(5, 38, 5, 40, "X")   # west wall
rect(5, 39, 23, 40, "X"); rect(24, 39, 25, 39, "X")         # south wall, west part (its gate at 14 stays shut)
rect(26, 38, 44, 38, "X"); rect(45, 33, 45, 38, "X"); rect(45, 33, 52, 33, "X"); rect(52, 33, 52, 35, "X"); rect(52, 35, 83, 35, "X")
put(36, 38, "=")                                            # the south gate
rect(76, 0, 76, 23, "=")                                    # the east gate (the Toll Road) and the lane inside it
rect(14, 2, 14, 3, "="); put(49, 2, "X")                    # the north gate; the wall meets the river's east bank
rect(63, 3, 63, 20, "|"); put(63, 11, "=")                  # the barn yard fence and its gate
rect(26, 25, 26, 37, "|"); rect(27, 37, 29, 37, "|")        # garden fence west of the south lane
rect(75, 13, 75, 23, "|")                                   # fence east of the round houses
# ---- water fixes: the ford (rows 20-21), the canal bridge (row 11), the culvert at the water gate ----
rect(43, 20, 50, 21, "b"); rect(66, 11, 68, 11, "b")
rect(73, 36, 73, 42, "~"); put(73, 35, "X"); rect(51, 32, 52, 32, "~")
rect(69, 9, 69, 24, ".")                                    # the bank path past the round houses
# ---- buildings (door tiles are the ones Book 1 uses: rpg/book1.js) ----
bld(7, 3, 10, 9, 8)      # thatched house by the north gate
put(10, 4, "R"); put(11, 4, "R"); put(10, 5, "R"); put(11, 5, "R")
bld(7, 11, 9, 16, 8)     # red cottage
bld(4, 12, 4, 15)        # red shed against the wall
bld(7, 18, 9, 22, 8)     # thatched cottage
bld(7, 24, 9, 28, 7)     # red cottage on the west lane (the Tanners')
bld(5, 30, 10, 38)       # the double thatched house in the south-west corner
bld(19, 5, 27, 12, 23)   # the branch hall
bld(30, 5, 33, 14, 31)   # thatched houses north of the square
bld(35, 5, 41, 13, 39)   # the red house and the thatched house behind the square's north-east corner
bld(16, 29, 19, 32, 18)  # thatched cottage
bld(20, 30, 23, 34); bld(16, 34, 22, 38)   # the red farmhouse against the south wall (back wing, then the front)
bld(27, 25, 30, 28)  # red cottage south of the square
bld(27, 29, 30, 32)      # thatched cottage
bld(34, 28, 37, 30, 36)  # thatched cottage
bld(38, 28, 42, 30, 40)  # thatched cottage
bld(34, 32, 37, 35, 36)  # red cottage
bld(45, 26, 47, 28)      # the round hut by the pond
bld(52, 3, 57, 11, 54)   # the big thatched barn
bld(59, 3, 62, 8, 60)    # red house east of the river
bld(57, 16, 62, 19, 60)  # long thatched house
bld(53, 26, 58, 29)  # red long house by the channel
bld(59, 24, 65, 29)  # red house by the lake
bld(70, 4, 74, 22)       # the round thatched houses
bld(71, 27, 79, 33)  # the big thatched house by the water gate
bld(82, 2, 84, 7); bld(82, 9, 84, 14); bld(82, 26, 84, 30)
# ---- trees ----
for x, y in [(11,8),(12,31),(15,31),(12,36),(12,37),(28,34),(35,24),(36,24),(37,25),(38,25),(35,26),(37,17),(38,17),(50,3),(64,5),(64,6),
             (56,33),(57,33),(58,33),(59,33),(60,33),(61,33),(70,25),(73,25),(78,18),(79,18),(78,19),(79,19),(78,20),(79,20)]: put(x, y, "P")
rows = ["".join(r) for r in g]
if __name__ == "__main__":
    print("const RPG_FORD_ROWS = [\n" + ",\n".join('    "' + r + '"' for r in rows) + " ];")
