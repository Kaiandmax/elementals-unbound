# Pixel art (artpx/)

Overworld art in a Suikoden-style 16-bit look, generated with [Retro Diffusion](https://retrodiffusion.ai) on the designer's own subscription and curated by the Game Dev agent. Made for Elementals Unbound; `build.py` inlines every PNG here into `index.html` as `RPG_PX_IMG`.

| Prefix | What | Made with |
|---|---|---|
| `tex_*` | 64×64 seamless ground textures (one covers 2×2 tiles) | `rd_pro__fantasy`, tiling on, cropped to 64 px |
| `chest`, `fence` | Props, trimmed, transparent | `rd_core__fantasy`, background removed |
| `rock1`-`rock3` | Rocks in the kit style, native size | Drawn in code by `tools/art/rocks.py` (no Retro Diffusion), 2026-12-25 |
| `struct_vault` | The Weir Vault's sealed door ('V', Hearthvale 86-88,10-11): a dressed-stone portal in a grassy bank, keystone lintel, a sealed slab carved with a blue-lit water spiral; front-facing, native size | Drawn in code by `tools/art/vault.py` (no Retro Diffusion), 2026-12-27 |
| `stone_standing`, `stone_standing2`, `stone_standing3` | Standing stones (the `I` ring at the stones binder), native size | Drawn in code by `tools/art/stones.py` (no Retro Diffusion), 2026-12-27 |
| `deco_stall`, `deco_stall2`, `tent` | Market stalls (fruit and veg; bread and cheese) and the fair tent, front-facing, native size | Drawn in code by `tools/art/stall.py` (no Retro Diffusion), 2026-12-26 |
| `furn_crates`, `deco_cart` | Two stacked crates with a grain sack; a two-wheeled hay cart seen from the side; front-facing, native size | Drawn in code by `tools/art/props.py` (no Retro Diffusion), 2026-12-26 |
| `deco_bench`, `deco_sacks` | A plank bench with a backrest, facing the camera; a pile of three grain sacks (the carried sack is the top of `deco_sacks`); native size | Drawn in code by `tools/art/props.py` (no Retro Diffusion), 2026-12-26 |
| `deco_barge` | The river barge (Chapter 4-5), seen from the side, with a tarp bale, crates, sacks and a barrel; native size (size:1 in rpg/book1.js) | Drawn in code by `tools/art/props.py` (no Retro Diffusion), 2026-12-27 |
| `furn_hearth`, `furn_barrel`, `furn_millstones` | A fieldstone hearth with a mantel, candles, a pot on a crane over the fire; an upright oak barrel with iron hoops; the mill's millstones in their wooden vat on an oak frame, hopper above and a spout into a sack; front-facing, native size | Drawn in code by `tools/art/furniture.py` (no Retro Diffusion), 2026-12-27 |
| `tree_oak1-3`, `tree_pine1-2`, `tree_dead`, `bush`, `bush2` | Kit trees and bushes in the locked style (artpx/STYLE.md), native size, drawn unscaled (2026-12-24, #215). Prompt: "a single leafy oak tree / tall evergreen pine / small round shrub / dead leafless tree ..., seen from the front in top-down oblique projection like a 16-bit JRPG town map, clean dark outlines, flat soft shading with light from the top left, on a plain white background, no ground, no shadow"; oaks 80x96, pines 64x104, bushes 48x40, dead 72x88; 16-colour `char_dad` as the reference image | `rd_core__topdown`, background removed, trimmed |
| `house_*` | Buildings, scaled to their map footprint | `rd_pro__fantasy` |
| `char_*` | Hero (front, back, side from `rd_advanced_animation__rotate`), clerk, townsfolk | `rd_core__fantasy` |
| `furn_*` | Indoor furniture, placed on table tiles by group shape | `rd_core__fantasy`, background removed |
| `struct_*` | Landmarks (camp tents; the vault door is now code-drawn, above) | `rd_core__fantasy`, background removed |
| `deco_*` | Town and indoor decorations (well, lamps, benches, planters, beds, rug, banners...), placed by hand per map | `rd_core__fantasy`, background removed |
| `walk_*` | Hero walk cycles, 8 frames in a 4×2 sheet per facing, 80×80 frames with the feet at 72 for both looks (look 1 redone 2026-12-24 at look 2's height: `rd_core__default` img2img from `char_hero_b` at strength 0.5, then `rd_advanced_animation__rotate` for the side and back stills) | `rd_advanced_animation__walking`, looped |
| `mon_*` | Wild monsters, 3 per base element; `mon_stag` (the Burning Stag) and `mon_hound` (cinder hound) for Book 1's Prologue | `rd_core__fantasy`, background removed |
| `char_jessa`, `char_pell` | Redone 2026-12-25 at native size (40×56 canvas, figures 56 px tall, drawn 1:1 via `PX_NATIVE`) from Story's briefs: Jessa "ginger, cropped", brown jerkin over olive tunic, arms folded; Pell crimson Cindergate jacket with torn-off badge threads, red-brown hair, satchel strap. Reference image: 16-colour `char_hero_b` on white. Prompt pattern: "a young woman/man of nineteen standing facing the viewer, ..., full body standing, in the same style and proportions as the reference character, normal adult proportions not chibi, clean dark outline, flat soft shading lit from the top left, on a plain white background, no ground, no shadow under feet". Then `tools/art/normalise.py --sprite` | `rd_lite__fantasy`, background removed |
| `char_mads`... | Book 1's named cast (Mads, Dad, Bea, Tilly, Seraphine, Hattie, Teo, Coll, Ada, Sowerby), v0.89 | `rd_core__fantasy`, background removed |
| `port_*` | Dialogue portraits, 128×128, from Story's briefs (m-1797922900000-story): `port_wren_a` / `port_wren_b` (the two looks), Mads, Dad, Jessa, Hattie, Pell, Bea, Ada, Tilly, Teo, Brann, Dove, Hesk, Sowerby, Seraphine, Coll. `port_<name>` is the neutral face; expressions go in `port_<name>_<expr>` (v0.90) | `rd_pro__painterly` |
| `house_hall`, `house_smithy`, `house_barn`, `house_ruin`, `house_thatch` | Brindle Ford's branch hall, smithy, hall barn, the house burnt in the fire, thatched cottages (v0.89) | `rd_pro__fantasy`, background removed |
| `deco_reeds*`, `deco_garden*`, `deco_tower` | Millpond reeds, cottage gardens, the watchtower with the alarm bell (v0.89) | `rd_core__fantasy`, background removed |


| `deco_stove`, `deco_goat` | The branch hall's pot-bellied stove with its kettle, and the goat that got through the east gate (Chapter 2) (v0.118) | `rd_core__fantasy`, background removed, trimmed (the goat mirrored to face left) |

Renderer: `rpg/worldpx.js`. Collision in this view comes from the drawn silhouettes (a fine grid). Water, ground blending, wall faces, fences, decor and shadows are drawn by code there, not from images. `tools/smoke.js` fails if a referenced image is missing.

| `char_pruett` | Pruett, Sim's father (a farmer with a straw hat), for Chapter 3's "Pruett at the mill gate" (v0.132) | `rd_core__fantasy`, background removed, trimmed |
| `map_ford_big` | The whole of Brindle Ford as one painting (2720x1376 = 85x43 tiles at 32 px, drawn at k = 1): four Retro Diffusion quarters joined by inpainting (912x464, v0.133+), then repainted at 3x density with 18 RD `image_edit` chunks (2026-12-23) | NW quarter `rd_core__default` img2img from a flat colour plan; the other three and a fix pass by RD inpainting (`tools/art/bigtown/README.md`); tile rows from `tools/art/fordbig_rows.py` |
| `map_mill` | Calder Mill country as one painting (832x512 = 26x16 tiles at 32 px, tiles 70-95 x 30-45, drawn at k = 1): the yard, millpond, race and wheel, the meadow, the Millrace Road and the river (2026-12-23) | The generated ground captured and downsampled to 278x171, repainted as one scene by RD `image_edit`, then the town's 3x pass (4 `image_edit` chunks, feathered, colour step), edges blended into the generated ground |
| `mon_mouse` | The Harvest Mouse, Chapter 5's near-field wild (Wind) | `rd_lite__fantasy`, background removed, trimmed, 32 colours |
| `mon_beetle` | The Spark Beetle, Chapter 5's east-field wild (Lightning) | `rd_lite__fantasy`, background removed, trimmed, 32 colours |
| `mon_smoulder` | Smoulder, the old ember fox on Pruett's hayrick (Fire) | `rd_lite__fantasy`, background removed, trimmed, 32 colours |
| `kit_*` | Brindle Ford, Calder Mill and Pruett's Farm buildings in the locked style (artpx/STYLE.md), one per footprint, native size; recipe in tools/art/kit/README.md | `rd_core__topdown` img2img from flat colour plans (strength 0.6-0.78), `char_dad` as style reference; `kit_ruin` by `image_edit` |
| `tex_cobble` | The square's cobbles, redrawn 2026-12-24: seamless jittered stones, 3 tones, dark joints | drawn in code (no RD) |
| `tex_field` | The Ford fields ('F'), redrawn 2026-12-25: seamless crop rows (16 px), stalk strokes in the palette's golds, earth furrows, a little green | drawn in code by `tools/art/field.py` (no RD) |
| `tex_sand` | Sand and bank ground (':', tinted 'N' / 'K', the marsh blend), redrawn 2026-12-25: seamless warm sand in palette tones, dithered damp patches, wind ripples, outlined pebbles. The unused `tex_heather` was removed | drawn in code by `tools/art/sand.py` (no RD) |
| `tex_cliff` | Rock of cliff faces (outdoor '^' / 'G' faces, cave rock walls), redrawn 2026-12-25: fractured facets stretched into ledges, lit top edges, dark cracks, dithered shading, a little moss; the rocks' palette greys | drawn in code by `tools/art/cliff.py` (no RD) |
| `tex_wood` | Plank floors (indoor 'b' / 'D' / '_' / 't', tinted '>' exits and 'W' wall faces), redrawn 2026-12-26: seamless boards 8 px tall running left to right, staggered butt joints with nail heads, lit top edges, dark seams, broken grain and the odd knot, in palette browns | drawn in code by `tools/art/wood.py` (no RD) |

## Card art (cardart/)

Card illustrations for the card game, 160x96, generated with Retro Diffusion (`rd_lite__fantasy`) on the designer's subscription from prompts built by `tools/art/cards/prompts.js`; recipe and progress in `tools/art/cards/README.md` (2026-12-25).
