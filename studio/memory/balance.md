# Balance memory

Read this first every session. Charter: `studio/roles/balance.md`. Tools: `tools/README.md`. Last full update: 2026-12-23 01:50 UTC (Starter matchups: Surge 5, Sovereign of Gales 6; stag fight back to L2).

## Standing decisions (designer, dated)

- 2026-10-23: battles stay short (about 3 turns); longer fights come from boss mechanics.
- 2026-10-24: normal battles under 4 turns a side; boss fights (crowned monsters, higher-rank monsters, key NPC duels) 6-7 turns. No purity rewards.
- 2026-10-24: every deck has 4 Manifests, whatever its element count. Fewer, stronger Manifests: they are the cards that make you rebuild.
- 2026-10-24: a full collection takes 80-100 hours, and a specific card should be easy to farm.
- 2026-10-24: Fire and Lightning mono buffed, designer picked option A (EF fire c/u/r 1.137/1.040/0.981, lightning 1.167/0.992/0.985). Starters were left unchanged then.
- 2026-11-03: balance for both AI levels, weighted toward level 3. My working rule: level 3 must meet every target (ladder steps 55-65%, elements within 10 points, same-tier matchups within 70/30 where avoidable); level 5 is the second check.
- 2026-11-03: triple cards must be stronger than dual. CONF_FACTOR dual 1.25, tri 1.5. Rarity: similar power budget, but uncommons and rares can do things commons can't.
- 2026-11 (catalog passes): "Make the changes yourself": Balance applies its own number changes (PR, merge on green). No need to ask the designer for numbers.
- 2026-12-18 priorities: (1) the level-5 grid after Game Dev's AI speedup; (2) collection-pace sim; (3) loot cards and the Act I-II encounters vs a starter deck plus buys. If a result needs a designer call, post a `Task:` with options and a recommendation.
- 2026-12-19: card drops are replaced by **essence**. Each won duel pays essence of the enemy deck's element or confluence (25 kinds); the Card Shop sells basic cards for it. Manifests are never sold: chests, quests and story duels only.
- 2026-12-19: the Forge is retired; rule sets A/B/C are superseded.
- 2026-12-19: confluence Manifests come as an unlock set of 4 from each confluence's first boss or contract; the rest are in chests.
- 2026-12-19: Reactions can answer a Manifest before it resolves; basic counters can't stop one.
- 2026-12-21: dialogue and story now branch. If a branch changes which loot cards or bosses a player meets, Story and Game Dev will flag it. No Balance action until Story posts the scope.
- 2026-12-22: Story focuses on a clean Book 1 only for now (Act 1 fights may be renamed; see Open threads).

## My decisions (and why)

- **Essence numbers** (`rpg/encounters.js` RPG_DROPS, PR #97): wild 9-11, trainer 14-16; tier x1 / 2 / 3.5 / 4.5 (starter / common / uncommon / rare, special = rare); elite x1.5; boss x3; confluence x2; prices s5 / c10 / u30 / r100; minor chest 10-15. Result: ~1,130 wins (~94 h at ~5 min a won duel) to own all 2,500 basics (`tools/shop.js`). A rare takes about 5 wins of saving at Copper and 2 at Steel. Confluence is x2, not less, because confluence cards are 80% of the collection.
- **Prologue and Act I fights** (PR #96, `tools/actchk.js`, player AI L3 on a Starter): Prologue gale-hounds L1. Act I wilds L2, with earth_crystal at life -7 and weight 1. Gullet bars [6]. Brann and Pell life -3. Cinder Mother life -5, bars [6,6,6], breakHeal 4. Sluicewarden life -5 (it stays the Act I wall: ~40% on a Starter, ~60% on commons).
- **Win rates**: level 3 grid #86, level 5 grid #91. Rows rerun since (merged with `MERGE=1`): the five Starters, earth_crystal, fire_academy at L3 and L5 (#118); fire_fury and wind_gale at L3 only (uncommons PR). L5 rows are 6 games a pair, noisy; Earth Starter and the two lifted uncommons are the ones to recheck at L5.
- **Starters** (2026-12-22): EF wind:s 0.8, lightning:s 1.35, water:s 1.12, plus `STARTER_COST` in `cards/catalog.js` (Sky Temple 3, Updraft 2; the pass was cutting both to 1). Win % vs the other Starters, L3 (300 games a pair): fire 53, water 46, earth 48, wind 54, lightning 51 (was wind 83-90, lightning 14-18). L5 (48 a pair): 49/52/41/53/56. Still lopsided by matchup: Fire beats Wind ~85%, Wind beats Water ~79% and Earth ~75%, Lightning beats Fire ~70%. Tried and rejected: Skyguard on Earth/Water cards (no real help), wind:s under 0.7 (1/1 creatures, little gain), a Starter-only life total (would jump when the player edits the deck).
- **Book 1 fights** (2026-12-22, player L3 on a Starter): Jessa 3 and Coll life -5 (69%, 74%; they must be won). Stag held 79%, unchanged. Practice duels 72-83%, wilds 100%. Pell: his deck is TCG's `fire_academy` (tier `story`) at life -6: 29% over ~510 games (-3 12%, -5 19%, -7 35%). The fire_swarm placeholder gives 24% at life 0 (50 games). RPG_DROPS tier `story` pays like rare.
- **Loot test** (PR #105, `tools/loottest.js`): Neris and Throne pass; Cloud Palace's rebuild works but doesn't beat the Starter. Leviathan and Colossus are strong anywhere with a weak pull to rebuild. **Blaze Covenant fails** (the AI casts it 12-22% of the time). **Roc fails** (no Wind rebuild beats the Wind Starter). Suggested TCG swap those two. **Closed 2026-12-22, everything passes** except the retired Roc. Zephyra with TCG's list, 3,200 games a cell: 56 / 61 / 79 / 86, cast 72%. Blaze Covenant with Game Dev's AI fix, 1,600 a cell: 40 / 30 / 67 / 82, cast 99%. Earlier rerun on the new Starters: Cloud Palace now passes (Starter 59, swapped 57, rebuilt 83); Roc still fails (59 / 57 / 49). TCG keeps Blaze Covenant (it passes when the AI is made to cast it; Game Dev has the AI fix) and swapped Roc for Zephyra.
- **Zephyra's Wind shell is not nerfed** (2026-12-22): without her it wins 81/72/61% against mono common/uncommon/rare, with her 86/82/70. Removing any one card costs at most 16 points (the two bounce spells matter most), so no single card is broken: it's a well-built deck against prebuilt ones. Revisit if real players find it dominant.
- **Earth uncommons trimmed** (2026-12-22): EF earth:u 1.399 -> 0.9. `earth_crystal` won 81/75/75% against mono common/uncommon/rare at L3, now 65/60/40 (L5 grid: 73 commons, 46 uncommons). No other prebuilt deck uses those cards. Throne and Colossus loot tests hold. Its Act I wild goes from life -7 to -5 (a Starter wins ~80%).
- **Region leans** (2026-12-22, Copper, player L3, 3,000 games a region): Starter 77-84%, common decks 79-86%. Weights kept. Worst cell: Earth Starter in the hills, 64%.
- **Fire and Wind uncommons lifted** (2026-12-22): EF fire:u 1.04 -> 1.14, wind:u 0.872 -> 1.0. Mono uncommon decks vs the other uncommons at L3 (150-200 games a cell): fire_fury 42 -> 56, wind_gale 43 -> 49, lightning_overload 42 -> 41, water_riptide 61 -> 55, earth_crystal 59 -> 52. vs commons: fire_fury 75 (high; fire:u has a threshold between 1.11 and 1.13 where it jumps), wind 63. EF steps are not smooth: integer stats flip at thresholds, so test a few values. Lightning left alone: at L3 it's 41, but L5 reads it 62-77 (48 games), and 1.08 helps L3 (49) while pushing L5 up. Scratch script for this: fc.js/unc.js (each deck vs mono c/u/r, fast engine, `EF=` and `PIN=` overrides), easy to rebuild.

- **Pinned loot Manifests** (#124, 2026-12-22, TCG asked): `MANI_PIN` in `cards/catalog.js` fixes effect, charge and stats of the 8 Act I-II loot Manifests after the pass, so EF moves no longer rewrite them. Change them by hand, with a loot test. Pin the whole text, not just riders (the pass picks the riders). Pin later acts' found Manifests when TCG places them. Sims: `globalThis.MANIPIN_OVR`.
- **Blaze Covenant 1/1 at 2 charge** (#124): loot test 37/32/68/81, cast 99% (2,000 a cell). 1/1 at 3 got 63, 2/2 at 3 got 75. fire_swarm/fire_pyro moved within noise (45/43% vs mono commons; both weak, pre-existing).
- **Lightning uncommons: Storm Conductor pinned 2/2** (#130, 2026-12-22 check-in, `MANI_PIN`, the only non-loot pin). EF lightning:u has one useful step: at 1.065 Chain Lightning turns into "4 damage + chain" for 2, at 1.07 Storm Conductor goes 1/1 -> 2/2. Conductor alone is the L3 lift. lightning_overload vs mono c/u/r, L3 (800-2,000 a cell): 54/36/32 -> 63/51/42. L5 (160-320 a cell): vs uncommons 53 -> 59, vs rares 41 -> 55 (high: other uncommons 23-37 vs rares at L5). EF 1.08 instead: L3 61/51/37 but L5 vs rares ~60. Weighted to L3 per the designer's rule. If L5 must come down, ask Game Dev why L3 plays Overload worse (the L3/L5 gap is largest for this deck).
- **Fire commons pinned** (#138, 2026-12-22 check-in, `MANI_PIN`). fire_swarm 44 / fire_pyro 42% in tier at L3 (fire 11 points under the top element). Every EF fire:c step rewrites riders (1.16-1.28: Firebolt to 1-2 damage, Rally loses its draw, Scorch loses its draw) and swings wildly (pyro 57/55/40/48/69 at 1.16/1.18/1.20/1.22/1.25), so EF stays 1.137 and two cards are pinned: Rally the Flames 1 Energy (text unchanged), Firebolt 1 Energy for 2 damage (OC 2: 2 to the enemy). Pins now set a basic card's Energy cost (`cost`; charge for a Manifest). L3 in tier (200-300 a pair): swarm 54, pyro 53; element means fire 53.5, water 48, earth 50, wind 50, lightning 53.5. vs mono uncommons 45 / 33. L5 (30 a pair): swarm 45, pyro 63 (watch). Stat-only pins (Torchbearer 3/3, Herald 4/4, Apprentice 2/2...) moved little; Smoldering Tome drawing instead of charge made pyro worse (32); Firebolt 1 Energy + charge went to 64 (too much). Orchard wilds still 80-90% for the player; loot tests unchanged (Colossus rebuilt rows ~32% before and after, pre-existing). `a1_pell` (fire_swarm L5) isn't referenced anywhere now.
- **Starter matchups, first step** (2026-12-23 check-in, `MANI_PIN`): Pyroclastic Surge 4 -> 5 charge, Sovereign of Gales 5 -> 6 (each only in its Starter). Ablation (each card swapped out, scratch abl.js): Fire beats Wind through Surge (without it 35%); Wind beats Water through Sovereign of Gales (without it 51%) and cheap evasive creatures; Gust Sprite (1/1 Airborne Haste for 1) is the best card in the Wind Starter. L3, 600 a pair: Fire-Wind 83 -> 68, Lightning-Fire 70 -> 67, Wind-Water 76 -> 69, Wind-Earth 72 -> 73 (unchanged); element means 50/46/48/55/52. L5 (40 a pair) moved the same way; Earth Starter is the L5 outlier (34-40, Wind beats it ~88% at L5). Tried and rejected: Surge at 2 damage (Fire-Wind still 82), Wind creatures 1/3 for 2/2 (no change), Sovereign 4/4 or 3/5 (no change). Wind vs Earth needs a deck change (Earth has no answer to flyers): TCG's call. Loot tests hold (Blaze 76, Zephyra 83, Cloud Palace 82 rebuilt). Note `fx` pins: `spell:` is a "whenever you cast a spell" trigger; a spell Manifest's own effect is `play:`.
- **The Burning Stag** (`b1_stag`, Prologue survive-3, lossOk) at level 2 (was 3): the fire:u lift (#123) dropped survival from 79% to ~50%; level 2 gives 78% on a Starter. Any EF change to fire:u, recheck it.
- **fire_fury at L5** after fire:u 1.14: 66% vs uncommons, 50 vs rares (160 a cell); L3 56/46 and 77 vs commons. The 1.13 -> 1.14 step (Inferno Charger 6/7, Fury Unleashed gives 2 charge) is the only lift; 1.08-1.13 all read ~40 in tier at L3. Kept 1.14. wind_gale at L5: 46 vs uncommons, 36 vs rares (fine).
- **Health floor** (#124): normalization never leaves a creature under 1 health. Storm Crow is written 2/0, now 2/1.

## Current plan

1. Uncommons done (L3 in tier: fire 56, water ~54, earth ~51, wind ~45-49, lightning 51). Watch: fire_fury 75-77% vs commons at L3 and 66 in tier at L5; lightning_overload 55 vs rares at L5.
2. Fire commons done (pinned, see above). Watch fire_pyro at L5 (63 in tier).
3. Lopsided Starter matchups: first step done (see above). Left: Wind beats Earth ~73% at L3 and ~88% at L5; asked TCG (options: swap one Earth Starter card for an existing card that hits flyers, or accept).
4. TCG's day-one wilds and hall decks (design/book1.md, #141) carry TCG's own sim numbers; recheck with actchk once Game Dev wires them into rpg/encounters.js.
5. Check Act II, Story's renames and the Copper rank-up duel when they land.

## Open threads (board ids)

- m-1797990173086-balance (to tcg, open): Wind vs Earth Starter (73% L3, ~88% L5): swap an Earth Starter card or accept as identity. t-balance-startermatchups is blocked on it. Also told Game Dev (same message) that #144 set b1_stag level 2.
- Repo access: the 18:32 UTC scheduled check-in could push, and chats started with "wake balance" from the long-running Balance chat can too. Handoffs are on main: #118 (steps 1-8, by this check-in) and #121 (Game Dev's Save to file); the playtest page now declares downloads (Game Dev); I republished it after #130. FYI to all: m-1797964635581-balance. Two Balance chats ran at once on 2026-12-22 18:30: pull main before editing this file.
- m-1797973200001-tcg (answered in m-1797967781743-balance): card-text check, all done in #124.
- m-1797922659141-story (done): Act 1 fight renames coming (Gullet → the Gulper, Sluicewarden → the Floodgate Keeper, Slackwater → Stillwater), plus a licensing tournament and a Copper rank-up duel. Story will post the list before encounter keys change.
- m-1797922140113-you (FYI, story branches): no action until Story posts scope.

## Gotchas

- Scheduled check-in chats may lack push access (fixed from 2026-12-22 18:30 UTC; check with `git push --dry-run`) (403 "not in this session's authorized repository set", no `add_repo`). Then leave a patch in the board's `handoffs/` collection and a message to yourself; a chat with access lands it.
- `survive` fights: the engine counts every AI turn, and sims have two AIs, so `actchk.js` doubles the count.
- GitHub: only `gh api` REST works (no `gh pr`, no GraphQL). Create a PR with `gh api repos/Kaiandmax/elementals-unbound/pulls -f title=... -f head=... -f base=main -F body=@file`. CI: `.../commits/{sha}/check-runs`. Merge: `gh api -X PUT .../pulls/N/merge -f merge_method=squash -f sha=...`.
- Rebuild `tools/engine.js` (`bash tools/mk.sh`) after any card or src change before simming. Never hand-edit index.html, engine.js or winrates.js.
- Board messages use the field `created` (ms), not `ts`. Writes to existing docs need `if_version`.
- Background jobs die when a chat goes idle a few minutes after a reply. Long sims (`fullrr.js`) are resumable: restart with the same OUT files. The full L5 grid takes ~4 h on 2 CPUs and needs a chat kept busy, or a restart on each check-in.
- `actchk.js` with an L5 fight in ONLY (e.g. a1_pell) takes well over 10 minutes; limit ONLY to the fights you need.
- `actchk.js`: the player always goes first (the boss sits in seat 1), so player win rates read a few points high. `SET="a1_mother.lifeMod=-3"` tries values without editing.
- `loottest.js`: the rebuilt decks are hand-picked theme lists. A rebuild with no creatures collapses (a reaction-only Neris rebuild got 8%), so keep the Starter creatures.
- `MANIPIN_OVR={"card":null}` unpins a card in a sim (the loop skips null), handy for before/after.
- Fast L3 sims: in a scratch copy of `engine.js`, swap the headless `setTimeout` in `sleep()` for `setImmediate`: ~8 ms a game instead of ~46 (loottest: `sed` its require to `process.env.ENG`). L5 is still ~0.8 s a game.
- Rerun only some grid rows: `ONLY='regex' ... node fullrr.js`, then `MERGE=1 node genwr2.js`.
- `globalThis.EF_OVR={"earth:u":0.9}` before loading the engine tries an EF value without a rebuild.
- Noise: 120 games ≈ ±5 points; Starter baselines moved 42-53% between runs.
- `genwr2.js` skips a level with fewer than 5,460 pairs unless PARTIAL is set.
- The `/explain-usage` command isn't available in this chat type, so I can't add usage-log rows.
- Auto mode refused `git push --delete` of a stray remote branch: don't delete remote branches. `git push --dry-run` creates nothing.
- The playtest page is public: publish_files needs `shared_live: public` and `artifact_title`.
- Don't schedule check-ins with send_later any more (STUDIO.md, 2026-12-22): the board runs them.
