# Book 1, Interlude: The Years Between (scene sheet)

*Story, 2026-12-24. For Game Dev, with asks for TCG Design. Designer's request (live chat, 24 Dec): "some scenes in between the fire and chapter 1 where we had Wren attend some classes for becoming a hunter", with a tutorial battle teaching a few of the core rules, and snippets of the world (geography, how the guild works, the playstyles of the elements, other context) told in a natural way: some in the classroom, one about what being a hunter means told by Dad at bedtime, one overheard about the Seven Exalted. Then: "It would be great to let the player pick their starting element as part of the scene for this initial tutorial." Format: `README.md`. Shared needs are listed once in `00-prologue.md`.*

*v2, same day, from the designer's notes on v1: keep the name **the Seven Exalted**; make the world-building clear, even through Dad, who is normally short on words; no clipped one-line replies (v1's "Count them." and the like). Every line below has been rewritten to that brief: people explain things fully, in plain words, the way they would to a child or a class.*

*v3, same day: the designer wants Wren to have **their own voice and answer people**, with **small dialogue options that only change the next reply or two**. Only a few choices in the book carry real weight (Ada in Chapter 5, Jessa in Chapter 7). See "Wren's voice" below; every scene now has Wren talking and one to three small choices.*

Four short scenes across the ten years, played between Prologue P9 and Chapter 1. Each opens on a time card. Together they run about 15 minutes and contain one battle.

| # | When | Wren's age | Where | Kind | What the player learns |
|---|---|---|---|---|---|
| I1 | The winter after the fire | 7 | the branch hall | staged, walk, **choice**, duel | why the Ford has no hunters; what a deck is; how each element plays; **the player picks the element**; the core rules, in a tutorial duel against Teo |
| I2 | A year after the fire | 8 | Calder Mill, Wren's bed | staged | wilds, essence and raging; drawing essence off, never killing; binders and where cards come from; the Covenant, its halls, the board and ranks; the cost |
| I3 | Five winters on | 13 | the branch hall | staged, walk | the Hearthvale; the five nations, their elements, capitals and rulers; the Covenant answers to no crown; ranks for hunters and wilds; the Seven Exalted; the Circuit and why it exists |
| I4 | Market day, two summers later | 15 | the square, at Hesk's tally | staged | who the Seven Exalted are and how a seat is filled; three of them by name and deed; the nations buying their help; Seraphine loved, with one doubter |

**Why the class happens.** The Ford lost its working hunters in the fire, and Hollin's Cross lends one only now and then (world fact, #162). Hattie, a retired Steel with a bad knee, can't take the fields herself. So that winter she opens the hall in the evenings to any child in town who wants to learn. She keeps teaching every winter. The four Tins in Chapter 9 are, in the end, her class.

**What this changes elsewhere** (asks at the end of this sheet):
- **The element pick moves out of the setup screen** into I1. The setup screen keeps only "Who is Wren?" (look and pronouns).
- **The Prologue battle** (`stag_mill`) can't use the player's element any more, because it isn't picked yet. Wren is seven and holds one spent card, and the battle is unwinnable, so a fixed deck works.
- **Mads's cards follow the pick.** The first one arrives on the anniversary of the fire (I2), after the pick, and its note says Hattie wrote and told him which box Wren chose. Nine anniversaries (Wren 8 to 16) make the nine cards in Chapter 1's tin.
- **Chapter 3's duels stop being the first lesson.** Jessa's in-battle lines become a refresher plus the next layer (TCG's call, below). Wren and Jessa have been classmates since they were seven, which makes the Chapter 7 break hurt more.
- **Teo was in the class.** Chapter 2's "Wren Calder. I know. I have to ask." now has ten years behind it.
- **"The one with your element on the lid"** (Chapter 5's hall decks) pays off I1: Wren's practice box has had their name chalked on it since they were seven.

## Wren's voice

Wren is earnest, quick, curious, and too proud of small wins (Synopsis). At seven Wren asks questions; at thirteen and fifteen Wren has opinions and says them. Wren answers when spoken to, and asks the questions the player is wondering about, so the world-building comes out as conversation instead of lectures.

**Small choices.** Written as `choose` steps (the format of `b1_ch5_hedge`): three options, each a line Wren says (one may be staying quiet), each followed by a reply of a line or two that fits it, then the scene carries on the same way for all three. They change words, not the plot. A few set a flavour flag (named below) that a later line may nod to; nothing locks or unlocks.

- **Wren's lines follow the picked pronouns** and avoid needing them: Wren speaks in the first person, and others use "Calder" or the `{son|daughter|child}` token.
- **Labels are what Wren says**, in full. The reply follows straight after; Wren's line isn't printed twice.
- **The weighty choices stay rare.** In Book 1 they are still the two in the chapter plan: help Ada or not (Chapter 5), go after Jessa or let her be (Chapter 7).

## Cast

| Who | Scenes | Notes |
|---|---|---|
| Wren | all | 7, 8, 13, 15. Child sprite in I1-I2 (the Prologue's); grown sprite from I3 (or the child sprite in I3 if there's no in-between size) |
| Hattie Brask | I1, I3 | branch master, retired Steel, bad knee. Blunt and loud, but a good teacher: she explains properly and makes the children answer |
| Teo | I1, I3 | 9 in I1, 15 in I3. Fussy, has read the rule card, "has played three times". He'll fail the trials at 17 and 18 (Chapter 2) |
| Jessa Tanner | I1, I3 | 7 in I1, a few months after her father died. Takes the Earth box because Hob played Earth. 13 in I3: the best card player in the room |
| Sim Pruett | I1, I3 | 8, then 14. Says the obvious answer first |
| Two small children | I1 | fill the bench; they don't speak |
| Dad | I2 | sleeves down: it's bedtime, not work. He says more tonight than he usually says in a week, because it matters |
| Bea | I2 | 4, asleep in the other bed |
| Hesk, the washer, Pruett, a carter | I4 | the Chapter 2 and 3 townsfolk, eight years younger |
| Tilly | I4 | 6. Asks the questions the player needs asked |

---

### I1. Hattie's class (cutscene, then player control, choice, battle)

**Where:** the branch hall (`hall_ford`), a winter evening. Lamps lit, the stove going, snow on the window. *Ask:* a long table in the middle of the room (about 5-9, 5) with five closed card boxes on it, each lid painted with its element's colour and sign. The bench along the bottom wall.
**Time card:** "The winter after the fire."
**Sound:** the stove ticking; wind outside. No music for the first beats, then a quiet indoor arrangement of the Brindle Ford theme (Music's call).
**On stage:** Hattie in a chair at the head of the table (7,4), facing down. Teo already at the table (5,6), sitting very straight. Jessa on the bench (6,8), apart from the others. Sim and two small children on the bench (8,8 / 9,8 / 10,8). Wren comes in at the door.

**Beats:**
1. SEE: Wren in the doorway, snow on their shoulders. Everyone turns to look, then away.
2. SEE: Hattie gets up, crosses to the stove to warm her hands and comes back, slowly, favouring one leg, then sits with care. `b1_int_class_open`:
   - "Hattie: Shut the door behind you, Calder, you're letting the snow in. Sit wherever there's room."
   - **Choice** (`b1_int_class_door`):
     - "Sorry. I ran all the way here." → "Hattie: I can see that. You're dripping all over my floor. Stand by the stove for a minute, then sit."
     - "Is this where you learn to be a hunter?" → "Hattie: It's where you start, if you're willing to work at it. Sit down and we'll soon find out."
     - (Shut the door and sit down.) → "Hattie: Good. At least one of you can come into a room without a fuss."
   - "Hattie: Right. Every one of you was in this town on the night of the fair, so I won't tell you what happened. You saw it."
   - "Hattie: The Ford had three hunters that night. Ilse and Hob died in the square, and Mads will never walk properly again."
   - "Hattie: Hollin's Cross will lend us a hunter when they can spare one, and that won't be often. So this town has to look after itself."
   - "Hattie: I can't go out into the fields on this knee any more. But I can teach, and every one of you is old enough to learn."
   - SEE: she looks at Wren.
   - "Hattie: Wren Calder stood in front of that Stag holding a spent card, and that took nerve.", "Hattie: Next time, whoever stands there will know how to use one."
   - **Choice** (`b1_int_class_stag`):
     - "I'd do it again." (sets `b1_int_bold`) → "Hattie: I believe you would. That's exactly why you're going to learn what the cards do first."
     - "I didn't know what else to do." → "Hattie: Nobody did that night, Calder, grown hunters included. By the spring, you will."
     - "It didn't do anything, though. The card was spent." → "Hattie: It kept you standing there long enough for help to come. Next time I want the card to do the work."
   - "Hattie: Hunters fight wilds with cards. Every card holds a little essence, the power a wild carries, bound into it by a card binder."
   - "Hattie: Every deck is built on one element: fire, water, earth, wind or lightning. Each one fights in its own way."
   - "Hattie: These five boxes are the hall's practice decks, one for each element. Look at the lids, listen to what I tell you, then pick one."
3. Control.

**Player:** walk round the table and look at the boxes. Each lid is a poke that plays Hattie's two lines on how that element plays, then asks whether to take it. Taking one ends the choosing.

| Box | Key | Hattie on it |
|---|---|---|
| Fire (red, a flame) | `b1_int_box_fire` | "Hattie: Fire hits hard and fast: burning spells, and creatures that can attack the turn they arrive. The idea is to finish it quickly." / "Hattie: The trouble is it spends everything early. If the other side is still standing after a few turns, a fire deck runs short." |
| Water (blue, a wave) | `b1_int_box_water` | "Hattie: Water is patient. It freezes creatures in place, sends them back to the hand, and answers on the other player's turn." / "Hattie: It doesn't win quickly. It wears the other side down, so a fast deck that hits it before it settles is its worst enemy." |
| Earth (brown, a mountain) | `b1_int_box_earth` | "Hattie: Earth is slow to start, but its creatures are the biggest you'll see, and they keep growing. It has walls to hide behind, too." / "Hattie: What it hates is anything that flies over those walls, or freezes its big creatures before they get going." |
| Wind (pale green, a feather) | `b1_int_box_wind` | "Hattie: Wind fights from the air. Most of its creatures fly, so they're hard to block, and they can pull back to the hand and come again." / "Hattie: They're small and light, though. A deck built to stop flyers, or one spell that hits them all at once, knocks them down." |
| Lightning (yellow, a fork) | `b1_int_box_lightning` | "Hattie: Lightning is cheap and quick: small spells one after another, each setting up the next, with plenty of damage at the end." / "Hattie: Play it well and it's over before the other side has settled. Play it badly and you've run out of cards in three turns." |

- After each box: a `choose` of two: "Take this box" / "Look at the others". Taking it sets the player's element (*ask*: a step that sets the element and the starting deck, the way the setup screen does today), then beat 4.
- Pokes while choosing:
  - Teo (`b1_int_teo_wait`): "Teo: I've played three times now. Earth is the best, or Water. It depends who you're playing against, and what they've got."
  - Jessa (`b1_int_jessa_wait`): "Jessa's on the bench with her hands under her knees. She keeps looking at the brown box and then away from it."
  - The door (`b1_int_door`): "Hattie: Not yet, Calder. Pick a box first. That's what you walked through the snow for."
- Wren can't leave until a box is taken.

4. SEE: Wren carries the box to the table (the carry pose from Chapter 1, or the box over Wren's head). Then SEE: Jessa gets up off the bench, walks to the table, and takes the Earth box in both hands. `b1_int_jessa_earth`:
   - "Jessa: I'm having Earth. My dad always played Earth, and I want to learn it the way he did."
   - "Hattie: He'd be glad of that, Jessa. Go and sit by Sim, and keep the lid shut until I say."
   - If the player also took Earth, first (`b1_int_jessa_same`): "Hattie: Don't look like that, Tanner. There are two Earth boxes in this hall, so nobody has to fight over one."
5. SEE: Hattie points Wren to the chair opposite Teo (5,4). `b1_int_pair`:
   - "Hattie: Calder, you're across from Teo. He's played three games already, so he'll tell you he's an expert."
   - "Teo: I've read the whole rule card as well, both sides. There's a lot more on it than people think."
   - "Hattie: Then you can show Calder how a game goes, and I'll tell you both when you've got something wrong."
   - **Choice** (`b1_int_pair_wren`):
     - "Go easy on me, Teo." → "Teo: I'm not allowed to. Hattie says going easy teaches you nothing. I'll play properly, but I'll play slowly."
     - "I'm going to beat you." (sets `b1_int_bold`) → "Teo: Everyone says that before their first game. Then they find out about charge."
     - "What happens if I lose?" → "Teo: Nothing happens. You shuffle and play again. That's what practice decks are for."
6. **Battle:** the tutorial duel against Teo (`b1_int_teo`). Wren plays the picked box, which is that element's hall deck (`myDeck:"hall"`, the same box Chapter 5 hands out). Teo plays his own Water box (`water_tide`), already in front of him when Wren sits down, at AI level 1, life unchanged (TCG and Balance, #205: a new player wins nearly every game, about four turns a side). Hattie teaches from her chair: one bark per trigger, the first time it happens (`teach`, as built for Chapter 3 in #156):

| Trigger | Key | Line |
|---|---|---|
| first turn | `b1_int_teach_turn` | "Hattie: You get three Energy a turn to play cards with. Whatever you don't spend carries over, up to three more." |
| first creature | `b1_int_teach_creature` | "Hattie: A creature that's just come out can't attack until your next turn, unless the card says Haste. Teo, hands off." |
| first attack | `b1_int_teach_attack` | "Hattie: Now send it at him. If he has nothing to block with, the damage comes straight off his life." |
| first enemy attack | `b1_int_teach_hit` | "Hattie: Block with one of your creatures or take it on your life. Damage stays on a creature until something heals it." |
| first charge | `b1_int_teach_charge` | "Hattie: Your plain cards leave charge behind, in the colour of their element. Save it: charge is what the big cards cost." |
| Manifest castable | `b1_int_teach_manifest` | "Hattie: That's a Manifest, the strongest kind of card. Once you've enough charge you can play it, but only once a game." |

7. Result.
   - Win (`b1_int_teo_win`):
     - "Wren: I won! Can we play again straight away? I want to try it a different way."
     - "Teo: You're not meant to win your first game. I'm almost sure it says that somewhere on the rule card."
     - "Hattie: It says nothing of the sort, Teo. Calder played well. Shake hands and set the cards out again."
   - Lose (`b1_int_teo_lose`):
     - "Wren: I nearly had you at the end. I know I did. I just ran out of cards."
     - "Teo: Don't feel bad. I lost my first game, and my second. Losing is how you find out what the rules really mean."
     - "Hattie: He's right, for once. Shake hands, and you can both have another go tomorrow night."
8. SEE: Hattie takes a stub of chalk and writes on the lid of Wren's box; a close-up shows the lid with "CALDER" chalked across it. `b1_int_class_close`:
   - "Hattie: The boxes live here in the hall, but each one has a name on it now, so it's yours to come back to."
   - "Hattie: Same time tomorrow, and every night after that until the thaw, for anyone who wants it."
   - "Hattie: Now go home, all of you, and mind the ice on the steps."
9. SEE: fade. (I2 follows.)

**Must have:** why the Ford has no hunters; what a deck is; the element picked by taking a box, after Hattie's two lines on how it plays; Jessa takes Earth for her father; the duel teaches the core rules in Hattie's voice; Wren's name chalked on the lid.
**Needs:** a step that sets the element and deck mid-story; a table prop with five boxes, one gone each time a box is taken; a close-up of the chalked lid; `teach` barks on this trainer.
**Point:** the player chose who Wren is at the table where the town decided never to be helpless again.

### I2. The first card (cutscene)

**Where:** Calder Mill, inside, night. *Ask:* two small beds against a wall (Wren's and Bea's), or a curtained corner of the room for them. One candle.
**Time card:** "A year after the fire."
**Sound:** the wheel through the wall, slow at night. No music, or the melody alone on one instrument (Music's call).
**On stage:** Wren sitting up in bed, holding a card. Bea asleep in the other bed. Dad on the end of Wren's bed, sleeves down, a folded paper in his hand.

**Beats:**
1. SEE: a close-up of the card in Wren's hands: the first of Mads's nine, one of the picked element's five Starter basics (TCG, #205): Fire **Pyre Dancer**, Water **Riverbank Sage**, Earth **Stonecaller**, Wind **Featherfall Hawk**, Lightning **Volt Runner**. New and sharp-cornered, nothing like the spent one. `b1_int_card`:
   - "The parcel came this afternoon, on the day the fair would have been. String, brown paper, and one new card."
   - "The note says: Hattie wrote and told me which box you picked. Good choice. I'll send you one of these every year. Mads."
2. SEE: Wren looks up at Dad. `b1_int_bed`:
   - "Wren: Dad, what do hunters actually do? When there isn't a fire, I mean."
   - "Dad: Small jobs, mostly. A wild gets into somebody's farm, or onto a road, or into a woodpile, and they send to the hall for help."
   - "Dad: Wilds are animals with too much of their element in them. A fox with fire in it, an eel full of river water, that kind of thing."
   - "Dad: Most of them are harmless. But if too much essence floods into one, it goes mad with it. Hunters call that raging."
   - "Dad: A raging wild will go through a fence or set a barn alight. That stag at the fair was raging worse than anything I've heard of."
   - **Choice** (`b1_int_bed_q`):
     - "The lady didn't kill the stag, though. It ran off into the trees." → (straight on to "That's the job.")
     - "Could more hunters have stopped it sooner?" → "Dad: Maybe, if we'd had more of them. We had three, and it was bigger than all three put together." / "Dad: The lady stopped it in the end, and she didn't kill it either. It ran off into the trees."
     - "Does it hurt the wild, when a hunter beats it?" → "Dad: Hattie says it's like a fever breaking. The animal's tired and sore afterwards, but it's itself again."
   - "Dad: That's the job. A hunter beats the wild with cards, draws the extra essence off into a jar, and lets the animal go home calm."
   - "Dad: Hunters never kill one. It's the oldest rule they have, and Hattie would throw anyone out of that hall for breaking it."
   - "Dad: The essence they bring back goes to a card binder, like old Sowerby at the hall.", "Dad: He binds it into new cards. That's where every card in a hunter's deck comes from."
   - "Dad: The hunters belong to a guild called the Covenant. There's a hall in every town big enough for a notice board, and ours is Hattie's."
   - "Dad: Jobs go up on the board, ranked from Tin at the bottom up through Gold and beyond. A hunter takes the jobs their rank allows."
   - "Dad: It's a lot of walking. Out to a farm in the rain, a fight, a long walk home. And nobody gets rich doing it."
   - **Choice** (`b1_int_bed_mads`):
     - "Mads is a hunter." → "Dad: He is, and a good one. He's out on the roads now, taking the work that nobody else wants or can manage."
     - "Is that why Mads went away? To find harder work?" → "Dad: Partly. He couldn't stay where Hob and Ilse died. So he goes where the work's hardest, and he's very good at it."
3. SEE: Dad turns his head to the window. Hold two seconds. `b1_int_bed2`:
   - "Dad: Hob and Ilse were hunters too. Sometimes the wild is bigger than anybody expected, and the hunter doesn't come home."
   - SEE: a beat. Wren sits up straighter.
   - **Choice** (`b1_int_bed_vow`):
     - "I'm still going to be one, Dad." → SEE: Dad doesn't look round at once. "Dad: I know you are. I've known since the morning after the fire. I wanted you to hear all of it from me first."
     - "Would you mind, if I became one?" → "Dad: I'd worry every day you were out there. But I wouldn't stop you, and I'd be proud of you at the same time."
4. SEE: Dad takes the card, props it on the windowsill where Wren can see it from the pillow, and pinches the candle out. Dark, with the window's light. `b1_int_bed3`:
   - "Wren: Will you tell me the dam story?"
   - "Dad: Not tonight. It's a long one, and you've Hattie's class tomorrow. Another night, I promise."
5. SEE: hold on the card on the sill in the moonlight. Fade.

**Must have:** the card arrives after the pick and says so; Dad explains wilds, essence and raging, drawing essence off and never killing, binders, the Covenant, its halls, the board and ranks, and the cost; "I've known since the morning after the fire"; the dam story deferred (a plant for Edda Calder, Synopsis thread).
**Needs:** the beds or a corner; a candle out (the room darkens); the card's close-up per element.
**Point:** the player understands what a hunter is and does, and that Dad has already accepted that Wren will go.

### I3. Hattie's map (cutscene, then player control)

**Where:** the branch hall, a winter evening. *Ask:* a map of Aster painted on the hall's back wall (or a big painted cloth hung there; about 4-10, 1), with the Hearthvale in the middle and the five nations round it. Hattie stands at it with a pointer stick. *Ask:* a row of coat pegs by the door, all empty but one.
**Time card:** "Five winters on."
**Sound:** the stove; the same indoor arrangement as I1.
**On stage:** Hattie at the map (7,2), facing down, leaning a little on the stick. Teo (15) at the table with a slate, writing. Jessa (13) at the table. Sim (14) on the bench. Wren at the table.

**Beats** (`b1_int_map`):
1. SEE: Hattie raps the map with the stick, on the Ford.
   - "Hattie: Before anyone touches a card tonight, I want to know who can tell me where we are on this map."
   - "Sim: That's easy. We're in Brindle Ford."
   - "Hattie: The Ford's the little dot under my stick, Sim, yes. I meant the land around it. Anyone else?"
   - "Jessa: The Hearthvale. All the green in the middle, along the river."
   - "Hattie: Good. The Hearthvale is farmland and market towns. It's nobody's capital, and every road between the nations runs through it."
   - "Hattie: So every army that marches anywhere marches through here, and not one of them has ever stayed to help us."
2. SEE: the stick moves round the map, one nation per line (the camera can stay on the room).
   - "Hattie: Around us are five nations. Every element turns up everywhere, but each nation has a home element, in its wilds and its hunters."
   - "Hattie: This is the Pyrrhen Dominion, fire country. Its seat is Cindergate, and it's ruled by a Regent with a very large army."
   - "Hattie: Here's the Tidewater League, water country. Saltmere is all canals and counting houses, and they'll sell you anything there."
   - "Hattie: This is the Kingdom of Holdfast, earth country. Deepgate is a city inside a mountain, and the king says who comes through its gates."
   - "Hattie: Up here is Skyreach, wind country. Highcourt sits on islands floating in the sky, and its princes compete to hire the best hunters."
   - "Hattie: And this is the Stormcourt of Vol, lightning country. Thunderhold is run by storm priests, so be polite about their god if you go."
3. SEE: Teo puts up his hand, and keeps it up until Hattie nods at him.
   - "Teo: So which of the five does the Covenant belong to?"
   - "Hattie: None of them, and that's on purpose. The Covenant has halls in every nation, but it takes orders from no king, regent or priest."
4. SEE: Hattie taps the badge on her coat (the Steel token).
   - "Hattie: Hunters are ranked: Tin, Copper, Iron, Steel, Silver, Gold and Adamant. I made Steel before this knee finished me."
   - "Hattie: Wilds are ranked the same way. A Tin hunter takes Tin jobs, and nobody with any sense sends a Tin after something Iron."
   - "Hattie: Above Adamant are the Seven Exalted, the seven strongest hunters alive. They lead the Covenant, and the world knows their names."
   - "Hattie: A new hunter starts at Tin and works out of their home hall until they make Copper. Then the Covenant posts them away."
   - "Hattie: They go from hall to hall, one nation after another, a season or two in each. That's called the Circuit."
   - "Jessa: Why send them away, though? Towns like ours need their hunters at home."
   - "Hattie: Because a hunter who's worked in every nation doesn't belong to any one of them, so no king can order them about."
   - "Hattie: When Holdfast shuts its gates, a hunter who's worked a season in Deepgate still gets let through. That's worth a great deal."
   - "Hattie: At Silver you come off the Circuit and choose a hall to call home. Most come back to where they started, if they can."
   - **Choice** (`b1_int_map_circuit`):
     - "So I'd have to leave the Ford too, for years?" → "Hattie: Every hunter does, Calder. The mill will still be here, and so will your dad. I'd bet on that wheel outlasting all of us."
     - "I'd go. I want to see every one of those places." (sets `b1_int_bold`) → "Hattie: You say that now. Wait till you're sleeping in a wet barn in Holdfast. But yes, it's worth seeing."
     - "Do the nations like that? Hunters they can't order about?" → "Hattie: They hate it, and they put up with it, because when a crowned wild comes down on them, the Covenant is who they send for."
5. SEE: Teo looks over at the coat pegs by the door. Hattie follows his look.
   - "Teo: How many hunters work out of this hall now, Hattie? Real ones, I mean. Not you."
   - "Hattie: None, Teo, not since the fire. Hollin's Cross lends us one in a bad winter, and the rest of the year it's me and the town wall."
   - "Hattie: That's why I teach you lot every winter. Some of you will sit the trials one day, and I'm hoping some of you will stay."
   - "Hattie: Now go and look at the map properly, all of you. I'll be asking questions before anyone goes home."
6. Control.

**Player:** free in the hall. The map is six pokes (one per region; *ask:* six poke tiles along the painted wall). The door is closed until the Hearthvale and at least two nations have been looked at.

| Region | Key | Line |
|---|---|---|
| The Hearthvale | `b1_int_map_hearth` | "The Hearthvale, painted green, with the Brindle down the middle in blue. Someone's left a floury thumbprint where the Ford is." |
| Pyrrhen Dominion | `b1_int_map_fire` | "The Pyrrhen Dominion: fire. Cindergate is painted as a red tower with a flag on it, and soldiers drawn all along the border." |
| Tidewater League | `b1_int_map_water` | "The Tidewater League: water. Saltmere sits on the coast in a knot of blue canals. Every river on the map ends up there." |
| Holdfast | `b1_int_map_earth` | "Holdfast: earth. Grey mountains, and a great gate drawn into the side of one. That's Deepgate, the city inside the rock." |
| Skyreach | `b1_int_map_wind` | "Skyreach: wind. The painter ran out of wall and drew islands floating off the top. Highcourt is the biggest of them." |
| The Stormcourt of Vol | `b1_int_map_lightning` | "The Stormcourt of Vol: lightning. Thunderhold sits under a painted thundercloud, with a temple spire poking up into it." |

- Coat pegs (`b1_int_pegs`): "Eight pegs by the door for hunters' coats. Hattie's is the only one with anything hanging on it."
- Talk:
  - Teo (`b1_int_teo_map`): "Teo: I've copied the whole map onto my slate. I'm sitting the trials at seventeen, and Hattie says I'll pass if I stop worrying."
  - Jessa (`b1_int_jessa_map`): "Jessa: Five winters, and you still haven't beaten me at cards. You can try again after the map, if you like."
  - Hattie (`b1_int_hattie_map`): "Hattie: Look properly, Calder. I'll be asking you something about that map before you go home, and wrong answers sweep the hall."
- **The question at the door** (`b1_int_quiz`): when Wren goes to leave, Hattie stops them.
  - "Hattie: Not so fast, Calder. Where's Cindergate, and who rules it?"
  - **Choice:**
    - "In the Pyrrhen Dominion. The Regent rules it, with his army." (sets `b1_int_quiz_right`) → "Hattie: Correct. You can go home without a broom tonight. Mind the steps."
    - "In the Tidewater League, by the canals?" → "Hattie: That's Saltmere you're thinking of. Cindergate is the Dominion's, and the Regent rules it. The broom's behind the door." SEE: Wren sweeps the hall floor (a short sweep pose, a few seconds).
    - "Somewhere with a lot of soldiers?" → "Hattie: That's half an answer. It's in the Pyrrhen Dominion, and the Regent rules it. Half a sweep, then: just the front step."
  - Then fade.

**Must have:** the Hearthvale is everyone's road and nobody's help; five nations, each with its element, capital and ruler; the Covenant answers to none of them; ranks for hunters and wilds; the Seven Exalted at the top; the Circuit and why; the Ford has no hunters of its own, and Hattie hopes her class will stay.
**Needs:** a map on the hall wall with six poke tiles; the coat pegs.
**Point:** the world is big and political, the Covenant stands outside its politics on purpose, and the Ford needs hunters of its own.

### I4. The Seven Exalted (cutscene)

**Where:** the square, by Hesk's tally post (67,61), a summer market day. Stalls up. Afternoon light.
**Time card:** "Two summers later."
**Sound:** the market (Music's market ambience, #150); the Brindle Ford market arrangement quietly under it.
**On stage:** the carter on the seat of his cart (65,62) with a printed news sheet. Hesk at his tally post (67,61) with chalk. The washer by the well (70,61). Pruett leaning on the cart's wheel (66,63). Tilly, 6, at Hesk's elbow. Wren (15) comes across the square from the north-gate lane carrying a flour sack, and stops near the well to listen (control is taken at 69,62).

**Beats** (`b1_int_seven`):
1. SEE: the camera settles on the group. The carter shakes the news sheet flat.
   - "Carter: News from Hollin's Cross. Gorran Stoneheart held back a rockslide on the Kettle Pass for three days, so a whole caravan got through."
   - "Pruett: Held back half a mountain with what, his bare hands?"
   - "Carter: With his cards. He's the Holdfast man among the Seven Exalted, and they say nobody alive plays earth like him."
   - "Washer: Is there anything else in it?"
   - "Carter: Neris Saltwind turned a storm away from Saltmere harbour, and the League is paying the Covenant a fortune for it."
   - "Pruett: Of course they are. Nobody in Saltmere does anything for free, and it seems the Exalted don't either."
2. SEE: Tilly tugs Hesk's sleeve. He bends down to her.
   - "Tilly: Hesk, who are the Seven Exalted? Everybody keeps talking about them."
   - "Hesk: They're the seven strongest hunters in the world, Tilly. They sit at the very top of the Covenant and decide what it does."
   - "Hesk: There are only ever seven. When one of them dies or steps down, the other six vote on which hunter takes the empty seat."
   - "Tilly: Is the lady who saved us one of them?"
   - "Hesk: She's the first of them: Seraphine Vael. People call her the Lantern, and you won't find a town with a bad word for her."
3. SEE: the washer turns and looks up the square, to where the fire was.
   - "Washer: And they shouldn't have one. She saved this town. I was standing by that well when the fire went out."
   - "Pruett: She saved half of it. The other half was already burning when she got here, and two of our hunters were dead."
   - SEE: everyone looks at Pruett. Hold a second.
   - "Washer: Keep your voice down saying things like that in this square, Pruett. People lost family here."
   - "Pruett: I lost a barn and half a flock. I'm only saying there are seven of them for the whole world, and we come a long way down the list."
   - **Choice** (`b1_int_seven_wren`): Wren is close enough to be heard.
     - "She came as fast as anyone could have. I was there." (sets `b1_int_defended`) → "Pruett: Maybe so, Calder. You were closer to it than I was. I'm only saying how it looked from my farm." / "Washer: There. Now leave it be, the pair of you."
     - "Pruett's got a point. Nobody's come to help since, either." → "Washer: Don't you start as well, Wren Calder. Your dad would have something to say about that." / "Pruett: The miller's {son|daughter|child} has more sense than most of this square."
     - (Keep listening.) → (no reply; the scene goes on.)
   - "Carter: It says here the Skyreach princes are bidding for Aeris Calloway again, as if he were a prize horse at a fair."
   - "Pruett: There, you see? Princes pay for them, the League pays for them, and a town like ours waits its turn."
4. SEE: Hesk turns to his post and chalks one stroke. `b1_int_seven_end`:
   - "Hesk: That's four sightings this year, one more than last year. I'll keep counting, and maybe somebody at the hall will read it."
   - "Seraphine came to the mill first. She knelt by the pond and held your wrists until they stopped shaking. You've never told anyone that."
5. SEE: Wren hitches the flour sack and walks on toward the landing. Fade to white.
6. Then Chapter 1's card ("Chapter 1 / Spring") and its opening, as now. *Change:* the narration after the card says "Spring, ten years after the fire." in place of "Ten years later." (Game Dev's line in the warp today, so he decides where it lives).

**Must have:** Wren's chance to speak up; what the Seven Exalted are and how a seat is filled, said plainly to a child; three of them by name, two with a deed; the League paying for their help and the princes bidding for them; Seraphine loved, and one person who isn't sure; Hesk's tally starting small (Chapter 2 has thirty-one).
**Needs:** a printed news sheet prop on the cart (or the carter holding paper); the market stalls up.
**Point:** the Seven Exalted are legends far above the Ford, the nations try to buy them, and the town's gratitude to Seraphine has a crack in it.

---

## Asks

**Game Dev**
1. Play the interlude between Prologue P9 and Chapter 1 (the warp at the end of the Prologue goes to I1, and I4 ends on Chapter 1's card).
2. Move the element pick from the setup screen to I1: a step that sets the element and the starting deck, and the setup screen shows only "Who is Wren?". `b1_pick_deck` is retired once that's built.
3. The Prologue battle (`b1_stag`) needs a fixed deck, since the element isn't picked yet: the Wind Starter (`wind_starter`, TCG #205; `myDeck` takes a deck id). It fits the spent card, a finch: Wren holds up a flock of small birds.
4. Mads's first card (I2) per element: Pyre Dancer, Riverbank Sage, Stonecaller, Featherfall Hawk, Volt Runner (TCG #205); the nine in the tin are unchanged. Taking a box sets the element and the hall deck only; the Starter collection still comes with Chapter 1's tin.
5. The props and pokes listed under each scene's Needs.
6. The small choices are ordinary `choose` steps (as in `b1_ch5_hedge`): each option's label is Wren's line, its `then` holds the reply, and the scene carries on the same afterwards. Flavour flags: `b1_int_bold`, `b1_int_quiz_right`, `b1_int_defended` (nothing reads them yet). One new pose: a short sweep for the wrong quiz answer (optional).
7. Restage under the keys above, quoting my lines and marking your own `// draft`, as in the restage loop. I'll then move the words into story data.

**TCG Design: answered (#205, `design/book1.md` "Interlude (I1-I2)")**
1. Wren's box is the element's **hall deck**, not the Starter (it's Chapter 5's box with the element on the lid; the Starter is Mads's nine plus Wren's five, so it stays the tin's payoff; hall decks are simpler). Teo: `water_tide`, AI level 1, life 0.
2. The Stag battle: the fixed Wind Starter.
3. Chapter 3: Duel 1 keeps only `hit`; Duel 2 adds `overcharge` and `reaction` (new triggers, Game Dev builds them). Lines in sheet 03 and `story/data/book1.js`.
4. Mads's first card as listed under I2.
5. Hattie's lines are right. Water's and Wind's second lines now name what beats them (TCG's two optional notes).

**Music:** an indoor, small arrangement for the hall at night (I1, I3); the melody alone for I2, if it suits.

## Book 1 prose

The interlude is drafted here first, as the sheets were. Its prose (`story/book1/00b-the-years-between.md`) comes with the second draft from the designer's notes.

## As built (Game Dev, #208, v0.176)

Accepted as built. Story's words are in `story/data/book1.js` (the interlude block at the end); his drafts are replaced and his steps are copied unchanged.

- **I1:** the table runs along row 6 (x 4-8, one box per tile), Hattie at its head (9,6), Teo below it (5,7), Wren's seat across from him (5,5), reached by a fade cut. The taken box leaves the table (no carry pose). If Wren took Earth, Jessa walks to Hattie for the second box (the Earth lid now mentions a second box on the shelf). "Sorry, I ran" sends Wren to the stove. Sim now speaks while choosing (`b1_int_sim_wait`: Teo says Earth is best).
- **I2:** Bea's bed 5,6, Wren's 7,6; Wren sits up behind the blanket; Dad stands between the beds, not on the end of Wren's. The sill is the window over 4,1.
- **I3:** the map covers x 4-10 of the back wall; the Hearthvale is two pokes. The pegs are at 12,1 (the door is in the bottom wall). Hattie steps aside to 11,2. Teo's raised hand and the badge tap are pauses. The quiz plays when Wren walks into the door. The sweep is Wren walking back and forth with dust.
- **I4:** Wren comes down the north lane to 69,63; carter 65,62 by his cart (64,63), Pruett 66,63, Hesk at the tally post (67,62), Tilly 68,62, the washer 70,62, three stalls. After the fade to white the Chapter 1 card says "Spring, ten years after the fire." and then "Morning at Calder Mill...". "Ten years later." is gone.
- Retired from story data now that Jessa's duels are rewired and the setup screen no longer picks the element: `b1_pick_deck`, `b1_teach1_turn/creature/attack`, `b1_teach2_charge/manifest`.
