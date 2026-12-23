import sys
from PIL import Image
import numpy as np
S = int(__import__("os").environ.get("OV", "40"))
def join(parts, W=984, H=536):
    """parts: dict name -> (path, x0, y0). Feathered blend across overlaps (linear ramp)."""
    acc = np.zeros((H, W, 3)); wsum = np.zeros((H, W, 1))
    for path, x0, y0 in parts.values():
        im = np.asarray(Image.open(path).convert("RGB"), dtype=float)
        h, w = im.shape[:2]
        wx = np.ones(w); wy = np.ones(h)
        if x0 > 0: wx[:S] = np.linspace(0.02, 1, S)
        if x0 + w < W: wx[-S:] = np.linspace(1, 0.02, S)
        if y0 > 0: wy[:S] = np.linspace(0.02, 1, S)
        if y0 + h < H: wy[-S:] = np.linspace(1, 0.02, S)
        wt = (wy[:, None] * wx[None, :])[..., None]
        acc[y0:y0+h, x0:x0+w] += im * wt; wsum[y0:y0+h, x0:x0+w] += wt
    out = (acc / np.maximum(wsum, 1e-6)).clip(0, 255).astype("uint8")
    return Image.fromarray(out)
if __name__ == "__main__":
    import json; parts = json.loads(sys.argv[1]); W, H = int(sys.argv[2]), int(sys.argv[3])
    join({k: tuple(v) for k, v in parts.items()}, W, H).save(sys.argv[4])
