# Book 1, Chapter 6: The Draw (scene sheet)

*Story, 2026-12-22. For Game Dev. Drafted from the chapter plan and the demo (v0.90), ahead of the prose. Format: `README.md`. Shared needs: `00-prologue.md`.*

The evening of day one. In the hall, the eight names go into a hat for the bracket. Wren draws Jessa. Jessa: "Don't go easy." Wren can't sleep; the town at night, where anyone Wren talks to says something about tomorrow. Long after midnight Dad finds Wren on the stairs and talks about the wheel, which is how he talks about everything.

**Today in the demo:** the draw plays as narration in the hall (Hattie's hat, "You draw Jessa", Jessa's line); the eight stand around with a line each; at home, Dad's stairs scene plays on entering. **What's missing:** the bracket is never seen, so the player doesn't know who plays whom; the eight are only five named people and two strangers; the draw has no tension (the hat goes round and Wren's turn comes); Mads isn't there; there are no stairs in the mill; and Coll's draw line ("I've got Ada") contradicts the plan, where Coll and Ada both win their quarter-finals.

## The bracket (fixes the demo)

Eight who came back with essence. Three are new names (Story's; Game Dev can use them as NPC ids):

| Quarter-final | | Winner (plan) |
|---|---|---|
| QF1 | **Wren** v **Jessa Tanner** | Wren (Chapter 7) |
| QF2 | **Coll Barrow** v **Sim Pruett** (Pruett's Farm; big, slow, kind) | Coll |
| QF3 | **Pell Varrane** v **Nell Ashby** (a carter's daughter from the Toll Road; `hope_draw2`, "I drew the academy boy") | Pell |
| QF4 | **Ada Quill** v **Robin Carse** (a farm boy who can't believe he got through; `hope_draw1`) | Ada |
| Semi 1 | Wren v Coll | Wren (Chapter 8) |
| Semi 2 | Pell v Ada | Pell |
| Final | Wren v Pell | either (Chapter 8) |

`b1_coll_draw` changes from "I've got Ada. She's nice. That's worse, somehow." to (new wording) "Coll: I've got Sim Pruett. He's bigger than me. Nobody's bigger than me." Story will make the change in `story/data/book1.js`.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Hattie | the hall, centre (7,4) | her own hat, off her head |
| Teo | at a chalkboard on the hall wall (about 4,1) | writes the bracket as the names come out |
| Mads | the corner by the far shelf (12,6), writing in the ledger | doesn't look up; stops writing once |
| The eight | in a half circle round Hattie | marks as now, plus Sim Pruett (8,6) |
| Dad | the mill stairs, after midnight | |
| Townsfolk at night | the square, the inn, the landing | a few people still up |

## The places

- **The branch hall** at night, lamplit (`lamplit`). *Ask:* a chalkboard on the wall near Teo's desk for the bracket.
- **The town at night** (`tod: night`): lamps in a few windows, the inn bright, the square empty.
- **Calder Mill** at night. *Ask:* stairs. The mill needs a staircase up to the bedrooms (for this chapter and Chapter 9, where Wren listens from the stairs). The room is 12x9; a stair against the left wall (1-2, 2-6) going up out of the room would do, even if the upstairs isn't a map.


## Marks on the big Ford (#169)

Names and tiles: `ford-map.md`. The hall, the inn and the mill are inside maps and keep their marks.

- **P3** the walk home at night: out of the hall door (71,58), across the square, up the lane from its north-west corner (63,59) to the north gate (62,48), and east along the strip to the mill yard (78,45). The inn (87,59) is lit and loud at the square's east end; Pell's silhouette in the inn window just west of the door (85,58). The fisher at the landing (89,62) with `b1_night_fisher`. The night watch at the east gate (124,49) with `b1_night_watch`, for a player who wanders over the ford and the canal bridge: a long way for one line, so add a second watchman on the north gate (62,49) with the same line if the east gate's too far off the way home. A few lit windows: the smithy (79,60), the singer's over the river (108,54).
- **P3b** starts the first time Wren comes within a few tiles of the inn door (87,59) in P3: the inn is at the far end of the square from the way home, so the player has to choose to walk over. If that's too easy to miss, the fisher's line at the landing (next door) points at the inn: Story can add "Your lot's still up in there. You can hear the big one from here."

---

### P0. The first binding (cutscene, on entering the hall after day one, before the draw)

*Added 2026-12-23 with the essence lore (`05-day-one.md`, "The lore").* No card comes straight from a wild: Sowerby, the Ford's card binder (#157), binds each of the eight's jars into a card, free, the hall's gift to the ones who came back.
**On stage:** Sowerby at his counter with a row of blank cards he's cut and lettered by hand. The eight queue at his counter, jars in hand. Mads in his corner.
**Beats** (new key `b1_first_bind`):
1. "Sowerby's cleared his counter. There's a row of blank cards on it, cut and lettered by hand. The eight queue for it, jars in hand."
2. SEE: Coll goes first; Sowerby uncorks his jar over a blank, and the yellow light runs into it (sfx: a low hum). Coll holds his card up.
3. SEE: Wren's turn. The jar's light runs into the blank. `{ give:<the card of the wild Wren drew off> }` (Game Dev: from day one's remembered wild; `water_deflect` for the reed sprite).
4. "Sowerby: First one's on the hall. After this, you pay like everybody else."
5. "The card's warm. It hums, very faintly, if you hold it to your ear."
**Must have:** the jar's light going into a hand-made card; the card in Wren's hand.
**Needs:** blank-card props on the counter and a hum; the jar's light flowing into a card (the Prologue spark reused).
**Point:** where cards come from: a wild's essence, bound by a binder's hands.

### P1. The draw (cutscene, on entering the hall after day one)

**Where:** the hall, evening, lamplit.
**Sound:** the branch-hall theme stops when Hattie holds up the hat; silence for the draw; it comes back after.
**On stage:** the eight in a half circle facing Hattie (marks as now). Teo at the chalkboard with chalk. Mads in the corner, writing.
**Beats** (`b1_draw`, staged):
1. SEE: Hattie takes her hat off her head, which nobody has seen her do before, and holds it up. Narration: "Eight names on scraps of paper. Hattie drops them into her own hat and gives it a shake."
2. Hattie: "First out of the hat plays the second. Calder, you're first. In you go."
3. SEE: Wren walks up and puts a hand in the hat. Hold (one second, no text, silence).
4. SEE: Wren takes out a scrap and unfolds it (close-up of the scrap: "J. Tanner" in Teo's neat hand).
5. Narration: "You draw Jessa."
6. SEE: in the corner, Mads's pen stops. He doesn't look up. After a beat, he goes on writing.
7. SEE: Teo writes "Calder v Tanner" on the chalkboard (chalk sound).
8. SEE: the half circle turns to look at Jessa. She's looking at the floor. She looks up at Wren.
9. Jessa: "Don't you dare go easy."
10. SEE: the rest of the draw happens quickly: Hattie holds out the hat to each in turn (three quick pairs of beats, a hand in, a scrap out), and Teo chalks each pair. Close-up of the finished bracket on the chalkboard (the table above).
11. Hattie: "Bracket starts at noon, in the square. Late, and you'll play me instead. You won't like it." (Folds in `b1_hattie_draw`.)
**Must have:** the silence and the scrap; Mads's pen stopping; the bracket shown as a chalkboard close-up the player can read.
**Needs:** a chalkboard prop and a bracket close-up; a scrap-of-paper close-up; music cut on a step.
**Point:** the worst draw Wren could have had, and everyone in the room knows why.

### P2. After the draw (player control, in the hall)

**On stage:** the eight drifting; Jessa by the door; Mads in the corner.
**Player:** the eight's lines (exist; Coll's changes; Sim Pruett new: `b1_sim_draw` "Sim: Barrow. The wagon lad. He's quick. I'm not. Never have been."). Mads (`b1_mads_hall`, exists): he looks up, sees it's Wren, looks back down. Jessa (`b1_jessa_draw`): "I mean it. Don't." SEE: she leaves as Wren reaches her.
**Point:** nobody can help Wren with this, and the one person who might won't.

### P3. The town at night (player control)

**Where:** the town, night.
**Sound:** night; the river; the inn's noise when near it. A quiet arrangement of the Brindle Ford theme.
**Player:** the walk home is free and slow; Wren can go anywhere in town. Everyone still up says something about tomorrow (exist: `b1_washer_ch6`, `b1_hattie_ch6`; add a few, new keys):
- `b1_night_watch` (the watch on the east gate): "Can't sleep? Nor can half the town. I've seen more candles tonight than at midwinter."
- `b1_night_fisher` (at the landing): "Jessa Tanner was down here an hour ago. Throwing stones at the river. I didn't ask."
- `b1_night_inn` (the drinker, at the inn): "Hob's girl and the miller's. In the first round. Somebody up there's got a nasty sense of humour."
- Pell, through the inn window (a silhouette, not talkable): SEE: still shuffling.
**Must have:** a few lines about tomorrow; Jessa seen or heard of but not met.
**Point:** the whole town is thinking about the same duel.

### P3b. The inn after the draw (cutscene, the first time Wren passes the inn door in P3; then back to the walk)

*Added 2026-12-23 (designer's v0.90 playtest: more Prologue-style staged scenes). Overheard; nobody turns to Wren to explain anything.*

**Where:** the inn (`inn_ford`), late, the fire low. Half the tables empty now.
**Marks:** to come with the big Ford (Game Dev's four-quarter town). Positions below are described, not in tiles. Same table as Chapter 4's `b1_ch4_inn`.
**Sound:** the hearth; a cup set down; the river outside when the door swings.
**On stage:** Coll, Ada and Pell at the table where Pell joined them in Chapter 4. Coll with a bowl. Ada with her little ledger. Pell with the academy deck face down on the table and his hand flat on it, not shuffling. The innkeeper wiping the bar.
**Beats** (new key `b1_ch6_inn`):
1. SEE: Wren comes to the inn door (or in, if the trigger is inside); control is taken. The three haven't seen Wren yet.
2. Coll: "Sim Pruett. I don't know anything about Sim Pruett."
3. Ada: "He counts his charge on his fingers under the table. He thinks nobody sees."
4. Coll: "How do you know that?"
5. Ada: "I watched him all afternoon. You were eating."
6. Coll: "Who's Robin Carse, then?"
7. Ada: "Robin Carse is my problem. Eat your stew."
8. SEE: Coll turns to Pell, spoon up.
9. Coll: "You've got Nell Ashby. She's nice. She lent me a pencil."
10. SEE: Pell doesn't answer. A pause with no text box. His thumb moves on the edge of the deck.
11. Ada: "He's been like that since the draw."
12. Pell: "I'm thinking."
13. Coll: "About Nell?"
14. Pell: "No."
15. SEE: Pell puts the deck back inside his jacket. He looks up and sees Wren at the door. For once he has nothing to say. He looks back at the table.
16. Coll (seeing Wren): "Jessa Tanner. That's rotten luck. Really rotten."
17. Ada: "Go to bed, Wren. We're all about to." Control returns.
**Player (after):** talk lines, new keys: `b1_coll_inn6` "Coll: Ada says I'll beat Sim if I don't rush. I always rush. That's my whole plan." / `b1_ada_inn6` "Ada: I'm not worried about Robin. I'm worried about my ankle, and I'm not talking about my ankle." / `b1_pell_inn6` "Pell: Not tonight, Calder."
**Must have:** Pell's hand on the deck and his silence (he's already weighing it: the plant pays off when he sells it in Chapter 9); the three still at one table.
**Needs:** nothing new: Chapter 4's inn staging and the deck prop. Pell's silhouette shuffling at the inn window (P3) shows only after this scene has played, so it doesn't contradict it.
**Point:** the three have become a sort of group without deciding to, and Pell is quiet for the first time.

### P4. The stairs (cutscene, on entering the mill)

**Where:** Calder Mill, after midnight. One candle.
**Sound:** the wheel, slow (the sluice is down for the night); no music.
**On stage:** the room dark; Bea's door shut (offscreen, upstairs). Wren on the stairs.
**Beats** (`b1_home6`, staged and changed):
1. SEE: on entering, Wren walks to the stairs and sits on the third step (scripted move, sit). Narration: "You can't sleep."
2. SEE: fade the candle down; hold; a creak. Dad comes down the stairs from above in his nightshirt with a candle, sees Wren, and sits two steps below.
3. Dad talks about the wheel, the way he talks about everything. *Change from the demo:* the plan says the wheel; the demo has Dad on Hob. Keep Hob, and come to him by way of the wheel. New wording, for `b1_home6` (Story will finalise in the data file):
   - "Dad: Wheel's slow tonight. Hear it? I had the sluice down at ten."
   - "Dad: Your gran used to say you can tell what kind of day it'll be from the wheel at night. I've never once been able to."
   - "Dad: Hob Tanner taught me to play, you know. Before you were born. Sat right there. He was terrible at it."
   - "Dad: Lost every game, and laughed every time."
   - "Dad: Jessa plays like him. Don't let that fool you. She doesn't laugh when she loses."
4. SEE: Dad gets up, slowly (his hands on his knees; the scarred hands seen close in the candlelight), and puts a hand on Wren's head on the way past.
5. Dad: "Bed."
6. SEE: Dad goes back up. Wren sits a moment longer, then follows.
7. Fade. Chapter card "Chapter 7 / Jessa". Fade in on the square at noon.
**Must have:** the stairs; Dad two steps below; his hand on Wren's head.
**Needs:** stairs in the mill; candlelight (a small light source on a character, or a darker `lamplit`).
**Point:** Dad can't say he's frightened for Wren, so he says something about the wheel and about Hob, and it's enough.

---

## Lines to add or change in `story/data/book1.js`

- Change: `b1_coll_draw` (the bracket fix), `b1_home6` (the wheel, then Hob).
- New: `b1_sim_draw`, `b1_night_watch`, `b1_night_fisher`, `b1_night_inn`.

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| Chalkboard prop and a bracket close-up | P1 | who plays whom, readable |
| Scrap-of-paper close-up | P1 | Jessa's name |
| Stairs in the mill | P4 (and Chapter 9) | Wren on the stairs, Dad coming down |
| Candlelight | P4 | the middle of the night |
| Silhouette in a window | P3 | Pell still up |

## As built (Game Dev, #187, v0.155)

Story accepts these. The words are on Game Dev's keys in `story/data/book1.js`, with his steps byte-identical and in his order.

- **Keys:** `b1_ch6_bind` (P0, from Chapter 5's data) chains into `b1_ch6_draw` (P1), then `b1_ch6_jessa` (P2), `b1_ch6_inn` (P3b, on first entering the inn that night), `b1_ch6_stairs` (P4). Retired from story data: `b1_draw`, `b1_home6`. `b1_coll_draw` now says Sim Pruett (the bracket fix).
- **Cut:** no Pell in the inn window; the candle fade is a darkening tint and Dad brings his own candle; no close-up of Dad's hands; the rest of the draw is three walk-ups to the hat, each chalked, then the bracket close-up.
- **New Story lines** for his drafts: Coll's turn at Sowerby's counter, `b1_board`, `b1_stairs`, `b1_ch6_stairs_look`; the fisher's second line points at the inn, so P3b is harder to miss.
