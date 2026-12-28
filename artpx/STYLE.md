# Elementals Unbound: art style guide (pixel view)

*Game Dev, 2026-12-24. Board decision d-1798079747453 (option A). This file is the locked style. Every new image follows it, and an image that breaks it gets redone, not kept. Status: **locked**. The designer confirmed the look from the style test (`tools/art/kit-test/mock.png`) on 2026-12-24 (decision d-1798081776000).*

## Why

By 2026-12-24 every batch of art had come out a little different:
- the town painting is noisy and painterly, with no outlines;
- the mill painting has an olive palette;
- Wren's look A is chibi (a big head) while look B, Dad and the townsfolk have normal proportions;
- people are drawn scaled up, so their pixels are bigger than the town's.

The style test (`tools/art/kit-test/`) shows that one look fits the sprites we already have.

## The look

The anchor is the character sprites we already have: Wren look B (`char_hero_b`), Dad (`char_dad`) and the townsfolk. It's a clean 16-bit JRPG look in the line of Suikoden II and Final Fantasy VI.

1. **Projection:** top-down oblique (three-quarter). Buildings face the camera: the front wall and door face down the screen, the roof is seen from above, and no side walls show. Never isometric or angled. The test's angled cottage (`cot0.png`) is the wrong projection, kept as a counter-example.
2. **Outlines:** dark, coloured (a deep brown or blue-black of the object's own hue, not pure black), one pixel, all the way round every standing object and person. Ground has no outlines.
3. **Shading:** flat and soft, two or three tones per material, with light from the **top left**. No noise, dithering or texture speckle on large areas. Ground gets a few tufts and stones, not grain.
4. **Palette:** one master palette, `artpx/palette.png`: 48 colours learned from the confirmed art (kit buildings, trees, bushes, rocks, both Wren looks, Dad, the townsfolk, the code-drawn ground) by `tools/art/palette.py`, with the outline darks and skin tones pinned. Every new image is mapped to it after generation, so greens, browns and skin tones match across the whole game.
5. **Pixel density:** one art pixel is one screen pixel at 32 px tiles. Nothing is scaled up in the game. Sprites are generated at the size they're drawn: people about 56-64 px tall, which is 1.8-2 tiles. `PX_PEOPLE_K` and `PX_MON_K` go back to 1 as sprites are redone.
6. **Proportions:** people are about 4.5-5 heads tall, as with look B and Dad. Children are shorter, not bigger-headed. Wren's look A was redone to these proportions (#191).
7. **Scale between things:** a door is at least as tall as a person. A cottage is about 6-8 tiles wide (192-256 px) and a two-storey hall about 10-12. Trees are 2-3 tiles wide. Monsters keep their rank sizes, drawn at native size.
8. **Mood by light, not by repainting:** night, dusk, fire and candle are the renderer's lighting (`PX_TOD`), over the same daytime art.

## The pipeline (every image)

1. **Generate** with Retro Diffusion **RD Core**, using `rd_core__topdown` for kit pieces and buildings and `rd_core__default` or `rd_core__fantasy` for people and monsters. Pass the style references as `reference_images`: today a 16-colour `char_dad` (about 1.2 KB of base64); once the look is confirmed, a small sheet of confirmed kit pieces. Phrase prompts as in the test: "front view in top-down oblique projection like a 16-bit JRPG town map ... clean dark outlines, flat soft shading with light from the top left, on a plain white background", with `remove_bg` for anything standing.
   **Without RD credits** (or for a small fix): draw the piece in code instead, with the skill `.claude/skills/elementals-pixel-art/SKILL.md` and the kit in `tools/art/codepx/` (2026-12-28). It matches the RD look by measured numbers (colours, tone steps, texture density, contrast) and is reviewed the same way (steps 4-5).
2. **Seamless ground** comes from `rd_craft__texture` (seamless 32 px tiles) or the `rd_tile__*` tileset styles (Wang or blob autotiles for grass to path, grass to water and so on), never from a scene painting.
3. **Normalise:** `python3 tools/art/normalise.py IN.png artpx/OUT.png [--white-bg] [--sprite]` maps the image to `artpx/palette.png` in CIE Lab with no dithering, hardens alpha, trims it and saves it as a palette PNG; `--sprite` adds the one-pixel outline check. `python3 tools/art/normalise.py --audit` lists how far every image in `artpx/` sits from the palette ("OFF" = redo or normalise it); it changes nothing.
4. **Review on the style sheet:** every new piece goes on `tools/art/kit-test/`-style sheets next to Wren, Dad and a cottage before it's used.
5. **Record:** the prompt, seed and style go in `artpx/NOTICE.md`.

## How areas are built

1. **Layout first.** The area's tile rows, its marks table (named places) and its scenes are built and played on plain tiles. `tools/scenes/check.js` and `film.js` must be clean.
2. **Sign-off.** Story and the designer play it.
3. **Lock.** After this, layout changes go through the marks table.
4. **Kit art.** The area is drawn from its region's kit: ground autotiles, building fronts, roofs, fences, trees and props, all from the pipeline above. Moving a house is a layout edit, not a repaint, and there are no seams.
5. **Polish (optional).** Once the layout is locked, a light pass can add hand-placed detail. Big whole-area paintings are retired: Brindle Ford's and Calder Mill's were replaced by the kit on 2026-12-24 (recipe: `tools/art/kit/README.md`).

## The test (2026-12-24, about 3% of the month)

`tools/art/kit-test/`:
- `front0.png` and `front1.png` are the front-facing cottages (the right projection).
- `cot0.png` is the angled cottage (wrong).
- `ground0.png` and `ground1.png` are ground patches (the right look, but not seamless).
- `mock.png` puts them together with Wren, Dad and the Stag.
- `audit-before.png` is the drift as it was.
