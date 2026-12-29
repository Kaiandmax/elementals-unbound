/* ---------------- RPG layer: people who move, scripted scenes, doors, time of day (owner: Game Dev) ----------------
   NPC fields (any map; see the header of rpg/maps.js for the rest):
     route:  { pts:[[x,y], ...], loop?:true, speed?:1.3, wait?:900 }   walks the points in order (back and forth unless loop),
             pausing `wait` ms at each; stops while you talk to them or stand in the way. Points are tiles; keep the
             straight lines between them on open ground (smoke.js checks).
     follow: true     walks behind Wren (Bea in the Prologue); never blocks the way.
     px:     "char_x" picks the sprite in the pixel view (else one is chosen by id); scale: drawn size (1 = the art's own).
   Scene steps: any dialogue list (a scene's text, a talk, a choice's reply) may hold these between lines. The box hides
   while they run, then the next line shows.
     { move:"npcId" | "wren", to:[x,y] | path:[[x,y], ...], speed?:3, nowait?:true }   walk there (nowait: don't wait for it)
     { face:"npcId" | "wren", dir:"up"|"down"|"left"|"right" | "@npcId" | "@wren" }        ("@...": turn toward them)
     { wait: ms }
     { fx:"shake" | "flash" | "fadeout" | "fadein", ms? }                               camera shake, white flash, fade to black and back
     { chapter:"Chapter 1", title:"Spring" }                                            a full-screen chapter card (about 3 s)
     { warp:{ map, x, y, dir } }                                                        moves Wren, behind a fade
     { sets:"flag" }                                                                    sets flags mid-scene (people appear or leave)
     { give:"cardId" }                                                                  a card for the collection, shown like a chest's
     { battle:"npcId" }                                                                 ends the scene and starts that NPC's duel (its win /
                                                                                        lose text carries the story on)
   Since v0.104 (Story's scene sheets, story/book1/scenes/):
     NOTE (designer, 2026-12-24): body poses with no frames of their own ("kneel", "sit", "lift", "hug", "ready", "lean", "work",
     "perch", "wipe", the limp's hitch) no longer squash or tilt the sprite: the person stands as drawn. Only "down" / "carried" /
     "tipped" turn the sprite on its side, and "hold" / "hand" / "carry" / "shuffle" add a prop. Stage with what the art has.
     { pose:"npcId" | "wren" | [ids], as:"down"|"kneel"|"sit"|"hold"|"hug"|"lift"|"carried"|"tipped"|"" }   a body pose until changed
                                                                                        ("" stands them up); an NPC's own `pose` field is
                                                                                        its pose whenever it's shown (people left lying down)
     { cam:[x,y] | "npcId" | "wren", speed?:6, nowait?:true }                           pan the camera there and hold; "wren" pans back
     { tint:"#rrggbb" | "none", a?:0.35, ms?:1500, shimmer?:true, nowait?:true }        a coloured wash over the screen that ramps from the
                                                                                        current one (the night passing; Seraphine's light)
     { fx:"spark", from:who, to:who, ms? }                                              a small light hopping from one person to another
     { fx:"flare", on:[ids] } · { fx:"sparks", at:[x,y] } · { fx:"puff", at:[x,y] }     light over their heads · a column of sparks · dust
     { fx:"blast", from:who, to:who, ms? }                                              a jet of fire from one to the other (the Stag's breath)
     { fx:"rise", on:"npcId" } · { fx:"smoke", on:"npcId" | [ids] }                     a summoned creature rises from the ground · someone
                                                                                        goes out as smoke (then hide them with a flag)
     { card:"spent" | "curl" | "burnt", title? }                                        shows a card as an object (not added to the collection)
     { sfx:"id" } · { music:"trackId" | "none" | "map" }                                a sound effect · a music cue, silence, or back to the map's
   A map's ambBy:[{ when, unless, loops:[ids], vel? }] keeps Music's ambience loops running (every matching entry adds its
     loops; music/sfx/README.md lists them); rpgAmbience starts and stops them as flags and maps change.
   NPC fields for scenes: `bump:true` (walking into it plays its talk and steps Wren back, no battle);
     follow:{ speed:3.4, leash:2.2, text } (a follower that lags; past `leash` tiles Wren slows to its pace and `text` plays);
     px:"@beam" | "@gate_down" | "@scorch" (drawn props). A map's `wrenSize:[{ when, unless, k }]` scales Wren (the Prologue child).
     A map's strings:[{ a:[x,y], b:[x,y], when, unless }] hangs a string of lanterns between two points (pixel view).
   Since v0.116 (Chapter 1): poses "work" (bent over a job, a slow bob), "lean" (on a pole) and "carry" (a sack on Wren's shoulders;
     Wren walks at 72%). A map's wrenPose:[{ when, unless, as }] keeps a pose on Wren while flags hold (a scene's pose step wins);
     an NPC's pose may be a list of { when, unless, as } too. Signs with hide:true aren't drawn (a chore at a machine, the hearth).
     A scene with now:true also plays the moment its flags hold after any talk or scene ends (the last chore, wherever it's done).
     ambBy entries may take rect:[x0,y0,x1,y1] (tiles where Wren must be: the wheel is heard only in the mill yard). The props
     "@sluice" / "@sluice_open" draw Calder Mill's sluice gate shut or lifted with water running under it.
   Since v0.118 (Chapter 2): { show:"tally" | "notice", n? } a close-up of a thing (Hesk's chalk tally: n is the count, a number or
     [{ when, unless, n }], first match; was:9 is last year's, rubbed out above. The notice prints RPG_TEXT.b1_notice on the hall's sheet).
     { freeze:true | false } holds everyone on their routes for a beat, even while lines show (the square goes still when Hattie
     shouts); it lifts by itself when the scene ends. A move's to:"@npcId" | "@wren" walks to one tile short of them, on its own side.
     PX_DECO "stove" (the hall's stove); px:"deco_goat" is a goat.
   Since v0.123 (Chapter 3): poses "perch" (sitting up on a rail or wall), "ready" (squared up to duel, feet apart: every duel in
     the book), "hand" (a hand held out: a handshake, an empty palm) and "wipe" (wiping a hand on the trousers). World fx
     { fx:"toss", from, to } (a deck box thrown in an arc) and { fx:"rustle", at:[x,y] } (reeds shaking: something's in there).
     { show:"nine", title? } opens Mads's tin (the nine cards); { show:"box", open? } is Hob's old deck box, mended with string.
     A trainer NPC's teach:{ turn, creature, attack, hit, charge, manifest } holds text keys shown in the battle the first time each
     happens (Jessa teaching as you play; src.html teachTick): your first turn, your first creature on the board, your first attack,
     the first enemy attack, your first charge, a Manifest you can afford.
   Since v0.141 (Chapter 4): a move's limp:true walks in a stepped rhythm (two steps, a hitch on the bad leg, the stick: Mads
     since the beam). { show:"crest" } is the back of Pell's academy deck (the crowned flame; n:5 fans out that many, Ch 8). Pose "shuffle" (sitting, turning
     a deck over and over in the hands). Props "@plate" (a plate on a table) and "@bowl" (a bowl of stew).
   Since v0.154 (Chapter 5): a trainer's myDeck:"hall" (on the NPC or in RPG_TRAINERS) lends you the branch hall's deck of your
     element for that duel (RPG_HALL_DECKS in collection.js). An NPC's layer:n draws people n tiles later too (folk on the wall walk,
     drawn over the palisade). Time of day "morning" / "afternoon" / "evening" for a day that passes (Ch 5's sun: RPG_B1_SUN in
     book1.js, one step per field fight). rpgB1Wild(id, el, filled, away) builds a field wild's win: the first fills the jar.
   Doors: a door tile ("D") with no open warp is locked; walking into it or pressing A at it plays the map's
     doors:{ "x,y": text spec } entry (else "gd_door_locked") and steps Wren back. An exit (">") with no open warp is locked only
     if doors names it (Ch 1: "Dad'll want you on the sacks first"; Wren steps back up into the room).
   Time of day: a map's tod:[{ when, unless, mode }] (first match) picks "day" | "dawn" | "dusk" | "night" | "fire" | "morning" | "afternoon" | "evening" (Ch 5's moving sun);
     interiors use "lamplit" at night. The pixel view lights the scene to match (worldpx.js).
   Since v0.157 (designer, 2026-12-24: scenes name places, not tiles): anywhere a step takes a tile (move to / path, cam, fx at /
     from / to) it can take "#name" or "#name:dx,dy" from the map's marks table (Hearthvale: regions.js, Story's ford-map.md names).
     When an area's layout changes, the marks move and the scenes follow. tools/scenes/check.js flags moves through walls and
     action off camera (a move with offcam:true is meant to be out of view; speed 60+ is a cut under a fade); tools/scenes/film.js
     saves a frame per beat and a contact sheet. New and restaged scenes use marks and pass the check.
   Since v0.155 (Chapter 6): { show:"scrap", n:"J. Tanner" } a scrap of paper with a name; { show:"bracket", rows:[[a, b], ...] } the
     bracket chalked on a board (quarter-finals, then blank semis and final). Props "@chalkboard" (the hall's board; flags b1_bk1-4
     chalk the pairs), "@stairs" (Calder Mill's flight up the left wall: use layer:-5 so people sit on it) and "@candle". An NPC
     with candle:true casts a small warm pool of light; time of day "candle" is a room after midnight lit only by those.
   Since v0.160 (Chapter 7): a map's ropes:[{ rect:[x0,y0,x1,y1], marks:[[x,y]], gap:[x0,x1], when, unless }] ropes out a ground on posts
     (chalk crosses on the marks; no rope across the gap on the north side). strings may take bunting:true (cloth pennants, no light).
     Props "@cards" (rows / cols on a table, or scatter:true on the ground), "@box" (Hob's box, open), "@coat" (a coat on a peg high
     on the wall), "@cup", "@jug" and "@stick" (Ch 9: a cider jug; a walking stick leaning); pose "stick" (a walking stick in the
     hand); { show:"badge" } (the tin badge, Ch 9); { show:"tally", four:4 } adds four marks apart from the count; "@chalkboard" with easel:true stands on legs. rpgB1Watch(w, e, wm, em, rounds) in book1.js stages a duel
     watched from the crowd. A trainer's musicHalf:"trackId" crossfades the battle music when the enemy is down to half life.
   Since v0.176 (the interlude, sheet 00b): { element:"fire" } sets the starting element mid-story (rpgPickElement: s.starter, the
     deck, flag b1_el_<el>; RPG_STORY.pickInStory hides the setup screen's element tiles). { show:"lid" } is Wren's practice box lid
     with CALDER chalked on it; { show:"first" } is Mads's first card (RPG_MADS_FIRST, by element). A trainer's myDeck may be a deck
     id (the Prologue's Stag: wind_starter). teach also takes overcharge / reaction (TCG #205). Props "@cbox" (one length of a table
     with the practice box of n.el; n.end "l"/"r"), "@bed" (with a sleeper), "@bedb" + "@bedf" (a bed someone sits up in: back half
     behind them with a negative layer, blanket in front), "@sillcard", "@pegs", "@wallmap" (Hattie's map, x 4-10 on the hall's back
     wall). Interiors can have marks too (hall_ford, house). */

const RPG_ACT_KEYS = ["move", "face", "wait", "fx", "chapter", "warp", "sets", "battle", "give", "pose", "cam", "tint", "card", "sfx", "music", "show", "freeze", "element"];
const RPG_WORLD_FX = { spark:1400, flare:700, sparks:2200, puff:600, rise:1100, smoke:1300, toss:650, rustle:700, blast:1100 };   // world-space effects and their default length (ms)
function rpgIsAct(e){ return !!e && typeof e === "object" && !e.choose && e.text == null && RPG_ACT_KEYS.some(k => e[k] != null); }

/* ---- Where an NPC stands, in tiles (top-left of its tile box, like n.x / n.y) ---- */
// A face step's direction: "up" | "down" | "left" | "right", or "@npcId" / "@wren" to turn toward someone (Ch 1: Wren looks at Dad).
function rpgFaceDir(m, who, dir){
  if (typeof dir !== "string" || dir[0] !== "@") return dir;
  const a = rpgActPoint(m, who), b = rpgActPoint(m, dir.slice(1)), dx = b[0] - a[0], dy = b[1] - a[1];
  return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
}
function rpgNpcXY(n){ return [n.fx != null ? n.fx : n.x, n.fy != null ? n.fy : n.y]; }
function rpgNpcById(m, id){ return (m.npcs || []).find(n => n.id === id && rpgOk(n)) || (m.npcs || []).find(n => n.id === id); }
// Back to where the map put them (on entering a map, so routes and scene moves start clean).
function rpgActorsReset(m){
  for (const n of m.npcs || []){
    if (n.home == null) n.home = [n.x, n.y];
    n.x = n.home[0]; n.y = n.home[1]; n.fx = n.fy = null; n.rt = null; n.walking = false;
    n.posed = n.rise = n.smoke = n.gone = n.lag = n.pin = undefined;
  }
  RPG.freeze = false; RPG.trail = []; RPG.wpose = null; RPG.camAt = null; RPG.tint = null; RPG.wfx = []; RPG.cue = null; RPG.ambT = 0;
}

/* ---- Scene steps ---- */
// Called by the dialogue (rpgDlgSettle) when the current entry is a step: start it; rpgActTick runs it.
function rpgActStart(d, e){
  if (d.act === e) return; d.act = e; e.t = 0;
  const m = rpgMap();
  if (e.sets != null){ rpgList(e.sets).forEach(rpgSetFlag); rpgStore(); e.done = true; return; }
  if (e.face){ const who = e.face === "wren" ? null : rpgNpcById(m, e.face), dir = rpgFaceDir(m, e.face, e.dir); if (who) who.dir = dir; else if (e.face === "wren") RPG.save.dir = dir; e.done = true; return; }
  if (e.chapter){ RPG.chap = { title: e.chapter, sub: e.title || "" }; setTimeout(rpgUI, 0); return; }
  if (e.give){ const c = LIB[e.give]; if (!c){ e.done = true; return; } RPG.save.collection.push(c.id); rpgStore(); rpgSting("sting-card"); RPG.reveal = { card:c, t:Date.now() }; setTimeout(rpgUI, 0); return; }
  if (e.battle){ const n = rpgNpcById(m, e.battle); setTimeout(() => { RPG.dlg = null; rpgUI(); if (n) rpgTrainer(n); }, 0); e.done = "battle"; return; }
  if (e.pose != null){ for (const id of rpgList(e.pose)){ if (id === "wren") RPG.wpose = e.as || null; else { const n = rpgNpcById(m, id); if (n) n.posed = e.as || null; } } e.done = true; return; }
  if (e.sfx){ rpgSfx(e.sfx, e.o); e.done = true; return; }
  if (e.music != null){ RPG.cue = e.music === "map" ? null : e.music; rpgMusic(RPG.cue || rpgMapMusic(), e.fade != null ? e.fade : e.music === "none" ? 0.15 : 1.2); e.done = true; return; }
  if (e.card){ RPG.reveal = { prop:e.card, title:e.title, t:Date.now() }; rpgSfx("card-reveal"); setTimeout(rpgUI, 0); return; }
  if (e.show === "nine"){ RPG.reveal = { set:rpgMadsNine(RPG.save), title:e.title || "The nine cards Mads sent" }; rpgSfx("card-reveal", { el:RPG.save.starter }); setTimeout(rpgUI, 0); return; }
  if (e.show === "first"){ const c = LIB[RPG_MADS_FIRST[RPG.save.starter]]; if (!c){ e.done = true; return; } RPG.reveal = { show:"first", card:c, title:e.title, t:Date.now() }; rpgSfx("card-reveal", { el:c.el }); setTimeout(rpgUI, 0); return; }
  if (e.show){ const n = Array.isArray(e.n) ? (e.n.find(rpgOk) || {}).n : e.n; RPG.reveal = { show:e.show, n, was:e.was, four:e.four, open:e.open, rows:e.rows, title:e.title, t:Date.now() }; setTimeout(rpgUI, 0); return; }
  if (e.freeze != null){ RPG.freeze = !!e.freeze; e.done = true; return; }
  if (e.element){ rpgPickElement(e.element); e.done = true; return; }
  if (e.cam != null){ const f = rpgCamFocus(); RPG.camAt = { x:f[0], y:f[1] };
    if (RPG.bg) RPG.bg = RPG.bg.filter(b => b.cam == null);   // a new camera move replaces one still running in the background (else neither arrives)
    e.cn = typeof e.cam === "string" && e.cam !== "wren" ? rpgNpcById(m, e.cam) : null; e.cto = e.cam === "wren" ? null : rpgActPoint(m, e.cam); if (e.nowait){ (RPG.bg = RPG.bg || []).push(e); e.done = true; } return; }
  if (e.tint != null){ const now = performance.now(), cur = rpgTintNow(now), to = e.tint === "none" ? [cur[0], cur[1], cur[2], 0] : [...rpgHex(e.tint), e.a != null ? e.a : 0.35];
    RPG.tint = { from:cur, to, t0:now, ms: e.ms != null ? e.ms : 1500, shimmer: !!e.shimmer }; e.until = RPG.tint.ms; if (e.nowait) e.done = true; return; }
  if (e.fx && RPG_WORLD_FX[e.fx]){ const now = performance.now(), ms = e.ms || RPG_WORLD_FX[e.fx], f = { kind:e.fx, t0:now, ms };
    if (e.from != null) f.from = rpgActPoint(m, e.from, 0.55); if (e.to != null) f.to = rpgActPoint(m, e.to, 0.55); if (e.at != null) f.at = rpgActPoint(m, e.at, 0.55);
    f.on = rpgList(e.on).map(id => id === "wren" ? "wren" : rpgNpcById(m, id)).filter(Boolean);
    for (const n of f.on) if (n !== "wren"){ if (e.fx === "rise") n.rise = { t0:now, ms }; if (e.fx === "smoke") n.smoke = { t0:now, ms }; }
    (RPG.wfx = RPG.wfx || []).push(f); e.until = ms; if (e.nowait) e.done = true; return; }
  if (e.fx){ RPG.fx = { kind: e.fx, t: performance.now(), ms: e.ms || (e.fx === "shake" ? 600 : e.fx === "flash" ? 500 : 900) }; if (e.fx === "fadeout") RPG.black = true; if (e.fx === "fadein") RPG.black = false; return; }
  if (e.warp){ const w = e.warp, s = RPG.save; rpgFade(() => { s.map = w.map; s.x = w.x; s.y = w.y; s.dir = w.dir || s.dir; RPG.cam = null; rpgActorsReset(RPG_MAPS[w.map]); rpgStore(); render(); }); return; }
  if (e.move){
    const near = typeof e.to === "string" && e.to[0] === "@" ? e.to.slice(1) : null;
    const pts = near ? [rpgActNear(m, e.move, near)] : (e.path || [e.to]).map(p => { const q = rpgMark(m, p) || [0, 0]; return [q[0], q[1]]; });
    if (e.move === "wren"){ const p = rpgPos(); e.who = { wren:true, pts, i:0, x:p.x - 0.5, y:p.y - 0.62 }; }
    else { const n = rpgNpcById(m, e.move); if (!n){ e.done = true; return; } const [x, y] = rpgNpcXY(n); e.who = { n, pts, i:0, x, y }; n.scripted = true; }
    // a new move for someone still walking in the background takes over from where they are (no two walks at once)
    if (RPG.bg) RPG.bg = RPG.bg.filter(b => !(b.move && b.move === e.move && b !== e));
    if (e.nowait){ (RPG.bg = RPG.bg || []).push(e); e.done = true; }
  }
}
// One tile short of `to`, on the mover's side (in n.x / n.y units).
function rpgActNear(m, who, to){
  const a = rpgActPoint(m, who), b = rpgActPoint(m, to), dx = a[0] - b[0], dy = a[1] - b[1], L = Math.hypot(dx, dy) || 1;
  return [b[0] + dx / L - 0.5, b[1] + dy / L - 0.62];
}
// Moves a walker toward its next point; true when it has arrived at the last one.
function rpgActWalk(w, dt, speed, limp){
  if (limp){ w.lt = (w.lt || 0) + dt; const ph = (w.lt % 1500) / 1500; speed *= ph < 0.5 ? 1.25 : ph < 0.72 ? 0.12 : ph < 0.88 ? 1 : 0.05; w.hitch = ph >= 0.5 && ph < 0.72; }
  let left = speed * dt / 1000;
  while (left > 0 && w.i < w.pts.length){
    const [tx, ty] = w.pts[w.i], dx = tx - w.x, dy = ty - w.y, L = Math.hypot(dx, dy);
    if (L > 1e-4) w.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    if (L <= left){ w.x = tx; w.y = ty; w.i++; left -= L; } else { w.x += dx / L * left; w.y += dy / L * left; left = 0; }
  }
  const s = RPG.save;
  if (w.wren){ const p = rpgPos(); p.x = w.x + 0.5; p.y = w.y + 0.62; s.x = p.tx = Math.floor(p.x); s.y = p.ty = Math.floor(p.y); if (w.dir) s.dir = w.dir; RPG.moving = w.i < w.pts.length; RPG.walk = (RPG.walk || 0) + speed * dt / 1000; }
  else { const n = w.n; n.fx = w.x; n.fy = w.y; n.x = Math.round(w.x); n.y = Math.round(w.y); if (w.dir) n.dir = w.dir; n.walking = w.i < w.pts.length; n.hitch = n.walking && !!w.hitch;
    if (!n.walking){ n.scripted = false; if (n.follow) n.pin = true; } }   // a follower placed by a scene stays there until Wren walks on
  return w.i >= w.pts.length;
}
// Runs background moves and the current step; returns true while a step is holding the dialogue.
function rpgActTick(dt, now){
  if (RPG.bg && RPG.bg.length) RPG.bg = RPG.bg.filter(e => e.cam != null ? !rpgCamStep(e, dt) : !rpgActWalk(e.who, dt, e.speed || 3, e.limp));
  const d = RPG.dlg, e = d && d.act; if (!e) return false;
  if (!e.done){
    e.t += dt;
    if (e.wait != null) e.done = e.t >= e.wait;
    else if (e.chapter){ e.done = e.t >= 3600 || (e.t > 700 && RPG.skipAct); if (e.done) RPG.chap = null; }
    else if (e.give || e.card || e.show) e.done = !RPG.reveal;
    else if (e.until != null) e.done = e.t >= e.until;
    else if (e.cam != null) e.done = rpgCamStep(e, dt);
    else if (e.fx) e.done = e.t >= (RPG.fx ? RPG.fx.ms : 0);
    else if (e.warp) e.done = !RPG.fade;
    else if (e.move) e.done = rpgActWalk(e.who, dt, e.speed || 3, e.limp);
  }
  RPG.skipAct = false;
  if (e.done === "battle") return true;
  if (e.done){ d.act = null; d.i++; rpgDlgSettle(d); if (d.i >= d.lines.length){ RPG.dlg = null; rpgUI(); d.then && d.then(); } else rpgUI(); }
  return true;
}

// A point for a step: [x, y] (a tile), "wren", or an NPC id; `up` lifts it from the feet toward the hands or head (tiles).
// A named place on this map ("#square", or "#square:1,-1" for a tile beside it): the map's marks table (regions.js / maps.js).
// Tiles pass through; anything else gives null.
function rpgMark(m, v){
  if (Array.isArray(v)) return v;
  if (typeof v !== "string" || v[0] !== "#") return null;
  const mm = /^#([a-z0-9_]+)(?::(-?[\d.]+),(-?[\d.]+))?$/.exec(v), t = mm && m && m.marks && m.marks[mm[1]];
  if (!t){ console.warn("unknown mark", v); return null; }
  return [t[0] + (mm[2] ? +mm[2] : 0), t[1] + (mm[3] ? +mm[3] : 0)];
}
function rpgActPoint(m, v, up){
  up = up || 0;
  const mk = rpgMark(m, v); if (mk) v = mk;
  if (Array.isArray(v)) return [v[0] + 0.5, v[1] + 0.62 - up];
  if (v === "wren"){ const p = rpgPos(); return [p.x, p.y - up * rpgWrenSize()]; }
  const n = rpgNpcById(m, v); if (!n) return [0, 0]; const [x, y] = rpgNpcXY(n); return [x + 0.5, y + 0.62 - up];
}
/* ---- Camera: the view follows Wren unless a scene has panned it (RPG.camAt, in the same units as rpgHeroXY) ---- */
function rpgCamFocus(){ return RPG.camAt ? [RPG.camAt.x, RPG.camAt.y] : rpgHeroXY(); }
// Moves the camera toward the step's target (a feet point) or back to Wren; true when it has arrived. Pans ease in and out
// (designer, 2026-12-24: no robotic slides): the camera speeds up from rest over about a third of a second, cruises at
// `speed` tiles/s and slows into its target. Speed 40+ is a cut (used under fades). Following a walking NPC keeps up with them.
function rpgCamStep(e, dt){
  const c = RPG.camAt; if (!c) return true;
  if (e.cn){ const [x, y] = rpgNpcXY(e.cn); e.cto = [x + 0.5, y + 0.62]; }   // following someone who is walking
  const t = e.cto ? [e.cto[0] - 0.5, e.cto[1] - 0.9] : rpgHeroXY(), dx = t[0] - c.x, dy = t[1] - c.y, L = Math.hypot(dx, dy);
  const top = e.speed || 6, s = dt / 1000, acc = top * 3, follow = !!(e.cn && e.cn.walking);
  e.v = Math.min(top * (follow ? 1.3 : 1), (e.v || 0) + acc * s, follow ? Infinity : Math.sqrt(2 * acc * L) + 0.4);
  const step = e.v * s;
  if (top >= 40 || L <= Math.max(step, 0.02) || reduceMotion()){ c.x = t[0]; c.y = t[1]; if (!e.cto) RPG.camAt = null; return !follow; }
  c.x += dx / L * step; c.y += dy / L * step; return false;
}
/* ---- Ambience loops (Music.loopSfx): the set the map's ambBy asks for now, kept in step every half second ---- */
function rpgAmbience(now){
  if (now - (RPG.ambT || 0) < 500) return; RPG.ambT = now;
  if (typeof Music === "undefined" || !Music.loopSfx) return;
  const m = RPG.save && !RPG.battle ? rpgMap() : null, want = {};
  if (m && rpgSoundOn()) for (const e of m.ambBy || []) if (rpgOk(e) && (!e.rect || (RPG.save.x >= e.rect[0] && RPG.save.y >= e.rect[1] && RPG.save.x <= e.rect[2] && RPG.save.y <= e.rect[3]))) for (const id of e.loops) want[id] = e.vel != null ? e.vel : 1;
  const have = RPG.amb || (RPG.amb = {});
  for (const id of Object.keys(have)) if (!(id in want)){ try { Music.stopSfx(id, { fade: id === "bell-alarm" ? 1.5 : 0.8 }); } catch(e){} delete have[id]; }
  for (const [id, v] of Object.entries(want)) if (have[id] !== v){ try { if (Music.loopSfx(id, { vel:v })) have[id] = v; } catch(e){} }
}
/* ---- Tint: a coloured wash that ramps between colours ---- */
function rpgHex(h){ const v = parseInt(String(h).replace("#", ""), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function rpgTintNow(now){
  const t = RPG.tint; if (!t) return [0, 0, 0, 0];
  const k = t.ms ? Math.min(1, (now - t.t0) / t.ms) : 1; return t.from.map((v, i) => v + (t.to[i] - v) * k);
}
// Wren's drawn size (1 = grown); the Prologue makes Wren a child.
function rpgWrenSize(){ const m = RPG.save && rpgMap(); const e = m && (m.wrenSize || []).find(rpgOk); return e ? e.k : 1; }
// Wren's pose from the map (a map's wrenPose:[{ when, unless, as }], e.g. "carry" while carrying the flour); a scene's pose step wins.
function rpgWrenPose(){ const m = RPG.save && rpgMap(); const e = m && (m.wrenPose || []).find(rpgOk); return e ? e.as : null; }
// An NPC's own pose: a string, or a list of { when, unless, as } (first match).
function rpgNpcPose(n){ const p = n.pose; if (!Array.isArray(p)) return p; const e = p.find(rpgOk); return e ? e.as : undefined; }
// How fast Wren may walk (a fraction of RPG_SPEED): a lagging follower past its leash holds Wren to its own pace; carrying is heavier.
function rpgLeadSlow(now, run){
  const m = rpgMap(), carry = (RPG.wpose || rpgWrenPose()) === "carry"; let k = carry ? 0.72 : run ? RPG_RUN : 1;   // no running with a sack on your shoulders
  for (const n of m.npcs || []){ const f = n.follow; if (!f || typeof f !== "object" || !rpgOk(n) || !rpgOk(f) || n.lag == null) continue;
    if (n.lag >= (f.leash || 2.2)){ k = Math.min(k, (f.speed || 3.4) / RPG_SPEED);
      if (f.text && !RPG.dlg && (!RPG.leashT || now - RPG.leashT > 30000)){ RPG.leashT = now; RPG.held = []; rpgPlay(f.text); } } }
  return k;
}
// A `bump` NPC (a cinder hound in the Prologue): walking into it plays its talk and steps Wren back. No battle.
function rpgBumpCheck(now){
  if (rpgBusy() || (RPG.bumpT && now < RPG.bumpT)) return;
  const m = rpgMap(), p = rpgPos();
  for (const n of m.npcs || []){ if (!n.bump || !rpgOk(n) || n.gone) continue;
    const [x, y] = rpgNpcXY(n), dx = p.x - (x + 0.5), dy = p.y - (y + 0.62), L = Math.hypot(dx, dy); if (L > 1.3) continue;
    for (let i = 0; i < 8; i++) rpgSlide(m, p, dx / (L || 1) * 0.09, dy / (L || 1) * 0.09, RPG_HIT, rpgWalkable);
    const s = RPG.save, tx = Math.floor(p.x), ty = Math.floor(p.y); s.x = p.tx = tx; s.y = p.ty = ty;
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    RPG.bumpT = now + 1500; RPG.held = []; rpgSfx("ui-error"); rpgPlay(n.talk || "b1_hound_growl"); return; }
}

/* ---- Routes and followers ---- */
function rpgActorsUpdate(dt, now){
  const s = RPG.save, m = rpgMap(); if (!s || !m) return;
  const p = rpgPos(), talking = RPG.dlg && RPG.talkNpc; if (!RPG.dlg) RPG.freeze = false;
  // Wren's trail, for followers
  const lp = RPG.lastP, moved = lp && lp.map === s.map ? Math.min(1, Math.hypot(lp.x - p.x, lp.y - p.y)) : 0; RPG.lastP = { x:p.x, y:p.y, map:s.map };
  if (RPG.camAt && !RPG.dlg) rpgCamStep(RPG.camDrift || (RPG.camDrift = {}), dt); else RPG.camDrift = null;   // a scene that ended without panning back: drift home
  const tr = RPG.trail || (RPG.trail = []), last = tr[tr.length - 1];
  if (!last || Math.hypot(last[0] - p.x, last[1] - p.y) > 0.08){ tr.push([p.x, p.y]); if (tr.length > 60) tr.shift(); }
  for (const n of m.npcs || []){
    if (!rpgOk(n) || n.scripted) continue;
    if (n.follow && n.pin){ if (moved < 1e-4) continue; n.pin = false; const [bx, by] = rpgNpcXY(n); RPG.trail = [[bx + 0.5, by + 0.62], [p.x, p.y]]; n.lag = undefined; }
    if (n.follow){
      // the point about 0.95 tiles back along the trail
      const f = typeof n.follow === "object" && rpgOk(n.follow) ? n.follow : null; if (!f) n.lag = undefined;
      if (f){ n.lag = (n.lag == null ? 0.95 : n.lag) + moved; n.lag -= Math.min((f.speed || 3.4) * dt / 1000, Math.max(0, n.lag - 0.95)); n.lag = Math.min(n.lag, 4.2); }
      let need = f ? n.lag : 0.95, q = [p.x, p.y + 0.01];
      for (let i = tr.length - 1; i > 0 && need > 0; i--){ const a = tr[i], b = tr[i - 1], L = Math.hypot(a[0] - b[0], a[1] - b[1]); if (L >= need){ q = [a[0] + (b[0] - a[0]) * need / L, a[1] + (b[1] - a[1]) * need / L]; need = 0; } else { need -= L; q = b; } }
      const ox = n.fx != null ? n.fx : n.x, oy = n.fy != null ? n.fy : n.y, nx = q[0] - 0.5, ny = q[1] - 0.62;
      n.walking = Math.hypot(nx - ox, ny - oy) > 0.01; if (n.walking) n.dir = Math.abs(nx - ox) > Math.abs(ny - oy) ? (nx > ox ? "right" : "left") : (ny > oy ? "down" : "up");
      n.fx = nx; n.fy = ny; n.x = Math.round(nx); n.y = Math.round(ny); continue;
    }
    const r = n.route; if (!r || !r.pts || r.pts.length < 2) continue;
    const st = n.rt || (n.rt = { i: 1, dirn: 1, wait: 0, x: n.x, y: n.y });
    n.walking = false;
    if (talking === n || (RPG.dlg && RPG.dlg.act) || RPG.freeze) continue;
    if (st.wait > 0){ st.wait -= dt; continue; }
    const [tx, ty] = r.pts[st.i], dx = tx - st.x, dy = ty - st.y, L = Math.hypot(dx, dy), sp = (r.speed || 1.3) * dt / 1000;
    if (L < 1e-4){   // arrived: pause, then the next point (round, or back and forth)
      st.wait = r.wait != null ? r.wait : 900;
      if (r.loop) st.i = (st.i + 1) % r.pts.length;
      else { if (st.i + st.dirn < 0 || st.i + st.dirn >= r.pts.length) st.dirn *= -1; st.i += st.dirn; }
      continue;
    }
    const k = Math.min(1, sp / L), nx = st.x + dx * k, ny = st.y + dy * k;
    // don't walk into Wren: stop if the feet would come within 0.75 tiles of hers, or the tile would land in her box
    const fxF = nx + 0.5, fyF = ny + 0.62, rx = Math.round(nx), ry = Math.round(ny);
    const inBox = rx >= Math.floor(p.x - RPG_HIT.hw) && rx <= Math.floor(p.x + RPG_HIT.hw) && ry >= Math.floor(p.y - RPG_HIT.up) && ry <= Math.floor(p.y + RPG_HIT.dn);
    if (Math.hypot(fxF - p.x, fyF - p.y) < 0.75 || inBox){ n.dir = Math.abs(p.x - fxF) > Math.abs(p.y - fyF) ? (p.x > fxF ? "right" : "left") : (p.y > fyF ? "down" : "up"); continue; }
    st.x = nx; st.y = ny; n.fx = nx; n.fy = ny; n.x = rx; n.y = ry; n.walking = true;
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  }
}

/* ---- Doors ---- */
// The text for a locked door at (x, y), or null if the door opens (or it isn't a door).
function rpgDoorLocked(m, x, y){
  const tile = rpgTile(m, x, y), spec = (m.doors || {})[x + "," + y];
  if (tile !== "D" && !(tile === ">" && spec)) return null;   // an exit (">") locks only if the map gives it words
  if ((m.warps || []).some(w => w.x === x && w.y === y && rpgOk(w))) return null;
  return rpgPickLine(spec) || (tile === "D" ? { text: "gd_door_locked" } : null);
}
// Wren stepped onto a locked door: say why and step back out (down from a door, up from an exit at the bottom of a room).
function rpgDoorBump(){
  const s = RPG.save, m = rpgMap(), t = rpgDoorLocked(m, s.x, s.y); if (!t) return false;
  const p = rpgPos(), dn = s.dir === "down"; s.y += dn ? -1 : 1; p.ty = s.y; p.tx = s.x; p.y = s.y + 0.5; s.dir = dn ? "down" : "up"; RPG.held = [];
  rpgPlay(t); return true;
}

/* ---- Time of day ---- */
function rpgTod(m){
  m = m || rpgMap(); const e = (m.tod || []).find(rpgOk);
  return e ? e.mode : "day";
}

/* ---- Overlays drawn on the map canvas in both views: flash, fades, black. The chapter card is HTML (rpgChapHTML). ---- */
function rpgChapHTML(){ const c = RPG.chap; return c ? `<div class="rpg-chap" aria-live="polite"><span>${esc(c.title)}</span><b>${esc(c.sub)}</b></div>` : ""; }
function rpgDrawActFx(c, W, H, now){
  if (RPG.tint){ const [r, g, b, a] = rpgTintNow(now);
    if (a > 0.003){ c.save(); c.fillStyle = `rgba(${r|0},${g|0},${b|0},${a.toFixed(3)})`; c.fillRect(0, 0, W, H);
      if (RPG.tint.shimmer){ c.globalCompositeOperation = "lighter";   // soft bands of light coming down, like a curtain let down
        for (let i = 0; i < 9; i++){ const x = (i + 0.5) * W / 9 + Math.sin(now / 900 + i * 1.7) * 14, y = ((now / 9 + i * 97) % (H * 1.6)) - H * 0.6;
          const gr = c.createLinearGradient(0, y, 0, y + H * 0.6); gr.addColorStop(0, `rgba(${r|0},${g|0},${b|0},0)`); gr.addColorStop(0.5, `rgba(${r|0},${g|0},${b|0},${(a * 0.7).toFixed(3)})`); gr.addColorStop(1, `rgba(${r|0},${g|0},${b|0},0)`);
          c.fillStyle = gr; c.fillRect(x - W / 22, y, W / 11, H * 0.6); } }
      c.restore(); }
    else if (RPG.tint.to[3] === 0 && now - RPG.tint.t0 > RPG.tint.ms) RPG.tint = null; }
  if (RPG.fx){ const f = RPG.fx, k = Math.min(1, (now - f.t) / f.ms);
    if (f.kind === "flash"){ c.fillStyle = `rgba(255,250,230,${(1 - k).toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (f.kind === "fadeout"){ c.fillStyle = `rgba(6,6,10,${k.toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (f.kind === "fadein"){ c.fillStyle = `rgba(6,6,10,${(1 - k).toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (k >= 1) RPG.fx = null; }
  else if (RPG.black){ c.fillStyle = "#06060a"; c.fillRect(0, 0, W, H); }
}
// Camera shake offset in pixels (the pixel view shifts its camera by this).
function rpgShake(now){ const f = RPG.fx; if (!f || f.kind !== "shake") return [0, 0]; const k = 1 - Math.min(1, (now - f.t) / f.ms), a = 5 * k; return [Math.round(Math.sin(now / 23) * a), Math.round(Math.cos(now / 31) * a)]; }

/* ---- A card shown as an object ({ card } step): Mads's spent practice card, whole, curling in the heat, then burned ---- */
function rpgSpentCardHTML(state){
  const burnt = state === "burnt", curl = state === "curl" || burnt;
  const bird = `<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M8 30c8-2 14-10 22-10 6 0 9 3 13 2l9-5-4 8c2 6-3 13-12 14-10 1-18-3-28-9z" fill="#7d6a52" opacity=".55"/><path d="M26 22c-2-7 3-14 10-15-3 4-3 8 0 12z" fill="#7d6a52" opacity=".4"/><circle cx="43" cy="24" r="1.3" fill="#3b2f22" opacity=".6"/></svg>`;
  return `<div class="spent${curl ? " curl" : ""}${burnt ? " burnt" : ""}" role="img" aria-label="${burnt ? "The spent card, its top corner burned away, a brown thumbprint on it" : curl ? "The spent card, its corner curling and smoking" : "A worn practice card, soft at the corners, with a brown smudge that might have been a wing"}">
    <div class="sp-face"><div class="sp-art">${bird}<i class="sp-smudge"></i></div><b>Practice</b><span>Spent. It doesn't do anything any more.</span>${burnt ? `<i class="sp-thumb"></i>` : ""}</div>${curl && !burnt ? `<i class="sp-smoke"></i>` : ""}</div>`;
}

/* ---- Close-ups ({ show } step): Hesk's chalk tally on the hall wall, the trials notice ---- */
// The interlude's element pick (Book 1, Hattie's class): a { element:"fire" } step sets the starting element, as the old setup
// screen did. The hall deck and Mads's cards follow it; the Starter collection still comes with Chapter 1's tin.
function rpgPickElement(el){
  const s = RPG.save; if (!s || !BASE_ELS.includes(el)) return;
  s.starter = el; s.deck = el + "_starter"; s.picked = true; rpgSetFlag("b1_el_" + el); rpgStore();
}
// Mads's first card, a year after the fire (TCG #205): one of the picked element's Starter basics, and one of the nine in the tin.
const RPG_MADS_FIRST = { fire:"pyre_dancer", water:"riverbank_sage", earth:"stonecaller", wind:"featherfall_hawk", lightning:"volt_runner" };
function rpgShowHTML(r){
  if (r.show === "first") return cardHTML(r.card, { cls:"bigcard" });
  if (r.show === "lid"){   // the interlude: Wren's practice box, the element's colour and sign on the lid, CALDER chalked across it
    const el = RPG.save ? RPG.save.starter : "wind";
    return `<div class="plid el-${el}" role="img" aria-label="The lid of a wooden card box painted ${esc(ELS[el])} with its sign, and CALDER chalked across it"><i class="pl-sign"></i><b>CALDER</b></div>`;
  }
  if (r.show === "tally"){
    const gates = n => { let h = ""; for (let i = 0; i < n; i += 5){ const k = Math.min(5, n - i); h += `<i class="tg">${"<b></b>".repeat(Math.min(4, k))}${k === 5 ? "<s></s>" : ""}</i>`; } return h; };
    const n = r.n || 31;
    const four = r.four ? `<div class="tl-four">${"<b></b>".repeat(+r.four || 4)}</div>` : "";   // Ch 9: four small marks apart from the count
    return `<div class="tally" role="img" aria-label="Chalk on dark stone: ${n} strokes in gates of five${r.was ? `, and above them, smaller and half rubbed out, last year's ${r.was}` : ""}${four ? ", and below them, set apart, four small marks in a row" : ""}">${r.was ? `<div class="tl-was">${gates(r.was)}</div>` : ""}<div class="tl-now">${gates(n)}</div>${four}</div>`;
  }
  if (r.show === "badge"){   // Ch 9: the tin badge pinned on Wren's coat: a plain stamped disc, the hall's B.F. and a single stroke for Tin
    return `<div class="tinb" role="img" aria-label="A small round badge of plain tin pinned to brown coat cloth, stamped B.F. HALL over one short line: the Tin licence"><i class="tb-pin"></i><div class="tb-disc"><b>B.F.</b><small>HALL</small><i class="tb-mark"></i></div></div>`;
  }
  if (r.show === "notice"){
    const L = (RPG_TEXT.b1_notice || []).filter(x => typeof x === "string"), head = L[0] || "", body = L.slice(1);
    const last = body.length ? body[body.length - 1] : "", m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(last), sig = m ? m[2] : "";
    if (m) body[body.length - 1] = m[1];
    return `<div class="notice" role="img" aria-label="${esc(L.join(" "))}"><b>${esc(head)}</b>${body.map(x => `<p>${esc(x)}</p>`).join("")}${sig ? `<em>${esc(sig)}</em>` : ""}<i class="nt-stamp">B.F.<br>HALL</i></div>`;
  }
  if (r.show === "box"){   // Ch 3: Hob's old deck box, mended at one corner with string (open: the string off, the lid up)
    return `<div class="dbox${r.open ? " open" : ""}" role="img" aria-label="${r.open ? "The old deck box with its string untied and its lid lifted: worn cards inside" : "An old card box, its corner mended with string tied in a knot"}"><i class="db-lid"></i><i class="db-body"></i><i class="db-cards"></i><i class="db-mend"></i><i class="db-string"></i></div>`;
  }
  if (r.show === "crest"){   // Ch 4: the back of Pell's academy deck: Cindergate's crowned flame, gold edges, new
    const one = (st = "") => `<div class="crest"${st}><i class="cr-flame"></i><i class="cr-crown"></i></div>`, n = Math.min(7, Math.max(1, +r.n || 1));
    if (n > 1)   // Ch 8: a fan of them (Pell's deck shuffled, his hand unplayed)
      return `<div class="crest-fan" role="img" aria-label="${n} playing cards fanned out, every back crimson and new gold with a crowned flame">${[...Array(n)].map((_, i) => one(` style="transform:rotate(${((i - (n - 1) / 2) * 11).toFixed(1)}deg)"`)).join("")}</div>`;
    return `<div class="crest" role="img" aria-label="The back of a playing card: crimson, edged in new gold, with a crowned flame in the middle"><i class="cr-flame"></i><i class="cr-crown"></i></div>`;
  }
  if (r.show === "scrap"){   // Ch 6: a scrap of paper out of Hattie's hat, a name in Teo's neat hand (n)
    return `<div class="scrap" role="img" aria-label="A folded scrap of paper that reads: ${esc(r.n || "")}"><b>${esc(r.n || "")}</b></div>`;
  }
  if (r.show === "bracket"){   // Ch 6: the bracket chalked on the hall's board; rows: [[a, b], ...] quarter-finals; their winners meet in pairs
    // (QF1 v QF2, QF3 v QF4) in the semis, then the final. Drawn as a real bracket (designer, 2026-12-28: the old lines didn't join).
    const qf = r.rows || [], W = 470, H = 316, x0 = 14, nameW = 104, gap = 6, sfX = x0 + nameW + 46, fX = sfX + 110, chX = fX + 96;
    const slot = (i, k) => 36 + (i * 2 + k) * 34 + i * 4;   // name rows: two per quarter-final
    const mid = i => (slot(i, 0) + slot(i, 1)) / 2, line = (a, b, c, d) => `<path d="M${a} ${b}H${c}V${d}"/>`;
    let g = "";
    qf.forEach((p, i) => { [0, 1].forEach(k => { const y = slot(i, k); g += `<text x="${x0}" y="${y + 5}">${esc(p[k] || "")}</text><path d="M${x0} ${y + 10}H${x0 + nameW}"/>`; });
      g += `<path d="M${x0 + nameW} ${slot(i, 0) + 10}V${slot(i, 1) + 10}"/><path d="M${x0 + nameW} ${mid(i) + 10}H${sfX - gap}"/>`; });
    const sf = [0, 1].map(j => (mid(j * 2) + mid(j * 2 + 1)) / 2 + 10);
    [0, 1].forEach(j => { const a = mid(j * 2) + 10, b = mid(j * 2 + 1) + 10;
      g += `<path d="M${sfX - gap} ${a}H${sfX + 70}V${b}H${sfX - gap}"/><path d="M${sfX + 70} ${sf[j]}H${fX - gap}"/>`; });
    g += `<path d="M${fX - gap} ${sf[0]}H${fX + 60}V${sf[1]}H${fX - gap}"/><path d="M${fX + 60} ${(sf[0] + sf[1]) / 2}H${chX}"/>`;
    g += `<text class="bk-h" x="${x0}" y="12">Quarter-finals</text><text class="bk-h" x="${sfX}" y="12">Semis</text><text class="bk-h" x="${fX}" y="12">Final</text>`;
    return `<div class="bracket" role="img" aria-label="Chalk on a blackboard: the bracket. ${qf.map(p => p[0] + " versus " + p[1]).join(". ")}. The first two winners meet in one semi-final, the other two in the other; then the final. The semis and final are still blank."><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg></div>`;
  }
  return "";
}
