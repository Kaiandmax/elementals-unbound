"""pxkit: paint-then-pixelate, with per-material tone banding (the Retro Diffusion look).

What the RD sprites have (measured with metrics.py): 16-23 colours, each material in 4-5 tones,
neighbouring pixels that differ a lot (mean dL 25-30), and 30-45% of the interior in tiny 1-3 px clusters
(brush dabs, folds, specks). Smooth gradients read as "plastic"; this kit avoids them:

  1. Shapes are drawn at S x size (smooth curves), lit by a height field (top-left light).
  2. Light is averaged down to native pixels PER PART, then a low-frequency brush noise is added,
     then it is cut into the part's 4-5 tones (no in-between colours).
  3. Strokes paint folds (dark), creases and highlights (light) into a part, in tone units.
  4. Pixels on a part's lit edge get one tone up (rim catch), like the RD sprites' edge highlights.
  5. Dark lines where one part overlaps another; a one-pixel outline round the whole thing.
  6. Hand pixels last (eyes, buttons, glints).
Ramps can be written by hand or made from one colour by ramp(), which shifts hue: shadows move toward
red/purple, highlights toward yellow, like hand-made pixel art."""
import math
import os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

def _find_repo():
    # the game repo: $EU_REPO, else the clone this file sits in (tools/art/codepx), else the current folder
    for c in (os.environ.get('EU_REPO'), os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'), os.getcwd()):
        if c and os.path.exists(os.path.join(c, 'artpx', 'palette.png')):
            return os.path.abspath(c)
    return os.getcwd()


REPO = _find_repo()


def hexc(h):
    if not isinstance(h, str):
        return np.array(h, float)
    h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float)


def tohex(c):
    c = np.clip(np.round(c), 0, 255).astype(int); return '#%02x%02x%02x' % tuple(c)


# ---- OKLab, for hue-shifted ramps ----
def _lin(c):
    c = c / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def _gam(c):
    c = np.clip(c, 0, 1); return 255 * np.where(c <= 0.0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - 0.055)


def rgb2ok(c):
    r, g, b = _lin(np.asarray(c, float))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    return np.array([0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
                     1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
                     0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s])


def ok2rgb(o):
    L, a, b = o
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return _gam(np.array([4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                          -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                          -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s]))


def ramp(base, n=5, dark=0.30, light=0.16, hue=22, sat=1.0):
    """n tones from one colour, darkest first: shadows hue-shift toward red/purple (+hue deg at the dark end),
    highlights toward yellow, chroma highest in the middle. Tone 0 is the line colour."""
    L, a, b = rgb2ok(hexc(base))
    C, h = math.hypot(a, b), math.atan2(b, a)
    out = []
    for i in range(n):
        t = i / (n - 1)                      # 0 dark .. 1 light
        mid = (n - 2) / (n - 1)              # the base sits one below the top
        if t <= mid:
            u = t / mid; Li = L - dark * (1 - u) ** 1.15; hi = h + math.radians(hue) * (1 - u); Ci = C * (0.75 + 0.25 * u) * sat
        else:
            u = (t - mid) / (1 - mid); Li = L + light * u; hi = h - math.radians(hue * 0.6) * u; Ci = C * (1 - 0.35 * u) * sat
        out.append(tohex(ok2rgb([max(0.05, Li), Ci * math.cos(hi), Ci * math.sin(hi)])))
    return out


def catmull(pts, closed=False, n=10):
    P = list(pts)
    P = ([P[-1]] + P + [P[0], P[1]]) if closed else ([P[0]] + P + [P[-1]])
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    if not closed:
        out.append(P[-2])
    return out


class Painter:
    def __init__(self, w, h, S=8, light=(-0.55, -0.65, 0.52), seed=1):
        self.w, self.h, self.S = w, h, S
        self.W, self.H = w * S, h * S
        L = np.array(light, float); self.L = L / np.linalg.norm(L)
        self.parts, self.hand = [], []
        self.rng = np.random.default_rng(seed)

    # ---- shapes, in native pixel coordinates ----
    def _m(self):
        return Image.new('L', (self.W, self.H), 0)

    def ell(self, cx, cy, rx, ry, rot=0.0):
        if rot:
            return self.poly([(cx + rx * math.cos(t) * math.cos(rot) - ry * math.sin(t) * math.sin(rot),
                               cy + rx * math.cos(t) * math.sin(rot) + ry * math.sin(t) * math.cos(rot)) for t in np.linspace(0, 2 * math.pi, 72)])
        m = self._m(); S = self.S
        ImageDraw.Draw(m).ellipse([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S], fill=255)
        return np.array(m) > 127

    def poly(self, pts):
        m = self._m(); S = self.S
        ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in pts], fill=255)
        return np.array(m) > 127

    def blob(self, pts):
        return self.poly(catmull(pts, closed=True))

    def stroke(self, pts, width):
        m = self._m(); S = self.S
        p = catmull(pts) if len(pts) > 2 else list(pts)
        d = ImageDraw.Draw(m)
        d.line([(x * S, y * S) for x, y in p], fill=255, width=max(1, int(round(width * S))), joint='curve')
        r = width * S / 2
        for x, y in (p[0], p[-1]):
            d.ellipse([x * S - r, y * S - r, x * S + r, y * S + r], fill=255)
        return np.array(m) > 127

    def taper(self, pts, w0, w1):
        p = catmull(pts) if len(pts) > 2 else list(pts)
        n = len(p); L, R = [], []
        for i in range(n):
            x0, y0 = p[max(0, i - 1)]; x1, y1 = p[min(n - 1, i + 1)]
            dx, dy = x1 - x0, y1 - y0; l = math.hypot(dx, dy) or 1
            nx, ny = -dy / l, dx / l; w = (w0 + (w1 - w0) * i / max(1, n - 1)) / 2
            L.append((p[i][0] + nx * w, p[i][1] + ny * w)); R.append((p[i][0] - nx * w, p[i][1] - ny * w))
        return self.poly(L + R[::-1])

    # ---- parts ----
    def add(self, mask, tones, round=2.0, bias=0.0, tex=0.10, grain=1.0, flow=None, line=True, outline='auto',
            rim=True, shadow=0.9, contrast=1.0, levels=True, name=''):
        """tones: list of hex, darkest first (tone 0 = line colour; shading uses tones 1..n-1).
        tex: brush-noise amplitude (in tone units of the 0..1 light value); grain: noise size in px;
        flow: angle (rad) to stretch the noise along (fur, wood grain, hair); shadow: how much this part
        darkens what lies under it (tones)."""
        T = np.array([hexc(c) for c in tones])
        o = None if outline is None else (T[0] * 0.45 if outline == 'auto' else hexc(outline))
        self.parts.append(dict(m=mask, T=T, round=round, bias=bias, tex=tex, grain=grain, flow=flow, line=line,
                               out=o, rim=rim, shadow=shadow, contrast=contrast, levels=levels, strokes=[], name=name))
        return len(self.parts) - 1

    def paint(self, i, pts, width=0.7, amount=-1.0):
        """Fold / crease / highlight into part i, in tone steps (-1 = one tone darker, +1 = lighter)."""
        self.parts[i]['strokes'].append((self.stroke(pts, width), amount))

    def dab(self, i, x, y, r, amount):
        self.parts[i]['strokes'].append((self.ell(x, y, r, r), amount))

    def speck(self, i, pts, c):
        """Pixels of another colour scattered on part i only (flour, moss, freckles, sparks): pts = [(x, y), ...]."""
        self.parts[i].setdefault('specks', []).extend([(int(x), int(y), hexc(c)) for x, y in pts])

    def scatter(self, i, n, c, seed=0, region=None):
        """n random specks on part i (inside region mask if given), placed after render on that part's pixels."""
        self.parts[i].setdefault('scatter', []).append((n, hexc(c), seed, region))

    def px(self, x, y, c):
        self.hand.append((int(x), int(y), hexc(c)))

    # ---- render ----
    def _noise(self, p):
        g = self.rng.standard_normal((self.h + 8, self.w + 8))
        if p['flow'] is None:
            g = ndimage.gaussian_filter(g, p['grain'])
        else:
            a = p['flow']; k = np.zeros((9, 9))
            for t in np.linspace(-4, 4, 33):
                k[int(round(4 + t * math.sin(a))), int(round(4 + t * math.cos(a)))] = 1
            g = ndimage.convolve(ndimage.gaussian_filter(g, 0.5 * p['grain']), k / k.sum())
        g = g[4:-4, 4:-4]
        return g / (g.std() + 1e-6)

    def render(self, outline=True, lines=True):
        S, w, h = self.S, self.w, self.h
        n = len(self.parts)
        cov = np.zeros((n, h, w)); val = np.zeros((n, h, w)); nrm = np.zeros((n, h, w, 2)); strk = np.zeros((n, h, w))
        for k, p in enumerate(self.parts):
            m = p['m']
            if not m.any():
                continue
            d = ndimage.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1] / S
            r = max(d.max(), 1)
            hgt = np.sqrt(np.clip(d / r, 0, 1)) * r * p['round']
            hgt = ndimage.gaussian_filter(hgt, S * 0.8)
            gy, gx = np.gradient(hgt * S)
            N = np.stack([-gx, -gy, np.ones_like(gx)], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
            lam = np.clip((N * self.L).sum(-1), 0, 1)
            v = 0.08 + 0.95 * lam ** 1.15
            st = np.zeros_like(v)
            for sm, amt in p['strokes']:
                st = np.where(sm, amt, st)
            blk = lambda A: A.reshape(h, S, w, S).mean((1, 3))
            mm = m.astype(float)
            c = blk(mm)
            cov[k] = c
            val[k] = blk(v * mm) / np.maximum(c, 1e-6)
            nrm[k, ..., 0] = blk(N[..., 0] * mm) / np.maximum(c, 1e-6)
            nrm[k, ..., 1] = blk(N[..., 1] * mm) / np.maximum(c, 1e-6)
            neg = (st < 0) & m; pos = (st > 0) & m
            fn, fp = blk(neg.astype(float)), blk(pos.astype(float))
            mn = (np.where(neg, st, 0)).reshape(h, S, w, S).min((1, 3)); mx = (np.where(pos, st, 0)).reshape(h, S, w, S).max((1, 3))
            strk[k] = np.where(fn > 0.2, mn, np.where(fp > 0.2, mx, 0))
        # which part owns each native pixel: the topmost with enough coverage
        own = -np.ones((h, w), int)
        for k in range(n):
            own[cov[k] > 0.5] = k
        op = own >= 0
        total = cov.sum(0)
        op |= (total > 0.55) & (own < 0)
        for y, x in zip(*np.nonzero(op & (own < 0))):
            own[y, x] = int(np.argmax(cov[:, y, x]))
        out = np.zeros((h, w, 4), np.uint8)
        idx = np.zeros((h, w), int)
        # cast shadows: a part darkens lower parts down-right of it (light from the top left)
        shade = np.zeros((h, w))
        for k, p in enumerate(self.parts):
            if not p['shadow']:
                continue
            mk = own == k
            sh = np.zeros((h, w), bool); sh[1:, 1:] = mk[:-1, :-1]
            sh2 = np.zeros((h, w), bool); sh2[2:, 1:] = mk[:-2, :-1]
            for s_, amt in ((sh, 1.0), (sh2, 0.5)):
                tgt = s_ & op & (own < k) & (own >= 0)
                shade[tgt] = np.maximum(shade[tgt], amt * p['shadow'])
        for k, p in enumerate(self.parts):
            mk = own == k
            if not mk.any():
                continue
            T = p['T']; nt = len(T) - 1           # shading tones 1..nt
            vv = val[k][mk]
            if p.get('levels', True) and vv.size > 8:
                lo, hi = np.percentile(vv, 6), np.percentile(vv, 94)
                base = (val[k] - lo) / max(hi - lo, 0.08) * 0.8 + 0.12        # stretch to the part's tones
            else:
                base = val[k]
            v = (base - 0.5) * p['contrast'] + 0.5 + p['bias'] + p['tex'] * self._noise(p)
            t = np.clip(v, 0, 0.999) * nt
            ti = 1 + np.floor(t).astype(int)
            ti = ti + np.round(strk[k]).astype(int) - np.round(shade).astype(int)
            if p['rim']:
                edge = mk & ~ndimage.binary_erosion(mk)
                lit = (-nrm[k, ..., 0] * 0.7 - nrm[k, ..., 1] * 0.7) > 0.35
                ti = np.where(edge & lit, ti + 1, ti)
            ti = np.clip(ti, 0, nt)
            idx[mk] = ti[mk]
            out[mk, :3] = T[ti[mk]].astype(np.uint8); out[mk, 3] = 255
        if lines:
            for y, x in zip(*np.nonzero(op)):
                k = own[y, x]
                if not self.parts[k]['line']:
                    continue
                for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < h and 0 <= xx < w and 0 <= own[yy, xx] < k:
                        T = self.parts[k]['T']; L_ = self.parts[k]['line']
                        out[y, x, :3] = (T[0] if L_ is True else hexc(L_)).astype(np.uint8)
                        break
        if outline:
            ring = ndimage.binary_dilation(op) & ~op
            for y, x in zip(*np.nonzero(ring)):
                nb = own[max(0, y - 1):y + 2, max(0, x - 1):x + 2].ravel()
                nb = [k for k in nb if k >= 0 and self.parts[k]['out'] is not None]
                if not nb:
                    continue
                k = max(set(nb), key=nb.count)
                out[y, x, :3] = np.clip(self.parts[k]['out'], 0, 255).astype(np.uint8); out[y, x, 3] = 255
        for k, p in enumerate(self.parts):
            mk = own == k
            inner = mk & ndimage.binary_erosion(mk)
            for x, y, c in p.get('specks', []):
                if 0 <= x < w and 0 <= y < h and mk[y, x]:
                    out[y, x, :3] = c.astype(np.uint8)
            for nsp, c, sd, reg in p.get('scatter', []):
                ys, xs = np.nonzero(inner if reg is None else inner & reg)
                if len(ys):
                    r = np.random.default_rng(sd)
                    for j in r.choice(len(ys), min(nsp, len(ys)), replace=False):
                        out[ys[j], xs[j], :3] = c.astype(np.uint8)
        for x, y, c in self.hand:
            if 0 <= x < w and 0 <= y < h:
                out[y, x, :3] = c.astype(np.uint8); out[y, x, 3] = 255
        self.own = own
        return Image.fromarray(out, 'RGBA').copy()


def put_grid(img, x0, y0, rows, key):
    """Stamp a small hand-drawn grid: rows of chars, key maps char -> hex ('.' = leave)."""
    p = img.load()
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch in key:
                p[x0 + i, y0 + j] = tuple(int(v) for v in hexc(key[ch])) + (255,)


def to_lab(rgb):
    c = np.asarray(rgb, float) / 255.0
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    xyz = c @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]) / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def snap_palette(im, pal=None):
    """Map every opaque pixel to the nearest master-palette colour in CIE Lab, no dither (artpx/STYLE.md rule 4)."""
    if pal is None:
        pal = os.path.join(REPO, 'artpx', 'palette.png')
        if not os.path.exists(pal):
            pal = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'palette.png')
    p = np.array(Image.open(pal).convert('RGB')).reshape(-1, 3)
    pl = to_lab(p)
    a = np.array(im.convert('RGBA'))
    op = a[..., 3] > 127
    i = ((to_lab(a[op][:, :3])[:, None] - pl[None]) ** 2).sum(-1).argmin(1)
    a[op, :3] = p[i]
    return Image.fromarray(a, 'RGBA').copy()


def up(im, k):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)


def neighbour(rel):
    """An RD piece from the repo to compare against (e.g. 'artpx/char_dad.png'), or None outside the repo."""
    p = os.path.join(REPO, rel)
    return Image.open(p) if os.path.exists(p) else None


def compare(ims, k=6, bg=(196, 208, 186), path=None):
    """Side-by-side sheet at k x (missing neighbours are skipped)."""
    ims = [i.convert('RGBA') for i in ims if i is not None]
    W = sum(i.width * k + 20 for i in ims) + 20; H = max(i.height for i in ims) * k + 40
    sh = Image.new('RGBA', (W, H), bg + (255,)); x = 20
    for i in ims:
        sh.alpha_composite(up(i, k), (x, H - 20 - i.height * k)); x += i.width * k + 20
    if path:
        sh.save(path)
    return sh
