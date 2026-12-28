"""Detail metrics (python3 tools/art/codepx/metrics.py A.png B.png ...): compare code-drawn art with the RD art it sits beside.

Detail metrics for a pixel sprite: how 'busy' and how RD-like it is.
colours: distinct opaque colours
edge:    share of silhouette-edge pixels that are dark (L < 25)
change:  share of interior 4-neighbour pairs whose colours differ (texture density)
smallc:  share of interior pixels in colour clusters of <= 3 px (fine detail / speckle)
contrast: mean |dL| between differing neighbours
hue:     mean hue shift (deg) from a material's lit tones to its shadow tones (sign: + = toward red/purple)
"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
try:
    from palette import to_lab
except ImportError:      # outside the repo: the same CIE Lab conversion
    def to_lab(rgb):
        c = np.asarray(rgb, float) / 255
        c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
        xyz = c @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]) / np.array([0.95047, 1.0, 1.08883])
        f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
        return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def m(path):
    a = np.array(Image.open(path).convert('RGBA')).astype(int)
    op = a[..., 3] > 127
    rgb = a[..., :3]
    cols = {tuple(c) for c in rgb[op]}
    lab = to_lab(rgb.reshape(-1, 3).astype(np.uint8)).reshape(a.shape[0], a.shape[1], 3)
    inner = ndimage.binary_erosion(op)
    edge = op & ~inner
    dark = lab[..., 0] < 25
    key = rgb[..., 0] * 65536 + rgb[..., 1] * 256 + rgb[..., 2]
    diff = 0; tot = 0; dl = []
    for dy, dx in ((0, 1), (1, 0)):
        A = inner[:a.shape[0] - dy, :a.shape[1] - dx] & inner[dy:, dx:]
        d = key[:a.shape[0] - dy, :a.shape[1] - dx] != key[dy:, dx:]
        diff += (A & d).sum(); tot += A.sum()
        dl += list(np.abs(lab[:a.shape[0] - dy, :a.shape[1] - dx, 0] - lab[dy:, dx:, 0])[A & d])
    small = 0
    for c in np.unique(key[inner]):
        lb, n = ndimage.label((key == c) & inner)
        sz = np.bincount(lb.ravel())[1:]
        small += sz[sz <= 3].sum()
    return dict(colours=len(cols), edge=round((edge & dark).sum() / edge.sum(), 2), change=round(diff / tot, 3),
                smallc=round(small / inner.sum(), 3), contrast=round(float(np.mean(dl)), 1), px=int(op.sum()))
if __name__ == '__main__':
    for p in sys.argv[1:]:
        print(p.split('/')[-1].ljust(26), m(p))
