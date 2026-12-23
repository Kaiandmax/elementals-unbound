# Game Dev: memory

Read this first every session. Charter: `studio/roles/gamedev.md`. Lane: `src.html` (engine, rules, AI, battle UI), `art.js`, `rpg/`, `artpx/`, `art3d/`, `build.py`, `.github/`, `cards/dsl.js`. Card numbers are Balance's, card design is TCG's, words are Story's, music files are Music's.

## Standing decisions (designer)

- **2026-10-23:** monsters ranked like hunters (Tin to Exalted); normal fights at the player's rank, bosses 1-2 ranks up. Companions don't duel (they hold a second monster). Wren's look and pronouns: see 2026-12-22.
- **2026-10-24:** every deck has 4 Manifests. Normal battles under 4 turns a side; bosses 6-7 through phases (`design/bosses.md`).
- **2026-10-25/26:** a large, untamed world, exploration first. No grass or water encounter patches: wild duels come only from visible roaming monsters. Ranks rise slowly; the demo is Tin.
- **2026-10-26:** damage stays on creatures until healed.
- **2026-11-06:** show a version number that rises with every card-game or RPG change, plus a last-updated date (`build.py`).
- **2026-12-18:** priorities: make the core moment playable (find a loot card, rebuild the deck around it). Card pool frozen.
- **2026-12-19:** stay on the single-page web game (no Godot). Collection = **essence + Card Shop**; Manifests are treasure, never sold; the **Forge is retired**; confluence Manifests come as a set of 4 from each confluence's first boss or contract. Reactions can answer a Manifest; tokens made by a Manifest are basic.
- **2026-12-20:** art: **Retro Diffusion pixel art, Suikoden look** (decisions d-1797734439148, d-1797734439149). Blender/three.js 3D is parked behind the Art switch. The designer pays for RD's **Creator plan, $25/month**. Budget rule: keep the demo within $20-30, prefer the subscription, **never add pay-as-you-go balance**.
- **2026-12-20:** movement is **freeform**, not grid-based. The demo must feel like a polished proof of concept: "a lot more effort into the look and feel".
- **2026-12-21:** dialogue **branches** and choices can change the plot (replaces the Oct 24 "one fixed story" rule). NPC writing follows `.claude/skills/jrpg-npc-dialogue/`. Engine needs: choices that set saved flags, portrait expression tags with fallback, proximity barks, per-NPC world states. Agree the data format with Story first; extend RPG_TEXT and `rpg/story.js`, don't replace them; smoke.js keeps checking every key.
- **2026-12-22:** the player picks Wren's sprite (two looks) and pronouns (she / he / they) **separately**; every line follows the pick (d-1797924080113). The game moves from Pokemon toward a JRPG feel (Music redoing the score, FF14-16 style). The designer told Story to integrate the new Book 1 into the demo (nt4r10syzn6fit3m04re).
- **2026-12-22:** Story focuses on Book 1 only (the fire, the Brindle Ford licensing tournament); branching option C tentative. Check-ins now run as new chats started by the board: **don't schedule send_later check-ins**; keep this file current.
- **2026-12-22 (chat, 21:35 UTC):** integrate Music's orchestral score into the demo; orchestral is the default finish, old finishes kept as fallback. Done: Music landed it via `music/tracks/order.json` (#128, #129); I checked it and added #131 (v0.103).
- **2026-12-22 (designer via Story, d-1797977153556):** every Book 1 chapter gets a scene sheet (`story/book1/scenes/00-09`); rebuild each chapter from its sheet: show beats on screen, not in narration; marks are tiles; needs are asks (I decide how, and tell Story what I cut).
- **2026-12-23 (board, v0.90 playtest reply 6szu6biq8t69pm8fv3z8):** town still a bit janky; asked whether Retro Diffusion could paint each whole area (town, north, east, south...) for a more cohesive look; wants **more structured, Prologue-style scenes** through Book 1 that show the world (hopefuls together, overheard villagers on more wilds and too few hunters, hope in the four), worked out **closely with Story**; asked for a **sprint button** (done, #161).
- **2026-12-23 (chat):** **rebuild Brindle Ford on the painted town** (d-1798013100000): done in #164 (v0.132). The other areas are to follow the same way (one painting per area).
- **2026-12-23 (chat):** **card binders replace the Card Shop** (d-1798007430000). Cards join the collection only at binders' stores in the world: a binder infuses a hand-crafted card with the essence taken from monsters. Deck building stays anywhere. The designer picked: **Sowerby** (Ford hall) is the Ford's binder; a second binder at the **standing stones**; each binder **specialises** (Sowerby Starter+Common of the five; stones Uncommon, Rare, confluence). Done in #157 (v0.126).
- **2026-12-22 (chat):** "redo the demo as Book 1": improve the look and feel; design the village so it feels natural, not random buildings; some buildings enterable, the rest say why not (locked etc.); NPCs move in scenes and on predefined routes in the village and the world. Done in PR #116 (v0.89).

## My decisions (and why)

- **Pixel view** (`rpg/worldpx.js`), the default (`localStorage eu.view` = px / 2d / 3d; the header Art button cycles them):
  - 32 px tiles.
  - The ground is baked per 16x16-tile chunk (LRU cache of 48). Natural ground is sampled through a noise warp, giving ragged borders. Higher ground shades lower ground. Water is procedural with depth and foam. Texture repeats are hidden by mirrored patches and colour noise. Tufts and flowers are scattered, and shadows are baked in.
  - Outdoor cliffs (`^`) are raised grass with a rock face. Indoor `W` and cave `^` draw as wall faces and tops.
- **Collision** in the px view is a fine 8 px grid (`an.coll`, built by `rpgPxCollide`):
  - Sprites block only where their silhouette lies inside their `band`.
  - Fences block at the posts and rails. Banks follow the warped water edge. Doors and warps are carved open.
  - `rpgBoxFree` in `world.js` uses it whenever `walk === rpgWalkable`. The other views and the headless engine keep tile collision.
- **Freeform movement** (`world.js`):
  - `RPG.pos` holds the feet position as floats; `s.x` / `s.y` stay the tile under the feet, so warps, scenes, areas and saves are unchanged.
  - Box: half-width 0.27, 0.2 up, 0.1 down. Speed 4.4 tiles/s. Walls slide, with a corner nudge.
  - Talking checks the front tiles, then the nearest thing within 1.35 tiles. Mobs roam freely and fight on contact (<0.8).
- **Art pipeline:**
  - RD Pro `fantasy` for textures and buildings.
  - RD Core `fantasy` with `remove_bg` for sprites, props and decorations.
  - `rd_advanced_animation__rotate` and `__walking` for the hero.
  - `rd_pro__painterly` and `rd_pro__edit` are planned for portraits.
  - Every image lives in `artpx/`, documented in `artpx/NOTICE.md`; `build.py` inlines them as `RPG_PX_IMG`.
- **Buildings:**
  - Each one is picked and mirrored so its drawn door lands exactly on the `D` tile (`PX_HOUSE_DOOR`).
  - Every Brindle Ford building is named in `PX_HOUSE_AT` (v0.89): mill 53,41 (outside the wall), hall 58,48 (`house_hall`), inn 74,52 (tavern art), smithy, bakery (shop art), barn, burnt house (`house_ruin`; `PX_HOUSE_WHEN` swaps it for a whole cottage during the Prologue), thatched cottages. Doors were moved so each art's own door lines up.
- **Brindle Ford layout** (v0.89): hand-drawn `RPG_FORD_ROWS` (x 53-91, y 47-65) and `RPG_MILL_ROWS` (x 53-60, y 35-45) stamps in `regions.js`. Gates: north 65,46 · mill 57,46 · south 64,66 · east 92,56 (closed by signs per chapter in `book1.js`). The meadow (62-69, 34-45) joins the mill yard by a hedge gap at 61,40.
- **Book 1** (`rpg/book1.js`, v0.89): all NPCs, scenes, gates, door words, `tod` and `musicBy` for the story; flags `b1_*` listed at the top. Every word is a Game Dev draft for Story. People who move in a scene but must also rest somewhere use two NPC entries (a walker shown until a flag, then a resting one). Home scenes in the mill advance chapters.
- **Actors** (`rpg/actors.js`, v0.89): `route`, `follow`, scene steps in dialogue lists (`move`/`face`/`wait`/`fx`/`chapter`/`warp`/`sets`/`give`/`battle`; settle clones each step so it can replay), `doors` words (`rpgDoorLocked`, `rpgDoorBump` steps Wren back), `tod` modes day/dawn/dusk/night/fire/lamplit. NPC floats `fx`/`fy`; `rpgNpcXY(n)`. Followers never block (`rpgThingAt(..., talk)`).
- **Lighting** (`rpgPxLight`, `PX_TOD`): multiply an ambient colour, add pools from `an.lights` (lamps, hearths), windows, fires; fire mode burns ~70% of roofs (`rpgPxBurning`), with smoke and embers. Chapter cards are HTML (`.rpg-chap`).
- **Battles:** trainer `survive:N` (`g.survive` in `src.html`) and `lossOk` with NPC `lose` / `lostFlag`.
- **Hand-placed decor:** `PX_DECO` and `PX_PLACE`, as [kind, x centre, y feet] per map. smoke.js keeps decor off doors, warps, people, signs and chests. Town cobbles are set in `PX_COBBLE`.
- **Region deck leans:** `RPG_ROSTERS[...].decks` for Act I (PR #110). Balance owns the weights.
- **Music:** `rpgMusic(id, fade)` crossfades: zones 2.6 s, into battle 0.9 s, back 1.8 s. Orchestral tracks render in the background on first request (enhanced plays until then); `rpgMusicPrep(trainer)` calls `Music.prepare` when a trainer talk starts (#131). Music's files load through `music/tracks/order.json`, so new music files need no build.py change.
- **Quest markers:** the tracked step's route target gets a gold arrow and ring. Unbeaten monster contracts glow, show a badge and are drawn bigger. The quest pointer updates every 120 ms.

- **Branching dialogue** (PR #113 + follow-up, v0.87+; format agreed with Story, m-1797923000002-gamedev; documented at the top of `rpg/maps.js`):
  - Entries in text lists: strings, `{ choose:[{label, then, sets, when, unless}] }`, inserts `{ text, when, unless, sets }`. `rpgSay` / `rpgDlgSettle` / `rpgChoose` in `rpg/story.js`. The line before a choice stays up as the prompt.
  - NPC order: `states` (first match), then `again` (same NPC twice in a row; ends on a map change, another talk or any new flag), then `talk`. `met_<id>` is set after talking. `RPG_NPC_TEXT[id]` (rpg/story.js) merges fields onto NPCs in `rpgBuildWorld`.
  - Barks: `ambient` spec; `rpgBarksUpdate` / `rpgDrawBarks` (explore.js), drawn on the map canvas.
  - Pronouns: `save.wren = { look:"a"|"b", pron }`, default "they"; `rpgSubst` fills tokens when a line is shown (`rpgSpeaker` calls it). Look 2 uses `char_hero_b*` and `walk_b_*` (80 px frames, feet 72, drawn at 0.72).
  - Portraits: `rpgPortrait(who, expr)` looks for `port_<name>_<expr>`, `port_<name>_neutral`, `port_<name>` in artpx (Wren: `port_wren_a` / `_b`).
  - Journal > Dialogue test plays `gd_test` (placeholder words; Mads and Dad bark while `gd_dialogue_test` is set).
- **Parallel chats:** on 2026-12-22 a board-run check-in chat built a second copy of the dialogue system that it couldn't push (handoff patch). I landed my version (#113) and ported its extras (z-index fix, d-pad and gamepad choices, `again` ending on flag changes, unknown-token check, docs). If a handoff patch appears, compare it with `main` before applying.

- **Card binders** (#157): `RPG_BINDERS` in `rpg/collection.js` ({ name, where, rarities, els:"base"|"all", blurb }; els "all" also crafts confluence cards of every rarity). NPC `binder:"id" | { id, when, unless }` (checked before the talk) opens `RPG.panel = "binder"` after the words (`rpgBinderOpen`, `rpgBinderHTML`, `rpgBuy` only while that panel is open). Sowerby: `binder:{ id:"sowerby", when:"b1_sowerby" }`, default talk `b1_sowerby_bind`. Stones binder `stone_binder` at 110,44 (`char_folk2`), crates and barrel beside. smoke: every priced card has a binder; every binder has a store. New binders for later towns are one table row plus an NPC.
- **Sprint** (#161): Shift / gamepad B or X / touch Run toggle; `RPG_RUN` 1.65; `rpgLeadSlow(now, run)` (no running while carrying; leash still caps). Brindle music wired for Ch 1-3 (`musicBy` rects).
- **Painted areas** (#164; `PX_PAINT` in `rpg/worldpx.js`): one RD painting per area, drawn at k=3 (32 px tiles = 10.67 art px). Inside: generated houses, trees, fences and decor are dropped; RHD and P groups of the rows become `paint` crops, depth-sorted (houses lifted 0.45 tiles for roofs); painted houses join `an.houses` (windows light at night, fire mode burns them); collision is from the tiles (non-walkable = solid, no bank warp). Brindle Ford: `artpx/map_ford.png` 512x288 over x 48-95, y 46-72. The rows come from `tools/art/ford_rows.py` (edit there, then paste the output into regions.js). **Town layout now:** palisade rows 47 and 66-67, x 53 and 91; gates: mill 57,47 (only north gate; the mill lane x 57 is the only way from the square north), south 64,66, east 91,56; hall x 58-68 y 48-55, door 63,55; square x 57-69 y 56-60, landing = its river edge x 69; bridges rows 56 and 61; lanes rows 51, 56 and 61, x 57, 64, 81-82; doors in Story's message m-1798013100001-gamedev. Seals: the west strip is closed at row 46, x 93-95 is solid except row 56. The PX_HOUSE_AT, PX_SOOT, PX_COBBLE and PX_HOUSE_WHEN entries for the town are dead now (follow-up: soot, the ruin, lamp lights on the painting). The 2D/3D views draw tiles.
  - How it was made: RD Core img2img, guided by a flat colour plan (48x27 cells upscaled to 512x288; about 2 KB of base64 **pasted inline** in the call, since file references are refused). Strength 0.62 keeps the frame (wall, river, square, south fields) but RD re-places the houses; strength 0.5 ignores the plan. Then the gates were cut in by hand with PIL.
  - Remapping script approach: rules by area plus a nudge to the nearest walkable tile (in the scratchpad, not kept). Story's steps in story/data/book1.js were remapped too.
- **Whole-area painting test** (2026-12-23): RD Core `rd_core__default` 512x288, prompt-only, made one cohesive painting of the whole walled river town (~1% of the month for 2). At 3x it's about 48x27 of our 32 px tiles, about the town's size now, and people at 48 px fit. The connector can't take our layout as `input_image` in practice: base64 must be pasted inline (no file references; 256 px is about 39 KB). So a painted map has its own layout, and adopting it means rebuilding the area's rows (collision, doors, warps, house footprints for the fire) and scene marks to fit the painting. Comparison images were sent in chat. Plan if adopted: a painted-map layer per area (`artpx/map_<area>.png` at 3x), rows rebuilt to match, chunky (1/3-res) sprites optional.
- **Mads's nine** (`RPG_MADS`, `rpgMadsNine` in `rpg/collection.js`): reading the tin at home shows them (sign `show:"mads"`, `RPG.reveal = { set, title }`). They are shown, not granted: the Starter set already holds them.
- **Confluence unlock sets** (`rpgConfSet`, `rpgConfUnlock`): the four Manifests of the confluence's Common deck, once per confluence (`save.confSets`), on winning against a trainer with `boss` or `contract:true`. No confluence boss is placed in the world yet.
- **AI and Blaze Covenant** (`maniTrig`, `trigShare` in `src.html`): a spell-triggered Manifest aura is worth more only in decks that are over half spells. A wider version (any share, creature auras too) looked worse in several prebuilt decks, so it was narrowed. Prebuilt decks aren't affected.

- **Scene toolkit** (#139, #140; playtest page v0.111; documented at the top of `rpg/actors.js`):
  - Steps: `pose`, `cam` (tile / follow an NPC / "wren"), `tint` (ramps from the current wash; `shimmer`), world fx (`spark`, `flare`, `sparks`, `puff`, `rise`, `smoke`) drawn by `rpgPxWorldFx`, `card` (a spent-card close-up, `rpgSpentCardHTML`), `sfx`, `music` ("none" = silence via `Music.stop`, "map" = back).
  - NPC fields: `pose` (persistent; e.g. the downed), `bump`, `follow:{speed, leash, text, when}`, and `px:"@beam" / "@gate_down" / "@scorch"` (`rpgPxProp`). Map fields: `wrenSize`, `strings` (lantern strings plus light pools), `young` (no grown-up portraits for the children).
  - Sound: map field `ambBy:[{ when, unless, loops, vel }]` keeps Music's `loopSfx` beds in step (`rpgAmbience`, every 500 ms; the bell cuts dead). The Prologue `musicBy` follows Music's cue table (music/tracks/README.md). Music's scene SFX list is in music/sfx/README.md (bell-hand, duel-start, door-bang, pen-scratch, chalk, mill-wheel-fast/slow, crowd, river) for Chapters 1-9.
  - A follower moved by a scene stays pinned until Wren walks on. `rpgActorsReset` (warp step) clears poses, camera, tint and fx.
- **Restaged chapters use new text keys**, because `story/data/book1.js` overrides `rpg/book1.js` by key. Prologue: `b1_pro_light`, `_attack`, `_dadgo`, `_reeds`, `_dawn`, `_sera_in`, `_home`. Flags added: `b1_alarm`, `b1_gate_down`, `b1_posts`, `b1_wild(_gone)`, `b1_ilse_down`, `b1_hm1-3`, `b1_stag_gap`, `b1_hedge_burnt`, `b1_carry`.
  - The Prologue route home: the alley (57,46-50) and the north road (65,49) burn; the way round is col 56 by the weaver's, then the strip behind the hall (row 47), then the north gate. The dead-end yard is at 69,47-49. The mill door line runs straight into the reeds.
- **Chapter 1** (#146, v0.116): chores are hidden signs (`hide:true`) at the sacks (8,6), the hopper (9,4) and the chute (10,4), plus the `sluice` / `sluice_open` NPC props at 59,38. Flags: `b1_grain` → `b1_job_hopper`, `b1_job_sacks`, `b1_job_sluice` (`b1_dad_out` → `b1_dad_oiling`), then `b1_dad_in`, `b1_tilly_in` / `_done`, `b1_flour_up`, `b1_ate`, `b1_eat_ok`, `b1_flour`. Dad uses three entries (`dad_work`, `dad_walk`, `dad`), and `dad_out` / `dad_yard` outside. The house exit is three conditional warps per tile plus `doors` words on the `>` tiles. The mill's machinery is decor: `millstones` 9.9,4.9 and `sacks` 8.5,6.95.
  - Toolkit added: poses `work` / `lean` / `carry`; map `wrenPose`; NPC `pose` lists; `now:true` scenes (checked at the end of every `rpgPlay`); `ambBy` `rect`; locked `>` exits (Wren steps back the way she came); `face` with `dir:"@id"`; quest steps with `when` / `unless` (`rpgTracked` skips them).
- **Chapter 2** (#152, v0.121): keys `b1_ch2_hattie/_hesk/_tally/_hall/_teo/_notice/_sowerby/_jessa/_supper`, drafts `b1_well`, `b1_goat`, `b1_queue_hopeful`, `b1_notice_after`, `b1_sowerby_case`. Flags `b1_goat`, `b1_hattie_in`, `b1_hesk2`, `b1_q1-3`. Hattie is off her loop from `b1_flour` until `b1_signed` (`hattie_town` / `hattie_town2`). Queue at col 3 rows 4-6 (Teo's desk is the `t` row 3). Supper reuses `dad` / `bea`, moved at speed 60 under a fade and put back before the chapter card.
  - Toolkit added: `{ show:"tally"|"notice" }` close-ups (`rpgShowHTML`; the tally `n` can be a when-list), `{ freeze }` (routes stop even during lines; it clears when the dialogue ends), move `to:"@id"` (one tile short). `PX_SOOT` paints blackened footings west of the river and weathered timber east of it (`rpgPxAged`, cached per object). Talking reaches across a `t` desk or counter. Art: `deco_stove`, `deco_goat` (goat in `PX_FACES_LEFT`).
- **Chapter 3** (#156, v0.125): keys `b1_ch3_meadow` (area scene) / `_box` (now:true after Duel 1) / `_sprite` (Duel 2's win+lose) / `_trials` (sprite's win); `b1_teach1_*`, `b1_teach2_*`. Flags `b1_ch3_up`, `b1_jessa_left`. Meadow rail stamped at 66-68,37; reeds decor at 62-64,43. Jessa homes: m1 66,38 (perch), m2 / m3 66,40.
  - **A scene that ends in `{ battle }` never runs its own `sets`** (nor the trainer's win/lose `sets`, nor `scene_<id>`): set them as steps before the battle (`b1_duel2`, `scene_b1_ch3_box`).
  - Toolkit added: poses `perch` / `ready` (squared up: use before every duel) / `hand` / `wipe`; fx `toss`, `rustle`; `{ show:"nine" }`, `{ show:"box", open }`; trainer NPC `teach:{ turn, creature, attack, hit, charge, manifest }` -> `rpgTeach` -> `newGame` opts -> `teachTick` in src.html (one bark per trigger, 1.6 s apart). TCG asked to confirm the triggers (m-1798006357254-gamedev).
  - Things near the bottom of the screen sit under the dialogue box: pan the camera (`cam`) when the action is south of Wren.
- **Story's playtest scenes** (#165, v0.132+): `b1_ch2_overheard` (Ch 2 P7b, square: Hesk 58,56, washer_tally 57,57, carter_tally 60,57 + cart_tally 61,57 (px `deco_cart`), Wren 63,56; flag `b1_ch2_heard`) and `b1_ch3_pruett` (Ch 3 P0, mill yard: dad_pruett 55,44, cart_pruett 56,45, pruett 58,45 (`char_pruett`); flag `b1_pruett_gone`). The indoor `dad` is three entries with one id (before Ch 3 / after b1_pruett_gone / from Ch 4) so he's outside on Ch 3's morning. Scene NPCs leave off-screen before the hide flag (viewport 21x13 tiles, so more than 10.5 across or 6.5 down from the camera).
  - Engine: area scenes never fire on a map entry; `enter:true` makes one fire when Wren arrives in its area by warp (`rpgSceneHere`).
- **Browser test pattern:** in `pw/pro*.js` (scratchpad), `rpgOpen(); RPG.introShown = true; RPG.card = null; rpgBegin("fire")`, then a loop calls `rpgAction()` whenever a line, reveal or card waits. Battles are stubbed with `g.over = "you"; rpgEndBattle()`. Set flags with `rpgSetFlag` to jump to a scene. Locked doors need A (`rpgAction`): fine collision stops Wren before the tile.

## Current plan

1. **Book 1 restage** (t-gamedev-book1-restage): Chapters 1 (#146), 2 (#152) and 3 (#156) are done, plus Story's Ch 2 / Ch 3 playtest scenes (#165). Next: Chapter 4 with Story's `b1_ch4_waiting` (P1a) and `b1_ch4_inn` (P3, make the inn required; new keys b1_coll_inn, b1_ada_inn) on the painted town's marks, then 5-6 (Ch 5 includes TCG's four field wilds and the `myDeck:'hall'` override, m-1797988449355-tcg), then 7-9 (Ch 7: `battle-jessa` when Jessa first drops to half life, m-1797990617076-music). One PR per chapter or two. Common asks still to build: crowd moves (freeze, lean, rush, step aside), watched NPC duels, close-up images (notice, bracket, badge: extend `card` or add a generic `{ show }`), time of day moving on a counter (Ch5), a staircase in the mill (Ch6, Ch9). After each one, tell Story the new keys and what was cut.
2. **Portraits** (art batch 3, behind the restage): neutral faces for 17 speakers are on main (#125, v0.90): `artpx/port_<speaker>.png`, 128 px, `rd_pro__painterly`, prompt pattern "Head-and-shoulders portrait of <name>, <brief>, facing three-quarters toward the viewer, warm soft light, plain flat dark slate-blue background with nothing else" (the last words stop scene backgrounds). Next: redo Jessa's (ginger, cropped) and Pell's (red-brown) sprites to match Story's briefs (Story said yes, m-1797975303520-story; Ada's and Bea's portraits may follow their sprites; speaker names stay), then worried / angry for the main cast with `rd_pro__edit` (`port_<name>_<expr>`), then generic portraits. Then the designer's Book 1 playtest.
3. Wire Story's Book 1 dialogue as it arrives (an npc id -> keys table with each batch, into `RPG_NPC_TEXT`).
4. React to the designer's v0.86 playtest (m-1797924000001-gamedev).
5. Later: Saltmere and the Act II maps when Story maps them; Act II rosters; Starter set unlock rule and deck builder polish (m-1797670511002-gamedev).

## Open threads

- **Story:** move Chapter 3's words to its new keys (m-1798006357253-gamedev, what I cut is there). Chapter 2's words are done (#153, Hattie's b1_hattie_ch2 wired in #155; `b1_sowerby_case_after` waits for Chapter 8). Chapter 1's words are done (#149). The Prologue words are done (#142). Earlier: move the Prologue words to the new keys and drop the old ones (m-1797986030000-gamedev; the list of what I cut or changed is there). Book 1 dialogue batches and the rename list (story files in the repo are out of date until Book 1 is approved); Saltmere map (parked); loot legends.
- **Designer:**
  - v0.86 playtest (m-1797924000001-gamedev); v0.87 dialogue test Task;
  - Card Shop playtest, incl. whether Starter sets are open from the start or unlock (m-1797692904858-gamedev);
  - Music's Sound Room listen (m-1797711268333-music, not mine).
- **Balance:** nothing open. The Starter set now includes each Starter deck's list (#151); smoke checks it.
- **Music:** nothing open. The #150 loops are wired: `market` in the square by day, `smithy`, `kettle` in the hall. #137's cues are wired (#140). Still to do: `attack` at `setIntensity(.3)` for P4-P5.
- **TCG:** confirm the six in-battle teaching triggers (m-1798006357254-gamedev); update the collection docs for the binders (m-1798007430001-gamedev).
- **Story:** structured Prologue-style scenes for Book 1 (designer's playtest ask, m-1798008309995-gamedev, high).
- **Story:** re-mark the scene sheets for the painted town; re-stage Prologue P5 (the way home); retire b1_gate_north* and b1_door_washing (m-1798013100001-gamedev, high).
- **Story:** move b1_ch2_overheard / b1_ch3_pruett into story data (m-1798013564793-gamedev). Two Game Dev chats can run at once (the designer's live chat and the scheduled check-in): set status/gamedev before starting a chunk, and fetch main before pushing.
- **Story:** name the stones binder and rewrite b1_sowerby_bind / b1_binder_first / b1_binder_again (m-1798007430002-gamedev).
- **TCG / Story:** where the first confluence boss or contract stands (sets are wired and waiting).

## Gotchas

- **Check-ins (22-23 Dec):** push works and the Retro Diffusion tools are there. The playtest page declares `downloads` (republishing keeps it); it is public, so publish with `shared_live:"public"` and `artifact_title`. `explain-usage` isn't available, so usage rows have no numbers.
- Chapter test harness (rebuild each chat): `pw/lib.js` open / go(map,x,y,flags,"enter") / advance(tag) (shoots each line, presses A). Jump to the end of Chapter 1 with its flag list plus `scene_b1_ch1_wake`, `scene_b1_ch1_tilly`, `scene_b1_open`. The quest tracker may still show the Prologue: a flag-jump artifact.
- Playwright runs longer than about 2 min need `timeout` set on the Bash call. A reusable harness is in the scratchpad (`pw/lib.js`: open, go(map,x,y,flags), advance, shot). It doesn't survive between chats; rebuild it from this pattern.
- Read other roles' recent commits (`git log -- music/ story/`) before asking them for something: Music had already shipped the Prologue sounds (#137) when I asked.
- **GitHub:** only `gh api` REST works (no `gh pr`, no GraphQL).
  - PR: `gh api repos/Kaiandmax/elementals-unbound/pulls -f title -f head -f base=main -F body=@file`.
  - CI: `.../commits/<sha>/check-runs`.
  - Merge on green: `-X PUT .../pulls/N/merge -f merge_method=squash`.
  - After each merge, rebuild and republish `index.html` to the playtest page (https://claude.ai/artifact/EXkDa1GuwdC7t2AK6k2rpM).
- **Build and test:**
  - The clone may be shallow: `git fetch --unshallow` before building for the playtest page, or the version shows `dev`.
  - Always `bash tools/mk.sh && node tools/smoke.js` before a push.
  - `tools/mk.sh` exports names to the headless engine; add new tables there when smoke needs them.
  - Blocks with an id (`<script id=lib3d>`, `music`) are not in `engine.js`.
- **Retro Diffusion:**
  - Outputs are signed S3 URLs that expire in about 15 min; download them right away with curl. The S3 host is allowlisted. `get_inference_result` refreshes the URLs.
  - `input_image` must be inline base64.
  - RD Pro `tile_x`/`tile_y` at 128 px gives a seamless 64 px tile in the top-left corner, so crop it.
  - The plan allows 2 concurrent jobs.
  - About 49% of the month left after the Pruett sprite (2026-12-23). 51% was left after the Chapter 1 props (2026-12-22; the period ends 2027-01-20). RD Core 96 px x2 costs about 1%. One RD Pro 128 px image costs about 0.4% of the month. Calls run one at a time even when sent together.
  - RD Pro painterly output has 12-30 colours: save as palette PNG (lossless, ~3 KB each).
- **Browser tests:** Playwright scripts in the session scratchpad (`pw/`). Plain chromium works. Write screenshots with `__dirname`, never into the repo. `RPGPX.debug = true` draws the collision grid.
- **A check-in chat may have no push access** (2026-12-22: no add_repo, the git proxy refused the repo). Try `git push --dry-run` early. If it fails, leave a patch in the board's `handoffs` collection and ask the designer to add the repo to the scheduled check-in.
- `#rpgc` has z-index 1 and covers `#rpgui`: anything clickable over the map needs z-index 3 (`.rpg-dlg`, `.rpg-card`, `.rpg-reveal`).
- **Board writes** need `if_version` for existing documents. Record `status/gamedev.checkin_trigger` only if you ever schedule one again (you shouldn't).
- **Sizes:** `index.html` is about 6.6 MB, mostly the bundled three.js and the art. Keep new PNGs small: trim them, and use native sizes.
