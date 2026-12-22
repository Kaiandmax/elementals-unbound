# Sound palette and soundtrack (v0.9)

Status: **orchestral, approved.** On 2026-12-22 the designer moved the game from the Pokemon style toward a JRPG and asked for the music in a **modern orchestral, Final Fantasy style** (FF14-16 era). After hearing a demo of the title and the five element themes they approved it for the whole soundtrack and the game: *"I liked the orchestral versions, let's expand that to the rest and integrate it into the game demo."* The melodies stay as they are. Every tune here is original; only the style is borrowed.

## The orchestral score (v0.9, the default)

Every track is played by a synthesized orchestra (`orch/`, details in `orch/README.md`): string sections (legato, spiccato, tremolo), horns, trumpets, low brass, flute, oboe, clarinet, harp, celesta, glockenspiel, piano, a choir, timpani, taiko, bass drum, snare and cymbals, in a stereo hall. Three levels of care:

| | Tracks | How |
|---|---|---|
| Full arrangements | `main`, `fire`, `water`, `earth`, `wind`, `lightning` | Their own intros and forms: intro, the tune stated softly, the element's own tune, the full orchestra (`orch/themes.js`) |
| Hand orchestrations | The ten tracks the Book 1 demo plays | Instrument by instrument over the existing score (`orch/book1.js`) |
| Arranged by rule | The other 66 | `orch/arrange.js`, by kind and element colour (below) |

**Element colours in the orchestra.** Fire: trumpets and horns over driving low spiccato and taiko, a full choir. Water: flute over harp, violas, an "oo" choir, timpani. Earth: horns and celli low, low spiccato, taiko, a full choir. Wind: flute and violins over harp and celesta, a light snare. Lightning: trumpets over running spiccato and tremolo strings, glockenspiel, snare. Main (the title and neutral places): violins and horns, harp, violas.

**By kind.** Battles: low spiccato ostinato, taiko and timpani, brass stabs, the tune on violins or brass, running high strings; layered by intensity (0: rhythm, bass and pad; 1: stabs, harmony and runs; 2: the tune, snare and cymbals). Element and confluence themes: the element's colour, layered the same way. Zones: a woodwind over harp and soft strings, the violins and a horn counter-line in the second section; brisk zones add spiccato, the wilds add timpani. Scenes: piano or flute, soft strings, an "oo" choir. Stingers: a fanfare (victory, card, promotion), a dark brass hit with choir and taiko (Manifest, phase, crown) or a soft oboe over strings (defeat).

**In the game.** The orchestra is rendered to audio in the background the first time a track is needed and cached; the enhanced version plays until it's ready, then the player crossfades to the orchestra on the same beat. Battle music and the common stingers render right after the first click. Same player API as before (`Music.play`, `stinger`, `setIntensity`, `sfx`), plus `Music.prepare` and `Music.ready`.

The rest of this document describes the synth score (v0.8): still how the melodies are written, and still what plays in the "enhanced" and "chip" finishes.

## Two finishes, one arrangement

The music is still **written** like a handheld RPG score: four parts (lead, harmony, bass, drums), bouncy octave bass, arpeggios, delayed vibrato. It is **played** in one of two finishes (`Music.setFinish`):

| Finish | What it sounds like | Status |
|---|---|---|
| **Enhanced** | Same writing, fuller sound: smooth envelopes instead of stepped volume, two slightly detuned pulse waves per part, filtered so they're not buzzy, the thinnest pulse widened a little, a soft chord pad under four of the elements, synthesized kick, snare and hats, stereo width and a short reverb | The fallback while the orchestra renders; a setting |
| **Classic chip** | The strict four-channel 8-bit handheld chip described below | Kept for comparison and for a possible "retro" option |

Measured on the renders, Enhanced has about a tenth of the chip's energy above 5 kHz (where the buzz lives) and real stereo width (side/mid about 0.2, the chip is mono).

## The arrangement: four parts, written like the handheld chip

Each part maps to one channel of the 8-bit handheld sound chip, and in the Classic chip finish each plays one note at a time:

| Channel | Sound | Job in every track |
|---|---|---|
| **Pulse 1** | Square/pulse wave, 12.5 / 25 / 50 % duty | Lead melody (the motif), with delayed vibrato on held notes |
| **Pulse 2** | Pulse wave, usually thinner duty and quieter | Harmony: thirds under the lead, an echo of the lead, fast arpeggios, or off-beat stabs |
| **Wave** | 32-step, 4-bit wavetable | Bass, often bouncing in octaves |
| **Noise** | LFSR noise (long and short "metallic" modes) | All percussion: kick, snare, hats, rolls, the Lightning "zap" |

In Classic chip, volume envelopes step through 16 levels at 1/64 s, like the hardware. Thin duty (12.5 %) sounds reedy and airy; 50 % is round and hollow; 25 % is the bright middle. Those duty choices, plus the wavetable and drum pattern, are most of what tells the elements apart.

The palette is also data: `music/palette.js` holds the element sounds, the tracks in `music/tracks/` hold the notes, `music/synth.js` plays them and `music/player.js` is the game's API. The [Sound Room](https://claude.ai/artifact/Nz4Vs5tjXdGoexGgbza3o8) plays everything.

## The main motif: "Unbound"

Nine notes, two bars of 4/4, written as scale degrees so every element can play it in its own mode:

```
degree:  1    5    4  3  4    5  6  5    8
beats:   1    1    ½  ½  1    ½  ½  1    2
```

In D Dorian (the main theme): `D4 A4 G-F G | A-B A D5`.

Why this shape:

- **Open fifth to start** (1 to 5). Bare and elemental, and it reads in any mode, major or minor.
- **A turn around the fourth** (4 3 4, then 5 6 5). The middle is the part that changes colour per element: the 3rd and 6th are the notes that differ most between the modes below, so Fire, Water and Wind sound distinct while the contour stays the same.
- **Leap to the octave at the end** (5 to 8). The "unbound" moment: the line breaks out of the fifth it was circling. It also leaves the phrase open, so it can loop or hand off to a battle cue.

How tracks can quote it:

| Use | Treatment |
|---|---|
| Title / main theme | Full motif, slow, harmonised i - iv - III - i |
| Region themes | Motif in the region's element mode, as the B section or a countermelody |
| Battle loops | First bar only (1 5 4 3 4) as a riff, repeated; full motif when life gets low |
| Victory stinger | Last bar (5 6 5 8), fast, ending on a held major chord |
| Defeat stinger | First bar, slowed, ending on the 4 instead of climbing |
| Loot / rare card found | The final leap (5 to 8) as a two-note chime |

## The five elements

Each element gets a mode, a home key, a tempo range, a rhythm, and signature sounds. Keys are spread out so two elements meeting in a dual deck or a region border don't sit on top of each other.

| | Mode | Home key | Tempo | Rhythm | Channels | One-line mood |
|---|---|---|---|---|---|---|
| **Fire** | Phrygian dominant (b2, major 3rd) | E | 152 | Driving kick, off-beat stabs, snare roll fill | Lead 25 % duty, fast fade · Pulse 2: 12.5 % off-beat chord stabs · Wave: saw, bouncing octaves | Hot, aggressive, always pushing forward |
| **Water** | Dorian | G | 96 | Flowing triplets, hats only | Lead 50 % duty, slow fade, wide vibrato · Pulse 2: soft 12.5 % triplet arpeggios · Wave: smooth sine, long root-fifth pedal | Calm, deep, patient; pulls you in |
| **Earth** | Aeolian (natural minor) | A, low register | 100 | Heavy and sparse, kick and snare | Lead 50 % duty, low and loud · Pulse 2: 50 % thirds underneath · Wave: hollow, one note per bar | Solid, ancient, immovable |
| **Wind** | Lydian (raised 4th) | F | 132 | Triplet shuffle hats | Lead 12.5 % duty, airy, deep vibrato · Pulse 2: echo of the lead an 8th later · Wave: triangle, walking root-fifth-octave | Open sky, quick, playful, never lands |
| **Lightning** | Mixolydian plus a tritone "zap" | B | 168 | Busy 16ths, metallic noise hit | Lead 25 % duty, snappy · Pulse 2: 16th arpeggios ending each bar on the tritone · Wave: saw octaves | Electric, twitchy, fast reactions |

The main theme is D Dorian at 120: a 50 % lead with vibrato, 25 % thirds underneath, triangle-wave octave bass and a simple kick-snare beat.

In Enhanced, Main, Water, Earth and Wind add a soft chord pad; Fire and Lightning stay without one so they keep their punch, with lighter drums.

Card-game ties (from the card files): Fire is haste and burn, so it is the fastest steady beat; Water is draw, freeze and big blockers, so it is the slowest and most sustained; Earth is walls and ramp into giants, so it sits lowest and heaviest; Wind is fliers and bounce, so it floats in triplets with the bright raised 4th; Lightning is chain spells and thresholds, so it is the busiest rhythm with a stab that "discharges" every bar.

## The soundtrack (v0.6, 76 pieces)

The designer asked (2026-10-24) for a theme for every element including duals and triples, backing music for each zone, and music for the important battles. Track list and format: `tracks/README.md`.

### Element themes (6)

`main` plus the five elements, 16 bars each: A opens with the motif in the element's mode, B is the element's own tune. All melodies hand-written.

### Confluence themes (10 dual + 10 triple)

Braided from the element themes, the way a braided card is, so each one sounds related to its parents:

- **Dual** (lead + rhythm element): A = lead's A bars 1-4 + rhythm's A bars 5-8; B = rhythm's B bars 1-4 + lead's B bars 5-8. Lead sound from the lead element; harmony, bass and drums from the rhythm element.
- **Triple** (lead + harmony + rhythm): A = lead's A 1-4 + harmony's A 5-8; B = rhythm's B 1-4 + lead's B 5-8. Lead, harmony and rhythm sounds from each.
- Each gets its own key, the lead element's mode (melodies are scale degrees, so a borrowed phrase takes on the new mode's colour) and its parents' average tempo. Which element leads is chosen from the archetypes in `design/elements.md` (e.g. Steam: Water's calm tune over Fire's hurried beat; Storm: Water's melody over Lightning's crackle).
- This is a rule, not twenty hand-written tunes. Favourites can get their own tune later.

### Zones (10)

From Story's draft bible (PR #6, not merged), so names and moods may change:

| Track | Zone | Feel |
|---|---|---|
| `brindle-ford` | Home town | G major, warm walking bass; the motif returns gently |
| `hearthvale-roads` | Overworld | D Mixolydian, bouncy, built on the motif's first bar |
| `saltmere` | Tidewater League | A Dorian shanty in 3/4 |
| `deepmoot` | Holdfast | E minor hymn and guard march |
| `highcourt` | Skyreach | B♭ Lydian, courtly, echoing |
| `thunderhold` | Stormcourt of Vol | C♯ Phrygian chant over restless arpeggios |
| `cindergate` | Pyrrhen Dominion | D Phrygian dominant imperial march |
| `borderlands` | Confluence war front | C minor, tense and driven |
| `vault` | Dungeons | F♯ Phrygian, sparse and echoing |
| `camp` | Rest and camp scenes | F major waltz |

### Battles (8, layered) and stingers (4)

| Track | Fight |
|---|---|
| `battle-wild` | Grass duels with wilds |
| `battle-contract` | Binders, trainers, contract targets |
| `battle-rival` | Pell Varrane (Act I rival, Fire) |
| `battle-crowned` | Act-end crowned wilds; raise intensity per phase |
| `battle-vexis` | Vexis, the Pyrelord (grows from Cindergate's march) |
| `battle-exalted` | Duels with or beside the Seven Exalted |
| `battle-primordial` | The Primordials (the motif turned upside down) |
| `battle-seraphine` | The final duel: Seraphine's darkened motif against Wren's answer in major |

Layers (`Music.setIntensity`): below 1/3 drums, bass and pad; below 2/3 adds harmony; above adds the lead and extra percussion. Element and confluence themes are layered too, so the game can score a duel with the enemy's element theme. Stingers: victory, defeat, card found, promotion.

### Act I demo, scenes and battle moments (v0.5, 19 more)

From Story's Act I demo script (`story/demo/act1.md`) and TCG Design's battle moments; the full cue sheet is in `tracks/README.md`.

- **Seraphine's leitmotif** (`seraphine`, "The Lantern"): E Lydian, written to be the most comforting music in the game; the only hint is one phrase ending held a beat too carefully on the raised fourth. It enters in the cold open (`cold-open`) and plays at the Weir Vault gate; her final duel (`battle-seraphine`) turns the same tune to harmonic minor before Wren's answer.
- **Act I places:** `branch-hall`, `hollins-cross`, `greyapple-orchard`, `weir-vault`; **scene:** `homecoming` (Brindle Ford's tune slowed for dusk).
- **Act I bosses:** `battle-gullet` (comic-scary: chromatic creep over an oom-pah), `battle-cinder-mother` (kiln drone), `battle-sluicewarden` (stone steps over running water; two phases).
- **Stingers:** `sting-exalted`, `sting-pyrrhen`, `sting-slackwater` (the demo's great find), `sting-hollow` (the motif with notes missing), and battle moments `sting-manifest`, `sting-phase`, `sting-crown`, `sting-crew-win`, `sting-crew-lose`.
- **Intensity** (TCG Design): 1 - lower life / its starting life; +0.15 the turn a Manifest is cast; 1.0 when lethal is on board; boss phase floors 0.2 / 0.5 / 0.8.
- `battle-crowned` is now element-neutral (bosses without their own theme).

### Acts II-V cues (v0.6, 9 more)

From Story's outline (`story/outline.md`). Each is a variation on a theme the player already knows, so the big moments land on familiar tunes:

- `mads` (II-4): Brindle Ford's tune in minor, then the motif climbing once and stopping short.
- `dove` (III-4): Wind's soaring tune slowed into Dorian, echoing.
- `thunderhold-cathedral` (IV-1): Thunderhold's chant as a slow hymn.
- `council-hall` (V-1): the motif, stately; then Seraphine's leitmotif in Dorian.
- `founding-vault` (V-3): home's tune sunk into Phrygian.
- `battle-tournament` (II-3): Highcourt's tune as a fanfare. `battle-davor` (III-2, IV-4): the rival's swagger over Cindergate's march. `battle-kes` (IV-2): the rival in Wind's Lydian. `battle-vol` (IV-1, also Tamsin's fight): the Primordial's upside-down motif in Thunderhold's mode.

### Wilderness (v0.8, 6 more)

For the open world (Game Dev's biomes): `wild-hills` (A Dorian, climbing), `wild-forest` (E minor, rippling arpeggios and birdsong figures), `wild-moor` (B Dorian, long echoing notes), `wild-volcano` (F♯ Phrygian dominant, surging), `wild-sky` (A♭ Lydian, weightless triplets) and `wild-reef` (E♭ Mixolydian, bubbling). Biome mapping: `tracks/README.md`.

## Sound effects (v0.7, 25)

Card-game sounds in `sfx/sfx.js`, synthesized from three primitives (a swept tone, filtered noise, a quick run of notes in an element's mode), so they sit with the music rather than on top of it. Interface, deck builder, cards (play, spell, reveal, charge, Manifest), combat (attack, hit, block, Barrier, destroy, heal, buff, freeze, bounce) and turn bells. Card plays, spells and charge take their element's mode. Loudness is trimmed per effect to group targets (interface -15 dBFS peak, cards -11, combat -8, Manifest -5). Ids and suggested hooks: `sfx/README.md`.

## Limits

Everything is synthesized in the browser (Web Audio); nothing is sampled. The whole soundtrack is about 60 KB of code and data. Enhanced can move further from the handheld (real-instrument-like voices, more parts) or back toward it, a knob at a time. Any track exports as a standard MIDI file (`node music/tools/midi.js <id>` or `--all`), with lead, harmony, bass, pad and General MIDI drums on separate tracks, so it can move into a DAW or to a human composer.

## Checks

- `node music/tools/lint.js` (no browser): every bar adds up to its meter, chord counts match, lead notes stay between C3 and E6, every track compiles.
- `node music/tools/render-check.js` renders every track in both finishes in headless Chromium: peak, loudness, the loop seam (the jump from the last bar back to the first, compared with the track's other bar lines, for clicks or drop-outs), tails on stingers, and loudness at intensity 0 for layered tracks. `--levels` re-measures loudness and writes `levels.js` (trims to about -16 dBFS RMS, peaks held under -1.5 dBFS). Needs `NODE_PATH=$(npm root -g)` when Playwright is installed globally.

Last full run (v0.4, 48 pieces × 2 finishes = 96 renders, 0 flagged; v0.5's 19 new and changed pieces re-checked the same way, 0 flagged, -16.4 to -15.8 dBFS):

| Measure | Result |
|---|---|
| Loudness (RMS) | -17.0 to -15.9 dBFS across every track and finish |
| Peak | -7.8 to -1.5 dBFS (none above -1) |
| Loop seam | Jump at the loop point at most 1.75× the track's typical bar line; level after the seam within 1.1 dB of other bars (no clicks or drop-outs) |
| Layered tracks at intensity 0 | 0.3 to 3 dB quieter than full, so a calm duel isn't a volume dip |
| Stinger tails | Silent (below -60 dBFS) by the end of the render |
