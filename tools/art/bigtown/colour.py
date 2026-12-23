import sys, numpy as np
from PIL import Image
from skimage import color
from scipy.ndimage import gaussian_filter
sat = float(sys.argv[1]) if len(sys.argv) > 1 else 0.8
lmix = float(sys.argv[2]) if len(sys.argv) > 2 else 0.25
src = sys.argv[3] if len(sys.argv) > 3 else "assembled_raw.png"
out_p = sys.argv[4] if len(sys.argv) > 4 else "assembled_col.png"
e = np.asarray(Image.open(src).convert("RGB"), dtype=np.float64) / 255
H, W = e.shape[:2]
o = Image.open("/home/claude/elementals-unbound/artpx/map_ford_big.png").convert("RGB").crop((0, 0, W//3, H//3)).resize((W, H), Image.NEAREST)
o = np.asarray(o, dtype=np.float64) / 255
le = color.rgb2lab(e); lo = color.rgb2lab(o)
ab = np.stack([gaussian_filter(lo[..., i], 1.0) for i in (1, 2)], -1) * sat
L = le[..., 0] * (1 - lmix) + lo[..., 0] * lmix
rgb = color.lab2rgb(np.dstack([L, ab]))
Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(out_p)
