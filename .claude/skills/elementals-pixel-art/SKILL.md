---
name: elementals-pixel-art
description: PARKED 2026-12-28 (designer wants Retro Diffusion only; do not use for game art unless the designer brings it back). Draw Elementals Unbound pixel art in code (villagers and cast sprites, monsters, props, 160x96 card pictures) so it sits beside the Retro Diffusion art. Use when Retro Diffusion credits are low or spent, for a small fix or a variant that isn't worth a generation, or when the designer asks for art "made by Claude" or "drawn in code".
---

# Elementals pixel art, drawn in code

> **PARKED (designer, 2026-12-28, board decision d-1798496000000):** the code-drawn art isn't up to Retro Diffusion's level, so all game art is Retro Diffusion only for now. Don't use this skill to make art for the game unless the designer brings it back. If Retro Diffusion credits run out, the art waits for the next plan month.

Retro Diffusion (RD) is still the first choice for new art while the month's plan lasts (`artpx/STYLE.md`). This skill is the fallback: it draws art in Python that matches what RD gave us, at the same native size, so it can go straight into `artpx/` or `cardart/`. It was worked out on 2026-12-28 by redrawing RD pieces side by side (Dad, the Chapter 5 mouse, a hawk card) until the code versions held up next to the originals. Read `artpx/STYLE.md` first: the locked style rules still apply.

The kit lives in the repo at `tools/art/codepx/` (if you only have this skill's copy, its `scripts/` folder has the same files):

| File | What |
|---|---|
| `pxkit.py` | `Painter`: shapes painted at 8x, lit, cut into per-material tones, outlined; `ramp()`, `put_grid()`, `snap_palette()`, `compare()` |
| `cardkit.py` | `Card`: flat RD-style backdrops (banded sky, stepped sun, flat clouds, banded hills, wind streaks), then the subject, then the 32-colour cut |
| `metrics.py` | Detail numbers for any PNG, to check a piece against its RD neighbours |
| `examples/dad.py` | Like-for-like redraw of `char_dad` (the adult-man template and a hand-drawn bearded face) |
| `examples/ned.py` | A new villager on that template (old fisherman: hat, white beard, cable-knit jumper, rope) |
| `examples/mouse.py` | Monster recipe (the Chapter 5 field mouse) |
| `examples/cloud_hawk.py` | Card picture recipe (Cloud Hawk: sky, clouds, hills, a bird with separate feathers) |

Run an example with `python3 tools/art/codepx/examples/ned.py /path/to/scratch`: it writes the PNG and a comparison sheet next to the RD neighbours. Start every new piece by copying the closest example.

## What the RD look is (measured, not guessed)

`metrics.py` on the RD art gives these ranges. Aim for them, and check every piece against them:

| | RD people (Dad, Hattie, Sowerby, Tilly, Wren) | RD monsters | RD cards |
|---|---|---|---|
| colours | 16-23 | 19-22 | 27-32 |
| dark silhouette edge | 0.8-1.0 | 0.45-1.0 | (no outline on the backdrop) |
| neighbour change (texture density) | 0.50-0.64 | 0.43-0.64 | 0.16-0.21 |
| tiny 1-3 px clusters | 0.31-0.46 | 0.19-0.47 | ~0.09 |
| mean contrast between differing neighbours (dL) | 24-29 | 19-31 | 25-38 |

What the numbers mean in practice:
1. **Few colours, hard steps.** Each material has 4-5 tones and nothing between them. Smooth gradients look like plastic. Shading is cut into bands, with slightly irregular brush-dab edges.
2. **High local contrast.** Light tones sit right next to dark ones: folds, creases, rim highlights on lit edges, dark lines wherever one part overlaps another.
3. **Small details everywhere.** Flour specks, buttons, a buckle, knit cables, fur tufts, stone cracks, moss. This is what "detail" means at 40x58 px.
4. **Faces are pixel-placed, never painted.** At this size a face is about 12x10 px. Brows, a 2-px eye (white plus pupil), the nose and the mouth are placed by hand.
5. **Cards are flat backdrops plus one detailed subject.** Skies are 2-4 flat bands (no gradient). Clouds and hills are flat shapes in 2-3 tones. Only the subject has an outline and fine detail.

## The method (every piece)

1. **Pick the neighbours.** Find the two or three RD pieces this one will stand next to: same kind of thing, same scene. Look at them at 8-10x, and run `metrics.py` on them.
2. **Proportions first.** For people, start from the measured adult template below and change it from there. For monsters, match the rank size of the existing `mon_*` art. For cards, use 160x96 with the subject filling 50-70% of the width.
3. **Build the parts back to front** with `Painter(w, h)`: far limbs, legs, torso, clothes over it, near arms, hands, head mass, hair or hat. Each part gets a tone list (darkest first; tone 0 is that part's line colour) and settings:
   - `round` (how domed it is), `bias` (lighter or darker overall), `contrast`;
   - `tex` (brush-noise amount, 0.05 for cloth or skin, 0.1-0.2 for fur or hair), `grain`, and `flow` (an angle: stretches the noise along fur, hair or wood grain);
   - `line` (True, or a colour for mid-tone contour lines, as RD uses on animals), `outline` (the silhouette colour).
4. **Paint the forms into the parts:**
   - `P.paint(i, pts, width, amount)` adds folds, creases, contour lines and highlight strokes, in tone steps (-1 darker, +1 lighter, -4 = that part's line colour).
   - `P.dab()` places a spot of tone.
   - `P.speck(i, pts, colour)` and `P.scatter()` place pixels of another colour (flour, moss, freckles, sparks).
5. **Render**, then draw the face and other key details with `put_grid(img, x, y, rows, key)` (see Faces). Use the kit's `P.own` map to keep hand pixels on one part.
6. **Colours:**
   - People, props and anything else in `artpx/`: `snap_palette()` to the 48-colour master palette (STYLE.md rule 4). It also brings the colour count into RD's range.
   - Monsters: keep their own ramps, as the RD monsters do, or the oranges and teals go muddy.
   - Cards: `Card.save()` cuts the backdrop and the subject separately, to 32 colours in all, so a beak or an eye never gets merged into the sky.
7. **Review.**
   - Use `compare([rd_neighbour, yours, ...], k=6)` and look at it.
   - Then look in the game. Build with the PNG in `artpx/` and take a Playwright screenshot in the town at real scale (the shot.js pattern in `studio/memory/gamedev.md`). A temporary swap over an existing NPC sprite works for a quick look; restore that sprite afterwards.
   - Run `metrics.py` and compare against the table.
8. **Iterate until it holds up.** Every piece took 4-10 rounds. The usual fixes are below.
9. **Record and ship.** Write the script that made it into `tools/art/codepx/` (or `tools/art/` for kit pieces) and add a line to `artpx/NOTICE.md` ("drawn in code by Claude, script ..."). Normalise with `tools/art/normalise.py --audit`. Then build, and run smoke.js.

## People: the adult template (from char_dad's pixel runs, 40x58)

| rows | what | columns |
|---|---|---|
| 0-12 | head (14 wide), hair or hat on rows 0-5 | 13-27 (ears at 12 and 27) |
| 13 | neck | 11-28 |
| 14-26 | shoulders sloping out to the full width | 9-30 widening to 1-38 |
| 27-36 | forearms, with a 1-px gap from the body on rows 32-36 | 1-7 and 32-38 |
| 37-43 | hands (wider than the wrist, fingers as dark strokes, a thumb line) | 0-8 and 31-39 |
| 14-47 | torso (an apron, coat or jumper over it) | 8-31 |
| 47-53 | legs, with a gap from row 49 | 8-17 and 22-31 |
| 53-57 | boots, a little wider, a highlight pixel each | 6-15 and 24-33 |

Women (Hattie, 41x61) have the same head height plus a bun or hair above. Skirts flare from the waist to columns 3-36. Wren's look B is the slim version (36 px wide). Children are drawn at the same pixel scale and shrunk by the game (`size:KID`). Never stage a pose the art doesn't have (STYLE.md). New poses (hands on hips, clasped hands) are new arm shapes, so copy them from Hattie or Sowerby.

## Faces (hand-placed; copy from `examples/dad.py` and `examples/ned.py`)

- The face sits on rows 4-15 of the head. Brows are on row 7-8, the eyes one row below them, the nose on the next two rows, and the moustache or mouth two rows below the nose.
- **Eye:** a white pixel on the outside and a dark pupil on the inside (`wk` / `kw`), with a 3-4 px dark brow above, angled down toward the nose for a stern or grown-up look. A child gets a bigger 2x2 pupil with a white glint and no heavy brow.
- **Nose:** a lit pixel on the left and a shadow pixel on the right, plus one darker pixel under the tip.
- **Cheeks:** one ruddy pixel each (`#d9806a` on the palette's skin ramp).
- **Beards:** use the hair tones in strands (alternate the mid and light tones by column). The lip sits two rows into the beard.
- Keep a key: 1-4 = hair or beard tones, dark to light; a-d = skin tones, dark to light; w = eye white; k = ink; l = lip. Each new character is the same template with their own key.

## Monsters (see `examples/mouse.py`)

- RD monsters are brighter and flatter than people. Use 4-5 tones per material with a yellow-shifted highlight, and describe the forms with **mid-tone contour lines inside the shape** (`line='#a74f3a'` for orange fur, or that ramp's tone 0) rather than with soft shading.
- Fur gets `tex` 0.1-0.12 with `flow` along the body, a few light tuft strokes on the lit top, and dark tufts on the shadow side. Stone gets crack strokes plus `scatter()` moss. Fire gets flame tongues as separate tapered parts in 3 hot tones.
- The eye is a 3x3 to 4x4 dark blob with one white glint.

## Card pictures (see `examples/cloud_hawk.py`)

- **Backdrop with `Card`:**
  - `sky()` with 3-4 bands;
  - `glow()` for the sun or moon (stepped rings);
  - `cloud()` with [shadow, mid, light] tones;
  - two or three `hills()` ranges, far ones paler;
  - `streaks()` for wind.
- Use the element's backdrop family from `tools/art/cards/prompts.js` (`BACK`), so the set reads as one.
- **Subject with `Painter(160, 96, S=6)`:** a dark outline, and every feather, scale, flame or armour plate as **its own part**, so the overlaps draw the separating lines. A bird wing is secondaries swept back toward the body, primaries as long fingers (fixed length, angled further out toward the tip), and coverts as scallops along the bone (see `wing()`).
- `C.subject(img)` then `C.save(path)`. Run `tools/art/cards/post.py` if needed: it only re-cuts files without its marker.

## Lessons (each one cost a round)

- Geometric shapes with one flat light make "clay" figures. The banded tones, brush noise, rim highlights and overlap lines together are what read as RD.
- Shading at native size with a global colour cut (k-means) gives muddy, low-contrast art. Cut **per part** into that part's tones.
- Lighting values crowd into the top tones. The kit stretches each part's light range (`levels`, on by default) so a part uses all its tones.
- Thin strokes vanish when averaged down to native size. The kit counts a stroke that covers 20% of a pixel in full, so strokes of 0.3-0.5 px still show.
- Measure proportions from the RD sprites (pixel runs per row) and don't guess. The first redraws had squashed heads, slab arms and no gap between arm and body.
- Faces that are painted, not placed, look blank. Always place the face by hand.
- Too many small parts in one colour (feathers 3 px wide) turn into all outline. Make parts at least 4-5 px wide where they overlap.
- A feather's length must be absolute, not taken from the wing's width, or the wingtip feathers vanish where the edges meet.
- Banding the whole card to 32 colours lets the sky eat the beak and the eye. Cut the backdrop and the subject separately.
- Snapping monsters to the people palette makes the oranges muddy. Snap people and props; leave monsters and cards on their own ramps.
- Budget: a piece is 4-10 render-look-fix rounds of Claude usage and no RD credits. Use it for what RD can't cover this month, not as the default.
