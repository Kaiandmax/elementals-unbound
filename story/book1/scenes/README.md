# Scene sheets

One sheet per chapter, written by Story alongside the prose, for Game Dev to build the chapter from. The prose (`story/book1/NN-*.md`) is what happens and how it feels; the sheet is how it plays: where everyone stands, what the player sees happen, what the player does, and what each moment needs that the engine can't do yet.

Designer, 2026-12-22: the book writing needs more detailed scene descriptions, because Game Dev gets the idea of a scene but not the whole of it.

## Rules

- **Show it on screen.** A beat that matters happens as action the player watches (someone moves, falls, kneels, a creature rises, a gate comes down), not as a narration line saying it happened. Narration is for what the camera can't show: smell, heat, sound off screen, Wren's thoughts, time passing.
- **Every beat in the prose is in the sheet**, in order, or listed under "Cut from the game" with a reason.
- **Marks are tiles** on the real map (`rpg/regions.js`), so Game Dev doesn't have to guess where "by the well" is.
- **Lines are the real lines.** Dialogue and narration quoted in a sheet go into `story/data/book1.js` under the key named; the sheet says which key each beat belongs to.
- **Player control is designed, not left over.** For each stretch the player walks, say what they're trying to do, what's in the way, what they can poke at, and what they can't do (and the line that stops them).
- **Needs are asks, not designs.** Where the engine has no step for a beat (a pose, a summon, a sound), the sheet says what the player should see and lists it under "Needs"; Game Dev decides how.

## Each scene in a sheet

```
### P3. Title                          (cutscene | player control | battle)
Where:     map, area, tiles. Time and light.
Sound:     music cue, sound effects (for Music).
On stage:  who, at which tile, facing which way, doing what, when the scene starts.
Beats:     numbered. Each beat: what the player SEES (blocking, fx, camera), then the line(s), with the text key.
Player:    (player control only) goal, route, blockers, optional pokes, the walls and what they say.
Must have: the beats that can't be cut without losing the scene.
Needs:     engine, art or sound the scene asks for that doesn't exist yet.
Point:     one sentence: what the player should feel or understand by the end.
```
