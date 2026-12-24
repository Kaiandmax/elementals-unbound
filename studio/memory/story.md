# Story: memory

Read this first every session. Charter: `studio/roles/story.md`. Lane: world, plot, characters, dialogue, card names and flavour (`story/`, quest titles in `rpg/quests.js`).

**Warning: the repo's story files are out of date.** `story/bible.md`, `outline.md`, `characters/`, `regions/`, `demo/` and `data/prologue.js` still describe the old plan (Mads as branch master, the Weir Vault, no trials). The current story lives in two Claude Docs (below). Update the repo only after the designer approves Book 1, and post the rename list to Balance and Game Dev before any encounter or text key changes.

## Where the story lives now

- **Story Synopsis** (whole story, Parts One and Two): https://claude.ai/artifact/TYBXFLD1bGxvVyC3phSkBh. Docs ids: project `d6e82569-2179-441c-87f9-899b6fbf7440`, node `eebe9049-9a0f`, block-id session prefix `m4t7zaj7q28`.
- **Book 1 chapter plan**: https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC. Docs ids: project `d1b2e0af-28b3-48b7-8876-8546b0211c61`, node `b303fe76-9408`, prefix `m6ntxmz6b38`.

## Standing decisions (designer)

- **2026-10-24:** a 30-50 hour JRPG. Wren starts small and rises to the world stage, joining the people who were above them. The calamity is political too: nations exploit it, and the hero outgrows idols who don't share their ideals. Earnest, with real danger.
- **2026-10-24:** companions don't duel; they hold side fights. One romance pick in Act III: Pell, Isa, Kes or Tamsin.
- **2026-10-24:** monster ranks match guild ranks (Tin, Copper, Iron, Steel, Silver, Gold, Adamant, Exalted). Normal fights are at Wren's rank, bosses 1-2 ranks above.
- **2026-10-24:** write characters at early-BioWare quality (Jade Empire, KOTOR 1-2, Dragon Age: Origins, Mass Effect). No aphorisms, no AI-sounding lines.
- **2026-10-25:** ranks rise slowly, and each promotion is a big deal. Fast promotions only after grueling, story-critical missions.
- **2026-10-26:** extra effort on story-centric NPCs: tier 1 gets a dossier, a scene brief and a table read; tier 2 a short profile; tier 3 one clear line.
- **2026-10-30:** novel-first. Synopsis, then the novel book by book, then the game script adapted from it.
- **2026-10-30 notes:**
  - Show, don't tell. Mads's leg locks and he swears at it; nobody describes it.
  - A glacially slow first half about growing up and learning the world.
  - The game opens with a mini tournament of hopefuls to become Tins.
  - From Tin to Silver the guild posts new hunters branch to branch (the Circuit), starting at home.
  - Mads is an experienced roving Gold hunter with ties to Wren, an early mentor, and NOT the guild master.
  - Every branch is distinct: a master, support staff, other hunters.
  - A cohort that splits up and comes back as the stakes grow.
- **2026-12-23, essence replaces bindings** (supersedes 2026-10-30 bindings; board `d-1798007484333`):
  - A wild rages when too much essence floods it. A hunter beats it, **draws the essence off** (into a jar) and lets it go, calm. No card comes straight from a wild.
  - **Killing a wild is taboo** in the guild; some groups kill anyway (nuance for later books).
  - **Card binders** hand-make cards and bind essence into them (designer's term, Game Dev #157): Sowerby at the Ford binds plain stock (Starter, Common); the binder at the standing stones (speaker "Binder", unnamed) does Uncommons, Rares and confluence cards. Hunters stay **"hunters"** (not Tamers).
  - Day one: bring back essence before the dusk bell.
- **2026-10-30, rank-ups:** a monthly tournament at the hall. Entrants duel each other, and the winner faces the branch master, who plays a regional deck at the strength of the rank sought. If there's only one entrant, it's a single duel against the master.
- **2026-10-30:** the Exalted seat stays a vote of the Seven, for now. Part Two has a Gold posting with a proper rank-up tournament. The emergency promotions stay as they are for now (Gold after the Ford surge, Adamant after the rift) and may be revisited.
- **2026-10-30:** plain, accessible words, but places that matter to the lore get proper names (Reedwater Marsh, not "the marsh").
- **2026-12-21:** dialogue branches and choices can change the plot (replaces "One story, told well"). NPC dialogue follows the `jrpg-npc-dialogue` skill. Story owns rewriting the Bible's branching rules.
- **2026-12-22:** the other-agents pause is lifted. Focus on **Book 1 only** until the designer is happy with it; everything later is parked.
- **2026-12-22:** branching **option C** is tentative (the player takes a side in Part Two, those books differ by side, 4-5 endings). Decide once Act 1 is clean. Game Dev's dialogue data format is agreed (board `m-1797923000002-gamedev`).
- **2026-12-22, Prologue:**
  - The harvest-fair attack is the Burning Stag plus a horde of cinder hounds.
  - Dad tells Wren to protect his sister and runs to Mads under the beam.
  - The children get cornered, and Wren stands between the Stag and his sister.
  - Seraphine's big entrance crushes the Stag and the horde together, and she's impressed that Wren stood his ground.
  - The sister is **Bea**.
  - Drop the bell-timing clue for now.
- **2026-12-22, scene detail:** the book writing needs more detailed scene descriptions, because Game Dev gets the idea of a scene but not the whole of it. So every chapter gets a **scene sheet** (`story/book1/scenes/`, format in its README): marks in tiles, every beat shown on screen, designed player control, engine needs as asks.
- **2026-12-23, Prologue notes:** voice fine for now (some lines still a bit stilted; detailed look later). **The novel uses "he" for Wren.**
- **2026-12-23, playtest of v0.90** (to Game Dev, `6szu6biq8t69pm8fv3z8`): the story is a big step forward. Book 1 wants **more structured, Prologue-style staged scenes**: the hopefuls together, villagers overheard on more wilds, too few hunters, and their hope in the four new Tins. "Work closely with the Story agent." Sprint button added (#161).
- **2026-12-24, interlude** (live chat; board `d-1798100004953`): scenes between the fire and Chapter 1 where Wren attends hunter classes: a tutorial battle teaching core rules, and world context told naturally (some in class, Dad on what a hunter is at bedtime, villagers overheard on the Seven, "the seven strongest hunters"; the designer called them "guardians"). **The player picks the starting element inside the tutorial scene.**
- **2026-12-24, interlude notes (v2):** keep the name **the Seven Exalted** (not "Guardians"). **World-building must be clear for the player**, even through Dad: he's short on words, but he explains things fully when it matters. **No clipped one-line replies that read as AI** (v1's "Count them.", "It doesn't.", echoed "Mads is one."/"Mads is one.", "You don't say so. You never do."): characters answer in full, plain sentences. Apply this in the second draft of every chapter (e.g. Hattie's "Four who stay." and similar punchlines in story data).
- **2026-12-24, Wren's voice:** Wren should have **their own voice and respond to others**, with **small dialogue options that have minor impacts on the replies**. Only a few choices carry real weight (Book 1: Ada, Jessa); giving Wren a voice the player shares is the improvement. Done in the interlude (v3, #204: three-option `choose` steps, label = Wren's line, reply follows, scene converges; flavour flags only). **Apply to every chapter in the second draft.**
- **2026-12-22, Wren:** the player picks one of two sprites and she, he or they, separately. Every line about Wren follows the pronouns picked.
- **2026-12-22, Pell:**
  - In the trials final Pell plays a top-tier Fire deck from his old academy at the highest AI. He should win most of the time but be beatable.
  - Afterwards he knows the cards won it, not him. He's firmly against power handed to him, which is part of why he left the academy.
  - He sells the deck and from then on plays only cards he binds himself.

## My decisions (and why)

- **Synopsis shape:**
  - Part One (Tin to Silver): 8 books on the Circuit (Brindle Ford trials, Brindle Ford home hall, Hollin's Cross, Saltmere, Deepgate, Highcourt, Thunderhold, Cindergate).
  - The midpoint: the Ford surge, where Mads dies.
  - Part Two: Books 9-13. Book 9 is the Gold posting at Ketter's Crossing (branch master Odran Vey). Wren **loses** the Adamant bout there, so the field promotion after the rift lands on someone who knows they weren't ready.
- **Plain-word renames:**
  - Weir Vault becomes the Brindle Dam Vault; Sluicewarden becomes the Floodgate Keeper; Slackwater becomes Stillwater; Gullet becomes the Gulper (in the stream under Calder Mill).
  - The Bellwater Vault becomes the Bell Vault, and the Tolling Kraken the Bell Kraken. The Galewright Vault becomes the Cloudfall Vault.
  - Deepmoot becomes Deepgate; Lowfen becomes Reedwater Marsh.
- **Ford hall staff:** Hattie Brask (branch master, retired Steel), Teo (clerk, failed the trials twice), Old Sowerby (card trader).
- **New cohort member:** Jessa Tanner (Earth), Hob Tanner's daughter.
- **Book 1 plan:**
  - Ten chapters (the Prologue, then Chapters 1-9 over eight days of trials).
  - Mads gives Wren a spent practice card at the fair, and Wren holds it up at the Stag. The Prologue ends in an unwinnable battle where the goal is to survive.
  - New names: Coll Barrow (a wagon driver's son) and Ada Quill (a merchant's daughter from Hollin's Cross), both licensed. Ilse Varr and Hob Tanner are the hunters who died in the fire.
  - Trial rules: day one, a hall deck and one binding before the dusk bell; the eight who make it duel in a bracket; the four semi-finalists are licensed.
  - Mads sleeps at the hall during the trials to stay impartial.
  - Pell's academy deck is planted in Chapter 4. Selling it means he starts Book 2 weak, so the Copper rematch is even.
- **2026-12-22, answers to TCG Design:**
  - Pell's academy deck (`fire_academy`) is called **Academy Issue**: the academy handed it to him, and he sells it.
  - Mads's nine are the picked element's 4 Starter Manifests plus 5 Starter basics; the other 5 basics are Wren's own.
  - The Cloudfall Vault card is **Sky Sovereign Zephyra** under its own name. Zephyra takes over the Windlord's Roc's legend (the great sky wild that carried the first island up); the name "Windlord's Roc" is retired. Repo files change with the other renames.
- **2026-12-22, from the scene sheets:**
  - Wren is seven at the fire (chapter plan).
  - The bracket: Wren v Jessa, Coll v Sim Pruett, Pell v Nell Ashby, Ada v Robin Carse; semis Wren v Coll, Pell v Ada. This fixes the demo's `b1_coll_draw` ("I've got Ada").
  - Order on day three: badges at dusk, then Pell sells the deck at the counter that night (wearing the Tin badge), then Mads at the mill.
  - Sowerby's locked glass case (Chapter 2) gets the academy deck in Chapter 8/9 and keeps it.
  - **Sowerby's glass case is scenery, never a shop** (TCG, `m-1798002691700-tcg`; Manifests are never sold). Ch 2's three priced cards are flavour only; after Pell's sale the case is marked NOT FOR SALE (sheet 08 P6, poke `b1_sowerby_case_after`).
  - Hattie mentions Wren's mother Bryn once, at the pinning (`b1_hattie_pin`). `characters/mads.md` still has the old plan (age 54, branch master); the current Mads is early 30s.
- **2026-12-22, day-one wilds** (TCG's picks, #141; my names, #143, words in `05-day-one.md`): Harvest Mouse (Wind, Swift Courier), Spark Beetle (Lightning, Shock Reflex, Coll's), Reed Sprite (Deflect), Thornback (Earth hedgehog the size of a sheepdog, hurt Ada; Stone Sentry), Smoulder (old fire fox on Pruett's hayrick, Sim Pruett warns of it; Backdraft, the answer to Pell). Proposed keys `b1_mouse(_win)`, `b1_beetle(_win)`, `b1_hedge(_win)`, `b1_smoulder(_win)`, `b1_smoulder_hint`, `b1_bea_beetle`; Game Dev places the steps. `b1_reed_win` no longer says "Your first." Hall decks: one per element, "the one with your element on the lid". Jessa has a Chapter 3 line for the first enemy attack.
- **2026-12-23, essence details (mine):**
  - Only licensed hunters may draw essence, so the hall lends each hopeful a jar for day one. Raging wilds show a glare of their element's colour, and it pours into the jar on a win.
  - Fresh essence from one wild still holds its shape, so a day-one jar binds into that wild's card (TCG's five, sheet 05). Pooled essence binds into any card of its element (the binders' counters). Only a great wild's essence holds a Manifest.
  - Sowerby binds the eight's first cards free that night (sheet 06 P0, key `b1_first_bind`); the `give` moves there from `b1_reed_win`. I've asked Game Dev to do it. Binder words: `b1_sowerby_bind`, `b1_binder_first/again` (#159).
  - The Prologue Stag isn't killed: the fire comes off it, and an ordinary red deer and three thin dogs run off. Hattie's rules say "nobody kills anything".
  - Kept "the Unbinding" (Part Two) and the Founders' seals on the Primordials: those are seals, not card bindings. Tied in: the Founders sealed the Primordials because killing is taboo.
  - Coin still exists alongside essence (Sowerby pays Pell in coin; Pell wants cards from essence he drew himself).
- **2026-12-23, town scenes (#162):**
  - **World fact:** since the fire the Ford has had **no hunters of its own**. Hollin's Cross lends a roving hunter now and then (the last one came in the snow). Hattie's **bad knee** keeps her out of the fields. The four Tins are the Ford's first in ten years.
  - New staged scenes: Ch 2 P7b `b1_ch2_overheard` (Hesk, carter, washer); Ch 3 P0 `b1_ch3_pruett` (Sim's father, a new NPC, "Pruett"; plants Smoulder); Ch 4 P1a `b1_ch4_waiting` (baker, fisher, Hattie: "Four who stay."); Ch 4 P3 restaged as `b1_ch4_inn` (Pell, Coll and Ada share a floor; `b1_coll_inn`, `b1_ada_inn`; `b1_pell_inn` reworded).
  - The words live in the sheets until Game Dev stages them. They don't go into story data before that, because a text-only key there would override his steps.
  - `story/book1/scenes/scene-list.md`: Book 1 scene by scene. Four proposed scenes still to draft: Ch 5 wall-walk watchers, Ch 6 inn after the draw, Ch 7 villagers on Jessa v Wren, Ch 9 carter and washer payoff ("four hunters").
- **Jessa's musical brief** sent to Music (`m-1797989864436-story`): plain, low, work-song, stubborn; holding on rather than winning; a faint echo of the fair fiddle.
- **Pronoun tokens** proposed to Game Dev: `{they} {them} {their} {theirs} {themself}`, `{is|are}` pairs, `{son|daughter|child}` in he/she/they order. Write lines that need as few as possible.

## Current plan

- **Live session of 23 Dec 12:55-15:00 PT is over** (Book 1 prose, Book 2-3 plans, Ch 4 loop all landed). 24 Dec 03:31 UTC check-in: Ch 5 and Ch 6 restage loops done (#192). 05:31 UTC: Ch 7 restage loop done (#197). 07:31 UTC: Prologue P7 wording for the palisade (#200; the Stag now leaps the town palisade, #196). 24 Dec 07:31 PT: interlude takes TCG's answers, Ch 3 teach lines (#206). Still waiting on the designer's prose notes. Quiet check-ins don't start the second draft without notes.

- **2026-12-22:** the designer said (board) "move forward with integrating the new Book 1 into the game demo". Game Dev built it (v0.90, `rpg/book1.js`: maps, scenes, flags, draft words). Story's words are in **`story/data/book1.js`** (#117, merged), which overrides every `b1_*` key by name. Edit words there, never in `rpg/book1.js`; keep scene steps (`move`, `sets`, `fx`, `warp`, `give`, `choose`) exactly where Game Dev placed them.
1. Wait for the designer's playtest notes (Game Dev's Task `m-1797930499204-gamedev`) and polish the words from them.
2. Write Book 1's chapters as prose (close third person on Wren), one at a time, each sent for notes, with an editor pass.
   - The **Prologue** is drafted: `story/book1/00-prologue.md`, reading page https://claude.ai/artifact/McNiq6w1xP4zRCetKpPTFc (the page predates the essence edit to the Stag, #158). Voice approved for now. **All of Book 1 is drafted as prose** (23 Dec): Ch 1 (#174), Ch 2-9 (#185), written by parallel helper agents from the sheets, then two independent line edits and a continuity pass. Sent to the designer (`m-1798063056452-story`) with three canon choices to confirm: **Wren's element is Water** (Mads's nine = the Water Starter set: Tide Sprite, Riverbank Sage, Coral Warden, Healing Spring, Leviathan Calf, Whirlpool Mage, Wellspring, Tidal Wave, Kraken of the Deep; the Kraken is this year's Saltmere card), **Pell wins the final narrowly**, **Wren helps Ada (Ch 5) and goes after Jessa (Ch 7)**. Editors' verdict (address in the second draft, after notes): Wren too quiet; side characters share one deadpan register; overheard-villager scenes and Dad's silent gestures repeat; duels read like score sheets; no live Wren-Mads scene before the end; Seraphine vanishes after the Prologue. Prose facts to keep: game numbers (Water 15 life, Earth 16, Fire 16, Pell -6 so 10); Deflect costs 1 and bounces only attackers costing 3 or less (Wren keeps 1 Energy back); Wren's Ch 3 Manifest is Wellspring; Stone Colossus (Jessa's, Hob's grey thing) first returns in Ch 7; Ch 3's sprite is a "grass sprite"; the notice moved inside the hall (Ch 2); Sowerby offered forty for the nine and pays Pell four hundred in gold; Tilly is from the smithy; Hesk's tally is on the hall wall (31, 34, 36). Prose differs from some game lines (editor cuts: e.g. `b1_jessa3_win` "No licence this year", `b1_home7`, sheet 09 "They don't talk about the fire"); bring story data in line per chapter in the restage loop, not all at once. **Next: second draft from the designer's notes.**
   - **Scene sheets: all done** for the Prologue and Chapters 1-9 (`story/book1/scenes/`, #132, #133, #135, #136), drafted from the plan and the demo ahead of the prose. The prose follows the sheets.
   - **Restage loop:** Game Dev restages a chapter under NEW keys (old ones would override his steps), quotes my lines word for word and marks his own `// draft`. I then copy each scene into `story/data/book1.js` with his steps byte-identical (compare the `{...}` steps per key with a script), replace his drafts, add words for beats the sheet shows, and drop my retired keys. **Prologue done (#142)**, **Chapter 3 done (#158**; retired `b1_jessa2_end`, `b1_sprite_win`; teach lines moved to story data), **Chapter 1 done (#149**, `b1_ch1_dad` retired; his short pokes and steps-only keys stay in `rpg/book1.js`) and **Chapter 2 done (#153**; retired `b1_teo_sign`, `b1_sowerby`, `b1_jessa_hall`, `b1_home2`; steps-only `b1_ch2_hesk/_tally/_notice` stay his; new `b1_hattie_ch2`, asked him to wire `hattie_town2` to it); his changes accepted under "As built" in each sheet. **Chapter 4 done (#181).** **Chapters 5 and 6 done (#192**; retired `b1_rules`, `b1_reed_win`, `b1_ada_hurt`, `b1_hattie_back`, `b1_first_bind`, `b1_draw`, `b1_home6`; Ch 5 wild wins use his `rpgB1Wild(id, el, filled, away)` from rpg/book1.js, so reword only inside `filled()`; `b1_coll_draw` now names Sim Pruett). **Chapter 7 done (#197**; retired `b1_jessa3_win`, `b1_jessa_letbe`, `b1_jessa_home`, `b1_home7`, `b1_hattie_ch7`; lines brought to the prose: "Jessa is out." alone, Teo's door-to-door `b1_qf_results`, Dad's sugar; watched-duel elements Coll wind, Sim earth, Pell fire, Nell water, Ada lightning, Robin earth accepted). Chapters 8-9 next, as he lands them. **Also compare keys he changed later in his own file** (#192 found his #184 barge path in `b1_ch4_landing` not copied): run the compare over every shared key, not only the new chapter's. Compare script kept in the 22 Dec 21:31 PT check-in: also eval the `Object.assign` block that follows line 5's comment (the comment match fails harmlessly); `b1_ada_hurt` differs only in words inside `choose` (fine). The compare script: parse each `Object.assign(RPG_TEXT, {...})` block of both files, compare the non-string entries per key, flag lines over 140.
3. **Town scenes** (`t-story-town-scenes`): all drafted. Ch 2-4 in #162; the last four in #167 (Ch 5 P1b `b1_ch5_wall`, Ch 6 P3b `b1_ch6_inn`, Ch 7 P1b `b1_ch7_overheard` with new NPCs Thatcher and Netmaker, Ch 9 P1b `b1_ch9_tally`; marks described, not in tiles). Game Dev staged Ch 2 P7b and Ch 3 P0 (#165), and their words are in story data (#166). Next: the restage loop for each new key as he lands them.
3a. **Big Ford re-marks done (#170, 23 Dec).** `story/book1/scenes/ford-map.md` names every place on the big Ford (#169) with tiles. Every sheet has a "Marks on the big Ford (#169)" section, and old tile numbers are stripped from the bodies. Key facts: the south lane to the gate is x 79-81 (x 72-73 is fenced off); the barge comes DOWN the river under the north wall's water arch (the ford is south of the landing); duelling ground x 69-79, rows 62-66, marks 69,64 / 79,64; Ch 7 P5b ("let her be") is now in the north gateway; the washer's door is 56,62 (55,74 is the Tanners'). **Prologue P5 restaged:** fire across the lane at 60-66,54; Weaver's Yard (x 54) a dead end with a hound; a hound in the inn alley (82,55); the way is the alley beside the hall (x 76-77), then the back strip row 50, then the north gate; the bell stops at the gate; `b1_pro_meadow` (lost shoe) is now in story data, worded for the strip. Told Game Dev (`m-1798047808369-story`). He built P5 (#172, v0.140); accepted as built in sheet 00, washer path and quest lines done (#173, `m-1798054604543-story`); `b1_pro_shoe` retired. Next: the restage loop as he lands Ch 4-9 on these marks.
3b. **Book 2 and Book 3 chapter plans drafted** (`story/book2/plan.md` The Home Hall; `story/book3/plan.md` Notice Boards; #185), sent to the designer (`m-1798063056453-story`) and FYI to TCG (`m-1798063056454-story`). Not approved. Key proposals: Book 2 dungeon the Undermill under Calder Mill, boss the Gulper (Copper, Lurker crown off in daylight at the break), loot Edda's walled-in Manifest (working name Greybrock's Sett); Book 3 the Brindle Dam Vault, Floodgate Keeper, Stillwater drawn by four hunters together.
4. After Book 1 is approved: bring the repo story files in line, then Act 1 maps and the Stillwater and Blaze Covenant legends.

3c. **Interlude drafted (#202, 24 Dec; every line rewritten to the v2 notes in #203):** `story/book1/scenes/00b-the-years-between.md`. I1 the winter after the fire (Wren 7): Hattie opens the hall to the town's children; five practice boxes, Hattie's playstyle line per element, taking one sets the element; Jessa takes Earth for Hob; tutorial duel v Teo (9) with six Hattie teach barks (`b1_int_teach_*`); "CALDER" chalked on the lid. I2 a year on (Wren 8): Mads's first card ("Hattie wrote and told me which box you picked"), Dad at bedtime ("Mostly? Walk."; "I know."; the dam story deferred, an Edda plant). I3 five winters on (Wren 13): wall map, five nations, ranks, the Circuit, "Count them.", empty coat pegs. I4 two summers later (Wren 15): carter's news sheet (Gorran held a rockslide at the Kettle Pass three days; Neris turned a storm off Saltmere, the League paid; Skyreach princes bid for Aeris), Hesk tells Tilly what the Seven are, Pruett: "Half of it was ash by the time she came." Hesk's tally "Four this year". Keys `b1_int_*`. Consequences asked: element pick off the setup screen, fixed Prologue deck, Mads's cards start after the pick (nine anniversaries, 8-16), Ch 3 teaching becomes refresher + next layer. Posted to Game Dev `m-1798100004950-story`, TCG `m-1798100004951-story`, Music `m-1798100004952-story`. Prose for it comes with the second draft. **TCG answered (#205), written into the sheet in #206:** Wren's box = the element's **hall deck** (not the Starter; the Starter stays the Ch 1 tin's payoff); Teo `water_tide` L1 life 0; the Stag battle a fixed **Wind Starter** (Wren holds up a flock of small birds, after the spent finch); Mads's first card: Fire Pyre Dancer, Water Riverbank Sage, Earth Stonecaller, Wind Featherfall Hawk, Lightning Volt Runner. Hattie's Water/Wind second lines now name what beats them. **Ch 3 teaching:** Duel 1 `hit` only (`b1_teach1_hit` reworded as a refresher); Duel 2 `overcharge` and `reaction`, words in story data as `b1_teach2_overcharge`/`_reaction` (#206). Retire `b1_teach1_turn/creature/attack`, `b1_teach2_charge/manifest` once Game Dev rewires the trainers (TCG's wiring message `m-1798125390171-tcg`; told him in `m-1798126500000-story`). Balance noted Wind's Starter wins only ~43% v Jessa's duel 2 (`earth_wall`, lossOk); a deck-choice question for TCG, left alone. Next: the restage loop when Game Dev lands the interlude.

## Open threads

- **The designer:** Prologue notes answered (closed). Playtest of v0.90 pending. **Essence suggestions are waiting in the Synopsis (9) and the chapter plan (12)** for the designer to accept (23 Dec); after that, edit those docs directly only with their go-ahead.
- **Deferred synopsis questions**, so don't re-ask until Book 1 is done:
  - Seraphine let the Ford fire burn (twist).
  - The seven-hall route.
  - Mads dies at the midpoint.
  - Keep Jessa.
  - My picks: keep, keep, yes, keep.
- **TCG Design:** essence: confirm a day-one jar binds into that wild's card, and reword `design/book1.md` (`m-1798007484335-story`). Day one answered and named (#141, #143; thread closed). Pell's deck, Mads's nine and Zephyra are all recorded (`m-1797959790796-tcg`); she passed TCG's loot test, with Balance's confirmation pending, so her legend can be written at Act II. Loot ladder (`m-1797799000001-tcg`) answered; the legends are parked.
- **Balance:** Pell is set (top AI level, 6 less life, about 29% player wins; `m-1797954600003-balance`), waiting to be pushed. FYI sent: Act 1 fight names will change.
- **Game Dev:**
  - Town scenes to stage: Ch 4's with his Ch 4 restage (`m-1798011459159-story`); Ch 5-9's sent in the same thread (`m-1798040199732-story`).
  - Big Ford: re-marks and P5 done in #170 (`m-1798047808369-story`, answers his high `m-1798043327620-gamedev`). He restages Ch 4 on from the new marks. His binders message (`m-1798007430002-gamedev`) is closed: the words were done in #159, and the Bible's binders note waits for the post-approval Bible update (TCG's `design/progression.md` has the lore meanwhile).
  - Chapter 3 moved and the essence asks (move the `give` to Sowerby's counter, jars, glare, the Stag as a deer): `m-1798007484334-story`. Hattie's Ch 2 line done (#155).
  - Pronoun tokens, `m-1797924080114-story`.
  - Portrait briefs delivered, `m-1797922900000-story`; Bea's brief added in `m-1797951997801-story`, and the playtest page is republished with Story's words (v0.91, `m-1797955520002-gamedev`). Mads's nine show on screen after `b1_sign_tin`, titled "The nine cards Mads sent" (title is fine).
  - Pronoun tokens are built (`m-1797926600003-gamedev`); smoke fails on an unknown token.
  - Portraits are in (#125, `m-1797970738970-gamedev`), looked up by speaker name, so keep speaker names stable. Jessa's and Pell's sprites get redone to the briefs; Ada's and Bea's portraits follow their sprites (fine). Confirmed, and #127 flagged for a republish, in `m-1797975303520-story`.
- **Game Dev, Ch 5-6:** words moved (#192, `m-1798083416639-story`, done). Small open note: `runner_wild` is a bird sprite talking with `b1_mouse`. **Scenes can name places** from a marks table (`rpg/regions.js`, my ford-map.md names; designer's decision `d-1798079747453`): steps may say `"#square"`; ask him to add a mark a sheet needs. `tools/scenes/check.js <prefix>` flags off-camera action and walk-through-walls; `tools/scenes/film.js` makes a contact sheet. He changed Prologue steps only in `b1_pro_attack`/`b1_pro_dawn` (#189, designer's ask; accepted). #196 (designer's ask) moved the Stag's dawn entry over the town palisade (not the mill hedge gap); lines reworded in #200. #198: sprites smaller, children share one smaller height.
- **Game Dev, Ch 4:** restage loop done (#181, `m-1798063056451-story`); asks: wire `b1_baker_land`, set Wren's plate in P4, fix the dusk count in `b1_hattie_back` (Jessa through the gate before "Eight!"). `b1_jessa3_win` is a second `choose` exception in the compare script (kept in the scratchpad as compare.js in the 23 Dec live session).
- **Board decisions logged:** `d-1797923050064` (Book 1 focus, option C) and `d-1797924080113` (pronouns, Bea).

## Gotchas
- **No faked poses** (designer, `d-1798100500000`, #201): kneel, sit, lift, hug, lean and similar no longer deform sprites; people stand as drawn, and only lying down is shown. Stage with what the art can show, or ask Game Dev for the art.

- **Board check-ins may lack push access and the Claude Docs connector** (22 Dec, 15:31 and 17:31 UTC; push worked again at 19:31 UTC). Try `git push --dry-run` first; if refused, save a `git format-patch` in `handoffs/story-<date>` on the board, and land any waiting one first when push works. Without the connector the synopsis and chapter plan can't be read. No Story handoffs are waiting (story-20261222 landed in #120).
- **Claude Docs ids:**
  - Block ids must be sent in full (prefix + `.N`), never as `.N`.
  - `find` is case-insensitive and refuses on multiple matches: quote a longer phrase or add `nth`.
  - Read with `{"kind":"view","sinceRev":N}` before editing a doc the designer may have touched.
- **Doc suggestions:** in docs I made in the same chat, edits save directly. In a doc from another chat, rewording requests should be laid as suggestions.
- **Board posts and stale instructions:** auto mode blocks board posts while an old "don't interact with other agents" instruction stands. Get an explicit override from the designer.
- **Game text format:** `RPG_TEXT` lines are `"Name: text"`, at most 140 characters, and narration must never start with `Word: `. The parser counts any prefix under 24 characters with no `.` or `,` as a speaker, so signs, notes and cards need no `: ` early on (#127 fixed four).
- **Coordinates in sheets go stale with every map change.** Keep tiles only in each sheet's marks section and in `ford-map.md`; describe places by name in scene bodies. A strip script (remove parenthetical `NN,NN` groups from scene bodies) was used in #170. Check walkability against the printed `RPG_FORD_ROWS` (fences `|` block lanes).
- **Old names in code:** `rpg/encounters.js` and Balance's tuning still use the old fight names (Gullet, Sluicewarden).
- **Playtest page:** `index.html` is ~8 MB; Game Dev republishes it.
- **Detached HEAD in a check-in clone** (22 Dec 19:31 PT): `git push --dry-run` said non-fast-forward because local `main` was stale; `git checkout main && git pull --ff-only` fixed it. Push worked.
- **Two Story chats at once** (22 Dec 23:31 UTC): a scheduled check-in drafted Chapter 1's sheet while a live chat with the designer landed Chapters 1-3 (#133); the duplicate (#134) was closed. Before starting a piece of work, `git fetch` and check `git log origin/main` and `status/story` for the last hour; claim the next chapter in `status/story.focus` when you start one.
- **Local `main` had no merge-base with `origin/main`** (23 Dec 07:31 UTC check-in; the history was rewritten). `git checkout -B main origin/main` fixed it. Nothing local was lost, because everything was already on origin.
- **Compare script** (24 Dec 05:31 UTC version, quickest): load `rpg/book1.js` from line 570 on (`slice(569)`: `rpgB1Watch`, `RPG_B1_SUN`, `rpgB1Wild`, then the one `Object.assign` block) in a `vm` context with `RPG_TEXT={}`, stubbing any `X is not defined` by retrying in a fresh context; load story data with the same lines 570-594 prepended; strip strings and compare per shared key. Splice new keys from his file with Python (copy his block's source, apply exact-once string replacements, assert no `(draft)` left). Older note: evals each `Object.assign(RPG_TEXT, {...})` block of both files with `RPG_B1_SUN`/`rpgB1Wild` prepended (sliced from rpg/book1.js), skipping comments while brace-matching; strips strings (and string `then`/`text`/`label`) and compares per shared key; flags lines over 140. The line-5 comment block fails to eval harmlessly.
- **`/explain-usage`** isn't available in these chats, so the usage log can't be filled from here.
