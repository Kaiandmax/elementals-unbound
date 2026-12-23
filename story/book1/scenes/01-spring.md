# Book 1, Chapter 1: Spring (scene sheet)

*Story, 2026-12-22. For Game Dev. No prose yet: this sheet is drafted from the chapter plan and the demo (v0.90), so Game Dev can rebuild now; the prose will follow it. Format: `README.md`. Shared needs (poses, prop changes, sound steps) are listed once in `00-prologue.md`.*

Ten years after the fire. Wren is 17, Bea is 14. A spring morning at Calder Mill. Wren and Dad work the mill without talking much; they don't need to. Bea does the accounts and corrects Dad's sums. On the shelf is the tin of nine cards Mads has sent, one each year. Tilly, eight, runs in with the news that the trials notice is up. Dad keeps working, then says "Eat first." Wren carries the morning's flour to the baker.

**Today in the demo:** Wren starts indoors; talking to Dad plays the whole morning as two narration lines, Tilly runs in, and the chapter's job is done. The mill yard, the wheel and the work are never seen. **What this sheet adds:** the player does the morning's work with Dad (so their silence is something the player shares, not something they're told), the yard is explorable, and the flour is carried in the player's hands.

## Cast in this chapter

| Who | Where | Notes |
|---|---|---|
| Wren, 17 | the mill | first time the player sees grown Wren; the chapter card plays over the waking |
| Dad | the mill floor, then the yard | sleeves rolled up for work (down only for fairs and funerals, as in the Prologue). Moves carefully; his hands are scarred from the beam, and nobody mentions it |
| Bea, 14 | kitchen table (6,4) | ink to the elbow; ledger open |
| Tilly, 8 | runs in from the yard | a village kid who wants to be Wren the way Wren wanted to be Seraphine (Bible) |
| The baker | the bakery over the ford (door 108,65) | waiting on the flour |

## The places

- **Calder Mill, inside** (`house`, 12x9): the hearth (2,1), the shelf with the tin (5,1-6,1), the cabinet (9,1), the kitchen table (4-5, 3-4). The door is at the bottom (4-5,8). *Ask:* the mill's machinery belongs inside: the millstones and the flour chute along the right wall (around 9-10, 3-6), where Dad works. If the room can't hold them, put the work outside at the wheel (P2 says how).
- **The mill yard** (outside the north wall, x 75-82, rows 35-45; `ford-map.md`): the mill (door 76,43), the wheel on the race (81,41), the sluice gate where the race leaves the pond (81,38), the millpond (76-80, 35-37), the reeds round its edge. The yard opens south onto the strip outside the wall (rows 46-47), which runs west to the north gate (62,48).

## Marks on the big Ford (#169)

These replace every older tile number in this sheet.

- **P2** the sluice: Wren at 80,38 with the pole, Dad following with the oil can to 80,39.
- **P5** the flour, the whole route (it now crosses half the town and the river): out of the yard (78,45), west along the strip to the north gate (62,48), down the lane past the hall (x 62), across the square, over the ford (rows 66-67), along the east bank lane (row 66) to the bakery (door 108,65). About 80 tiles with the sacks: long enough to feel the weight, short enough not to drag. Who's on the way: the washer by the west lane, Hesk at his tally (67,61), Hattie on the hall steps, the carter on the east bank lane, the walker and the smith by the bakery (as built: 98-106,70 and 108,66).
- **P5** the end: Tilly waits at the hall door (71,58), waving, as Wren comes back over the ford. Chapter 2 starts on stepping into the square from the ford (`b1_flour`).


---

### P1. Waking (cutscene, then control)

**Where:** Calder Mill, inside. Morning, early (`tod: dawn` light through the window).
**Sound:** the wheel, steady, through the wall (the same wheel sound as the Prologue's reeds, so the player hears the connection without being told). The Brindle Ford theme, quiet, morning arrangement.
**On stage:** Wren by the shelf (6,2), facing up at the tin. Dad at the millstones, back to the room. Bea at the table with the ledger.
**Beats:**
1. Chapter card: "Chapter 1 / Spring" (exists).
2. SEE: hold on the tin on the shelf for a beat before control (camera centred on 6,1).
3. Control.
**Player:** free in the room. Pokes:
- The tin (`b1_sign_tin`, exists): the nine cards and the spent one; this year's note. *Change:* when read, show the spent card's art as in the Prologue (soft corners, the burned top corner, the brown thumbprint). It's the same card. Nobody says so.
- Bea (`b1_bea_ch1`, exists): Dad's added the oats twice.
- Dad (`b1_ch1_dad`, rewritten as P2).
- The hearth, the cabinet (new keys, one line each): `b1_hearth`: "Porridge in the pot, gone solid. Dad made it at five and forgot it at five past." `b1_cabinet`: "Dad's good shirt, ironed, folded, never worn. And Mum's shawl, which nobody takes out." (Wren's mother, Bryn, died when Wren was five.)
- The door: "Dad'll want you on the sacks first." (new key `b1_door_mill_early`) until P2 is done.
**Must have:** the tin read before or after the work, the player's choice; the spent card shown.
**Needs:** a camera hold on a tile; card art shown from a sign (the spent card).
**Point:** this is home, and the fire is in it without anyone mentioning the fire.

### P2. The morning's work (player control, with Dad)

**Where:** the millstones inside, or the yard if the room can't hold the machinery.
**Sound:** the wheel; the stones grinding (a low rumble) while the work runs.
**On stage:** Dad at the stones.
**Beats** (`b1_ch1_dad`, rewritten):
1. Talking to Dad: "Dad: Sluice is sticking again. Hand me the pole." That's all he says.
2. **The work.** Three small jobs the player does in any order, each a single interaction with a short line and a one-step animation or prop change. Dad does his share alongside without comment:
   - Fill the hopper: carry a grain sack from the stack (8,6) to the hopper (9,3). Wren is shown carrying it (a "carry" pose or a sack sprite over Wren's head). `b1_work_hopper`: "Grain into the hopper. It goes down with a hiss like rain."
   - Tie off the full flour sacks at the chute (10,5). `b1_work_sacks`: "Three full sacks. You tie them off the way Dad taught you: two turns and a hitch."
   - Outside: free the sluice gate with the pole. SEE: Wren leans on the pole; the gate shudders and lifts; the race runs faster and the wheel picks up speed (the wheel sound quickens). `b1_work_sluice`: "The gate sticks, then gives. The wheel picks up." SEE: Dad follows Wren out with the oil can and works the hinge, slowly, the way he always does. (Wren's mother Bryn rebuilt this gate the year before she died, and Dad still oils it the way she showed him: `story/characters/dad.md`. Nobody says so. It's there for the novel and for players who come back.)
3. After each job, Dad says nothing; he nods, or hands Wren the next thing. One line, after the sluice, if the player comes back in: "Dad: That's it." (new key `b1_dad_work_done`).
4. When all three are done, P3 plays wherever Wren is.
**Must have:** the player does the work with their hands; Dad doesn't praise or talk; the sluice makes the wheel run faster (sound).
**Needs:** a carry pose or held-item sprite; three one-time "job" interactions that set flags; the wheel sound's speed tied to a flag (or a second, faster loop).
**Cut from the game:** nothing from the plan.
**Point:** the player and Dad do this together every day. The quiet is easy, not cold.

### P3. Tilly (cutscene)

**Where:** inside the mill, at the door (if Wren is in the yard, Tilly runs past Wren into the yard and Wren follows her in; simpler: P3 starts when Wren next enters the mill).
**On stage:** Dad at the stones, Bea at the table, Wren in the room.
**Beats:**
1. SEE: the door bangs open. Tilly runs in, out of breath, skids to a stop by the table (current move path, then a skid).
2. Tilly: "It's up! The notice! At the hall! The trials!"
3. SEE: Wren turns to look at Dad. Dad goes on tying off a sack. He takes his time over the knot (a short "work" loop on Dad, then he stops). Hold the silence for a full second: no music change.
4. SEE: Bea, at the table, doesn't look up. Her pen has stopped moving. (`b1_bea_ch1b`, exists: "Bea doesn't look up from the accounts. Which means she heard every word.")
5. Dad: "Eat first."
6. Dad: "Then the baker's flour on your way in. She'll want it before noon."
7. SEE: Tilly bounces on her toes. Tilly: "Four places! Teo said! You're going. You're going, aren't you? Everyone says you're going." (`b1_tilly_house`.)
**Must have:** the held silence before "Eat first"; Bea's pen stopping.
**Needs:** a door-bang (sound); Bea's writing animation stopping (or a still); a scripted pause with no text box.
**Point:** Wren wants this badly, and Dad says almost nothing about it, which says a lot.

### P4. Eat first (player control, optional)

**Where:** the table.
**Player:** "Eat first" is a real instruction. Poke the hearth after P3: `b1_hearth_eat`: "You eat the porridge standing up. Dad watches you do it and doesn't say sit down." If the player skips it and goes for the door, Dad: "Eat." (new key `b1_dad_eat`), once; the second time the door lets Wren through. Remembered as `b1_ate`, used for one line from the baker ("You've had breakfast, at least? Your father would've made you." / "You look like you've not eaten. Your father will hear about that.").
**Point:** a small, warm joke the player can be in on.

### P5. The flour (player control)

**Where:** from the mill door, along the wall and in at the north gate, down past the hall, across the square, over the ford and along the east bank to the bakery.
**Sound:** Brindle Ford theme, day arrangement.
**On stage:** the town waking up: the washer at her line, the walker, the carter, Hattie on her loop shouting about the east gate (all exist; see Chapter 2's sheet for the town). Tilly runs ahead of Wren into town on her loop.
**Player:** carry the flour. SEE: Wren carries two sacks (the carry pose from P2) the whole way; walking is slightly slower while carrying, and Wren can't run. Talking to anyone works, with a carried-flour first line from a few of them (new keys: `b1_washer_flour` "Calder flour, is it? Mind you don't drop it in my rinse." `b1_carter_flour` "Mind the wheel, I'll not stop for flour.").
- The baker takes the sacks (`b1_baker_flour`, exists). SEE: Wren sets them on the counter; the carry pose ends.
- Then the chapter's end: the town is free to walk. The hall is the pull: Tilly waits by its door, waving. Chapter 2 starts when the player walks into the square (`b1_flour` set).
**Must have:** Wren carrying the flour through the town in plain sight.
**Needs:** carry pose that slows walking (and stops running).
**Point:** Wren is the miller's child, known by everyone in the Ford, on an ordinary errand on an extraordinary day.

---

## Lines to add to `story/data/book1.js` (Story will write them when Game Dev has the beats)

`b1_hearth`, `b1_cabinet`, `b1_door_mill_early`, `b1_work_hopper`, `b1_work_sacks`, `b1_work_sluice`, `b1_dad_work_done`, `b1_hearth_eat`, `b1_dad_eat`, `b1_washer_flour`, `b1_carter_flour`, and the two baker variants on `b1_ate`. Draft wording is given above; Story will finalise it in the data file.

## Needs (new in this chapter)

| Need | Used in | What the player should see |
|---|---|---|
| Carry pose / held item, slower walk | P2, P5 | Wren with a sack, walking a little heavier |
| One-time job interactions that set flags | P2 | three chores done in any order |
| Wheel sound tied to a flag | P2 | the wheel picking up when the sluice opens |
| Mill machinery inside (stones, hopper, chute) | P1, P2 | a working mill, not a cottage |
| Scripted silence (no text box, no music change) | P3 | Dad tying the knot before he answers |

## As built (Game Dev, #146, v0.116)

Story accepts these changes; the words are on Game Dev's keys in `story/data/book1.js` (#149), and the prose follows the game.

- The machinery is inside: grain stack (8,6), hopper (9,4), chute (10,4). Dad's opening line is `b1_ch1_work`; the old `b1_ch1_dad` is retired.
- The grain sack and the baker's flour ride on Wren's shoulders (carry pose, slower walk). The wheel loop switches to `mill-wheel-fast` when the sluice opens.
- P3 plays the moment the last chore is done, or when Wren next comes in. Dad walks back in first and says "That's it." there.
- Simplified: no grinding rumble while the stones turn (a sound Music could add); Dad's knot is a slow bob; Tilly's bounce is a puff of dust; Tilly doesn't run ahead into town (she's on her square loop).
