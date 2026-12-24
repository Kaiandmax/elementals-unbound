# Book 1, Prologue: The Fire (scene sheet)

*Story, 2026-12-22. For Game Dev. Prose: `story/book1/00-prologue.md`. Format: `README.md` in this folder. Wren is written "Wren" or "you"; on screen every pronoun follows the player's pick.*

Ten years before the trials. Wren is seven, Bea is four. The harvest fair in Brindle Ford, at dusk. The Burning Stag and a horde of cinder hounds attack. Hob Tanner and Ilse Varr die; a burning beam traps Mads. Dad sends Wren home with Bea and runs to Mads. Wren hides Bea in the mill reeds all night. At dawn the Stag finds them, and Wren stands in front of Bea with a spent card until Seraphine arrives and ends it with one card.

The demo already plays this end to end (`rpg/book1.js`, v0.90). This sheet is what it should become. The biggest gaps today: the attack is told in four narration lines instead of shown; the walk home is a few steps with nothing in the way; the night in the reeds is one fade; Dad's return and Mads on the door are one line each.

## Cast and look for this chapter

| Who | Sprite | Notes |
|---|---|---|
| Wren, 7 | small Wren (both looks) | needs a child-size sprite, or the adult one scaled down like Bea's (`size:30`) |
| Bea, 4 | `char_bea`, `size:30`, `follow:true` | one shoe from P5 on, if the sprite can show it; otherwise only the words |
| Dad, the miller | Dad | sleeves rolled down for the fair; from P9, soot-black, rags round both hands |
| Mads Orrin, 20s | Mads, younger | the youngest of the Ford's three hunters; the only one who plays tag |
| Hob Tanner | hunter, older | big, hat stays on even when he falls |
| Ilse Varr | hunter | eating a toffee apple in P1 |
| Seraphine | Seraphine | long pale coat, filthy hem, grey in her hair |
| The Burning Stag | `mon_stag` | taller than the inn door; antlers on fire |
| Cinder hounds | `mon_hound` | dog-shaped, light showing between the ribs like a grate; in P7 their light has burned down low and red |

## Places and marks (the big Ford, #169)

Names and tiles: `ford-map.md`. These marks replace every older tile number in this sheet (the "As built" notes at the end record the earlier layouts).

The fair fills the square and spills to the landing and the ford: the town is bigger than it was, and on fair night it should look full. Calder Mill is outside the north wall, so the way home is always out of the north gate (62,48) and east along the strip (rows 46-47) to the mill yard.

| Scene | Who or what | Mark |
|---|---|---|
| P1 | Wren and Bea, start | 72,69, the square's south edge |
| P1 | Dad at the end of the cider table | 67,63 (table 66-68,63) |
| P1 | Mads on the well rim | 71,61 (well 70,61) |
| P1 | Hob and Ilse (lantern between the hall and the smithy) | Hob 76,60, Ilse 77,61 |
| P1 | Apple stall and fiddler (as built) | 65,60 and 67,60 |
| P1 | Fair-goers | spread out: two on the square's south side (68,67 and 76,68), one at the inn door (87,60), one on the landing (89,63), the stall-keeper by the bakery (as built, 100,66) |
| P1 | Lantern strings (as built) | hall door to inn door; inn door to the well; 65,59 to the hall door |
| P1 | The crowd blocking the ford (as built) | 93-95,66-67 |
| P3 | The glow | over the east quarter (the round houses, x 118-122), seen from the square over the river |
| P3 | Camera beat at the east gate (as built) | the gate falls at 124,47; the Stag walks in down the lane x 124 |
| P3 | The hounds | come over the ford (as built), then up the square's east side |
| P3 | The Stag's walk into the square | cut to it coming over the ford (98,66 to 91,66), then up the long square to its stop (as built, 76,63): fifteen tiles of it walking toward them |
| P3 | The three hunters' marks, facing east | Hob 73,63, Ilse 73,62, Mads 72,64 |
| P3 | Hob down, Ilse down in front of him | 72,63 and 73,62 (as built) |
| P3 | Mads draws it off west along the hall front; the beam falls | Mads under the beam at the porch, 69,59 (as built) |
| P4 | Dad, Wren and Bea | Dad comes out of the smoke from the west lane (62,62) to the children at 68,62 |
| P4 | Dad at the beam | 70,59 (as built) |
| P5 | See P5 below | |
| P6 | The reeds by the millpond, the willow root | 76,38 |
| P7 | The three hounds | one round the mill's east corner (80,42), one by the mill door (76,44), one on the step (77,44) |
| P7 | The Stag over the palisade (as built, #196) | leaps the palisade onto the strip, stops on the grass south-east of the yard; scorch on the palisade and the strip |
| P8 | Seraphine | walks east along the strip from the north gate (63,46) and into the yard (78,44) |
| P9 | Dad, then the two carriers with Mads on the door | the same way: along the strip from the north gate into the yard |

---

### P1. The fair (player control)

**Where:** Brindle Ford square, dusk (`tod: dusk`). Lanterns strung from the hall to the inn and from the inn to the well, not quite straight.
**Sound:** the Brindle Ford theme played as a fair: a fiddle tune (Music). The crowd's murmur under it.
**On stage:** Wren at the square's south edge with Bea holding two fingers (Bea follows). Dad at the end of the cider table, facing the baker. Hob up a ladder tying a lantern. Ilse holding the ladder. Mads sitting on the edge of the well, boots out. Five fair-goers on the routes they have now. An overturned-able apple stall, a cider table, a fiddler behind the apple stall.
**Beats:**
1. Fade in on the square. Opening narration over the first frame (`b1_pro_open`): Bea has cider on her chin.
2. Control to the player. Bea tugs toward the well every few seconds if Wren stands still (a small pull animation or a step toward the well, then back).
**Player:** the goal is the well, where Mads promised Bea a light. Free to talk to everyone first:
- Dad (`b1_pro_dad`): looks over the crowd, finds them, goes back to the baker. He's done it every few minutes.
- Hob and Ilse (`b1_pro_hob`, `b1_pro_ilse`): the wall bet. Plant both, because the player watches them die in P3.
- The fair-goers (`b1_pro_folk1`-`5`).
- Bea (`b1_pro_bea`).
Walls: the gates and the house doors (`b1_door_fair`, `b1_door_mill_fair`); the ford east is crowded (`b1_pro_bridge_fair`: "Too many people on the stepping stones. Bea would get trodden on.").
**Must have:** Hob and Ilse are talkable and likeable. Dad keeps checking on them.
**Needs:** a fiddler NPC (or just the sound). A lantern string between buildings, if the pixel view can draw one.
**Point:** this is a good place on a good night, and these are people the player will miss.

### P2. Mads's light and the card (cutscene, starts when Wren talks to Mads)

**Where:** the well.
**On stage:** Mads sitting; Wren and Bea in front of him.
**Beats** (`b1_pro_mads`, first half):
1. Mads: "There she is. Come here, then. Watch my hands. No, closer. You'll miss it." Bea steps right up to him.
2. SEE: a small light (a plum-stone-sized spark sprite) appears between his hands, sits a second, hops to his wrist, then onto Bea's sleeve. Bea jumps.
3. SEE: the fiddle stops dead (the music cuts) for one beat at Bea's scream, then starts again.
4. Wren touches it: "It isn't hot. It feels like a moth." The spark walks over Mads's knuckle and goes out.
5. Bea: "Again." Mads: "That's your lot. It's tired."
6. SEE: Mads goes through his coat pockets (a search animation, or a turn and a wait), finds the card, rubs it on his knee, holds it out.
7. The card close-up (a full-screen card image, like a chest reveal, but this card is spent: soft corners, a brown smudge that might have been a wing). Mads: "It's a practice card. It's spent. Doesn't do anything any more. Don't tell people I'm giving you rubbish." Wren: "What was it?" Mads: "A finch. Bad-tempered. I was about your age, and I—"
8. Cut off by the bell (P3 starts at once).
**Must have:** the spark on Bea's sleeve; the card shown as an object; Mads cut off mid-sentence.
**Needs:** a spark sprite that can move between actors; a "show card" step for a card that isn't added to the collection (or `give` with a spent-card item that shows its own art).
**Point:** Mads is fun, and Wren is holding something Mads cared about.

### P3. The bell and the attack (cutscene)

**Where:** the square; a camera beat at the east gate; the ford. Light changes from dusk to fire (`tod: fire`) at beat 4.
**Sound:** the gate bell: a continuous alarm ring with no gaps, different from any bell heard so far (Music, sfx). Fair music stops at beat 1. Attack music from beat 4.
**On stage:** as P2. The Stag and hounds offscreen beyond the east gate.
**Beats** (`b1_pro_mads`, second half, rewritten):
1. SEE: the bell rings. The fair-goers stop and turn east. The fiddle stops.
2. SEE: Mads stands up. Without looking, he puts out one arm and moves Bea behind him.
3. SEE: a glow over the roofs across the river, in the east quarter. Wren's thought: "It's like the sun coming up. But the sun went down an hour ago."
4. SEE: the camera goes east to the gate (a cut or a fast pan). Back at the ford, the hounds come splashing over the stepping stones, ten, then too many to count, and pour up into the square. Fair-goers scatter (each fair-goer runs off screen or into a doorway). The apple stall goes over.
5. SEE: the gate. Something leans on it from outside. The gate falls flat. The Stag walks in across the planks, not hurrying. As it passes under Hob's lanterns they light up one after another and drop. Cut to the ford: it walks over the stepping stones and up the square, where it stops.
6. Hob comes off the ladder: "Crowned! Ilse! Mads! On me!" The three run to their marks facing the Stag.
7. Mads to Wren, over his shoulder: "Find your dad." (He doesn't say anything else.)
8. SEE: the three hunters stand with their feet apart, cards up. Three lights go up together (three flashes above their heads).
9. SEE: a big grey earth wild rises out of the cobbles in front of Hob (Hob's card) and puts its shoulder down. The Stag stops. The townspeople who are left cheer. One beat of hope.
10. SEE: the Stag lowers its head. Flash, shake, a push of heat. The grey wild is gone. Hob is on his back by the cider table, hat still on.
11. SEE: Ilse steps in front of Hob, shouting back at him: "Hob! Hob, get up!" (twice). He doesn't move. The Stag swings its head. Flash. Ilse is down beside him.
12. SEE: Mads backs away toward the hall with a card in each hand, drawing the Stag off to the empty side of the square. He nearly makes it. The hall porch collapses: a burning beam comes down across his legs. Mads yells (one sharp line of sound, no words, or "Agh!").
**Must have:** the gate coming down; Hob's wild stopping the Stag for a moment; Ilse shielding Hob; Mads drawing it off on purpose and the beam falling on him. Hob and Ilse must be seen down, not reported.
**Needs:** camera pan to a point and back; a summoned-creature sprite that rises and vanishes; a "down" pose for Hob, Ilse and Mads (lying on the ground) that stays for the rest of the scene; prop changes (the gate falls, the stall tips, lanterns drop, a beam across the hall porch); a scatter for the fair-goers. Attack music cue and bell sound (to Music).
**Cut from the game:** none.
**Point:** the hunters are brave and it doesn't matter; this thing is beyond anything the Ford has.

### P4. Dad (cutscene)

**Where:** the square, by the cider table. Fire light.
**On stage:** Wren holding Bea's wrist. Dad offscreen west in the smoke.
**Beats:**
1. Dad (offscreen): "Wren! Wren!"
2. SEE: Dad comes through the smoke bent double and gets down on his knees in front of them. He checks them over, one hand on each, front and back (a kneel pose; a turn of each child).
3. Dad: "Take Bea home. Out the north gate. Hold her hand and don't let go of it. Doesn't matter what you see."
4. Wren: "Where are you going?"
5. Dad: "Look after your sister. Go on, love. Now."
6. SEE: Dad gets up and runs the wrong way, toward the hall. He pulls his sleeves down over his hands as he runs, reaches the beam, takes hold of it.
7. SEE: Bea tugs Wren's hand. Control returns.
**Must have:** Dad kneeling; "Look after your sister"; Dad seen grabbing the burning beam with his sleeves over his hands (that's why his hands are in rags at dawn).
**Needs:** a kneel pose; Dad's "lift the beam" pose at the porch (can be a still).
**Point:** Wren has been given a job by the person they trust most, and it's to leave.

### P5. The way home (player control) — restaged for the big Ford, 2026-12-23

**Where:** from the square to the north gate (62,48), then east along the strip outside the wall (rows 46-47) to the mill yard. Fire light. The way home is the way Wren walks every day, and tonight the short way is burning.
**Sound:** attack music, lower; crackle; distant shouting; the bell still going until Wren steps out of the north gate, then it stops mid-ring.
**On stage:** Hob and Ilse down; Dad at the beam; Mads under it. Hounds hold the square's east side and the ford (as built: the roaming hounds on short routes). The hall's east end and the thatch across the lane are burning.
**The way through** (Dad's line now says "Out the north gate", `b1_pro_dadgo`):
1. **The obvious way is the lane past the hall** (x 62, from the square's north-west corner up to the gate). It's on fire at rows 53-55: the weaver's thatch has caught and burning straw is falling across the lane from the weaver's house (x 55-59) to the hall's west wall (x 67). Fire across 60-66,54 (`b1_pro_alley`). Wren can walk up to it and no further.
2. **Weaver's Yard** (x 54, rows 50-55, the gap behind the weaver's house against the west wall) looks as if it goes round. It's a dead end, and a hound is lying at the top of it (54,51); walking toward it, it gets up and shows its teeth, and Wren backs out (`b1_hound_yard`).
3. **The weaver's door** (56,55, on row 56 just below the fire): optional poke, the crying behind the door (`b1_pro_knock`, as built).
4. **The alley by the inn** (x 82, between the smithy and the inn): a hound stands in it (82,55) and won't move (`b1_hound_growl`). Wren backs off.
5. **The alley beside the hall** (x 76-77, between the hall and the smithy) is the way. Its mouth on the square (77,60) has a hound on a short route crossing in front of it (as built, hound_r1 76,60 to 76,63): Wren waits until it turns away, then goes. Sparks come off the hall's east end on the left all the way up (fx only; the alley stays walkable). Remove the fire at 77,60 that blocks it now.
6. **The back strip behind the hall** (row 50): west from 77,50 to the lane at 62,50, two tiles above the fire. Quiet back here, the noise on the other side of the hall. Then up the lane to the gate.
7. **Out of the north gate** (62,48): the bell stops mid-ring as Wren steps onto the strip (flag, sound). The strip is dark and nothing is burning out here (drop the strip fires at 61,47 and 66,47).
8. **On the strip** (about 67,47): Bea stops. `b1_pro_meadow`, reworded for the strip (the key stays): "Bea has lost a shoe. She didn't say until now." / "Bea: Is Dad coming?" / "Wren: Mind the step."
9. **The mill yard** (in at 78,45): the mill door (76,43) has smoke rolling under it (`b1_door_mill_fire`): "You thought as far as the mill. You didn't think any further." Then Wren leads Bea into the reeds (P6).
**Player:** the goal is home with Bea. Bea follows close (as built, `b1_pro_wait` when Wren gets ahead). Hounds touched turn Wren back without a battle (`b1_hound_growl`). The gates and doors that aren't on the way: as built.
**Must have:** the obvious way blocked by fire; at least one detour forced by a hound; the narrow way past the burning hall; Bea following and slowing you; the bell stopping at the gate; the lost shoe; the smoke under the mill door.
**Needs:** the fire line across the lane (tiles or a row of `fx_fire` with walls); sparks along the alley beside the hall; the bell stopping on a flag (exists?).
**Point:** the player feels small and responsible: they can't fight, only get her there, and the only way out is past the place where Dad is.

### P6. The reeds (cutscene, time passing)

**Where:** the reeds by the mill pond, under the old willow. Night, the sky orange over the reeds.
**Sound:** the mill wheel turning, close, steady, through the whole scene, with nobody minding it. Fire distant. One long crash with sparks (the hall roof, offscreen). No music, or a very low drone (Music decides).
**Beats** (`b1_pro_hide`, rewritten):
1. Wren walks Bea into the reeds until the water is over their ankles (current move path). They sit on the willow root. SEE: Wren puts their coat round both of them.
2. "The card is still in your hand. You've bent it."
3. Hold. The sky over the reeds goes orange (a tint). A long crash offscreen; a column of sparks rises over the rooftops (an fx above the square). Bea: "Was that the hall?" Wren: "I don't think so."
4. Bea cries until she gets hiccups (a few `hic` beats), then is asleep against Wren with her hand wound in their sleeve.
5. "You count the turns of the mill wheel. You get to four hundred and lose your place, and start again."
6. Slow fade through the night: orange, red, grey. No cut to black; the tint carries the hours.
**Must have:** the coat; the bent card; the mill wheel sound; time passing as light, not a black screen.
**Needs:** a screen tint that ramps between colours over a few seconds; a spark fx at a distant point; a "sit" pose for both children.
**Point:** the longest night of Wren's life, held quietly. Wren doesn't sleep.

### P7. Dawn: the Stag (cutscene into battle)

**Where:** the mill yard outside the mill door. Dawn, grey (`tod: dawn`).
**Sound:** no music to start; only the wheel. Then a low, heavy Stag theme when it appears.
**On stage:** three hounds hidden: one round the mill's east corner, one by the mill door, one lying on the step where the cat usually lies. The Stag offscreen, at the gap in the mill hedge.
**Beats:**
1. "By the time the sky goes grey you can't feel your feet. The smoke has stopped coming from under the mill door. Twenty steps. There's a stove in there and dry stockings." Wren: "Bea. We're going in." Bea: "I'm not asleep."
2. SEE: Wren leads Bea out of the reeds into the yard (current move). Six steps.
3. SEE: the first hound walks out from round the corner of the mill. The second gets up by the door. The third gets up off the step. Their light is low and red. They don't bark. All three look at Wren, then past Wren.
4. "You can feel it on the back of your neck before you turn round. Like the bread oven when Dad opens it and you're standing too close."
5. SEE: Wren turns. The Stag is in the hedge gap, turning its head to fit the antlers through. The hedge either side goes brown, then black (tiles change).
6. SEE: Wren pushes Bea behind them. Bea grabs the back of Wren's shirt.
7. "There's the pond. You think about the pond. You couldn't carry her that fast."
8. SEE: Wren holds up the spent card, arm out, feet apart, the way Ilse did. The arm shakes; Wren takes hold of it with the other hand.
9. Wren: "Go away."
10. SEE: the Stag takes a step. Ordinary mud on its legs, drying and flaking. The edge of the card curls (card close-up, the corner smoking).
11. Battle (`b1_stag`, `b1_pro_stag`): "It lowers its head until all you can see is fire. You can't win this. Keep your eyes open. If you shut them, you'll run."
**Must have:** the hounds appearing one by one; the heat felt before the Stag is seen; Bea grabbing the shirt; the card held up the way Ilse held hers.
**Needs:** tiles that change (the hedge burning); a "hold card up" pose; a "grab from behind" pose for Bea (or Bea just stands touching Wren).
**Point:** Wren stands their ground when everything says run. This is the moment Seraphine sees.

### P8. Seraphine (cutscene, after the battle, win or lose)

**Where:** the mill yard. Dawn turning green and gold.
**Sound:** the Stag theme cuts. Seraphine's theme enters with the light.
**Beats** (`b1_pro_saved`, rewritten):
1. "It breathes out. The hair on your arms goes. You're still here. It lifts one foot."
2. SEE: the light changes. The screen goes green, then gold comes into it, coming down over the whole town at once, silently, like a curtain being let down (a slow tint and a soft vertical shimmer, not a white flash).
3. SEE: a woman walks along the wall under it, from the north gate into the yard, not running. Long pale coat, filthy hem. She has a card between two fingers. She turns it over.
4. SEE: the Stag goes out: the fire comes off it as a Stag-shaped piece of smoke, which comes apart, and under it is an ordinary red deer, singed and shaking, which bolts out through the hedge gap. The three hounds go the same way, one, two, three (a beat between each), and come out of their smoke as thin brown dogs that run after it. *Essence lore, 2026-12-23:* Seraphine draws the surge off; she doesn't kill (killing a wild is taboo in the guild). Narration after "It's very quiet": "Down past the burnt hedge, a stag is running for the trees. Just a stag, singed and shaking." / "Three thin dogs go after it. None of them looks back." *Ask (Game Dev):* if a sprite swap is cheap, a plain deer and three dogs running off through the gap after the smoke; the narration covers it if not.
5. SEE: camera lifts or pans over the town: the red goes out of the streets, all over the Ford (the fire tiles go out together).
6. Silence. The wheel still turning.
7. SEE: she kneels in front of Wren, in the mud. She looks at the card, then round Wren at Bea.
8. Seraphine: "Did you stand in front of her the whole time?" SEE: Wren nods. Seraphine: "Good. You can put your arms down now. It's over."
9. SEE: Wren's arms don't move. She takes Wren's wrists and brings them down, one and then the other, and holds on until they stop shaking.
10. Seraphine: "I've seen grown hunters run from less than that. What's your name?" Wren: "Wren. Calder. That's Bea. She's lost her shoe." Seraphine: "Wren Calder. Hello, Bea." Bea, from behind Wren: "Are you a real one?" SEE: Seraphine laughs, surprised by it.
**Must have:** the light coming down over everything (not just a flash); one card, one turn; the fire going out of the Stag, and an animal left that runs; the kneel and the wrists; her name for Wren.
**Needs:** a slow coloured tint with a shimmer; a "dissolve to smoke" effect for monsters; fire tiles going out on a flag; a kneel pose; "arms up" to "arms down" for Wren.
**Point:** the most powerful person in the world just noticed Wren, for the right reason.

### P9. Dad and Mads (cutscene, then the warp home)

**Where:** the mill yard. Morning.
**Beats** (`b1_pro_dad_dawn` and the end of `b1_pro_saved`):
1. Shouting from along the wall, two names, over and over, in a voice that's nearly gone: "Wren! Bea!"
2. SEE: Dad runs along the strip and into the yard, black to the eyes, rags round both hands. He doesn't say anything. He goes down on his knees and gets one arm round each of them and holds on. Hold for a beat.
3. "It hurts, and he smells of smoke, and you find that now you're crying."
4. SEE: two men come along the strip in step, carrying a door between them. Mads lies on it under someone's best tablecloth, grey.
5. Mads: "If you hit one more rut you can put the bloody door down and I'll walk."
6. SEE: Wren looks down at the card. Close-up: the top corner burned away, a brown thumbprint where Wren held on.
7. Fade to black. Warp home (current warp). Chapter 1 card.
**Must have:** Dad's hands in rags (paying off P4); Mads alive and swearing (he lives, and his leg is the price); the burned card.
**Needs:** two carrier NPCs and a "door with a person on it" sprite (or Mads lying flat between them); a hug pose for Dad with both children.
**Point:** they're alive, and it cost something. Mads makes them laugh even now.

---

## Needs, all together (for Game Dev to plan)

| Need | Used in | What the player should see |
|---|---|---|
| Poses: kneel, down (lying), sit, hold card up, hug, carried | P3, P4, P6-P9 | people react with their bodies, not narration |
| Summoned creature rises and vanishes | P3 | Hob's grey earth wild stopping the Stag |
| Monster dissolves to smoke | P8 | the Stag and the hounds going out |
| Camera pan to a point and back | P3, P8 | the gate falling; the whole town's fires going out |
| Prop and tile changes on a flag | P3, P5, P7, P8 | gate down, stall tipped, lanterns dropped, beam on the porch, hedge burned, fires out |
| Screen tint that ramps | P6, P8 | the night passing; the green-gold light |
| A spark sprite that moves between actors | P2 | Mads's light |
| Show a card image without adding it to the collection | P2, P7, P9 | the spent card, then curling, then burned |
| Follower that holds the leader back | P5 | Bea slowing Wren |
| Touch a roaming monster without a battle | P5 | hounds turn Wren back |
| Sound cues as scene steps | all | the bell, the fiddle stopping, the crash, the wheel, the shouting |

Music: the fair fiddle (P1), the alarm bell (P3), attack music (P3-P5), the reeds' quiet with the mill wheel (P6), the Stag theme (P7), Seraphine's entrance (P8).

## As built (Game Dev, #172, v0.140; big Ford)

Story accepted these.

- The fire line across the lane runs 59-66,54 (one tile wider than the sheet: 59,54 was walkable round the weaver's corner).
- One hound to time at the mouth of the hall alley (hound_r1); hound_r3 moved off the mouth to the square's east side (85,60-64).
- Fires added on the inn's back on the river bank (90-92,51), so the bank north of the landing can't skip the hall alley.
- No fires on the back strip. The bell stops as Wren steps out of the north gate (flag `b1_gate_out`).
- `b1_pro_meadow` plays on the strip at 66-69,46-47; `b1_pro_shoe` is retired (dropped from story data).
- Quest lines (Story's words): "Fire across the lane to the north gate. Find another way out with Bea." and "Take Bea home to the mill, along the outside of the wall."

## As built (Game Dev, #139, v0.104; old town)

Story accepted these; the old town's tile numbers are dropped. The big Ford's marks are at the top of the sheet, and P5 is restaged above.

- No bean rows. Four fair-goers block the crossing instead of a sign (on the ford now).
- The Stag walks back out east after the beam falls.
- Simplified: the lanterns go out together; Hob has no ladder; Bea barks "The well!" instead of tugging; the lost shoe is in the words only.

## Prose to bring in line with the map

- Dad says "Out the north gate" (big Ford, 2026-12-23; before that "Up the mill alley"). The mill is outside the north wall, so the walk home goes out of the north gate and along the wall, past the burning hall by the alley beside it. The Stag comes in by the east gate and over the ford, and the attack starts with a glow over the east quarter. Seraphine, Dad and the carriers come along the wall to the mill yard.
