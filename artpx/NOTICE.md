# Pixel art (artpx/)

Overworld art in a Suikoden-style 16-bit look, generated with [Retro Diffusion](https://retrodiffusion.ai) on the designer's own subscription and curated by the Game Dev agent. Made for Elementals Unbound; `build.py` inlines every PNG here into `index.html` as `RPG_PX_IMG`.

| Prefix | What | Made with |
|---|---|---|
| `tex_*` | 64×64 seamless ground textures (one covers 2×2 tiles) | `rd_pro__fantasy`, tiling on, cropped to 64 px |
| `tree_*`, `rock*`, `bush`, `chest`, `fence` | Props, trimmed, transparent | `rd_core__fantasy`, background removed |
| `house_*` | Buildings, scaled to their map footprint | `rd_pro__fantasy` |
| `char_*` | Hero (front, back, side from `rd_advanced_animation__rotate`), clerk, townsfolk | `rd_core__fantasy` |
| `mon_*` | Wild monsters, 3 per base element | `rd_core__fantasy`, background removed |

Renderer: `rpg/worldpx.js`. `tools/smoke.js` fails if a referenced image is missing.
