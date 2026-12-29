/* ---------------- RPG layer: overworld (owner: Game Dev) ----------------
   A top-down tile map, walked freely (collision is per tile). Battles run on the existing engine through newGame().
   Everything that touches the page is inside functions that only run in the browser, so the
   headless sims (tools/engine.js) load this file without side effects. */
const RPG_T = 16, RPG_SAVE_KEY = "eu.save.v1";
let RPG_VW = 21, RPG_VH = 13;   // the view in tiles; RPG_VW widens to 23 or 25 on wide screens (rpgFitView, designer 2026-12-28), RPG_VH stays 13
const RPG_TILE = { ".":1, ",":1, "=":1, "f":1, "D":1, "_":1, ">":1, "w":1, "v":1, "S":1, "+":1, "b":1, "a":1, "A":1, "F":1, ":":1, "h":1,
  "N":1, "k":1, "c":1,
  "s":0, "V":0, "#":0, "~":0, "R":0, "H":0, "W":0, "t":0, "P":0, "o":0, "Q":0, "T":0, "^":0, "|":0, "X":0, "I":0, "n":0, "U":0,
  "L":0, "B":0, "G":0, "Z":0, "K":0, "C":0 };
const RPG_DIRS = { up:[0,-1], down:[0,1], left:[-1,0], right:[1,0] };
const RPG = { active:false, save:null, held:[], pos:null, moving:false, walk:0, dlg:null, reveal:null, fade:null, battle:null,
  canvas:null, ctx:null, raf:0, last:0, cam:null, grace:0, eraseArm:false, pad:{}, toast:null, card:null, cue:null, introShown:false, mobs:[], mobsMap:null, panel:null, banner:null };

// el: the starting element. Book 1 picks it in the story (the interlude, RPG_STORY.pickInStory): a new save then starts on
// a stand-in (wind) with picked:false until the { element } scene step sets it.
function rpgNewSave(el){
  const picked = !!el; el = el || "wind";
  return { v:1, starter:el, deck:el+"_starter", picked, map:RPG_START.map, x:RPG_START.x, y:RPG_START.y, dir:RPG_START.dir,
    flags:{}, opened:{}, collection:[], decks:[], beat:{}, wins:0, losses:0, steps:0, seen:{}, created:Date.now(),
    wren: Object.assign({ look:"a", pron:"they" }, RPG.newWren || {}) };
}
function rpgValidSave(s){ return !!s && s.v===1 && RPG_MAPS[s.map] && typeof s.x==="number" && typeof s.y==="number" && typeof s.deck==="string"; }
function rpgLoad(){ try { const s = JSON.parse(localStorage.getItem(RPG_SAVE_KEY)); return rpgFixSave(s); } catch(e){ return null; } }
// Saves from before a map was replaced (e.g. the old small Act I maps) restart at the house, keeping progress.
function rpgFixSave(s){
  if (!s || s.v !== 1 || typeof s.deck !== "string") return null;
  if (!RPG_MAPS[s.map] || !RPG_TILE[rpgTile(RPG_MAPS[s.map], s.x, s.y)]) Object.assign(s, { map:RPG_START.map, x:RPG_START.x, y:RPG_START.y, dir:RPG_START.dir });
  s.seen = s.seen || {}; s.decks = s.decks || []; s.beat = s.beat || {};
  if (RPG_STORY.saveFix) RPG_STORY.saveFix(s);   // the story's own upgrades (Book 1: saves from before the interlude skip it)
  return s;
}
function rpgStore(){ if (!RPG.save) return; try { localStorage.setItem(RPG_SAVE_KEY, JSON.stringify(RPG.save)); } catch(e){} }
function rpgMap(){ return RPG_MAPS[RPG.save.map]; }
function rpgTile(m, x, y){ return (m.rows[y] || "")[x] || "#"; }
function rpgThingAt(m, x, y, talk){
  const s = RPG.save;
  const at = o => o.x===x && o.y===y && rpgOk(o) && (!o.follow || talk);
  const n = (m.npcs||[]).find(at); if (n) return { kind:"npc", o:n };
  const c = (m.chests||[]).find(at); if (c) return { kind:"chest", o:c, open:!!s.opened[c.id] };
  const g2 = (m.signs||[]).find(at); if (g2) return { kind:"sign", o:g2 };
  return null;
}
function rpgWalkable(m, x, y){ return !!RPG_TILE[rpgTile(m,x,y)] && !rpgThingAt(m,x,y); }
function rpgText(key){ return (RPG_TEXT[key] || ["("+key+")"]).slice(); }
function rpgSay(lines, then){
  const d = { lines: (Array.isArray(lines) ? lines : rpgText(lines)).slice(), i:0, sel:0, then }; rpgDlgSettle(d);
  if (!d.lines.length){ then && then(); return; }
  RPG.dlg = d; rpgUI();
}

/* ---- Entering and leaving the overworld ---- */
function rpgOpen(){
  RPG.save = RPG.save || rpgLoad(); RPG.active = true; RPG.cam = null;
  if (!RPG.save && RPG_STORY.intro && !RPG.introShown){ RPG.card = { lines: rpgText(RPG_STORY.intro), i:0, skip:true, then: rpgIntroDone }; rpgMusic(RPG_STORY.introMusic); }
  render();
}
function rpgIntroDone(){ RPG.introShown = true; RPG.card = null; render(); }
function rpgQuit(){ rpgStore(); RPG.active = false; RPG.amb = {}; if (typeof Music !== "undefined" && Music.stopSfx) try { Music.stopSfx(); } catch(e){} cancelAnimationFrame(RPG.raf); RPG.raf = 0; render(); }
function rpgBegin(el){ RPG.save = rpgNewSave(el); RPG.grace = 2; rpgStore(); RPG.cam = null; render(); if (!rpgCheckScenes(true) && RPG_STORY.startText) rpgSay(RPG_STORY.startText); }

/* ---- Movement: freeform. The hero has a float position (feet, in tile units) and a small box that
   collides with the tile map, sliding along walls and nudged round corners. s.x / s.y stay the tile
   under the feet, so warps, areas, scenes and saves keep working on tiles. ---- */
const RPG_SPEED = 4.4, RPG_RUN = 1.65, RPG_HIT = { hw:0.27, up:0.2, dn:0.1 };   // tiles per second; box half-width and reach above/below the feet
// The live position. Anything that sets s.x / s.y / s.map directly (warps, losing a fight, the playtest menu) re-centres it.
function rpgPos(){
  const s = RPG.save, p = RPG.pos;
  if (!p || p.map !== s.map || p.tx !== s.x || p.ty !== s.y) RPG.pos = { map:s.map, tx:s.x, ty:s.y, x:s.x + 0.5, y:s.y + 0.62 };
  return RPG.pos;
}
// Where to draw the hero as a tile-sized box (top-left, in tiles): feet sit near the box's bottom edge.
function rpgHeroXY(){ const p = rpgPos(); return [p.x - 0.5, p.y - 0.9]; }
function rpgBoxFree(m, x, y, h, walk){
  // The pixel view collides on a fine grid built from what's drawn (rpgPxColl in worldpx.js); people, signs and chests
  // still block their tile, all but its top quarter.
  const fine = walk === rpgWalkable && typeof rpgPxColl === "function" ? rpgPxColl(m) : null;
  if (fine){
    const C = PX_FINE, CW = fine.W * C, CH = fine.H * C;
    const cx0 = Math.floor((x - h.hw) * C), cx1 = Math.floor((x + h.hw - 1e-6) * C), cy0 = Math.floor((y - h.up) * C), cy1 = Math.floor((y + h.dn - 1e-6) * C);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) if (cx < 0 || cy < 0 || cx >= CW || cy >= CH || fine.c[cy * CW + cx]) return false;
    for (let ty = Math.floor(y - h.up); ty <= Math.floor(y + h.dn - 1e-6); ty++) for (let tx = Math.floor(x - h.hw); tx <= Math.floor(x + h.hw - 1e-6); tx++)
      if (rpgThingAt(m, tx, ty) && y + h.dn > ty + 0.25) return false;
    return true;
  }
  const x0 = Math.floor(x - h.hw), x1 = Math.floor(x + h.hw - 1e-6), y0 = Math.floor(y - h.up), y1 = Math.floor(y + h.dn - 1e-6);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (!walk(m, tx, ty)) return false;
  return true;
}
// Move p by (dx, dy) one axis at a time. Blocked on one axis with no input on the other: slide toward a gap within ~half a tile.
function rpgSlide(m, p, dx, dy, h, walk){
  const x0 = p.x, y0 = p.y;
  const axis = (ax, d, other) => {
    if (!d) return;
    const nx = ax ? p.x + d : p.x, ny = ax ? p.y : p.y + d;
    if (rpgBoxFree(m, nx, ny, h, walk)){ p.x = nx; p.y = ny; return; }
    if (other) return;
    for (const k of [0.15, 0.3, 0.45]) for (const sg of [1, -1]){
      const ox = ax ? 0 : sg*k, oy = ax ? sg*k : 0;
      if (rpgBoxFree(m, nx + ox, ny + oy, h, walk) && rpgBoxFree(m, p.x + Math.sign(ox)*Math.abs(d), p.y + Math.sign(oy)*Math.abs(d), h, walk)){
        if (ax) p.y += sg*Math.abs(d); else p.x += sg*Math.abs(d); return; }
    }
  };
  axis(true, dx, dy); axis(false, dy, dx);
  return Math.hypot(p.x - x0, p.y - y0);
}
// Sprinting (designer, 2026-12-23): hold Shift, hold the gamepad's B / X button, or tap Run on the touch pad (a toggle).
function rpgRunning(){ return !!(RPG.shift || (RPG.pad && RPG.pad.run) || RPG.runToggle); }
// Input as a vector: every held direction key adds in (diagonals), else the gamepad stick or the touch pad.
function rpgInputVec(){
  let vx = 0, vy = 0;
  for (const d of new Set(RPG.held)){ const v = RPG_DIRS[d]; if (v){ vx += v[0]; vy += v[1]; } }
  if (!vx && !vy && RPG.pad.vx != null && (RPG.pad.vx || RPG.pad.vy)){ vx = RPG.pad.vx; vy = RPG.pad.vy; }
  else if (!vx && !vy && rpgPadDir()){ const v = RPG_DIRS[rpgPadDir()]; vx = v[0]; vy = v[1]; }
  const L = Math.hypot(vx, vy); return L ? [vx / Math.max(1, L), vy / Math.max(1, L), RPG.held[RPG.held.length-1] || rpgPadDir()] : null;
}
function rpgFaceOf(vx, vy, last){
  if (Math.abs(vx) > Math.abs(vy) + 0.05) return vx > 0 ? "right" : "left";
  if (Math.abs(vy) > Math.abs(vx) + 0.05) return vy > 0 ? "down" : "up";
  return last && RPG_DIRS[last] ? last : (vy > 0 ? "down" : "up");   // a true diagonal keeps the latest key's facing
}
// The tile in front of the hero (for talking, signs, chests), plus the two either side of it.
function rpgFrontTiles(){
  const s = RPG.save, p = rpgPos(), d = RPG_DIRS[s.dir], cy = p.y - 0.15;
  const fx = p.x + d[0]*0.75, fy = cy + d[1]*0.8, side = d[0] ? [0, 1] : [1, 0];
  return [[fx, fy], [fx + side[0]*0.4, fy + side[1]*0.4], [fx - side[0]*0.4, fy - side[1]*0.4]].map(([x, y]) => [Math.floor(x), Math.floor(y)]);
}
function rpgFront(){ return rpgFrontTiles()[0]; }
function rpgBusy(){ return !!(RPG.dlg || RPG.reveal || RPG.fade || RPG.battle || RPG.card || RPG.panel); }
function rpgUpdate(dt, now){
  const s = RPG.save; if (!s) return;
  if (!RPG.fade && !RPG.panel) rpgMobsUpdate(dt, now);
  if (RPG.fade){ RPG.fade.t += dt; if (!RPG.fade.done && RPG.fade.t >= RPG.fade.ms/2){ RPG.fade.done = true; RPG.fade.mid && RPG.fade.mid(); } if (RPG.fade && RPG.fade.t >= RPG.fade.ms) RPG.fade = null; RPG.moving = false; return; }
  RPG.moving = false;
  rpgBarksUpdate(now); rpgAmbience(now);
  rpgActorsUpdate(dt, now);
  if (rpgActTick(dt, now)) return;
  if (rpgBusy()) return;
  rpgBumpCheck(now); if (rpgBusy()) return;
  const v = rpgInputVec(); if (!v) return;
  const m = rpgMap(), p = rpgPos(), [vx, vy, last] = v;
  s.dir = rpgFaceOf(vx, vy, last);
  let left = RPG_SPEED * rpgLeadSlow(now, rpgRunning()) * dt / 1000, moved = 0; if (rpgBusy()) return;
  const stuck = !rpgBoxFree(m, p.x, p.y, RPG_HIT, rpgWalkable), walk = stuck ? () => true : rpgWalkable;   // never trap the hero inside something solid
  while (left > 1e-6){ const st = Math.min(left, 0.12); moved += rpgSlide(m, p, vx*st, vy*st, RPG_HIT, walk); left -= st; }
  if (moved > 1e-4){ RPG.moving = true; RPG.walk = (RPG.walk || 0) + moved; } else RPG.bump = now;
  const tx = Math.floor(p.x), ty = Math.floor(p.y);
  if (tx !== s.x || ty !== s.y){ s.x = tx; s.y = ty; p.tx = tx; p.ty = ty; rpgArrive(); }
}
// Walk-cycle frame for drawing: 0 standing, else alternating 1 / 2 by distance walked.
function rpgStepFrame(){ return RPG.moving ? 1 + (Math.floor((RPG.walk || 0) * 3.2) % 2) : 0; }
function rpgArrive(){
  const s = RPG.save, m = rpgMap();
  s.steps++; if (RPG.grace > 0) RPG.grace--;
  rpgReveal(); rpgAreaCheck();
  const w = (m.warps||[]).find(o=>o.x===s.x && o.y===s.y && rpgOk(o));
  if (w){ RPG.held = RPG.held.filter(d=>d===w.dir); RPG.lastTalk = null; return rpgFade(()=>{ s.map = w.to; s.x = w.tx; s.y = w.ty; s.dir = w.dir || s.dir; RPG.cam = null; RPG.grace = Math.max(RPG.grace, 1); rpgStore(); render(); rpgCheckScenes(true); }); }
  rpgStore();
  if (rpgDoorBump()) return;
  if (rpgCheckScenes(false)) return;
}
function rpgFade(mid, ms){ RPG.fade = { t:0, ms: ms || (reduceMotion() ? 120 : 420), mid }; }

/* ---- Talking, signs, chests ---- */
function rpgAction(){
  if (RPG.card){ rpgCardNext(); return; }
  if (RPG.reveal){ RPG.reveal = null; rpgUI(); if (RPG.after){ const f = RPG.after; RPG.after = null; f(); } return; }
  if (RPG.dlg && RPG.dlg.act){ RPG.skipAct = true; return; }
  if (RPG.dlg){ const d = RPG.dlg;
    if (rpgChoices(d.lines[d.i]).length) return rpgChoose(d.sel || 0);
    d.i++; rpgDlgSettle(d); if (d.i >= d.lines.length){ RPG.dlg = null; rpgUI(); d.then && d.then(); } else rpgUI(); return; }
  if (rpgBusy()) return;
  const s = RPG.save, m = rpgMap(); let th = null;
  for (const [fx, fy] of rpgFrontTiles()){ th = rpgThingAt(m, fx, fy, true); if (th) break; }
  if (!th){ const d = RPG_DIRS[s.dir];   // across a desk or counter: Teo and Sowerby are behind theirs (Ch 2)
    for (const [fx, fy] of rpgFrontTiles()) if (rpgTile(m, fx, fy) === "t" && !rpgThingAt(m, fx, fy, true)){ th = rpgThingAt(m, fx + d[0], fy + d[1], true); if (th && th.kind === "npc") break; th = null; } }
  if (!th){   // else the nearest thing within reach on the side you're facing
    const p = rpgPos(), d = RPG_DIRS[s.dir]; let best = 1.35;
    for (const o of [...(m.npcs||[]), ...(m.signs||[]), ...(m.chests||[])]){ if (!rpgOk(o)) continue;
      const ox = o.x + 0.5 - p.x, oy = o.y + 0.6 - p.y, L = Math.hypot(ox, oy); if (L < best && (ox*d[0] + oy*d[1]) / (L || 1) > 0.35){ const t2 = rpgThingAt(m, o.x, o.y, true); if (t2){ best = L; th = t2; } } }
  }
  if (!th){ for (const [fx, fy] of rpgFrontTiles()){ const t = rpgDoorLocked(m, fx, fy); if (t) return rpgPlay(t); } return; }
  if (th.kind==="sign"){
    const x = rpgPickLine(th.o.text), o = th.o;
    return rpgPlay(x && o.sets && !x.sets ? { ...x, sets:o.sets } : x, o.show === "mads" ? () => { RPG.reveal = { set:rpgMadsNine(s), title:"The nine cards Mads sent" }; rpgSfx("card-reveal", { el:s.starter }); render(); } : null);
  }
  if (th.kind==="chest"){
    if (th.open) return rpgSay("chest_empty");
    const c = th.o;
    if (c.minor){   // minor chests hold essence; cards (Manifests, loot cards) come from named chests
      const e = rpgMinorEssence(c); s.opened[c.id] = true; rpgAddEssence(s, e); rpgStore(); rpgSting(c.stinger || "sting-card");
      return rpgSay([`You found ${e.n} ${ELS[e.el]} essence.`], () => rpgPlay(c.text || c.sets ? { text:c.text, sets:c.sets } : null));
    }
    const d = LIB[rpgList(c.card).find(id=>LIB[id])]; if (!d) return rpgSay(["(This chest's card is missing: "+(c.card||c.id)+")"]);
    s.opened[c.id] = true; s.collection.push(d.id); rpgStore();
    rpgSting(c.stinger || "sting-card"); rpgSfx("card-reveal", { el:d.el });
    RPG.reveal = { card:d, t:Date.now() };
    if (c.text || c.sets) RPG.after = () => rpgPlay({ text:c.text, sets:c.sets });
    render(); return;
  }
  if (th.kind==="npc"){
    const n = th.o, back = { up:"down", down:"up", left:"right", right:"left" }; RPG.talkNpc = n;
    if (!n.still) n.dir = back[s.dir];
    // world states: `states` (first whose `when`/`unless` hold), then `again` (talking to them twice in a row), then talk / after
    const met = "met_" + n.id, nf = Object.keys(rpgFlags()).length, again = RPG.lastTalk === n.id && RPG.lastTalkFlags === nf && rpgFlags()[met];
    RPG.lastTalk = n.id; const mark = () => { rpgSetFlag(met); RPG.lastTalkFlags = Object.keys(rpgFlags()).length; };   // "again" ends when any flag changes
    const st = (n.states || []).find(rpgOk);
    if (st) return rpgPlay(rpgPickLine(st.talk) || null, mark), mark();
    if (n.trainer && !(n.flag && s.flags[n.flag])) return rpgMusicPrep(RPG_TRAINERS[n.trainer]), rpgPlay(rpgPickLine(again && n.again ? n.again : n.talk) || {}, ()=>{ mark(); rpgTrainer(n); });
    const x = rpgPickLine(again && n.again ? n.again : n.trainer && n.after ? n.after : n.talk);
    // a card binder (binder:"id" or { id, when, unless }, checked before the talk) opens their counter after their words
    const bind = typeof n.binder === "string" ? n.binder : n.binder && rpgOk(n.binder) ? n.binder.id : null;
    mark(); return rpgPlay(x && n.sets && !x.sets ? { ...x, sets:n.sets } : x, bind ? () => rpgBinderOpen(bind) : null);
  }
}

/* ---- Battles ---- */
function rpgPick(list){ const tot = list.reduce((a,e)=>a+(e.w||1),0); let r = Math.random()*tot; for (const e of list){ r -= (e.w||1); if (r<0) return e; } return list[list.length-1]; }
function rpgTrainer(n){ const t = RPG_TRAINERS[n.trainer]; if (!t) return; RPG.held = []; rpgFade(()=>rpgBattle({ kind:"trainer", npc:n.id, flag:n.flag, win:n.win || n.id+"_win", lossOk:!!(t.lossOk || n.lossOk), lose:n.lose || n.id+"_lose", lostFlag:n.lostFlag, survive:t.survive, deck:t.deck, level:t.level, lifeMod:t.lifeMod||0, hall:(t.myDeck || n.myDeck) === "hall", lend:DECK_BY_ID[t.myDeck || n.myDeck] ? (t.myDeck || n.myDeck) : null, boss:t.boss, contract:t.contract, name:t.name || n.name, music:t.music || n.music || "battle-contract", musicHalf:t.musicHalf || n.musicHalf, barks:rpgBarks(n.barks), teach:rpgTeach(n.teach), grace:3 }), reduceMotion() ? 150 : 700); }
// In-battle teaching on an NPC: { turn:"key", ... } -> { turn:[lines], ... } (src.html teachTick shows each once).
function rpgTeach(t){ if (!t) return null; const o = {}; for (const [k, key] of Object.entries(t)) if (RPG_TEXT[key]) o[k] = rpgText(key).filter(x => typeof x === "string"); return o; }
// Boss barks on an NPC: { crown:"key", breaks:["key", ...], held:"key" } -> the lines themselves.
function rpgBarks(k){ if (!k) return null; const L = key => key && RPG_TEXT[key] ? rpgText(key) : null; return { crown:L(k.crown), breaks:(k.breaks||[]).map(L), held:L(k.held) }; }
function rpgBattle(b){
  const mine = b.lend || (b.hall ? rpgHallDeck(RPG.save) : rpgUseDeck(RPG.save));   // myDeck:"hall": the branch hall's deck of your element (Ch 3, Ch 5); myDeck:"<deck id>": that deck (the Prologue's Stag)
  if (!DECK_BY_ID[b.deck] || !mine) { RPG.fade = null; return rpgSay(["(Missing deck: "+b.deck+")"]); }
  b.myDeck = mine; RPG.battle = b; cancelAnimationFrame(RPG.raf); RPG.raf = 0; RPG.fade = null;
  rpgMusic(b.music, 0.9);
  newGame(mine, b.deck, 15 + b.lifeMod, [3, b.level], { boss:b.boss, name:b.name, barks:b.barks, survive:b.survive, teach:b.teach, musicHalf:b.musicHalf });
}
/* ---- Rewards: a won duel gives essence of the enemy deck's element (see RPG_DROPS) ---- */
function rpgEssenceRoll(deckId, kind, o){
  const dk = DECK_BY_ID[deckId]; if (!dk) return null;
  const [lo, hi] = RPG_DROPS.essence[kind] || RPG_DROPS.essence.wild, rnd = (o && o.rnd) || Math.random;
  let n = lo + Math.floor(rnd() * (hi - lo + 1));
  n *= RPG_DROPS.tier[dk.tier] || 1;
  if (o && o.elite) n *= RPG_DROPS.elite;
  if (o && o.boss) n *= RPG_DROPS.boss;
  if (CONFLUENCE[dk.el]) n *= RPG_DROPS.confluence;
  return { el:dk.el, n: Math.max(1, Math.round(n)) };
}
// Kept for callers that expect the old shape: { cards:[], essence:{ el, n } }.
function rpgRollDrops(deckId, kind, o){ return { cards:[], essence: rpgEssenceRoll(deckId, kind, o) }; }
function rpgAddEssence(s, e){ if (!e) return; s.essence = s.essence || {}; s.essence[e.el] = (s.essence[e.el] || 0) + e.n; }
// Called once when a duel launched from the overworld ends in a win: rolls the drop and banks it right away.
function rpgSettle(){
  const b = RPG.battle; if (!b || b.settled || !g || !g.over) return; b.settled = true;
  rpgSting(b.survive ? "sting-exalted" : g.over==="you" ? "sting-victory" : "sting-defeat");   // a duel you only have to last ends in a rescue, not a win
  if (g.over!=="you" || g.survived) return;
  const s = RPG.save, edk = DECK_BY_ID[b.deck];
  if (edk){ s.beat = s.beat || {}; for (const e of (CONFLUENCE[edk.el] || [edk.el])) s.beat[e] = true; } b.loot = rpgRollDrops(b.deck, b.kind, { elite:b.elite, boss:!!b.boss });
  rpgAddEssence(s, b.loot.essence);
  if (edk && (b.boss || b.contract)) b.loot.unlock = rpgConfUnlock(s, edk.el);   // a confluence's first boss or contract
  rpgStore();
}
function rpgDropHTML(){
  const b = RPG.battle; if (!b || g.over!=="you") return "";
  const e = (b.loot || {}).essence; if (!e) return "";
  const have = (RPG.save.essence || {})[e.el] || 0, shop = rpgDeckEl(e.el), where = Object.values(RPG_BINDERS).filter(b => rpgBinderEls(b, RPG.save).includes(e.el)).map(b => b.name);
  return `<div class="rpg-drop"><span class="lbl">Reward</span><span class="rpg-ess el-${e.el}">+${e.n} ${esc(ELS[e.el])} essence</span><span class="muted">You have ${have}.${shop && where.length ? ` A card binder infuses cards with it: ${esc(where.join(" or "))}.` : ""}</span></div>`;
}
function rpgEndBattle(fled){
  const b = RPG.battle, res = fled ? "fled" : (g && g.over), s = RPG.save;
  if (g) g.id = Math.random(); g = null; RPG.battle = null; if (b) rpgDropDeck(b.myDeck); RPG.grace = b ? b.grace : 2; RPG.cam = null;
  rpgMobAfter(b, res);
  let msg = null;
  if (res==="you"){ s.wins++; if (b.kind==="trainer" && RPG_TEXT[b.win]) msg = { text:b.win, sets:b.flag }; else if (b.flag) rpgSetFlag(b.flag); }
  else if ((res==="enemy" || res==="draw") && b && b.lossOk){   // a story duel that goes on either way (the trials final)
    s.losses++; msg = { text: RPG_TEXT[b.lose] ? b.lose : null, sets: rpgList(b.lostFlag) };
  }
  else if (res==="enemy" || res==="draw"){
    s.losses++;
    const m = rpgMap(), a = rpgAreaAt(m, s.x, s.y), h = rpgHealPoint(m, a);
    msg = { text: (a && a.lost) || m.lost || "lost" };
    s.map = h.map; s.x = h.x; s.y = h.y; s.dir = "down";
  }
  const un = res==="you" && b && b.loot && b.loot.unlock;
  if (un){ RPG.reveal = { set:un, title:`You unlocked ${ELS[LIB[un[0]].el]}: four Manifests` }; if (msg) RPG.after = () => rpgPlay(msg); msg = null; }
  rpgStore(); render(); if (msg) rpgPlay(msg);
}
// Where you wake up after losing: the map's heal point ([x, y] on this map, or { map, x, y }), else the start.
function rpgHealPoint(m, a){
  const h = (a && a.heal) || m.heal; if (Array.isArray(h)) return { map:RPG.save.map, x:h[0], y:h[1] };
  if (h && h.map) return h;
  return { map:RPG_START.map, x:RPG_START.x, y:RPG_START.y };
}

/* ---- Save file export / import (saves live in this browser; a file moves them between devices) ---- */
// On claude.ai a page can't start a download itself: it goes through the page's "downloads" capability, and the player confirms.
async function rpgExport(){
  if (!RPG.save) return;
  const name = "elementals-save.json", text = JSON.stringify(RPG.save, null, 1), say = t => { RPG.toast = t; render(); };
  if (window.claude && window.claude.use){
    let d = null; try { d = await window.claude.use("downloads"); } catch(e){}
    if (!d) return say("Saving to a file isn't available here. Your save is still kept in this browser.");
    try { await d.save({ filename:name, data:text }); say("Save file downloaded."); }
    catch(e){ if (!e || e.code !== "declined") say(e && e.code === "rate_limited" ? "Wait a moment, then try saving again." : "The file couldn't be saved. Your save is still kept in this browser."); }
    return;
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type:"application/json" })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function rpgImport(file){
  const r = new FileReader();
  r.onload = () => { try { const s = JSON.parse(r.result); if (!rpgValidSave(s)) throw 0; RPG.save = s; rpgStore(); RPG.cam = null; RPG.toast = "Save loaded."; }
    catch(e){ RPG.toast = "That file isn't an Elementals save."; } render(); };
  r.readAsText(file);
}

/* ---- Input: keyboard, touch d-pad, gamepad ---- */
const RPG_KEYS = { ArrowUp:"up", ArrowDown:"down", ArrowLeft:"left", ArrowRight:"right", w:"up", s:"down", a:"left", d:"right", W:"up", S:"down", A:"left", D:"right" };
function rpgOnKey(e, down){
  if (!RPG.active || g || (!RPG.save && !RPG.card)) return;
  if (e.target && e.target.closest && e.target.closest("input,textarea,select")) return;
  if (down && !e.repeat && RPG.save && !RPG.card && !RPG.dlg){
    const k = e.key.toLowerCase();
    if (k === "j" || k === "m"){ e.preventDefault(); rpgPanel(k === "j" ? "journal" : "map"); return; }
    if (k === "b"){ e.preventDefault(); rpgDecksOpen(); return; }
    if (k === "f"){ e.preventDefault(); rpgFullscreen(); return; }
    if (k === "escape" && RPG.panel){ e.preventDefault(); rpgPanel(null); return; }
  }
  if (RPG.panel) return;
  if (RPG.dlg && rpgChoices(RPG.dlg.lines[RPG.dlg.i]).length){
    const opts = rpgChoices(RPG.dlg.lines[RPG.dlg.i]), d = RPG_KEYS[e.key];
    if (down && (d === "up" || d === "down")){ e.preventDefault(); rpgChoiceMove(d); return; }
    if (down && /^[1-9]$/.test(e.key) && +e.key <= opts.length){ e.preventDefault(); rpgChoose(+e.key - 1); return; }
  }
  if (e.key === "Shift"){ RPG.shift = down; return; }
  const dir = RPG_KEYS[e.key];
  if (dir){ e.preventDefault(); RPG.held = RPG.held.filter(d=>d!==dir); if (down) RPG.held.push(dir); return; }
  if (down && !e.repeat && (e.key==="Enter" || e.key===" " || e.key==="z" || e.key==="Z" || e.key==="x" || e.key==="X")){
    if (e.target && e.target.closest && e.target.closest("button") && e.key!=="z" && e.key!=="Z") return;
    e.preventDefault(); rpgAction();
  }
}
// Move the highlighted reply up or down (keys, touch d-pad, gamepad).
function rpgChoiceMove(d){ const n = rpgChoices(RPG.dlg && RPG.dlg.lines[RPG.dlg.i]).length; if (!n) return; RPG.dlg.sel = ((RPG.dlg.sel || 0) + (d === "down" ? 1 : -1) + n) % n; rpgUI(); }
function rpgPadDir(){ return RPG.pad.dir || null; }
function rpgPollPad(){
  const pads = navigator.getGamepads ? navigator.getGamepads() : []; let gp = null;
  for (const p of pads) if (p && p.connected){ gp = p; break; }
  if (!gp){ if (RPG.pad.src==="gp") RPG.pad = {}; return; }
  const b = i => gp.buttons[i] && gp.buttons[i].pressed, ax = gp.axes[0]||0, ay = gp.axes[1]||0;
  let dir = b(12) ? "up" : b(13) ? "down" : b(14) ? "left" : b(15) ? "right" : null;
  if (!dir && Math.max(Math.abs(ax),Math.abs(ay)) > 0.5) dir = Math.abs(ax) > Math.abs(ay) ? (ax<0?"left":"right") : (ay<0?"up":"down");
  const mag = Math.hypot(ax, ay), analog = mag > 0.25 && !(b(12)||b(13)||b(14)||b(15));
  if ((dir === "up" || dir === "down") && dir !== RPG.pad.dir && RPG.dlg && rpgChoices(RPG.dlg.lines[RPG.dlg.i]).length) rpgChoiceMove(dir);
  const run = !!(b(1) || b(2));   // B / X held: sprint
  if (dir || RPG.pad.src==="gp") RPG.pad = dir ? { dir, src:"gp", a:RPG.pad.a, run, vx: analog ? ax : null, vy: analog ? ay : null } : { a:RPG.pad.a, run };
  else RPG.pad.run = run;
  const a = b(0); if (a && !RPG.pad.a) rpgAction(); RPG.pad.a = a;
}

/* ---- Drawing (procedural pixel tiles, no image files) ---- */
function rpgHash(x, y, k){ let h = (x*374761393 + y*668265263 + (k||0)*2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
// The ground a scenery tile stands on: its own colour if it is ground, else the nearest neighbour's. Meadow by default.
const RPG_GROUND_COL = { ".":["#4c8a3f","#3f7735"], ",":["#3f7a34","#2a5a25"], f:["#4c8a3f","#3f7735"], a:["#4d3f3a","#6a5a52"], A:["#4d3f3a","#6a5a52"],
  N:["#e3e9f0","#c3cedb"], k:["#9a8f7a","#857a66"], ":":["#d6c38a","#bfa86e"], h:["#4c8a3f","#3f7735"], F:["#7a6a2a","#b49a3a"] };
function rpgGroundCol(m, tx, ty){
  if (!m) return RPG_GROUND_COL["."];
  for (const [dx,dy] of [[0,0],[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
    const g = RPG_GROUND_COL[rpgTile(m, tx+dx, ty+dy)]; if (g) return g;
  }
  return RPG_GROUND_COL["."];
}
function rpgDrawTile(c, ch, tx, ty, px, py, now, m){
  const T = RPG_T, R = (x,y,w,h,col)=>{ c.fillStyle = col; c.fillRect(px+x, py+y, w, h); };
  const grass = () => { const [bg, fl] = rpgGroundCol(m, tx, ty); R(0,0,T,T,bg); for (let i=0;i<3;i++){ const hx = rpgHash(tx,ty,i), hy = rpgHash(ty,tx,i+7); R((hx*14)|0,(hy*14)|0,1,2,fl); } };
  switch (ch){
    case ".": case "s": grass(); break;
    case "f": grass(); for (let i=0;i<3;i++){ const hx = 2+((rpgHash(tx,ty,i+3)*11)|0), hy = 2+((rpgHash(ty,tx,i+5)*11)|0); R(hx,hy,2,2, i%2 ? "#f2d25a" : "#e8665a"); R(hx,hy+2,1,1,"#2f5f29"); } break;
    case ",": { R(0,0,T,T,"#3f7a34"); const sway = Math.sin(now/600 + tx*0.7 + ty*0.4) > 0.6 ? 1 : 0;
      for (let row=0; row<3; row++) for (let i=0;i<4;i++){ const x = i*4 + (row%2?2:0), y = 3 + row*5; R(x+sway,y,1,3,"#2a5a25"); R(x+1+sway,y-1,1,4,"#5fa34c"); R(x+2,y+1,1,2,"#2a5a25"); } break; }
    case "=": R(0,0,T,T,"#c2a26a"); for (let i=0;i<3;i++) R((rpgHash(tx,ty,i+11)*14)|0,(rpgHash(ty,tx,i+13)*14)|0,2,1,"#a88a55"); break;
    case "#": grass(); R(6,10,4,6,"#5a3d22"); c.fillStyle = "#24502a"; c.beginPath(); c.arc(px+8, py+7, 7, 0, Math.PI*2); c.fill(); R(4,3,3,2,"#3a7a3c"); R(9,6,2,2,"#3a7a3c"); break;
    case "P": grass(); R(7,12,2,4,"#4a3420"); c.fillStyle = "#1d4a35"; c.beginPath(); c.moveTo(px+8,py); c.lineTo(px+15,py+13); c.lineTo(px+1,py+13); c.closePath(); c.fill(); R(6,4,2,2,"#2e6a4c"); R(9,8,2,2,"#2e6a4c"); break;
    case "Q": grass(); R(6,10,4,6,"#5a3d22"); c.fillStyle = "#3f7a2a"; c.beginPath(); c.arc(px+8, py+7, 6, 0, Math.PI*2); c.fill(); R(4,5,2,2,"#d94a3a"); R(9,8,2,2,"#d94a3a"); R(7,3,2,2,"#e6c23a"); break;
    case "T": R(0,0,T,T,"#4d3f3a"); R(7,4,3,12,"#2a1d18"); R(4,6,3,1,"#2a1d18"); R(10,3,3,1,"#2a1d18"); R(3,5,1,2,"#2a1d18"); if (Math.sin(now/240 + tx*1.7) > 0.8) R(8,3,1,1,"#ff8a3a"); break;
    case "o": grass(); c.fillStyle = "#7a7a72"; c.beginPath(); c.ellipse(px+8, py+10, 7, 5, 0, 0, Math.PI*2); c.fill(); R(4,7,4,2,"#9a9a90"); R(9,12,4,1,"#5a5a54"); break;
    case "^": R(0,0,T,T,"#6b6257"); R(0,0,T,3,"#857b6e"); R(2,5,5,3,"#5a5249"); R(9,9,5,4,"#5a5249"); R(0,T-2,T,2,"#4a433b"); R((tx*5)%12+1,3,2,1,"#9a907f"); break;
    case "|": grass(); R(0,6,T,2,"#7a5a34"); R(0,11,T,2,"#7a5a34"); R(2,4,2,11,"#5a4024"); R(12,4,2,11,"#5a4024"); break;
    case "+": R(0,0,T,T,"#9a958c"); for (let yy=0; yy<T; yy+=4) for (let xx=((yy/4)%2)*4; xx<T; xx+=8) R(xx,yy,7,3,"#aaa59a"); break;
    case "b": { R(0,0,T,T,"#2f6ea8"); const hz = m && (rpgTile(m,tx-1,ty)!=="~" && rpgTile(m,tx-1,ty)!=="w" || rpgTile(m,tx+1,ty)!=="~" && rpgTile(m,tx+1,ty)!=="w");
      if (hz){ R(0,2,T,12,"#8a6a45"); for (let xx=1; xx<T; xx+=4) R(xx,2,1,12,"#6d5235"); R(0,2,T,1,"#5a4024"); R(0,13,T,1,"#5a4024"); } else { R(2,0,12,T,"#8a6a45"); for (let yy=1; yy<T; yy+=4) R(2,yy,12,1,"#6d5235"); R(2,0,1,T,"#5a4024"); R(13,0,1,T,"#5a4024"); } break; }
    case "a": R(0,0,T,T,"#4d3f3a"); for (let i=0;i<3;i++) R((rpgHash(tx,ty,i)*14)|0,(rpgHash(ty,tx,i+3)*14)|0,2,1,"#6a5a52"); break;
    case "A": { R(0,0,T,T,"#4d3f3a"); const gl = Math.sin(now/300 + tx + ty*2) > 0.5;
      for (let i=0;i<4;i++){ const x = i*4+1, y = 4 + ((rpgHash(tx,ty,i+17)*7)|0), h = 5 + ((rpgHash(ty,tx,i+19)*5)|0);
        R(x,y,1,h,"#6a3a2a"); R(x+1,y+2,1,Math.max(2,h-3), gl && i%2 ? "#ff7a2a" : "#8a4a2a"); } break; }
    case "F": R(0,0,T,T,"#7a6a2a"); for (let yy=1; yy<T; yy+=4) R(0,yy,T,2,"#b49a3a"); break;
    case ":": R(0,0,T,T,"#d6c38a"); R((tx*3)%13,(ty*5)%13,2,1,"#bfa86e"); break;
    case "X": grass(); for (let xx=1; xx<T; xx+=4){ R(xx,1,3,14,"#7a5634"); R(xx,0,3,2,"#9a7044"); R(xx+1,3,1,10,"#5a3d22"); } break;
    case "h": grass(); for (let i=0;i<4;i++) R((rpgHash(tx,ty,i+21)*13)|0,(rpgHash(ty,tx,i+23)*13)|0,3,2, i%2 ? "#8a5a9a" : "#a46fb2"); break;
    case "I": grass(); R(5,1,6,14,"#8a8a80"); R(5,1,6,2,"#a0a096"); R(9,4,2,10,"#6e6e66"); R(4,13,8,3,"rgba(0,0,0,.2)"); break;
    case "n": grass(); c.fillStyle = "#a33a2a"; c.beginPath(); c.moveTo(px+8,py+1); c.lineTo(px+15,py+14); c.lineTo(px+1,py+14); c.closePath(); c.fill(); R(7,8,2,6,"#2a1a12"); R(7,1,2,2,"#e2c46a"); break;
    case "U": grass(); c.fillStyle = "#7a7a72"; c.beginPath(); c.arc(px+8,py+9,6,0,Math.PI*2); c.fill(); c.fillStyle = "#1f3f5f"; c.beginPath(); c.arc(px+8,py+9,3.5,0,Math.PI*2); c.fill(); R(2,1,1,8,"#5a3d22"); R(13,1,1,8,"#5a3d22"); R(2,1,12,1,"#5a3d22"); break;
    case "v": R(0,0,T,T,"#4a4f57"); R(0,7,T,1,"#3c4047"); R(0,15,T,1,"#3c4047"); R((ty%2)*8+4,0,1,7,"#3c4047"); R((ty%2)*8+12,8,1,7,"#3c4047"); if (rpgHash(tx,ty,3) > .8) R(5,10,3,2,"#2f5f4a"); break;
    case "V": R(0,0,T,T,"#2a2d33"); R(0,0,T,2,"#3a3e46"); R(1,5,6,4,"#33373e"); R(9,10,6,4,"#33373e"); break;
    case "S": R(0,0,T,T,"#4a4f57"); for (let i=0;i<4;i++) R(2,2+i*3,12,2, i%2 ? "#2f3237" : "#5d636c"); break;
    case "w": { R(0,0,T,T,"#3f7f9e"); const o = Math.floor(now/500 + tx*2 + ty) % 4; R(2+o*3,5,3,1,"#8cc4dc"); R(9-o,11,4,1,"#8cc4dc"); R((tx*5+ty*3)%12+2,8,1,2,"#2e5f78"); break; }
    case "~": { R(0,0,T,T,"#2f6ea8"); const o = Math.floor(now/400 + tx + ty) % 4; R((o*4)%T,4,4,1,"#6aa8dc"); R(((o*4)+8)%T,11,4,1,"#6aa8dc"); break; }
    case "R": R(0,0,T,T,"#9a4434"); for (let y=2;y<T;y+=4) R(0,y,T,1,"#7a3328"); R((ty%2)*4,0,1,T,"#7a3328"); R((ty%2)*4+8,0,1,T,"#7a3328"); break;
    case "H": R(0,0,T,T,"#ddcfae"); R(0,T-2,T,2,"#b4a582"); if (tx%2===0){ R(4,4,8,7,"#3c5f86"); R(4,4,8,1,"#6d4a2c"); R(7,4,2,7,"#6d4a2c"); } break;
    case "D": R(0,0,T,T,"#ddcfae"); R(3,2,10,14,"#6d4a2c"); R(4,3,8,13,"#86603a"); R(10,9,1,1,"#e2c46a"); break;
    case "_": R(0,0,T,T,"#9a7650"); R(0,7,T,1,"#80603f"); R(0,15,T,1,"#80603f"); R((ty%2)*8+3,0,1,7,"#80603f"); R((ty%2)*8+11,8,1,7,"#80603f"); break;
    case "W": R(0,0,T,T,"#5d4c3c"); R(0,T-3,T,3,"#493b2e"); break;
    case "t": R(0,0,T,T,"#9a7650"); R(1,3,14,10,"#6a4a2c"); R(2,4,12,7,"#80603f"); break;
    case ">": R(0,0,T,T,"#9a7650"); R(1,2,14,12,"#a34a3a"); R(3,4,10,8,"#c26450"); break;
    // Volcano country
    case "L": { const gl = (Math.sin(now/520 + tx*1.3 + ty*0.7)+1)/2;
      R(0,0,T,T, gl > 0.5 ? "#e05a18" : "#c84812");
      for (let i=0;i<3;i++){ const hx=(rpgHash(tx,ty,i)*12)|0, hy=(rpgHash(ty,tx,i+5)*12)|0; R(hx,hy,4,3,"#ffc14a"); R(hx+1,hy+1,2,1,"#fff0b4"); }
      for (let i=0;i<2;i++){ const hx=(rpgHash(ty,tx,i+9)*11)|0, hy=(rpgHash(tx,ty,i+11)*11)|0; R(hx,hy,5,3,"#5a2a18"); R(hx,hy,5,1,"#7a3a22"); } break; }
    case "B": R(0,0,T,T,"#3a2f2c"); R(1,2,13,11,"#2b2321"); R(2,3,5,4,"#4a3c37"); R(8,8,5,4,"#453832"); R(0,T-2,T,2,"#241d1b"); break;
    // Mountain crags
    case "N": R(0,0,T,T,"#e3e9f0"); for (let i=0;i<3;i++) R((rpgHash(tx,ty,i+31)*14)|0,(rpgHash(ty,tx,i+33)*14)|0,2,1,"#c3cedb"); R(0,T-2,T,2,"#cfd8e4"); break;
    case "G": { R(0,0,T,T,"#6b6257"); c.fillStyle = "#8d8276"; c.beginPath(); c.moveTo(px+8,py); c.lineTo(px+14,py+15); c.lineTo(px+2,py+15); c.closePath(); c.fill();
      R(6,1,4,3,"#e3e9f0"); R(9,6,2,8,"#5a5249"); break; }
    // Sky islands
    case "Z": { R(0,0,T,T,"#7fb6e8"); const o = Math.floor(now/900 + tx) % 5; R((o*4)%T,3,5,1,"#b7d9f6"); R(((o*4)+9)%T,10,4,1,"#a6cdf0"); break; }
    case "K": { R(0,0,T,T,"#7fb6e8"); c.fillStyle = "#eef5fd"; for (const [ax,ay,ar] of [[5,9,5],[10,8,4],[8,11,5]]){ c.beginPath(); c.arc(px+ax,py+ay,ar,0,Math.PI*2); c.fill(); } R(0,13,T,3,"#cfe4f7"); break; }
    case "k": { R(0,0,T,T,"#9a8f7a"); const above = rpgTile(m, tx, ty-1); if (above==="Z" || above==="K"){ R(0,0,T,3,"#6f9a53"); R(0,3,T,1,"#5c8245"); }
      for (let i=0;i<3;i++) R((rpgHash(tx,ty,i+41)*13)|0,4+((rpgHash(ty,tx,i+43)*10)|0),2,1,"#857a66"); break; }
    // Coral forest
    case "C": { R(0,0,T,T,"#3f7f9e"); const col = rpgHash(tx,ty,7) > 0.5 ? "#e0725a" : "#d8a03a";
      R(7,6,2,9,col); R(4,8,2,7,col); R(10,9,2,6,col); R(3,7,3,2,col); R(9,8,3,2,col); R(6,4,4,2,col); R(0,T-1,T,1,"#2e5f78"); break; }
    case "c": { R(0,0,T,T,"#4f94b2"); const sw = Math.sin(now/700 + tx*0.9 + ty*0.5) > 0 ? 1 : 0;
      for (let i=0;i<3;i++){ const x = 1+i*5 + ((rpgHash(tx,ty,i+51)*3)|0), y = 5 + ((rpgHash(ty,tx,i+53)*6)|0);
        R(x+sw,y,1,T-y-1,"#2f7f6a"); R(x+1+sw,y-2,1,4,"#49a88a"); } break; }
    default: R(0,0,T,T,"#000");
  }
}
function rpgDrawPerson(c, px, py, dir, look, step){
  const R = (x,y,w,h,col)=>{ c.fillStyle = col; c.fillRect(px+x, py+y, w, h); };
  const bob = step ? 1 : 0;
  R(3,13,10,3,"rgba(0,0,0,.25)");
  R(5,8-bob,6,6,look.shirt); R(4,9-bob,1,4,look.shirt); R(11,9-bob,1,4,look.shirt);
  R(5,14-bob,2,2,"#2b2b33"); R(9,14-bob,2,2,"#2b2b33"); if (step===1) R(5,13,2,3,"#2b2b33"); if (step===2) R(9,13,2,3,"#2b2b33");
  R(5,2-bob,6,6,"#f0c9a0"); R(4,1-bob,8,3,look.hair);
  if (dir==="up") R(5,2-bob,6,4,look.hair);
  else if (dir==="down"){ R(6,5-bob,1,1,"#222"); R(9,5-bob,1,1,"#222"); }
  else if (dir==="left"){ R(5,5-bob,1,1,"#222"); R(10,2-bob,1,4,look.hair); }
  else { R(10,5-bob,1,1,"#222"); R(5,2-bob,1,4,look.hair); }
}
// Monsters on the map: a crouched beast, or a blocky golem.
function rpgDrawBeast(c, px, py, look, kind, now){
  const R = (x,y,w,h,col)=>{ c.fillStyle = col; c.fillRect(px+x, py+y, w, h); }, bob = Math.sin(now/400) > 0 ? 1 : 0;
  R(1,13,14,3,"rgba(0,0,0,.3)");
  if (kind === "golem"){ R(3,2-bob,10,12,look.shirt); R(1,5-bob,2,7,look.shirt); R(13,5-bob,2,7,look.shirt); R(5,5-bob,2,2,look.hair); R(9,5-bob,2,2,look.hair); R(3,10-bob,10,1,"#4a4f57"); return; }
  R(2,6+bob,12,8,look.shirt); R(4,4+bob,8,3,look.shirt); R(1,10+bob,2,4,look.shirt); R(13,10+bob,2,4,look.shirt);
  R(5,6+bob,2,2,look.hair); R(9,6+bob,2,2,look.hair); R(6,11+bob,4,1,"#1a1a1a");
}
function rpgDraw(now){
  const c = RPG.ctx, s = RPG.save; if (!c || !s) return;
  if ((rpgPxActive() && rpgPxDraw(now)) || (rpg3dActive() && rpg3dDraw(now))){ c.clearRect(0, 0, RPG_VW*RPG_T, RPG_VH*RPG_T); rpgDrawOverlays(c, now); return; }
  const m = rpgMap(), T = RPG_T, W = m.rows[0].length, H = m.rows.length;
  const [fx, fy] = rpgCamFocus();
  const clampC = (v, size, view) => size <= view ? (size - view)/2 : Math.max(0, Math.min(size - view, v));
  const cx = clampC(fx - (RPG_VW-1)/2, W, RPG_VW), cy = clampC(fy - (RPG_VH-1)/2, H, RPG_VH);
  RPG.cam = [cx, cy];
  c.fillStyle = "#101318"; c.fillRect(0, 0, RPG_VW*T, RPG_VH*T);
  const x0 = Math.floor(cx), y0 = Math.floor(cy);
  for (let ty = y0; ty <= y0 + RPG_VH; ty++) for (let tx = x0; tx <= x0 + RPG_VW; tx++){
    if (tx<0 || ty<0 || tx>=W || ty>=H) continue;
    rpgDrawTile(c, m.rows[ty][tx], tx, ty, Math.round((tx-cx)*T), Math.round((ty-cy)*T), now, m);
  }
  const P = (x, y) => [Math.round((x-cx)*T), Math.round((y-cy)*T)];
  const ok = o => rpgOk(o);
  for (const sg of (m.signs||[]).filter(ok)){ if (sg.hide) continue; const [px,py] = P(sg.x, sg.y); c.fillStyle="#6d4a2c"; c.fillRect(px+7,py+8,2,7); c.fillRect(px+2,py+3,12,7); c.fillStyle="#a8824e"; c.fillRect(px+3,py+4,10,5); }
  for (const ch of (m.chests||[]).filter(ok)){ const [px,py] = P(ch.x, ch.y), open = s.opened[ch.id];
    c.fillStyle="rgba(0,0,0,.25)"; c.fillRect(px+2,py+13,12,2);
    c.fillStyle="#6a3f1e"; c.fillRect(px+2,py+5,12,9); c.fillStyle= open ? "#2a1a0e" : "#9a6430"; c.fillRect(px+3, py+(open?5:6), 10, open?3:7);
    c.fillStyle="#e2c46a"; c.fillRect(px+2,py+8,12,1); if (!open){ c.fillRect(px+7,py+8,2,3); const glint = Math.sin(now/300) > 0.7; if (glint){ c.fillStyle="#fff6c8"; c.fillRect(px+11,py+4,1,1); } } }
  const npcs = (m.npcs||[]).filter(n => ok(n) && !n.gone && !(n.px && n.px[0] === "@"));
  const people = npcs.map(n=>{ const [nx, ny] = rpgNpcXY(n); return { y:ny, draw:()=>{ const [px,py] = P(nx, ny); if (n.px === "fx_fire"){ c.fillStyle = Math.sin(now/90 + nx) > 0 ? "#ff8a2a" : "#ffd04a"; c.fillRect(px+3, py+4, 10, 11); return; } n.sprite ? rpgDrawBeast(c, px, py, n.look || {}, n.sprite, now) : rpgDrawPerson(c, px, py, n.dir, n.look || { shirt:"#777", hair:"#333" }, n.walking ? 1 + (Math.floor(now/160) % 2) : 0); } }; });
  const shirt = getComputedStyle(document.documentElement).getPropertyValue("--"+s.starter).trim() || "#cda54d";
  const step = rpgStepFrame();
  const [hx, hy] = rpgHeroXY(); people.push({ y:hy, draw:()=>{ const [px,py] = P(hx, hy); rpgDrawPerson(c, px, py, s.dir, { shirt, hair:"#3b2a1e" }, step); } });
  people.sort((a,b)=>a.y-b.y).forEach(p=>p.draw());
  rpgDrawMobs(c, P, now);
  rpgDrawBarks(c, T, RPG.cam, now);
  { // tall grass covers the lower half of anyone standing in it
    const tod = rpgTod(m), TINT = { dusk:"rgba(255,150,80,.18)", night:"rgba(20,30,80,.45)", dawn:"rgba(120,110,170,.22)", fire:"rgba(140,30,10,.35)", lamplit:"rgba(60,30,10,.25)", morning:"rgba(255,250,230,.06)", afternoon:"rgba(255,210,140,.12)", evening:"rgba(255,140,70,.2)" };
    if (TINT[tod]){ c.fillStyle = TINT[tod]; c.fillRect(0, 0, RPG_VW*T, RPG_VH*T); }
    for (const who of [{x:rpgHeroXY()[0],y:rpgHeroXY()[1]}, ...npcs]){ const tx = Math.round(who.x), ty = Math.round(who.y); if (rpgTile(m,tx,ty)!==",") continue; const [px,py] = P(tx,ty); c.fillStyle="#3f7a34"; c.fillRect(px+1,py+11,14,5); c.fillStyle="#5fa34c"; for (let i=1;i<15;i+=3) c.fillRect(px+i,py+10,1,4); }
  }
  rpgDrawOverlays(c, now);
}
// The area banner and the screen fade, drawn over the map in either view.
function rpgDrawOverlays(c, now){
  const T = RPG_T;
  if (RPG.banner){ const t = now - RPG.banner.t; if (t > 2600) RPG.banner = null; else { const al = Math.min(1, t/300, (2600-t)/400); c.globalAlpha = al; c.font = "bold 13px Georgia, serif"; c.textAlign = "center";
    const w = c.measureText(RPG.banner.text).width + 24; c.fillStyle = "rgba(10,12,16,.75)"; c.fillRect(RPG_VW*T/2 - w/2, 12, w, 22); c.fillStyle = "#f0d58a"; c.fillText(RPG.banner.text, RPG_VW*T/2, 28); c.globalAlpha = 1; c.textAlign = "left"; } }
  rpgDrawActFx(c, RPG_VW*T, RPG_VH*T, now);
  if (RPG.fade){ const k = RPG.fade.t / RPG.fade.ms, a = k < .5 ? k*2 : (1-k)*2; c.fillStyle = `rgba(8,10,14,${Math.max(0,Math.min(1,a)).toFixed(3)})`; c.fillRect(0,0,RPG_VW*T,RPG_VH*T); }
}
function rpgLoop(now){
  if (!RPG.active || g || !RPG.canvas || !RPG.canvas.isConnected){ RPG.raf = 0; return; }
  const dt = Math.min(60, now - (RPG.last || now)); RPG.last = now;
  rpgPollPad(); rpgUpdate(dt, now); rpgDraw(now);
  if (now - (RPG.objAt || 0) > 120){ RPG.objAt = now; rpgObjectiveTick(); }
  RPG.raf = requestAnimationFrame(rpgLoop);
}

/* ---- Screen size: variable resolution and full screen (designer, 2026-12-28) ----
   The view stays 13 tiles tall; it widens from 21 to 23 or 25 tiles when the window is wide, so a 16:9 screen fills instead of
   letterboxing (25 is the cap: scenes are framed for 21, and tools/scenes/check.js checks people stay in a 21-wide view).
   The stage scales to the window with no 1200 px cap. Full screen (F, or the header button) hides the page chrome. */
function rpgFullscreenOn(){ return !!document.fullscreenElement; }
function rpgFullscreen(){
  if (!document.fullscreenEnabled) return;
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  else document.documentElement.requestFullscreen({ navigationUI:"hide" }).catch(()=>{});
}
function rpgFitView(){
  if (typeof window === "undefined" || !window.innerWidth) return false;
  const fs = rpgFullscreenOn(), land = window.innerHeight <= 520 && window.innerWidth > window.innerHeight;
  const chrome = fs ? 0 : land ? 52 : 150, ar = window.innerWidth / Math.max(160, window.innerHeight - chrome);
  let vw = Math.round(RPG_VH * ar); vw = Math.max(21, Math.min(25, vw)); if (vw % 2 === 0) vw -= 1;
  const r = document.documentElement.style; r.setProperty("--rpg-ar", `${vw} / ${RPG_VH}`); r.setProperty("--rpg-arn", (vw / RPG_VH).toFixed(4));
  document.documentElement.classList.toggle("eu-fs", fs);
  if (vw === RPG_VW) return false;
  RPG_VW = vw; if (typeof RPGPX !== "undefined") RPGPX.fx = null; RPG.cam = null; return true;
}
if (typeof window !== "undefined" && window.addEventListener){
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(() => { if (rpgFitView() && RPG.active && !g) render(); }, 120); };
  window.addEventListener("resize", refit); document.addEventListener("fullscreenchange", () => { rpgFitView(); render(); });
}

/* ---- Screen ---- */
function renderWorld(){
  rpgFitView();
  const s = RPG.save;
  if (!s && RPG.card) return `<div class="rpg"><div class="rpg-stage rpg-intro"><div id="rpgui"></div></div></div>`;
  if (!s){
    const tiles = BASE_ELS.map(e=>`<button class="tile el-${e}" data-rpgstart="${e}"><b>${ELS[e]}</b><span>${esc(EL_STYLE[e])}</span></button>`).join("");
    const prompt = RPG_STORY.pickPrompt && RPG_TEXT[RPG_STORY.pickPrompt] ? rpgText(RPG_STORY.pickPrompt).map(l=>{ const k = l.indexOf(": "); return k>0 && k<24 ? `<b>${esc(l.slice(0,k))}:</b> ${esc(l.slice(k+2))}` : esc(l); }).join("<br>") : "Pick the element of your starter deck.";
    const w = Object.assign({ look:"a", pron:"they" }, RPG.newWren || {}), img = id => typeof RPG_PX_IMG !== "undefined" && RPG_PX_IMG[id] ? `<img alt="" src="data:image/png;base64,${RPG_PX_IMG[id]}">` : "";
    const wren = `<div class="wren-pick" role="group" aria-label="Who is Wren?"><h2 style="margin:0;font-size:20px">Who is Wren?</h2>
      <div class="row">${["a","b"].map((l, i) => `<button class="btn look" data-wren="look:${l}" aria-pressed="${w.look === l}">${img(l === "a" ? "char_hero" : "char_hero_b")}<span>Look ${i + 1}</span></button>`).join("")}</div>
      <div class="row"><span class="muted">Pronouns:</span>${["she","he","they"].map(p => `<button class="btn" data-wren="pron:${p}" aria-pressed="${w.pron === p}">${p}</button>`).join("")}</div></div>`;
    const pick = RPG_STORY.pickInStory ? `<div class="row"><button class="btn primary" data-rpgstart="story">Begin</button></div>` : `<p>${prompt}</p><div class="tiles">${tiles}</div>`;
    return `<div class="setup rpg-start"><header><h1 style="font-size:30px">Adventure</h1></header>${wren}
      ${pick}${RPG.chapPick ? rpgChapterListHTML() : ""}<div class="row"><button class="btn" data-btn="rpg-chapters" aria-expanded="${!!RPG.chapPick}">Start at a chapter (playtest)</button><button class="btn" data-btn="rpg-quit">Back to playtest menu</button><label class="btn rpg-file">Load a save file<input type="file" accept=".json,application/json" data-rpgimport hidden></label></div>${RPG.toast ? `<p class="muted">${esc(RPG.toast)}</p>` : ""}</div>`;
  }
  const m = rpgMap(), dk = rpgDeckOf(s);
  return `<div class="rpg${RPG.menuOpen ? " menu-open" : ""}">
    <div class="top"><h1>${esc(rpgPlaceName())} ${versionHTML()}</h1><button class="btn rpg-menu" data-btn="rpg-menu" aria-expanded="${!!RPG.menuOpen}">${RPG.menuOpen ? "Close menu" : "Menu"}</button><div class="row rpg-tools"><button class="btn" data-btn="rpg-journal">Journal (J)</button><button class="btn" data-btn="rpg-map">Map (M)</button><button class="btn" data-btn="rpg-decks">Decks (B)</button><button class="btn" data-btn="rpg-chapters" title="Playtest: jump to the start of any chapter">Chapters</button><button class="btn" data-btn="rpg-3d" title="Switch the map art: pixel art, classic or 3D">${rpgView() === "3d" ? (RPG3D.ready ? "Art: 3D" : RPG3D.failed ? "Art: 3D (failed)" : "Art: loading 3D…") : rpgView() === "2d" ? "Art: classic" : RPGPX.ready ? "Art: pixel" : "Art: loading…"}</button><span class="muted">${rpgRank() ? `<b class="rpg-rank">${esc(rpgRank())}</b> · ` : ""}Deck: ${s.picked === false ? "none yet" : esc(dk ? dk.name : s.deck)} · ${s.collection.length} found · ${s.wins} wins${Object.entries(s.essence||{}).filter(([,n])=>n>0).map(([e,n])=>` · ${n} ${esc(ELS[e])} essence`).join("")}</span>
      <button class="btn" data-btn="rpg-sound" aria-pressed="${rpgSoundOn()}">${rpgSoundOn() ? "Sound on" : "Sound off"}</button>${document.fullscreenEnabled ? `<button class="btn" data-btn="rpg-fs" aria-pressed="${rpgFullscreenOn()}">${rpgFullscreenOn() ? "Exit full screen (F)" : "Full screen (F)"}</button>` : ""}<button class="btn" data-btn="rpg-export">Save to file</button><label class="btn rpg-file">Load file<input type="file" accept=".json,application/json" data-rpgimport hidden></label>
      <button class="btn" data-btn="rpg-new">${RPG.eraseArm ? "Click again to erase" : "New adventure"}</button><button class="btn" data-btn="rpg-quit">Playtest menu</button></div></div>
    <div class="rpg-stage"><canvas id="rpgc" width="${RPG_VW*RPG_T}" height="${RPG_VH*RPG_T}" aria-label="Overworld map. Arrow keys or WASD to walk (hold Shift to run), Enter or Space to talk."></canvas><div id="rpgui"></div></div>
    <div class="rpg-pad" aria-hidden="true"><div class="dpad"><button data-pad="up">▲</button><button data-pad="left">◀</button><button data-pad="right">▶</button><button data-pad="down">▼</button></div><div class="padx"><button data-pad="j">Journal</button><button data-pad="m">Map</button><button data-pad="b">Decks</button><button data-pad="run" class="${RPG.runToggle ? "on" : ""}" aria-pressed="${!!RPG.runToggle}">Run</button></div><button class="abtn" data-pad="a">A</button></div>
    <p class="muted rpg-help">Arrow keys or WASD to walk (hold Shift to run), Enter, Space or Z to talk and read, J for the journal, M for the map, B for your decks and collection, F for full screen. Monsters roam the wilds and chase you when you get close. A gamepad works too. Progress saves in this browser as you play; "Save to file" makes a copy you can move to another device.${RPG.toast ? " · "+esc(RPG.toast) : ""}</p>
  </div>`;
}
function rpgUI(){
  const box = document.getElementById("rpgui"); if (!box) return;
  let h = "";
  if (RPG.dlg && !RPG.dlg.act){ const d = RPG.dlg, cur = d.lines[d.i], opts = rpgChoices(cur);
    if (opts.length){   // a choice: the line before it stays up as the prompt
      const prev = d.lines.slice(0, d.i).reverse().find(e => typeof e === "string") || "", [who, txt, ex] = rpgSpeaker(prev), port = rpgPortrait(who, ex);
      h += `<div class="rpg-dlg has-choice${port ? " has-port" : ""}" role="dialog" aria-label="Choose a reply">${port}<div class="dl-body">${who ? `<b>${esc(who)}</b>` : ""}<span>${esc(txt)}</span>
        <ol class="rpg-choices">${opts.map((o, i) => `<li><button class="${i === (d.sel || 0) ? "on" : ""}" data-choice="${i}">${esc(rpgSubst(o.label || "…"))}</button></li>`).join("")}</ol></div></div>`;
    } else { const [who, txt, ex] = rpgSpeaker(cur || ""), port = rpgPortrait(who, ex);
      h += `<div class="rpg-dlg${port ? " has-port" : ""}" data-rpgnext role="status" aria-live="polite">${port}<div class="dl-body">${who ? `<b>${esc(who)}</b>` : ""}<span>${esc(txt)}</span></div><i aria-hidden="true">▼</i></div>`; } }
  if (RPG.reveal && RPG.reveal.set){
    h += `<div class="rpg-reveal" data-rpgnext role="dialog" aria-label="${esc(RPG.reveal.title)}"><div class="rv-in rv-set"><span class="lbl">${esc(RPG.reveal.title)}</span><div class="dk-grid">${RPG.reveal.set.map(id => cardHTML(LIB[id])).join("")}</div><span class="muted">In your collection (B). Press Enter or tap to continue.</span></div></div>`; }
  else if (RPG.reveal && RPG.reveal.show){ const r = RPG.reveal;
    h += `<div class="rpg-reveal rv-prop" data-rpgnext role="dialog" aria-label="${esc(r.title || "A close look")}"><div class="rv-in">${r.title ? `<span class="lbl">${esc(r.title)}</span>` : ""}${rpgShowHTML(r)}<span class="muted">Press Enter or tap to continue.</span></div></div>`; }
  else if (RPG.reveal && RPG.reveal.prop){ const r = RPG.reveal;
    h += `<div class="rpg-reveal rv-prop" data-rpgnext role="dialog" aria-label="${esc(r.title || "A card")}"><div class="rv-in">${r.title ? `<span class="lbl">${esc(r.title)}</span>` : ""}${rpgSpentCardHTML(r.prop)}<span class="muted">Press Enter or tap to continue.</span></div></div>`; }
  else if (RPG.reveal){ const d = RPG.reveal.card;
    h += `<div class="rpg-reveal" data-rpgnext role="dialog" aria-label="New card"><div class="rays el-${d.el}"></div><div class="rv-in"><span class="lbl">You found a card</span>${cardHTML(d,{cls:"bigcard"})}<span class="muted">Added to your collection. Press Enter or tap to continue.</span>${rpgDeckable(d) ? `<button class="btn primary" data-build="${esc(d.id)}">Build around it</button>` : ""}</div></div>`; }
  if (RPG.save && !RPG.card && !RPG.panel) h = rpgObjectiveHTML() + h;
  if (RPG.panel === "journal") h += rpgJournalHTML();
  if (RPG.panel === "map") h += rpgMapPanelHTML();
  if (RPG.panel === "decks") h += rpgDecksHTML();
  if (RPG.panel === "binder") h += rpgBinderHTML();
  if (RPG.panel === "chapters") h += rpgChaptersHTML();
  h += rpgCardHTML() + rpgChapHTML();
  box.innerHTML = h;
  if (RPG.panel === "map") rpgDrawRegionMap();
}
function rpgMount(){
  rpgUI();
  const cv = document.getElementById("rpgc"); if (!cv) return;
  RPG.canvas = cv; RPG.ctx = cv.getContext("2d"); RPG.ctx.imageSmoothingEnabled = false;
  RPG3D.on = rpg3dWanted() && rpg3dSupported(); if (RPG3D.on) rpg3dMount(cv.parentElement);
  else if (RPG3D.canvas && RPG3D.canvas.parentNode) RPG3D.canvas.remove();
  if (rpgPxWanted() && rpgPxSupported()) rpgPxMount(cv.parentElement);
  else if (RPGPX.canvas && RPGPX.canvas.parentNode) RPGPX.canvas.remove();
  const s = RPG.save;
  if (RPG.mobsMap !== s.map){ RPG.mobsMap = s.map; rpgSpawnMobs(); rpgReveal(); RPG.areaName = undefined; rpgAreaCheck(); }
  RPG.last = 0; rpgMusic(RPG.cue || rpgMapMusic(), 1.8);
  if (!RPG.raf) RPG.raf = requestAnimationFrame(rpgLoop);
}
function rpgClick(el){
  const ds = el.dataset;
  if (ds.rpgstart){ rpgBegin(ds.rpgstart === "story" ? null : ds.rpgstart); return true; }
  if (ds.build && RPG.battle){ const id = ds.build; rpgEndBattle(false); rpgBuildAround(id); return true; }
  if (rpgDecksClick(el)) return true;
  if (ds.choice!=null){ rpgChoose(+ds.choice); return true; }
  if (ds.wren){ const [k, v] = ds.wren.split(":"); RPG.newWren = Object.assign({ look:"a", pron:"they" }, RPG.newWren, { [k]: v }); render(); return true; }
  if (ds.rpgnext!=null){ rpgAction(); return true; }
  if (ds.chapter != null){ rpgJumpChapter(+ds.chapter, RPG.chapEl || (RPG.save && RPG.save.picked !== false && RPG.save.starter) || "fire"); return true; }
  if (ds.chapel){ RPG.chapEl = ds.chapel; if (RPG.save) rpgUI(); else render(); return true; }
  if (ds.track){ RPG.save.track = ds.track; rpgStore(); rpgUI(); return true; }
  switch (ds.btn){
    case "rpg": rpgOpen(); return true;
    case "rpg-quit": RPG.eraseArm = false; rpgQuit(); return true;
    case "rpg-export": rpgExport(); return true;
    case "rpg-sound": rpgToggleSound(); return true;
    case "rpg-fs": rpgFullscreen(); return true;
    case "rpg-menu": RPG.menuOpen = !RPG.menuOpen; render(); return true;
    case "rpg-3d": { const v = rpgView(), next = v === "px" ? "2d" : v === "2d" && rpg3dSupported() ? "3d" : "px"; rpgSetView(next); render(); return true; }
    case "rpg-journal": rpgPanel("journal"); return true;
    case "rpg-dlgtest": rpgPanel(null); rpgSay("gd_test"); return true;
    case "rpg-chapters": if (!RPG.save){ RPG.chapPick = !RPG.chapPick; render(); } else rpgPanel("chapters"); return true;
    case "rpg-map": rpgPanel("map"); return true;
    case "rpg-close": rpgPanel(null); return true;
    case "rpg-skip": { const c = RPG.card; RPG.card = null; c && c.then && c.then(); return true; }
    case "rpg-new": if (!RPG.eraseArm){ RPG.eraseArm = true; render(); setTimeout(()=>{ if (RPG.eraseArm){ RPG.eraseArm = false; if (RPG.active && !g) render(); } }, 4000); }
      else { RPG.eraseArm = false; RPG.save = null; try { localStorage.removeItem(RPG_SAVE_KEY); } catch(e){} render(); } return true;
    case "rpg-return": rpgEndBattle(false); return true;
    case "rpg-flee": rpgEndBattle(true); return true;
  }
  return false;
}
function rpgPanel(p){
  RPG.panel = RPG.panel === p ? null : p; RPG.held = []; RPG.delArm = null; if (!RPG.panel) RPG.toast = null; rpgUI();
  // A chest's story text waits while you build around its card.
  if (!RPG.panel && !RPG.reveal && RPG.after){ const f = RPG.after; RPG.after = null; f(); }
}
function rpgInit(){
  document.addEventListener("keydown", e=>rpgOnKey(e, true));
  document.addEventListener("keyup", e=>rpgOnKey(e, false));
  window.addEventListener("blur", ()=>{ RPG.held = []; RPG.shift = false; });
  document.addEventListener("input", e=>{ if (e.target.id === "rpgdeckname" && RPG.edit) RPG.edit.name = e.target.value; });
  document.addEventListener("change", e=>{ if (e.target.matches && e.target.matches("[data-rpgimport]") && e.target.files[0]) rpgImport(e.target.files[0]); });
  const padDown = e=>{ const b = e.target.closest && e.target.closest("[data-pad]"); if (!b || !RPG.active) return; e.preventDefault(); const k = b.dataset.pad;
    if (RPG.dlg && rpgChoices(RPG.dlg.lines[RPG.dlg.i]).length && (k === "up" || k === "down")) rpgChoiceMove(k); else if (k==="a") rpgAction(); else if (k==="j") rpgPanel("journal"); else if (k==="m") rpgPanel("map"); else if (k==="b") rpgDecksOpen(); else if (k==="run"){ RPG.runToggle = !RPG.runToggle; b.classList.toggle("on", RPG.runToggle); b.setAttribute("aria-pressed", RPG.runToggle); } else RPG.pad = { dir:k, src:"touch" }; };
  const padUp = ()=>{ if (RPG.pad.src==="touch") RPG.pad = {}; };
  document.addEventListener("pointerdown", padDown); document.addEventListener("pointerup", padUp); document.addEventListener("pointercancel", padUp);
  // Browsers only start audio after a user gesture.
  const unlock = () => { if (rpgHasMusic() && rpgSoundOn()){ try { Music.unlock(); if (!RPG.unlocked){ RPG.unlocked = true; if (RPG.active && !g) rpgMusic(RPG.card ? RPG_STORY.introMusic : RPG.save && (RPG.cue || rpgMap().music)); } } catch(e){} } };
  document.addEventListener("pointerdown", unlock, true); document.addEventListener("keydown", unlock, true);
}
