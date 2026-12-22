# Pixel art (artpx/)

Overworld art in a Suikoden-style 16-bit look, generated with [Retro Diffusion](https://retrodiffusion.ai) on the designer's own subscription and curated by the Game Dev agent. Made for Elementals Unbound; `build.py` inlines every PNG here into `index.html` as `RPG_PX_IMG`.

| Prefix | What | Made with |
|---|---|---|
| `tex_*` | 64×64 seamless ground textures (one covers 2×2 tiles) | `rd_pro__fantasy`, tiling on, cropped to 64 px |
| `tree_*`, `rock*`, `bush`, `chest`, `fence` | Props, trimmed, transparent | `rd_core__fantasy`, background removed |
| `house_*` | Buildings, scaled to their map footprint | `rd_pro__fantasy` |
| `char_*` | Hero (front, back, side from `rd_advanced_animation__rotate`), clerk, townsfolk | `rd_core__fantasy` |
| `furn_*` | Indoor furniture, placed on table tiles by group shape | `rd_core__fantasy`, background removed |
| `struct_*`, `stone_standing`, `tent` | Landmarks (vault door, standing stones, camp tents) | `rd_core__fantasy`, background removed |
| `deco_*` | Town and indoor decorations (well, lamps, benches, planters, beds, rug, banners...), placed by hand per map | `rd_core__fantasy`, background removed |
| `walk_*` | Hero walk cycles, 8 frames in a 4×2 sheet per facing (look 1: 64×64; look 2, `walk_b_*`: 80×80) | `rd_advanced_animation__walking`, looped |
| `mon_*` | Wild monsters, 3 per base element | `rd_core__fantasy`, background removed |

Renderer: `rpg/worldpx.js`. Collision in this view comes from the drawn silhouettes (a fine grid). Water, ground blending, wall faces, fences, decor and shadows are drawn by code there, not from images. `tools/smoke.js` fails if a referenced image is missing.
