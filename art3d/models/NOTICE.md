# 3D models: sources and licences

Every model in this folder is third-party art under **CC0 1.0** (public domain dedication): free to use, change and ship, commercially or not, with no credit required. We credit anyway. `tools/art/fetch-models.sh` rebuilds the folder from the npm packages below, and `tools/art/models.txt` lists which file each model came from.

Only CC0 models go in this public repository. Paid packs usually forbid sharing their raw files, so if we buy one, its models stay out of the repo and only rendered output is committed.

## KayKit, by Kay Lousberg (https://kaylousberg.com/game-assets), CC0 1.0
Characters and their shared animations (KayKit Adventurers and Character Animations), buildings (KayKit Medieval Hexagon), trees, rocks and resources (KayKit Forest Nature).
Files: `hero`, `knight`, `mage`, `rogue`, `barbarian`, `anims_*`, `house`, `tavern`, `market`, `mill`, `smithy`, `mine`, `tree_*`, `rock_*`, `logs`.
Taken from the npm package `hearthling@0.2.0` (MIT code; its README credits KayKit and Kenney for the 3D assets).

## Kenney (https://kenney.nl), CC0 1.0
Villagers from Mini Characters 1.0 (https://kenney.nl/assets/mini-characters).
Files: `villager_*`.

## Quaternius (https://quaternius.com), CC0 1.0
Monsters (animated blob, flying and big-body monsters).
Files: `mon_*`.

Kenney and Quaternius files are taken from the npm package `@netforge/asset-library-files@0.2.0`, whose NOTICE lists each pack and where its CC0 licence was verified (Quaternius models listed as CC-BY on Poly Pizza are excluded there).

## Optimization
`gltf-transform optimize --compress meshopt` (geometry compression; textures unchanged). The game decodes meshopt with three.js's MeshoptDecoder.
