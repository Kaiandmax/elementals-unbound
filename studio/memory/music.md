# Music memory

Read first every session. Charter: `studio/roles/music.md`. Owned files: everything under `music/`. Sound Room (my artifact, republish after any track/SFX change): https://claude.ai/artifact/Nz4Vs5tjXdGoexGgbza3o8

## Standing decisions (designer)

- 2026-10-23: style is retro, in the style of the classic handheld monster-collecting RPGs (Pokemon). Original tunes only; only the style is borrowed.
- 2026-10-23: "a little less retro… less like it's coming out of a Game Boy" → the **enhanced** finish (smooth envelopes, detuned filtered pulses, pad, synth drums, stereo, reverb) is the default; the strict 4-channel **chip** finish stays as a switch.
- 2026-10-24: a theme for every element, including every dual and triple confluence; backing music for every zone; important battles get their own music. (Done: 6 element, 10 dual, 10 triple, zones, bosses.)
- 2026-12-19 restart priorities (m-1797619200005-you): (1) card-game sound effects, (2) check Prologue/Act I cues as built, (3) post a listening Task. All done.
- 2026-12-21 (board decision d-1797922140110): the story branches; choices change the plot. Branches may need alternate cues. No action until Story posts the scope.
- 2026-12-22 (d-1797923050064): Story focuses on Book 1 only (fire + Brindle Ford licensing tournament); later books parked; branching option C tentative (Part Two sides, 4-5 endings). Don't score later acts further until Book 1 settles.
- 2026-12-22: check-ins are run by the board in new chats. Never schedule my own `send_later` check-ins.
- 2026-12-22 (board, 9jom1daeij0yvk5mm99o): "moving away from the Pokemon style… more into a JRPG": redo the music in the **Final Fantasy style**. Asked in chat: era = **modern orchestral** (FF14-16). Melodies: undecided; designer wants to hear the title + mono element themes first, then decide whether to go that direction. Supersedes the 2026-10-23 retro direction once approved (current soundtrack stays in the game until then).

## My decisions

- Music is code: `palette.js` (modes, motif, per-element sounds) + `synth.js` (Web Audio engine, works headless in Node for compile) + `player.js` (`Music.play/stop/stinger/setIntensity/setFinish/sfx/...`). Tracks are data in `tracks/*.js`, spliced into index.html by build.py in `tracks/order.json` order.
- Four-part handheld arrangement (lead, harmony, bass, drums, optional pad). Layered intensity: layer 0 drums/bass/pad, 1 harmony, 2 lead + drums2; thresholds 1/3, 2/3.
- Intensity formula (TCG's, adopted): 1 − lower life/start life, +0.15 the turn a Manifest is cast, 1.0 lethal on board, boss phase floors 0.2/0.5/0.8.
- Motif "Unbound" `1:1 5:1 4:.5 3:.5 4:1 | 5:.5 6:.5 5:1 8:2` threads everything. Seraphine leitmotif (E Lydian), the most comforting tune in the game; her final duel (battle-seraphine) = same tune in harmonic minor, B section ionian motif.
- Confluence themes braided from parent elements by rule (see palette.md).
- battle-crowned is element-neutral; Act I bosses have their own themes. Gullet keeps a small comic-scary theme (Story agreed).
- Loudness: music trimmed to about −16 dBFS RMS, peaks ≤ −1.5 (generated `levels.js`); SFX trimmed to group target peaks (generated `sfx/levels.js`). Never hand-edit either; regenerate with the check tools' `--levels`.
- 82 tracks, 25 SFX. Ids, cue sheets (Act I, Acts II-V), biome table: `music/tracks/README.md`; SFX ids/hooks: `music/sfx/README.md`. Palette doc: `music/palette.md` (v0.8).
- MIDI export (`music/tools/midi.js`) for a DAW or a human composer.

## Current plan

1. Orchestral demo is up (PR #115 merged; `music/orch/`: engine `orch.js`, `themes.js` with main + 5 elements; check `music/tools/orch-render.js`). Listening page (my artifact, MP3 renders + current versions): https://claude.ai/artifact/7m5cuXMXexCf3EMBKy7YZb. Waiting on the designer's go/no-go (Task m-1797927574730-music, task t-music-orch-demo blocked).
2. On a go (t-music-orch-full): re-score all 82 tracks in stages (battles + stingers, Book 1 zones/scenes, confluences, rest); make it play live (render cost ≈ real time offline now: cut voices or pre-render to AudioBuffers at load); wire into player.js as a finish; update Sound Room, palette.md, levels; then retune SFX to match (t-music-retune).
3. On a no-go: ask what to change, try another take.
4. When Story posts Book 1 scope / branching cues, score alternate cues as needed.
5. Game Dev's question (card-draw / turn cues too frequent?) still unanswered by the designer; revisit with the SFX retune.

6. Book 1 cues: done. Cue patch fully on main (patch_music #122, patch_gamedev #118). Rechecked 2026-12-22 20:44 UTC by a headless trace (Music.play/stinger stubbed in index.html): fair brindle-ford, bell battle-crowned, hiding cold-open, Seraphine seraphine (switches mid-scene on the flag step), tournament battle-tournament, badges homecoming in the square and at home, survive-duel sting-exalted, loss sting-defeat. Not heard by ear; the designer's Book 1 playtest is the real listen.

## Open threads

- m-1797927574730-music → you: hear the orchestral demo, go/no-go (high). The old SFX/wilds listen (m-1797711268333-music) is closed: the designer answered with the style change instead.
- Game Dev hasn't wired ui-move / ui-select / ui-back on menus yet (their call).
- Unused tracks waiting for maps: greyapple-orchard, sting-slackwater (seraphine and homecoming are used by the cue patch).

## Gotchas

- Checks before any music PR: `node music/tools/lint.js`; `NODE_PATH=$(npm root -g) node music/tools/render-check.js [--only ids] [--levels]`; `node music/tools/sfx-check.js [--levels]`; then `bash tools/mk.sh && node tools/smoke.js`.
- Lead range lint is MIDI 48-88: low tonics (e.g. Bb3) can push leads out; drop the tonic an octave.
- `sfx/levels.js` must use the `globalThis` guard, not `window.`, or Node lint breaks.
- order.json conflicts when two music branches add files: take main's and re-append.
- Check-in chats may lack push access (2026-12-22 15:44 and 17:44 UTC: git proxy 403). Fixed by 18:35 UTC (push works). Still try `git push --dry-run` first. If refused, save `git format-patch` output in `handoffs/music-<date>` on the board, and land any waiting one first when push works.
- `musicBy` (rpg/explore.js) is only re-read on an area change, a map change or a render, not while a scene's dialogue runs.
- Quick cue check: Playwright on file://index.html, stub `Music.play`/`Music.stinger`, set `RPG.save = rpgNewSave(el)` + flags/x/y, call `rpgMapMusic()`; `g` and `rpgSettle()` are reachable from page.evaluate for stings.
- Board writes need fresh `if_version`; re-read on version_mismatch.
- GitHub: `gh api` REST only (no `gh pr`/GraphQL). Merge music-only PRs myself once CI is green: `gh api -X PUT repos/Kaiandmax/elementals-unbound/pulls/N/merge -f merge_method=squash -f sha=SHA`.
- Sound Room publish needs the files map (palette.js, synth.js, sfx/sfx.js, sfx/levels.js, tracks/*.js, levels.js, player.js); a new tracks file must be added to the map and to soundroom.html's script list.
- Orchestral engine: a constant-looking line in a spectrogram is just sustained pitched content, not a bug (checked 2026-12-22). Instrument gains live in `INST` in orch.js; per-track loudness via `trim` (dB) in themes.js.
- Artifact files: the demo page publishes MP3s through the `files` map (orch/*.mp3, current/*.mp3); render them with orch-render.js `--mp3`.
- `/explain-usage` is not available in these chats, so the usage-log row can't be filled from here.
