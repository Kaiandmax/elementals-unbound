# Book 1, Chapter 4: The Examiner (scene sheet)

*Story, 2026-12-22. For Game Dev. Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`.*

The evening of the same day. Half the town is at the river landing to see which Gold is on the barge. It's Mads, home for the first time in ten years. He steps off and looks at the square for a long moment without saying anything. Pell Varrane gets off the same barge in a crimson academy jacket with the badges torn off and asks loudly which inn has hot water; he tore the badges off but kept the academy's deck in his pocket. Mads sleeps at the hall, not the mill, so nobody can say he favoured anyone. At supper Dad sets an extra plate, then puts it back.

**Today in the demo:** the landing scene plays the barge in, Mads and Pell step off, Hattie explains that Mads will sleep at the hall, and everyone goes home. Pell is at the inn; supper has the plate. **What's missing:** the crowd's expectation (who will it be?) has no build; Mads's long look at the square is a narration line, not a held shot; Mads's leg isn't seen; Hattie *tells* the player the rule about the hall, which the player should see instead (Mads walking past the mill alley to the hall); and Pell's deck, the plant for the whole book, is only one line at the inn.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Mads Orrin, early 30s (young at the fire; `characters/mads.md` still has the old plan) | the barge, then the square, then the hall | Gold hunter, roving. Walks with a stick since the beam (left leg); the leg aches before rain. Dry humour, aimed at other people or at the leg. Travel coat, a Gold badge he doesn't polish |
| Pell Varrane, 19 | the barge, then the inn | crimson Cindergate academy jacket, badges torn off (loose threads where they were); red-brown hair (portrait brief); one bag too many |
| Hattie | the landing, clearing it | `b1_hattie_ch4` |
| Tilly | the front of the crowd | `b1_tilly_land`: going to be a Gold |
| Jessa | the back of the crowd | doesn't take her eyes off Mads |
| The crowd | the landing | five townsfolk, as now |
| Dad | not at the landing | he stays at the mill |
| Bea | the mill | at supper |
| The innkeeper | the inn (6,2 inside) | trials week, every bed taken |

## The places

- **The landing** at the square's river edge (x 89-90, rows 59-64; sign 89,63), where the barge ties up (91,62). The Brindle comes into the town under the north wall and runs south past the landing to the ford (rows 66-67), so the barge comes **down** the river from the north, under the water arch in the wall.
- **The square** and **the hall** (door 71,58); the lane up to the north gate (and the mill) leaves from the square's north-west corner (63,59).
- **The inn** (door 87,59, beside the landing; inside `inn_ford`).

## Marks on the big Ford (#169)

These replace every older tile number in this sheet. Names: `ford-map.md`.

- **P1** the crowd on the landing and the square's east end (x 84-90, rows 59-65), facing the river (east). As built is right: crowd 86-89,60-63, Tilly at the front (88,62), Jessa at the back (87,64). Extra bodies welcome on the inn step (87,60) and along the square's edge (84,65).
- **P1a** the baker (87,61) and the fisher (88,61) in the middle of the crowd; Hattie walks the front edge (x 89, rows 59-64) behind them. Her look goes up to the north wall where the river comes in (camera on 93,48, the walkway over the water arch), then back.
- **P1** the barge comes down the river from the water arch (94,48) to the landing (91,62).
- **P1, beat 5** Mads walks up off the landing to 82,63 and stops. Camera goes past him **west across the whole square**: the well, the hall rebuilt, the porch (69,59) where the beam fell. The square is twenty tiles wide now, so the look is long; hold three seconds.
- **P2** Mads limps across the square to its north-west corner (63,59), where the lane goes up to the north gate and the mill. Stops. Looks up the lane. Turns back east to the hall door (71,58) and goes in. The walk there and back is the point: let it be slow.
- **P3** into the inn at 87,59 (inside as now).

---

### P1. The landing (player control, then cutscene)

**Where:** the landing. Evening (`tod: dusk`), lanterns lit on the landing posts.
**Sound:** crowd murmur; the river. Brindle Ford theme, dusk.
**On stage:** the crowd at the landing, all facing the river (south-east). Tilly at the front on tiptoe. Jessa at the back, arms folded. Hattie walking the front edge telling people to get back.
**Player:** free to work the crowd before the barge comes. The crowd's lines (exist) are guesses about which Gold it'll be. Add two guesses so the question builds (new keys): `b1_crowd_land6` "It'll be a Silver, you watch. They never send a real Gold to a town this size." `b1_crowd_land7` "I heard Seraphine Vael herself. My cousin's friend heard it at Hollin's Cross." The barge comes when Wren reaches the front of the crowd (the current area trigger).
**P1a. Waiting for the barge** (cutscene, the first time Wren steps onto the landing; added 2026-12-23 from the designer's playtest: the town's hope in the four, shown and overheard). New key `b1_ch4_waiting`.
- On stage: the baker and the fisher at the middle of the crowd, side by side, facing the river. Hattie walks the front edge behind them.
1. SEE: Wren reaches the crowd; control is taken. Camera on the baker and the fisher.
2. Fisher: "A Gold could clear every wild between here and Hollin's Cross in a week."
3. Baker: "And be gone in a fortnight. They always go."
4. Fisher: "So what's he for, then?"
5. SEE: Hattie stops behind them. They don't know she's there until she speaks.
6. Hattie: "He's for picking four. Four who stay."
7. SEE: the baker and the fisher both turn. Hattie isn't looking at them. She's looking back up at the town wall, at the lanterns along the walkway (camera follows her look for a beat: the wall where the river comes in).
8. Hattie: "Ten years I've had a wall and a bell, and nobody to send out past either of them."
9. SEE: she looks back down. Hattie: "Off the edge, you two. You'll be in the river, and I'm not fishing you out."
10. SEE: they shuffle back a step. Hattie walks on along the front. Control returns. The crowd's guesses (below) are there to hear before Wren pushes to the front.
- Must have: "Four who stay"; Hattie looking at the wall.
- Point: a Gold is a visit, but the four Tins are the Ford's answer to ten years without hunters, and Hattie has been carrying that alone.

**Beats** (`b1_landing`, staged):
1. SEE: the barge's lantern appears under the water arch in the north wall and comes slowly down the river to the landing. The crowd leans forward together (a one-step shuffle forward for every crowd NPC).
2. SEE: the barge bumps the landing (a small shake). A bargeman throws a rope; it's tied off.
3. SEE: Mads stands up on the deck. He steps off onto the landing, leaning on his stick: two steps, then the bad leg, then the stick (a limp in the walk cycle, or a slow move with a pause on every second step).
4. The crowd goes quiet. Narration: "It's Mads. Ten years, and he's home."
5. SEE: Mads walks up off the landing into the square and stops. Camera moves past him to show what he's looking at: the square, the hall rebuilt, the well, the scorched footings (Chapter 2's dressing). Hold on that view for three seconds with no text.
6. SEE: back to Mads. He looks down at the cobbles in front of the hall, where the beam fell, for one more beat. Then he looks away.
7. SEE: Pell comes off the barge behind him with two bags, sees the crowd, and puts the bags down.
8. Pell: "Which inn has hot water? There is an inn? Somebody nod." (As now.)
9. Tilly: "Is that the Gold? Is HE the Gold?" (As now.)
10. Hattie: "That one's a hopeful, Tilly, same as the rest. Mads is your examiner."
11. *Cut Hattie's second line* ("He's sleeping at the hall, not the mill..."). It moves to P2 as something seen.
12. SEE: Mads catches Wren's eye across the crowd. He nods, once. Nothing else. (`b1_mads_silent`, already the right line for later.)
13. Hattie: "Home, all of you!" The crowd breaks up (everyone walks off on short paths, some toward the inn, some into the back lanes).
**Must have:** Mads's limp; the held look at the square (camera on the square, not on Mads); the nod.
**Needs:** a limp (walk cycle or stepped move); a camera move to show what a character is looking at, and back; the crowd lean.
**Point:** a Gold hunter comes home to the place that nearly killed him, and the town sees a legend while Wren sees Mads.

### P2. The hall, not the mill (cutscene)

**Where:** the square, to its north-west corner where the lane goes up to the north gate.
**Beats:**
1. SEE: as the crowd clears, Mads walks across the square (slowly, the limp). He reaches the corner where the lane goes up to the north gate and the mill.
2. SEE: he stops there. He looks up the lane toward the gate and the mill beyond it. Hold.
3. SEE: he turns away and goes on to the hall door and in.
4. Narration (new key `b1_mads_hall_not_mill`): "He's sleeping at the hall. So nobody can say he favoured anyone." (One line, after the player has seen it.)
**Must have:** the stop at the corner and the turn away.
**Point:** the rule is fair, and it costs him.

### P3. Three hopefuls at the inn (cutscene the first time Wren walks into the inn in Chapter 4, then player control; the deck plant)

*Restaged 2026-12-23 from the designer's playtest ("see a few of the hunter hopefuls interacting"). Coll and Ada asked for an inn at the end of Chapter 3; Pell asked for one at the landing. They all end up at the same inn on the same night with no beds. This replaces Pell alone at a table (the old version is below, as the talk afterwards).*

**Where:** the inn (`inn_ford`), evening, lamplit. Every table full, coats on every peg.
**Sound:** busy inn chatter, cups; the hearth. No music.
**On stage:** the innkeeper behind the bar (6,2). Pell at the bar's left end (5,4), his two bags at his feet, facing up at the innkeeper. Coll and Ada at the right-hand table: Coll at 10,5 with a bowl of stew, Ada at 10,6 with a little ledger open, both facing left. The drinker at 8,4 as now.
**Beats** (new key `b1_ch4_inn`):
1. SEE: Wren comes in at the door (4,7); control is taken. Pell is mid-argument.
2. Innkeeper: "Every bed's taken. There's the cupboard under the stairs, and there's a carter in it."
3. Pell: "I'll pay double."
4. Innkeeper: "Then there's a carter in it at double."
5. SEE: Coll stands up, waves his spoon to get Pell's attention. Coll: "There's floor in our room. It's good floor. I've checked it."
6. SEE: Pell looks at Coll. At the floor. At Coll again. Then he picks up both bags and walks over to the table (5,4 to 9,4) and drops them.
7. Ada (not looking up from the ledger): "You tore your badges off."
8. Pell: "They came off."
9. Ada: "With a knife. Those threads are cut, not pulled. My father sells cloth."
10. Pell: "Your father must be wonderful at parties."
11. Coll: "I'm Coll. That's Ada. She's nice, really." Ada: "I'm not."
12. SEE: Pell sits. He takes a deck from inside his jacket and starts turning it over and over in his hands (the shuffle loop), not looking at it. Close-up: the card back, the academy crest (a crowned flame) with gold edges, new.
13. Coll: "Is that a real academy deck?"
14. Pell: "It's a deck." SEE: it goes back inside his jacket, under the torn threads where the badges were.
15. Ada: "Twenty-three signed. Four places. Three of us at one table."
16. SEE: Pell looks across the room and sees Wren by the door. Pell: "Four, if you count the miller's."
17. SEE: all three look at Wren. Coll waves the spoon again, friendly. Control returns.
**Player (after):** Pell's talk is the old scene, trimmed: "The water's lukewarm, and my bed is a wagon lad's floor. Rustic." / "You were at the landing, staring at the Gold like he'd hung the moon." / "See you in the final. Try to get there." (`b1_pell_inn`, reworded). New talk keys for the other two: `b1_coll_inn` "Coll: He's all right. He gave me his pudding. I don't think he meant to, but he did." and `b1_ada_inn` "Ada: Pell Varrane. Cindergate academy, till about a month ago. I'd like to know why he left, and he'd like me not to."
**Must have:** the deck in his hands and the crest close-up (the plant for Chapter 8); "Four, if you count the miller's."; the three of them at one table, already a sort of group.
**Needs:** the card-back close-up and shuffle loop (as before); a bowl prop for Coll, or none.
**Optional or required?** I'd make it required: the mill door says "Dad won't have supper till Mads is settled. Go and see the town." (new key `b1_door_mill_ch4`) until `b1_ch4_inn` has played, and Teo or the watch points at the inn ("Half the hopefuls are at the inn. The other half are being sick behind it."; new key `b1_watch_inn`). Game Dev's call.
**Point:** the competition is three people who'll be sharing a floor tonight, and Wren is already counted in. Pell kept the cards, and Ada has noticed the badges.

**The original P3 (kept for reference; its lines now come after the cutscene):**

**Where:** the inn, evening, lamplit. Every table full.
**On stage:** Pell alone at a corner table (3,4), his bags on the bench beside him. The innkeeper behind the bar. The drinker.
**Beats** (`b1_pell_inn`, staged):
1. Pell's first two lines as now.
2. SEE: while he talks, he's turning a deck of cards over and over in his hands (a shuffle loop). He doesn't look at it.
3. Narration: "The crest on the back is Cindergate's academy." *Change:* show a close-up of a card back: the academy crest (a crowned flame), gold edges, new. This is the card back the player will see across the table in Chapter 8.
4. Pell: "See you in the final. Try to get there."
5. SEE: he puts the deck away inside his jacket, under the torn threads where the badges were.
**Must have:** the deck in his hands; the crest close-up; the deck going away under the torn badges.
**Needs:** a card-back close-up (the academy crest); a shuffle loop.
**Point:** he tore off the badges but kept the cards. The player should notice, and not be told.

### P4. The extra plate (cutscene, on returning to the mill)

**Where:** Calder Mill, night, lamplit.
**On stage:** Dad at the shelf (5,1), Bea at the table, two places set.
**Beats** (`b1_home4`, staged):
1. SEE: Dad takes a third plate down from the shelf and puts it on the table, at the end where nobody sits.
2. SEE: Dad looks at it. Hold, two seconds, no text.
3. SEE: Dad picks it up and puts it back on the shelf.
4. Bea: "He's at the hall. Hattie said." Dad: "I know where he is."
5. SEE: they eat. Fade. Chapter card "Chapter 5 / Day One". Fade in on dawn.
*Cut* the narration lines "Supper. Dad puts out an extra plate." and "Then he looks at it for a moment, and puts it back on the shelf." The player watches it instead.
**Must have:** the plate put down, looked at, put back, with no narration.
**Needs:** a plate prop that appears and disappears on the table.
**Point:** what Mads and Dad are to each other, without a word between them.

---

## Lines to add or change in `story/data/book1.js`

- New: `b1_crowd_land6`, `b1_crowd_land7`, `b1_mads_hall_not_mill`.
- New 2026-12-23: `b1_ch4_waiting` (P1a), `b1_ch4_inn` (P3), `b1_coll_inn`, `b1_ada_inn`, and optionally `b1_door_mill_ch4` and `b1_watch_inn`. `b1_pell_inn` is reworded (his bed is now Coll's floor). Game Dev stages the scenes, and Story then moves the words into story data.
- Cut from `b1_landing`: Hattie's line about the hall (moves to P2 as staging).
- Cut from `b1_home4`: the two narration lines describing the plate (staged instead).
- Story will make these changes when Game Dev has the staging in.

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| A limp for Mads | P1, P2 (every Mads scene after) | the leg, without anyone mentioning it |
| Camera shows what a character looks at, holds, and returns | P1 | the square through Mads's eyes |
| Crowd lean / crowd disperse | P1 | the town waiting, then going home |
| Card-back close-up | P3 | the academy crest |
| Plate prop on the table | P4 | the extra place, then not |

## As built (Game Dev, #177, v0.145; big Ford)

Story accepts these. The words are on Game Dev's keys in `story/data/book1.js`, with his steps byte-identical and in his order.

- **Keys:** `b1_ch4_waiting` (P1a, on the first step toward the landing), `b1_ch4_landing` (P1 and P2 as one scene, at the front of the landing), `b1_ch4_inn` (P3, the first visit to the inn after the barge), `b1_ch4_home` (P4). There is no `b1_mads_hall_not_mill`: its line is the narration near the end of `b1_ch4_landing`. Retired from story data: `b1_landing`, `b1_home4`. `b1_mads_silent` stays (Mads's talk on the barge step).
- **Cut:** the bargeman and the rope (the bump is a small shake), the lanterns on the landing posts, and Pell putting his bags down. The barge's lantern and the nod have no visual, so Story adds one narration line for each in `b1_ch4_landing`: "A lantern shows under the water arch, low on the river. The barge from Hollin's Cross." (while the camera waits on the arch) and "Mads looks straight at you. He nods, once. Nothing else." (while the two of them look at each other).
- **The crowd goes home in the scene** (`b1_crowd_home`), so the crowd, Tilly, Jessa, the baker and the fisher can be talked to only before the barge. Their talk is reworded as waiting and guessing: `b1_crowd_land1`-`7`, `b1_tilly_land`, `b1_jessa_land`, `b1_fisher` (it said the barge was due tomorrow). **Ask:** the baker at the landing still uses `b1_baker_after` (the Chapter 1 sign-up line); please wire him to the new `b1_baker_land`.
- **P3 is required**, as the sheet suggested. The mill door stays shut until the inn scene has played (`b1_door_mill_ch4`), and a watchman on the square points at the inn (`b1_watch_inn`). The door line no longer names Mads, because it shows before the barge too. New quest step, Story's words: "Coll and Ada wanted an inn. See how they're getting on before supper."
- **The deck:** the `shuffle` pose and the crest close-up (`{ show:"crest" }`, titled "The back of Pell's deck"). Pell's talk afterwards is `b1_pell_inn` (reworded for Coll's floor); new talk `b1_coll_inn` and `b1_ada_inn`. The drinker's Chapter 4 line (`b1_drinker_ch4`) no longer names Mads, because the inn is open before the barge.
- **P4:** two plates set; Dad puts a third at the empty end, looks at it, and puts it back, with no narration. `b1_plate` is the talk on the plates. **Story's mistake, and an ask:** this sheet said "two places set", but three people eat at the mill (Dad, Bea, Wren). As built, the two plates sit in front of Dad and Bea, so the third can read as Wren's. Please add a set plate for Wren (where is Game Dev's call), so the one Dad puts back is plainly a fourth.
