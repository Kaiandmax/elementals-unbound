# Card art (Retro Diffusion)

The 725 mono-element cards get their pictures from Retro Diffusion. The designer asked for this on 2026-12-25 and chose to pay from the Creator plan: as much as this month allows now, the rest after the plan resets on 2027-01-20. A card without a painting keeps the drawn SVG from `art.js`. Confluence and fused cards always use the SVG for now.

- **Files:** `cardart/<card id>.png`, 160x96. `build.py` inlines them as `CARD_IMG`. `cardArt()` in `art.js` shows them through a blob URL with `image-rendering: pixelated`.
- **Prompts:** `node tools/art/cards/prompts.js [el|all] [rarity]` writes one JSON line per card: `{id, el, r, prompt}`. Each prompt is built from the card's name, type, keywords and text, plus one of three backdrops per element, picked by the card id.
- **Model:** `rd_lite__fantasy`, 160x96, one image per call, no reference images. Each card costs about 0.075% of a Creator month: 206 cards used about 15%.
- **Post-process:** `python3 tools/art/cards/post.py [ids]` reduces each file to at most 32 colours with no dithering and saves an optimised palette PNG of about 3.5 KB.
- **Gotcha:** names with "Sprite" in them come back as a figure on white. `prompts.js` now says "fairy spirit" and "full detailed scene", but if a card still comes back white, put the scene first ("a stormy sea at night ... filling the whole frame, and a small glowing water spirit ..."). That is how `tide_sprite`, `gust_sprite` and `wind_feather_sprite` were redone. `water_frost_sprite` was cropped from its white margins instead. To find white backgrounds, look for files where more than 15% of the pixels are lighter than 235.

## Done (2026-12-25)

All 75 Starter cards, the Fire and Water Commons, and 42 of the 44 Earth Commons (206 files). The plan reached 4%.

## Left for the next month

The 2 remaining Earth Commons, the Wind and Lightning Commons, and every Uncommon and Rare (about 520 cards, roughly 40% of a month). To do them: `(node tools/art/cards/prompts.js all c; node tools/art/cards/prompts.js all u; node tools/art/cards/prompts.js all r)`, skip the ids already in `cardart/`, generate, then run `post.py`.
