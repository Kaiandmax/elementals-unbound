# Book 1, Chapter 1: Spring (scene sheet)

*Story, 2026-12-22. For Game Dev. Format: `README.md` in this folder. Wren is written "Wren" or "you"; on screen every pronoun follows the player's pick.*

*Drafted from the chapter plan and the v0.90 demo, before the chapter's prose, so Game Dev can stage it now. Chapter 1's prose waits on the designer's notes on the Prologue's voice. Lines marked **draft** may change a little when the prose is written; keys and blocking won't.*

Ten years after the fire. Wren is 17, Bea 14. A spring morning at Calder Mill. Dad and Wren work the mill together without much talk. The flour gets sacked. Wren goes in to eat and stops at the tin of Mads's cards on the shelf. Tilly, the neighbours' girl, runs in shouting that the trials notice is up. Dad keeps tying off a sack, and then he sends Wren into town with the baker's flour. The bakery is past the hall. He doesn't need to say that.

The demo plays this as: wake indoors, talk to Dad (one block of text, with Tilly running in during it), read the tin if you find it, then walk to the bakery. The gaps: the work is narrated ("You work the morning through"), not done; the tin is optional, so many players will miss Mads's nine; Tilly's news lands while Wren is talking to Dad, not while Wren is holding the cards; and nothing shows what Dad means by sending Wren to town.

## Cast and look for this chapter

| Who | Sprite | Notes |
|---|---|---|
| Wren, 17 | Wren (the look picked) | first time the player sees grown Wren: flour on the sleeves |
| Dad | Dad | older, greyer than in the Prologue; the burn scars show on both hands (if the sprite can show them; otherwise the words in C1 carry it) |
| Bea, 14 | `char_bea`, full size | at the kitchen table all chapter, ledger and ink |
| Tilly, 8 | `size:32` | the neighbours' girl, always running |
| The baker | baker | flour to her elbows too; a woman |

## The places

- **Calder Mill yard** (`rpg/regions.js`, `RPG_MILL_ROWS` at 53,35): the mill and house under one roof (door 54,43), the wheel at 59,40, the race running down from it (59,41-44), the pond at the top of the yard (54-59, 35-37). The mill gate is at 55-57,45, onto the mill alley.
- **Inside** (`RPG_MAPS.house`, 12×9): one room for kitchen and milling floor. Kitchen table at 4-5,3-4 (Bea). The shelf with the tin at 6,1. Dad's spot at 8,2. The door at 4-5,8.
- **The bakery**: 89,54 (door), the baker at 88,55, at the east end of the main street over the bridge. The hall (door 60,50) is on the way.

Ask: could the east half of the room (x 7-10) read as the milling floor, with a millstone and stacked sacks, and the west half as the kitchen? One room is right; it's how a small mill family lives.

---

### C1. Ten years later (cutscene)

**Where:** Calder Mill yard, early morning (the default daylight). Picks up from the Prologue's last fade.
**Sound:** the mill wheel first, alone, the same steady wheel as the night in the reeds (P6). Then the Brindle Ford theme, morning version, comes in under it (Music).
**On stage:** Dad at the sluice beside the wheel (58,40, facing right), leaning on the lever. Wren inside (enters in beat 3).
**Beats:**
1. Chapter card "Chapter 1 / Spring" (current). Fade in on the wheel, close. "Ten years later." (`b1_pro_saved`, last lines, current.)
2. SEE: the wheel slows, judders, stops. The water piles up behind the sluice. Dad heaves on the lever; it doesn't move.
3. SEE: Wren comes out of the mill door (54,43) with a sack on one shoulder, sets it down by the door, and walks over to the sluice without being called (to 58,41).
4. SEE: Dad holds one hand out sideways without looking. Wren puts the mallet in it (a small prop handover, or just the two standing together). Dad knocks the sluice gate twice. It gives. The wheel turns again.
5. Dad: "Sticking again. I'll have a proper look after." (new key `b1_ch1_open`; **draft**)
6. SEE: Dad hands the mallet back, and goes back to the lever. Wren goes back for the sack. Control returns.
**Must have:** the wheel stopping and starting; Wren coming to help without being asked; the hand held out and filled. No narration says they work well together.
**Needs:** a "wheel stopped" state for the wheel tile (or just the sound stopping); a hand-out/handover pose, or the mallet as a tiny prop sprite (cuttable: the two standing at the sluice for a beat is enough).
**Point:** these two have done this a thousand times, and they're good at it together.

### C2. The morning's work (player control)

**Where:** the mill yard and the milling floor. Morning.
**Sound:** the wheel; the morning theme; a thump each time a sack goes down.
**On stage:** Dad at the sluice (58,40) for the whole stretch. Inside, Bea at the table (6,4, current), stacked full sacks on the milling floor (9-10,5-6). An empty barrow by the mill door outside (56,44).
**Player:** the goal is the baker's order: three sacks onto the barrow by the door. Quest line (`b1_ch1`, step 1): "Get the baker's three sacks onto the barrow." (replaces "Morning at the mill. Talk to Dad.")
- Each sack: pick up from the stack inside (interact), carry it out, put it on the barrow (interact). Wren walks a little slower while carrying, if the engine can. The barrow shows one, two, three sacks.
- Dad, while you work (`b1_ch1_dad_work`, **draft**, one line per visit, cycling): "Mind the step, it's wet." / "That's the good flour. Don't drop that one." / he says nothing and moves the lever a notch.
- Bea, inside (`b1_bea_ch1`, current): the oats added twice.
- The tin on the shelf: not yet. If the player tries it now (`b1_ch1_tin_early`, new): "After. You've got flour up to your elbows."
- The mill gate (55-57,45) while the sacks aren't done (`b1_ch1_wall`, new): "The baker's flour isn't loaded. Dad would see you go."
- The pond and the race (optional pokes, new keys `b1_ch1_pond`, `b1_ch1_race`): the reeds at the top of the yard, where you sat that night; one plain line, nothing said about it. "The reeds have grown back thicker than they were." / "The race is running high. Snow water off the hills."
- When the third sack goes on: SEE Dad looks over, nods once. Dad (`b1_ch1_sacks`, **draft**): "That'll do. Go and get something to eat." Sets `b1_sacks`.
**Must have:** the player does the work with their hands; the reeds are there to see for anyone who remembers.
**Needs:** a carry state (Wren with a sack; or a sack icon over Wren's head); a barrow prop with 0-3 sacks; a counted objective ("1/3"). Cuttable to one sack if three feels long; don't cut it to none.
**Point:** this is Wren's life, and it's a good one; the trials would take Wren away from it.

### C3. The tin and Tilly (cutscene, starts at the shelf)

**Where:** inside. Dad comes in from the yard during the scene.
**On stage:** Bea at the table (6,4). Wren at the shelf (6,2, facing up). Dad outside. Tilly outside.
**Trigger:** after `b1_sacks`, the quest points at the shelf (step 2: "Breakfast. The bread's on the shelf."). Interacting with the shelf starts the scene. The tin can't be missed now.
**Beats:**
1. SEE: Wren takes the bread down, then stops, and takes the tin down too.
2. "The tin. Nine cards in it, one for every year since the fire. And one more, worn soft, that does nothing." (`b1_sign_tin`, current, first line)
3. SEE: the card close-up, the same spent card as P9, ten years older: the burned corner, the brown thumbprint faded. One beat, no words.
4. "Mads sends a card every year on the night of the fire, with a note from wherever he is." / "This year's reads, 'Off a wild in the Saltmere canals. It bites. Don't let your sister play with it. M.'" (`b1_sign_tin`, current)
5. Mads's nine on screen (current: "The nine cards Mads sent", after the tin text).
6. SEE: the door bangs open. Tilly runs in (from 4,7 to 5,5, current move), out of breath.
7. Tilly: "It's up! The notice! At the hall! The trials!" (`b1_ch1_dad`, current line, moved here)
8. SEE: Bea doesn't look up. Her pen stops moving. "Bea doesn't look up from the accounts. Which means she heard every word." (`b1_bea_ch1b`, current, moved into the scene)
9. SEE: Dad comes in behind Tilly with a sack and an end of twine (to 8,2). He sets the sack down and ties it off. He takes his time over the knot. (current line: "Dad goes on tying off a sack. He takes his time over the knot.")
10. SEE: Wren is still holding the tin. Dad looks at it, once.
11. Dad: "Eat first." Then: "Then the baker's flour on your way in. She'll want it before noon." (current)
12. Sets `b1_dad_talk1`, `b1_tilly_done`, `b1_tin`. Control returns.
**Must have:** Tilly's news arriving while Wren holds the tin; Bea's pen stopping; Dad's knot and one look at the tin. "On your way in" is the whole of Dad's blessing; nobody points it out.
**Needs:** a pick-up-from-shelf pose (or Wren facing the shelf for a beat); Bea's "pen stops" (a held frame is enough); the card close-up (the "show a card image" need from the Prologue sheet).
**Point:** Wren wants this more than anything, and Dad has just said yes without saying it.

### C4. Out the door (player control)

**Where:** inside, the yard, the mill alley (57,45-50), the square, the main street east over the bridge to the bakery (88,55). Morning.
**Sound:** morning theme; the town waking (doors, a cart, a dog).
**On stage:** Tilly in the kitchen (5,5, current `tilly_kitchen`), then running ahead to the square (current `tilly_town` at 60,52). Ambient townsfolk on their routes, with their Chapter 1 lines (current: washer, walker, smith, carter, gatekeeper, Hattie).
**Player:** the goal is the baker's (quest step 3: "Take the flour to the baker's, over the bridge.").
- Pokes inside: Tilly (`b1_tilly_house`), Bea (`b1_bea_ch1b` now plays as her talk line, current), Dad (`b1_dad_flour`, current).
- The barrow: Wren pushes it (a follower prop behind Wren), or the sacks simply travel with Wren (cut the barrow if it's costly; the baker's line covers it).
- The hall door (60,50) on the way: the notice is visible on the door from the square (a small paper sprite). Trying the hall door before the flour (`b1_ch1_hall_early`, new, **draft**): "Flour first. You said you would." The hall waits for Chapter 2.
- The north gate is barred (`b1_gate_ch1`, current).
- The bakery door (89,54) is shut (`b1_door_bakery`, current); the baker is outside it.
**Must have:** the hall passed on the way, with the notice in sight and Wren not going in yet.
**Needs:** a "paper on the hall door" prop from `b1_pro_done` on; a barrow follower (cuttable).
**Point:** the whole town is going about its morning, and Wren has to walk past the thing Wren wants.

### C5. The baker (cutscene, short)

**Where:** outside the bakery (88,55).
**Beats:**
1. SEE: Wren sets the sacks down; the barrow empties.
2. The baker (`b1_baker_flour`, current): "Calder flour, and only a bit late. Is your father ill?" / "Off to the hall? The whole town's off to the hall. Go on, then."
3. Sets `b1_flour`. Chapter 2 begins (the hall scene `b1_hall_first` when Wren goes in, current).
**Point:** even the baker knows where Wren is going.

---

## Flags

Current flags kept: `b1_dad_talk1`, `b1_tilly_in`, `b1_tilly_done`, `b1_tin`, `b1_flour`. New: `b1_sacks` (third sack on the barrow). C3 sets `b1_dad_talk1`, `b1_tilly_done` and `b1_tin` together, so the baker, Tilly and Jessa's gates keep working as they are.

## Quest lines (`rpg/quests.js`, `b1_ch1`)

1. `b1_sacks`: "Get the baker's three sacks onto the barrow."
2. `b1_dad_talk1`: "Breakfast. The bread's on the shelf." (points at 6,1)
3. `b1_flour`: "Take the flour to the baker's, over the bridge."

## Needs, all together

| Need | Used in | What the player should see |
|---|---|---|
| Carry state and a barrow with 0-3 sacks | C2, C4, C5 | Wren doing the work; the order filling up |
| Counted objective | C2 | "1/3", "2/3" |
| Handover or a small prop in a scene | C1 | Dad's hand held out, the mallet put in it |
| Wheel stops and starts (tile state or sound) | C1 | the sluice sticking |
| Show a card image (from the Prologue sheet) | C3 | the spent card, ten years on |
| Paper on the hall door | C4 | the notice, in sight |
| Milling-floor props (millstone, sacks) | C2 | the room is a mill as well as a kitchen |

Music: the wheel alone, then the morning Brindle Ford theme (C1). Nothing new.

## Cut from the game

- Nothing from the chapter plan. The "Dad keeps working" beat is kept as the knot in C3.

## Text keys this sheet adds or moves

New: `b1_ch1_open`, `b1_ch1_dad_work`, `b1_ch1_tin_early`, `b1_ch1_wall`, `b1_ch1_pond`, `b1_ch1_race`, `b1_ch1_sacks`, `b1_ch1_hall_early`. Moved: Tilly's shout and the knot from `b1_ch1_dad` into the C3 scene; `b1_bea_ch1b` into C3 as beat 8. I'll write them into `story/data/book1.js` once you've restaged and tell me the keys you used.
