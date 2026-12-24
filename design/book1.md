# Book 1: decks and cards

Owner: TCG Design. Status: **Proposal** (2026-12-22). Numbers are Balance's; names are Story's.

## Pell's final deck: `fire_academy` (Academy Issue)

In `cards/decks.js`, tier `story`, so it stays out of roaming rosters and the archetype rebuild in `catalog.js`. Existing cards only.

- **Basics (x2 each):** Ember Whelp, Scorchborn Duelist, Embercloak Assassin, Ashborn Phoenix, Hellfire Berserker, Flamewing Dragon, Solar Flare Drake, Inferno Champion, Chain of Flame, Blaze of Insight.
- **Manifests:** Volcano God, Eternal Phoenix, Pyre Phoenix, Combustion Burst.
- **Plan:** almost everything has Haste, so each turn's play attacks at once. The 4-cost elites give 2 charge each, which leads to the phoenixes and Volcano God.
- **What it asks of Wren:** keep blockers back and answer on Pell's turn. Racing it loses.

Pell at AI level 5 against the five unchanged Starters (played at level 4 unless noted):

| Pell's deck | Life change | Games | Pell wins | Wind Starter only |
|---|---|---|---|---|
| fire_academy | 0 | 400 | 94% | 75% |
| fire_academy | 0, Starters at level 5 | 200 | 93% | 75% |
| fire_academy | -4 | 200 | 80% | 60% |
| fire_academy | -7 | 200 | 64% | 35% |
| fire_swarm (placeholder) | 0 | 400 | 73% | 10% |

The 200-game rows are about +/-6 points overall, and +/-15 for one Starter. **Set by Balance: life change -6.** With the retuned Starters, players at AI level 3 win about 29% (510 games). The AI stands in for a player here, so a playtest decides. The spread between Starters (Wind easiest, Water hardest) is the known Starter balance problem.

## Mads's nine (confirmed by Story, 2026-12-22)

One set per element, matching the element picked at the start: **the 4 Starter Manifests plus 5 basics**. With the 5 remaining Starter basics (the cards Wren saved and traded for) they make the normal Starter deck, so Book 1's balance doesn't move. Mads's nine are the deck's plan; the rest is what Wren built round them.

| Element | Five basics from Mads | Four Manifests |
|---|---|---|
| Fire | Cinder Hound, Pyre Dancer, Magma Golem, Kindling Hearth, Fireball | the Fire Starter's four |
| Water | Riverbank Sage, Whirlpool Mage, Leviathan Calf, Healing Spring, Undertow | the Water Starter's four |
| Earth | Stonecaller, Geode Burrower, Ironbark Treant, Granite Behemoth, Mountain's Patience | the Earth Starter's four |
| Wind | Skyward Scout, Featherfall Hawk, Wind Dancer, Storm Roc, Sky Temple | the Wind Starter's four |
| Lightning | Volt Runner, Thunderclap Adept, Galvanic Golem, Overclock, Tesla Coil | the Lightning Starter's four |

This year's card ("off a wild in the Saltmere canals. It bites") can be any creature in the set.

## Chapter 5, day one: the field wilds and the hall deck (2026-12-22)

Answers Story's `m-1797982775133-story` for `story/book1/scenes/05-day-one.md`. Existing cards only (the pool is frozen). Wild names are Story's; numbers are Balance's.

### The wilds

One wild per element, so every player can earn a first card of their own element (the only kind that fits their deck in the bracket), while the reed sprite stays the obvious first try.

**Essence, not bindings** (designer, 2026-12-23, `d-1798007484333`): the win draws the wild's essence into the hall's jar and the wild goes free. Fresh essence from one wild keeps its shape, so that night Sowerby binds each jar into that wild's card (`06-the-draw.md` P0): the wild's own shape or the trick it used on you. The five cards below are unchanged; only how they arrive changed. (Below, "first card" means the card a wild's jar becomes.)

| Where (scene sheet) | Wild (Story names it) | Battle: deck, AI level, life change | First card (from its essence) | Why this card |
|---|---|---|---|---|
| Near fields by the gate (60-68, 68-74) | a field mouse | `wind_starter`, L1, -6 | `wind_swift_courier` (Swift Courier, 2/1 Haste) | the wild itself: small and fast |
| East fields (Coll, 83,71) | a beetle (Coll brings one's essence back) | `lightning_starter`, L1, -6 | `lightning_shock_reflex` (Shock Reflex, reaction: 2 damage to an attacker) | the trick: it bites the hand that grabs it |
| Reeds by the Brindle (69,74) | reed sprite (`b1_reed`, as now) | `water_starter`, L1, -5 | `water_deflect` (Deflect, as now) | the trick it used to duck a blow; the story's first card |
| West hedgerows (48-56, 74-82) | a hedge wild (`b1_hedge`, the one that hurt Ada) | `earth_starter`, **L2**, -5 | `earth_stone_sentry` (Stone Sentry, 0/2 Wall, hurts the enemy when it blocks) | the wild itself: prickly, sits in the way |
| Pruett's Farm and beyond (54-72 x 86-94) | the tougher wild | `fire_pyro`, **L2**, -3 | `fire_backdraft` (Backdraft, **uncommon** reaction: 3 damage to an attacker, draw a card) | the better card, and the exact answer to Pell's Haste deck in the final |

- All five first cards are mono commons (Backdraft uncommon) outside the Starter sets, so each is new to every player.
- A wild's essence fills the jar the first time it's beaten; the card comes at Sowerby's counter that night. Beating more than one is allowed; Hattie needs one jar.
- The Fire card is the far one. That's on purpose: Pell (Fire) is out there at noon, and Backdraft is the card that beats him.

Sim (player AI level 3, 40 games per row; the hall decks below are the "common" kit):

| Wild | Starter kit wins | Common kit wins | Turns |
|---|---|---|---|
| mouse | 100% | 100% | 2.9 |
| beetle | 100% | 100% | 2.5 |
| reed sprite | 100% | 100% | 3.1 |
| hedge wild | 85% | 95% | 3.5 |
| farm wild | 78% | 76% | 3.7 |

Easy near the gate, a real fight in the hedges, a risk at the farm; all under 4 turns a side.

### The hall deck

**Yes, day one uses a hall deck.** It makes the day-one card the first card that is truly Wren's, and the bracket's return to Mads's nine is a felt power step: the core moment (find a card, build round it) in miniature. Pell winning with a hall deck shows how good he is.

- One hall deck **per element**, and Wren gets the one of the element picked at the start, so the only open-map day still plays like the player's element. The crate holds all five; the narration can say "the same tired hall decks".
- Hall decks are the mono common decks, which are no stronger than the Starters against these wilds: Fire `fire_swarm`, Water `water_tide`, Earth `earth_roots`, Wind `wind_flock`, Lightning `lightning_spark` (`earth_wall` is Jessa's own deck later, so the hall's Earth deck is the other one).
- The same hall deck is Chapter 3's duel 1 ("Here. Hall deck. It's terrible.").
- **Engine need (Game Dev):** a battle or a flag window that sets the player's deck (for example a trainer field `myDeck: "hall"` that picks `<element>` from the table above), used from `b1_rules` until `b1_bound` (the flag name stays, per Story's sheet).
- In the bracket (Chapter 6 on) Wren plays their own deck again; the day-one card of Wren's element can go in it.

### Chapter 3 teaching triggers

Story's five suit the two duels: first turn (Energy 3 a turn, bank up to 3), first creature (it can't attack this turn unless it has Haste), first attack, first charge, Manifest castable. One addition if there's room: **the first time the enemy attacks** (blocking, and damage staying on creatures until healed, the rule new players miss most).

**As built (#156, confirmed 2026-12-23):** a trainer field `teach:{ turn, creature, attack, hit, charge, manifest }`, one bark per trigger the first time it happens. Duel 1 uses turn, creature, attack, hit (the enemy attack); Duel 2 uses charge and manifest. Later candidates if a chapter needs them: first Reaction you can play, first Overcharge.

**Superseded 2026-12-24 by the interlude** (below): Duel 1 now uses `hit` only, Duel 2 `overcharge` and `reaction`; the six core triggers are Hattie's in I1.

### Balance pre-check with the Quake Starter (2026-12-23, `m-1798003313445-balance`)

Player AI level 3 on each hall deck, 300 games a cell. Mouse, beetle and reed sprite 100% for everyone. Hedge wild: fire 89, water 75, earth 98, wind 86, lightning 83 (turns 2.7-2.9; earth 4.4, **water 6.6**). Farm wild: fire 90, water 85, earth 88, **wind 40**, lightning 74.

- **Kept as written.** Water stalls against walls with `water_tide` whatever the wild's life; a Water player only meets the hedge wild by choice (the reed sprite is theirs). Wind's 40% at the farm is the optional off-element risk (the mouse is theirs). Both match the design: easy own-element wild, harder optional ones.
- If playtests show Water players picking the hedge and stalling, the fix is the Water hall deck, not the wild.

## Interlude (I1-I2): the practice boxes, Teo, the Stag, Mads's first card (2026-12-24)

Answers Story's `m-1798100004951-story` and `m-1798101900002-story` for `story/book1/scenes/00b-the-years-between.md`. Existing cards and decks only. Numbers are Balance's to confirm.

### Wren's box is the element's hall deck

The five practice boxes in I1 hold the **hall decks** (the table under Chapter 5), not the Starters.

- **One box all the way through.** Chapter 5's "the one with your element on the lid" is the box Hattie chalked CALDER on in I1. If I1 used the Starter, the same box would hold a different list in Chapter 5.
- **Mads's cards stay a gift.** The Starter is Mads's nine plus the five basics Wren saved for. Learning on it at seven would hand the player the deck ten years before Mads finishes sending it, and the Chapter 1 tin would hold nothing new. Hall deck in the classroom and on day one, own deck in the bracket: the power step is felt twice.
- **Simpler cards for a first game.** The hall decks have no Overcharge, few Reactions, and almost no Ignite or Chain. The Starters carry all of those. At the lowest AI level, both seats random, the hall decks win 36-86% where the Starters win 17-60% (same opponents).
- **Engine:** the tutorial trainer uses `myDeck:"hall"`, as day one does (#186). The step that sets the element in I1 sets the element (and so which hall deck and which Mads set); the Starter collection still arrives with the Chapter 1 tin.

### Teo's practice box: `water_tide`, AI level 1, life change 0

Teo's own box, already in front of him when Wren comes in (not one of the five on the table, so taking a box never clashes with his). Water fits his line ("Earth is the best, or Water", and Jessa takes Earth), and it is the gentlest opponent: big Drain blockers, no Haste, no burn, so a new player is never rushed and always has something to attack into. AI level 1 plays random cards, attacks at random and never uses Reactions.

Sim, 40 games per element, hall deck vs `water_tide` L1:

| Player stands in as | Player wins | Turns a side | Charge | Manifest castable | Teo attacks (`hit`) |
|---|---|---|---|---|---|
| AI level 2 | 100% (every element) | 3.9 | 100% | 100% | 67% |
| AI level 1 (random play) | 42% (Lightning 8, Earth 68) | 9.2 | 100% | 100% | 99% |

A human who has heard Hattie's lines plays far better than random, so the player should win nearly always; the game is long enough for all six teaching barks to fire (`hit` is the one that may not: Teo sometimes never attacks). Other boxes tried: `earth_roots` (shorter, 3.6 turns, but Earth is Jessa's moment), `fire_swarm` (Teo's hasty tokens attack on turn 1, too harsh), `wind_flock` (flyers can't be blocked, which contradicts Hattie's "block it or take it" line). If Balance prefers a shorter game, life change -3 gives 3.4 turns.

### The Prologue's fixed deck: `wind_starter`

The Stag battle (`b1_stag`) comes before any lesson, so the player plays it on a fixed deck: the **Wind Starter**. Mads's spent card was a finch, so the deck Wren holds up is a flock of small birds. The element pick comes later, in I1, and the Stag battle changes nothing about it. Held rate (survive 3 Stag turns, `fire_fury` L2, +10 life, 80 games): 81% at player AI level 3 (today's tuning, ~79% across Starters, stays the same), 30% at random play. The story goes on either way (`lossOk`). Water would be easier to hold for a player who knows no rules (46% random, 95% at L3), but the finch is the point of the scene.

- **Engine:** a trainer field that fixes the player's deck to a deck id, e.g. `myDeck:"wind_starter"` (today `myDeck` only takes `"hall"`).

### Mads's first card (I2), one per element

A creature (something a child can hold up and look at), cheap enough to play early, and the element in one card:

| Element | First card | Why |
|---|---|---|
| Fire | Pyre Dancer | a dancer made of fire; not Cinder Hound, given what the hounds did at the fair |
| Water | Riverbank Sage | a patient teacher that draws you a card |
| Earth | Stonecaller | small and sturdy, and the charge it gives is how Earth gets big |
| Wind | Featherfall Hawk | a bird that bites when it lands, the finch's replacement |
| Lightning | Volt Runner | quick, cheap, attacks at once |

All five are in Mads's nine (table above), so the tin is unchanged.

### Hattie's element lines (I1): checked

All five describe the element correctly (against the identities in `design/elements.md`). Two small notes for Story, both optional:

- **Water**'s second line says how it wins slowly but not what beats it. The identity's weakness is flyers and fast attackers before it settles, e.g. "It doesn't win quickly, and a fast deck can beat it before it settles. Given time, it wears the other side down."
- **Wind**'s weakness can include spells that hit every creature at once (Earth Quake in the Earth Starter does exactly that), e.g. "A deck built to stop flyers, or a spell that hits all of them at once, will knock them out of the sky."

### Chapter 3 becomes the next layer

With all six core barks in I1 (Hattie), Jessa's meadow duels refresh one rule and add the next layer:

- **Duel 1** (`b1_jessa1`, hall deck): `hit` only, the reminder that damage stays on creatures. No Reaction here: the Fire and Wind hall decks have none.
- **Duel 2** (`b1_jessa2`, Wren's own deck, Mads's nine): two new triggers.
  - `overcharge`: the first time, on your own turn, you hold an Overcharge card you can play and have the charge to pay its Overcharge. Every Starter has Overcharge (Pyre Dancer, Fireball, Tidal Insight, Rockslide, Cyclone Kick, Static Bolt). Fires in 45-85% of games (player L3, 80 games per element).
  - `reaction`: the first time you hold a Reaction you could play right now. Fires for Water nearly always, Lightning 45%, Fire and Wind ~20% (their Reactions are attack pumps used in your own combat), never for Earth (the Earth Starter has no Reaction). A bonus line: when it doesn't come up, nothing is lost.
- **Engine (Game Dev):** add `reaction` and `overcharge` to `teach`, checked like the others (one bark, the first time). Duel 1's `turn`, `creature` and `attack` keys are dropped.
