"""Card-picture backdrops in the RD card style (cardart/*.png, 160x96, at most 32 colours).

Measured from the painted cards: skies are 2-4 FLAT bands with stepped (not smooth) edges; clouds are flat
shapes in 2-3 tones lit from one side; hills are 2-3 flat bands with a lit crest line; the subject is the
only thing with a dark outline and fine detail. So a card = flat backdrop layers + one Painter subject."""
import math
import numpy as np
from PIL import Image
from pxkit import Painter, hexc

W, H = 160, 96


class Card:
    def __init__(self, seed=1):
        self.img = np.zeros((H, W, 3))
        self.rng = np.random.default_rng(seed)
        self.yy, self.xx = np.mgrid[0:H, 0:W].astype(float)

    def sky(self, bands, wave=1.2, freq=0.06):
        """bands: [(hex, y_bottom), ...] from the top; edges wobble a little, like RD's stepped skies."""
        for c, yb in reversed(bands):
            edge = yb + wave * np.sin(self.xx[0] * freq + yb) + 0.6 * np.sin(self.xx[0] * freq * 2.7 + 1.3 * yb)
            self.img[self.yy < edge[None, :]] = hexc(c)
        return self

    def glow(self, x, y, r, c, rings=3):
        """A sun or moon with stepped rings (no gradient)."""
        d = np.hypot(self.xx - x, self.yy - y)
        cc = hexc(c)
        for i in range(rings, 0, -1):
            m = d < r * (1 + 0.45 * i)
            self.img[m] = self.img[m] * 0.55 + cc * 0.45
        self.img[d < r] = cc
        return self

    def cloud(self, cx, cy, n, tones, sc=1.0, seed=0):
        """Flat puffy cloud: tones = [shadow, mid, light]; flat bottom; lit from the top left."""
        r = np.random.default_rng(seed)
        m = np.zeros((H, W), bool); puffs = []
        for k in range(n):
            px = cx + (k - (n - 1) / 2) * 5.2 * sc + r.uniform(-1, 1)
            py = cy - (3.5 if 0 < k < n - 1 else 0.8) * sc - r.uniform(0, 2.5) * sc
            rr = r.uniform(4.2, 6.5) * sc
            puffs.append((px, py, rr))
            m |= (np.hypot((self.xx - px) / 1.2, self.yy - py) < rr)
        m &= self.yy < cy + 2.5 * sc
        lit = np.zeros((H, W), bool)
        for px, py, rr in puffs:
            lit |= np.hypot((self.xx - px + 1.6 * sc) / 1.2, self.yy - py + 1.6 * sc) < rr * 0.82
        self.img[m] = hexc(tones[0])
        mid = m & (self.yy < cy + 0.5 * sc)
        self.img[mid] = hexc(tones[1])
        self.img[m & lit] = hexc(tones[2])
        return self

    def hills(self, base, amp, freq, phase, tones, crest=None, steps=6):
        """A range of hills in flat bands (tones top->bottom), with a 1-px lit crest."""
        top = base - amp * (0.6 * np.sin(self.xx[0] * freq + phase) + 0.4 * np.sin(self.xx[0] * freq * 2.3 + phase * 1.7))
        d = self.yy - top[None, :]
        m = d >= 0
        for i, c in enumerate(tones):
            self.img[m & (d >= i * steps)] = hexc(c)
        if crest:
            self.img[m & (d < 1.2)] = hexc(crest)
        return top

    def streaks(self, lines, c='#ffffff', alpha=0.75):
        for (x0, y0, L, ph) in lines:
            for i in range(L):
                x = x0 + i; y = int(round(y0 + 2.5 * math.sin(i / 9 + ph)))
                if 0 <= x < W and 0 <= y < H and (i // 6) % 3 != 2:
                    self.img[y, x] = self.img[y, x] * (1 - alpha) + hexc(c) * alpha
        return self

    def subject(self, rgba):
        a = np.array(rgba).astype(float); m = a[..., 3] > 0
        self.img[m] = a[m, :3]
        self.sub = m
        return self

    def save(self, path, ncol=32, sub_col=16):
        """At most ncol colours: the backdrop and the subject are cut separately, so small subject colours
        (a beak, an eye) are never lost to the sky."""
        img = np.clip(self.img, 0, 255).astype(np.uint8)
        sub = getattr(self, 'sub', np.zeros((H, W), bool))
        out = img.copy()
        for msk, n in ((~sub, ncol - sub_col), (sub, sub_col)):
            if msk.any():
                src = np.where(msk[..., None], img, img[msk][0]).astype(np.uint8)
                q = np.array(Image.fromarray(src).quantize(n, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB'))
                out[msk] = q[msk]
        im = Image.fromarray(out).quantize(ncol, method=Image.MEDIANCUT, dither=Image.NONE)
        from PIL import PngImagePlugin
        meta = PngImagePlugin.PngInfo(); meta.add_text('eu_post', '1')   # tools/art/cards/post.py leaves it alone
        im.save(path, 'PNG', optimize=True, pnginfo=meta)
        return im
