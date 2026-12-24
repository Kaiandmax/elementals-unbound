# Brindle Ford kit buildings (2026-12-24)

How the `artpx/kit_*.png` buildings were made. The style rules are in `artpx/STYLE.md`.

1. **List the buildings.** List every building group (connected `R`/`H`/`D` tiles) in the area's rows: its top-left tile, its width and height in tiles, and its door tile.
2. **Make a colour plan.** `plans.py` draws a flat plan for each building at its footprint's native size: `w*32` px wide and `h*32+16` tall.
   - a gable roof (lighter left half, darker right half);
   - a front wall in the bottom ~42%;
   - windows;
   - a dark doorway on the door column.
3. **Generate.** RD Core `rd_core__topdown`, using the plan as `input_image` at strength 0.6. Use 0.78 if the roof comes back flat; narrow tall plans need it.
   - `reference_images`: the 16-colour `char_dad` (style). Drop the reference when people turn up in the picture, as with the smithy.
   - Prompt: "<building>, front view in top-down oblique projection like a 16-bit JRPG town map: the front wall faces straight toward the viewer with the doorway where the input has it, the roof seen from above, filling the whole width, clean dark outlines, flat soft shading with light from the top left, on a plain white background".
   - Don't use RD's `remove_bg`: it ate a white-walled cottage.
   - Footprints of the same size share one call with `num_images` 2-3.
4. **Post-process** (`post.py` and the steps after it):
   - flood-fill the white background from the edges;
   - trim empty rows at the top and bottom;
   - RD centres doors, so where the footprint's door isn't central, roll the bottom band (door-high) sideways until the door sits on its tile;
   - quantise to 48 colours.
5. **Wire up.** Add the building to `PX_HOUSE_AT` (top-left tile to `kit_<name>`) and `PX_HOUSE_DOOR` (the door's fraction of the width) in `rpg/worldpx.js`. `kit_*` pictures draw at k = 1 (never scaled).
6. **Variants by story state** go in `PX_HOUSE_WHEN`. The burnt house is `kit_burnt` (whole) in the Prologue and `kit_ruin` afterwards. `kit_ruin` was made with RD `image_edit` from the whole cottage.

Cost: about 33 images for 27 buildings plus redos, roughly 6% of a Creator month. Two RD Pro `tile_x`/`tile_y` texture tries came back as scenes, so `tex_cobble` is drawn in code instead: jittered seamless Voronoi stones, 3 tones, dark joints.
