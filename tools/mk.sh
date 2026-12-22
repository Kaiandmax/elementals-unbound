# Build the game (index.html) and a headless engine (tools/engine.js) that the simulation scripts load.
# Run from anywhere: bash tools/mk.sh
T="$(cd "$(dirname "$0")" && pwd)"; G="$(dirname "$T")"
cd "$G" && python3 build.py >/dev/null && sed -n '/<script>/,/<\/script>/p' index.html | sed '1d;$d' > "$T/engine.js" && cat >> "$T/engine.js" <<'X'
globalThis.__sim.AIW = AIW; Object.assign(globalThis.__sim,{DECK_BY_ID, TOKENS, genActions, applyAction, simulate, hook, declareAttack, blockTriggers, resolveCombat, checkDeaths, makeCreature, aiShouldCounter, cloneState, setG:v=>{g=v}, getG:()=>g, aiChooseAttack, aiPlanBlocks, DECKS});
Object.assign(globalThis.__sim,{cardValue, cardRatio, costCurve, ARCHETYPE, EF, MK, deckLife, EL_LIFE, SPF, SPMF, TIERF, BAL_MED, fuse, fuseParts, canFuse, partsOf, RECIPES, CONFLUENCE, TRIPLE_ELS, DUAL_ELS, L5OPT});
Object.assign(globalThis.__sim,{RPG_MAPS, RPG_ENCOUNTERS, RPG_TRAINERS, RPG_TEXT, RPG_TILE, RPG_START, RPG_DROPS, rpgRollDrops, RPG_STORY, rpgSpecKeys, RPG_QUESTS, RPG_REGIONS, RPG_ROSTERS, RPG_RANK_DECKS, rpgRosterPick, rpgMinorCard, rpgGenRegion, RPG_BIOMES, forgePick, forgeTarget, forgeTraits, CATALOG_ELS, newPlayer, summon, OVER, RPG3D_MOBS, RPG3D_FOLK, RPG3D_GUILD, RPG3D_HOUSES, RPG3D_TREES, PX_GROUND, PX_OBJ, PX_HOUSES, PX_MOBS, PX_HERO, PX_FOLK, PX_NPC_BEAST, PX_FURN, PX_STRUCT, PX_WALK, PX_DECO, PX_PLACE, RPG, rpgSlide, rpgBoxFree, RPG_HIT, rpgWalkable, rpgSubst, rpgSpeaker, rpgOk, rpgEntryKeys, RPG_NPC_TEXT, rpgList, rpgTod, rpgDoorLocked, rpgNpcXY, rpgIsAct, rpgEssenceRoll, rpgMinorEssence, rpgDeckable, RPG_COLL, rpgNewSave, rpgFixSave, rpgOwned, rpgOwnedOf, rpgStarterSet, rpgDeckProblems, rpgDraftFor, rpgDeckOf, rpgUseDeck, rpgDropDeck, rpgBuildableEls, RPG_MADS, rpgMadsNine, rpgConfSet, rpgConfUnlock});
X
echo built
