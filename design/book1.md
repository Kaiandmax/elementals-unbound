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

### Balance pre-check with the Quake Starter (2026-12-23, `m-1798003313445-balance`)

Player AI level 3 on each hall deck, 300 games a cell. Mouse, beetle and reed sprite 100% for everyone. Hedge wild: fire 89, water 75, earth 98, wind 86, lightning 83 (turns 2.7-2.9; earth 4.4, **water 6.6**). Farm wild: fire 90, water 85, earth 88, **wind 40**, lightning 74.

- **Kept as written.** Water stalls against walls with `water_tide` whatever the wild's life; a Water player only meets the hedge wild by choice (the reed sprite is theirs). Wind's 40% at the farm is the optional off-element risk (the mouse is theirs). Both match the design: easy own-element wild, harder optional ones.
- If playtests show Water players picking the hedge and stalling, the fix is the Water hall deck, not the wild.
