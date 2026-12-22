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
