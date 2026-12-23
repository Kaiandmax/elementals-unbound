# Big Brindle Ford (four Retro Diffusion quarters)

`artpx/map_ford_big.png` (912x464 art px; drawn at 3x it is about 85x43 tiles of 32 px) replaced `artpx/map_ford.png` (512x288) in the big-Ford rebuild; its tile rows come from `tools/art/fordbig_rows.py`.

How it was made (2026-12-23, designer's request "split the town into 4 chunks and have Retro Diffusion build each so they come together"):

1. NW quarter (`q1_nw.png`, 512x288): RD Core img2img, `rd_core__default`, strength 0.72, from a flat colour plan (`plan.py`), with the prompt "Close-up top-down game map section, cropped from a bigger map so streets and grass continue off the right and bottom edges ... no wall on the right or bottom".
2. NE quarter, at x 400: RD **inpainting**. The canvas holds the NW quarter's right 112 px, with the plan on the rest. The mask is an RGBA PNG: kept = alpha 0, repainted = opaque white. A black-and-white mask makes RD repaint everything. Prompt: "Flat straight-down orthographic game map in exactly the same style and scale as the left part of the picture ... no perspective, no isometric angle".
3. SW quarter, at y 176: the same, keeping the NW quarter's bottom 112 rows.
4. SE quarter, at 400,176: an L-shaped canvas keeping the 80 px above it and the 80 px to its left.
5. A fix pass over the SE canal end and the fields: a 312x200 crop, inpainted with a two-rectangle mask.

RD edit tools return their files from da8ztllw6by0f.cloudfront.net (allowed in the designer's network settings). `join.py` is a feathered-overlap join that was tried first and dropped: it shows a seam.
