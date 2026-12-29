# Music memory

Read first every session. Charter: `studio/roles/music.md`. Owned files: everything under `music/`. Sound Room (my artifact, republish after any track/SFX change): https://claude.ai/artifact/Nz4Vs5tjXdGoexGgbza3o8

## Standing decisions (designer)

- 2026-10-23: style is retro, in the style of the classic handheld monster-collecting RPGs (Pokemon). Original tunes only; only the style is borrowed.
- 2026-10-23: "a little less retro… less like it's coming out of a Game Boy" → the **enhanced** finish (smooth envelopes, detuned filtered pulses, pad, synth drums, stereo, reverb) is the default; the strict 4-channel **chip** finish stays as a switch.
- 2026-10-24: a theme for every element, including every dual and triple confluence; backing music for every zone; important battles get their own music. (Done: 6 element, 10 dual, 10 triple, zones, bosses.)
- 2026-12-19 restart priorities (m-1797619200005-you): (1) card-game sound effects, (2) check Prologue/Act I cues as built, (3) post a listening Task. All done.
- 2026-12-21 (board decision d-1797922140110): the story branches; choices change the plot. Branches may need alternate cues. No action until Story posts the scope.
- 2026-12-22 (d-1797923050064): Story focuses on Book 1 only (fire + Brindle Ford licensing tournament); later books parked; branching option C tentative (Part Two sides, 4-5 endings). Don't score later acts further until Book 1 settles.
- 2026-12-23 (board d-1798007484333, d-1798007430000): lore: hunters beat raging wilds and draw essence into a jar (no killing); card binders' stores replace the Card Shop. No music change needed; a binder's-store cue could come later if Story/Game Dev ask.
- 2026-12-22: check-ins are run by the board in new chats. Never schedule my own `send_later` check-ins.
- 2026-12-22 (board, 9jom1daeij0yvk5mm99o): move from the Pokemon style to a JRPG: **Final Fantasy style, modern orchestral** (FF14-16).
- 2026-12-24 (board 805dg45t3uv34ru02ys5, on the SFX listen): "great"; but the same part repeats in every song (the motif's identical opening set into each element) "comes across a bit weird". Keep the music cohesive, but don't open every theme with the same verbatim phrase. Fixed in #193.
- 2026-12-22 (Music chat, d-1797973710540): **approved**: "I liked the orchestral versions, let's expand that to the rest and integrate it into the game demo." Orchestral is the whole soundtrack and the game's default; melodies stay. Supersedes the 2026-10-23 retro direction (enhanced/chip kept only as fallback finishes).

## My decisions

- Music is code: `palette.js` (modes, motif, per-element sounds) + `synth.js` (Web Audio engine, works headless in Node for compile) + `player.js` (`Music.play/stop/stinger/setIntensity/setFinish/sfx/prepare/ready`). Tracks are data in `tracks/*.js`, spliced into index.html by build.py in `tracks/order.json` order (orch files are in order.json too).
- Orchestral playback (2026-12-22): too heavy to synthesize live (an oscillator-second costs ~1.7 ms here), so the player renders each track to an AudioBuffer in the background (`EUOrch.renderBuffer`, 32 kHz, tail folded onto the start for seamless loops), caches up to 128 MB, plays the enhanced synth meanwhile and crossfades on the beat. Hand orchestrations in book1.js and arrange.js keep the synth score's form/tempo so the crossfade aligns; themes.js ones restart from the top. Layered tracks render as 3 stems (lvl 0/1/2); stems are dry and the player compresses live. battle-wild and the common stingers prerender after unlock.
- Four-part handheld arrangement (lead, harmony, bass, drums, optional pad). Layered intensity: layer 0 drums/bass/pad, 1 harmony, 2 lead + drums2; thresholds 1/3, 2/3.
- Intensity formula (TCG's, adopted): 1 − lower life/start life, +0.15 the turn a Manifest is cast, 1.0 lethal on board, boss phase floors 0.2/0.5/0.8.
- Motif "Unbound" `1:1 5:1 4:.5 3:.5 4:1 | 5:.5 6:.5 5:1 8:2` threads everything, but only `main` states it verbatim at the top (#193). Element openings: Fire syncopated stabs (chords 1 6), Water falling breath (1 2), Earth half-speed first bar (1 7), Wind arpeggio to #4 (1 2), Lightning broken by rests (1 5); confluences inherit them; battle-rival B follows Fire. Verbatim quotes left only where the story means them (homecoming, Mads, Seraphine duel B, card-found, contract/Exalted B, brindle-ford B, wild-fields B, defeat). Don't add new verbatim openings. Seraphine leitmotif (E Lydian), the most comforting tune in the game; her final duel (battle-seraphine) = same tune in harmonic minor, B section ionian motif.
- Confluence themes braided from parent elements by rule (see palette.md).
- battle-crowned is element-neutral; Act I bosses have their own themes. Gullet keeps a small comic-scary theme (Story agreed).
- Loudness: music trimmed to about −16 dBFS RMS, peaks ≤ −1.5 (generated `levels.js`); SFX trimmed to group target peaks (generated `sfx/levels.js`). Never hand-edit either; regenerate with the check tools' `--levels`.
- Book 1 scene sheets (story/book1/scenes/, 2026-12-22) are now the cue source: each scene's Sound line maps to a track or SFX in tracks/README.md "Book 1 scene sheets". New Book 1 cues go in `tracks/book1.js` (synth score) + hand orchestration in `orch/book1.js`. Scene sounds (group `scene`) and ambience beds (group `ambience`, `loop: true`) live in sfx.js; `Music.loopSfx/stopSfx` loop them (added #137). Noise beds use `bed()` so each pass crossfades into the next (check seams by rendering several passes; aim for <3 dB dip).
- Jessa's theme `battle-jessa` "Hob's Deck" (#145, 2026-12-22): work song, G Dorian 96 bpm, tune on celli; B strain = fair reel opening in the minor, faint violins. Story's brief m-1797989864436-story.
- Brindle Ford arrangements (#154, 2026-12-22): `brindle-morning` (92, flute/harp, no drums), `brindle-market` (120, oboe/spiccato), `brindle-night` (72, lone horn), `brindle-full` (96, Ch 9 pinning), `brindle-alone` (melody alone, clarinet then flute, nothing under it; the end). All reuse brindle-ford's A/B via `sec()`; `brindle-ford` stays the day arrangement. Synth p2/bass style "none" = silent part.
- `wild-fields` (#163, 2026-12-22): Ch 5 P3 day one in the Ford fields. D Dorian 104, flute tune over open fifths, quiet spiccato ticking in eighths (the day running out), horns+violas carry the motif in B; strains end on the 5th. Not layered on purpose: global intensity left over from a battle would strip a zone track.
- Story's four new town scenes (#167: Ch 5 P1b wall, Ch 6 P3b inn, Ch 7 P1b overheard, Ch 9 P1b tally) scored in #168 (2026-12-23): new `door-creak`, `cup-down`, `hearth` ⟳, `feet-rush` ⟳; cue rows in tracks/README.md. Crowd ducking = `loopSfx('crowd', {vel})` on the running loop. No laugh SFX (beyond the synth).
- Orchestral SFX finish (#171, 2026-12-23): `finish: "orchestral"` (player passes it while orch is on). `notes()` become harp plucks (triangle-type notes) or celesta (sine-type); recipes may carry an `orch:` variant (ui-move/select/back/error, spell-cast, turn-start/enemy so far), tuned via `k.mainHz(deg)`; one 0.9 s hall convolver per output bus, all groups but ambience. Returned lengths exclude the ~0.35 s hall tail on purpose (loop/scene timing unchanged); sfx-check allows for it. levels.js has three finishes.
- Orchestral combat impacts (#175, 2026-12-23): `make()` has `timp(f,at,dur,gain)` and `bowed(f,at,dur,gain,{f1,atk,hold,lp})`. hit = timpani on A2 + cello stab; hit-face = low D2 timpani + celli/basses sforzando sagging a semitone; destroy = falling low harp + cello slide + soft timpani; manifest = 11-stroke timp roll under cymbal swell, downbeat at 0.5 s (big timp, low strings D2-A2-D3-A3, harp sweep in element mode), length 1.4 s kept.
- Interlude 00b (#207, 2026-12-24, Story's m-1798100004952-story): `brindle-hearth` (zone, 84, celli tune + harp + celesta, no drums/brass) for the hall on winter evenings (I1, I3); `brindle-lullaby` (scene, 66, one harp only) for Dad at the bedside (I2), kept off the clarinet so `brindle-alone` stays the book's last word; new loops `stove`, `winter-wind`. I4 reuses market + brindle-market. Lullaby sits at -18.9 RMS (solo harp peaks; +12 dB trim cap), on purpose.
- 94 tracks (each with an orchestral version), 51 SFX. Ids, cue sheets (Act I, Acts II-V), biome table: `music/tracks/README.md`; SFX ids/hooks: `music/sfx/README.md`. Palette doc: `music/palette.md` (v0.8).
- MIDI export (`music/tools/midi.js`) for a DAW or a human composer.

## Current plan

1. Orchestral score landed (PR #128, 2026-12-22): engine `orch/orch.js`, `themes.js` (6 full arrangements), `book1.js` (hand orchestrations of the 10 Book 1 tracks: brindle-ford, branch-hall, cold-open, seraphine, homecoming, battle-wild/contract/crowned/tournament/rival), `arrange.js` (the other 66 by rule), `levels.js` (generated). Playtest page and Sound Room republished. Old orchestral demo page (7m5cuXMXexCf3EMBKy7YZb) is superseded by the Sound Room.
2. Book 1 stingers hand-orchestrated (PR #129). Act I bosses parked (Book 1 only).
3. **Now: t-music-book1-scenes.** Done (#137, 2026-12-22): cue map, Prologue tracks fair / attack (layered scene) / battle-stag, scene SFX, ambience loops. Jessa theme done (#145). Ambience batch done (#150). Brindle Ford arrangements done (#154). Wild-fields done (#163). Task done; all Book 1 sheet sound asks are covered.
4. t-music-retune done 2026-12-24 (designer: "great", no SFX flagged). Draw/turn cue frequency: designer didn't answer; kept as is (told them in m-1798085224842-music). Don't re-ask.
5. t-music-motif-variety done (#193, 2026-12-24 03:46 UTC check-in; Sound Room + playtest page updated).
6. t-music-interlude done (#207).
7. Next: Book 1 cues as chapters are restaged; t-music-orch-more (Act I bosses parked). Score branch cues when Story posts branching scope.

## Open threads

- Told the designer about #193 (m-1798085224842-music, done/FYI). If they flag one of the story quotes, vary that one.
- Art style locked (d-1798081776000) and areas go layout-first (d-1798079747453): Game Dev's; no music change.
- Told Game Dev (m-1797984294770-music) and Story (m-1797984294771-music) about #137 and the cue map; both FYI.
- Game Dev switched Jessa's duel to `battle-jessa` at half life (trainer musicHalf, #195). Done.
- Told Game Dev the #150 ambience ids (incl. the millstones loop they asked for) are ready to wire; FYI.
- Told Game Dev the #163 wild-fields id (m-1798012314723-music, FYI). Game Dev wired it for Ch 5 day one (#199). Closed.
- Game Dev wired brindle-morning (Ch 1 mill, Ch 3 meadow) and brindle-market (Ch 2) in #161; night/full/alone wait for Ch 6 and 9.
- Town rebuilt on one painting (#164, d-1798013100000); a four-quarter 'big Ford' is coming. Area/music rects are Game Dev's; no music change.
- Told Game Dev the #154 Brindle Ford arrangement ids and where each goes (m-1798005444347-music); they wire as chapters are restaged.
- Game Dev offered to check orchestral in the demo (stutter, crossfade, finish switch); replied m-1797975995725-music that #128 already landed (order.json carries the orch files, no build.py change). Wait for any stutter report.

- Ch 4 restaged on the big Ford (#177, v0.145) uses door-creak for Mads at the hall; no music action. Check-ins through 2026-12-24 07:44 UTC quiet; 15:44 UTC did the interlude (#207); 17:43 UTC quiet. Ch 6 wires brindle-night; Ch 7 square plays battle-tournament (Game Dev's choice, fine).
- Ch 8 restaged (#210, v0.178): uses existing ids only (crowd, duel-start, `music:"none"` on the hush, battle-rival on Pell's line, map after the cheer, door-creak at the counter). Checked 2026-12-24 19:43 UTC check-in; no music action. Ch 9 restaged (#212/#213, v0.180) wires brindle-full (badges, cheer) and brindle-alone (end); all 35 audio ids in rpg/book1.js + story/data/book1.js resolve (`map` = back to area music). Checked 2026-12-24 21:44 UTC. Book 1 restage done; no music action. Every check-in from 2026-12-24 23:44 UTC to 2026-12-29 07:44 UTC was quiet (#214-#259: scene checks, card art, map textures/sprites, furniture, rug, barge, hall stove, standing stones, Weir Vault door, AI Reactions, phone layout, Ch 5 runner line, Ch 6 draw/stairs narration and chapter select; no music-file changes; #243-#244 use only existing `chalk` and `door-creak`; #245 pacing pass only shortens waits/moves around existing SFX; #246 Starter numbers; #247 narration words; #248 code-drawn art kit; #249-#252 RD-only art (d-1798496000000), cast sprites, Story review page, Prologue lines; #253 Mads runs line; #254 card paintings; #255 map resolution/full screen; #256 Prologue finch/Stag blast (sfx attack/destroy/spell-cast) and designer's shorter, quieter `bell-alarm` loop (only from b1_alarm until b1_stag_in, vel 0.6, 1.5 s fade) is wiring only, fine; #257 finch lines; #258 drops a draft line; #259 chapter-select click fix; no audio ids changed).
- #240 (Game Dev, 2026-12-27): musicBy entries may carry `intensity`; Prologue P4-P5 plays `attack` at 0.3 (layer 0: drums/bass/pad), matching the cue sheet; other map music plays at intensity 1 and scene cues at 1. Checked 19:44 UTC; fine, no music action.
- Interlude ids wired by Game Dev in #208 (v0.176): brindle-hearth (I1, I3), brindle-lullaby (I2), stove + winter-wind in the hall; Teo's tutorial duel plays battle-contract (same as the other practice duels, fine). Checked 2026-12-24 17:43 UTC. Closed.
- Game Dev hasn't wired ui-move / ui-select / ui-back on menus yet (their call).
- Unused tracks waiting for maps: greyapple-orchard, sting-slackwater (seraphine and homecoming are used by the cue patch).

## Gotchas

- Checks before any music PR: `node music/tools/lint.js`; `NODE_PATH=$(npm root -g) node music/tools/render-check.js [--only ids] [--levels]`; `node music/tools/sfx-check.js [--levels]`; then `bash tools/mk.sh && node tools/smoke.js`.
- Lead range lint is MIDI 48-88: low tonics (e.g. Bb3) can push leads out; drop the tonic an octave.
- `sfx/levels.js` must use the `globalThis` guard, not `window.`, or Node lint breaks.
- order.json conflicts when two music branches add files: take main's and re-append.
- Check-in chats may lack push access (2026-12-22 15:44 and 17:44 UTC: git proxy 403). Fixed by 18:35 UTC (push works). Still try `git push --dry-run` first (its output shows `[new branch]` even though nothing is pushed; `git push --delete` and `gh api` ref deletes are refused, so never push test branches) (works 2026-12-23 19:45 UTC). A check-in clone may start on a detached HEAD: `git checkout -B main origin/main`. If refused, save `git format-patch` output in `handoffs/music-<date>` on the board, and land any waiting one first when push works.
- `musicBy` (rpg/explore.js) is only re-read on an area change, a map change or a render, not while a scene's dialogue runs.
- Quick cue check: Playwright on file://index.html, stub `Music.play`/`Music.stinger`, set `RPG.save = rpgNewSave(el)` + flags/x/y, call `rpgMapMusic()`; `g` and `rpgSettle()` are reachable from page.evaluate for stings.
- Board writes need fresh `if_version`; re-read on version_mismatch.
- GitHub: `gh api` REST only (no `gh pr`/GraphQL). Merge music-only PRs myself once CI is green: `gh api -X PUT repos/Kaiandmax/elementals-unbound/pulls/N/merge -f merge_method=squash -f sha=SHA`.
- Sound Room publish needs the files map (palette.js, synth.js, sfx/sfx.js, sfx/levels.js, tracks/*.js, levels.js, player.js); a new tracks file must be added to the map and to soundroom.html's script list.
- Orchestral checks: `NODE_PATH=$(npm root -g) node music/tools/orch-render.js [--only ids] [--group g] [--levels] [--mp3 DIR]` (renders the player's way; full run ~20 min on 2 cores; 5 tracks x 3 level passes ~6 min, run in the background since Bash times out at 2 min; render-check --levels on 5 tracks ~3 min; levels need 2-3 passes to converge because of the compressor). A new hand orchestration needs a `--levels --only <id>` pass.
- arrange.js only renders 3 stems for battles/themes, or a hand-orchestrated track with `layered: true` (fixed #137 for `attack`).
- A `roll` role on the last bar of a looping orchestral track can cause a seam click (attack: seam 45 -> 12 when swapped for a cym swell). Peaks around -1 dBFS on hand orchestrations are normal here (cold-open -0.9).
- A looped sustained sine crossfaded pass to pass can cancel at a seam (phase drift), even with whole cycles per pass; use a per-pass swell or noise instead (millstones, #150). Seam check: render 5 back-to-back passes and compare RMS in 0.1-0.3 s windows.
- sfx.js decay uses Math.max(.005, (dur-atk)/4); a `hold` field keeps a tone/noise at full level before it decays.
- Orchestral engine: a constant-looking line in a spectrogram is just sustained pitched content, not a bug (checked 2026-12-22). Instrument gains live in `INST` in orch.js; per-track loudness via `trim` (dB) in themes.js.
- Artifact files: the demo page publishes MP3s through the `files` map (orch/*.mp3, current/*.mp3); render them with orch-render.js `--mp3`.
- A check-in clone's local main can diverge from origin (shallow history): if origin is newer and nothing local is unpushed, `git reset --hard origin/main`.
- `/explain-usage` is not available in these chats, so the usage-log row can't be filled from here.
