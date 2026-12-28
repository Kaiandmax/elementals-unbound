/* Scene staging check (Game Dev, 2026-12-24 pattern): reads every scene text in RPG_TEXT headless and replays its steps on paper.
   Flags (1) a move whose straight line crosses a tile that isn't walkable (people and monsters walking through walls, houses,
   water), (2) an actor that moved during a beat and is off camera when the next line shows (action happening off screen),
   (3) an unknown "#mark". A fade out clears the beat (a cut). A move with through:true crosses on purpose (a monster diving into a hedge). A move with offcam:true is meant to happen out of view (people running off); speed 60+ is a cut. The camera is followed through cam steps (tiles, "#marks", NPCs, "wren"); until a scene's first cam
   step it is on Wren, whose place is known only after she moves, so beats before that aren't judged.
     node tools/scenes/check.js            every key        node tools/scenes/check.js b1_pro_   keys starting with that
   Exit code 1 if a key in STRICT (below) has a problem; the rest are reported for the restage loop. */
require(require("path").join(__dirname, "../engine.js"));
const S = globalThis.__sim, M = S.RPG_MAPS, T = S.RPG_TEXT, TILE = S.RPG_TILE;
const STRICT = /^(b1_pro_(light|attack|dadgo|reeds|dawn|sera_in|home)|b1_ch7_(overheard|qf2|duel|out|tanner|letbe|home)|b1_int_[a-z0-9_]+|b1_ch8_(semi|semi_win|final|won|lost)|b1_ch9_(counter|pin|tally|hall|mill)|b1_ch2_overheard|b1_ch3_pruett|b1_ch4_(waiting|landing)|b1_ch5_(wall|hedge|back))$/;   // restaged with marks: must be clean
const QUIET = 5;   // seconds of action with no line on screen before it's flagged (designer, 2026-12-28)
const QUIET_STRICT = /^b1_/;   // every Book 1 key that plays (the pacing pass, 2026-12-28)
const VW = 21 / 2, VH = 13 / 2;   // the view in tiles (half sizes)
const prefix = process.argv[2] || "";
// Which map a key plays on: the map whose NPCs it moves most, else whose scenes/NPC talk name it.
const npcMap = {}; for (const [id, m] of Object.entries(M)) for (const n of m.npcs || []) (npcMap[n.id] = npcMap[n.id] || new Set()).add(id);
// Where each NPC starts: its home tile; followers (Bea in the Prologue) are wherever Wren is, so unknown until they move.
// An id with several entries (one per chapter) starts at the entry nearest its first move's target (see firstAt).
const homes = (mid) => { const h = {}; for (const n of M[mid].npcs || []) (h[n.id] = h[n.id] || []).push(n.follow ? null : [n.x, n.y]); return h; };
const mark = (m, v) => { if (Array.isArray(v) && typeof v[0] === "number") return v; if (typeof v !== "string" || v[0] !== "#") return null;
  const mm = /^#([a-z0-9_]+)(?::(-?[\d.]+),(-?[\d.]+))?$/.exec(v), t = mm && m.marks && m.marks[mm[1]]; if (!t) return "bad";
  return [t[0] + (mm[2] ? +mm[2] : 0), t[1] + (mm[3] ? +mm[3] : 0)]; };
const walk = (m, x, y) => { const r = m.rows[Math.floor(y)]; return !!(r && TILE[r[Math.floor(x)]]); };
const crosses = (m, a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L * 3)), bad = [];
  for (let i = 1; i < n; i++){ const t = i / n, x = a[0] + (b[0] - a[0]) * t + 0.5, y = a[1] + (b[1] - a[1]) * t + 0.62;
    if (!walk(m, x, y)){ const k = Math.floor(x) + "," + Math.floor(y); if (!bad.includes(k)) bad.push(k); } } return bad; };
// Keys named by a map's scenes, NPC talk or signs (and the keys those chain to with { text }) play on that map.
const keyMap = {};
// A key chained after a warp step plays on the warp's map (the interlude: hall -> mill -> hall -> square).
const claim = (k, mid, seen = new Set()) => { if (typeof k !== "string" || seen.has(k)) return; seen.add(k); if (!(k in keyMap)) keyMap[k] = mid;
  let at = mid; for (const e of T[k] || []){ if (e && e.warp && M[e.warp.map]) at = e.warp.map; if (e && typeof e === "object" && typeof e.text === "string") claim(e.text, at, seen); } };
for (const [mid, m] of Object.entries(M)){ for (const sc of m.scenes || []) claim(sc.text, mid);
  for (const n of m.npcs || []){ for (const k of S.rpgSpecKeys(n.talk)) claim(k, mid); claim(n.win, mid); claim(n.lose, mid); } for (const sg of m.signs || []) claim(sg.text, mid); }
let problems = 0, strictBad = 0;
for (const [key, list] of Object.entries(T)){
  if (!key.startsWith(prefix) || !Array.isArray(list) || !list.some(e => e && typeof e === "object" && (e.move || e.cam != null))) continue;
  const movers = list.filter(e => e && e.move && e.move !== "wren").map(e => e.move), votes = {};
  for (const id of movers) for (const mid of npcMap[id] || []) votes[mid] = (votes[mid] || 0) + 1;
  const mid = keyMap[key] || Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0] || "hearthvale", m = M[mid], all = homes(mid), out = [];
  const pos = {}; for (const [id, hs] of Object.entries(all)) pos[id] = hs.length === 1 ? hs[0] : undefined;
  const firstAt = (id, b) => { const hs = (all[id] || []).filter(Boolean); if (!hs.length || !b) return null;
    return hs.reduce((best, h) => Math.hypot(h[0] - b[0], h[1] - b[1]) < Math.hypot(best[0] - b[0], best[1] - b[1]) ? h : best); };
  let cam = null, wren = null, beat = new Set(), quiet = 0, quietFrom = -1, dark = false;
  // (4) silent stretches (designer, 2026-12-28): long walks, pans and waits with no line on screen leave the player unsure what's
  // happening. Blocking moves (distance / speed), cam pans and waits add up between lines; a fade resets (a cut). Over QUIET s is flagged.
  const hush = (i, s) => { if (dark || s <= 0 || !(key in keyMap)) return; if (quietFrom < 0) quietFrom = i; quiet += s; };   // keys nothing plays (retired drafts) aren't judged
  const speak = (i) => { if (quiet > QUIET) out.push(`beat ${quietFrom}-${i}: ${quiet.toFixed(1)} s with nothing to read (walks, pans, waits): add a line or cut under a fade`); quiet = 0; quietFrom = -1; };
  const where = (v) => { const k = mark(m, v); if (k === "bad"){ out.push(`unknown mark ${v}`); return null; } if (k) return k; if (v === "wren") return wren; return pos[v] || firstAt(v, wren) || null; };
  list.forEach((e, i) => {
    if (typeof e === "string" || (e && (e.show || e.card || e.choose || e.battle || typeof e.text === "string" || Array.isArray(e.text) || e.chapter))) speak(i);
    if (typeof e === "string"){
      for (const id of beat){ const p = id === "wren" ? wren : pos[id], c = cam || wren;
        if (p && c && (Math.abs(p[0] - c[0]) > VW || Math.abs(p[1] - c[1]) > VH)) out.push(`beat ${i}: ${id} at ${p.map(Math.round)} is off camera (camera ${c.map(Math.round)}) at "${e.slice(0, 40)}"`); }
      beat.clear(); return; }
    if (!e || typeof e !== "object") return;
    if (e.move){ const pts = typeof e.to === "string" && e.to[0] === "@" ? [] : (e.path || [e.to]).map(where);
      if (e.move !== "wren" && pos[e.move] === undefined) pos[e.move] = firstAt(e.move, pts.find(Boolean));
      const from = e.move === "wren" ? wren : pos[e.move];
      // someone who starts off the walkable tiles (the barge on the river, Mads on the town wall, a monster in a hedge, Pell on
      // the landing stage over water) goes where tiles can't say: their walk isn't judged
      const free = from && !walk(m, from[0] + 0.5, from[1] + 0.62);
      // speed 60+ is a cut under a fade (Chapter 2's supper, the Prologue's Stag): no walk to check
      let a = from; for (const b of pts){ if (!b) continue; if (a && !free && !e.through && (e.speed || 3) < 60){ const bad = crosses(m, a, b); if (bad.length) out.push(`beat ${i}: ${e.move} walks through ${bad.slice(0, 4).join(" ")}${bad.length > 4 ? " ..." : ""} (${a.map(Math.round)} -> ${b.map(Math.round)})`); } a = b; }
      if (!e.nowait && (e.speed || 3) < 60){ let d = 0, q = from; for (const b of pts){ if (b && q) d += Math.hypot(b[0] - q[0], b[1] - q[1]); if (b) q = b; } hush(i, d / (e.speed || 3) * (e.limp ? 1.4 : 1)); }
      if (a){ if (e.move === "wren") wren = a; else pos[e.move] = a; } if (!e.offcam) beat.add(e.move); }
    if (e.wait) hush(i, e.wait / 1000);
    if (e.cam != null){ const c0 = cam || wren, nc = e.cam === "wren" ? wren : where(e.cam); if (!e.nowait && c0 && nc) hush(i, Math.hypot(nc[0] - c0[0], nc[1] - c0[1]) / (e.speed || 6)); cam = e.cam === "wren" ? null : nc; }
    if (e.fx === "fadeout"){ speak(i); dark = true; } if (e.fx === "fadein") dark = false;
    if (e.warp) { cam = null; wren = null; }
    if (e.fx === "fadeout" || e.chapter) beat.clear();   // a fade is a cut: whoever moved before it needn't be on camera after
  });
  speak(list.length);
  if (out.length){ problems++; const quietOnly = out.every(o => o.includes("nothing to read")), strict = quietOnly ? QUIET_STRICT.test(key) : STRICT.test(key); if (strict) strictBad++;
    console.log(`${strict ? "!! " : ""}${key} (${mid}):\n  ` + out.slice(0, 12).join("\n  ") + (out.length > 12 ? `\n  ... ${out.length - 12} more` : "")); }
}
console.log(`${problems} scene keys with notes${strictBad ? `, ${strictBad} of them must be clean` : ""}.`);
process.exit(strictBad ? 1 : 0);
