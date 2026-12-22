# Loot-card ladder: Prologue to Act II

Owner: TCG Design (which card, what it teaches). Story: names, legends and where the chest sits. Balance: numbers. Game Dev: chests and rewards in `rpg/`.
Status: **Proposal for Story and the designer** (2026-12-19). Built on the decisions in `design/progression.md`: basic cards come from the Card Shop, **Manifests are treasure** (chests, quests, story duels), and the card pool is frozen, so every loot card here is an **existing kept Manifest**. No new cards.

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
| Act II-3, Highcourt: Galewright Vault | Vault reward | Roc of the Storm (Story's Windlord's Roc) | 4 Wind | Fast Airborne pressure with a Haste finisher | Racing: pressure before the enemy stabilises |
| Act II-3, the tournament | Tournament prize | Cloud Palace | 2 Wind | Many cheap creatures that all fly | Evasion as a plan, not a keyword |

That's 9 loot moments for Acts I-II (8 Manifests and the Prologue's basic). It leaves 12 found Manifests for Act III and on, including Typhoon Serpent, Bedrock Avatar, Earthbinder Gorr, Zephyra, Phoenix of the Gale and all of Lightning (Tamsin's Act IV).

## Why these picks

- **Slackwater first.** It already passes the loot test: 47% dropped into a Starter, 84% in a deck rebuilt around Reactions (`progression.md`).
- **Each vault card is a found Manifest whose play already fits Story's concept.** Leviathan's freeze-all plus Drain is the control payoff the Tolling Kraken was meant to be. Ancient Colossus is the patient wall. Roc of the Storm is a flying Haste threat. Story can rename each to its vault name; the rules text stays, because the pool is frozen. The original concepts (a trigger on enemy casts, "if you didn't attack", replaying creatures) need new engine rules. They stay on file for when the pool reopens.
- **Each act's second find points the same way as its vault card, or one step aside.** Neris pairs with Slackwater, and Throne with Colossus. So a player who rebuilt once is rewarded for going deeper, and a player on another element still gets a reason to try one.
- **Charge costs climb gently** (2-5) through Act II. The 6-charge bombs (Typhoon Serpent, Bedrock Avatar) wait for Act III, when battles run longer at Silver.

## Asks

- **Story:** names and legends (keep or rename the four vault cards), and where each chest or reward sits. The Lowmere chest and the tournament prize are suggestions.
- **Balance:** a loot-test sim for each pick, like Slackwater's: the Starter unchanged, the card dropped in, and a deck rebuilt around it. Each should give little dropped in and a clear jump rebuilt.
- **Game Dev:** chests with these card ids when Act I and II maps land. The Act III confluence unlock sets come in a separate list.

## Confluence unlock sets (designer, 2026-12-19)

Each confluence keeps 5 Manifests. When the player beats that confluence's first boss or contract, they get its **unlock set**: the 4 Manifests its **common prebuilt deck** uses, so the starting confluence deck is buildable on the spot. The 5th is treasure, placed in a chest or quest in that confluence's regions (Story picks where).

**Rule for Game Dev:** unlock set = `DECK_BY_ID[<common deck of the confluence>].manifests` (the `tier:"common"` deck with that `el`); chest card = the confluence's other kept Manifest. This stays correct if Balance re-picks the common deck's Manifests. All 20 are checked: each common deck uses exactly 4 kept Manifests of its own confluence.

| Confluence | Unlock set (its common deck's 4 Manifests) | Found in a chest or quest |
|---|---|---|
| Volcano | Eruptive Vent, Ashen Sovereign, Magma Spout, Mountain's Wrath Incarnate | Eternal Caldera |
| Wildfire | Crown of Wildfire, Firewhirl Elemental, Flamewind Shrine, Drake Squadron | Firestorm Phoenix |
| Plasma | Unbound Reactor, Martyr of the Core, Burning Battery, Sunforged Titan | Plasma Apotheosis |
| Steam | Library of Mists, Thermal Djinn, Fog Colossus, Leviathan of Steam | Steam Engine Prime |
| Swamp | Bottomless Bog, Fen Necromancer, Carrion Marsh, Rotting Colossus | Swamp Lich King |
| Ice | Icebound Library, The Long Winter, Shattering Gale, Sovereign of Rime | Frost Reaper |
| Storm | Eternal Thunderhead, Thunder Oracle, Static Pool, Stormheart Leviathan | Archon of Storms |
| Sand | Sandstorm Sphinx, Erosion Spirit, Titan of Dust, Dune Shrine | The Endless Desert |
| Metal | Eternal Forge Works, Steel Gladiator, Magnetic Duel, Adamant Colossus | Adamantine Sovereign |
| Tempest | Banner of the Tempest, Skybreaker, Storm Banner, Eternal Tempest | Storm Lord Ascendant |
| Geyser | Endless Wellspring, Spring Behemoth, Avatar of Renewal, Sacred Hot Spring |  |
| Mirage | Veil of Mirages, Dreameater, Master of Mirrors, Illusory Djinn |  |
| Aurora | Aurora Engine, Crown of the Sky, Aurora Ascendant, Lightfall Shrine |  |
| Ash | Ashen Throne, Cinder Roost, Undying Pyre, Ember Rockslide |  |
| Forge | Eternal Furnace, Brass Colossus, Machina Ex Fulgur, Blacksmith's Altar |  |
| Solar | Undying Sun, Sky Burner, Dawn Emperor, Solar Lance |  |
| Glacier | Bulwark of the North, Glacial Behemoth, Eternal Glacier, Rampart Shrine |  |
| Quicksilver | Philosopher's Engine, Mercurial Titan, Living Quicksilver, Flux Engine |  |
| Hurricane | Endless Cyclone, Hurricane Djinn, Lord of the Maelstrom, Storm Spiral |  |
| Glass | Cathedral of Glass, Prism Golem, Living Prism, Glass Garden |  |
