import sys, json, base64, io
sys.path.insert(0, "../style")
import numpy as np
from PIL import Image
from scalex import scale3x
src = Image.open("/home/claude/elementals-unbound/artpx/map_ford_big.png").convert("RGB")
NW, NH = 907, 459   # native area needed for 2720x1376 at 3x
C, OV = 168, 14
def starts(n):
    s = list(range(0, n - C + 1, C - OV))
    if s[-1] + C < n: s.append(n - C)
    return s
xs, ys = starts(NW), starts(NH)
chunks = []
for j, y in enumerate(ys):
    for i, x in enumerate(xs):
        crop = src.crop((x, y, x + C, y + C))
        q = crop.quantize(colors=16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
        up = Image.fromarray(scale3x(np.asarray(q)))
        name = f"c{j}{i}"
        crop.save(f"src_{name}.png")
        upq = up.quantize(colors=16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        upq.save(f"in_{name}.png", optimize=True)
        b = base64.b64encode(open(f"in_{name}.png", "rb").read()).decode()
        open(f"in_{name}.b64", "w").write(b)
        chunks.append({"name": name, "x": x, "y": y, "b64": len(b)})
json.dump({"xs": xs, "ys": ys, "C": C, "chunks": chunks}, open("grid.json", "w"), indent=1)
print(xs, ys); print([c["b64"] for c in chunks], sum(c["b64"] for c in chunks))
