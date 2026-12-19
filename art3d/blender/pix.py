import sys, numpy as np
from PIL import Image, ImageFilter
def pixelate(src, dst, w, h, colors=40, outline=True, up=4, bg=None):
    im = Image.open(src).convert("RGBA")
    sm = im.resize((w, h), Image.BOX)
    a = np.array(sm); al = a[..., 3] > 110
    a[..., 3] = np.where(al, 255, 0)
    rgb = Image.fromarray(a[..., :3]).quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    out = np.dstack([np.array(rgb), a[..., 3]])
    if outline:
        m = al.copy(); edge = np.zeros_like(m)
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            edge |= np.roll(np.roll(m, dy, 0), dx, 1)
        edge &= ~m
        out[edge] = (28, 22, 30, 255)
    img = Image.fromarray(out.astype(np.uint8), "RGBA")
    if bg is not None:
        b = Image.new("RGBA", img.size, bg); b.alpha_composite(img); img = b
    img.resize((w*up, h*up), Image.NEAREST).save(dst)
    return img
if __name__ == "__main__":
    s, d, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    pixelate(s, d, w, h, int(sys.argv[5]) if len(sys.argv) > 5 else 40, (sys.argv[6] if len(sys.argv) > 6 else "1") == "1")
