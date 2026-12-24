# Contact sheet for tools/scenes/film.js: frames 4 across, each with its beat number and text. python3 contact.py <dir>
import json, os, sys, textwrap
from PIL import Image, ImageDraw
d = sys.argv[1]; beats = json.load(open(os.path.join(d, "beats.json")))
W, H, C = 360, 225, 4; cap = 40
sheet = Image.new("RGB", (W * C, (H + cap) * max(1, -(-len(beats) // C))), (16, 18, 24)); dr = ImageDraw.Draw(sheet)
for i, b in enumerate(beats):
    im = Image.open(os.path.join(d, b["f"])).convert("RGB"); im.thumbnail((W, H)); x, y = (i % C) * W, (i // C) * (H + cap)
    sheet.paste(im, (x, y)); dr.text((x + 4, y + H + 2), "\n".join(textwrap.wrap(f'{i + 1}. {b["txt"]}', 58)[:3]), fill=(230, 226, 210))
sheet.save(os.path.join(d, "contact.png")); print("contact sheet:", os.path.join(d, "contact.png"))
