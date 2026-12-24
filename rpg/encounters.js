/* ---- RPG encounter tables (owner: Balance) ----
   Placeholder numbers from Game Dev so the overworld prototype is playable. Balance owns every value here.
   A table (for roaming monsters with `table:`; regions now use rpg/rosters.js): { grace, list:[{ deck, level, lifeMod, w }] }
     grace   steps after a battle before roaming monsters can start another
     deck    an enemy deck id from cards/decks*.js
     level   AI level 1-5
     lifeMod added to the enemy deck's element life (a normal encounter is -5)
     w       relative weight when picking from the list
   Trainers (NPC battles) use the same { deck, level, lifeMod } shape in RPG_TRAINERS. A boss monster adds
   boss: { bars:[8,8], slowStart:true, clearOnBreak:true, breakHeal:3 } (design/bosses.md): bars are the extra life bars
   (phases = bars + 1), slowStart gives 2 Energy a turn in phase 1, breakHeal heals the player and draws 1 on each break;
   energyByPhase:[2,3,4] overrides the Energy per turn by phase. name: what the battle screen calls the opponent. */
const RPG_ENCOUNTERS = {
  town_grass: { rate:0.10, grace:3, list:[
    { deck:"water_starter", level:1, lifeMod:-5, w:3 },
    { deck:"earth_starter", level:1, lifeMod:-5, w:3 },
    { deck:"wind_starter",  level:1, lifeMod:-5, w:2 } ] },
  route1_grass: { rate:0.12, grace:3, list:[
    { deck:"fire_starter",      level:2, lifeMod:-5, w:3 },
    { deck:"lightning_starter", level:2, lifeMod:-5, w:3 },
    { deck:"wind_flock",        level:2, lifeMod:-5, w:2 },
    { deck:"water_tide",        level:2, lifeMod:-5, w:2 } ] },
  // Act I demo (Story's proposals in story/demo/act1.md; Balance tunes):
  // Balance (2026-12-19): Act I wilds L3 -> L2 (a Starter won 42-67% in 4.1-4.8 rounds; now 73-80%, ~4.1). earth_crystal
  // stays weight 1. (2026-12-22) Its deck was trimmed (EF earth:u 1.399 -> 0.9), so life -7 -> -5: a Starter wins ~80%.
  route1_iron: { rate:0.12, grace:3, list:[
    { deck:"water_riptide", level:2, lifeMod:-5, w:2 },
    { deck:"water_frost",   level:2, lifeMod:-5, w:2 },
    { deck:"earth_crystal", level:2, lifeMod:-5, w:1 } ] },
  orchard_grass: { rate:0.12, grace:3, list:[
    { deck:"fire_swarm", level:2, lifeMod:-5, w:3 },
    { deck:"fire_pyro",  level:2, lifeMod:-5, w:3 },
    { deck:"wind_flock", level:2, lifeMod:-5, w:2 } ] },
  vault_shallows: { rate:0.12, grace:3, list:[
    { deck:"water_riptide", level:2, lifeMod:-5, w:3 },
    { deck:"water_frost",   level:2, lifeMod:-5, w:3 },
    { deck:"earth_crystal", level:2, lifeMod:-5, w:1 } ] }
};
/* Rewards (designer, 2026-12-19, board 24vd7qm4cbqmop6cx4py): duels drop essence, a currency of the enemy deck's
   element, instead of cards. Card binders infuse basic cards of that element with it (RPG_BINDERS in rpg/collection.js; designer 2026-12-23), so no card is
   a grind to farm and players can save for a few rares or buy many commons. Dual and triple enemies drop their
   confluence's essence (it will buy confluence cards later, unlocked by the story). Manifests stay treasure: they come
   only from chests, quests and story duels.
     essence     [min, max] essence per won duel, by kind of fight (uniform between them)
     tier        multiplier by the enemy deck's tier (stronger decks pay more)
     elite, boss multipliers for an elite roaming monster and a boss fight
     confluence  multiplier for dual/triple essence (it is scarcer)
     prices      essence per basic card in the shop, by rarity (s starter, c common, u uncommon, r rare)
     minor       [min, max] essence in a minor chest at Tin, scaled by the chest's rank like duel rewards */
// Balance (2026-12-19, tools/shop.js): about 1,130 wins (~94 h) to buy every basic card of all 25 essences. A wild win pays
// ~10 / 20 / 35 / 45 by enemy tier (starter / common / uncommon / rare), confluence enemies ~40 / 70 / 90; a rare costs
// ~5 wins of saving at Copper and ~2 at Steel. Trainers pay ~1.5x a wild, bosses x3.
const RPG_DROPS = {
  essence: { wild:[9,11], trainer:[14,16] },
  tier: { starter:1, common:2, uncommon:3.5, rare:4.5, special:4.5, story:4.5 },
  elite: 1.5, boss: 3, confluence: 2,
  prices: { s:5, c:10, u:30, r:100 },
  minor: [10, 15]
};
const RPG_TRAINERS = {
  // Book 1 (v0.89, story plan https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC). Placeholder decks and numbers from Game Dev:
  // Balance owns the numbers and TCG Design picks Pell's final deck (board m-1797924867498-story). survive: you win by lasting
  // that many enemy turns (the Prologue can't be won outright). lossOk: losing carries the story on instead of sending you home.
  // Balance (2026-12-22, tools/actchk.js, player AI L3 on a Starter): the must-win duels, Jessa 3 and Coll, life -3 -> -5
  // (~60% -> ~70-74%). The Stag is held ~79% of the time; practice duels 72-83%; wilds 100%. Pell ~24% with fire_swarm (target
  // 20-30%); with TCG Design's fire_academy, life -6 gives ~29% (-5 gives ~19%, -7 ~35%).
  b1_stag:   { name:"The Burning Stag", deck:"fire_fury", level:2, lifeMod:10, survive:3, lossOk:true, music:"battle-stag", myDeck:"wind_starter" },   // no element picked yet: the Wind Starter (TCG #205), a flock of small birds
  b1_int_teo: { name:"Teo", deck:"water_tide", level:1, lifeMod:0, lossOk:true, myDeck:"hall", music:"battle-contract" },   // the interlude's tutorial duel (TCG #205)
  b1_jessa1: { name:"Jessa", deck:"earth_starter", level:2, lifeMod:-3, lossOk:true, myDeck:"hall", music:"battle-contract" },
  b1_jessa2: { name:"Jessa", deck:"earth_wall", level:2, lifeMod:-3, lossOk:true, music:"battle-contract" },
  b1_sprite: { name:"Grass sprite", deck:"wind_starter", level:1, lifeMod:-5, music:"battle-wild" },
  // Chapter 5's field wilds (TCG Design, design/book1.md; Balance pre-check m-1798003313445-balance): played with the hall deck.
  b1_mouse:  { name:"Harvest Mouse", deck:"wind_starter", level:1, lifeMod:-6, myDeck:"hall", music:"battle-wild" },
  b1_beetle: { name:"Spark Beetle", deck:"lightning_starter", level:1, lifeMod:-6, myDeck:"hall", music:"battle-wild" },
  b1_reed:   { name:"Reed sprite", deck:"water_starter", level:1, lifeMod:-5, myDeck:"hall", music:"battle-wild" },
  b1_hedge:  { name:"Thornback", deck:"earth_starter", level:2, lifeMod:-5, myDeck:"hall", music:"battle-wild" },
  b1_smoulder: { name:"Smoulder", deck:"fire_pyro", level:2, lifeMod:-3, myDeck:"hall", music:"battle-wild" },
  b1_jessa3: { name:"Jessa", deck:"earth_wall", level:3, lifeMod:-5, music:"battle-tournament", musicHalf:"battle-jessa" },   // Jessa's theme once she's half beaten (Music's cue table)
  b1_coll:   { name:"Coll", deck:"wind_flock", level:3, lifeMod:-5, music:"battle-tournament" },
  b1_pell:   { name:"Pell", deck:"fire_academy", level:5, lifeMod:-6, lossOk:true, music:"battle-rival" },
  // The Prologue (story/demo/prologue.md): Tin wild duels, Story's proposals pending Balance.
  pro_mice:      { name:"Ember mice", deck:"fire_starter", level:1, lifeMod:-5 },
  pro_sprite:    { name:"Well-sprite", deck:"water_starter", level:1, lifeMod:-5 },
  pro_hound:     { name:"Young gale-hound", deck:"wind_starter", level:1, lifeMod:-5 },
  pro_straggler: { name:"Gale-hound straggler", deck:"wind_starter", level:1, lifeMod:-5 },
  pro_thatch:    { name:"Ember wild", deck:"fire_starter", level:1, lifeMod:-5 },
  pro_ewe:       { deck:"earth_starter", level:1, lifeMod:-5 },
  // Balance (2026-12-19, tools/actchk.js, player AI L3 on a Starter / on common decks): Prologue gale-hounds L2 -> L1 (54-60% -> 100%;
  // the other Prologue duels were already ~100%). Gullet bars 8 -> 6 (76% / 8.7 rounds -> ~80% / 7.6). Brann life -3 (44% -> 59%).
  // Pell life -3 (30% -> 44%, 64% on commons). Cinder Mother life -5, bars 8,8 -> 6,6,6, breakHeal 3 -> 4 (45% / 5.6 rounds -> 55% / 6.3).
  // Sluicewarden life -3 -> -5 (still the Act I wall: ~40% on a Starter, ~60% on commons).
  // Act I demo. AI levels by designer rule (d-1792866671427): boss monsters 3-4, NPC duels 3-4, rivals 5.
  // Boss shapes from design/bosses.md; bars, life and level are Balance's to tune.
  // Balance (2026-11-02): Frostbind, not Tidecaller. Vs the five Starters at L3 (400 games): Tidecaller 87% player wins and
  // 43-100% by element; Frostbind 65%, 30-82%, about 8 rounds.
  a1_gullet: { name:"Gullet", deck:"water_frost", level:3, lifeMod:0, music:"battle-gullet",
    boss:{ bars:[6], slowStart:true, clearOnBreak:true, crown:"lurker" } },
  a1_brann:  { name:"Brann", deck:"earth_wall", level:3, lifeMod:-3, music:"battle-contract" },
  a1_pell:   { name:"Pell", deck:"fire_swarm", level:5, lifeMod:-3, music:"battle-rival" },
  a1_mother: { name:"The Cinder Mother", deck:"fire_fury", level:3, lifeMod:-5, music:"battle-cinder-mother",
    boss:{ bars:[6,6,6], slowStart:true, clearOnBreak:true, breakHeal:4, crown:"brood", side:{ name:"The Brood", hp:3, crew:"Brann and Dove", token:"ember" } } },
  // Balance (2026-11-02): bars 8,8 -> 5,5 and 3 less life. An Iron player with commons won 22%; now 34% with commons and
  // 69% with uncommons.
  a1_warden: { name:"The Sluicewarden", deck:"earth_titans", level:3, lifeMod:-5, music:"battle-sluicewarden",
    boss:{ bars:[5,5], slowStart:true, clearOnBreak:true, breakHeal:3, crown:"sealwork", side:{ name:"The serpent's brood", hp:3, crew:"Brann, Dove and Pell" } } }
};
