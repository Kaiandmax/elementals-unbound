# RPG layer

The adventure that wraps the card battler: a walkable tile overworld (Pokemon-style), tall-grass duels, trainers, chests, saving. Built in the same web stack as the battler and spliced into `index.html` by `build.py`.

| File | What | Owner |
|---|---|---|
| `world.js` | Overworld engine: movement, drawing, talking, chests, battles, saves, input | Game Dev |
| `worldgen.js` | Generates large regions (biomes, rivers, ridges, winding roads, stamped towns) and multi-floor dungeons from a spec | Game Dev |
| `regions.js` | The regions and dungeons themselves (the Hearthvale, the Weir Vault, the Old Barrow) | Game Dev (Story: geography and names) |
| `explore.js` | Roaming monsters, named areas, fog of war, the region map (M), the quest journal (J) and the objective pointer | Game Dev |
| `world3d.js` | Live 3D overworld (three.js): tiles, buildings, trees, characters and monsters as CC0 models, with a 2D/3D switch; see art3d/README.md | Game Dev |
| `collection.js` | Collection and deck builder (B): what you own, saved decks, the deck editor, "Build around it" from a reveal or a drop. `RPG_COLL` holds the rule-set knobs | Game Dev |
| `quests.js` | Quests and their steps | Game Dev (Story: titles and objective lines) |
| `story.js` | Story engine: flags and when/unless conditions, talk variants, one-time scenes, intro and end cards, rank, music cues | Game Dev |
| `maps.js` | Map layouts, warps, NPC/sign/chest placement, placeholder words (`RPG_TEXT`) | Game Dev (Story names places and writes all words) |
| `encounters.js` | Wild encounter tables and trainer decks | Balance |
| `../story/data/*.js` | Real dialogue: `Object.assign(RPG_TEXT, { key: ["Name: line", ...] })`, loaded after `maps.js` so it replaces placeholders | Story |

Formats are documented at the top of each file. `node tools/smoke.js` checks them: every map is a rectangle of known tiles, every walkable tile is reachable, warps land on open ground, and every text key, deck and card referenced exists.

## How it fits together

- The battle engine is untouched; a duel is `newGame(playerDeck, enemyDeck, 15 + lifeMod, [3, level])`. The headless sims load this code but never run it.
- Saves live in browser storage (`eu.save.v1`) and can be exported to / imported from a JSON file, so the game needs no server and can be wrapped as a desktop app later.
- Controls: arrow keys / WASD, Enter / Space / Z; touch d-pad on phones; standard gamepads.
- Losing a duel sends you to the map's `heal` point and plays its `lost` line.
- Story state is flags in the save. Anything on a map can appear or vanish with `when`/`unless`; talk can be a list of variants (first match wins) and can `sets` flags; scenes play once on entering a map or stepping on a tile. Data shapes: top of `maps.js`.
- Music (`music/`) is spliced by `build.py` into its own script block, so the headless engine never loads it. Maps have a `music` track; fights use `battle-wild` / `battle-contract` or their own; stingers on wins, losses, card finds, promotions, Manifest casts and boss phase breaks; battle intensity follows the lower life total, with boss phase floors.
- Card drops (designer rules): a won duel gives 1-2 different basic cards from the enemy's own deck, weighted by rarity (`RPG_DROPS` in `encounters.js`), so an all-rare deck drops only rares. Manifests never drop; they come from specific chests, contracts and story duels. Dual/triple enemies also give essence of their confluence (`save.essence`), the Forge's fuel. `rpgDropOdds(deckId, owned)` and `rpgRollDrops(deckId, kind, owned)` are on `tools/engine.js` for sims.

## Next

The Hearthvale is one large generated region (150x104 tiles): Brindle Ford's valley, the Millrace, Hollinwood and the Millrace Road, the Eastern Wilds and the Old Barrow (a two-floor optional dungeon), Hollin's Cross, Greyapple Orchard and the crags of the Weir Vault, whose two generated floors lead down to the Slack Pool. Story gates are signs on the only gaps through ridges and hedges. Monsters roam every wild area. Next: the collection and deck builder, the Forge, and each Act II region as Story maps it.
