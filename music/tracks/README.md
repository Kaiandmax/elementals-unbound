# Tracks

Every piece of music is a score in data, pushed onto `EU_TRACKS`. Load order is in `order.json` (then `../levels.js`, then `../player.js`).

| File | What |
|---|---|
| `elements.js` | `main` (title theme) and the five element themes: `fire`, `water`, `earth`, `wind`, `lightning` |
| `confluences.js` | The 10 dual and 10 triple confluence themes, braided from the element themes by a rule (top of the file) |
| `zones.js` | Backing music for each zone |
| `battles.js` | Important-battle themes (layered) and the stingers |
| `act1.js` | Music for the Act I demo: its places, bosses, scenes and stingers |
| `wilds.js` | Wilderness tracks for the open world's biomes |
| `book1.js` | New cues from Book 1's scene sheets (`story/book1/scenes/`): the fair, the attack, the Stag |
| `story.js` | Cues for Acts II-V from Story's outline (deaths, Highcourt tournament, Thunderhold cathedral and Vol, council hall, Founding Vault, loyalty fights) |

## Track ids

| Group | Ids |
|---|---|
| element | `main` `fire` `water` `earth` `wind` `lightning` |
| dual | `volcano` `wildfire` `plasma` `steam` `swamp` `ice` `storm` `sand` `metal` `tempest` |
| triple | `geyser` `mirage` `aurora` `ash` `forge` `solar` `glacier` `quicksilver` `hurricane` `glass` |
| zone | `brindle-ford` `hearthvale-roads` `saltmere` `deepmoot` `highcourt` `thunderhold` `cindergate` `borderlands` `vault` `camp` `branch-hall` `hollins-cross` `greyapple-orchard` `brindle-morning` `brindle-market` `brindle-night` `brindle-hearth` `wild-fields` `weir-vault` `thunderhold-cathedral` `council-hall` `founding-vault` `wild-hills` `wild-forest` `wild-moor` `wild-volcano` `wild-sky` `wild-reef` |
| scene | `seraphine` `cold-open` `homecoming` `mads` `dove` `fair` `attack` `brindle-full` `brindle-alone` `brindle-lullaby` |
| battle | `battle-wild` `battle-contract` `battle-rival` `battle-crowned` `battle-vexis` `battle-exalted` `battle-primordial` `battle-seraphine` `battle-gullet` `battle-cinder-mother` `battle-sluicewarden` `battle-tournament` `battle-davor` `battle-kes` `battle-vol` `battle-stag` `battle-jessa` |
| stinger | `sting-victory` `sting-defeat` `sting-card` `sting-rankup` `sting-exalted` `sting-pyrrhen` `sting-slackwater` `sting-hollow` `sting-manifest` `sting-phase` `sting-crown` `sting-crew-win` `sting-crew-lose` |

Element and confluence ids match the element keys used in `cards/` (`EL_LIFE`), so the game can pick a theme straight from a deck's element.

## Format

```js
T.push({
  id: "fire", name: "Fire", group: "element",          // group: element | dual | triple | zone | scene | battle | stinger
  desc: "One line for the Sound Room.",
  sound: "fire",                                      // instrumentation from palette.js; any field below overrides it
  tonic: "E3", mode: "phrygdom", bpm: 152, meter: 4,  // modes in palette.js; meter 3 or 4
  p1: {...}, p2: { style: "stabs", ... }, bass: { style: "octave", wave: "saw" },
  drums: "k.h.s.k.h.k.s.hh", drums2: "..h...h.",       // one bar; drums2 joins at high intensity
  pad: true, layered: true, once: false, leadOct: 0,
  sections: {
    A: { mel: "1:1 5:1 4:.5 3:.5 4:1 | 5:.5 6:.5 5:1 8:2", chords: "1 4" },
    B: { mel: "...", chords: "...", mode: "ionian" },   // a section can change mode
  },
  form: "AB",                                         // optional; defaults to the sections in order
});
```

- **Melody:** `degree:beats` tokens, bars split by `|`. Degrees are scale steps of the track's mode: 1 is the tonic, 8 the octave, 0 and below go under the tonic. `5#` / `5b` raise or lower a step. `r` is a rest. Beats can be fractions (`1/3` for triplets).
- **Chords:** one scale-degree root per bar; the engine builds the triad from the mode.
- **Layers** (`layered: true`): intensity below 1/3 plays drums, bass and pad; below 2/3 adds the harmony; above adds the lead and `drums2`.
- `node music/tools/lint.js` checks every bar adds up to the meter, chord counts match, notes stay in range, and every track compiles.
- `node music/tools/render-check.js --levels` re-measures loudness and rewrites `../levels.js` after adding or changing tracks.

## Using it in the game (Game Dev)

Load `palette.js`, `synth.js`, the files in `order.json` after those two (they include the orchestral score in `../orch/`), `levels.js` and `player.js`, then:

```js
Music.unlock();                    // on the first click / key / touch
Music.play("brindle-ford");        // loops, crossfades from the last track
Music.play("battle-wild"); Music.setIntensity(0.3);   // raise toward 1 as life drops
Music.stinger("sting-victory");    // one-shot over the music, ducks it
Music.setVolume(0.7); Music.setFinish("chip");   // "orchestral" (default), "enhanced", "chip"
Music.prepare(["battle-vexis"]);   // render an orchestral track ahead of time (before a boss scene, say)
```

The scores here are the melodies for both sounds: the orchestral versions (`../orch/`) play these same tunes, so a track's id is the same in every finish.

Suggested uses: zone tracks on entering a map; `battle-wild` for grass duels and `battle-contract` for trainers and contract targets (or the enemy element's theme with `setIntensity` for a per-element battle); the named battles for those story fights; element and confluence themes in the deck builder, the Forge and card reveals.

### Book 1 cue sheet (rpg/book1.js, the current demo)

Rows marked * need the cue patch for Game Dev (board m-1797954900001-music) before they play as written.

| Moment | Track |
|---|---|
| Intro cards | `cold-open` |
| The harvest fair; the Ford and Calder Mill day to day | `brindle-ford` |
| The bell, the attack, the reeds | `battle-crowned` (*from the bell, not from the end of the scene) |
| Dawn at the mill | `cold-open` |
| The Stag duel; how it ends | `battle-crowned`; `sting-exalted`* for either result |
| Seraphine arrives | `seraphine`* until Chapter 1 |
| Branch hall and inn | `branch-hall` or the map's own track |
| Jessa's practice duels; Tin wilds | `battle-contract`; `battle-wild` |
| The bracket in the square, Jessa and Coll | `battle-tournament`; Jessa's last turns `battle-jessa` |
| Pell, the final | `battle-rival` |
| The badges at dusk; Mads at the mill that night | `homecoming`*, with `sting-rankup` on the badge |

### Book 1 scene sheets (story/book1/scenes/, 2026-12-22)

The sheets replace the table above as Game Dev restages each chapter. Sounds and ambience: `../sfx/README.md`.

| Scene | Music |
|---|---|
| P1-P2 the harvest fair | `fair` (cut it dead for one beat at Bea's scream: `Music.stop({fade: .05})` then `play` again) |
| P3 the bell | `fair` stops at beat 1 (`stop({fade: .05})`); `bell-alarm` loop; `attack` from beat 4 |
| P4-P5 Dad, the way home | `attack` with `setIntensity(.3)` (drums, bass and drone only) |
| P6 the reeds | no music: `mill-wheel` loop, `fire-crackle`, one `crash` |
| P7 dawn | the wheel only, then `battle-stag` when the Stag appears |
| P8 Seraphine | `battle-stag` cuts (`stop({fade: .05})`), `seraphine` enters with the light |
| Interlude I1 Hattie's class (the hall, winter evening) | no music for the first beats: `stove` and `winter-wind` loops (`winter-wind` to `vel: .4` once the door shuts). `brindle-hearth` from about Hattie's "Right." (beat 2); `battle-wild` or the tutorial's battle music for the duel with Teo; `brindle-hearth` again for the chalked lid |
| Interlude I2 the first card (Calder Mill, Wren's bed) | `mill-wheel-slow` at low `vel` (.5, through the wall); `brindle-lullaby` (one harp) from when Dad unfolds the paper, or no music if the scene plays better bare; fade with `stop({fade: 3})` at the end |
| Interlude I3 Hattie's map (the hall, five winters on) | `brindle-hearth` under `stove` (no wind) |
| Interlude I4 the Seven Exalted (the square, market day) | `market` loop with `brindle-market` quietly under it (`Music.setVolume` or the zone's own level) |
| Ch 1 the mill and the chores; Ch 3 practice by the river | `brindle-morning` (quiet, no drums; sits under `mill-wheel` and `birdsong`) |
| Ch 1 later in the day; Ch 4 the Ford by day | `brindle-ford` (the day arrangement) |
| Ch 2 the market and the square | `brindle-market` (under `market` and `smithy`) |
| Ch 6 the town at night (river, the inn) | `brindle-night` (quiet; the inn's noise on top). The mill afterwards: no music, `mill-wheel` only |
| Ch 2 the hall; Ch 5 morning | `branch-hall` |
| Ch 5 P1b the town sees them off | `branch-hall` carries on from P1; `feet-rush` loop, a `door-creak` or two as doors open, `crowd` at low `vel` for the shouts from the wall, `cockerel` with `vel: .5` (further off) |
| Ch 5 the fields (P3, the open day) | `wild-fields` (under `larks`; `battle-wild` for the fights; `bell-hand` for the warning bell and the dusk bell). Back to `branch-hall` or `brindle-ford` once Wren's through the gate |
| Ch 6 the draw | `branch-hall` stops for the draw (`stop`), silence, then back |
| Ch 6 P3b the inn after the draw | `brindle-night` stops at the door (`stop({fade: 1})`); inside no music: `hearth` loop, one `cup-down` on its beat, `door-creak` and a swell of `river` (`loopSfx('river', {vel: .4})`, then `stopSfx`) when the door swings. `brindle-night` again on the walk |
| Ch 7 the duelling ground | `battle-tournament`; `duel-start` per duel. P3 `b1_jessa3`: switch to `battle-jessa` (Jessa's theme) when Jessa's life first drops to half or below (or her last 2 turns), crossfade |
| Ch 7 P1b two in the crowd | `battle-tournament` carries on; duck the crowd under the voices with `loopSfx('crowd', {vel: .35})` (ramps an already looping bed) and back to `{vel: 1}` for the shouts in beat 9 |
| Ch 8 the final | `battle-rival` from beat 5 |
| Ch 9 the pinning | `brindle-full` (the crowd hushed; `sting-rankup` on each badge if wanted) |
| Ch 9 P1b a different count (the tally) | `brindle-morning` (the quiet arrangement); `crowd` at falling `vel` (.6, then .3) as it breaks up. The laugh on the hall steps is beyond the synth: leave it to the crowd bed, or a line of dialogue |
| Ch 9 the mill | no music, `mill-wheel` only, until the last beat |
| Ch 9 beat 14, the end | `brindle-alone` (the melody alone), faded out over `b1_end_card` with `Music.stop({fade: 6})` or so |

### Act I demo cue sheet (story/demo/act1.md)

| Moment / map | Track |
|---|---|
| Cold open (`a1_intro`) | `cold-open` |
| Brindle Ford, Calder Mill (`town`) | `brindle-ford` |
| Branch halls (`hall_ford`, Hollin's Cross hall) | `branch-hall` |
| The Millrace (`millrace`), Gullet duel | `battle-gullet` |
| Promotions to Copper and Iron | `sting-rankup` |
| Millrace Road (`route1`); Brann's duel | `hearthvale-roads`; `battle-contract` |
| Hollin's Cross (`cross`) | `hollins-cross`; `sting-exalted` on `a1_cross_arrival`; `sting-pyrrhen` on `a1_davor` |
| Pell's duel | `battle-rival` |
| Greyapple Orchard (`orchard`); the Cinder Mother | `greyapple-orchard`; `battle-cinder-mother` |
| Weir Vault gate and floors (`weir_gate`, `vault1`, `vault2`) | `weir-vault` |
| The Sluicewarden (two phases) | `battle-sluicewarden`, `setIntensity(1)` when it rebuilds |
| Slackwater's chest (`a1_slackwater_bind`) | `sting-slackwater` |
| Seraphine at the gate (`a1_seraphine`) | `seraphine` |
| Homecoming (`a1_homecoming`) | `homecoming` |
| Ordinary wins / losses | `sting-victory` / `sting-defeat`; other chests `sting-card` |

### Acts II-V cues (story/outline.md)

| Outline beat | Track |
|---|---|
| II-3 Highcourt tournament duels | `battle-tournament` |
| II-4 Mads dies at the mill gate | `mads` |
| III-2, IV-4 Pell against Davor | `battle-davor` |
| III-4 Dove holds the rift | `dove` |
| IV-1 Thunderhold cathedral; Vol (with Ysil; Tamsin's fight) | `thunderhold-cathedral`; `battle-vol` |
| IV-2 Kes reclaims his name | `battle-kes` |
| V-1 The Covenant council hall (the Seraphine reveal is a conversation) | `council-hall` |
| V-3 The Founding Vault | `founding-vault`; Primordial fights `battle-primordial`; final duel `battle-seraphine` |

### Open-world biomes (rpg/worldgen.js)

| Biome | Track |
|---|---|
| vale | `hearthvale-roads` |
| farm | `brindle-ford` |
| orchard | `greyapple-orchard` |
| forest, deepwood, sallow | `wild-forest` |
| hills, crags | `wild-hills` |
| moor, marsh, fen | `wild-moor` |
| volcano, burnt | `wild-volcano` |
| sky islands | `wild-sky` |
| coral reef | `wild-reef` |
| dungeon interiors | `vault` (the Weir Vault keeps `weir-vault`) |
