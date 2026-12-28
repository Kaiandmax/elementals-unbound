"""Like-for-like redraw of char_dad (the miller): the adult-man template and a hand-placed bearded face. python3 dad.py OUTDIR"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else '.'
from pxkit import *
P = Painter(40, 58, seed=4)
OUT = '#040201'
SKIN = ['#3c1e12', '#a16850', '#c98466', '#eeb08d']
SHIRT = ['#141a0e', '#3e4a30', '#58663f', '#6b7552', '#7f8a62']
APRON = ['#3a3228', '#ac9a87', '#c9bea5', '#dad1b7', '#ece6cd']
TROU = ['#100c08', '#2a2018', '#3a2a20', '#4c3f2f']
BOOT = ['#060404', '#1a1410', '#2c2218', '#3e3022', '#54402e']
HAIR = ['#0b0905', '#201812', '#3a2a20', '#4c3f2f', '#6c5040']
# legs, boots (Dad's runs: legs 8-17 / 22-31 rows 47-53, boots 6-15 / 24-33 rows 53-57)
for x0, x1 in ((8.2, 17.6), (21.6, 31)):
    i = P.add(P.poly([(x0, 46.5), (x1, 46.5), (x1 - 0.2, 53.6), (x0 + 0.3, 53.6)]), TROU, outline=OUT, tex=0.14)
    P.paint(i, [((x0 + x1) / 2 + 1, 48), ((x0 + x1) / 2 + 1.2, 53)], 0.5, -1)
P.add(P.blob([(7.2, 53.2), (16, 53.2), (16.2, 57.6), (6.2, 57.8), (5.8, 55.6)]), BOOT, outline=OUT, round=1.2)
P.add(P.blob([(23.2, 53.2), (32, 53.2), (33.4, 55.6), (33, 57.8), (23.4, 57.6)]), BOOT, outline=OUT, round=1.2)
# torso: the shirt between the arms
t = P.add(P.blob([(12, 14), (19.5, 13.6), (27, 14), (30.6, 16), (30.6, 28), (30, 34), (30.8, 47), (8.2, 47), (9, 34), (8.4, 28), (8.4, 16)]), SHIRT, outline=OUT, tex=0.16)
P.paint(t, [(14.5, 14.6), (19.5, 16.8), (24.5, 14.6)], 0.8, -1)
# arms: sleeves from the shoulder sloping out (rows 14-28), forearms (28-37), hands (37-43)
for side in (-1, 1):
    X = lambda x: 19.5 + side * (x - 19.5)          # mirror helper: write the left arm, mirror for the right
    sl = P.add(P.blob([(X(10.5), 14), (X(7), 15.6), (X(3.6), 20), (X(1.4), 25.5), (X(1.2), 28.6), (X(8.2), 28.8), (X(9.2), 22), (X(10.8), 17)]), SHIRT, outline=OUT, tex=0.16, grain=1.1)
    P.paint(sl, [(X(1.6), 27.6), (X(8), 27.8)], 0.7, +1)
    P.paint(sl, [(X(5.5), 18.5), (X(4), 23.5)], 0.5, -1)
    fa = P.add(P.blob([(X(1.4), 28.8), (X(8), 28.8), (X(7.4), 33), (X(6.8), 37.4), (X(1.4), 37.4), (X(1), 33)]), SKIN, outline=OUT, tex=0.12, round=2.6, contrast=1.3)
    P.paint(fa, [(X(4.8), 30), (X(5.4), 36)], 0.4, -1)
    hd = P.add(P.blob([(X(0.6), 37.2), (X(7.6), 37.2), (X(8.8), 39.5), (X(8.2), 42.6), (X(5.5), 43.6), (X(2), 43.2), (X(0.4), 41)]), SKIN, outline=OUT, tex=0.08)
    for fx in (2.4, 4.2, 6.0):
        P.paint(hd, [(X(fx), 41), (X(fx), 43.3)], 0.3, -1)
    P.paint(hd, [(X(7.4), 38.4), (X(8), 40.6)], 0.4, -1)       # thumb
    P.speck(fa, [(X(x), y) for x, y in [(3, 31), (4, 31), (3, 32), (5, 35), (6, 35), (2, 34)]], '#e3d8c4')   # flour on the arms
    P.speck(fa, [(X(x), y) for x, y in [(4, 32), (5, 34)]], '#c9bea5')
    P.speck(sl, [(X(x), y) for x, y in [(4, 18), (5, 18), (4, 19), (6, 24), (2, 24), (3, 25), (7, 21), (5, 26)]], '#c9bea5')
    P.speck(sl, [(X(x), y) for x, y in [(4, 19), (6, 25), (3, 24)]], '#ece6cd')
# apron: bib and skirt
ap = P.add(P.blob([(14.2, 17.5), (24.8, 17.5), (25.4, 24), (29, 28.6), (29.4, 47), (9.6, 47), (10, 28.6), (13.6, 24)]), APRON, outline=OUT, tex=0.06, grain=1.6, bias=0.06, contrast=1.1)
for x0, y0, x1, y1 in [(15, 31, 14.4, 46), (20, 32, 20.4, 46.5), (25, 31, 25.6, 45.5)]:
    P.paint(ap, [(x0, y0), (x1, y1)], 0.5, -1)
P.paint(ap, [(11, 29.2), (28, 29.2)], 0.6, -1)
P.paint(ap, [(16.6, 31.5), (16.8, 45)], 0.35, +1); P.paint(ap, [(22, 32), (22.2, 45)], 0.35, +1)

for (x, y) in [(16.5, 12.4), (22.5, 12.4)]:
    P.add(P.taper([(x, y + 1.5), (x + (0.4 if x > 19.5 else -0.4), y + 5.6)], 1.6, 1.6), APRON, outline=OUT, tex=0)
P.speck(t, [(13, 15), (14, 15), (26, 15), (27, 21), (11, 33), (28, 36), (10, 40)], '#c9bea5')
# head: hair mass only (the face is hand-drawn below, as pixel artists do at this size)
hm = P.add(P.blob([(12.2, 6), (13.4, 2.4), (17, 0.6), (21.5, 0.4), (25.6, 2.4), (27.6, 6.5), (27.6, 12.5), (25.5, 15.2), (19.5, 16), (13.5, 15.2), (11.6, 12.5)]), HAIR, outline=OUT, tex=0.25, flow=1.45, round=1.3)
for x0 in (14.5, 17.5, 21.5, 24.5):
    P.paint(hm, [(x0, 1.5), (x0 + 0.6, 4.2)], 0.4, +1)
img = P.render()
# face by hand: heavy brows, eyes (white + dark), nose shadow, mouth in the beard
# face template (x 12..27, rows 3..15). 1-4 hair dark->light, a-d skin dark->light, w eye white, k ink, l lip
FACE = [
    "..32123232123...",   # 3 fringe
    ".21dddcddddd12..",   # 4
    ".1cdddddddddc1..",   # 5
    "21cddddddddddc12",   # 6
    "1ckkkcddddckkkb1",   # 7 brows, angled down to the nose
    "a1cwkcbddbckwc1a",   # 8 eyes: white outside, pupil inside
    "abccddcbdcddcbba",   # 9 nose bridge, cheeks
    "1bcddccbbcddccb1",   # 10 nose tip shadow
    "1b2223222232221.",   # 11 moustache
    "112232llll23211.",   # 12 lips in the beard
    ".1122223322221..",   # 13
    "..11223322211...",   # 14
    "...111122111....",   # 15
]
key = {'1': '#0b0905', '2': '#3a2a20', '3': '#4c3f2f', '4': '#6c5040',
       'a': '#6c3c28', 'b': '#a16850', 'c': '#c98466', 'd': '#eeb08d', 'w': '#ece6cd', 'k': '#0b0905', 'l': '#8a5a48'}
put_grid(img, 12, 3, FACE, key)
img = snap_palette(img)          # people and props go on the master palette (STYLE.md rule 4)
img.save(os.path.join(OUTDIR, 'char_dad_code.png'))
compare([neighbour('artpx/char_dad.png'), img], k=7, path=os.path.join(OUTDIR, 'cmp_dad.png'))
