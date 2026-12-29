// CI smoke test: builds must load, every deck must be legal, and AI-vs-AI games must finish.
// Usage: bash tools/mk.sh && node tools/smoke.js   (env N = games, default 60)
require("./engine.js"); const S = globalThis.__sim;
const decks = Object.values(S.DECK_BY_ID); const N = +(process.env.N || 60);
let bad = 0;
// RPG data: maps are rectangles of known tiles, every reference points at something that exists, and every walkable tile is reachable.
{ const M = S.RPG_MAPS, err = (m, t) => { console.error(`rpg ${m}: ${t}`); bad++; };
  // Things with when/unless come and go with the story, so only unconditional ones count as permanent walls here.
  const fixed = o => o.when == null && o.unless == null;
  const walk = (m, x, y) => !!S.RPG_TILE[(m.rows[y]||"")[x]] && ![...(m.npcs||[]), ...(m.chests||[]), ...(m.signs||[])].some(o => fixed(o) && o.x===x && o.y===y);
  const keys = (where, spec) => { for (const k of S.rpgSpecKeys(spec)) if (!S.RPG_TEXT[k]) err(where, `text '${k}' missing`); };
  const ST = S.RPG_STORY; keys("story", [ST.intro, ST.pickPrompt, ST.startText].filter(Boolean));
  const st = S.RPG_START; if (!M[st.map] || !walk(M[st.map], st.x, st.y)) err("start", "start position is not walkable");
  for (const [id, m] of Object.entries(M)) {
    const w = m.rows[0].length;
    m.rows.forEach((r, y) => { if (r.length !== w) err(id, `row ${y} is ${r.length} wide, expected ${w}`); for (const ch of r) if (!(ch in S.RPG_TILE)) err(id, `unknown tile '${ch}' in row ${y}`); });
    for (const o of m.warps||[]) { if (!M[o.to]) err(id, `warp to missing map ${o.to}`); else if (!walk(M[o.to], o.tx, o.ty)) err(id, `warp lands on a solid tile ${o.to} ${o.tx},${o.ty}`); if (!S.RPG_TILE[m.rows[o.y][o.x]]) err(id, `warp at ${o.x},${o.y} is on a solid tile`); }
    for (const n of m.npcs||[]) { keys(`${id} npc ${n.id}`, n.talk); keys(`${id} npc ${n.id}`, n.after); keys(`${id} npc ${n.id} again`, n.again); keys(`${id} npc ${n.id} ambient`, n.ambient); for (const st of n.states||[]) keys(`${id} npc ${n.id} state`, st.talk); if (n.barks) keys(`${id} npc ${n.id} barks`, [n.barks.crown, ...(n.barks.breaks||[]), n.barks.held].filter(Boolean)); if (n.trainer && !S.RPG_TRAINERS[n.trainer]) err(id, `npc ${n.id} trainer ${n.trainer} missing`); if (!S.rpgSpecKeys(n.talk).length) err(id, `npc ${n.id} has no talk`); }
    for (const sg of m.signs||[]) { keys(`${id} sign`, sg.text); if (!S.rpgSpecKeys(sg.text).length) err(id, `sign at ${sg.x},${sg.y} has no text`); }
    for (const c of m.chests||[]) { if (c.minor ? !S.RPG_ROSTERS[c.minor.roster] || !(S.rpgMinorEssence(c).n > 0) : ![].concat(c.card).some(k => S.LIB[k])) err(id, `chest ${c.id} card ${c.card} missing`); keys(`${id} chest ${c.id}`, c.text && { text:c.text }); }
    for (const sc of m.scenes||[]) { keys(`${id} scene ${sc.id}`, sc.text); if (sc.end) keys(`${id} scene ${sc.id}`, sc.end); if (sc.at && !walk(m, sc.at[0], sc.at[1])) err(id, `scene ${sc.id} is on a solid tile`); }
    if (m.lost) keys(id, m.lost);
    if (Array.isArray(m.heal) && !walk(m, m.heal[0], m.heal[1])) err(id, "heal point is not walkable");
    if (m.heal && !Array.isArray(m.heal) && (!M[m.heal.map] || !walk(M[m.heal.map], m.heal.x, m.heal.y))) err(id, "heal point is not walkable");
    // flood fill from every warp landing / start, then every walkable tile should have been reached
    const seen = new Set(), q = [];
    if (st.map === id) q.push([st.x, st.y]);
    for (const m2 of Object.values(M)) for (const o of m2.warps||[]) if (o.to === id) q.push([o.tx, o.ty]);
    while (q.length) { const [x, y] = q.pop(), k = x + "," + y; if (seen.has(k) || !walk(m, x, y)) continue; seen.add(k); q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]); }
    let unreached = 0; m.rows.forEach((r, y) => [...r].forEach((ch, x) => { if (walk(m, x, y) && !seen.has(x+","+y)) unreached++; }));
    if (unreached) err(id, `${unreached} walkable tiles can't be reached`);
  }
  // Quests: every step points at a real place; every placed thing in a region can be walked up to.
  for (const q of S.RPG_QUESTS) for (const st of q.steps) { const a = st.at; if (!a || !M[a.map]) { err("quests", `${q.id}: step '${st.done}' has no place`); continue; }
    if (!M[a.map].rows[a.y] || a.x >= M[a.map].rows[0].length) err("quests", `${q.id}: step '${st.done}' points off the map`); }
  for (const [id, m] of Object.entries(M)) if (m.generated) for (const o of [...(m.npcs||[]), ...(m.chests||[]), ...(m.signs||[])])
    if (!o.float && ![[0,1],[1,0],[-1,0],[0,-1]].some(([dx,dy]) => S.RPG_TILE[(m.rows[o.y+dy]||"")[o.x+dx]])) err(id, `${o.id || o.text} at ${o.x},${o.y} can't be reached`);
  for (const [id, m] of Object.entries(M)) for (const sp of m.wilds||[]) if (sp.roster ? !S.RPG_ROSTERS[sp.roster] || !S.RPG_RANK_DECKS[sp.rank] : !S.RPG_ENCOUNTERS[sp.table]) err(id, `roaming ${sp.roster || sp.table} missing`);
  for (const [id, t] of Object.entries(S.RPG_ENCOUNTERS)) for (const e of t.list) if (!S.DECK_BY_ID[e.deck]) err("encounters", `${id}: deck ${e.deck} missing`);
  // Chests never hold a reserve Manifest (design/manifests.md: only the kept pool can be found).
  for (const [id, m] of Object.entries(M)) for (const c of m.chests||[]) for (const k of [].concat(c.card||[])) if (S.LIB[k] && S.LIB[k].reserve) err(id, `chest ${c.id} holds reserve card ${k}`);
  // Catalog confluences: every older basic is retired, and no prebuilt deck of that confluence uses one.
  for (const c of Object.values(S.LIB)) if (S.CATALOG_ELS.has(c.el) && !c.catalog && !c.manifest && !c.token && !c.retired) err("catalog", `${c.id} is an old ${c.el} basic but not retired`);
  // Designed catalogs: every signature recipe makes its own card, and the Forge always answers a legal same-type pick.
  for (const el of S.CATALOG_ELS){ const parts = S.CONFLUENCE[el], cat = Object.values(S.LIB).filter(c => c.catalog===el);
    const byName = n => Object.values(S.LIB).find(c => c.name===n && parts.includes(c.el) && !c.manifest && !c.catalog);
    for (const c of cat){ const ps = (c.sig||[]).map(byName); if (ps.length !== parts.length || ps.some(x=>!x)) { err("forge", `${c.id}: signature parents missing`); continue; }
      const r = S.forgePick(ps.map(p=>p.id)); if (!r || r.card !== c) err("forge", `${c.id}: signature makes ${r && r.card.id}`); }
    const pools = parts.map(e => Object.values(S.LIB).filter(c => c.el===e && !c.manifest && !c.token && !c.fused && !c.special && !c.recipe));
    for (let t = 0; t < 300; t++){ const f = pools[0][t % pools[0].length], rest = pools.slice(1).map(p => p.filter(c=>c.type===f.type)[(t*7) % Math.max(1, p.filter(c=>c.type===f.type).length)]);
      if (rest.some(x=>!x)) continue; const r = S.forgePick([f.id, ...rest.map(c=>c.id)]); if (!r || r.card.catalog!==el || r.card.type!==f.type) err("forge", `${el}: ${f.id} + ${rest.map(c=>c.id)} gave ${r && r.card.id}`); } }
  // Rosters: every rank of every roster can build a legal deck.
  for (const [rid, r] of Object.entries(S.RPG_ROSTERS)) for (const rank of Object.keys(S.RPG_RANK_DECKS)) for (let t = 0; t < 20; t++) {
    const e = S.rpgRosterPick(rid, rank, Math.random); if (!e || !S.DECK_BY_ID[e.deck]) { err("rosters", `${rid} ${rank}: no deck`); break; } }
  for (const [id, t] of Object.entries(S.RPG_TRAINERS)) if (!S.DECK_BY_ID[t.deck]) err("trainers", `${id}: deck ${t.deck} missing`);
  // Rewards (designer, 2026-12-19): every won duel gives essence of the enemy deck's own element, never a card, within the
  // configured range; elites and bosses pay more. Every basic card the shop sells has a price.
  for (const dk of decks.filter((d, i) => i % 5 === 0)) for (const kind of Object.keys(S.RPG_DROPS.essence)) for (let t = 0; t < 10; t++) {
    const r = S.rpgRollDrops(dk.id, kind, {}), e = r.essence;
    if (r.cards.length) err("drops", `${dk.id}: a duel dropped a card`);
    if (!e || e.el !== dk.el || !(e.n >= 1)) err("drops", `${dk.id} ${kind}: bad essence ${JSON.stringify(e)}`);
  }
  { const lo = () => 0, hi = () => 0.999, w = S.rpgEssenceRoll("fire_starter", "wild", { rnd:lo }), el = S.rpgEssenceRoll("fire_starter", "wild", { rnd:lo, elite:true }), bo = S.rpgEssenceRoll("fire_starter", "trainer", { rnd:hi, boss:true });
    if (!(el.n > w.n) || !(bo.n > el.n)) err("drops", `elite/boss rewards not larger: ${w.n} ${el.n} ${bo.n}`); }
  for (const d of Object.values(S.LIB)) if (S.rpgDeckable(d) && !d.manifest && S.RPG_DROPS.prices[d.r] == null) err("shop", `${d.id} (${d.r}) has no price`);
  // Chapter select (designer, 2026-12-28): every chapter starts on a walkable tile and opens from a chapter card that exists;
  // every flag a chapter's own keys set is covered by its jump (so a later chapter's start state can't go stale silently).
  if (S.RPG_STORY.chapters){ const C = S.RPG_STORY.chapters;
    C.forEach((c, i) => { if (c.fresh) return;
      const [map, x, y] = c.at || []; if (!S.RPG_MAPS[map] || !S.RPG_TILE[(S.RPG_MAPS[map].rows[y] || "")[x]]) err("chapters", `${c.id}: start ${map} ${x},${y} isn't walkable`);
      if (c.open && c.open.from && !(S.RPG_TEXT[c.open.from] || []).some(e => e && e.chapter === c.open.chapter)) err("chapters", `${c.id}: no "${c.open.chapter}" card in ${c.open.from}`);
      if (c.open && c.open.key && !S.RPG_TEXT[c.open.key]) err("chapters", `${c.id}: no key ${c.open.key}`);
      for (const el of ["fire", "water", "earth", "wind", "lightning"]){ const st = S.rpgChapterState(i, el); if (i > 2 && !st.flags["b1_el_" + el]) err("chapters", `${c.id}: no element flag`); } });
  }
  // Card binders (designer, 2026-12-23): every priced basic card can be infused by some binder, and every binder has a store in the world.
  for (const d of Object.values(S.LIB)) if (S.rpgDeckable(d) && !d.manifest && S.RPG_DROPS.prices[d.r] != null && !Object.values(S.RPG_BINDERS).some(b => S.rpgBinderCan(b, d))) err("binders", `${d.id} (${d.r}, ${d.el}): no binder crafts it`);
  { const at = new Set(); for (const m of Object.values(S.RPG_MAPS)) for (const n of m.npcs || []) if (n.binder){ const id = typeof n.binder === "string" ? n.binder : n.binder.id; if (!S.RPG_BINDERS[id]) err("binders", `${n.id}: unknown binder ${id}`); at.add(id); }
    for (const id of Object.keys(S.RPG_BINDERS)) if (!at.has(id)) err("binders", `binder ${id} has no store in the world`); }

}
// Death chains end: Crown of Wildfire against Bottomless Bog once looped forever (Balance, 2026-11-06).
{ const crown = Object.values(S.LIB).find(c => c.name==="Crown of Wildfire"), bog = Object.values(S.LIB).find(c => c.name==="Bottomless Bog");
  if (crown && bog && S.TOKENS.mudling){
    const P = [S.newPlayer(0, decks[0].id, "A", true, 15), S.newPlayer(1, decks[1].id, "B", true, 1000)];
    S.setG({ sim:true, P, log:[], turnNo:1, active:0, ui:{}, combat:null });
    P[0].auras.push(crown); P[1].auras.push(bog);
    for (let i = 0; i < 3; i++) S.summon(P[1], S.TOKENS.mudling);
    P[1].board.forEach(c => c.dmg = 1); P[1].board[0].dmg = 99;
    const t = Date.now(); try { S.checkDeaths(); } catch(e){ if (e !== S.OVER) throw e; }
    if (Date.now() - t > 2000) { console.error("death chain took", Date.now() - t, "ms"); bad++; }
  } }
// Adventure collection and deck builder: a new save owns its Starter set, can build a legal deck from it, never sees
// reserve or retired cards, and a saved deck plays a real game while registered.
{ const sv = S.rpgFixSave(S.rpgNewSave("water")), own = S.rpgOwned(sv);
  if (!S.rpgStarterSet("water").every(id => own.has(id))) { console.error("collection: new save lacks its Starter set"); bad++; }
  for (const el of ["fire","water","earth","wind","lightning"]) { const dk = S.DECK_BY_ID[el+"_starter"], set = new Set(S.rpgStarterSet(el)); if (dk && ![...dk.main, ...dk.manifests].every(id => set.has(id))) { console.error("collection: "+el+" Starter set lacks part of its Starter deck"); bad++; } }
  if ([...own].some(id => S.LIB[id].reserve || S.LIB[id].retired || S.LIB[id].el !== "water")) { console.error("collection: owns a reserve, retired or off-element card at start"); bad++; }
  const res = Object.values(S.LIB).find(d => d.reserve && d.el === "fire"); if (res) sv.collection.push(res.id);
  if (res && S.rpgOwned(sv).has(res.id)) { console.error("collection: a reserve card became buildable"); bad++; }
  const dr = S.rpgDraftFor(sv, "water"); if (S.rpgDeckProblems(dr, sv).length) { console.error("collection: starter draft is not legal:", S.rpgDeckProblems(dr, sv)); bad++; }
  if (S.rpgBuildableEls(sv).join() !== "water") { console.error("collection: buildable elements at start should be water only, got", S.rpgBuildableEls(sv)); bad++; }
  sv.beat.fire = true; if (S.RPG_COLL.starterSets === "beaten" && !S.rpgBuildableEls(sv).includes("fire")) { console.error("collection: beating a fire wild didn't give the fire Starter set"); bad++; }
  const bad1 = { el:"water", main: dr.main.slice(0, 9), manifests: dr.manifests }; if (!S.rpgDeckProblems(bad1, sv).length) { console.error("collection: a 9-card deck passed"); bad++; }
  const off = { el:"water", main:[...dr.main.slice(0, 9), S.rpgStarterSet("fire").find(id => !S.LIB[id].manifest)], manifests: dr.manifests }; if (!S.rpgDeckProblems(off, sv).length) { console.error("collection: an off-element card passed"); bad++; }
  // Confluence: its essence buys its designed cards, and with 10 of them and 4 of its Manifests a confluence deck is legal.
  { const cv = S.rpgFixSave(S.rpgNewSave("fire")), el = "steam", L = Object.values(S.LIB).filter(d => d.el === el && S.rpgDeckable(d));
    const b = L.filter(d => !d.manifest).slice(0, 10).map(d => d.id), m = L.filter(d => d.manifest).slice(0, 4).map(d => d.id);
    if (L.filter(d => !d.manifest).length !== 100) { console.error("collection: steam should sell 100 basic cards, got", L.filter(d => !d.manifest).length); bad++; }
    cv.collection.push(...b, ...m);
    if (!S.rpgBuildableEls(cv).includes(el)) { console.error("collection: a steam deck isn't buildable with 10 cards and 4 Manifests"); bad++; }
    const cd = { el, main:b, manifests:m }; if (S.rpgDeckProblems(cd, cv).length) { console.error("collection: steam deck rejected:", S.rpgDeckProblems(cd, cv)); bad++; }
    cv.decks.push({ id:"rpg:9", name:"Steam", ...cd }); cv.deck = "rpg:9"; const id = S.rpgUseDeck(cv), p = S.newPlayer(0, id, "You", true, 15);
    if (p.deck.length !== 20 || p.el !== el || p.chargeAs !== el) { console.error("collection: steam deck didn't load as a confluence deck"); bad++; }
    S.rpgDropDeck(id); }
  sv.decks.push({ id:"rpg:1", name:"Test", ...dr }); sv.deck = "rpg:1";
  const id = S.rpgUseDeck(sv), p = S.newPlayer(0, id, "You", true, 15);
  if (p.deck.length !== 20 || p.manifests.length !== 4 || p.el !== "water") { console.error("collection: a saved deck didn't load as 20 + 4"); bad++; }
  S.rpgDropDeck(id); if (S.DECK_BY_ID[id]) { console.error("collection: saved deck stayed registered"); bad++; }
  sv.decks[0].main[0] = "no_such_card"; if (S.rpgDeckOf(sv).id !== "water_starter") { console.error("collection: a broken saved deck didn't fall back to the Starter"); bad++; } }
// Mads's nine are Starter cards of the picked element; a confluence's first boss or contract gives its set of 4 once.
{ for (const el of ["fire", "water", "earth", "wind", "lightning"]){ const dk = S.DECK_BY_ID[el + "_starter"], nine = S.rpgMadsNine({ starter:el });
    if (new Set(nine).size !== 9 || nine.some(id => !dk.main.includes(id) && !dk.manifests.includes(id))) { console.error("mads: not nine Starter cards for", el, nine); bad++; } }
  for (const el of Object.keys(S.CONFLUENCE)){ const sv = S.rpgFixSave(S.rpgNewSave("fire")), set = S.rpgConfUnlock(sv, el);
    if (!set || new Set(set).size !== 4 || set.some(id => !S.LIB[id] || !S.LIB[id].manifest || S.LIB[id].el !== el || !S.rpgOwned(sv).has(id))) { console.error("unlock: bad set for", el, set); bad++; }
    if (S.rpgConfUnlock(sv, el) || sv.collection.length !== 4) { console.error("unlock: given twice", el); bad++; } }
  if (S.rpgConfUnlock(S.rpgNewSave("fire"), "water")) { console.error("unlock: a single element gave a set"); bad++; } }
// Buttons: every data-* attribute a <button> carries is one the page's click handler (onClick in src.html) listens for,
// or has its own closest("[data-x]") handler (the touch pad). The chapter select's buttons once did nothing for this reason.
{ const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), src = fs.readFileSync(path.join(root, "src.html"), "utf8");
  const m = src.match(/function onClick\(e\)\{\s*const el = e\.target\.closest\("([^"]+)"/);
  if (!m) { console.error("buttons: onClick's selector not found in src.html"); bad++; }
  else { const files = ["src.html", ...fs.readdirSync(path.join(root, "rpg")).filter(f => f.endsWith(".js")).map(f => "rpg/" + f)];
    const texts = files.map(f => [f, fs.readFileSync(path.join(root, f), "utf8")]), all = texts.map(t => t[1]).join("\n");
    const have = new Set([...m[1].matchAll(/\[data-([a-z0-9-]+)\]/g)].map(x => x[1]));
    for (const [f, t] of texts) for (const b of t.matchAll(/<button\b[^>]*?\sdata-([a-z0-9-]+)=/g))
      if (!have.has(b[1]) && !all.includes(`closest("[data-${b[1]}]")`)) { console.error(`buttons: data-${b[1]} (${f}) isn't in onClick's selector, so clicks on it do nothing`); bad++; have.add(b[1]); } } }
// 3D overworld: every model id the renderer asks for exists in art3d/models.
{ const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "art3d", "models");
  const want = ["hero", "anims_general", "anims_move", ...Object.values(S.RPG3D_MOBS).flat(), ...S.RPG3D_FOLK, ...S.RPG3D_GUILD, ...S.RPG3D_HOUSES, ...Object.values(S.RPG3D_TREES).flat(), "rock_a", "rock_b"];
  for (const id of new Set(want)) if (!fs.existsSync(path.join(dir, id + ".glb"))) { console.error("3D: missing model", id); bad++; } }
// Pixel overworld: every image the renderer asks for exists in artpx.
{ const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "artpx");
  const want = [...new Set(Object.values(S.PX_GROUND).map(g => "tex_" + g[0])), ...Object.values(S.PX_OBJ).flat(), ...S.PX_HOUSES, ...Object.values(S.PX_MOBS).flat(), "chest", ...Object.values(S.PX_HERO), ...S.PX_FOLK.young, ...S.PX_FOLK.old, S.PX_FOLK.guard, ...Object.values(S.PX_NPC_BEAST), ...Object.values(S.PX_FURN).flat(), ...Object.values(S.PX_STRUCT), ...Object.values(S.PX_WALK), ...Object.values(S.PX_DECO).map(d => d.img)];
  for (const id of new Set(want)) if (!fs.existsSync(path.join(dir, id + ".png"))) { console.error("pixel: missing image", id); bad++; } }
// Book 1 (v0.89): NPC routes keep to open ground, NPC sprites exist, scene steps name people on that map, locked doors have words.
{ const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..", "artpx"), M = S.RPG_MAPS, E = (t) => { console.error("book1:", t); bad++; };
  for (const [id, m] of Object.entries(M)) for (const n of m.npcs || []){
    if (n.px && n.px !== "fx_fire" && n.px[0] !== "@" && !fs.existsSync(path.join(dir, n.px + ".png"))) E(`${id} ${n.id}: missing sprite ${n.px}`);
    const pts = n.route && n.route.pts; if (!pts) continue;
    if (pts[0][0] !== n.x || pts[0][1] !== n.y) E(`${id} ${n.id}: a route starts where the NPC stands`);
    const segs = pts.map((p, i) => [p, pts[i + 1] || (n.route.loop ? pts[0] : null)]).filter(s => s[1]);
    for (const [a, b] of segs) for (let t = 0; t <= 1.0001; t += 0.1){ const x = Math.round(a[0] + (b[0] - a[0]) * t), y = Math.round(a[1] + (b[1] - a[1]) * t);
      if (!S.RPG_TILE[(m.rows[y] || "")[x]]) { E(`${id} ${n.id}: route crosses a solid tile at ${x},${y}`); break; } } }
  const people = {}; for (const [id, m] of Object.entries(M)) for (const n of m.npcs || []) (people[n.id] = people[n.id] || new Set()).add(id);
  // Named places (2026-12-24): every map's marks stand on open ground; steps may name them as "#name" or "#name:dx,dy".
  const marks = new Set(); for (const [id, m] of Object.entries(M)) for (const [k, t] of Object.entries(m.marks || {})){ marks.add(k);
    if (!S.RPG_TILE[(m.rows[t[1]] || "")[t[0]]]) E(`${id}: mark ${k} at ${t} is not on open ground`); }
  const walkSteps = (list, where) => { for (const e of S.rpgList(list)){ if (!e || typeof e !== "object") continue;
      for (const k of ["move", "face", "battle"]) if (e[k] && e[k] !== "wren" && !people[e[k]]) E(`${where}: scene step names nobody: ${e[k]}`);
      for (const k of ["pose", "on", "from", "to", "at", "cam"]) for (const v of (typeof e[k] === "string" ? [e[k]] : Array.isArray(e[k]) && typeof e[k][0] === "string" ? e[k] : []))
        { if (v[0] === "#"){ if (!marks.has(v.slice(1).split(":")[0])) E(`${where}: scene step ${k} names an unknown mark: ${v}`); continue; }
          const w = k === "to" && v[0] === "@" ? v.slice(1) : v; if (w !== "wren" && !people[w]) E(`${where}: scene step ${k} names nobody: ${v}`); }
      for (const p of Array.isArray(e.path) ? e.path : []) if (typeof p === "string" && (p[0] !== "#" || !marks.has(p.slice(1).split(":")[0]))) E(`${where}: path names an unknown mark: ${p}`);
      if (e.fx && !["shake", "flash", "fadeout", "fadein", "spark", "flare", "sparks", "puff", "rise", "smoke", "toss", "rustle", "blast"].includes(e.fx)) E(`${where}: unknown fx ${e.fx}`);
      if (e.card && !["spent", "curl", "burnt"].includes(e.card)) E(`${where}: unknown card ${e.card}`);
      if (e.show && !["tally", "notice", "nine", "box", "crest", "scrap", "bracket", "lid", "first", "badge"].includes(e.show)) E(`${where}: unknown close-up ${e.show}`);
      if (e.give && !S.LIB[e.give]) E(`${where}: gives a missing card ${e.give}`);
      if (e.warp && (!M[e.warp.map] || !S.RPG_TILE[(M[e.warp.map].rows[e.warp.y] || "")[e.warp.x]])) E(`${where}: warps onto a solid tile`);
      for (const o of S.rpgList(e.choose)) walkSteps(o.then, where); } };
  for (const [k, list] of Object.entries(S.RPG_TEXT)) walkSteps(list, "text " + k);
  for (const [id, m] of Object.entries(M)) for (const n of m.npcs || []) for (const [k, key] of Object.entries(n.teach || {})){   // in-battle teaching lines
    if (!["turn", "creature", "attack", "hit", "charge", "manifest", "overcharge", "reaction"].includes(k)) E(`${id} ${n.id}: unknown teach trigger ${k}`);
    if (!S.RPG_TEXT[key]) E(`${id} ${n.id}: teach text '${key}' missing`); }
  for (const [id, m] of Object.entries(M)) for (const [xy, spec] of Object.entries(m.doors || {})){ const [x, y] = xy.split(",").map(Number);
    if (!"D>".includes((m.rows[y] || "")[x] || "?")) E(`${id}: door words at ${xy}, which isn't a door or an exit`);
    for (const k of S.rpgSpecKeys(spec)) if (!S.RPG_TEXT[k]) E(`${id}: door ${xy} text '${k}' missing`); }
  for (const [id, m] of Object.entries(M)) for (const t of m.tod || []) if (!["day", "dawn", "dusk", "night", "fire", "lamplit", "morning", "afternoon", "evening", "candle"].includes(t.mode)) E(`${id}: unknown time of day ${t.mode}`);
}
// Freeform movement: the hero's box slides along walls and never walks through one (start house: walls all round).
{ const m = S.RPG_MAPS.house; S.RPG.save = { map:"house", opened:{}, flags:{} };
  const p = { x:4.5, y:5.62 }; for (let i = 0; i < 100; i++) S.rpgSlide(m, p, 0, -0.1, S.RPG_HIT, S.rpgWalkable);
  if (p.y < 1.2 || !S.rpgBoxFree(m, p.x, p.y, S.RPG_HIT, S.rpgWalkable)) { console.error("movement: walked into the north wall", p); bad++; }
  const q = { x:2.5, y:4.62 }; for (let i = 0; i < 50; i++) S.rpgSlide(m, q, -0.1, -0.1, S.RPG_HIT, S.rpgWalkable);
  if (q.x < 1.2 || q.y < 1.2) { console.error("movement: a diagonal went through a corner", q); bad++; }
  S.RPG.save = null; }
// Region deck leans (design/enemies.md): every named deck exists, and a Copper fields roll leans on its listed decks.
{ for (const [k, R] of Object.entries(S.RPG_ROSTERS)) for (const [el, L] of Object.entries(R.decks || {})) for (const id of Object.keys(L)) if (!S.DECK_BY_ID[id] || S.DECK_BY_ID[id].el !== el) { console.error("rosters:", k, "leans on a missing or wrong-element deck", id); bad++; }
  const n = {}; let x = 1; const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3000; i++){ const p = S.rpgRosterPick("fields", "copper", rnd); n[p.deck] = (n[p.deck] || 0) + 1; }
  if (!(n.fire_swarm > n.fire_pyro * 1.4)) { console.error("rosters: fields doesn't lean on fire_swarm", n); bad++; } }
// Hand-placed decorations: known kinds, inside their map, and never standing on a door, warp, person, sign or chest.
for (const [id, list] of Object.entries(S.PX_PLACE)){ const m = S.RPG_MAPS[id]; if (!m) { console.error("decor: no map", id); bad++; continue; }
  for (const [k, x, y] of list){ const tx = Math.floor(x), ty = Math.floor(y - 0.01), d = S.PX_DECO[k];
    if (!d) { console.error("decor: unknown kind", k, "on", id); bad++; continue; }
    if (tx < 0 || ty < 0 || ty >= m.rows.length || tx >= m.rows[0].length) { console.error("decor: off the map", id, k, x, y); bad++; continue; }
    if (d.flat || d.hang) continue;
    const ch = m.rows[ty][tx], hit = [...(m.npcs||[]), ...(m.signs||[]).filter(sg => !sg.hide), ...(m.chests||[]), ...(m.warps||[])].find(o => o.x === tx && o.y === ty);   // hidden signs belong on their decor
    if (ch === "D" || (m.rows[ty-1] && m.rows[ty-1][tx] === "D") || hit) { console.error("decor: blocks a door or thing", id, k, x, y); bad++; } } }
// Dialogue: every key a choice or conditional insert points at exists; tokens and portrait tags resolve.
{ for (const [k, list] of Object.entries(S.RPG_TEXT)) for (const key of S.rpgEntryKeys(list)) if (!S.RPG_TEXT[key]) { console.error(`text ${k}: choice or insert points at missing key '${key}'`); bad++; }
  const known = /^\{(they|them|their|theirs|themself|They|Them|Their|Theirs|Themself|[^{}|]+\|[^{}]+)\}$/;
  const lineOf = e => typeof e === "string" ? [e] : e && e.choose ? e.choose.flatMap(o => [o.label || "", ...[].concat(o.then || []).flatMap(lineOf)]) : e && e.text ? [].concat(e.text).flatMap(lineOf) : [];
  for (const [k, list] of Object.entries(S.RPG_TEXT)) for (const l of [].concat(list).flatMap(lineOf)) for (const tok of l.match(/\{[^{}]*\}/g) || []) if (!known.test(tok)) { console.error(`text ${k}: unknown token ${tok}`); bad++; }
  S.RPG.save = { flags:{}, wren:{ look:"a", pron:"she" } };
  const t = S.rpgSubst("{they} said {their} piece. {They} {is|are} ready, {son|daughter|child}."), sp = S.rpgSpeaker("[PORTRAIT: Grin] Mads: Hello.");
  if (t !== "She said her piece. She is ready, daughter.") { console.error("pronoun tokens:", t); bad++; }
  S.RPG.save.wren.pron = "they"; const t2 = S.rpgSubst("Is {they} here? {they} {is|are}.");
  if (t2 !== "Is they here? They are.") { console.error("pronoun tokens (they):", t2); bad++; }
  if (sp[0] !== "Mads" || sp[1] !== "Hello." || sp[2] !== "Grin") { console.error("portrait tag:", sp); bad++; }
  S.RPG.save.flags.x = true; if (!S.rpgOk({ when:"x", unless:"!x" }) || S.rpgOk({ when:"!x" })) { console.error("'!flag' conditions"); bad++; }
  S.RPG.save = null; }
for (const d of decks) if (!d.main || !d.main.length || !d.manifests || !d.manifests.length) { console.error("empty deck", d.id); bad++; }
(async () => {
  let done = 0, draws = 0;
  for (let i = 0; i < N; i++) {
    const a = decks[(i * 7) % decks.length], b = decks[(i * 13 + 5) % decks.length];
    try { const r = await S.newGame(a.id, b.id, 15, [3, 3]); if (r === "you" || r === "enemy") done++; else draws++; }
    catch (e) { console.error(`game ${a.id} vs ${b.id} threw:`, e && e.stack || e); bad++; }
  }
  // Boss fights (design/bosses.md): phases must happen and games must still finish.
  const BOSS = { bars:[8, 8], slowStart:true, clearOnBreak:true, breakHeal:3 }; let bossDone = 0, broke = 0; const BN = Math.max(6, N >> 2);
  for (let i = 0; i < BN; i++) {
    const a = decks[(i * 11) % decks.length], b = decks[(i * 5 + 2) % decks.length];
    try { const r = await S.newGame(a.id, b.id, 15, [3, 3], { boss: BOSS }); if (r === "you" || r === "enemy") bossDone++; if ((S.getG().P[1].phase || 1) > 1) broke++; }
    catch (e) { console.error(`boss game ${a.id} vs ${b.id} threw:`, e && e.stack || e); bad++; }
  }
  if (bossDone < BN * 0.9) { console.error(`boss games: only ${bossDone}/${BN} decided`); bad++; }
  if (!broke) { console.error("boss games: no phase break ever happened"); bad++; }
  console.log(`${decks.length} decks, ${N} games: ${done} decided, ${draws} undecided, ${bad} errors; boss games ${bossDone}/${BN} decided, ${broke} reached phase 2+`);
  if (bad || draws > N * 0.1) process.exit(1);
})();
