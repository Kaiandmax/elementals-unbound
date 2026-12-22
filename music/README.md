# Music

Owned by the Music agent (`studio/roles/music.md`). Scores are code: data played by a browser synthesizer. Since 2026-12-22 the default sound is the orchestral score in `orch/` (modern Final Fantasy style); the synth "enhanced" and "chip" finishes remain as a fallback.

- `palette.md` — the sound of each element, the main motif, and the soundtrack plan (start here)
- `palette.js` — modes and the element sounds tracks inherit
- `tracks/` — every score (element, confluence, zone, battle, stinger); format and ids in `tracks/README.md`
- `synth.js` — the engine (compiles scores, plays them in the enhanced or chip finish)
- `orch/` — the orchestral engine, arrangements and arranger (see `orch/README.md`); `tools/orch-render.js` checks and levels it
- `player.js` — the API the game calls (`Music.play`, `stop`, `stinger`, `setIntensity`, `setVolume`, `setFinish`, `prepare`, `ready`)
- `levels.js` — generated loudness trims (`tools/render-check.js --levels`)
- `soundroom.html` — source of the Sound Room page (published with the files above beside it)
- `tools/lint.js` — score checks without audio; `tools/render-check.js` — offline renders: loudness, peaks, loop seams
- `sfx/` — card-game sound effects (`sfx.js`, generated `levels.js`; ids and hooks in `sfx/README.md`), played with `Music.sfx(id)`
- `tools/sfx-check.js` — offline render check for the sound effects
- `tools/midi.js` — exports any track (or `--all`) as a standard MIDI file: lead, harmony, bass, pad and General MIDI drums on separate tracks

Sound Room: https://claude.ai/artifact/Nz4Vs5tjXdGoexGgbza3o8
