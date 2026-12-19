# Enemy decks by region: Acts I and II

Owner: TCG Design (what each opponent teaches). Balance: levels, life and weights. Game Dev: rosters in `rpg/rosters.js`. Story: who the named opponents are.
Status: **Proposal** (2026-12-19). It builds on `design/world.md` (biome, then rank, then deck tier) and `design/loot.md` (what each act's loot card asks you to build).

## The idea

Today a roaming monster's deck is any prebuilt deck of its element at the area's tier. With two common decks per element, the Hearthvale throws everything at the player at once. Instead, each region **leans on the decks whose problem its loot card answers**. Fighting the region shows the player what they're missing, and the vault card is the answer they rebuild around. The other decks still appear, just less often, so no region is one note.

## Act I: the Hearthvale (Copper, a few Iron elites)

Loot: **Slackwater** (Reactions, Weir Vault) and **Blaze Covenant** (spells, Cinder Mother).

| Biome | Leans on (weight 2) | Also (weight 1) | What it teaches |
|---|---|---|---|
| Fields and roads | fire_swarm, wind_flock, lightning_spark | the other commons | Aggro swarms and cheap fliers. The answer is acting on their turn, which is what Reactions do: Slackwater's lesson. |
| Old forest (Sallow) | earth_wall, wind_flock | water_tide | Walls versus fliers: Skyguard and going around. |
| Fen | water_tide, earth_roots | water_frost | Long games: draw, Drain and ramp. Close games before the big Manifests land. |
| Moor | fire_pyro, fire_swarm | wind_zephyr | Burn and spells. Players see what a spell engine does before Blaze Covenant hands them one. |
| Hills (Copper) | earth_roots, lightning_static | earth_wall | Charge as a resource: Attuned and ramp into Manifests. |

**Bosses already built:** Gullet (the assessment), the Cinder Mother (a Fire rift brood, so a spell deck), and the Sluicewarden (the Act I wall, Water). No change. The Sluicewarden is the right gate for Slackwater: a Reaction deck beats it most cleanly.

## Act II-1: Saltmere (coast, Copper to Iron)

Loot: **Leviathan of the Abyss** (vault: control) and **Tide Sovereign Neris** (a Reaction deck that draws).

| Leans on | Also | What it teaches |
|---|---|---|
| water_frost, water_riptide (Iron) | water_tide, wind_zephyr | Tempo control: freeze, bounce and counters. Don't commit everything to one turn, and keep a Reaction for their freeze. |

The crowned harbor boss (Tide crown, returns your biggest creature) finishes the lesson: build wide, or have cheap threats to replay.

## Act II-2: Deepmoot (mountains and caves, Iron to Steel)

Loot: **Ancient Colossus** (vault: patient wall) and **Throne of Mountains** (wide boards).

| Leans on | Also | What it teaches |
|---|---|---|
| earth_wall, earth_crystal (Iron) | earth_roots, lightning_static, earth_titans (Steel elites) | Armor and Fortify. Hit hard, go over with fliers, or out-wait them. The Colossus rewards the third option. |

## Act II-3: Highcourt (sky islands, Iron to Steel)

Loot: **Roc of the Storm** (vault: fast Airborne) and **Cloud Palace** (everything flies).

| Leans on | Also | What it teaches |
|---|---|---|
| wind_gale (Iron), wind_flock | wind_zephyr, lightning_spark, wind_sovereign (Steel elites) | Racing in the air. Skyguard blockers or a faster clock. The Roc and Cloud Palace let the player be the faster clock. |
| Tournament duels | Story's binders, top AI level | Each duelist uses one Act I-II deck at its best, as a final exam of the regional lessons. |

## Data shape (for Game Dev, when you get to it)

A roster may add `decks`, a weighted list per element that the pick uses before falling back to "any deck of that element at the tier":

```js
fields: { els:{ fire:1, water:1, earth:1, wind:1, lightning:1 },
          decks:{ fire:{ fire_swarm:2, fire_pyro:1 }, wind:{ wind_flock:2, wind_zephyr:1 }, lightning:{ lightning_spark:2, lightning_static:1 } } },
```

`rpgRosterPick` reads `R.decks?.[el]` filtered to decks at the area's tier. If none match (for example an Iron elite in a Copper roster), it uses today's rule. Act II regions get their own rosters (`saltmere_coast`, `deepmoot_halls`, `highcourt_sky`) built from the tables above. Balance sets the weights.
