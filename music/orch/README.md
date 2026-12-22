# Orchestral demo (2026-12-22)

The designer asked to move from the handheld (Pokemon) style to a modern orchestral, Final Fantasy-style score, and to hear the title theme and the five element themes first before deciding. This folder is that demo. It is not spliced into the game (not in `tracks/order.json`); the current soundtrack is unchanged.

- `orch.js`: the engine. Same melody format as `tracks/` (scale degrees, a chord root per bar), played by a synthesized orchestra: string sections (legato, spiccato, tremolo), horns, trumpets, low brass, flute, oboe, clarinet, harp, celesta, choir, timpani, taiko, bass drum, snare and cymbals, in a stereo hall. Each section lists its orchestration as layers (`mel`, `harm`, `pad`, `bass`, `ost`, `arp`, `counter`, `hits`, `perc`, `roll`, `swell`, `crash`); see the header comment. API mirrors `EUSynth` (`compile`, `createMix`, `scheduleBar`, `render`).
- `themes.js`: main, fire, water, earth, wind, lightning, arranged intro → soft statement → the element's own tune → full orchestra.
- Check and render: `NODE_PATH=$(npm root -g) node music/tools/orch-render.js [--only ids] [--wav DIR] [--mp3 DIR]` (length, peak, loudness, band levels, loudness per section).

Listening page: https://claude.ai/artifact/7m5cuXMXexCf3EMBKy7YZb (renders of this engine beside the current versions).

Known cost: offline rendering runs at roughly real time on this machine, so playing live on a phone would need fewer voices or rendering each track to audio at load. Decide that only if the direction is approved.
