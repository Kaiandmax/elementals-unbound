# Book 1, Chapter 8: The Final (scene sheet)

*Story, 2026-12-22. For Game Dev (and Music for the final). Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`. Bracket: `06-the-draw.md`; the duelling ground: `07-jessa.md`.*

Day three. Semi-finals: Wren beats Coll; Pell beats Ada. The final against Pell is the hardest fight of the book: Pell plays a top-tier Fire deck, every card with the Cindergate academy's crest on the back, at the highest AI level. He should win most of the time, but a player who plays well can beat him. If Pell wins, he takes the cheers, then replays the last turns in his head: Wren had him beaten twice, and his cards bailed him out both times. If Wren wins, Pell has lost with the best deck in the Hearthvale and knows exactly what that means. Either way the same scene follows: that night Wren finds Pell at the hall counter selling his whole deck to Old Sowerby. From now on he plays only cards bound from essence he drew off himself. Before he goes: "Your Reactions are sloppy. You held Energy back and never used it. Just saying."

**Today in the demo:** Coll is on the duelling ground; after the semi, narration says Pell beat Ada; the final starts on talking to Pell; both outcomes have their lines; the counter scene plays in the hall that night. **What's missing:** Pell beating Ada happens offscreen in one line (the player should see the academy deck do it); the final has no build (it's the biggest duel of the book and starts like any other); the two outcomes are told in narration (Pell "counting something") when they should be played on his face and hands; and at the counter, the deck changing hands is a line, not an image.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Coll | Wren's semi-final opponent | a proper go; good loser |
| Pell | the duelling ground | academy deck, every card new, the crest on every back |
| Ada | Pell's semi-final opponent | ankle strapped (more so if Wren didn't help her) |
| Hattie, Teo, Mads, Dad and Tilly, the crowd | as in Chapter 7 | the crowd bigger: half the Toll Road has come in (`b1_carter_ch8`) |
| Jessa | not in the square. *Optional:* glimpsed once, at the very back, during the final (a figure who isn't there afterwards) | |
| Sowerby | his counter in the hall, at night | the locked glass case from Chapter 2 |
| Bea | the mill, morning (`b1_bea_ch8`) | has done the sums on Pell |


## Marks on the big Ford (#169)

The duelling ground, the judge, Teo's table, Mads on the porch, the benches and the crowd are as in Chapter 7 (`07-jessa.md`, marks table). Names: `ford-map.md`.

- **P1** the semi-final: Wren on the west mark (69,64), Coll on the east (79,64).
- **P2** Pell (west mark) and Ada (east mark); Wren watches from the benches (72,67).
- **P3** before the final: free on the square. Coll on the benches (71,67); Ada (as built, 74,61); Pell alone at the east end by the landing (88,62), looking at the river.
- **P4** the final: Wren on the west mark, Pell on the east. The crowd at its biggest: fill the landing end too (x 84-90).
- **Jessa's glimpse** in P4: at the very back, in the mouth of the west lane (62,66), there for one camera pass and gone after.

---

### P1. The semi-final (cutscene into battle)

**Where:** the duelling ground, morning.
**Beats** (`b1_coll_semi`, staged):
1. Hattie: "Calder. Barrow. Squared up." (new key `b1_semi1_call`).
2. SEE: Coll on his mark, rolling his shoulders like a wagon driver before a long haul. Coll's line as now.
3. Battle `b1_coll`.
4. After (`b1_coll_win`): SEE: Coll walks over and shakes Wren's hand, hard. Coll's lines; Hattie: "You are, Barrow. Go and tell your father." SEE: in the crowd, a big man in a carter's coat (Coll's father) lifts Coll off the ground in a hug.
**Must have:** Coll's handshake; his father.

### P2. Pell and Ada, watched (cutscene)

**Where:** the duelling ground. Wren at the side, by the benches.
**Beats** (replaces "Across the square, Pell finishes Ada in four turns."):
1. Hattie: "Varrane. Quill. Squared up."
2. SEE: Pell walks to his mark without hurrying. He doesn't take the duellist stance; he stands with his weight on one leg. Ada squares up properly.
3. SEE: a watched duel (Chapter 7's staging), four exchanges, counted. Each of Pell's is a bright fire flash, bigger than anything the player has seen in a duel so far; each of Ada's is smaller. On the fourth, Ada's creature goes down.
4. SEE: Pell gathers his cards and puts them away before Ada has lowered hers.
5. Hattie: "The final! Calder and Varrane!"
6. Ada, at the side (`b1_ada_sq`): "Four turns. He beat me in four turns and looked bored for every one of them."
**Must have:** four exchanges, visibly bigger on Pell's side.
**Point:** the player sees what they're about to face.

### P3. Before the final (player control, short)

**Where:** the square.
**Player:** a minute to talk before the final (Hattie's call waits until Wren steps onto the mark). Dad (`b1_dad_ch8` moved here, or a new line); Tilly; Coll and Ada on the bench; Mads on the porch (new key `b1_mads_porch_final`): "Mads looks at you for a second longer than he has all week. Then back at the ground." *Ask:* Bea's sums (`b1_bea_ch8`) can be remembered here as a narration line if the player talked to her that morning.
**Point:** a breath before the hardest fight.

### P4. The final (cutscene into battle)

**Where:** the duelling ground, noon, the crowd at its biggest.
**Sound:** the crowd dies away to nothing as they walk out; **Pell's rival theme** (Music) starts on beat 5.
**Beats** (`b1_pell_final`, staged):
1. SEE: Wren walks to the mark. The crowd noise drops away entirely.
2. SEE: Pell walks to his. This time he squares up properly, feet apart, the first time he's taken anyone seriously.
3. SEE: Pell shuffles. Card-back close-up: the academy crest on every card, every card new (the same close-up as Chapter 4, now as a fan of cards).
4. Narration (keep): "Every card has Cindergate's academy crest on the back, and they're all new."
5. Pell: "Let's not drag this out."
6. Battle `b1_pell` (level 5, `fire_academy`; Balance has it at about 29% player wins).
**Must have:** Pell squaring up properly; the crest fan.
**Needs:** the rival theme on a step.

### P5a. If Wren wins (`b1_pell_beaten`)

**Beats** (`b1_pell_win`, staged):
1. SEE: Pell's last creature goes down. For a breath, nobody in the square makes a sound (hold the silence two seconds; crowd frozen).
2. SEE: Pell looks down at the cards in his hand: a close-up of his hand of academy cards, the best the academy had, unplayed.
3. Hattie: "Calder takes the final!"
4. SEE: the square erupts (crowd jump animations; Tilly's flag going round and round).
5. SEE: Pell straightens, and bows to Wren, very correctly, from the waist (war-house manners: his polite-when-hurt tell). Then he walks off through the crowd before the cheering stops.
6. Fade, fade in at night: "That night, there's still a lamp burning in the hall."

### P5b. If Pell wins (`b1_pell_won`)

**Beats** (`b1_pell_lose`, staged):
1. SEE: Wren's last creature goes down. The crowd cheers for Pell; it's a big cheer, and a fair one.
2. SEE: Pell bows to the crowd, smiling.
3. SEE: then, as the crowd turns away, a close-up of Pell's face: not smiling. He's looking at his own cards. *Show the replay:* two quick flashbacks of the last turns (screen tint, two frames: the moment Wren had him, and the card that saved him; then the second time). If the battle screen can record the last turns, use those; if not, two narration lines over a tint.
4. Narration (keep, after the flashback): "You had him twice. Twice his cards got him out of it, and you both know it."
5. Fade, fade in at night: "That night, there's still a lamp burning in the hall."
*Note:* losing the final doesn't stop the book: Wren is a semi-finalist and licensed either way (the plan).

### P6. The counter (cutscene, at night in the hall)

**Where:** the hall, night, one lamp on Sowerby's counter.
**On stage:** Pell at the counter (9,4) with his back to the door. Sowerby behind it, counting. The academy deck laid out on the wood in rows. The glass case behind Sowerby (Chapter 2) open.
**Beats** (`b1_pell_counter`, staged):
1. SEE: Wren comes in. Pell doesn't turn round.
2. Pell: "Good evening. If you've come to gloat, you'll have to wait. Mr Sowerby is very slow."
3. SEE: Sowerby counts coins onto the counter in small stacks (coin props; a counting loop). "Sowerby: Forty-eight. Fifty. That's the lot."
4. SEE: Pell slides the cards across to Sowerby with one hand, all at once, the way you push away a plate.
5. Pell's two lines about the academy and drawing essence off himself, as now.
6. SEE: Sowerby puts the deck in the glass case and locks it. He takes the price strings off the three cards already in there and props a card against the glass instead. The case now holds the academy deck and stays that way for the rest of the game. **It is scenery, never a shop:** Academy Issue holds four Manifests, and Manifests are never sold (`design/progression.md`, 2026-12-19; TCG, `m-1798002691700-tcg`). From here the case poke is `b1_sowerby_case_after`: "The glass case. Pell's deck is in it now, every card face up. The price strings are gone. A card propped against the glass says NOT FOR SALE." Talking to Sowerby about it (optional line in `b1_sowerby_after` territory): "Sowerby: Not for sale. Not to you. Not to anybody. Don't ask me again."
7. Pell: "Your Reactions are sloppy, by the way. You held Energy back and never used it. Just saying."
8. SEE: Pell picks up the coins, nods to Wren at the door, and goes out. His jacket, as he passes: the torn threads where the badges were (close on Pell as he passes).
9. Narration (keep): "That was advice. It's the nearest Pell gets to thank you."
10. Fade. Chapter card "Chapter 9 / Four Tins". "Dusk. The whole town is in the square for the badges." *Note on order:* the plan lists this scene in Chapter 8 as "that night", but puts the badges at dusk the same day in Chapter 9, so as written the counter comes after the badges. The demo plays the counter first. Story suggests following the clock: **badges at dusk (Chapter 9, P1), then the counter at night, then the mill.** Pell then sells the deck with the Tin badge already on his jacket, under the torn threads, which says it all. If Game Dev agrees, this scene moves into Chapter 9 between the badges and Mads at the mill (see `09-four-tins.md`).
**Must have:** the deck pushed across; the case locked on it, with no price on it; the advice.
**Needs:** coin props and a counting loop; the glass case's contents changing on a flag.
**Point:** Pell gives up the best deck in the Hearthvale because it isn't his.

---

## Lines to add or change in `story/data/book1.js`

- New: `b1_semi1_call`, `b1_mads_porch_final`, and Hattie's call for Pell v Ada (into `b1_coll_win` in place of "Across the square, Pell finishes Ada in four turns.").
- If the order changes (P6 note): the counter scene's last lines lose the Chapter 9 card, and `b1_badges` ends with "That night, there's still a lamp burning in the hall."

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| Watched duel with bigger flashes on one side | P2 | the academy deck's power |
| Crowd freeze, then crowd celebration | P5a | the silence, then the noise |
| A flashback (tint plus two frames, or the battle's last turns replayed) | P5b | why Pell knows |
| Coin props, a counting loop | P6 | the deck sold |
| The glass case changing contents | P6 | Pell's deck behind glass, for good, marked NOT FOR SALE (no shop, no price) |

## As built (#210, v0.178; words moved in the restage loop)

Accepted as Game Dev built it:
- The counter scene is now **Chapter 9 P2**, that night in the hall after the badges (`b1_ch9_counter`); `b1_ch9_badges` wraps `b1_badges`, then "That night, there's still a lamp burning in the hall."
- No faked poses: Coll's shoulder-roll is a step back, a look round and a step in; his father's lift is a line; Pell's bow is narration; the crowd cheer is a sound plus people surging to the ropes.
- P5b's replay is the fallback: two narration lines over a blue tint with flashes (the battle screen doesn't record turns). The lines are element-neutral, because Wren's element is the player's pick.
- The final's build: music and crowd cut as Wren steps onto the west mark; one camera pass finds Jessa; Pell walks the length of the square, squares up, the crest fans out; the rival theme comes in on "Let's not drag this out."
- No coin props yet: Sowerby counts with card sounds. The badge-thread close-up and coins come with the Chapter 9 pass.

Keys in story data: `b1_ch8_semi`, `b1_ch8_semi_win`, `b1_ch8_final`, `b1_ch8_won`, `b1_ch8_lost`, `b1_ch9_badges`, `b1_ch9_counter`, `b1_mads_porch_final`, `b1_coll_bench8`, `b1_coll_dad`, `b1_pell_wait`, `b1_sowerby_case_after`; `b1_coll_semi`, `b1_ada_sq`, `b1_badges` reused as inserts. `b1_pell_final` stays as a one-line talk. Retired: `b1_coll_win`, `b1_pell_win`, `b1_pell_lose`, `b1_pell_counter`.
