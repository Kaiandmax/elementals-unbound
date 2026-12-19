# 3D art (owner: Game Dev)

The Adventure overworld renders in live 3D with three.js (decided 2026-12-19, Studio Board d-1797670510999), using free CC0 models styled like the Blender test (https://claude.ai/artifact/Xa2cSJiwG71BimySykvtNS).

| Path | What |
|---|---|
| `models/*.glb` | The game's models, meshopt-compressed. Sources and licences in `models/NOTICE.md`. |
| `vendor/three.js` | three.js r187 with GLTFLoader, SkeletonUtils and MeshoptDecoder, one minified file (rebuild with `bash tools/art/build-three.sh`). |
| `blender/` | Blender scripts from the art test: scene helpers, characters, monsters, town, world map, boss lair, portraits, pixelation. |

`build.py` inlines `vendor/three.js` and every `models/*.glb` (as base64 in `RPG_MODELS`) into `index.html`, in their own script block, so `tools/engine.js`, the Balance sims and smoke never load them. The renderer is `rpg/world3d.js`; it maps tiles, NPCs, monsters, chests and signs to models and keeps the 2D view as a switch and fallback.

## Add or change a model

1. Add a line to `tools/art/models.txt`: an id, the npm package and the file's path inside it. Only CC0 models go in this repo.
2. Run `bash tools/art/fetch-models.sh` (node and npm only). It downloads the packs and writes optimized `.glb` files here.
3. Use the id in `rpg/world3d.js` (for example in `RPG3D_MOBS` for a monster species) and credit the pack in `models/NOTICE.md`.
4. `bash tools/mk.sh && node tools/smoke.js`: smoke fails if the game asks for a model that isn't here.

Keep the page small: models are about 30-150 KB each after compression; the whole set adds a few MB to `index.html`.

## Render stills in Blender

`python3 -m venv bl && bl/bin/pip install bpy pillow numpy`, then run a script, for example `bl/bin/python art3d/blender/boss.py` with `EU_PACKS` set to a folder of the unpacked packs (see the top of `blender/common.py`); renders go to `art3d/blender/out/` (not committed).
