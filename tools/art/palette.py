#!/usr/bin/env python3
"""Build the master palette, artpx/palette.png (artpx/STYLE.md, rule 4).

The palette is learned from the art the designer confirmed in the locked style: the kit buildings,
the kit trees, bushes and rocks, both Wren looks and their walk cycles, Dad and the townsfolk, and
the code-drawn ground. Every image counts the same (a big building doesn't drown out a sprite), and
colours are clustered in CIE Lab so the swatches are evenly spread to the eye. A few colours are
pinned so they never get averaged away: the outline darks and the skin tones of the people.

    python3 tools/art/palette.py              # writes artpx/palette.png (8 x 6 swatches, 1 px each)
    python3 tools/art/palette.py --sheet S    # also writes a 24x preview sheet to S

Deterministic: same anchors in, same palette out. Re-run it only when the anchor list changes, and
then re-check the audit (python3 tools/art/normalise.py --audit), since every normalised image
depends on it.
"""
import glob, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", ".."))
ART = os.path.join(ROOT, "artpx")
OUT = os.path.join(ART, "palette.png")
SIZE = 48
COLS = 8

# The confirmed look (STYLE.md "The look"; decision d-1798081776000).
ANCHORS = [
    "kit_*.png", "tree_oak*.png", "tree_pine*.png", "tree_dead.png", "bush*.png", "rock*.png",
    "char_dad.png", "char_hero*.png", "walk_*.png", "char_folk*.png",
    "tex_cobble.png", "tex_grass.png", "tex_field.png",
]
# Sprites whose skin must survive clustering (pinned: the most common skin tone in each).
SKIN_FROM = ["char_dad.png", "char_hero_b.png", "char_hero.png", "char_folk1.png", "char_folk3.png"]
PER_IMAGE = 4000          # samples per image, so each image weighs the same
SEED = 7


# ---- colour maths (sRGB <-> CIE Lab, D65) ---------------------------------------------------------
def to_lab(rgb):
    c = np.asarray(rgb, float) / 255.0
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    m = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    xyz = c @ m.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def opaque_pixels(path):
    a = np.array(Image.open(path).convert("RGBA")).reshape(-1, 4)
    return a[a[:, 3] >= 128, :3]


def anchor_files():
    seen = []
    for pat in ANCHORS:
        for f in sorted(glob.glob(os.path.join(ART, pat))):
            if f not in seen:
                seen.append(f)
    return seen


def pinned_colours():
    pins = []
    for name in SKIN_FROM:
        px = opaque_pixels(os.path.join(ART, name))
        lab = to_lab(px)
        # skin: warm, mid-light, low-to-mid chroma
        skin = px[(lab[:, 0] > 55) & (lab[:, 0] < 85) & (lab[:, 1] > 8) & (lab[:, 1] < 30) & (lab[:, 2] > 12) & (lab[:, 2] < 40)]
        if len(skin):
            cols, n = np.unique(skin, axis=0, return_counts=True)
            pins.append(tuple(int(v) for v in cols[n.argmax()]))
    # outline darks: the darkest common colour across the anchors, and a warm and a cool near-black
    pins += [(38, 34, 42), (44, 30, 26), (26, 30, 44)]
    out = []
    for p in pins:
        if all(np.abs(to_lab(p) - to_lab(q)).sum() > 6 for q in out):
            out.append(p)
    return out


def build():
    rng = np.random.default_rng(SEED)
    files = anchor_files()
    samples = []
    for f in files:
        px = opaque_pixels(f)
        if len(px):
            samples.append(px[rng.integers(0, len(px), PER_IMAGE)])
    data = np.concatenate(samples).astype(float)
    lab = to_lab(data)
    pins = pinned_colours()
    k = SIZE - len(pins)
    # k-means++ seeding, then Lloyd iterations, in Lab
    cent = [lab[rng.integers(len(lab))]]
    for _ in range(k - 1):
        d = np.min(((lab[:, None, :] - np.array(cent)[None]) ** 2).sum(-1), 1)
        cent.append(lab[rng.choice(len(lab), p=d / d.sum())])
    cent = np.array(cent)
    for _ in range(40):
        lab_all = np.concatenate([cent, to_lab(pins)])
        idx = ((lab[:, None, :] - lab_all[None]) ** 2).sum(-1).argmin(1)
        new = np.array([lab[idx == i].mean(0) if (idx == i).any() else cent[i] for i in range(k)])
        if np.abs(new - cent).max() < 0.05:
            break
        cent = new
    # cluster colours as the mean sRGB of their members (keeps them real, not Lab round-trips)
    lab_all = np.concatenate([cent, to_lab(pins)])
    idx = ((lab[:, None, :] - lab_all[None]) ** 2).sum(-1).argmin(1)
    cols = [tuple(int(round(v)) for v in data[idx == i].mean(0)) for i in range(k) if (idx == i).any()]
    cols += pins
    # order: darks row first, then by hue band, light to dark inside each band
    def key(c):
        L, A, B = to_lab(c)
        ch = np.hypot(A, B)
        if L < 22:
            return (0, 0, L)
        if ch < 9:
            return (9, 0, -L)                       # greys and near-whites last
        hue = (np.degrees(np.arctan2(B, A)) + 360 - 20) % 360
        return (1 + int(hue // 45), 0, -L)
    cols = sorted(set(cols), key=key)
    return cols, files


def write(cols, path):
    rows = (len(cols) + COLS - 1) // COLS
    im = Image.new("RGB", (COLS, rows), (0, 0, 0))
    for i, c in enumerate(cols):
        im.putpixel((i % COLS, i // COLS), c)
    im.save(path, optimize=True)


def main():
    cols, files = build()
    write(cols, OUT)
    print(f"palette: {len(cols)} colours from {len(files)} anchor images -> {os.path.relpath(OUT, ROOT)}")
    if "--sheet" in sys.argv:
        s = sys.argv[sys.argv.index("--sheet") + 1]
        Image.open(OUT).resize((COLS * 24, ((len(cols) + COLS - 1) // COLS) * 24), Image.NEAREST).save(s)
        print("sheet:", s)


if __name__ == "__main__":
    main()
