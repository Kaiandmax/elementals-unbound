# Book 1, Chapter 9: Four Tins (scene sheet)

*Story, 2026-12-22. For Game Dev. Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`.*

Dusk on day three. Hattie pins tin badges on the four semi-finalists: Wren, Pell, Coll and Ada. Jessa isn't in the crowd; then Wren sees her at the back. That night Mads finally comes to the mill. He and Dad drink cider and talk about flour prices and the roads. They don't talk about the fire. Wren listens from the stairs. At the door, Mads says he'll stay the season. Book 2 starts from there.

**Today in the demo:** the badge ceremony is narration with Hattie's lines; Jessa is a talkable NPC at the back; the mill scene plays as narration and ends the book with the end card. **What's missing:** the badge isn't pinned on screen; the four don't stand in a line; Jessa's appearance at the back isn't a moment (she's just standing there); and the mill scene, the most important quiet scene in the book, is told ("He and Dad sit at the kitchen table...") with Wren never on the stairs. The designer's note applies here above all: *show, don't tell; Mads's leg locks and he swears at it; nobody describes it.*

**Order (Story's call, see `08-the-final.md` P6):** P1 the badges at dusk; P2 Pell at the counter that night (moved from Chapter 8); P3 the mill. If Game Dev keeps the counter in Chapter 8, skip P2 here.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Hattie | the hall steps | a small tin box of badges |
| Wren, Pell, Coll, Ada | a line below the steps | Pell's jacket with the torn threads; Ada's ankle |
| Mads | the hall porch, then gone before the end (`b1_crowd_badge3`: "Where's Mads got to?") | |
| Dad, Tilly, Bea | the crowd's front | *Bea comes for this one*, the only time in the book she leaves the mill for the trials |
| Jessa | the very back of the crowd | |
| Teo | beside Hattie, with the ledger | writes each name as she pins |
| The crowd | the whole square | lanterns lit along the bunting, the fair's lanterns again, the first time since the fire they've been lit at night |


## Marks on the big Ford (#169)

These replace every older tile number in this sheet. Names: `ford-map.md`. The rope and benches from the duels are gone; the whole square is the crowd's.

| Who or what | Mark |
|---|---|
| Hattie on the hall steps with the tin box; Teo beside her | 71,59; 72,59 |
| Mads on the porch (gone before the end) | 68,59 |
| The four in a line below the steps, facing up | 72,61 Pell, 73,61 Ada, 74,61 Coll, 75,61 Wren (east of the well, 70,61). For each name, that one walks up to 71,60, in front of Hattie, is pinned, and walks back. |
| Dad, Tilly and Bea at the front of the crowd | 71,63, 72,63, 73,63 |
| The crowd | the square, rows 62-69, x 64-86; the inn step and the landing too |
| Lanterns (the fair's strings, lit) | as in the Prologue: hall door to inn door, inn door to the well, 65,59 to the hall door |
| Jessa at the very back, beat 10 | the mouth of the west lane (62,67), arms folded; the camera's pan crosses the whole square to find her |
| P1b Hesk at his tally post, lantern on a hook | 66,61 (the post 67,61) |
| P1b the carter and the washer beside him | 65,61 and 66,62 |

---

### P1. The badges (cutscene, then control)

**Where:** the square at dusk (`tod: dusk`). The lanterns strung from the hall to the inn to the well are lit. *Ask:* the lanterns lit should look like the Prologue's fair, deliberately.
**Sound:** the crowd hushed; the Brindle Ford theme in its fullest arrangement for the pinning.
**Beats** (`b1_badges`, staged):
1. SEE: the four stand in a line below the steps, facing up (scripted moves to marks). Hattie on the steps with a small tin box.
2. Hattie: "Four new Tins for the Brindle Ford hall. Step up when I call your name, and not before."
3. SEE: for each name, the person steps up one tile; Hattie pins a badge on them (a pin motion: she leans in); Teo writes in the ledger; the crowd cheers that person's people (Coll's father's roar; Ada's nobody, so Coll cheers for her; Pell's nobody, so a polite clap).
   - "Hattie: Ada Quill." / "Coll Barrow." / "Pell Varrane."
4. Hattie: "Wren Calder."
5. SEE: Wren steps up. Hattie pins the badge. Close-up of the tin badge on Wren's coat.
6. Narration: "She pins the tin badge on you. It's lighter than you thought it would be."
7. SEE: Hattie, quietly, so only Wren hears (no crowd sound under it): new key `b1_hattie_pin`: "Hattie: Your mother would have had something to say about this. She'd have said it loud." (Hattie knew Bryn; the only time anyone mentions her in the book.)
8. SEE: Wren turns to the crowd. Dad, at the front: he doesn't cheer. He nods, once (the same nod Mads gave at the landing). Tilly on his shoulders is screaming. Bea, beside him, is clapping with her hands over her head.
9. Narration: "You look for Jessa in the crowd. She isn't there."
10. SEE: camera searches the crowd (a slow pan across it), finds nothing, and comes back. Then it finds her: at the very back, in the mouth of the west lane, arms folded. She's looking at Wren.
11. Narration: "Then you see her, right at the back."
12. SEE: she doesn't wave. She doesn't leave either. Control returns.
**Player:** the four's lines (exist: `b1_hattie_badge`, `b1_pell_badge`, `b1_coll_badge`, `b1_ada_badge` / `b1_ada_badge_helped`). Jessa at the back (`b1_jessa_back` / `b1_jessa_back_warm`): if Wren walks over, she says her line and leaves (cold) or stays a moment (warm). The crowd (`b1_crowd_badge1`-`4`); `b1_crowd_badge4` (the woman who saw Wren stand in front of Bea) should be placed near Seraphine's spot from the Prologue's lane, if any of the crowd can be.
**Must have:** the line of four; the pin and the badge close-up; Dad's nod; the pan that finds Jessa.
**Needs:** a pin motion; a badge close-up; a camera pan across the crowd; lanterns lit at night.
**Point:** the licence as a big moment, in the same square, under the same lanterns, as the worst night of Wren's life.

### P1b. A different count (cutscene, the first time Wren goes near the tally after P1)

*Added 2026-12-23 (designer's v0.90 playtest: more Prologue-style staged scenes). Overheard; nobody turns to Wren to explain anything.* It pays off Chapter 2's `b1_ch2_overheard` ("Four children with a card each.").

**Where:** the square after the badges, dusk going to dark, the lanterns lit. The crowd thinning.
**Marks:** to come with the big Ford (Game Dev's four-quarter town). Positions below are described, not in tiles.
**Sound:** the crowd's noise breaking up; someone laughing on the hall steps; the Brindle Ford theme, quieter.
**On stage:** Hesk at his tally with a lantern on a hook beside it. The carter beside him without his cart, hat in his hand. The washer with no basket for once. Across the square, the other three Tins (on their P1 marks or wherever P1 leaves them).
**Beats** (new key `b1_ch9_tally`):
1. SEE: Wren comes near the tally; control is taken. The three are looking across the square at the hall steps.
2. Carter: "Well. Four."
3. Washer: "Four children with a card each, you said."
4. Carter: "I did say that."
5. Washer: "Say it now, then."
6. SEE: a pause with no text box. The carter looks over at the hall steps for a long moment.
7. Carter: "Four hunters." SEE: he puts his hat back on.
8. Carter: "Hollin's Cross can keep its hunter."
9. SEE: Hesk takes the chalk. Below the long count of strokes, apart from it, he draws four small marks in a row. Close-up of the tally: the strokes, and the four marks under them.
10. Hesk: "Different count."
11. SEE: the washer sees Wren and smiles.
12. Washer: "We meant it, love." Control returns.
**Player (after):** talk lines, new keys: `b1_hesk_ch9` "Hesk: I'll not rub those four out. Tell the others." / `b1_carter_ch9` "Carter: I'll still not stop the wagon for you. Hunter or not." / `b1_washer_ch9` "Washer: Go and find your father. He'll not say it, so I will. Well done, love."
**Must have:** "Four hunters."; the four marks chalked apart from the count; the washer's "We meant it, love."
**Needs:** the tally close-up (Chapter 2's `show:'tally'`), with four extra marks.
**Point:** the town said it hoped, back in Chapter 2. Now it has something to hope with.

### P2. The counter (moved from Chapter 8, P6)

At night, in the hall: Pell sells the academy deck to Sowerby. Staged as in `08-the-final.md` P6, with one change: SEE the new Tin badge on Pell's jacket, pinned just below the torn threads where the academy badges were. The scene ends with no chapter card (we're already in Chapter 9); narration: "Up at the mill, there's a lamp still lit too." Then Wren is free to walk home.

### P3. The mill (cutscene, on entering the mill)

**Where:** Calder Mill, night, lamplit; the kitchen table; the stairs (Chapter 6).
**Sound:** the wheel; no music until the last beat.
**On stage:** Dad and Mads at the kitchen table (4,3 and 5,3) with a jug of cider and two cups. Mads's stick leans against the table. Bea's door shut upstairs.
**Beats** (`b1_home9` and `b1_mads_home`, staged; *mostly without narration*):
1. SEE: Wren comes in. Dad looks up and tips his head at the stairs: *go on up.* (A head motion, no line.)
2. SEE: Wren walks to the stairs and sits on the third step, in the shadow, where they sat in Chapter 6. Control is gone; from here it's watched.
3. The two men talk. Lines only, no narration, all ordinary. New wording, into `b1_home9` (Story will finalise it in the data file):
   - "Mads: Barley's dear in Saltmere. Dearer than here."
   - "Dad: It'll come down. It always comes down after the thaw."
   - "Mads: Road from Hollin's Cross is worse than I remember."
   - "Dad: It's always worse than you remember."
   - SEE: Dad refills both cups.
   - "Mads: Hattie's put a new roof on the barn."
   - "Dad: Last autumn. Took her a month. She did most of it herself."
4. SEE: a long pause. Neither man says anything. The wheel. Mads turns his cup round on the table. Dad looks at Mads's leg, under the table, for a second, then away. Hold three seconds.
5. Narration, the only narration in the scene: "They don't talk about the fire."
6. SEE: Mads gets up to go. On the second step toward the door, his leg locks; he stops dead, a hand on the table.
7. Mads: "Oh, for the love of — come on, you useless bloody thing." (He's talking to the leg.)
8. SEE: Dad, without a word, gets up, picks up Mads's stick from where it leans, and holds it out. Mads takes it. Neither of them looks at the other.
9. SEE: at the door, Mads stops and looks back at the kitchen (the table, the two cups, the shelf with the tin on it; a camera hold on the room from the door).
10. Mads: "I might stay the season. If the hall will have me."
11. Dad: "The hall will have you."
12. SEE: Mads looks up, past Dad, at the stairs, where Wren is sitting in the shadow. He doesn't say anything. One corner of his mouth goes up. He goes out.
13. SEE: Dad stands at the open door a moment, then shuts it. He doesn't look at the stairs. Dad: "Bed." (The same word as Chapter 6.)
14. Music: the Brindle Ford theme, the main melody, alone, for the first time since the Prologue's fair. Fade. End card (`b1_end_card`).
**Must have:** Wren on the stairs, watching; the talk that is only flour and roads; the silence; the leg locking and the swearing; Dad handing him the stick without a word; Mads seeing Wren on the stairs; "Bed."
**Needs:** stairs (Chapter 6); a head-tip gesture; a "freeze in place" for the leg locking (Mads stops mid-walk with a hand on the table); a camera hold from the door; cups and a jug as props.
**Cut from the game:** the narration lines that describe the scene ("He and Dad sit at the kitchen table with a jug of cider and talk about flour prices, and the state of the roads", "You listen from the stairs"). The player sees it.
**Point:** what the two men are to each other is in what they don't say, and in the stick handed across without a look. That's the end of Book 1.

---

## Lines to add or change in `story/data/book1.js`

- New: `b1_hattie_pin`.
- Change: `b1_home9` to the dialogue above (flour, roads, the barn roof, the leg, the door), with only the one narration line; `b1_mads_home` stays for talking to Mads if the scene allows control.
- If the counter scene moves here: its closing lines change (no chapter card; "Up at the mill, there's a lamp still lit too.").

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| A line of four on marks, a pin motion, a badge close-up | P1 | being licensed |
| Camera pan across a crowd that finds one person | P1 | Jessa at the back |
| The fair's lanterns lit at night | P1 | the same square as the Prologue |
| A head-tip gesture | P3 | Dad sending Wren upstairs without a word |
| An NPC freezing mid-walk | P3 | Mads's leg locking |
| Props: jug, cups, stick leaning on the table | P3 | the kitchen table, and the stick handed across |

## As built (Game Dev #212, v0.180; words into story data in the Ch 9 restage loop)

Accepted as built. Keys: P1 `b1_ch9_pin` (scene id `b1_badges`), P1b `b1_ch9_tally` and the tally sign `b1_ch9_tally_look`, P2 `b1_ch9_hall`, P3 `b1_ch9_mill` (scene id `b1_home9`); talk lines `b1_teo_ch9`, `b1_dad_ch9`, `b1_tilly_ch9`, `b1_bea_ch9`. Retired from story data: `b1_ch9_badges`, `b1_ch9_counter`, `b1_badges`, `b1_home9`.

What changed to fit the art (no faked poses): Hattie's pin is her hand pose and a clink, Teo writes after each; Tilly stands beside Dad, not on his shoulders; Dad's nod is told in narration (no frames); Pell's clap is narration and Ada limps up; the search for Jessa is three pans, and she stays talkable at the west lane mouth. P1b: the carter's hat is cut; it plays the first time Wren goes near the tally before the hall, and is skipped if Wren goes straight in (optional, as the sheet says). P3: Dad's head-tip is three looks (Wren, the stairs, Wren); Mads's leg locks facing the table; Dad brings the stick from his corner; Mads's hold on the room is from row 6; Mads's look at the stairs is a held look (no smile frames); the dash in Mads's swearing is "...".
