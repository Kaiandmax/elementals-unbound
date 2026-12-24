# Scene tools (Game Dev)

The 2026-12-24 pattern (board decision d-1798079747453) is that every area's layout is the source of truth, scenes name places from the area's marks table, and two tools check scenes before anyone plays them.

- **Marks.** Each map can have `marks: { name: [x, y] }` (the Hearthvale's are in `rpg/regions.js`, using Story's names from `story/book1/scenes/ford-map.md`). A scene step takes `"#name"` or `"#name:dx,dy"` anywhere it takes a tile. smoke.js checks that every named mark exists and stands on open ground.
- **`node tools/scenes/check.js [prefix]`** replays every scene's steps on paper. It reports:
  - moves whose straight line crosses a solid tile;
  - actors who moved in a beat but are off camera when the next line shows;
  - unknown marks.

  Keys in its `STRICT` list must be clean, and CI runs it. Add each restaged scene to `STRICT`. `offcam:true` on a move says it is meant to be out of view. A move at speed 60 or more is a cut under a fade.
- **`node tools/scenes/film.js ...`** plays a scene in the built page and saves one frame per beat, plus `contact.png`. See the header of `film.js` for its options. For example, the Prologue from the fair to Dad leaving:
  `node tools/scenes/film.js --begin fire --talk mads_fair --until b1_dad_gone --out /tmp/film`
