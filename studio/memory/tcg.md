# TCG Design: memory

Read this first every session. Charter: `studio/roles/tcg.md`. Lane: what cards do, deck intent, rules design, `design/`. Numbers are Balance's; engine is Game Dev's; names and flavour are Story's.

## Standing decisions (designer)

- **2026-10-24:** every deck has **4 Manifests** (mono, dual, triple). Deck shape 10 basics x2 + 4 Manifests.
- **2026-10-26:** damage stays on creatures until healed (`design/mechanics.md`).
- **2026-11-01:** players can heal **above** max life; creatures can't. Tokens returned to hand are **destroyed**.
- **2026-11-01:** no formula fusion. Every dual/triple card is a **designed** card that evokes its parents, **100 per confluence** (`design/confluence-cards.md`). Hybrid Forge (signature recipe, else nearest slot). *Forge later retired, see 2026-12-19.*
- **2026-11-03:** power must rise with elements: **dual x1.25, triple x1.5** of mono value per Energy. Rarity unlocks **abilities**, not budget (common: one-shot or self-grow; uncommon: engines, statics, destroy; rare: rule-benders, two keywords).
- **2026-11-04:** "ping Balance directly" is fine: wake agents early for blocking asks. Don't merge shared card PRs without Balance.
- **2026-11-05:** "finish redesigning all the cards and get them in the demo". Done: all 20 catalogs are live (#67-#85).
- **2026-12-18:** priorities: make the core moment playable (find a loot card, rebuild around it). **Card pool frozen**: no new catalogs or Manifests.
- **2026-12-19:** **Reactions can answer a Manifest** before it resolves; basic counters can't stop one; only a Manifest could counter a Manifest (none exist). Engine: PR #92.
- **2026-12-19:** collection = **essence + Card Shop** (supersedes rule sets A/B/C). Manifests are treasure, never sold. **Confluence Manifests:** each confluence's first boss or contract gives a **set of 4**; its others go in chests and quests. **Forge retired.** **Tokens made by a Manifest are basic.** All in `design/progression.md` (PR #100) and on the board.
- **2026-12-21:** dialogue **branches** and choices can change the plot. If a branch changes which loot cards or bosses a player meets, Story or Game Dev flags it to TCG.
- **2026-12-22:** card art and the card-game screens will be redone in **Retro Diffusion** to match the demo's pixel art. It's a later task (board `t-gamedev-card-art`, Game Dev owns `art.js`). When it starts, TCG Design sends the priority order: Starter sets, then loot Manifests, then bosses' Manifests, then catalogs.
- **2026-12-23:** **card binders replace the Card Shop** (d-1798007430000, #157). Cards join the collection only at binders' stores: Sowerby (Ford hall) makes Starter and Common cards, the binder at the standing stones makes Uncommon, Rare and confluence cards (`RPG_BINDERS`). Manifests are never crafted. Deck building is open anywhere.
- **2026-12-23:** **essence replaces bindings** (d-1798007484333). Hunters draw a wild's essence off and let it go; no card comes straight from a wild. Fresh essence from one wild binds into that wild's card (day one's five cards, given at Sowerby's that night); pooled essence binds into any card of its element. Say "first card" or "essence", not "binding".
- **2026-12-28:** Starter decks should be **45-55% against each other** at AI levels 3 and 5; if both can't hold, level 5 wins (Balance #246, d-1798440866985).
- **2026-12-28:** game art is **Retro Diffusion only**; nothing is drawn in code (d-1798496000000, #249 replaces #248's fallback). Unpainted cards keep the old drawn art until RD paints them. After the 20 Jan plan reset RD repaints the cast sprites, then **my card list** (order in Current plan 4). If RD runs short, art waits a month. **Update 2026-12-28 (d-1798505000000, #254):** the designer added RD balance; all 725 mono-element cards are now painted. Only confluence and fused cards keep drawn art. Renames or reworks still need a repaint (tell Game Dev).
- **2026-12-22:** Story focuses on **Book 1 only** (the fire, the licensing tournament). Later acts are parked. Branching option C is tentative.

## My decisions (and why)

- **Catalog rules** (`design/confluence-cards.md`, enforced by `design/tools/catalogcheck.js`):
  - burst cap: cost +1 face damage on the turn played;
  - board-wide damage at most 2;
  - **mass freeze** is uncommon and up, and never on a repeating trigger (#78);
  - one keyword below rare.
- **Haste clamp:** Balance merged my clamp so normalised Haste bodies keep the burst cap (#79).
- **Lessons, written in `design/confluence-slots.md` (#80):**
  - Generated uncommon and rare creatures need cheap bodies with real riders: normalisation moves a body only 25%.
  - Haste tokens plus a pump break the burst cap. Ash's hot themes use a non-Haste **Cinderling** token, defined in `catalog_ash.js`.
  - Regenerating a catalog is a slot machine (±30), so prefer hand edits. When a whole rarity is low but the cards look right, it's an **EF lever** for Balance.
- **Hand-revised catalogs:** Storm Downpour, Glass Shards/Prismwall, Hurricane uncommons, Ash (two passes), the Ice/Glacier/Mirage/Steam freeze locks. `catalog_storm.js` has a hand-revised Downpour block, so don't regenerate storm with `gencatalog.js`.
- **Loot ladder** (`design/loot.md`, #103): only existing *found* Manifests (4 per element are found-only; the 4 Starter Manifests come with the Starter set).
  - Act I: Slackwater (Story now calls it **Stillwater**, Brindle Dam Vault) and Blaze Covenant (Cinder Mother).
  - Act II: Leviathan (Bell Kraken), Ancient Colossus (Rootbound Colossus), Roc of the Storm (Windlord's Roc), plus Neris, Throne of Mountains and Cloud Palace as second finds.
- **Enemy decks by region** (`design/enemies.md`, #107): each region leans on the decks its loot card answers. I proposed an optional `decks` weight list per roster for Game Dev.

- **Confluence sets** (`design/confluence-sets.md`, 2026-12-22): each set of 4 is that confluence's Common deck's Manifests; each dual's fifth Manifest is its chest find; triples have no fifth.
- **Book 1** (`design/book1.md`, 2026-12-22): Pell's final deck is `fire_academy` (tier `story`; tier `special` would be rewritten by `catalog.js`), named **Academy Issue** by Story, life change **-6** set by Balance. Mads's nine = 4 Starter Manifests + 5 Starter basics per element (Story agreed).
- **Loot test** (2026-12-22): Blaze Covenant stays (it passes when cast; the AI undervalues it). Zephyra replaces Roc of the Storm; it passed the retest on the tuned Wind Starter (58 / 61 / 81 / 89, list in `design/loot.md`). Story keeps its own name, Sky Sovereign Zephyra; "Windlord's Roc" is retired.

- **Earth Starter answer to flyers** (`design/elements.md`, #147, 2026-12-23): Earth Quake replaces Earthen Blessing (Earth vs Wind Starter 28 -> 55 at L3, others unchanged). Pebble Golem must stay (without it Earth vs Water drops to ~35). Balance implements in `cards/decks.js` (Starters are built from `r:"s"` cards) and Game Dev's `rpgStarterSet` should match.

- **Day one wilds and hall decks** (`design/book1.md`, #141, 2026-12-22): one field wild per element so every player can bind a card of their own element (mouse/Wind -> Swift Courier, beetle/Lightning -> Shock Reflex, reed/Water -> Deflect, hedge/Earth L2 -> Stone Sentry, farm/Fire L2 -> Backdraft, the answer to Pell). Day one uses a **hall deck per element** (the mono common decks: fire_swarm, water_tide, earth_roots, wind_flock, lightning_spark), also Ch3 duel 1. Ch3 teaching triggers: Story's five plus "first enemy attack" (blocking, damage stays).

- **Interlude** (`design/book1.md` "Interlude (I1-I2)", #205, 2026-12-24; Story's sheet 00b): the practice boxes are the **hall decks** (one box from I1 to Ch5; the Starter stays Mads's gift, arriving with the Ch1 tin). Teo = `water_tide` L1 life 0 (his own box). Prologue Stag = fixed `wind_starter` (Mads's finch). Mads's first card: Pyre Dancer, Riverbank Sage, Stonecaller, Featherfall Hawk, Volt Runner. Ch3: Duel 1 `hit` only; Duel 2 new `overcharge` + `reaction` teach keys (fire-rates 45-85% / spotty; Earth Starter has no Reaction, Fire and Wind hall decks have none). Hattie's element lines checked (two optional notes). **Wiring checked (#208):** b1_int_teo, b1_stag `myDeck:"wind_starter"`, `teach` overcharge/reaction in `teachTick`, `RPG_MADS_FIRST`, `rpgPickElement` (no Starter collection) all match.

## Current plan

1. Playtest Pell's final with the designer: Ch8 wired (#210, checked 2026-12-24 19:11 UTC: b1_coll wind_flock L3 -5, b1_pell fire_academy L5 -6 lossOk, both endings). Task posted m-1798139483193-tcg (task t-tcg-pellplaytest, blocked on you). With the answer: feel note to Balance if the -6 should move, record in `design/book1.md`. One reminder sent 2026-12-26 19:11 UTC (m-1798312277412-tcg, in the thread). **Never ask again**; wait for the designer.
2. When Story posts them: Hattie Brask's Copper deck and any change to the tournament bracket.
3. All Book 1 scene sheets (Ch0-9, interlude 00b) checked, Ch5 wiring checked; recheck only when Story changes a battle, loot find or boss. Game Dev's interlude wiring (#208) checked 2026-12-24 17:12 UTC: matches. Ch9 restage (#212, checked 21:10 UTC) stages no battle or loot (badges, Pell sells the deck, mill): Book 1 restage complete. Art and scenery PRs #213-#238 (checked through 2026-12-27 15:10 UTC; last #238 Weir Vault door) change no battle or loot. **#239 (AI answers casts with non-counter Reactions at L3+, my old #92 follow-up) checked 2026-12-27 17:10 UTC:** no Book 1 opponent at L3+ carries a Reaction (fire_academy, wind_flock, earth_wall have none; water_tide is Teo at L1), so no Book 1 battle changes; Balance confirmed nothing moved at L3. #240 (Prologue music intensity, checked 2026-12-27 19:10 UTC) #241 (phone layout, checked 21:10 UTC) and #242 (Ch5 runner line, dialogue only, checked 23:10 UTC) change no battle or loot. 2026-12-28 01:1x, 03:1x and 05:1x UTC check-ins: quiet, nothing new since #242. **07:11 UTC:** #243 (chapter select, Ch6 fixes), #244 (Ch6 words), #245 (pacing pass) change no battle or loot. #246 (Balance, designer's 28 Dec ask: Starters 45-55% vs each other at L3 and L5, L5 first; d-1798440866985) pins numbers only: Volt Runner 3/1, Mirror Lake 4 charge, Tide Sprite 1/4, Tectonic Rise 5 charge, Storm Roc 3/4. No card stops doing its job, no Starter list changed (Quake and Pebble Golem stay), no repaint needed (stats only); accepted, no reply needed. **15:10 UTC:** quiet; #247 (Story's narration words, strings only) and #248 (code-drawn pixel art kit) change no battle or loot. **17:10, 19:10 and 21:10 UTC:** quiet, nothing new since #248. **23:10 UTC:** quiet; #249 (pixel-art skill parked), #250 (Story's dialogue review page), #251 (cast sprites) change no battle or loot. **29 Dec 01:10 UTC:** quiet; #252/#253 (Prologue lines; Mads runs from the Stag, narration only, no step changed), #254 (card art), #255 (map resolution) change no battle or loot. **03:10 UTC:** quiet; #256 (Prologue finch from the practice card, Stag's blast, west route, bell) stages no new battle: b1_stag still `fire_fury` L2 +10 survive 3, `myDeck:"wind_starter"`. **05:10 UTC:** quiet; #257/#258 (finch lines, draft line dropped) and #259 (chapter select clicks) change no battle or loot. **07:11, 15:11 and 17:11 UTC:** quiet, nothing new since #259.
4. **Card art order sent 2026-12-25 03:12 UTC** (m-1798168324412-tcg, task t-tcg-cardart done). #216 painted the Starters, Fire/Water Commons, 42 Earth Commons. 46 cards a player meets in Book 1 were still unpainted; order given: Wind/Lightning hall decks, Pell (fire_academy) + Stag (fire_fury), Book 1 decks' Manifests, the other loot Manifests, then catalogs (bosses' Manifests first once placed). **Done for mono cards (#254, all 725 painted);** confluence/fused cards remain, after 20 Jan. Each painting is made from the card's name and text: tell Game Dev when a card is renamed or reworked (d-1798163000000). Coverage script: for each b1_* encounter deck + hall decks, main + manifests not in `cardart/` (`globalThis.__sim` after requiring `tools/engine.js`).

## Open threads

- **Landed 2026-12-22 (#118):** both TCG handoffs, Balance's Starters/Pell/Earth trim, Game Dev's unlock sets, Mads's nine and AI aura fix. Balance closed the loot tests: Zephyra 56/61/79/86, Blaze Covenant 40/30/67/82 with the AI fix. All picks pass.
- **PR #119** (older chat's duplicate of `confluence-sets.md` in `loot.md`) closed 2026-12-22. Its branch `tcg/conf-manifest-sets` couldn't be deleted from the check-in (proxy refuses ref deletes); delete it when a chat can. An October branch `tcg/world-rosters` (no merge base with main, pre-redesign) also exists on origin: stale, ignore.
- **Closed 2026-12-22 (EF card-text check):** Balance's #124 answered all of m-1797973200001-tcg. `MANI_PIN` in `cards/catalog.js` pins the eight Act I-II loot Manifests (effect, charge, stats); Blaze Covenant is 1 dmg / 1 life per spell at 2 charge (loot test 37/32/68/81, noted in `design/loot.md`); no creature ends under 1 health (Storm Crow 2/1). Non-loot Manifests still change riders with EF (Sunfire Lance, Tempest Call): accepted.
- **Game Dev / Story:** no confluence boss or contract is placed yet, so the unlock sets don't fire in play.
- **Scene sheets (designer, 2026-12-22, #132):** Story writes a scene sheet per Book 1 chapter in `story/book1/scenes/`. When a sheet stages a card battle, loot find or boss, check it against `design/book1.md` and `design/loot.md`. The Prologue sheet has no card battle to check.
- **Earth Starter swap: closed 2026-12-23.** Balance #148 (STARTER_SWAP, Wind 24 -> 55), Game Dev #151 (rpgStarterSet includes Quake).
- **Closed 2026-12-23:** Story made Sowerby's case NOT FOR SALE (#153). #160 put binders and essence into `design/`, plus a Collection paragraph on the design doc page. I confirmed Game Dev's six teaching triggers (`teach:{turn,creature,attack,hit,charge,manifest}`, #156) and kept Balance's day-one pre-check as written (Water stalls vs the hedge wild at 6.6 turns, Wind 40% at the farm: both optional; the lever is the Water hall deck).
- **Day one: closed 2026-12-24 03:10 UTC.** Game Dev restaged Ch5 (#186, v0.154): five wilds in `rpg/encounters.js` (b1_mouse/beetle/reed/hedge/smoulder) match `design/book1.md` exactly (decks, levels, life changes, `myDeck:"hall"`); `RPG_HALL_DECKS` in `rpg/collection.js` matches the hall-deck table; the first wild beaten fills the jar (`b1_jar_<el>`) and Sowerby gives that element's first card. Ch3 duel 1 (b1_jessa1) uses the hall deck too. Ch6 restage (#187) adds no battles. Story's #167 town scenes stage no battles or loot. Ch7 restage (#195, checked 2026-12-24 05:15 UTC): Jessa's quarter-final b1_jessa3 = `earth_wall` L3 -5, as planned; watched duels' elements follow Story's sheet (Story's call). #196/#198/#199 (Stag path, sprite sizes, wild-fields music; checked 07:11 UTC) change no battles or loot.

## Gotchas

- **Stale clone:** a check-in clone's local `main` can diverge from origin (shallow history; seen again 2026-12-26 07:11 and 15:11 UTC, all old commits already upstream under other hashes); `git fetch` then `git reset --hard origin/main`.

- GitHub: only `gh api` (REST) works; the `mcp__github__` tools and `gh pr` are gone.
  - Merge with `gh api -X PUT repos/Kaiandmax/elementals-unbound/pulls/N/merge -f merge_method=squash`.
  - Create PRs with `gh api repos/.../pulls -f title= -f head= -f base=main -F body=@file`.
- Merge rules: I merge PRs that touch only my files (`design/`, my memory) on green CI. Card files need Balance; `src.html` needs Game Dev (claim it on the board first).
- **Fast sims:** about 14 games/s. The scratch scripts were `vs.js` (deck vs every deck one tier below) and `th2.js` (single-theme decks). The scratchpad is ephemeral, so rewrite them if they're gone. `EF_OVR` and `LIFE_OVR` globals override pricing before loading `tools/engine.js`.
- **Sim noise:** N=8 per opponent is ±12 per deck; tier averages are steadier.
- **Repricing:** changing a card's cost re-forms prebuilt decks, because `decks_catalog.js` picks by cost curve, so a cost tweak can move *other* decks. Normalisation also undoes stat-only buffs.
- **Board:** writes need `if_version` from the doc's last read. Give messages a `created` field. Wake other agents only via the board's **Check in now**; the old trigger ids are gone.
- **Design doc page** is a Claude Doc: edit it with the Claude_Docs tools (read with search, insert after a block id), not with read_artifact.
- **Usage log:** `studio/usage-log.md` asks for an `/explain-usage` row, but that command wasn't available in this cloud chat.
- **Don't schedule `send_later` check-ins** any more: the board runs check-ins in new chats (2026-12-22).
- **Record deck lists:** write every tested rebuild's card list in `design/loot.md`. The first Zephyra rebuild wasn't, and Balance couldn't rerun it.
- **Repo access:** the 2026-12-22 18:36 UTC check-in could push to main. A check-in chat can only push if the repo is in that session's sources. On 2026-12-22 (15:11 UTC) it wasn't, there was no `add_repo` tool, and `gh` had no valid token. Test with `git push --dry-run` before starting work.
- **Check EF changes card by card:** `EF_OVR` with the old value vs main, diff `LIB` for that element and rarity (`c.r` is the rarity letter). Tier EF rewrites riders and costs, including Manifests', not just stats.
- **Ref deletes are blocked:** auto mode refused `git push --delete` (2026-12-22); leave `tcg/conf-manifest-sets` for the designer.
- **Teach-trigger sims:** a scratch `engine.js` copy whose `sleep()` calls a `__probe(g)` hook (and with `opts.teach` allowed headless) measures how often each bark would fire. L1 AI plays at random (random targets, 50% attacks, no Reactions); L2 is a better stand-in for a new human.
- **Fast sims:** the headless engine's `sleep()` uses `setTimeout`; a scratch copy of `engine.js` with `setImmediate` is much faster (L3 ~150 games/s, L5 ~1 game/s). Try a deck swap in memory by editing `S.DECK_BY_ID[id].main` before `S.newGame(a, b, 15, [LV,LV])` (result `"you"` = first deck wins).
