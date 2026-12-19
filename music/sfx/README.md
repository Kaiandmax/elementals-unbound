# Sound effects

Synthesized card-game sound effects (no samples), in `sfx.js`. Loudness trims are generated into `levels.js` by `node music/tools/sfx-check.js --levels`. Both files load through `../tracks/order.json`, so `build.py` already splices them into the game.

```js
Music.sfx("hit");                       // returns its length in seconds
Music.sfx("card-play", { el: "fire" }); // el: an element or confluence key; card-play, spell-cast and charge take its mode
Music.sfx("attack", { pan: -0.4 });     // pan -1..1: left for the player's side, right for the enemy's, if wanted
Music.setSfxVolume(0.8);                // separate from Music.setVolume (the "sound off" toggle should set both)
```

The same effect asked for more than three times within 80 ms plays only three times, so a sweeper hitting eight creatures sounds like a hit, not a wall. In the `chip` finish the effects use square and triangle waves to match the music.

## Ids and where they go (suggestions for Game Dev)

| Id | When | Suggested hook |
|---|---|---|
| `ui-move` | Cursor moves between options | menu and list navigation |
| `ui-select` | Confirm | buttons, Enter |
| `ui-back` | Cancel or close | Esc, back buttons |
| `ui-error` | Can't do that (not enough Energy, deck rule broken) | rejected plays, deck problems |
| `deck-add` / `deck-remove` | Card into or out of a deck | deck builder |
| `deck-save` | Deck saved | deck builder Save; `rpgDeckUse` |
| `card-draw` | A card drawn | draw step |
| `card-play` | A creature or aura played (`el` = the card's element) | play from hand |
| `spell-cast` | A spell or reaction (`el`) | spell and reaction resolution |
| `card-reveal` | A card turned face up: loot, drops, the shop | chest and drop reveals (the `sting-card` music cue can play with it) |
| `charge` | Charge gained (`el`) | charge going up |
| `manifest` | A Manifest arrives | `castManifest`, alongside the `sting-manifest` music cue |
| `attack` | A creature attacks | attack declared |
| `hit` | Damage to a creature | `fxNote("dmg", creature…)` |
| `hit-face` | Damage to a player | `fxNote("dmg", life…)` |
| `block` | A blocker steps in | block assigned |
| `barrier` | A Barrier breaks | the "Barrier" `fxNote` |
| `destroy` | A creature dies | creature to the grave |
| `heal` | Life or health restored | `fxNote("heal", …)`, mend |
| `buff` | A creature grows stronger | buffs, Fortify |
| `freeze` | Frozen | `fxNote("frz", …)` |
| `bounce` | A creature returned to hand | the "Returned" `fxNote` |
| `turn-start` / `turn-enemy` | A turn begins | turn start |

Checks: `node music/tools/sfx-check.js` renders every effect (and every element variant) in both finishes and flags any peak above -3 dBFS or below -20 dBFS, tails that don't die away, and NaN samples. Target peaks: interface -15 dBFS, cards -11, combat -8, Manifest -5, turns -13. The music sits near -16 dBFS RMS with peaks around -2, so impacts land just under it.
