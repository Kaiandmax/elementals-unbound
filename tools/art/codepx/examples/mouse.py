"""Field mouse redrawn in code (compare artpx/mon_mouse.png): a monster recipe. python3 mouse.py OUTDIR"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else '.'
from pxkit import *
P = Painter(56, 54, seed=5)
OUT = '#290901'; LN = '#a74f3a'
FUR = ['#a74f3a', '#c36235', '#e2893a', '#f3a647', '#fdcf70']
CRM = ['#a74f3a', '#e7bc89', '#f9ecbc', '#fffbe8']
PNK = ['#813a2d', '#cb615d', '#ec996d', '#f6bc9c']
kw = dict(outline=OUT, line=LN)
P.add(P.taper([(40, 48), (47, 49.5), (52.5, 46), (54, 40), (51.5, 35.5)], 3.4, 1.4), PNK, tex=0.03, **kw)
fe = P.add(P.ell(31, 9.5, 6, 6.5), FUR, round=1.0, bias=0.05, tex=0.05, **kw)
P.add(P.ell(31.6, 10.2, 4.0, 4.8), PNK, round=0.8, bias=0.1, outline=None, line=False, shadow=0, tex=0.04)
body = P.add(P.blob([(18, 26), (24, 18), (34, 16.5), (42, 21), (47, 31), (47.5, 42), (43, 49), (30, 51.5), (19, 49.5), (15.5, 40)]), FUR, tex=0.11, flow=0.9, grain=1.3, round=2.6, contrast=1.25, bias=-0.06, **kw)
for pts in [[(30, 21), (36, 22), (40, 27)], [(35, 27), (40, 30), (43, 36)], [(25, 21.5), (29, 22.5)]]:
    P.paint(body, pts, 0.8, +1)
for pts in [[(37, 24), (39, 26)], [(42, 30), (44, 33)], [(33, 22), (35, 24)]]:
    P.paint(body, pts, 0.5, -1)
hn = P.add(P.ell(37.5, 41, 9, 8.5), FUR, tex=0.11, flow=0.4, grain=1.3, contrast=1.25, bias=-0.04, **kw)
P.paint(hn, [(33, 36), (37, 34.5), (42, 36)], 0.9, +1)
P.paint(hn, [(31, 46), (35, 48), (41, 48.6)], 0.8, -1)
bel = P.add(P.blob([(19, 30), (25, 27.5), (29, 33), (29.5, 43), (25, 49.5), (18.5, 47), (16.5, 38)]), CRM, tex=0.06, flow=1.57, line=False, outline=OUT, shadow=0)
P.paint(bel, [(26.5, 36), (27.5, 45)], 0.6, -1)
P.add(P.ell(31, 50.2, 6, 2.4), PNK, tex=0.03, **kw)
P.add(P.ell(19.5, 50.3, 3, 1.8), PNK, tex=0.03, **kw)
P.add(P.ell(24.5, 50.8, 3, 1.8), PNK, tex=0.03, **kw)
P.add(P.ell(20.5, 33.5, 2.8, 2.3), PNK, round=1.2, tex=0.03, **kw)
P.add(P.ell(26, 34.5, 2.8, 2.3), PNK, round=1.2, tex=0.03, **kw)
ne = P.add(P.ell(16.5, 7.5, 5.2, 6), FUR, round=1.0, bias=0.1, tex=0.05, **kw)
P.add(P.ell(17, 8, 3.4, 4.4), PNK, round=0.8, bias=0.15, outline=None, line=False, shadow=0, tex=0.04)
hd = P.add(P.blob([(9.5, 19), (12, 13.5), (18, 10.5), (26, 11), (31, 15.5), (31.5, 22), (29, 25), (27.5, 28.6), (25, 26.8), (22.5, 29.4), (20, 27.6), (16, 28.8), (9, 25.5), (5.5, 22)]), FUR, tex=0.1, flow=0.2, grain=1.3, round=2.2, contrast=1.2, **kw)
P.paint(hd, [(15, 12.5), (21, 11.6), (27, 13.5)], 0.8, +1)
P.paint(hd, [(12, 15), (14, 13.5)], 0.6, +1)
P.paint(hd, [(23, 23), (28, 24.5)], 0.6, -1)
mz = P.add(P.blob([(5.5, 23), (10.5, 21.6), (15.5, 23.6), (17.6, 27.4), (12, 29.6), (7.2, 27.8)]), CRM, line=False, outline=OUT, shadow=0, tex=0.04, bias=0.05)
# contour lines in mid-brown, the way RD describes fur forms
for pts in [[(17.5, 20.5), (19.5, 24), (21, 27.5)], [(29, 25), (31, 29), (31.5, 33)], [(40, 23.5), (44, 27)], [(34, 31), (36.5, 33.5)]]:
    P.paint(body if pts[0][0] > 25 else hd, pts, 0.45, -4)
P.paint(hn, [(30, 38), (31.5, 35), (35, 33)], 0.45, -4)
for (x, y) in [(23, 17), (27, 16.5), (31, 19), (44, 37), (45, 41)]:
    P.paint(body, [(x, y), (x + 1.2, y + 1.2)], 0.4, +2)                 # light fur tufts
img = P.render()
put_grid(img, 12, 14, [   # eye, brow fur, cheek line, nose, mouth, whiskers (x 0..17, rows 14..27)
    "..ee..",
    ".kkkk.",
    "kkwkkk",
    "kkkkkk",
    ".kkkk.",
    "..kk..",
], {'k': '#120300', 'w': '#f5fff0', 'e': '#c36235'})
put_grid(img, 3, 20, [
    "ww......",
    "..wwpPP.",
    "wwwpPPPl",
    "...Pp.ll",
    "ww..l...",
    "..w..lll",
], {'w': '#f9ecbc', 'p': '#cb615d', 'P': '#ec996d', 'l': '#a74f3a'})
img.save(os.path.join(OUTDIR, 'mon_mouse_code.png'))
compare([neighbour('artpx/mon_mouse.png'), img, snap_palette(img)], k=6, path=os.path.join(OUTDIR, 'cmp_mouse.png'))
