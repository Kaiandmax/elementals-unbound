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
| Tilly | the front of the crowd (67,59) | `b1_tilly_land`: going to be a Gold |
| Jessa | the back of the crowd (66,63) | doesn't take her eyes off Mads |
| The crowd | the landing (64-68, 58-62) | five townsfolk, as now |
| Dad | not at the landing | he stays at the mill |
| Bea | the mill | at supper |
| The innkeeper | the inn (6,2 inside) | trials week, every bed taken |

## The places

- **The river landing** below the bridge (sign at 63,57; landing 64-69, 57-64), where the barge ties up (71,63). The Brindle runs north-south at 70-72.
- **The square** (55-69, 51-55) and **the hall** (door 60,50); **the mill alley** turning off at 57,50.
- **The inn** (door 76,54; inside `inn_ford`).

---

### P1. The landing (player control, then cutscene)

**Where:** the landing. Evening (`tod: dusk`), lanterns lit on the landing posts.
**Sound:** crowd murmur; the river. Brindle Ford theme, dusk.
**On stage:** the crowd at the landing, all facing the river (south-east). Tilly at the front on tiptoe. Jessa at the back, arms folded. Hattie walking the front edge telling people to get back.
**Player:** free to work the crowd before the barge comes. The crowd's lines (exist) are guesses about which Gold it'll be. Add two guesses so the question builds (new keys): `b1_crowd_land6` "It'll be a Silver, you watch. They never send a real Gold to a town this size." `b1_crowd_land7` "I heard Seraphine Vael herself. My cousin's friend heard it at Hollin's Cross." The barge comes when Wren reaches the front of the crowd (the current area trigger).
**Beats** (`b1_landing`, staged):
1. SEE: the barge's lantern appears round the bend to the south and comes slowly upriver (current move). The crowd leans forward together (a one-step shuffle forward for every crowd NPC).
2. SEE: the barge bumps the landing (a small shake). A bargeman throws a rope; it's tied off.
3. SEE: Mads stands up on the deck. He steps off onto the landing, leaning on his stick: two steps, then the bad leg, then the stick (a limp in the walk cycle, or a slow move with a pause on every second step).
4. The crowd goes quiet. Narration: "It's Mads. Ten years, and he's home."
5. SEE: Mads walks up from the landing to where the square opens out (64,56) and stops. Camera moves past him to show what he's looking at: the square, the hall rebuilt, the well, the scorched footings (Chapter 2's dressing). Hold on that view for three seconds with no text.
6. SEE: back to Mads. He looks down at the cobbles in front of the hall, where the beam fell (60,51), for one more beat. Then he looks away.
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

**Where:** the square at the mill-alley turning (57,50).
**Beats:**
1. SEE: as the crowd clears, Mads walks across the square (slowly, the limp). He reaches the place where the mill alley turns off north (57,50).
2. SEE: he stops there. He looks up the alley toward the mill. Hold.
3. SEE: he turns away and goes on to the hall door (60,50) and in.
4. Narration (new key `b1_mads_hall_not_mill`): "He's sleeping at the hall. So nobody can say he favoured anyone." (One line, after the player has seen it.)
**Must have:** the stop at the alley and the turn away.
**Point:** the rule is fair, and it costs him.

### P3. Pell at the inn (player control, optional; the deck plant)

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
