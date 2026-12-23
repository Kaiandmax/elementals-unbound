import json, sys, numpy as np
from PIL import Image
g = json.load(open("grid.json")); C = g["C"]; K = 3
NW, NH = 907, 459
W, H = NW*K, NH*K
acc = np.zeros((H, W, 3)); wsum = np.zeros((H, W, 1))
have = []
for c in g["chunks"]:
    try: im = Image.open(f"out_{c['name']}.png").convert("RGB")
    except FileNotFoundError: continue
    have.append(c["name"])
    a = np.asarray(im, dtype=np.float64)
    h, w = a.shape[:2]
    # feather weights: ramp over the overlap at interior edges
    ov = 14*K
    wy = np.ones(h); wx = np.ones(w)
    r = np.linspace(0, 1, ov+2)[1:-1]
    if c["y"] > 0: wy[:ov] = r
    if c["y"] + C < NH: wy[-ov:] = r[::-1]
    if c["x"] > 0: wx[:ov] = r
    if c["x"] + C < NW: wx[-ov:] = r[::-1]
    wgt = (wy[:, None] * wx[None, :])[..., None]
    y0, x0 = c["y"]*K, c["x"]*K
    acc[y0:y0+h, x0:x0+w] += a * wgt; wsum[y0:y0+h, x0:x0+w] += wgt
out = np.where(wsum > 0, acc / np.maximum(wsum, 1e-9), 0)
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save("assembled_raw.png")
print("chunks:", have)
