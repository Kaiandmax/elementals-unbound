# Book 1, Chapter 5: Day One, the Bound-Wild Test (scene sheet)

*Story, 2026-12-22. For Game Dev (and TCG Design and Balance for the wilds and bindings). Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`.*

Dawn in the hall yard. Twenty-three hopefuls each get the same weak hall deck. Hattie's rules: go out past the wall, beat a wild, bind something from it, and be back before the dusk bell. Mads watches from the wall and says nothing all day. Out in the fields there are Tin-rank wilds everywhere, some easy, some worth more. Wren's first binding: beating a reed sprite leaves a reaction card in Wren's hand, the trick it used to duck a blow. Ada is hurt by a wild in the hedges: stop and help her, losing time, or keep going (remembered). Pell has three bindings by noon and is bored. Jessa is deep in the reeds and struggling. At the dusk bell, eight of twenty-three are back with a binding. Jessa is the last through the gate.

**Today in the demo:** Hattie gives the rules in the square; the south gate opens; the fields hold one reed sprite (the binding), Ada in the hedge (the choice), Pell, Jessa and Coll each with one line; Wren comes back and the dusk bell rings at once. **What's missing:** the day has no clock (the dusk bell comes whenever Wren walks back, so there's no pressure and the choice to help Ada costs nothing); there's one wild, so the player doesn't choose; the twenty-three hopefuls are five; nobody is seen failing; Mads on the wall can't be seen from the fields. This chapter is the book's first open map, and the sheet is mostly about **making the day a day**.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Hattie | the hall yard at dawn; the south gate all day (63,64) | a hand bell for the dusk bell; a ledger under her arm |
| Mads | on the wall above the south gate (62,65), all day | chin on his stick; doesn't move; visible from most of the fields as a figure on the wall |
| Teo | the hall yard, handing out decks | the clerk; he hands out the decks and isn't sitting the trials this year (`b1_teo_ch5`) |
| Jessa | the yard; then the reeds by the Brindle (76,83) | soaked, empty-handed until the end |
| Pell | the yard; then the near fields (60,70) | three bindings by noon, bored |
| Coll | the yard; then the east fields (83,71) | binds a beetle; delighted |
| Ada | the yard; then the hedge (52,79) | hurt by a hedge wild |
| Hopefuls | twenty-three in the yard; spread through the fields | see P1 and P3 |

## The places

- **The hall yard / the square** (55-69, 51-55) at dawn.
- **The south gate** (64,66) in the palisade, and the wall walk above it (62,65).
- **The Ford fields** (44-93 x 67-94): the south road (64,67 to 61,90), the field path west to the Waymark Stone (64,76 to 41,76), hedgerows, the Brindle along the east side (70-74) with reeds, Pruett's Farm (54-72 x 86-96).

---

### P1. The yard at dawn (cutscene, then control)

**Where:** the square, dawn (`tod: dawn`), mist.
**Sound:** quiet; the branch-hall theme, sparse. A cockerel.
**On stage:** the hopefuls in loose rows facing the hall steps, as many as the map can hold: *Ask:* at least twelve bodies, so the yard reads as a crowd (the narration says twenty-three; twelve on screen is enough). Hattie on the hall steps (61,51). Teo beside her with a crate of decks. Jessa, Pell, Coll and Ada among the hopefuls (current marks).
**Player:** free to talk to the hopefuls before the rules (exists: `b1_hopeful1`-`4`, `b1_jessa_rules`, `b1_pell_rules`, `b1_coll_rules`, `b1_ada_rules`). The rules start when Wren steps into the rows (current area).
**Beats** (`b1_rules`, staged):
1. SEE: Teo walks along the front row handing each hopeful a deck from the crate (Teo walks a path along the row; each hopeful raises a hand as he passes). He hands Wren one. Narration: "Twenty-three hopefuls, and every one of them holding the same tired hall deck."
2. Hattie's lines as now. SEE: on "Out past the wall," she points south.
3. SEE: on "That means you too, Teo," Teo, who has nothing to do with it, steps back a pace.
4. Hattie: "South gate's open. Well? Go!"
5. SEE: the hopefuls break and run south down the street toward the gate, all at once (a crowd rush). Pell walks.
**Must have:** the crowd of hopefuls; every one handed the same deck; the rush.
**Needs:** a crowd big enough to read as twenty-three; a crowd rush on short paths; Teo's hand-out walk.
**Point:** a real test, with a lot of people about to fail it.

### P2. The south gate (cutscene, first time through)

**Where:** the south gate (64,66).
**Beats:**
1. SEE: Hattie is already at the gate (she's taken the back lane) with her ledger. Each hopeful going through calls their name and she ticks it.
2. Wren goes through. Hattie: "Calder. Tick." (new key `b1_hattie_tick`).
3. SEE: just past the gate, Wren looks back and up: Mads on the wall walk above the gate, chin on his stick, looking out over the fields. He doesn't look down. (`b1_mads_wall` on poking him from below.)
**Must have:** Mads visible above the gate.
**Needs:** an NPC drawn on the wall walk, visible from below and from a distance across the fields.
**Point:** he's watching all of them, and not Wren in particular.

### P3. The fields (player control: the open day)

**Where:** the Ford fields. The light moves through the day.
**Sound:** the wild-fields theme (Music: open, a little tense); larks; distant shouting from other hopefuls.
**The clock.** The day should pass, and the player should feel it:
- The light steps from morning to noon to afternoon to evening (`tod`) as the player wins fights or as time passes in the fields, whichever Game Dev prefers. Story's suggestion: each battle and each long scene moves the sun one step; there are about five steps from morning to dusk.
- At **afternoon**, a narration line when entering a new field area (new key `b1_sun_turns`): "The sun's past the top of the sky. The shadows are starting to lean toward the wall."
- At **evening**, **the hall bell rings once** from the town as a warning (new key `b1_warning_bell`): "One bell from the town. Hattie's warning. An hour to dusk."
- **Dusk** never falls before Wren is back: the book needs Wren licensed, so the dusk bell rings only when Wren reaches the gate with a binding. But helping Ada (P5) moves the sun one step, so a player who helped hears the warning bell on the way back. The pressure is felt, not enforced.
**The wilds** (*TCG Design and Balance:* which wilds, and which binding each gives, are yours; Story's ask is that there's a real choice):
- **Easy, near the gate:** field mice and beetles in the near fields (60-68, 68-74). A quick fight; the binding is small (Coll's beetle).
- **The reeds by the Brindle** (69-76, 72-84): the reed sprite (`b1_reed`, exists, 69,74), quick and slippery; the binding is the reaction card it used to duck a blow (`water_deflect`, exists). This is the one the story wants Wren to get ("the first real binding"), so it should be the obvious one to try for.
- **The hedgerows west** (48-56, 74-82): hedge wilds (`b1_hedge` exists in encounters), harder; Ada's hedge is here.
- **Worth more, further out** (Pruett's Farm and beyond, 54-72 x 86-94): one tougher wild, a Tin-rank wild a step above the rest, with a better binding, for a player who's confident and has the time. Pell is out here at noon.
- **As picked by TCG Design (`design/book1.md`, #141), named by Story.** One wild per element. Keys are Story's proposal; Game Dev places the `give` and `sets:"b1_bound"` steps (as in `b1_reed_win`), and Story then moves the words into `story/data/book1.js`.

| Wild (name on screen) | Where | Look | Binding | Talk key: line | Win key: lines (the `give` goes between them) |
|---|---|---|---|---|---|
| Harvest Mouse (Wind) | near fields | a field mouse the size of a cat, all whiskers, gone if you blink | Swift Courier | `b1_mouse`: "A harvest mouse the size of a cat. It sits up in the stubble and looks at you as if you're slow." | `b1_mouse_win`: "The mouse is beaten. It streaks off into the stubble, and something stays behind in your hand." / "It's the dash it made at your ankles, sealed into a card. A binding." |
| Spark Beetle (Lightning) | east fields, by Coll | a beetle as big as a fist, blue sparks crawling over its shell | Shock Reflex | `b1_beetle`: "A beetle as big as your fist. Little blue sparks keep running along its shell and going out." | `b1_beetle_win`: "The beetle's beaten. You pick it up, and it bites, and the bite stays behind in your hand." / "It's the snap it gave your fingers, sealed into a card. A binding." |
| Reed Sprite (Water) | the reeds | as now | Deflect | `b1_reed` (as now) | `b1_reed_win` (as now, minus "Your first.", since any wild can come first) |
| Thornback (Earth) | west hedgerows | a hedgehog the size of a sheepdog, quills like nails; the one that hurt Ada | Stone Sentry | `b1_hedge`: "Something in the hedge the size of a sheepdog, all quills. A thornback. It doesn't move. It doesn't need to." | `b1_hedge_win`: "The thornback rolls itself into a ball and won't come out. When you reach for it, something prickles into your hand." / "It's the way it sat in the hedge and wouldn't be moved, sealed into a card. A binding." |
| Smoulder (Fire), the farm wild | Pruett's Farm | an old fox with a coat like banked coals and a tail that smokes | Backdraft | `b1_smoulder`: "An old fox with a coat like banked coals, sitting on Pruett's hayrick. Its tail is smoking." | `b1_smoulder_win`: "Smoulder drops off the rick and is gone under the hedge, still smoking. The heat it threw back at you stays in your hand." / "It's every snap it gave you back, sealed into a card. A binding, and a good one." |

- **Smoulder's planted:** the farmhand on the south road (`b1_farmhand`, from Chapter 1) and Sim Pruett know it. New key `b1_smoulder_hint` for Sim on day one: "Sim: Dad's been after that fox since before the fire. It's had every hen we own. Don't go near the rick." Pell is out by the rick at noon.
- **Bea's line** (`b1_bea_ch5`, "Not a beetle. Anything but a beetle.") pays off if Wren comes back with Shock Reflex. Optional reaction at the gate, new key `b1_bea_beetle`: "Bea: You didn't. You did. Get it away from me."
- **The hall deck** (TCG's answer: yes, one per element): Hattie hands them out from the crate in P2; new line for `b1_rules` or `b1_hattie_tick`: "The same tired hall decks as every year. You get the one with your element on the lid, because Teo bothered to sort them."
- A player may fight several, but needs only one binding. After the first binding, Wren's line (`b1_reed_win`'s end): "The south gate's a long walk back, and the bell won't wait for you."
**Hopefuls failing** (seen, not told): three moments placed through the fields, each a short scene on an area trigger:
- A hopeful running back toward the gate, chased by something small and fast (a wild on a path after them); they make it through the gate. Line (new key `b1_hopeful_run`): "Don't go in the long grass by the stile! Don't!"
- A hopeful sitting on a stile with their hall deck in their lap, not moving (new key `b1_hopeful_quit`): "I beat it. I beat it, and nothing stayed. You have to want it to stay, they said. I wanted it."
- Two hopefuls arguing over who beat a wild first (new key `b1_hopeful_argue`), both empty-handed.
**The cohort in the fields** (as now, with staging):
- **Pell** (60,70 in the morning; out by Pruett's at noon): SEE: he's sitting on a gate, shuffling three new bindings. `b1_pell_field`.
- **Coll** (83,71): SEE: he's holding a card up to the sky like a trophy. `b1_coll_field`.
- **Jessa** (76,83, in the reeds): SEE: soaked to the knee, a wild just slipping away from her as Wren arrives (a sprite darting off). `b1_jessa_field`. If Wren goes back later, she's further in and still empty-handed.
**Must have:** the light moving; more than one wild to choose from; the reed sprite as the clear first binding; at least two hopefuls seen failing; Mads on the wall visible from the fields.
**Needs:** time of day advancing on a counter; a warning-bell sound; area-triggered mini-scenes; wilds on short chase paths.
**Point:** the fields are dangerous and most people fail; Wren has to choose what to try for and how to spend the day.

### P4. The first binding (cutscene, after beating the reed sprite)

**Where:** the reeds by the Brindle.
**Beats** (`b1_reed_win`, staged):
1. SEE: the sprite, beaten, slips back toward the water.
2. SEE: something stays behind: a small light, like Mads's spark in the Prologue, hangs in the air where it was, then drifts into Wren's open hand and becomes a card (the spark sprite from the Prologue, then the card reveal).
3. `{ give:"water_deflect" }` as now, with the narration: "It's the twist it used to slip your last blow, sealed into a card. A binding. Your first."
4. SEE: Wren looks at it, then turns toward the wall. Far off, Mads on the wall hasn't moved.
**Must have:** the spark becoming the card (so the player connects bindings to the light Mads showed Bea ten years ago).
**Needs:** the Prologue's spark sprite, reused; a binding reveal.
**Point:** what binding is, shown.

### P5. Ada (choice, remembered)

**Where:** the hedge (52,79).
**Beats** (`b1_ada_hurt`, staged):
1. SEE: as Wren comes along the hedge, a hedge wild crashes out of it and away (a short path, gone).
2. SEE: Ada is sitting at the bottom of the hedge holding her ankle, her deck scattered in the grass (card props round her).
3. Ada's lines and the choice, as now.
4. **Stop and help her:** SEE: Wren kneels, picks up her cards and gives them back, straps the ankle with a scarf, and walks her back to the track one hop at a time (Ada as a follower for a short distance, slow, to the field path at 56,76). The sun moves one step (P3's clock). Ada's lines as now.
5. **Keep going:** SEE: Wren walks on. After a few steps, Wren turns back (a face step); Ada waves Wren on. Lines as now.
**Must have:** helping costs time the player can feel (the sun moves; the warning bell may be ringing on the way back).
**Needs:** a slow follower for a short stretch; the sun step.
**Point:** a choice with a real cost, which Ada remembers in Chapter 9.

### P6. The dusk bell (cutscene, at the gate with a binding)

**Where:** the south gate (64,66). Evening light turning to dusk.
**On stage:** Hattie at the gate with her ledger and hand bell. A few hopefuls back already, sitting against the inside of the wall, some with bindings, most without. Mads on the wall.
**Beats** (`b1_hattie_back`, staged):
1. SEE: Hattie holds out her hand. Wren gives her the binding. She turns it over (card close-up in her hand), looks at Wren for longer than Wren would like.
2. Hattie: "That'll do. In." SEE: she ticks the ledger.
3. SEE: Hattie lifts the hand bell and rings it: the dusk bell (sound). The light drops to dusk.
4. Hattie: "Eight! Eight out of twenty-three! Shut the gates!"
5. SEE: the gate starts to swing shut (gate prop closing). At the last moment Jessa comes through the gap at a run, soaked and furious, something wriggling in her fist (current move).
6. Jessa: "Don't. Say. Anything."
7. SEE: on the wall above, Mads straightens up off his stick and, for the first time all day, moves: he walks off along the wall walk toward the town.
8. Fade. Chapter card "Chapter 6 / The Draw". "The draw is tonight, at the hall."
**Must have:** the binding checked; the bell rung by hand; the gate closing on Jessa; Mads moving at last.
**Needs:** a gate that swings shut; a hand-bell sound; the hopefuls back against the wall.
**Point:** most people failed; Jessa nearly did; and Mads saw all of it.

---

## Lines to add to `story/data/book1.js`

`b1_hattie_tick`, `b1_sun_turns`, `b1_warning_bell`, `b1_hopeful_run`, `b1_hopeful_quit`, `b1_hopeful_argue`, and a binding line for each extra wild once TCG Design has picked them.

## For TCG Design and Balance

- Three or four Tin wilds in the fields with different bindings, and one tougher wild further out with a better one. The reed sprite and `water_deflect` stay as the obvious first binding.
- Hall decks: every hopeful has the same weak deck. Is Wren's day-one deck a hall deck, and do Wren's nine come back for the bracket? (The plan says yes; the demo currently uses Wren's own deck all day.)

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| Time of day that advances on a counter | P3, P5, P6 | the day passing; helping Ada costs daylight |
| An NPC on the wall walk, visible from the fields | P2-P6 | Mads watching |
| A big crowd and a crowd rush | P1 | twenty-three hopefuls |
| Area-triggered mini-scenes | P3 | hopefuls failing |
| Bells: warning bell, hand-rung dusk bell | P3, P6 | the deadline |
| A gate that swings shut | P6 | Jessa just making it |
