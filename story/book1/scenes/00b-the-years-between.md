# Book 1, Interlude: The Years Between (scene sheet)

*Story, 2026-12-24. For Game Dev, with asks for TCG Design. Designer's request (live chat, 24 Dec): "some scenes in between the fire and chapter 1 where we had Wren attend some classes for becoming a hunter", with a tutorial battle teaching a few of the core rules, and snippets of the world (geography, how the guild works, the playstyles of the elements, other context) told in a natural way: some in the classroom, one about what being a hunter means told by Dad at bedtime, one overheard about the Seven. Then: "It would be great to let the player pick their starting element as part of the scene for this initial tutorial." Format: `README.md`. Shared needs are listed once in `00-prologue.md`.*

Four short scenes across the ten years, played between Prologue P9 and Chapter 1. Each opens on a time card. Together they run about 12-15 minutes and contain one battle.

| # | When | Wren's age | Where | Kind | What the player gets |
|---|---|---|---|---|---|
| I1 | The winter after the fire | 7 | the branch hall | staged, walk, **choice**, duel | Hattie's class; **the player picks the element**; the tutorial duel against Teo |
| I2 | A year after the fire | 8 | Calder Mill, Wren's bed | staged | the first card from Mads; Dad on what a hunter does |
| I3 | Five winters on | 13 | the branch hall | staged, walk | Hattie's map: the five nations, the ranks, the Circuit, why the Covenant answers to no crown |
| I4 | Market day, two summers later | 15 | the square, at Hesk's tally | staged | the Seven, overheard; the Ford's mixed feelings about Seraphine |

**Why the class happens.** The Ford lost both its working hunters in the fire, and Hollin's Cross sends one only now and then (world fact, #162). Hattie, a retired Steel with a bad knee, can't take the fields herself. So that winter she opens the hall in the evenings to any child in town who wants to learn, so that the next time something comes over the wall, somebody in the Ford knows what a card does. She keeps teaching every winter. The four Tins in Chapter 9 are, in the end, her class.

**What this changes elsewhere** (asks at the end of this sheet):
- **The element pick moves out of the setup screen** into I1. The setup screen keeps only "Who is Wren?" (look and pronouns).
- **The Prologue battle** (`stag_mill`) can't use the player's element any more, because it isn't picked yet. Wren is seven and holds one spent card, and the battle is unwinnable, so a fixed deck works: Mads's spent card and nothing much else.
- **Mads's cards follow the pick.** The first one arrives on the anniversary of the fire (I2), after the pick, and its note says Hattie wrote and told him which box Wren chose. Nine anniversaries (Wren 8 to 16) make the nine cards in Chapter 1's tin. Nothing in Chapter 1 changes.
- **Chapter 3's duels stop being the first lesson.** Jessa's barks become a refresher plus the next layer (TCG's call, below). Wren and Jessa have been classmates since they were seven, which makes the Chapter 7 break hurt more.
- **Teo was in the class.** Chapter 2's "Wren Calder. I know. I have to ask." now has ten years behind it. No line changes.
- **"The one with your element on the lid"** (Chapter 5's hall decks) pays off I1: Wren's practice box has had their name chalked on it since they were seven.

## Cast

| Who | Scenes | Notes |
|---|---|---|
| Wren | all | 7, 8, 13, 15. Child sprite in I1-I2 (the Prologue's); grown sprite from I3 (or the child sprite in I3 if there's no in-between size; 13 can pass for either) |
| Hattie Brask | I1, I3 | branch master, retired Steel. Lowers herself into a chair carefully and never mentions the knee. Teaches by asking questions and being rude about the answers |
| Teo | I1, I3 | 9 in I1, 15 in I3. Fussy, quotes the rules, has "played three times". He'll fail the trials at 17 and 18 (Chapter 2) |
| Jessa Tanner | I1, I3 | 7 in I1, a few months after her father died. Takes the Earth box because Hob played Earth. 13 in I3: already better at cards than anyone in the room |
| Sim Pruett | I1, I3 | 8, then 14. Says the obvious answer first |
| Two small children | I1 | fill the bench; they don't speak (the class should look like a town's children, not a cast) |
| Dad | I2 | sleeves down: it's bedtime, not work |
| Bea | I2 | 4, asleep in the other bed |
| Hesk, the washer, Pruett, a carter | I4 | the Chapter 2 and 3 townsfolk, eight years younger |
| Tilly | I4 | 6. Asks the question the player needs asked |

---

### I1. Hattie's class (cutscene, then player control, choice, battle)

**Where:** the branch hall (`hall_ford`), a winter evening. Lamps lit, the stove going, snow on the window. *Ask:* a long table in the middle of the room (about 5-9, 5) with five closed card boxes on it, each lid painted with its element's colour and sign. The bench along the bottom wall.
**Time card:** "The winter after the fire."
**Sound:** the stove ticking; wind outside. No music for the first beats, then a quiet arrangement of the Brindle Ford theme (Music's call: something small and indoor, the hall at night).
**On stage:** Hattie in a chair at the head of the table (7,4), facing down. Teo already at the table (5,6), sitting very straight. Jessa on the bench (6,8), not with the others. Sim and two small children on the bench (8,8 / 9,8 / 10,8). Wren comes in at the door.

**Beats:**
1. SEE: Wren in the doorway, snow on their shoulders. Everyone turns to look, then away.
2. SEE: Hattie stands, crosses to the stove and back (slowly: she favours one leg), and sits down again with care. Nobody remarks on it. `b1_int_class_open`:
   - "Hattie: Shut the door, Calder, you're heating the street."
   - "Hattie: Right. Every one of you was in this town that night."
   - "Hattie: So. Nobody here is ever again going to hold up a card without knowing what it does."
   - SEE: she looks at Wren while she says it, and then doesn't.
   - "Hattie: Five boxes. Hall practice decks. The lid tells you what's inside. Have a look, then pick one."
3. Control.

**Player:** walk round the table and look at the boxes. Each lid is a poke that gives Hattie's line about how that element plays, then asks whether to take it. Taking one ends the choosing.

| Box | Key | Hattie on it |
|---|---|---|
| Fire (red, a flame) | `b1_int_box_fire` | "Hattie: Fire. Spends everything it's got, all at once. Glorious for three turns. After that you'd better have won." |
| Water (blue, a wave) | `b1_int_box_water` | "Hattie: Water waits. Freezes things, sends them back, does half its work on the other one's turn. It wins by still being there." |
| Earth (brown, a mountain) | `b1_int_box_earth` | "Hattie: Earth's slow off the mark, then bigger than anything you've got. Walls, and things that grow. Hard to shift." |
| Wind (pale green, a feather) | `b1_int_box_wind` | "Hattie: Wind's in the air before you've looked up. Hard to block, hard to pin down. Easy to knock over, mind." |
| Lightning (yellow, a fork) | `b1_int_box_lightning` | "Hattie: Lightning's cheap and quick, one card after another. Lovely while it lasts. It runs out if you let it." |

- After each line: a `choose` of two: "Take this one" / "Look at the others". Taking it sets the player's element (*ask*: a step that sets the element and the starting deck, the way the setup screen does today), then beat 4.
- Pokes while choosing: Teo (`b1_int_teo_wait`): "Teo: I've played three times. Earth's best. Or Water. It depends. It always depends." Jessa (`b1_int_jessa_wait`): "Jessa's sitting on the bench with her hands under her knees. She isn't looking at the boxes." The door: "Hattie: Sit down, Calder. You came here on your own feet." (`b1_int_door`)
- Wren can't leave until a box is taken.

4. SEE: Wren carries the box to the table (held over Wren's head, or the carry pose from Chapter 1). Then SEE: Jessa gets up off the bench, walks to the table, and takes the Earth box in both hands. `b1_int_jessa_earth`:
   - "Jessa: I'm having Earth. My dad played Earth."
   - "Hattie: I know he did. Sit by Sim."
   - If the player also took Earth, add first (`b1_int_jessa_same`): "Hattie: There's two Earth boxes, Tanner. Nobody's fighting over it."
5. SEE: Hattie points Wren to the chair opposite Teo (5,4). `b1_int_pair`:
   - "Hattie: Calder, you're with Teo. He's played three times, so he thinks he's an expert."
   - "Teo: I've read the rules, too. All of them. There's a lot more than people think."
   - "Hattie: Play the cards, Teo, not the rules."
6. **Battle:** the tutorial duel against Teo (`b1_int_teo`). Wren plays the picked box; Teo plays a practice box (TCG's pick, below) at the lowest AI. Hattie teaches from her chair: one bark per trigger, the first time it happens (`teach`, as built for Chapter 3 in #156):

| Trigger | Key | Line |
|---|---|---|
| first turn | `b1_int_teach_turn` | "Hattie: Three Energy a turn. Leave some and it keeps, up to three. Nobody ever leaves any." |
| first creature | `b1_int_teach_creature` | "Hattie: It's only just arrived, so it can't attack this turn. Unless the card says Haste. Teo, stop reaching." |
| first attack | `b1_int_teach_attack` | "Hattie: Send it at him. If he's nothing to block with, it comes straight off his life." |
| first enemy attack | `b1_int_teach_hit` | "Hattie: Block it with a creature or take it off your life. And damage stays on a creature till something heals it." |
| first charge | `b1_int_teach_charge` | "Hattie: Plain cards leave charge behind, the colour of their element. Save it. That's what the big ones cost." |
| Manifest castable | `b1_int_teach_manifest` | "Hattie: That's a Manifest. Enough charge and you can call it, once a game. Make it count." |

7. Result.
   - Win (`b1_int_teo_win`):
     - "Teo: You weren't supposed to win the first one. It says so somewhere."
     - "Hattie: It doesn't."
   - Lose (`b1_int_teo_lose`):
     - "Teo: Don't worry. I lost my first one. And my second. That's how you learn the rules."
     - "Hattie: Again tomorrow, then."
8. SEE: Hattie takes a stub of chalk and writes on the lid of Wren's box; a close-up shows the lid with "CALDER" chalked across it. `b1_int_class_close`:
   - "Hattie: Boxes stay here. Your names are on them now."
   - "Hattie: Same time tomorrow. And the night after. All winter, if you want it."
   - "Hattie: Out. Mind the ice on the steps."
9. SEE: fade. (I2 follows.)

**Must have:** the element is picked by taking a box, with Hattie's line about how it plays; Jessa takes Earth for her father; the duel teaches the core rules in Hattie's voice; Wren's name chalked on the lid.
**Needs:** a step that sets the element and deck mid-story; a table prop with five boxes, one gone each time a box is taken (Wren's and Jessa's); a close-up of the chalked lid (a card-style image, like the spent card's close-up); `teach` barks on this trainer.
**Point:** the player chose who Wren is at the table where the town decided never to be helpless again.

### I2. The first card (cutscene)

**Where:** Calder Mill, inside, night. *Ask:* two small beds against a wall (Wren's and Bea's), or a curtained corner of the room for them. One candle.
**Time card:** "A year after the fire."
**Sound:** the wheel through the wall, slow at night. No music, or the melody alone on one instrument (Music's call).
**On stage:** Wren sitting up in bed, holding a card. Bea asleep in the other bed. Dad on the end of Wren's bed, sleeves down, a folded paper in his hand.

**Beats:**
1. SEE: a close-up of the card in Wren's hands: the first of Mads's nine, one of the picked element's five Starter basics (TCG's pick per element). New, sharp corners, nothing like the spent one. `b1_int_card`:
   - "The parcel came this afternoon, the day the fair would have been. String, brown paper, and one card."
   - "The note says: Hattie wrote and told me which box you picked. Good. One a year. M."
2. SEE: Wren looks up at Dad. `b1_int_bed`:
   - "Wren: Dad. What do hunters actually do?"
   - "Dad: Mostly? Walk. Out to some farm in the rain, because something's got into the hens."
   - "Dad: Then they beat it. They don't kill it. They draw off what's making it wild, and it goes home."
   - "Wren: Like the lady did with the stag."
   - "Dad: Like that. Mostly smaller."
   - "Dad: They go where the board sends them. The board doesn't care if it's your birthday, or harvest, or snowing."
   - "Dad: And they don't get rich. Ask Hattie what her knee cost, and what she got for it."
   - "Wren: Mads is one."
   - "Dad: Mads is one."
3. SEE: Dad turns his head to the window. Hold two seconds. Nobody speaks. `b1_int_bed2`:
   - "Dad: So were Hob and Ilse."
   - "Wren: I'm going to be one."
   - SEE: a beat. Dad doesn't look round at once.
   - "Dad: I know."
4. SEE: Dad takes the card, props it on the windowsill where Wren can see it from the pillow, and pinches the candle out. Dark, with the window's light. `b1_int_bed3`:
   - "Wren: Tell the dam one."
   - "Dad: Another night. It's a long one."
5. SEE: hold on the card on the sill in the moonlight. Fade.

**Must have:** the card arrives after the pick and says so; Dad's answer in his own short words (walking, not killing, the board, no money, the dead); "I know."; the dam story deferred (a plant for Edda Calder, Synopsis thread).
**Needs:** the beds or a corner; a candle out (the room darkens); the card's close-up per element.
**Cut from the game:** nothing.
**Point:** being a hunter is work and walking and sometimes dying, and Dad has already accepted that Wren will go.

### I3. Hattie's map (cutscene, then player control)

**Where:** the branch hall, a winter evening. *Ask:* a map of Aster painted on the hall's back wall (or a big painted cloth hung there; about 4-10, 1), with the Hearthvale in the middle and the five nations round it. Hattie stands at it with a pointer stick. The class on the bench and at the table.
**Time card:** "Five winters on."
**Sound:** the stove; the same indoor arrangement as I1.
**On stage:** Hattie at the map (7,2), facing down, the stick in her hand (she leans on it a little). Teo (15) at the table with a slate, writing. Jessa (13) at the table, arms folded. Sim (14) on the bench. Wren at the table.

**Beats** (`b1_int_map`):
1. SEE: Hattie raps the map with the stick on the Ford.
   - "Hattie: Where are we?"
   - "Sim: The Ford."
   - "Hattie: Bigger."
   - "Jessa: The Hearthvale."
   - "Hattie: Farmland and market towns. Nobody's capital and everybody's road."
   - "Hattie: Which means every army marches through it, and none of them stays to help."
2. SEE: the stick moves round the map, one nation per line (the camera can stay on the room).
   - "Hattie: Round us, five nations, and each one leans to an element. Their wilds do, and so do their hunters."
   - "Hattie: Fire's the Pyrrhen Dominion. Cindergate's an army with a city attached."
   - "Hattie: Water's the Tidewater League. Saltmere. They'll sell you anything there, protection included."
   - "Hattie: Earth's Holdfast. Deepgate's a whole city inside a mountain, and the king decides who gets through the gate."
   - "Hattie: Wind's Skyreach. Highcourt's on islands up in the sky, and the princes there buy hunters like racehorses."
   - "Hattie: Lightning's the Stormcourt of Vol. Thunderhold. Priests. Don't argue theology with them."
3. SEE: Teo puts up his hand, and keeps it up.
   - "Teo: Which one does the Covenant belong to?"
   - "Hattie: None of them. That's the point of it."
4. SEE: Hattie taps the badge on her coat (the Steel token).
   - "Hattie: Tin, Copper, Iron, Steel, Silver, Gold, Adamant. Then the Seven, at the top. You start at Tin. Everyone does."
   - "Hattie: You work your home hall till you make Copper. Then the Covenant posts you away."
   - "Hattie: Hall to hall, realm to realm, a season or two each. That's the Circuit."
   - "Jessa: Why send people away when they're needed at home?"
   - "Hattie: So no king can send you where he likes. When Holdfast shuts its gates, a hunter from Saltmere still walks through."
   - "Hattie: You come home at Silver, if you come home. By then you belong to nobody."
5. SEE: a pause. Teo looks round the hall: the empty pegs by the door where hunters' coats would hang.
   - "Teo: How many hunters work out of this hall now?"
   - "Hattie: Count them."
   - SEE: nobody moves. Hold a second and a half.
   - "Hattie: That's why you're here. Look at the map. I'll be asking."
6. Control.

**Player:** free in the hall. The map is six pokes (one per region; *ask:* six poke tiles along the painted wall). The door is closed until the map has been looked at, at least the Hearthvale.

| Region | Key | Line |
|---|---|---|
| The Hearthvale | `b1_int_map_hearth` | "The Hearthvale, painted green, with the Brindle down the middle in blue. Someone's left a thumbprint where the Ford is." |
| Pyrrhen Dominion | `b1_int_map_fire` | "The Pyrrhen Dominion. Cindergate is a little red tower with a flag on it. The flag's been painted over twice." |
| Tidewater League | `b1_int_map_water` | "The Tidewater League. Saltmere sits on the coast in a knot of blue canals. Every river on the map ends up there." |
| Holdfast | `b1_int_map_earth` | "Holdfast. Grey mountains, and a gate drawn in the side of one. Deepgate. You'd have to knock." |
| Skyreach | `b1_int_map_wind` | "Skyreach. The painter ran out of wall and drew islands floating off the top. Highcourt's the biggest." |
| The Stormcourt of Vol | `b1_int_map_lightning` | "The Stormcourt of Vol. Thunderhold, under a painted thundercloud. Somebody's given the cloud a small cross face." |

- Talk: Teo (`b1_int_teo_map`): "Teo: I've copied it all down. I'm doing the trials at seventeen. Hattie says I'll pass if I stop thinking." Jessa (`b1_int_jessa_map`): "Jessa: Five winters and you've never beaten me once. Fancy trying?" (no duel; talk only, *or* an optional rematch if Game Dev wants a practice fight here, TCG's call). Hattie (`b1_int_hattie_map`): "Hattie: I'll be asking you where Cindergate is, Calder. Get it wrong and you're sweeping."
- Leaving by the door ends the scene: fade.

**Must have:** the Hearthvale is everyone's road; five nations, each with an element; the Covenant belongs to none of them; the ranks and the Circuit; "Count them."
**Needs:** a map on the hall wall with six poke tiles; empty coat pegs by the door (a prop; one line if poked: `b1_int_pegs`: "Pegs by the door for hunters' coats. Eight of them. Hattie's is the only one with anything on it.").
**Point:** the world is big, the Covenant stands outside its politics on purpose, and the Ford has nobody.

### I4. The Seven (cutscene)

**Where:** the square, by Hesk's tally post (67,61), a summer market day. Stalls up. Afternoon light.
**Time card:** "Two summers later."
**Sound:** the market (Music's market ambience, #150); the Brindle Ford market arrangement quietly under it.
**On stage:** the carter on the seat of his cart (65,62) with a printed news sheet. Hesk at his tally post (67,61) with chalk. The washer by the well (70,61). Pruett leaning on the cart's wheel (66,63). Tilly, 6, at Hesk's elbow. Wren (15) comes across the square from the north gate lane with a flour sack, and stops near the well to listen (control is taken at 69,62).

**Beats** (`b1_int_seven`):
1. SEE: the camera settles on the group. The carter shakes the news sheet flat.
   - "Carter: Says here Gorran Stoneheart walked up the Kettle Pass and held a rockslide off a whole caravan. Three days, he held it."
   - "Pruett: Held it with what?"
   - "Carter: Doesn't say. He's the Holdfast one. Earth, I'd think."
   - "Washer: What else?"
   - "Carter: Neris Saltwind turned a storm off Saltmere harbour. And the League's paying the Covenant a fortune for it."
   - "Pruett: Course they are. Nobody turns a storm for free."
2. SEE: Tilly tugs Hesk's sleeve. He bends down.
   - "Tilly: Who's the Seven?"
   - "Hesk: Strongest hunters there are, Tilly. Seven chairs, right at the top of the Covenant."
   - "Hesk: When one of them dies or quits, the other six vote who gets the chair. That's the only way on."
   - "Tilly: Is the lady one?"
   - "Hesk: First of them. Seraphine."
3. SEE: the washer turns and points with her chin up the square, to where the fire was.
   - "Washer: She saved this town."
   - "Pruett: Half of it. Half of it was ash by the time she came."
   - SEE: everyone looks at Pruett. Hold a second.
   - "Washer: Mind your mouth, Pruett."
   - "Pruett: I'm only saying. Seven of them for the whole world. Ask how many could find the Ford on a map."
   - "Carter: Says here the Skyreach princes have been bidding for Aeris Calloway again. Like a horse fair."
   - "Pruett: There you are, then."
4. SEE: Hesk turns to his post and chalks one stroke. `b1_int_seven_end`:
   - "Hesk: Four this year. That's one more than last."
   - "She came to the mill first. She knelt in the reeds and held your wrists till they stopped shaking. You don't say so. You never do."
5. SEE: Wren hitches the flour sack and walks on toward the landing. Fade to white.
6. Then Chapter 1's card ("Chapter 1 / Spring") and its opening, as now. *Change:* the narration after the card says "Spring, ten years after the fire." in place of "Ten years later." (`b1_ch1_open`; it's Game Dev's line in the warp today, so he decides where it lives).

**Must have:** what the Seven are, said simply to a child; two of the Seven by name with something they did; the League selling protection and the princes buying hunters; Seraphine loved, and one person who isn't sure; Hesk's tally starting small (Chapter 2 has thirty-one).
**Needs:** a printed news sheet prop on the cart (or just the carter holding paper); the market stalls up.
**Point:** the Seven are legends far above the Ford, the nations try to buy them, and the town's gratitude to Seraphine has a crack in it.

---

## Asks

**Game Dev**
1. Play the interlude between Prologue P9 and Chapter 1 (the warp at the end of `b1_pro_dawn`'s last scene goes to I1, and I4 ends on Chapter 1's card).
2. Move the element pick from the setup screen to I1: a step that sets the element and the starting deck, and the setup screen shows only "Who is Wren?". `b1_pick_deck` is retired once that's built.
3. The Prologue battle (`b1_stag`) needs a fixed deck, since the element isn't picked yet (TCG's pick, below). It's unwinnable, so any deck that looks like a seven-year-old's will do.
4. Mads's first card (I2) is one of the picked element's five Starter basics; the nine in the tin are unchanged.
5. The props and pokes listed under each scene's Needs: the class table and boxes, the chalked lid close-up, the beds, the wall map with six pokes, the coat pegs, the news sheet.
6. Restage under the keys above, quoting my lines and marking your own `// draft`, as in the restage loop. I'll then move the words into story data.

**TCG Design**
1. Teo's practice box for the tutorial (the lowest AI level; it should be a duel a new player usually wins), and whether Wren's box is that element's Starter deck or its hall deck (my suggestion: the Starter deck, so the cards the player learns on are the ones Mads sends).
2. The Prologue's fixed deck for the Stag battle.
3. Chapter 3's teaching: with the core rules taught in I1, Jessa's duels in the meadow become a refresher plus the next layer. Suggestion: Duel 1 keeps one reminder (damage stays on creatures) and adds the first Reaction; Duel 2 adds Overcharge if the deck has it. The lines are mine once you pick the triggers.
4. Mads's first card per element (one of the five basics).

**Music:** an indoor, small arrangement for the hall at night (I1, I3); the melody alone for I2, if it suits.

## Book 1 prose

The interlude is drafted here first, as the sheets were. Its prose (`story/book1/00b-the-years-between.md`) comes with the second draft from the designer's notes.
