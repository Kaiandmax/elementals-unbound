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
     { face:"npcId" | "wren", dir:"up"|"down"|"left"|"right" }
     { wait: ms }
     { fx:"shake" | "flash" | "fadeout" | "fadein", ms? }                               camera shake, white flash, fade to black and back
     { chapter:"Chapter 1", title:"Spring" }                                            a full-screen chapter card (about 3 s)
     { warp:{ map, x, y, dir } }                                                        moves Wren, behind a fade
     { sets:"flag" }                                                                    sets flags mid-scene (people appear or leave)
     { give:"cardId" }                                                                  a card for the collection, shown like a chest's
     { battle:"npcId" }                                                                 ends the scene and starts that NPC's duel (its win /
                                                                                        lose text carries the story on)
   Doors: a door tile ("D") with no open warp is locked; walking into it or pressing A at it plays the map's
     doors:{ "x,y": text spec } entry (else "gd_door_locked") and steps Wren back.
   Time of day: a map's tod:[{ when, unless, mode }] (first match) picks "day" | "dawn" | "dusk" | "night" | "fire";
     interiors use "lamplit" at night. The pixel view lights the scene to match (worldpx.js). */

const RPG_ACT_KEYS = ["move", "face", "wait", "fx", "chapter", "warp", "sets", "battle", "give"];
function rpgIsAct(e){ return !!e && typeof e === "object" && !e.choose && e.text == null && RPG_ACT_KEYS.some(k => e[k] != null); }

/* ---- Where an NPC stands, in tiles (top-left of its tile box, like n.x / n.y) ---- */
function rpgNpcXY(n){ return [n.fx != null ? n.fx : n.x, n.fy != null ? n.fy : n.y]; }
function rpgNpcById(m, id){ return (m.npcs || []).find(n => n.id === id && rpgOk(n)) || (m.npcs || []).find(n => n.id === id); }
// Back to where the map put them (on entering a map, so routes and scene moves start clean).
function rpgActorsReset(m){
  for (const n of m.npcs || []){
    if (n.home == null) n.home = [n.x, n.y];
    n.x = n.home[0]; n.y = n.home[1]; n.fx = n.fy = null; n.rt = null; n.walking = false;
  }
  RPG.trail = [];
}

/* ---- Scene steps ---- */
// Called by the dialogue (rpgDlgSettle) when the current entry is a step: start it; rpgActTick runs it.
function rpgActStart(d, e){
  if (d.act === e) return; d.act = e; e.t = 0;
  const m = rpgMap();
  if (e.sets != null){ rpgList(e.sets).forEach(rpgSetFlag); rpgStore(); e.done = true; return; }
  if (e.face){ const who = e.face === "wren" ? null : rpgNpcById(m, e.face); if (who) who.dir = e.dir; else if (e.face === "wren") RPG.save.dir = e.dir; e.done = true; return; }
  if (e.chapter){ RPG.chap = { title: e.chapter, sub: e.title || "" }; setTimeout(rpgUI, 0); return; }
  if (e.give){ const c = LIB[e.give]; if (!c){ e.done = true; return; } RPG.save.collection.push(c.id); rpgStore(); rpgSting("sting-card"); RPG.reveal = { card:c, t:Date.now() }; setTimeout(rpgUI, 0); return; }
  if (e.battle){ const n = rpgNpcById(m, e.battle); setTimeout(() => { RPG.dlg = null; rpgUI(); if (n) rpgTrainer(n); }, 0); e.done = "battle"; return; }
  if (e.fx){ RPG.fx = { kind: e.fx, t: performance.now(), ms: e.ms || (e.fx === "shake" ? 600 : e.fx === "flash" ? 500 : 900) }; if (e.fx === "fadeout") RPG.black = true; if (e.fx === "fadein") RPG.black = false; return; }
  if (e.warp){ const w = e.warp, s = RPG.save; rpgFade(() => { s.map = w.map; s.x = w.x; s.y = w.y; s.dir = w.dir || s.dir; RPG.cam = null; rpgActorsReset(RPG_MAPS[w.map]); rpgStore(); render(); }); return; }
  if (e.move){
    const pts = (e.path || [e.to]).map(p => [p[0], p[1]]);
    if (e.move === "wren"){ const p = rpgPos(); e.who = { wren:true, pts, i:0, x:p.x - 0.5, y:p.y - 0.62 }; }
    else { const n = rpgNpcById(m, e.move); if (!n){ e.done = true; return; } const [x, y] = rpgNpcXY(n); e.who = { n, pts, i:0, x, y }; n.scripted = true; }
    if (e.nowait){ (RPG.bg = RPG.bg || []).push(e); e.done = true; }
  }
}
// Moves a walker toward its next point; true when it has arrived at the last one.
function rpgActWalk(w, dt, speed){
  let left = speed * dt / 1000;
  while (left > 0 && w.i < w.pts.length){
    const [tx, ty] = w.pts[w.i], dx = tx - w.x, dy = ty - w.y, L = Math.hypot(dx, dy);
    if (L > 1e-4) w.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    if (L <= left){ w.x = tx; w.y = ty; w.i++; left -= L; } else { w.x += dx / L * left; w.y += dy / L * left; left = 0; }
  }
  const s = RPG.save;
  if (w.wren){ const p = rpgPos(); p.x = w.x + 0.5; p.y = w.y + 0.62; s.x = p.tx = Math.floor(p.x); s.y = p.ty = Math.floor(p.y); if (w.dir) s.dir = w.dir; RPG.moving = w.i < w.pts.length; RPG.walk = (RPG.walk || 0) + speed * dt / 1000; }
  else { const n = w.n; n.fx = w.x; n.fy = w.y; n.x = Math.round(w.x); n.y = Math.round(w.y); if (w.dir) n.dir = w.dir; n.walking = w.i < w.pts.length; if (!n.walking) n.scripted = false; }
  return w.i >= w.pts.length;
}
// Runs background moves and the current step; returns true while a step is holding the dialogue.
function rpgActTick(dt, now){
  if (RPG.bg && RPG.bg.length) RPG.bg = RPG.bg.filter(e => !rpgActWalk(e.who, dt, e.speed || 3));
  const d = RPG.dlg, e = d && d.act; if (!e) return false;
  if (!e.done){
    e.t += dt;
    if (e.wait != null) e.done = e.t >= e.wait;
    else if (e.chapter){ e.done = e.t >= 3600 || (e.t > 700 && RPG.skipAct); if (e.done) RPG.chap = null; }
    else if (e.give) e.done = !RPG.reveal;
    else if (e.fx) e.done = e.t >= (RPG.fx ? RPG.fx.ms : 0);
    else if (e.warp) e.done = !RPG.fade;
    else if (e.move) e.done = rpgActWalk(e.who, dt, e.speed || 3);
  }
  RPG.skipAct = false;
  if (e.done === "battle") return true;
  if (e.done){ d.act = null; d.i++; rpgDlgSettle(d); if (d.i >= d.lines.length){ RPG.dlg = null; rpgUI(); d.then && d.then(); } else rpgUI(); }
  return true;
}

/* ---- Routes and followers ---- */
function rpgActorsUpdate(dt, now){
  const s = RPG.save, m = rpgMap(); if (!s || !m) return;
  const p = rpgPos(), talking = RPG.dlg && RPG.talkNpc;
  // Wren's trail, for followers
  const tr = RPG.trail || (RPG.trail = []), last = tr[tr.length - 1];
  if (!last || Math.hypot(last[0] - p.x, last[1] - p.y) > 0.08){ tr.push([p.x, p.y]); if (tr.length > 60) tr.shift(); }
  for (const n of m.npcs || []){
    if (!rpgOk(n) || n.scripted) continue;
    if (n.follow){
      // the point about 0.95 tiles back along the trail
      let need = 0.95, q = [p.x, p.y + 0.01];
      for (let i = tr.length - 1; i > 0 && need > 0; i--){ const a = tr[i], b = tr[i - 1], L = Math.hypot(a[0] - b[0], a[1] - b[1]); if (L >= need){ q = [a[0] + (b[0] - a[0]) * need / L, a[1] + (b[1] - a[1]) * need / L]; need = 0; } else { need -= L; q = b; } }
      const ox = n.fx != null ? n.fx : n.x, oy = n.fy != null ? n.fy : n.y, nx = q[0] - 0.5, ny = q[1] - 0.62;
      n.walking = Math.hypot(nx - ox, ny - oy) > 0.01; if (n.walking) n.dir = Math.abs(nx - ox) > Math.abs(ny - oy) ? (nx > ox ? "right" : "left") : (ny > oy ? "down" : "up");
      n.fx = nx; n.fy = ny; n.x = Math.round(nx); n.y = Math.round(ny); continue;
    }
    const r = n.route; if (!r || !r.pts || r.pts.length < 2) continue;
    const st = n.rt || (n.rt = { i: 1, dirn: 1, wait: 0, x: n.x, y: n.y });
    n.walking = false;
    if (talking === n || (RPG.dlg && RPG.dlg.act)) continue;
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
  if (rpgTile(m, x, y) !== "D") return null;
  if ((m.warps || []).some(w => w.x === x && w.y === y && rpgOk(w))) return null;
  const spec = (m.doors || {})[x + "," + y];
  return rpgPickLine(spec) || { text: "gd_door_locked" };
}
// Wren stepped onto a locked door: say why and step back out.
function rpgDoorBump(){
  const s = RPG.save, m = rpgMap(), t = rpgDoorLocked(m, s.x, s.y); if (!t) return false;
  const p = rpgPos(); s.y += 1; p.ty = s.y; p.tx = s.x; p.y = s.y + 0.5; s.dir = "up"; RPG.held = [];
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
  if (RPG.fx){ const f = RPG.fx, k = Math.min(1, (now - f.t) / f.ms);
    if (f.kind === "flash"){ c.fillStyle = `rgba(255,250,230,${(1 - k).toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (f.kind === "fadeout"){ c.fillStyle = `rgba(6,6,10,${k.toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (f.kind === "fadein"){ c.fillStyle = `rgba(6,6,10,${(1 - k).toFixed(3)})`; c.fillRect(0, 0, W, H); }
    if (k >= 1) RPG.fx = null; }
  else if (RPG.black){ c.fillStyle = "#06060a"; c.fillRect(0, 0, W, H); }
}
// Camera shake offset in pixels (the pixel view shifts its camera by this).
function rpgShake(now){ const f = RPG.fx; if (!f || f.kind !== "shake") return [0, 0]; const k = 1 - Math.min(1, (now - f.t) / f.ms), a = 5 * k; return [Math.round(Math.sin(now / 23) * a), Math.round(Math.cos(now / 31) * a)]; }
