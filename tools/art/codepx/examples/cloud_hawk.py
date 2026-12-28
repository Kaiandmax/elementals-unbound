"""Cloud Hawk (wind common, 3/2 Airborne, no RD picture yet): a card picture recipe. python3 cloud_hawk.py OUTDIR"""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUTDIR = sys.argv[1] if len(sys.argv) > 1 else '.'
import numpy as np
from PIL import Image
from pxkit import *
from cardkit import Card, W, H
C = Card(seed=3)
C.sky([('#4f9aa0', 22), ('#7fbdb4', 44), ('#b4dccb', 64), ('#e6f2dc', 96)])
C.glow(30, 18, 6.5, '#fffbe6', rings=2)
C.cloud(128, 36, 6, ['#9fc2bf', '#d6e9df', '#ffffff'], seed=1)
C.cloud(56, 52, 5, ['#9fc2bf', '#d6e9df', '#ffffff'], 0.9, seed=2)
C.cloud(150, 58, 3, ['#9fc2bf', '#d6e9df', '#ffffff'], 0.8, seed=3)
C.cloud(12, 62, 4, ['#9fc2bf', '#d6e9df', '#ffffff'], 0.85, seed=4)
C.hills(72, 5, 0.035, 0.5, ['#8fb9a1', '#7aa890'], crest='#acd2b8', steps=8)
C.hills(81, 6, 0.05, 2.0, ['#6aa652', '#4f8a44', '#3c703a'], crest='#94c868', steps=5)
C.hills(90, 4, 0.07, 4.0, ['#3f7a3e', '#2c5e34'], crest='#6aa652', steps=4)
C.streaks([(6, 30, 52, 0), (34, 68, 46, 1.3), (100, 76, 52, 2.2), (104, 14, 42, 0.4)])

P = Painter(W, H, S=6, seed=7)
OUT = '#101018'
WH = ['#7d8fa2', '#a4b4c2', '#c8d4dc', '#e6ecec', '#fdfdf6']
GR = ['#2a3444', '#5a6c82', '#7c90a6', '#a4b6c8', '#c8d6e2']
TIP = ['#2a2834', '#4a4858', '#646274', '#828094']
GOLD = ['#5a3008', '#c8801a', '#f0b030', '#ffe080']
def lerp(a, b, t): return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
def along(pts, t):
    seg = [math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) for i in range(len(pts) - 1)]
    d = t * sum(seg)
    for i, L in enumerate(seg):
        if d <= L or i == len(seg) - 1:
            return lerp(pts[i], pts[i + 1], min(1, d / L))
        d -= L
def wing(bone, trail, scale=1.0, far=False, nsec=10, nprim=8, spin=1.0):
    """Each feather is its own part, so the overlaps draw the dark line between feathers (the RD look).
    Drawn body-first so outer feathers overlap inner ones, primaries fanned at the tip."""
    bias = -0.08 if far else 0.0
    bone = catmull(bone, n=6); trail = catmull(trail, n=6)
    for k in range(nsec):                              # secondaries along the inner 60%
        t = (k + 0.5) / nsec * 0.6
        b0 = along(bone, t); e = along(trail, max(0, t - 0.1))     # swept back toward the body
        e = lerp(b0, e, 1.15)
        P.add(P.taper([b0, lerp(b0, e, 0.6), e], 5.4 * scale, 1.8 * scale), WH, outline=OUT, round=1.4, bias=bias - 0.02 * (k % 2), tex=0.03, shadow=0.5)
    for k in range(nprim):                             # primaries: longer, fanned, light shaft, slate tip
        t = 0.6 + k / (nprim - 1) * 0.38
        b0 = along(bone, min(0.99, t)); e = along(trail, min(1, t - 0.06))
        bx, by = along(bone, max(0, t - 0.05)); bx2, by2 = along(bone, min(1, t + 0.05))
        tx, ty = bx2 - bx, by2 - by; tl_ = math.hypot(tx, ty) or 1; tx, ty = tx / tl_, ty / tl_
        dx, dy = e[0] - b0[0], e[1] - b0[1]; dl = math.hypot(dx, dy) or 1; dx, dy = dx / dl, dy / dl
        mixw = 0.05 + 0.07 * k                       # outer primaries point more along the wing (fingers)
        ux, uy = dx * (1 - mixw) + tx * mixw, dy * (1 - mixw) + ty * mixw; ul = math.hypot(ux, uy); ux, uy = ux / ul, uy / ul
        L = (12 + 1.3 * k) * scale
        e2 = (b0[0] + ux * L, b0[1] + uy * L)
        f = P.add(P.taper([b0, lerp(b0, e2, 0.55), e2], 5.0 * scale, 1.6 * scale), WH, outline=OUT, round=1.3, bias=bias, tex=0.03, shadow=0.5)
        P.paint(f, [lerp(b0, e2, 0.15), lerp(b0, e2, 0.8)], 0.3, +1)
        P.add(P.taper([lerp(b0, e2, 0.8), e2], 3.6 * scale, 1.4 * scale) & P.taper([b0, lerp(b0, e2, 0.55), e2], 4.4 * scale, 1.4 * scale),
              TIP, outline=OUT, line=False, shadow=0, round=1.0, tex=0)
    # coverts over the feather bases, scalloped, then the leading edge
    cov = np.zeros((H * 6, W * 6), bool); sc = []
    for k in range(13):
        t = k / 12 * 0.9
        x, y = along(bone, t); e = along(trail, t)
        dx, dy = e[0] - x, e[1] - y; l = math.hypot(dx, dy) or 1
        cx_, cy_ = x + dx / l * 3.6 * scale, y + dy / l * 3.6 * scale
        cov |= P.ell(cx_, cy_, 2.7 * scale, 2.5 * scale); sc.append((cx_, cy_, dx / l, dy / l))
    cov |= P.taper([along(bone, t) for t in np.linspace(0, 0.95, 12)], 6.5 * scale, 2.6)
    c = P.add(cov, GR, outline=OUT, round=1.6, bias=bias + 0.05, shadow=0.9, tex=0.05)
    for cx_, cy_, ux, uy in sc[::2]:
        P.paint(c, [(cx_ + ux * 1.5 - uy * 1.8, cy_ + uy * 1.5 + ux * 1.8), (cx_ + ux * 2.4, cy_ + uy * 2.4), (cx_ + ux * 1.5 + uy * 1.8, cy_ + uy * 1.5 - ux * 1.8)], 0.3, -2)
    P.add(P.taper([along(bone, t) for t in np.linspace(0, 1, 12)], 3.2 * scale, 1.6), WH, outline=OUT, round=1.2, bias=bias + 0.15, tex=0, shadow=0.3)
wing([(94, 45), (112, 31), (126, 20), (140, 9)], [(98, 54), (112, 46), (124, 36), (134, 26), (142, 15)], 0.85, far=True, spin=0.6)
for k in [0, 6, 1, 5, 2, 4, 3]:                 # tail: separate feathers, outer ones first, banded
    a = math.pi * 0.47 + (k - 3) * 0.11
    L = 20 - abs(k - 3) * 1.4
    f = P.add(P.taper([(96, 56), (96 + L * 0.5 * math.cos(a), 56 + L * 0.5 * math.sin(a)), (96 + L * math.cos(a), 56 + L * math.sin(a))], 3.4, 4.2),
              WH, outline=OUT, round=1.3, bias=-0.03 * abs(k - 3), tex=0.03, shadow=0.5)
    for r in (9, 13.5, 17.5):
        if r < L - 1:
            P.paint(f, [(96 + r * math.cos(a - 0.08), 56 + r * math.sin(a - 0.08)), (96 + r * math.cos(a + 0.08), 56 + r * math.sin(a + 0.08))], 0.9, -2)
    P.paint(f, [(96 + 4 * math.cos(a), 56 + 4 * math.sin(a)), (96 + (L - 1) * math.cos(a), 56 + (L - 1) * math.sin(a))], 0.3, +1)
body = P.add(P.blob([(78, 42), (86, 39.5), (96, 43), (102, 50), (100, 58), (92, 61), (84, 58), (79, 51)]), WH, outline=OUT, round=1.8, tex=0.06)
for (x, y) in [(85, 49), (89, 52), (93, 48), (87, 56), (94, 55), (90, 45.5)]:
    P.paint(body, [(x - 1, y), (x, y + 1), (x + 1, y)], 0.4, -2)
P.add(P.blob([(87, 40), (96, 42), (101, 48), (95, 46)]), GR, outline=OUT, round=1.2)
wing([(84, 44), (64, 30), (48, 19), (28, 8)], [(86, 54), (70, 49), (55, 40), (42, 30), (32, 20), (25, 11)], 1.0, spin=-0.6)
head = P.add(P.blob([(70, 36), (73.5, 30.5), (80, 28.5), (86, 31), (88, 37), (85, 43), (77, 44), (71.5, 41)]), WH, outline=OUT, round=1.5, bias=0.1, tex=0.04)
P.paint(head, [(74, 33.5), (79, 32), (85, 33.5)], 0.8, -1)
P.paint(head, [(78, 36.5), (82, 37), (86, 39)], 0.8, -2)
beak = P.add(P.blob([(69.5, 34.2), (74, 33.2), (75.2, 37.5), (73, 40), (69.5, 41.5), (66.6, 41), (67.4, 39), (69, 38.4)]), GOLD, outline=OUT, round=1.3, bias=0.08, tex=0)
P.paint(beak, [(72.5, 34.5), (73.5, 38)], 0.6, -1)
for k in range(2):
    P.add(P.ell(87 + k * 5, 61.5, 2.4, 1.7), GOLD, outline=OUT, round=1.0, bias=0.1, tex=0)
h = P.render()
put_grid(h, 75, 33, [
    "kkkk.",
    "gyk..",
    "kkkb.",
    "kkb..",
], {'k': '#101018', 'g': '#ffe080', 'y': '#f0b030', 'b': '#4a5a6c'})
put_grid(h, 76, 35, ["w"], {'w': '#ffffff'})
C.subject(h)
out = C.save(os.path.join(OUTDIR, 'card_cloud_hawk.png'))
compare([neighbour('cardart/featherfall_hawk.png'), out], k=4, bg=(40, 40, 40), path=os.path.join(OUTDIR, 'cmp_cloud_hawk.png'))
