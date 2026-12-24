# Book 1, Chapter 7: Jessa (scene sheet)

*Story, 2026-12-22. For Game Dev. Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`. Bracket: `06-the-draw.md`.*

Day two, noon. The market square is a duelling ground and the whole town comes; Tilly watches from Dad's shoulders. Wren plays Jessa and Hob's Earth deck and wins, narrowly. Jessa is out: no licence this year. Choice (remembered): go after her or let her be. Either way she says the thing that costs them the friendship: "You had his cards. I had my dad's." The other quarter-finals: Pell, Coll and Ada win.

**Today in the demo:** a crowd in the square with lines, Dad and Tilly side by side, Hattie, and Jessa standing ready to duel; after the win Jessa walks off and the choice plays; Teo calls the other results. **What's missing:** the square doesn't look like a duelling ground (it's the usual square with people in it); Tilly is beside Dad, not on his shoulders; the duel starts the moment Wren talks to Jessa, with no walk-out or ceremony; Hob's deck isn't seen being laid down; the other duels aren't seen at all; and Jessa gathering her father's cards is a line, when it should be the image of the chapter.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Jessa | her end of the duelling ground, then the west lane and the Tanners' house, or the north gate | Hob's deck in its string-mended box |
| Hattie | the judge's place on the hall steps | calls each duel |
| Teo | a table by the hall steps with the bracket chalkboard | marks winners |
| Mads | the hall porch, in the shade | on his stick; doesn't move from the first duel to the last (`b1_crowd_sq4`) |
| Dad and Tilly | the front of the crowd | Tilly on Dad's shoulders with a flag (a rag on a stick) |
| Bea | not there (`b1_bea_ch7`) | |
| Coll, Sim Pruett | the duelling ground, first duel | QF2 |
| Pell, Nell Ashby, Ada, Robin Carse | waiting at the side | QF3, QF4 |
| The crowd | round the edges of the square | as now, more bodies |

## The places

- **The square as a duelling ground**: *Ask:* a marked-out rectangle in the middle of the square (chalk lines or rope on posts) with a duellist's mark at each end; benches for the waiting duellists along the south side; the crowd packed round three sides; bunting from the hall to the inn (the fair's lanterns, by day, which the player has seen fall in the Prologue).
- **The west lane** to **the Tanners' house** (door 55,74, facing south onto row 75).
- **The north gate** (62,48), the way home.

## Marks on the big Ford (#169)

These replace every older tile number in this sheet. Names: `ford-map.md`. The square is big enough now for a real tournament crowd: fill it.

| Who or what | Mark |
|---|---|
| The duelling ground (rope or chalk) | x 69-79, rows 62-66 |
| Duellists' marks | west 69,64 (Wren), east 79,64 (Jessa); the same for every duel, the higher seed on the west |
| Benches for the waiting duellists | row 67, x 70-78, facing north |
| Hattie, the judge, on the hall steps | 71,59 |
| Teo's table with the bracket chalkboard | 73,60 |
| Mads on the porch, in the shade | 68,59 |
| Dad with Tilly on his shoulders, front of the crowd | 74,68 (south side, behind the benches) |
| The crowd | west side x 64-67, rows 61-67; south side rows 68-69, x 66-82; east side x 81-84, rows 61-67. As many bodies as the map can hold; at least twenty. |
| P1b the thatcher and the netmaker, at the back of the crowd | 82,69 and 83,69 (the south-east corner, toward the landing), backs to Wren |
| P4 Jessa walks off through the crowd | from 79,64 west across the square (the crowd opens for her) to the west lane (62,66), then south down it |
| P5a the Tanners' door | 55,74: down the west lane (x 61-62) and along row 75 |
| P5b the north gate | Wren walks home up the lane (from 63,59) to the gate; Jessa comes in through it the other way and stops in the gateway (62,48) |

---

### P1. The square at noon (player control)

**Where:** the square, noon (`tod: day`), bright.
**Sound:** the crowd, loud; the tournament theme (Music) under it; a drum or a bell for each duel's start.
**On stage:** as above. Coll and Sim are already on their marks.
**Player:** the crowd's lines (exist). Dad (`b1_dad_sq`); Tilly on his shoulders (`b1_tilly_sq`). Hattie (`b1_hattie_sq`). Mads on the porch: talking to him gets (new key `b1_mads_porch`) "Mads doesn't take his eyes off the duelling ground. 'Not now, Wren.' It's the first thing he's said to you in ten years." Jessa on the bench: (new key `b1_jessa_bench`) "Jessa doesn't look up. She's got the box on her knees and her hands flat on the lid."
**Must have:** the duelling ground marked out; Tilly on Dad's shoulders; Mads's "Not now".
**Needs:** a combined Dad-with-Tilly-on-shoulders sprite (or Tilly drawn above Dad); the rope/chalk ground; benches.
**Point:** this is the biggest day the Ford has had since the fire, and the player is in the middle of it.

### P1b. Two in the crowd (cutscene, the first time Wren walks along the crowd's edge in P1)

*Added 2026-12-23 (designer's v0.90 playtest: more Prologue-style staged scenes). Overheard; nobody turns to Wren to explain anything.* It shows that the fire still divides the town.

**Where:** the edge of the crowd round the duelling ground, noon.
**Marks:** in the table at the top of the sheet.
**Sound:** the crowd, loud; it drops under the two voices while they talk and rises for the shouts in beat 9.
**On stage:** the thatcher (new NPC, an older man with a straw-burr on his sleeve) and the netmaker (new NPC, a woman with a half-mended net over her arm), standing together at the back of the crowd, facing the ground, their backs to Wren.
**Beats** (new key `b1_ch7_overheard`):
1. SEE: Wren comes up behind them; control is taken. Neither looks round.
2. Thatcher: "Hob's girl and the miller's. In the first round."
3. Netmaker: "Hattie drew them out of her own hat. I watched her do it."
4. Thatcher: "I didn't say she didn't."
5. SEE: a pause with no text box.
6. Thatcher: "I put the Tanners' roof back on, after. Nobody asked me to. Nobody paid me."
7. Netmaker: "And Calder carried flour up their lane every week that winter. I know. I saw him."
8. Thatcher: "Nobody's taking sides."
9. SEE: two shouts from the crowd at once, over each other: "Go on, the miller's!" / "Come on, Jessa!" The two of them look at each other.
10. Netmaker: "Half this square is."
11. Thatcher: "Hob went into the square that night. So did Calder. One of them came home."
12. Netmaker: "That's not Wren's fault."
13. Thatcher: "I know it isn't. I'd just rather it wasn't those two out there."
14. SEE: the netmaker turns, sees Wren, and puts a hand on the thatcher's arm. He turns too.
15. Thatcher: "Good luck, Wren. I mean that." SEE: he means it, and he doesn't look at Wren while he says it. Control returns.
**Player (after):** talk lines, new keys: `b1_thatcher_ch7` "Thatcher: I've known that girl since she could walk. I've known you as long. Go on." / `b1_netmaker_ch7` "Netmaker: Don't mind him. He's said the same to her."
**Must have:** the pause; the two shouts over each other; "One of them came home."; the thatcher wishing Wren luck anyway.
**Needs:** two new NPC sprites (or reuse two town folk sprites with new speaker names).
**Point:** the town is cheering for both of them, and the fire is still in it. The duel isn't only Wren's and Jessa's.

### P2. The first duel, watched (cutscene, plays once when Wren first steps near the ground)

**Where:** the duelling ground.
**Beats:**
1. Hattie, from the steps: "Barrow. Pruett. Squared up? Begin." (new key `b1_qf2_call`).
2. SEE: Coll and Sim in the duellist stance (Chapter 3), cards up. A short staged duel without the battle screen: three exchanges of light (flashes over each), Sim's creature (a big earth shape, like Hob's in the Prologue, smaller) and Coll's (fast wind shapes) meet in the middle; Sim's goes down.
3. SEE: Sim lowers his cards, walks across, and shakes Coll's hand. Crowd cheer.
4. Hattie: "Barrow goes through!" SEE: Teo chalks it.
5. Hattie: "Calder. Tanner. Squared up."
**Must have:** the player sees how a duel looks from the outside before they're in one.
**Needs:** a "watched duel": two NPCs, flashes, summoned shapes, one goes down (reuse the Prologue's summon and down poses).
**Point:** the ceremony, and what losing in public looks like.

### P3. Wren and Jessa (cutscene into battle)

**Where:** the duellists' marks (Wren west, Jessa east).
**Beats** (`b1_jessa_duel`, staged):
1. SEE: Wren walks to their mark (scripted). The crowd noise drops.
2. SEE: Jessa walks to hers. She kneels and opens the box. She takes her father's cards out and shuffles them, slowly; then she puts the empty box down behind her, open, on the ground.
3. SEE: Wren takes out the nine (card close-up of the tin's cards going into Wren's hand).
4. SEE: both stand and square up.
5. Jessa: "My dad's deck. Mads's cards. Come on, then."
6. SEE: in the crowd, Dad's hand comes up to hold Tilly's ankle (a small motion). On the porch, Mads leans forward on his stick.
7. Battle `b1_jessa3`. (*Balance:* the plan says Wren wins narrowly. The battle music could change to Jessa's theme halfway, or in her last turns, if Music has one.)
**Must have:** the box open on the ground behind Jessa; the two inheritances face to face.
**Point:** the fight nobody wanted, played properly because she asked for it.

### P4. Jessa is out (cutscene)

**Where:** the duelling ground.
**Beats** (`b1_jessa3_win`, staged):
1. SEE: Jessa's last creature goes down (as in P2). The square goes quiet, then very loud.
2. Hattie: "Calder goes through!"
3. SEE: Jessa kneels and gathers her father's cards up off the ground one at a time (a kneel and several small pick-up motions; *this is the image of the chapter*; give it time). She puts them in the box. She ties the string.
4. Narration: "Jessa is out. No licence this year."
5. SEE: she stands, holds the box against her chest, and walks off through the crowd, which opens for her (crowd NPCs step aside), toward the west lane.
6. SEE: Wren looks at Dad. Dad looks back and doesn't nod or shake his head. Tilly has stopped waving the flag.
7. The choice, as now: **Go after her.** / **Let her be.**
**Must have:** the cards picked up one by one; the string tied; the crowd opening for her.
**Needs:** the crowd stepping aside on a path; a kneel with repeated pick-up motions.
**Point:** what winning costs.

### P5a. Go after her (remembered: `b1_jessa_follow`)

**Where:** the west lane, then the Tanners' kitchen (`tanner_house`), lamplit though it's day (shutters closed).
**Beats** (`b1_jessa_home`, staged):
1. SEE: Wren walks down the west lane to the Tanners' door and goes in.
2. SEE: Jessa at the kitchen table with her father's cards laid out in rows (card props on the table). On the wall behind her: a hunter's coat on a peg, old, never moved (Hob's; nobody says so).
3. Jessa's lines as now: "Come to say sorry?" ... "You had his cards. I had my dad's."
4. SEE: she starts putting them back in the box, in an order only she knows (repeated small motions).
5. SEE: she doesn't look up again. Wren leaves. Outside, Teo's voice calls the other results down the street (`b1_qf_results`).
**Must have:** the cards in rows; Hob's coat on the peg; the line.
**Needs:** card props on a table; a coat-on-a-peg decoration.

### P5b. Let her be (remembered: `b1_jessa_letbe`)

**Where:** the square, later; then the north gate.
**Beats** (`b1_jessa_letbe`, staged):
1. SEE: fade a little time on (the light a step later, afternoon). The other quarter-finals in the background: Pell and Nell on the ground, very quick (one flash, Nell's creature down); Ada and Robin (two exchanges, Robin down). Hattie calls them (`b1_qf_results` changed to Hattie's voice: "Varrane goes through! Quill goes through!").
2. SEE: Wren walks home up the lane to the north gate. Jessa is coming in through the gate the other way (she's been out past the wall). She stops in the gateway, where there isn't room for two.
3. Jessa: "You had his cards. I had my dad's."
4. SEE: she walks on past before Wren can answer. Wren turns to watch her go.
**Must have:** the line in the gateway, then her back.

### P6. Home (cutscene, on entering the mill)

**Where:** Calder Mill, evening.
**Beats** (`b1_home7`, staged):
1. SEE: Dad is at the hearth with the kettle. He doesn't turn round.
2. Narration (keep): "Dad doesn't ask about Jessa. He puts the kettle on instead, which comes to the same thing."
3. SEE: he puts a cup down in front of Wren's place and sits opposite. They drink. Hold.
4. Fade. Chapter card "Chapter 8 / The Final".
**Point:** Dad knows, and doesn't make Wren say it.

---

## Lines to add or change in `story/data/book1.js`

- New: `b1_mads_porch`, `b1_jessa_bench`, `b1_qf2_call`.
- Change: `b1_qf_results` to Hattie calling the winners in the square (P5b), or keep Teo's voice from outside (P5a). Two keys if both are needed.

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| The square as a duelling ground (rope or chalk, marks, benches, bunting) | P1-P5 | a tournament |
| Dad with Tilly on his shoulders | P1-P4 | the image from the plan |
| Watched duels (NPC v NPC, no battle screen) | P2, P5b | the other quarter-finals |
| Crowd stepping aside | P4 | the town letting Jessa through |
| Kneel with repeated pick-ups; cards as props on the ground and on a table | P3-P5a | Hob's cards |
| Coat on a peg | P5a | Hob's coat, never moved |

## As built (Game Dev, #195, v0.164)

Story accepts these. The words are on Game Dev's keys in `story/data/book1.js`, with his steps byte-identical and in his order.

- **Keys:** `b1_ch7_overheard` (P1b, first time down the west lane into the square; the pair at the back of the west crowd), `b1_ch7_qf2` (P2, Hattie's "Barrow. Pruett." inline) chains into `b1_ch7_duel` (P3), `b1_ch7_out` (P4, Jessa's win), `b1_ch7_tanner` (P5a), `b1_ch7_letbe` (P5b, Hattie calls both quarter-finals inline), `b1_ch7_home` (P6). Retired from story data: `b1_jessa3_win`, `b1_jessa_letbe`, `b1_jessa_home`, `b1_home7`, `b1_hattie_ch7` (Hattie says `b1_hattie_sq` all chapter).
- **Cut or changed:** Hattie stands one step east of her mark so the hall door stays usable; no cards-into-hand close-up (the nine close-up instead); Tilly stops waving by pose, no flag prop; the coat is never named.
- **Watched duels:** Coll wind (his `wind_flock`) v Sim earth; Pell fire v Nell water; Ada lightning v Robin earth. Fine.
- **Words brought to the prose draft:** "Jessa is out." (the editors cut "No licence this year"); the square goes quiet, then very loud, after the win; the square shouting far off through the Tanners' shutters; Dad's sugar in the tea; `b1_qf_results` is Teo going along the doors ("Varrane through! Quill through! And Barrow, if you missed it!").
- **New Story lines** for his drafts: `b1_bench_ch7`, `b1_coll_qf` (two lines), `b1_ch7_cards`, `b1_ch7_coat`, `b1_ch7_home_look`.
