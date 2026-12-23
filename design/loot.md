# Loot-card ladder: Prologue to Act II

Owner: TCG Design (which card, what it teaches). Story: names, legends and where the chest sits. Balance: numbers. Game Dev: chests and rewards in `rpg/`.
Status: **Proposal for Story and the designer** (2026-12-19). Built on the decisions in `design/progression.md`: basic cards come from card binders (the Card Shop until 2026-12-23), **Manifests are treasure** (chests, quests, story duels), and the card pool is frozen, so every loot card here is an **existing kept Manifest**. No new cards.

## The pool

Each element keeps 8 Manifests: its 4 Starter Manifests, which the player owns with the Starter set, and **4 more that can only be found**. Those 20 found Manifests (4 per element) are the whole loot pool for mono play. Confluence Manifests come later, as each confluence's unlock set (Act III and on).

A loot card passes the loot test in `progression.md`: it rewards a kind of card the Starter has few of, it's clearly better built around than dropped in, it teaches a new skill, and it has a story.

## The ladder

| Where (act, place) | How it's found | Card (current name) | Charge | What it asks you to build | Skill it teaches |
|---|---|---|---|---|---|
| Prologue, Brindle Ford (chained chest) | Named chest (exists: `pro_chained`) | Tidecaller Shaman (basic) | — | Nothing yet: a first taste of a chest reveal | Opening a chest; Build around it |
| **Act I, Weir Vault** | Vault reward after the Sluicewarden | **Slackwater, the Weir Serpent** | 3 Water | A Water deck with 6-10 Reactions that holds Energy back | Banking Energy and the Reaction window |
| Act I, Greyapple Orchard | Contract reward after the Cinder Mother | Blaze Covenant (`fire_blaze_covenant`) | 2 Fire | Fire with many cheap spells instead of creatures | Spells as your engine |
| Act II-1, Saltmere: Bellwater Vault | Vault reward | Leviathan of the Abyss (Story's Tolling Kraken) | 5 Water | Control: freeze, bounce and Drain to outlast | Tempo: winning the turn after a wipe |
| Act II-1, Lowmere (drowned town) | Named chest | Tide Sovereign Neris | 4 Water | A Reaction deck that draws (pairs with Slackwater) | Card advantage from the Reaction window |
| Act II-2, Deepmoot: Root Vault | Vault reward | Ancient Colossus (Story's Rootbound Colossus) | 4 Earth | Stonewall: walls, Vigilant and Fortify | Patience: when not to attack |
| Act II-2, deep roads | Quest reward (protecting Tamsin) | Throne of Mountains | 3 Earth | Wide Earth boards that a +2/+2 aura multiplies | Going wide versus going tall |
| Act II-3, Highcourt: Galewright Vault | Vault reward | Sky Sovereign Zephyra (was Roc of the Storm) | 5 Wind | A deck of fliers that all grow with it | Going wide in the air |
| Act II-3, the tournament | Tournament prize | Cloud Palace | 2 Wind | Many cheap creatures that all fly | Evasion as a plan, not a keyword |

That's 9 loot moments for Acts I-II (8 Manifests and the Prologue's basic). It leaves 12 found Manifests for Act III and on, including Typhoon Serpent, Bedrock Avatar, Earthbinder Gorr, Roc of the Storm, Phoenix of the Gale and all of Lightning (Tamsin's Act IV).

## Why these picks

- **Slackwater first.** It already passes the loot test: 47% dropped into a Starter, 84% in a deck rebuilt around Reactions (`progression.md`).
- **Each vault card is a found Manifest whose play already fits Story's concept.** Leviathan's freeze-all plus Drain is the control payoff the Tolling Kraken was meant to be. Ancient Colossus is the patient wall. Zephyra makes every other flier bigger (it replaced Roc of the Storm on 2026-12-22, see below). Story can rename each to its vault name; the rules text stays, because the pool is frozen. The original concepts (a trigger on enemy casts, "if you didn't attack", replaying creatures) need new engine rules. They stay on file for when the pool reopens.
- **Each act's second find points the same way as its vault card, or one step aside.** Neris pairs with Slackwater, and Throne with Colossus. So a player who rebuilt once is rewarded for going deeper, and a player on another element still gets a reason to try one.
- **Charge costs climb gently** (2-5) through Act II. The 6-charge bombs (Typhoon Serpent, Bedrock Avatar) wait for Act III, when battles run longer at Silver.

## Asks

- **Story:** names and legends (keep or rename the four vault cards), and where each chest or reward sits. The Lowmere chest and the tournament prize are suggestions.
- **Balance:** a loot-test sim for each pick, like Slackwater's: the Starter unchanged, the card dropped in, and a deck rebuilt around it. Each should give little dropped in and a clear jump rebuilt.
- **Game Dev:** chests with these card ids when Act I and II maps land. The confluence unlock sets are in `confluence-sets.md` (wired by Game Dev).

## Loot-test results (2026-12-22)

Balance ran the first test (`tools/loottest.js`, 120 games a cell). TCG followed up at 400 games a cell on the two that failed.

| Card | Starter | Swapped in | Rebuilt without | Rebuilt with | Verdict |
|---|---|---|---|---|---|
| Blaze Covenant, AI as it is | 37 | 34 | 64 | 59 | The AI casts it in 10% of rebuilt games |
| Blaze Covenant, AI made to cast it when affordable | 37 | 30 | 65 | **81** | **Keep.** Passes; the AI undervalues it |
| Sky Sovereign Zephyra | 82 | 80 | 50 | 61 | **Replaces the Roc** (Balance's Roc run: 80 / 87 / 57 / 61) |

- Zephyra adds 11 points to the rebuilt deck and nothing dropped in, which is the shape we want. That run used the old Wind Starter; the retest below replaces it.
- **Blaze Covenant is pinned (#124):** 1 damage to the enemy and 1 life per spell, 2 charge, listed in `MANI_PIN` in `cards/catalog.js`, so EF changes no longer rewrite it. Balance's rerun with the pinned text: 37 / 32 / 68 / 81, still a pass. The other Act I-II loot Manifests are pinned the same way; Balance changes them only by hand, with a loot test.
- Volcano God also passed (37 / 54 / 67 / 82) but it's a 6-charge showpiece, too big for Act I. Keep it for later.
- Bonfire Totem, Eternal Phoenix and Phoenix of the Gale failed.
- Leviathan and Ancient Colossus stay: strong anywhere is fine for a vault reward.

### Zephyra retest on the tuned Wind Starter (2026-12-22)

AI level 3 against the ten mono common decks, 800 games a cell (about +/-3 points). Balance's first rebuild (the Starter fliers plus Flock Leader, Gullcaller, Updraft Swarm and Kestrel Rider) failed at 34 / 36 because it's too slow to reach 5 charge.

| Starter | Swapped in | Rebuilt without | Rebuilt with |
|---|---|---|---|
| 58 | 61 | 81 | **89** (cast in 74% of games) |

- **The rebuild (x2 each):** Gust Sprite, Gale Rider, Wind Wraith, Cirrus Dancer, Wind Wanderer, Featherblade Duelist, Gust Knight, Skyline Falcon, Gust of Wind, Eye of the Gale. Manifests: the Wind Starter's four, with Zephyra in place of Sovereign of Gales (they compete for the same 5 charge).
- **Why it works:** cheap bounce buys turns, Wind Wanderer, Cirrus Dancer and Eye of the Gale give Energy to play more cards, so 5 charge arrives in time. The lesson for the player: tempo first, then the big flier.
- **Verdict: passes.** It adds little dropped in and 8 points in the rebuilt deck. Most of the jump from 58 comes from the better basics, so the deck is a goal to buy towards, not a gift from the card alone.
- The list was the best of eight tried at 200-240 games; the table is a separate, fresh run. A second list with Starter tempo cards gained only 3 points (74 to 77).
