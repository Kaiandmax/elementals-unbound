# The orchestral score

The designer heard the orchestral demo on 2026-12-22 and approved it for the whole game: every track is now scored for a
synthesized orchestra in a modern Final Fantasy style, and it is the game's default sound ("orchestral" finish). The
melodies are the same as the synth score in `tracks/`; the older "enhanced" and "chip" finishes stay as a fallback.

| File | What |
|---|---|
| `orch.js` | The engine: string sections (legato, spiccato, tremolo), horns, trumpets, low brass, flute, oboe, clarinet, harp, celesta, glockenspiel, piano, choir ("aah" and "oo"), timpani, taiko, bass drum, snare and cymbals, in a stereo hall. Each section of a track lists its orchestration as layers (`mel`, `harm`, `pad`, `bass`, `ost`, `arp`, `counter`, `hits`, `perc`, `roll`, `swell`, `crash`; see the header). `lvl` on a layer is its intensity layer (0, 1, 2). `renderBuffer()` renders a track to audio for the player. |
| `themes.js` | Full arrangements of the title theme and the five element themes (the demo): their own intros and forms. |
| `book1.js` | Hand orchestrations of the tracks the Book 1 demo plays (`brindle-ford`, `branch-hall`, `cold-open`, `seraphine`, `homecoming`, `battle-wild`, `battle-contract`, `battle-crowned`, `battle-tournament`, `battle-rival`), section by section over the existing scores. |
| `arrange.js` | Orchestrates every other track from its score, by kind (battle, theme, zone, scene, stinger) and element colour. Same form and tempo as the synth version. |
| `levels.js` | Generated loudness trims (dB). Don't edit; run the check below with `--levels`. |

## How it plays in the game (`player.js`)

A whole orchestra is too heavy to synthesize live note by note, so the player renders each orchestral track to an
AudioBuffer in the background the first time it's asked for (one at a time, a few bars per frame so the page stays
smooth), and keeps up to about 128 MB of them. Until a render lands the enhanced synth version plays; when it lands the
player crossfades to the orchestra at the same beat (tracks from `book1.js` and `arrange.js` share the synth version's
bar structure; `themes.js` ones start from the top). Loops are seamless: the hall's tail past the loop end is folded onto
the start. Layered tracks (battles, element and confluence themes) render as three stems, so `Music.setIntensity`
still brings parts in and out. Battle music and the common stingers are rendered right after `Music.unlock()`;
`Music.prepare([ids])` renders others ahead of time, `Music.ready(id)` says whether one is done.

Measured here (headless Chromium, 2 cores): zones and scenes render at about 3-4x real time, battles (three stems)
at about 1.2-2x. A desktop browser is faster.

## Checks

```
node music/tools/lint.js                                        # every synth and orchestral track compiles
NODE_PATH=$(npm root -g) node music/tools/orch-render.js        # render all orchestral tracks the player's way
    [--only ids] [--group battle,zone] [--levels] [--wav DIR] [--mp3 DIR] [--jobs N]
```

It reports length, stems, peak, loudness (through the player's compressor and limiter), the loop seam, band levels and
render speed. `--levels` rewrites `levels.js` so every track plays near -16 dBFS RMS.

## Next

Hand orchestrations for more tracks (bosses, Act II zones) as the story reaches them; retune the sound effects to sit
with the orchestra (task t-music-retune).
