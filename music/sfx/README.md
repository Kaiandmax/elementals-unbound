# Sound effects

Synthesized card-game sound effects (no samples), in `sfx.js`. Loudness trims are generated into `levels.js` by `node music/tools/sfx-check.js --levels`. Both files load through `../tracks/order.json`, so `build.py` already splices them into the game.

```js
Music.sfx("hit");                       // returns its length in seconds
Music.sfx("card-play", { el: "fire" }); // el: an element or confluence key; card-play, spell-cast and charge take its mode
Music.sfx("attack", { pan: -0.4 });     // pan -1..1: left for the player's side, right for the enemy's, if wanted
Music.setSfxVolume(0.8);                // separate from Music.setVolume (the "sound off" toggle should set both)
```

The same effect asked for more than three times within 80 ms plays only three times, so a sweeper hitting eight creatures sounds like a hit, not a wall. In the `chip` finish the effects use square and triangle waves to match the music. In the `orchestral` finish (the default, used whenever the orchestral score is on) the pitched blips in card plays, charge, heal, buff, reveal and the deck builder become plucked harp (triangle-wave notes) or celesta (sine-wave notes); `ui-move`, `ui-select`, `ui-back`, `ui-error`, `spell-cast`, `turn-start` and `turn-enemy` have their own orchestral recipes (celesta tick, two harp notes up or down, low pizzicato, harp glissando, celesta and low harp fifth for the turns), and the combat impacts `hit`, `hit-face`, `destroy` and `manifest` get orchestral weight (a timpani stroke with a cello stab; low timpani with a celli-and-basses sforzando sagging a semitone; a falling low harp over a cello slide and a soft timpani; a timpani roll under a cymbal swell into the full low strings and a harp sweep in the element's mode), tuned to the main theme's scale; and every effect except the ambience beds goes through one short hall (0.9 s, about −13 dB wet) per output so it sits in the score's room. The returned length doesn't include the ~0.35 s hall tail.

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

### Book 1 scene sounds and ambience (story/book1/scenes/)

Scene sheets ask for sounds as scene steps. One-shots play with `Music.sfx(id)`; loops (marked ⟳) with `Music.loopSfx(id, {vel})` until `Music.stopSfx(id, {fade})` (`fade: 0` cuts dead, e.g. the bell stopping mid-ring; `Music.stopSfx()` stops every loop, e.g. on a map change). One loop per id; calling `loopSfx` again for a running id only changes its `vel`. Loops go through the effects volume.

| Id | Where (scene sheet) |
|---|---|
| `bell-alarm` ⟳ | the gate bell, P3 until the meadow in P5 (stop with `fade: 0`) |
| `bell-hand` | Hattie's warning bell and dusk bell, Ch 5 |
| `duel-start` | each duel's start on the duelling ground, Ch 7 |
| `crash` | the hall roof offscreen (P6), the porch beam (P3) |
| `door-bang` | Tilly running in, Ch 1 P3 |
| `pen-scratch` | Teo writing a name, one per letter (Ch 2); Bea's pen |
| `chalk` | the bracket on the chalkboard, Ch 6 |
| `door-creak` | a door swung open: doors along the street in Ch 5 P1b, the inn door in Ch 6 P3b (peaks at -14) |
| `cup-down` | a cup set down on the inn table, Ch 6 P3b (peaks at -16) |
| `cockerel` | a cockerel across town at dawn, Ch 5 P1 (peaks at -15: distant) |
| `mill-wheel` ⟳ | the wheel, close and steady: P6-P8, Ch 1, Ch 2 supper, Ch 9 mill |
| `mill-wheel-fast` ⟳ | after the sluice job in Ch 1 (swap from `mill-wheel`) |
| `mill-wheel-slow` ⟳ | at night with the sluice down, Ch 6 |
| `fire-crackle` ⟳ | the town burning, P5-P6 |
| `crowd` ⟳ | the fair, the examiner's arrival (Ch 4), the duelling ground (Ch 7-9); lower `vel` for a hush |
| `river` ⟳ | the river by the meadow and the square at night |
| `millstones` ⟳ | the stones grinding while the Ch 1 chores run (inside the mill; under `mill-wheel`/`mill-wheel-fast`): a low rumble that swells once a turn |
| `market` ⟳ | Brindle Ford square by day, Ch 2 (brighter than `crowd`, with a stall-holder's call and a cart) |
| `smithy` ⟳ | the smithy's hammer across the square, Ch 2 (pair with `market`) |
| `kettle` ⟳ | a kettle simmering: the branch hall, Ch 2 P3; Dad at the hearth, Ch 7 |
| `birdsong` ⟳ | the meadow in the morning, Ch 3 (with `river` and a faint `mill-wheel`, low `vel`) |
| `hearth` ⟳ | a small fire in the hearth: the inn, Ch 6 P3b (with `river` at low `vel` when the door swings) |
| `feet-rush` ⟳ | many feet running: the hopefuls' rush to the gate, Ch 5 P1b |
| `larks` ⟳ | skylarks over the wild fields, Ch 5 |
| `stove` ⟳ | an iron stove going, muffled roar and the iron ticking: the branch hall on winter evenings, interlude I1 and I3 |
| `winter-wind` ⟳ | winter wind outside the walls, a gust and a thin whistle: the hall, interlude I1 (low `vel` once the door is shut) |

Ambience beds peak at -20 dBFS (under the music); scene one-shots at -9 (the crash -6, pen and chalk -16).

Checks: `node music/tools/sfx-check.js` renders every effect (and every element variant) in both finishes and flags any peak above -3 dBFS or below -20 dBFS, tails that don't die away, and NaN samples. Target peaks: interface -15 dBFS, cards -11, combat -8, Manifest -5, turns -13, scene -9, ambience -20 (loops skip the tail check, since each pass overlaps the next). The music sits near -16 dBFS RMS with peaks around -2, so impacts land just under it.
