#!/usr/bin/env python3
"""Normalise a generated image to the locked style's master palette (artpx/STYLE.md, pipeline step 3).

    python3 tools/art/normalise.py IN.png OUT.png [--white-bg] [--sprite] [--no-trim]
    python3 tools/art/normalise.py --audit [--json FILE]

One image:
  - alpha below 128 becomes fully transparent, the rest fully opaque (no soft edges in pixel art);
  - --white-bg first flood-fills near-white background from the edges (RD's "plain white background"
    when remove_bg wasn't used; never used remove_bg on white-walled buildings, see tools/art/kit/README.md);
  - every opaque pixel goes to the nearest artpx/palette.png colour in CIE Lab, with no dithering;
  - empty rows and columns are trimmed (unless --no-trim) and the result is saved as a palette PNG;
  - --sprite also checks the one-pixel outline (STYLE.md rule 2): the share of edge pixels (opaque, next
    to transparency) that are dark. It warns below 70%; it never draws an outline itself.

--audit reports, for every image in artpx/, how far it sits from the palette: the mean colour distance
(Delta E 1976) of its opaque pixels to their nearest palette colour, and the share of pixels more than
10 away (a visible shift). It changes nothing. Images marked "off" are the ones to redo or normalise.
"""
import glob, json, os, sys
from collections import deque
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
from palette import ART, OUT as PALETTE, ROOT, to_lab  # noqa: E402

OFF_MEAN, OFF_SHARE = 6.0, 0.15      # an image is "off" past either


def load_palette():
    p = np.array(Image.open(PALETTE).convert("RGB")).reshape(-1, 3)
    return p, to_lab(p)


def nearest(rgb, pal_lab):
    lab = to_lab(rgb)
    d = ((lab[:, None, :] - pal_lab[None]) ** 2).sum(-1)
    i = d.argmin(1)
    return i, np.sqrt(d[np.arange(len(i)), i])


def white_bg(a):
    H, W = a.shape[:2]
    bg = np.zeros((H, W), bool)
    white = (a[..., :3].min(-1) > 226) | (a[..., 3] < 20)
    q = deque([(y, x) for y in range(H) for x in (0, W - 1)] + [(y, x) for x in range(W) for y in (0, H - 1)])
    while q:
        y, x = q.popleft()
        if y < 0 or x < 0 or y >= H or x >= W or bg[y, x] or not white[y, x]:
            continue
        bg[y, x] = True
        q.extend([(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)])
    a[bg, 3] = 0


def outline_share(a):
    op = a[..., 3] > 0
    pad = np.pad(op, 1)
    edge = op & ~(pad[:-2, 1:-1] & pad[2:, 1:-1] & pad[1:-1, :-2] & pad[1:-1, 2:])
    if not edge.any():
        return 1.0
    L = to_lab(a[edge][:, :3])[:, 0]
    return float((L < 35).mean())


def normalise(src, dst, white=False, sprite=False, trim=True):
    pal, pal_lab = load_palette()
    a = np.array(Image.open(src).convert("RGBA"))
    if white:
        white_bg(a)
    a[..., 3] = np.where(a[..., 3] >= 128, 255, 0)
    op = a[..., 3] > 0
    idx, dist = nearest(a[op][:, :3], pal_lab)
    a[op, :3] = pal[idx]
    if trim and op.any():
        ys, xs = np.where(op)
        a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    # palette PNG: index 0 is transparent, then the palette colours actually used
    used = sorted(set(map(tuple, a[a[..., 3] > 0][:, :3].tolist())))
    lut = {c: i + 1 for i, c in enumerate(used)}
    ind = np.zeros(a.shape[:2], np.uint8)
    for (y, x) in zip(*np.where(a[..., 3] > 0)):
        ind[y, x] = lut[tuple(a[y, x, :3].tolist())]
    out = Image.fromarray(ind, "P")
    out.putpalette([0, 0, 0] + [v for c in used for v in c])
    out.info["transparency"] = 0
    out.save(dst, optimize=True, transparency=0)
    msg = f"{os.path.basename(dst)}: {a.shape[1]}x{a.shape[0]}, {len(used)} colours, mean shift {dist.mean():.1f}"
    if sprite:
        s = outline_share(a)
        msg += f", outline {s:.0%}" + ("  WARNING: outline below 70% dark (STYLE.md rule 2)" if s < 0.7 else "")
    print(msg)


def audit(json_path=None):
    _, pal_lab = load_palette()
    rows = []
    for f in sorted(glob.glob(os.path.join(ART, "*.png"))):
        name = os.path.basename(f)
        if name == "palette.png":
            continue
        a = np.array(Image.open(f).convert("RGBA")).reshape(-1, 4)
        px = a[a[:, 3] >= 128, :3]
        if not len(px):
            continue
        cols, n = np.unique(px, axis=0, return_counts=True)
        _, d = nearest(cols, pal_lab)
        mean = float((d * n).sum() / n.sum())
        share = float(n[d > 10].sum() / n.sum())
        rows.append({"file": name, "mean": round(mean, 2), "over10": round(share, 3),
                     "off": mean > OFF_MEAN or share > OFF_SHARE})
    rows.sort(key=lambda r: -r["mean"])
    off = [r for r in rows if r["off"]]
    print(f"{len(rows)} images; {len(off)} off-palette (mean shift > {OFF_MEAN} or > {OFF_SHARE:.0%} of pixels shift > 10)")
    for r in rows:
        print(f"  {'OFF ' if r['off'] else '    '}{r['file']:<24} mean {r['mean']:5.1f}  over10 {r['over10']:6.1%}")
    if json_path:
        json.dump(rows, open(json_path, "w"), indent=1)


def main(argv):
    if "--audit" in argv:
        audit(argv[argv.index("--json") + 1] if "--json" in argv else None)
        return
    files = [a for a in argv if not a.startswith("--")]
    if len(files) != 2:
        print(__doc__)
        sys.exit(2)
    normalise(files[0], files[1], white="--white-bg" in argv, sprite="--sprite" in argv, trim="--no-trim" not in argv)


if __name__ == "__main__":
    main(sys.argv[1:])
