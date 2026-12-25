"""Card art post-process (Game Dev): every cardart/<id>.png from Retro Diffusion is cut to at most 32 colours with no dithering
and saved as an optimised palette PNG (about 3.5 KB each), so 725 pictures stay near 2.5 MB in the page.
    python3 tools/art/cards/post.py            # all files
    python3 tools/art/cards/post.py ember_imp  # one card"""
import os, sys
from PIL import Image
d = os.path.join(os.path.dirname(__file__), '..', '..', '..', 'cardart')
names = sys.argv[1:] or [f[:-4] for f in os.listdir(d) if f.endswith('.png')]
for n in names:
    p = os.path.join(d, n + '.png'); im = Image.open(p)
    if im.mode == 'P' and im.info.get('eu_post'): continue
    im = im.convert('RGB')
    if im.size != (160, 96): im = im.resize((160, 96), Image.NEAREST)
    q = im.quantize(32, method=Image.MEDIANCUT, dither=Image.NONE)
    from PIL import PngImagePlugin
    meta = PngImagePlugin.PngInfo(); meta.add_text('eu_post', '1')
    q.save(p, 'PNG', optimize=True, pnginfo=meta)
print('ok', len(names))
