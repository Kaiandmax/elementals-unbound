"""Ned the net-mender, a NEW villager, built on the measured adult-man template (char_dad's runs)."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else '.'
from pxkit import *
P = Painter(40, 58, seed=9)
OUT = '#040201'
SKIN = ['#3c1e12', '#a16850', '#c98466', '#eeb08d']
KNIT = ['#0a1020', '#1a2c4c', '#26426a', '#345a88', '#4a74a2']
TROU = ['#100c08', '#2c2418', '#40342a', '#564838']
BOOT = ['#060404', '#1a1410', '#2c2218', '#3e3022', '#54402e']
BEARD = ['#3a3630', '#8c867c', '#b4aea2', '#dcd6c8', '#f2eee4']
HAT = ['#4a2a08', '#a86c18', '#d49a2a', '#efc050', '#fde08a']
ROPE = ['#2c1a0c', '#80542c', '#a87a44', '#cca468']
for x0, x1 in ((9, 17.6), (21.6, 30.2)):
    i = P.add(P.poly([(x0, 45.5), (x1, 45.5), (x1 - 0.3, 53.6), (x0 + 0.3, 53.6)]), TROU, outline=OUT, tex=0.14)
    P.paint(i, [((x0 + x1) / 2 + 1, 47), ((x0 + x1) / 2 + 1.2, 53)], 0.5, -1)
    P.paint(i, [(x0 + 1, 50), (x0 + 3, 51)], 0.5, -1)
P.add(P.blob([(8, 53.2), (16.6, 53.2), (16.8, 57.6), (7, 57.8), (6.6, 55.6)]), BOOT, outline=OUT, round=1.2)
P.add(P.blob([(22.6, 53.2), (31.2, 53.2), (32.6, 55.6), (32.2, 57.8), (22.8, 57.6)]), BOOT, outline=OUT, round=1.2)
# jumper body, a little narrower than Dad's (an older, leaner man)
t = P.add(P.blob([(12.5, 14.4), (19.5, 13.8), (26.5, 14.4), (30, 17), (29.8, 28), (29.2, 34), (29.8, 45.8), (9.2, 45.8), (9.8, 34), (9.2, 28), (9, 17)]), KNIT, outline=OUT, tex=0.12, grain=0.8, flow=1.57, contrast=1.35)
# cable knit: three cables down the front, each a zigzag of light and dark pixels
cables = []
for cx in (14.5, 19.5, 24.5):
    for y in range(19, 41, 2):
        cables.append((cx, y))
P.paint(t, [(13, 41), (19.5, 40.4), (26, 41)], 0.6, -1)                  # bunching at the waist
P.paint(t, [(11, 30), (12.5, 39)], 0.6, -1); P.paint(t, [(28, 29), (27, 38)], 0.6, -1)
P.paint(t, [(14.5, 15.6), (19.5, 18), (24.5, 15.6)], 0.8, -1)
hem = P.add(P.poly([(9.4, 41.6), (29.6, 41.6), (29.8, 45.8), (9.2, 45.8)]), KNIT, outline=OUT, tex=0, bias=-0.08)
for x in range(10, 30, 2):
    P.paint(hem, [(x, 42), (x, 45.6)], 0.35, +1)
for side in (-1, 1):
    X = lambda x: 19.5 + side * (x - 19.5)
    sl = P.add(P.blob([(X(10.8), 14.6), (X(7.4), 16.2), (X(4.4), 20.5), (X(2.6), 27), (X(2.4), 36.2), (X(8.6), 36.2), (X(9), 27), (X(10.6), 18)]), KNIT, outline=OUT, tex=0.10, grain=0.8, flow=1.4)
    P.paint(sl, [(X(5.6), 18.5), (X(4.2), 26)], 0.5, -1)
    P.paint(sl, [(X(3), 29.5), (X(7.6), 31)], 0.5, -1)                # elbow crease
    if side > 0:
        pa = P.add(P.ell(X(5.4), 27.4, 2.4, 2.2), ['#140c06', '#4a3424', '#5e4430', '#765838'], outline=OUT, tex=0.05)   # leather elbow patch
        P.speck(pa, [(X(4), 26), (X(7), 26), (X(4), 29), (X(7), 29)], '#a68a5a')
    cu = P.add(P.blob([(X(2.2), 34.4), (X(8.8), 34.4), (X(8.8), 37.6), (X(2.2), 37.6)]), KNIT, outline=OUT, tex=0, bias=-0.06)
    for x in (3, 5, 7):
        P.paint(cu, [(X(x), 34.8), (X(x), 37.2)], 0.3, +1)
    hd = P.add(P.blob([(X(1.8), 37.4), (X(8.6), 37.4), (X(9.4), 39.8), (X(8.8), 42.8), (X(6), 43.8), (X(2.8), 43.4), (X(1.4), 41)]), SKIN, outline=OUT, tex=0.06, round=2.4, contrast=1.2)
    for fx in (3.4, 5.2, 7.0):
        P.paint(hd, [(X(fx), 41.2), (X(fx), 43.4)], 0.3, -1)
    P.paint(hd, [(X(8.2), 38.4), (X(8.8), 40.6)], 0.4, -1)
# coil of rope over the right shoulder, braided
ring = P.ell(26, 27.5, 5.4, 8) & ~P.ell(26, 27.5, 3.2, 5.6)
r = P.add(ring, ROPE, outline=OUT, tex=0.05)
for k in range(18):
    a = k / 18 * 2 * math.pi
    x, y = 26 + 4.3 * math.cos(a), 27.5 + 6.8 * math.sin(a)
    P.paint(r, [(x - 0.8, y - 0.6), (x + 0.6, y + 0.8)], 0.35, -1)
# head: white hair at the sides, hat crown and drooping brim; face drawn by hand
hm = P.add(P.blob([(12.4, 7), (19.5, 5), (27, 7), (27.6, 12.5), (25.5, 15.6), (19.5, 16.6), (13.5, 15.6), (11.6, 12.5)]), BEARD, outline=OUT, tex=0.25, flow=1.5, round=1.2)
cr = P.add(P.blob([(13.6, 5.6), (14.6, 1.6), (19.5, 0.4), (24.4, 1.6), (25.4, 5.6)]), HAT, outline=OUT, round=1.6, tex=0.06)
P.paint(cr, [(14, 4.4), (19.5, 4.9), (25, 4.4)], 0.6, -2)                 # hat band
P.paint(cr, [(16, 1.6), (17, 3.6)], 0.4, +1)
br = P.add(P.blob([(8.6, 5.6), (14.5, 4.4), (19.5, 4), (24.5, 4.4), (30.4, 5.6), (33, 8.6), (31.8, 10), (27, 7.6), (19.5, 7.2), (12, 7.6), (7.2, 10), (6, 8.6)]), HAT, outline=OUT, round=1.3, tex=0.05, bias=0.05)
P.paint(br, [(9.5, 7.4), (19.5, 6.4), (29.5, 7.4)], 0.5, -1)
img = P.render()
pp = img.load()
own = P.own
for cx, y in cables:   # zigzag cables: light on the lit side, dark on the other
    for dx, c in ((-1, '#5c88b4'), (0, '#4a74a2'), (1, '#1a2c4c')):
        x = int(cx + dx + (1 if y % 4 == 1 else 0))
        if own[y, x] == t:
            pp[x, y] = tuple(int(v) for v in hexc(c)) + (255,)
        if own[y + 1, x] == t and dx == 0:
            pp[x, y + 1] = tuple(int(v) for v in hexc('#26426a')) + (255,)
FACE = [  # x 12..27, rows 7..16; 1-4 beard dark->light (white), a-d skin, w white, k ink, e brow grey, l lip
    ".4bccdddddcbb4..",   # 7 under the brim: shadowed forehead
    "4beeecddddceeeb4",   # 8 bushy white brows
    "abcwkcbddbckwcba",   # 9 eyes
    "abcddcbddbcdccba",   # 10 nose bridge
    "1bcdccbbbbccdcb1",   # 11 nose, ruddy cheeks
    "24433344443334421",  # 12 moustache
    "234433llll3344321",  # 13 lip
    ".23444433444332..",  # 14 beard
    "..233444444332...",  # 15
    "...1223443221....",  # 16
]
key = {'1': '#3a3630', '2': '#8c867c', '3': '#b4aea2', '4': '#e6e2d8', 'a': '#6c3c28', 'b': '#a16850', 'c': '#c98466',
       'd': '#eeb08d', 'w': '#ece6cd', 'k': '#0b0905', 'e': '#dcd6c8', 'l': '#8a5a48'}
put_grid(img, 12, 7, [r[:16] for r in FACE], key)
for (x, y) in [(14, 11), (25, 11)]:
    put_grid(img, x, y, ["r"], {'r': '#d9806a'})
img = snap_palette(img)          # people and props go on the master palette (STYLE.md rule 4)
img.save(os.path.join(OUTDIR, 'char_ned.png'))
compare([neighbour('artpx/char_dad.png'), img, neighbour('artpx/char_hattie.png'), neighbour('artpx/char_sowerby.png')], k=6, path=os.path.join(OUTDIR, 'cmp_ned.png'))
