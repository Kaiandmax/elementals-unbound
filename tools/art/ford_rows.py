#!/usr/bin/env python3
"""Brindle Ford on the Retro Diffusion painting (artpx/map_ford.png, 512x288 drawn at 3x = 48x27 tiles of 32 px at
x 48-95, y 46-72 of the Hearthvale). Builds the tile rows that match the painting: buildings, doors, lanes, the square,
the river and bridges, the palisade and its three gates, gardens, fields and trees. Prints a JS array for rpg/regions.js.
Run: python3 tools/art/ford_rows.py   (owner: Game Dev)"""
X0, Y0, W, H = 48, 46, 48, 27
g = [["."] * W for _ in range(H)]
def put(x, y, ch):
    if X0 <= x < X0 + W and Y0 <= y < Y0 + H: g[y - Y0][x - X0] = ch
def rect(x0, y0, x1, y1, ch):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): put(x, y, ch)
def bld(x0, y0, x1, y1, door=None):   # roof rows, then the wall row at y1 with an optional door
    rect(x0, y0, x1, y1 - 1, "R"); rect(x0, y1, x1, y1, "H")
    if door is not None: put(door, y1, "D")
# lanes and the square
rect(54, 51, 69, 51, "="); rect(57, 48, 57, 56, "="); rect(54, 56, 57, 56, "=")
rect(57, 54, 69, 60, "+"); rect(69, 52, 69, 55, "+")
rect(54, 61, 69, 61, "="); rect(64, 61, 64, 65, "=")
rect(73, 51, 90, 51, "="); rect(73, 56, 90, 56, "="); rect(73, 61, 90, 61, "=")
rect(82, 51, 82, 56, "="); rect(81, 57, 81, 61, "="); rect(82, 61, 82, 65, "=")
rect(91, 56, 95, 56, "=")                                   # the Toll Road out of the east gate
rect(64, 68, 64, 72, "=")                                   # the south road through the fields
# river, bridges, banks
rect(70, 46, 72, 67, "~"); rect(70, 68, 71, 72, "~"); rect(72, 68, 73, 72, "+")
rect(70, 56, 72, 56, "b"); rect(70, 61, 72, 61, "b")
# palisade: north row 47 (x 53-91), south rows 66-67, west x 53, east x 91; gates and the water gates
rect(53, 47, 91, 47, "X"); rect(53, 66, 91, 67, "X"); rect(53, 47, 53, 67, "X"); rect(91, 47, 91, 67, "X")
rect(70, 47, 72, 47, "~"); rect(70, 66, 72, 67, "~")
put(57, 47, "="); put(64, 66, "="); put(64, 67, "="); put(91, 56, "=")
# west of the river
bld(54, 48, 56, 50, 55)            # red cottage by the mill gate
bld(58, 48, 68, 55, 63)            # the branch hall (porch on the square)
rect(67, 48, 67, 50, "R")          # the narrow gap between the hall and the thatched cottage (no way in)
bld(68, 48, 69, 50, 69)            # thatched cottage by the river (door onto the bank)
bld(54, 52, 56, 55)                # timber barn (no door)
bld(54, 57, 55, 60, 54)            # thatched cottage on the west lane (the Tanners')
bld(56, 57, 56, 59)                # shed
put(58, 49, "P")                   # small tree by the hall
rect(54, 62, 58, 62, "|"); rect(56, 63, 58, 65, "|")       # gardens behind the fence
bld(54, 62, 55, 65); put(54, 62, "R"); put(55, 62, "R")   # red cottage against the wall (door faces the wall)
bld(59, 63, 61, 65)                # thatched hut
rect(62, 62, 63, 65, "|")          # garden
bld(65, 62, 66, 65); bld(67, 62, 69, 65)                    # cottages against the south wall
# east of the river
bld(74, 48, 75, 50, 75); bld(76, 48, 78, 50, 77); bld(79, 48, 83, 50, 81); bld(84, 48, 88, 50, 86)
rect(89, 49, 89, 50, "P")
bld(73, 52, 75, 55, 74); bld(76, 52, 78, 55, 76); bld(79, 52, 81, 55, 80); bld(83, 52, 85, 55, 83)
rect(86, 52, 90, 53, "|"); bld(87, 54, 90, 55, 88)
bld(74, 57, 76, 60, 75); rect(77, 57, 80, 57, "|"); bld(77, 58, 80, 60, 79); bld(82, 57, 84, 60, 83); bld(86, 57, 90, 60, 88)
bld(74, 62, 76, 65); rect(77, 62, 78, 65, "|"); bld(79, 62, 81, 65); rect(83, 62, 84, 65, "|"); rect(86, 62, 90, 62, "|"); bld(86, 63, 90, 65)
# fields south of the wall, with the grass path at x 58 and the south road at x 64
rect(53, 69, 68, 72, "F"); rect(75, 69, 88, 72, "F"); rect(58, 69, 58, 72, "."); rect(64, 69, 64, 72, "=")
# trees outside the wall
for x, y in [(48,46),(48,47),(50,47),(48,48),(48,49),(49,51),(49,52),(48,60),(48,61),(49,64),(50,64),(49,65),(48,64),(48,65),(48,69),(48,70),(49,70),(48,72),
             (94,46),(95,46),(94,47),(95,49),(95,50),(93,52),(94,52),(95,51),(95,52),(94,59),(94,60),(95,61),(95,62),(95,65),(95,66),(93,67),(93,68),(95,68),
             (91,70),(92,70),(93,71),(93,72),(94,70),(95,71)]: put(x, y, "P")
# keep the old seals: the wood closes the west strip at row 46, Brennock Scarp walls the heath off east of x 92 (only the Toll
# Road goes through), so nobody walks round the palisade past a shut gate
rect(48, 46, 52, 46, "P"); put(92, 46, "P"); rect(93, 46, 95, 72, "P"); rect(93, 56, 95, 56, "=")
rows = ["".join(r) for r in g]
if __name__ == "__main__":
    print("const RPG_FORD_ROWS = [\n" + ",\n".join('    "' + r + '"' for r in rows) + " ];")
    for i, r in enumerate(rows): print("//", Y0 + i, r)
