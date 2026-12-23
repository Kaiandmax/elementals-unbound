# low-frequency lightness from the original, detail from the edit, chroma from the original
import sys, numpy as np
from PIL import Image
from skimage import color
from scipy.ndimage import gaussian_filter
sat = float(sys.argv[1]); sig = float(sys.argv[2]); out_p = sys.argv[3]
e = np.asarray(Image.open("assembled_raw.png").convert("RGB"), dtype=np.float64) / 255
H, W = e.shape[:2]
o = Image.open("/home/claude/elementals-unbound/artpx/map_ford_big.png").convert("RGB").crop((0, 0, W//3, H//3)).resize((W, H), Image.NEAREST)
o = np.asarray(o, dtype=np.float64) / 255
le = color.rgb2lab(e); lo = color.rgb2lab(o)
ab = np.stack([gaussian_filter(lo[..., i], 1.0) for i in (1, 2)], -1) * sat
L = le[..., 0] + gaussian_filter(lo[..., 0], sig) - gaussian_filter(le[..., 0], sig)
rgb = color.lab2rgb(np.dstack([np.clip(L, 0, 100), ab]))
Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8)).crop((0, 0, 2720, 1376)).save(out_p)
