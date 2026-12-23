# Big Brindle Ford (four Retro Diffusion quarters)

`artpx/map_ford_big.png` (912x464 art px; drawn at 3x it is about 85x43 tiles of 32 px) replaced `artpx/map_ford.png` (512x288) in the big-Ford rebuild; its tile rows come from `tools/art/fordbig_rows.py`.

How it was made (2026-12-23, designer's request "split the town into 4 chunks and have Retro Diffusion build each so they come together"):

1. NW quarter (`q1_nw.png`, 512x288): RD Core img2img, `rd_core__default`, strength 0.72, from a flat colour plan (`plan.py`), with the prompt "Close-up top-down game map section, cropped from a bigger map so streets and grass continue off the right and bottom edges ... no wall on the right or bottom".
2. NE quarter, at x 400: RD **inpainting**. The canvas holds the NW quarter's right 112 px, with the plan on the rest. The mask is an RGBA PNG: kept = alpha 0, repainted = opaque white. A black-and-white mask makes RD repaint everything. Prompt: "Flat straight-down orthographic game map in exactly the same style and scale as the left part of the picture ... no perspective, no isometric angle".
3. SW quarter, at y 176: the same, keeping the NW quarter's bottom 112 rows.
4. SE quarter, at 400,176: an L-shaped canvas keeping the 80 px above it and the 80 px to its left.
5. A fix pass over the SE canal end and the fields: a 312x200 crop, inpainted with a two-rectangle mask.

RD edit tools return their files from da8ztllw6by0f.cloudfront.net (allowed in the designer's network settings). `join.py` is a feathered-overlap join that was tried first and dropped: it shows a seam.

## The 3x repaint (2026-12-23, v0.14x)

The designer found the painting too chunky next to the sprites (3 screen px per art px) and off-style. It was repainted at 3x density, so `artpx/map_ford_big.png` is now 2720x1376 (85x43 tiles of 32 px, drawn at k = 1, one art px per screen px, like the sprites and the old tiles). Plain img2img (`create_inference` with `input_image`) re-places every building at any strength, so it can't be used for this. RD `image_edit` keeps the composition:

1. `prep.py`: cut the native 912x464 painting into a 6x3 grid of 168x168 crops (`grid3x.json`; at least 14 px overlap), reduce each to 16 colours, Scale3x it to 504x504 (`scalex.py`), and send it inline as base64 (about 5 KB).
2. `image_edit` with: "Redraw this close-up of a top-down village map with much finer detail and soft shading: individual roof tiles and shingles, thatch strands, wood grain, half-timbered walls, worn stones, grass texture with small tufts. Keep the same colours ... Thin dark outlines. Keep the exact same composition: every building, roof, lane and garden stays exactly where it is, same sizes and shapes." 18 calls, about 5% of the month.
3. `assemble.py`: linear feathered blend over the overlaps.
4. `colour2.py <assembled> <orig 3x> <out> 0.8 10`: keep the edit's fine detail, take lightness from the original blurred at sigma 10 and its blurred colour at 0.8 saturation. This removes chunk-to-chunk tone steps. Then quantize to 64 colours.

## Calder Mill country (2026-12-23, `artpx/map_mill.png`)

The designer chose "design new scenes" for the rest of Book 1. A 3x pass straight over a capture of the generated ground came out blockier than the tiles, so the mill country got a native-density repaint first:

1. Capture the generated px view of tiles 70-95 x 30-45 with no people (scratchpad `areas/capture.js` pattern: `rpgPxDraw` with `RPG.camAt`, `m.npcs = []`, `rpgTod = () => "day"`), 834x513 px, box-downsample by 3 to 278x171, 16 colours (MAXCOVERAGE, ~10 KB).
2. One `image_edit` at that size: "Repaint this small top-down JRPG countryside map as one cohesive hand-painted scene with soft painterly shading, like a Suikoden village map ... Keep the exact same composition ... add nothing new." The layout held, so the rows and Book 1's marks did not move.
3. The town's 3x pass: four 168x168 crops (x 0/110, y 0/3), 16 colours, nearest x3 (Scale3x inputs were ~30 KB of base64, nearest ~15 KB), `image_edit`, feathered assembly, colour step against the 3x nearest stage-1 painting (sat 0.8, sigma 10), crop to 832x512.
4. Outer 24 px blended back toward the capture, 96 colours. 5 RD calls, about 1.5% of the month.

The mill's roof rises about 1.75 tiles above its footprint and is brown like the paths, so the PX_PAINT entry has `lift:{ RHD:1.75 }, liftAll:["RHD"]`.
