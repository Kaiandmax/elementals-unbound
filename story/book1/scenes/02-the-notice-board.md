# Book 1, Chapter 2: The Notice Board (scene sheet)

*Story, 2026-12-22. For Game Dev. Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`.*

The same morning. Wren walks into Brindle Ford with the town waking around them: the timber wall, the square rebuilt where the fire was (new wood beside old stone), Hesk's chalk tally of wild sightings on the hall wall, thirty-one since the thaw. Hattie Brask is shouting across the market about the east gate. In the hall, Teo signs Wren up and mentions while writing that he's failed twice. Old Sowerby offers a price for the nine cards, says it's too low, and doesn't raise it. The notice: four Tin places; the examiner will be a Gold, name to follow. Jessa Tanner is already signed up; they agree to practise tomorrow. Supper at the mill.

**Today in the demo:** the town has its people and their lines, the hall has Teo, Sowerby, Jessa and the notice, and supper is a short scene. The pieces are right. **What's missing:** the town doesn't show its history (it's a tidy town, not one rebuilt after a fire); Hattie is a walker with a bark, not a presence; the hall is a room with three people in it, not a place with a queue and a stove; and Jessa's first meeting has no staging. This sheet is mostly about **set dressing and blocking**, so the town tells the player what happened ten years ago without anyone saying it.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Hattie Brask | on her loop through the square, then at the hall door | branch master, retired Steel; loud, quick, misses nothing. Wears an old hunter's coat with the Steel stitching unpicked |
| Hesk | by his tally post near the hall (67,61) | keeps the count; chalk on his fingers, always |
| Teo | the hall desk (3,2 in the hall) | the clerk; has failed the trials twice; neat hand, worried pen |
| Old Sowerby | his counter in the hall (10,2) | card trader; a jeweller's loupe in one eye |
| Jessa Tanner | by the hall stove (6,5) | Hob's daughter; ginger, cropped (portrait brief); leans on things |
| Hopefuls | a queue at Teo's desk | three or four, nervous, all ages; two are from farms out of town |
| Townsfolk | as now | carter, washer, walker, smith, baker, gatekeeper, watch, fisher |

## The places

- **Brindle Ford**, the big town (#169; names and tiles in `ford-map.md`): the palisade (timber, new); the square in front of the hall (x 64-90, rows 59-70); the hall (door 71,58); the landing at the square's river edge; the ford over the Brindle to the east bank; the canal bridge and the east quarter beyond it, with the east gate (124,47) at the end of the lane; the west lanes; the south lane to the south gate.
- **The branch hall** (`hall_ford`, 14x10): shelves at both ends of the back wall (2,1 and 11,1), the notice on the back wall (7,1), Teo's desk (left), Sowerby's counter (right). *Ask:* a stove (about 6,4) that Jessa can lean on, and a bench along the bottom wall where the queue waits.


## Marks on the big Ford (#169)

These replace every older tile number in this sheet.

- **P1** the town: free to walk all four quarters. Where the fire shows: blackened footings west of the river, weathered timber east of it (as built). The well (70,61) with `b1_well`. The burnt house is by the south gate road now (84,81): not on the way to the hall, so the player finds it if they wander south, and passes it on the way out on day one (Chapter 5, P1b). The watch at the east gate (as built, 124,48).
- **P2** Hattie on the hall steps (71,59). Her shout goes east across the river: camera from Hattie over the ford, along the east bank and over the canal to the east gate, then back (as built: the cut to the ford). The goat comes back over the ford and up the square (as built). The watch shuts the east gate (a bang off screen is enough, as built).
- **P3** Hesk at his tally post (67,61), chalking a stroke. It's a post now, not the hall wall: `b1_sign_tally` says "Chalked on the hall wall"; Story will change it to "Chalked on the post by the hall" with the next words pass.
- **P7b** as built (Hesk 66,59; the washer 65,60; the carter 68,60, his cart 69,60; Wren on the step 71,59). Two changes for the big town: the carter drives off **across the square and over the ford** (no row-56 bridge now), and the washer goes in at **her own door on the west lane (cat house, 56,62)**, not 55,74, which is the Tanners' (Jessa's house in Chapter 7).

---

### P1. The town (player control, set dressing)

**Where:** Brindle Ford, mid-morning (`tod: day`).
**Sound:** Brindle Ford theme, market arrangement; market chatter; a hammer from the smithy.
**Set dressing** (the point of this scene; the player should read the fire's history off the buildings):
- **New wood beside old stone.** The houses round the square are new timber on old, blackened stone footings. The hall itself is rebuilt: new timber above, old scorched stone at the base. *Ask:* a scorched-footing tile or decoration for the houses on the square; the houses east of the river (which didn't burn) are older and weathered all the way up.
- **The burnt house** that was never rebuilt: boarded up, scorch marks on the stone (`b1_door_burnt` exists; give it the scorched art; it's by the south gate road). Nobody says whose it was.
- **The well** where Mads sat: still there, a new bucket and an old stone rim. Poke (new key `b1_well`): "The well. Scratched into the rim, years ago: an H with a short row of marks under it, and an I with a much longer row." (Hob's and Ilse's bets, from the Prologue. Nobody explains it.)
- **The palisade** is new, taller than in the Prologue, with a walkway along the top. The watch stands at the east gate (exists).
**Player:** free to walk. The pull is the hall. Townsfolk lines as now. Hattie's bark (`b1_bark_hattie`) plays as she passes.
**Must have:** the scorched footings, the burnt house, the well. Without them the player can't tell this is the same square.
**Needs:** scorched-footing art; a weathered vs new timber variant; the well as a pokeable object.
**Point:** the fire is everywhere in the town, and nobody talks about it.

### P2. Hattie and the east gate (cutscene, first time Wren enters the square)

**Where:** the square. Hattie on the hall steps.
**Beats:**
1. SEE: Hattie stands on the hall steps, hands cupped round her mouth, and shouts east across the river toward the east gate: "WHO left the east gate open?" (Camera holds on Hattie.)
2. SEE: the whole square goes still for a second. Everyone looks somewhere else. Even the carter stops his cart.
3. SEE: down the street, a goat wanders in over the ford (a goat sprite, `deco_goat`). Hattie: "Was it the goat? If it was the goat, I'll know." (Folds in `b1_hattie_ch1`.)
4. SEE: the watch at the east gate runs to shut it. The square starts up again.
5. Hattie sees Wren: "Calder. Notice is up. Don't block my door." She goes inside.
**Must have:** Hattie owning the square from the steps.
**Needs:** a goat (or any animal sprite on a short route); the crowd's "freeze" (everyone stops on their routes for a beat).
**Point:** Hattie runs this town, and everybody knows it.

### P3. Hesk's tally (poke, on the way in)

**Where:** Hesk's tally post by the hall.
**Beats:** `b1_sign_tally` (exists). SEE: Hesk is there with chalk, adding a stroke as Wren arrives (a short "write" animation). Then he talks (`b1_hesk_ch2`).
*Change:* show the tally as art on the wall when poked: rows of chalk gates (strokes of five), thirty-one, with last year's count (nine) smaller and rubbed out above it.
**Needs:** the tally as a close-up image (could be one of the card-reveal frames with chalk art).
**Point:** the wilds are getting closer, shown as a number on a wall that grows every chapter (Hesk's count goes up in Chapters 5 and 7).

### P4. The hall (player control)

**Where:** the branch hall. Inside light, a stove that smokes when the wind's in the east.
**Sound:** the branch-hall theme; a kettle on the stove; a pen scratching.
**On stage:** Teo at his desk, writing. Three hopefuls queued in front of him (4,3 / 4,4 / 4,5), facing up. Sowerby at his counter, loupe in, not looking up. Jessa leaning on the stove (6,5), arms folded.
**Beats:**
1. On entering (`b1_hall_first`, exists): "The branch hall. Ink, wet coats and a stove that smokes when the wind's in the east. There's a queue at Teo's desk. You join the end of it."
2. SEE: Wren walks to the end of the queue (scripted move to 4,6).
3. SEE: the queue moves up: the first hopeful signs, turns, and leaves; each step forward happens while the player watches (three short moves). While waiting, the player can't leave the queue for a few seconds; then control returns standing first in line.
   - Optional: talk to the hopeful in front while queuing (new key `b1_queue_hopeful`): "Do you think they'll take farm kids? My mum says they'll take anyone who can hold a card. My mum's never held a card."
4. Teo (`b1_teo_sign`, exists). SEE: Teo writes Wren's name slowly; the pen-scratch sound plays for each letter.
**Must have:** the queue (Wren is one hopeful among many); Teo writing slowly.
**Needs:** NPCs that step forward in a queue (a short scripted move each).
**Point:** this is a real institution with a line out the door, and Wren is just one name in it.

### P5. The notice (poke)

**Where:** the back wall (7,1).
**Beats:** `b1_notice` (exists, fixed in #127). *Change:* show the notice as a close-up: a printed sheet with the hall's stamp and Hattie's handwriting at the bottom ("Name to follow. H. Brask"). Then a narration line (new key `b1_notice_after`): "Four places. You count the queue behind you without meaning to."
**Point:** four places, and everyone in the room can count.

### P6. Sowerby (player control, optional)

**Where:** his counter (10,2).
**Beats:** `b1_sowerby` (exists). SEE: he doesn't take the loupe out of his eye while he talks; at "It's too low," he looks up for the first time. At "He doesn't raise it," he goes back to the loupe.
*Plant:* behind Sowerby, on his shelf (11,1), a locked glass case with three cards in it. Poke (new key `b1_sowerby_case`): "A glass case, locked. Three cards in it, each with a price on a string. None of the prices is under two hundred." (Shows what cards are worth; sets up Chapter 8, when Pell's deck ends up here.)
**Point:** cards are money, and Mads's gifts are worth something.

### P7. Jessa (cutscene, on talking to her)

**Where:** by the stove (6,5).
**On stage:** Jessa leaning; she doesn't move off the stove until beat 4.
**Beats** (`b1_jessa_hall`, staged):
1. Narration as now: "Jessa Tanner's already signed. She's leaning by the stove like she pays the rent on it."
2. Jessa: "Thought you'd be in yesterday. Thought you'd have slept on the step."
3. SEE: she pushes off the stove and comes over, close enough to look at Wren's hands (no tin with Wren; it's at the mill).
4. Jessa: "Practice tomorrow? The meadow under your mill. I'll bring two hall decks. Hattie owes me."
5. SEE: she walks to the door, stops with her hand on it, doesn't turn round. Jessa: "Bring the tin."
6. SEE: she goes out. (Jessa leaves the hall; her `jessa_hall` NPC moves to the door and vanishes; she's at the well in the square afterwards, with `b1_jessa_hall_again`.)
**Must have:** "Bring the tin" said with her back turned (the tin, Mads's cards, is the sore point for the whole book).
**Point:** friends, easy with each other, and one small thing already between them.

### P7b. Overheard at the tally (cutscene, the first time Wren steps out of the hall after signing and meeting Jessa)

*Added 2026-12-23 from the designer's v0.90 playtest: more staged scenes that show what's happening to the town. This is the chapter's world-building scene. The player overhears it. Nobody turns to Wren to explain anything.*

**Where:** the square, just outside the hall door. Late morning, `tod: day`.
**Sound:** market arrangement, lower; the carter's horse shifting; chalk on stone.
**On stage:** Hesk at the tally, facing the wall, chalk in hand. The carter has pulled up his cart beside him, reins slack, facing Hesk. The washer stands with a basket on her hip, facing them both. Wren comes out of the hall door behind them. None of them sees Wren yet.
**Beats** (new key `b1_ch2_overheard`):
1. SEE: Wren steps out and stops on the step (control is taken; Wren faces the three). Camera settles on the group, with the tally in shot behind them.
2. Carter: "That one this morning's, Hesk?"
3. Hesk: "Pruett's top field, first light. Sim saw it from the rick." SEE: he taps the last stroke with the chalk.
4. Washer: "Thirty-one. My mother never saw ten in a year, and she's seventy."
5. Carter: "Your mother never saw a lot of things."
6. Washer: "She saw the fire."
7. SEE: nobody says anything for a beat (a pause with no text box). The carter looks across the square at the blackened footings of the houses. Then back.
8. Carter: "Who goes out for them, then? Hattie can't be out in the fields and in that hall both."
9. Hesk: "Hollin's Cross sends a hunter when they've one to spare. Last one came in the snow. Gone before the thaw."
10. Washer: "So it's us and the wall."
11. Hesk: "Four Tins by the end of the week. Four's not nothing."
12. Carter: "Four children with a card each."
13. SEE: the washer catches sight of Wren on the step and nods toward the hall door. All three turn round together.
14. Washer: "One of them's right behind you."
15. SEE: the carter clears his throat, flicks the reins, and the cart moves off across the square toward the ford (a short route, then he's on his usual loop).
16. Washer: "Good luck, love. We mean it." SEE: she goes in at her door.
17. SEE: Hesk turns back to the wall and draws nothing. He just looks at the count. Control returns.
**Must have:** the pause after "She saw the fire"; Hesk's line about Hollin's Cross (the town has had no hunters of its own since the fire); all three turning to look at Wren.
**Needs:** nothing new. It uses the Chapter 2 town cast, `freeze`-style holds and scripted moves.
**Point:** the wilds are a town problem with no one to fix it, the four new Tins are what the Ford is pinning its hopes on, and Wren is one of the four.

*World fact (Story, 2026-12-23):* since the fire, Brindle Ford has had **no hunters of its own**. Hob and Ilse died, and Mads left. Hattie runs the hall (a retired Steel, with a knee that keeps her out of the fields). Hollin's Cross lends a roving hunter now and then. The four Tins will be the Ford's first in ten years, which is why the town turns out for the trials.

### P8. Supper (cutscene, on returning to the mill after signing and meeting Jessa)

**Where:** Calder Mill. Evening, lamplit.
**Sound:** the wheel; quiet supper (no music, or the mill theme very low).
**On stage:** Dad at the head of the table (4,3), Bea opposite (5,4), Wren's place set (4,4). Stew pot on the hearth.
**Beats** (`b1_home2`, staged):
1. SEE: on entering, Wren walks to their place and sits (scripted move, sit pose).
2. Narration: "Supper at the mill. Dad asks what the notice said, and you tell him."
3. Dad: "Four places."
4. SEE: Dad goes back to his stew (a single "eat" motion and then still).
5. Bea: "He means good luck." Dad: "I know what I mean."
6. SEE: Bea looks at Wren across the table and rolls her eyes, very slightly (an emote or a head turn).
7. Fade. Chapter card "Chapter 3 / Practice". Fade in on morning.
**Must have:** the three at the table; the silence after "Four places".
**Needs:** sit pose; a supper table with three places.
**Point:** the family in one exchange: Dad's few words, Bea translating, the warmth under it.

---

## Lines to add to `story/data/book1.js`

New 2026-12-23: `b1_ch2_overheard` (P7b; Game Dev stages it under that key, and Story then moves the words into story data as usual).

Original list: `b1_well`, `b1_queue_hopeful`, `b1_notice_after`, `b1_sowerby_case`, Hattie's "Calder. Notice is up. Don't block my door." (into a new `b1_hattie_steps` scene key). Draft wording above.

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| Scorched stone footings under new timber; weathered timber east of the river | P1 | which half of the town burned |
| An animal on a short route (the goat) | P2 | the open east gate, as a joke |
| Crowd freeze for a beat | P2 | everyone stops when Hattie shouts |
| Close-up images: the tally, the notice | P3, P5 | the numbers in chalk; the notice as a document |
| Queue NPCs stepping forward | P4 | Wren waiting in line |
| A stove and a bench in the hall | P4, P7 | somewhere for Jessa to lean, somewhere to wait |

## As built (Game Dev, #152, v0.121)

Story accepts these changes; the words are on Game Dev's keys in `story/data/book1.js`, and the prose follows the game.

- The burnt house stays away from the square (by the south gate road in the big Ford). West of the river the houses have blackened footings and soot streaks; east of it they are greyed and weathered.
- Hattie's scene is `b1_ch2_hattie` (replaces the planned `b1_hattie_steps`). The watch shutting the east gate is a camera pan and a bang. Hattie waits on the steps, then inside, until Wren has signed.
- The queue is `b1_ch2_hall`; Teo is `b1_ch2_teo`; the notice close-up prints `b1_notice` and then `b1_notice_after`. Sowerby (`b1_ch2_sowerby`) has "Forty for the nine." and "It's too low." as two lines, so he can look up for the second.
- Jessa (`b1_ch2_jessa`) gets one added narration line after she comes over: "She looks at your hands. Nothing in them." Afterwards she's at the well with `b1_jessa_hall_again`.
- Supper (`b1_ch2_supper`): Dad and Bea are already seated; Wren walks in and sits. Dad's single eat motion replaces "He goes back to his stew."
- Retired keys: `b1_teo_sign`, `b1_sowerby`, `b1_jessa_hall`, `b1_home2`.
- **Hattie's talk lines:** `b1_hattie_ch1` no longer uses the goat joke (the cutscene has it): "Yes, it's up. Yes, you can sign." / "Finish whatever your father's got you on first, or he'll come down here and look at me. I hate it when he looks at me." New `b1_hattie_ch2` for her walker after Wren signs (Ch 2 only): "Signed? Good. Day one's out past the wall. It's on the notice, and no, I won't read it to you." *Ask (Game Dev):* `hattie_town2` uses `b1_hattie_ch2` until Chapter 3.
- **The glass case is scenery, never a shop** (TCG, `m-1798002691700-tcg`): the three cards keep their prices for flavour, but nothing lets the player buy them, and from Chapter 9 it holds Pell's deck marked NOT FOR SALE (see `08-the-final.md` P6).

**P7b, as built (Game Dev, #165):** staged word for word under `b1_ch2_overheard`; the words are now in story data. The carter's pause is a turn away. Accepted; big-Ford marks above.
