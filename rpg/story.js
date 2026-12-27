/* ---------------- RPG layer: story engine (owner: Game Dev) ----------------
   Story flags and conditions, talk that changes with flags, one-time scenes, full-screen text cards (intro, end card),
   the hunter rank, and the music cues. Data shapes are documented at the top of rpg/maps.js.
   Like world.js, nothing here runs at load time, so the headless sims are unaffected. */

const rpgList = v => v == null ? [] : Array.isArray(v) ? v : [v];
// "Name: line" shows a speaker. A short prefix with no full stop or comma, not in capitals (sign headings), counts as a name.
// A portrait tag may lead the line or follow the name: "[PORTRAIT: Grin] Mads: ..." or "Mads: [PORTRAIT: Grin] ...".
// Returns [speaker, text, expression]; the text has Wren's pronoun tokens filled in (rpgSubst).
const RPG_PORTRAIT_RE = /^\s*\[PORTRAIT:\s*([^\]]+)\]\s*/i;
function rpgSpeaker(line){
  line = typeof line === "string" ? line : ""; let expr = "", m = line.match(RPG_PORTRAIT_RE);
  if (m){ expr = m[1].trim(); line = line.slice(m[0].length); }
  const k = line.indexOf(": "), who = k > 0 && k < 24 ? line.slice(0, k) : "";
  const ok = who && (who === "???" || (!/[.,]/.test(who) && who !== who.toUpperCase()));
  let txt = ok ? line.slice(k + 2) : line;
  if (ok && !expr && (m = txt.match(RPG_PORTRAIT_RE))){ expr = m[1].trim(); txt = txt.slice(m[0].length); }
  return [ok ? who : "", rpgSubst(txt), expr];
}
/* ---- Wren: the player picks a sprite ("a" or "b") and pronouns ("she", "he", "they") at the start (board decision, 2026-12-22).
   Text tokens, written lowercase and capitalised automatically at the start of a sentence (or written capitalised):
   {they} {them} {their} {theirs} {themself}; {x|y} = x for she/he, y for they ({is|are}); {x|y|z} = he / she / they order. ---- */
const RPG_PRONOUNS = {
  she: { they:"she", them:"her", their:"her", theirs:"hers", themself:"herself" },
  he: { they:"he", them:"him", their:"his", theirs:"his", themself:"himself" },
  they: { they:"they", them:"them", their:"their", theirs:"theirs", themself:"themself" }
};
function rpgWren(){ const w = (RPG.save && RPG.save.wren) || {}; return { look: w.look === "b" ? "b" : "a", pron: RPG_PRONOUNS[w.pron] ? w.pron : "they" }; }
function rpgSubst(text){
  if (typeof text !== "string" || text.indexOf("{") < 0) return text;
  const p = rpgWren().pron, P = RPG_PRONOUNS[p];
  return text.replace(/\{([^{}]+)\}/g, (all, tok, at, str) => {
    let out;
    if (tok.includes("|")){ const o = tok.split("|"); out = o.length === 2 ? (p === "they" ? o[1] : o[0]) : o.length === 3 ? o[p === "he" ? 0 : p === "she" ? 1 : 2] : all; }
    else { const low = tok.toLowerCase(); out = P[low]; if (out == null) return all; if (tok[0] !== low[0]) out = out[0].toUpperCase() + out.slice(1); }
    if (out === all) return all;
    const before = str.slice(0, at);
    if (/(^|[.!?]["')\]]?\s+)$/.test(before) || before.trim() === "") out = out[0].toUpperCase() + out.slice(1);
    return out;
  });
}
// A portrait for a speaker and expression, if the art exists: artpx/port_<name>_<expression>.png, else port_<name>.png
// (Wren: port_wren_a / port_wren_b by the sprite picked). Missing art gives "" and the box shows no portrait.
function rpgPortrait(who, expr){
  if (!who || typeof RPG_PX_IMG === "undefined") return "";
  let slug = who.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""); if (slug === "wren") slug += "_" + rpgWren().look;
  // a map's young:[{ when, unless, who:[slugs] }] (the Prologue, ten years back): those faces use port_<slug>_young, or none
  const yg = RPG.save && RPG_MAPS[RPG.save.map] && (RPG_MAPS[RPG.save.map].young || []).find(rpgOk);
  if (yg && yg.who.includes(slug.replace(/_[ab]$/, ""))){ const y = "port_" + slug + "_young"; return RPG_PX_IMG[y] ? `<img class="dl-port" alt="" src="data:image/png;base64,${RPG_PX_IMG[y]}">` : ""; }
  const ex = (expr || "neutral").toLowerCase().replace(/[^a-z0-9]+/g, "_"), id = ["port_" + slug + "_" + ex, "port_" + slug + "_neutral", "port_" + slug].find(k => RPG_PX_IMG[k]);
  return id ? `<img class="dl-port" alt="" src="data:image/png;base64,${RPG_PX_IMG[id]}">` : "";
}
function rpgFlags(){ return (RPG.save && RPG.save.flags) || {}; }
// One condition: a flag name, or "!flag" for "this flag is not set".
function rpgFlagOn(k){ const f = rpgFlags(); return typeof k === "string" && k[0] === "!" ? !f[k.slice(1)] : !!f[k]; }
// A thing (NPC, sign, warp, chest, scene, talk variant, choice) is active when all its `when` conditions hold and none of its `unless`.
function rpgOk(o){ if (!o) return true; return rpgList(o.when).every(rpgFlagOn) && !rpgList(o.unless).some(rpgFlagOn); }
// A text spec is "key", { text, sets, ... }, or a list of those where the first one whose conditions pass wins.
function rpgPickLine(spec){
  if (spec == null) return null;
  if (typeof spec === "string") return { text:spec };
  if (Array.isArray(spec)){ for (const e of spec){ const x = typeof e === "string" ? { text:e } : e; if (rpgOk(x)) return x; } return null; }
  return rpgOk(spec) ? spec : null;
}
/* ---- Dialogue entries: a text list holds strings (lines) and, since 2026-12-22, objects:
   { choose:[ { label, then, sets?, when?, unless? }, ... ] }  the player picks one; `then` (a text key, or a list of lines) plays next;
   { text, sets?, when?, unless? }                             a conditional insert: plays only if its conditions hold.
   `then` and `text` lists may hold more of these (choices nest). ---- */
// Lines for a `then` / `text` value: a key (if RPG_TEXT has it) or a literal line; lists flatten.
function rpgThenLines(v){
  if (v == null) return [];
  if (typeof v === "string") return RPG_TEXT[v] ? rpgText(v) : [v];
  if (Array.isArray(v)) return v.flatMap(e => typeof e === "string" ? (RPG_TEXT[e] ? rpgText(e) : [e]) : [e]);
  return [v];
}
// The choices of an entry that are open now.
function rpgChoices(e){ return e && Array.isArray(e.choose) ? e.choose.filter(rpgOk) : []; }
// Skip or expand conditional inserts until the current entry is a line or a choice (or the end).
function rpgDlgSettle(d){
  for (let guard = 0; guard < 200 && d.i < d.lines.length; guard++){
    let e = d.lines[d.i];
    if (typeof e === "string" || (e && e.choose && rpgChoices(e).length)) return;
    if (rpgIsAct(e)){   // scene steps (rpg/actors.js): flags and facing happen at once, the rest hold the dialogue while they run
      if (e.sets != null && !e.move && !e.wait && !e.fx && !e.chapter && !e.warp){ d.lines.splice(d.i, 1); rpgList(e.sets).forEach(rpgSetFlag); if (RPG.save) rpgMusic(RPG.cue || rpgMapMusic(), 1.4); continue; }   // a flag can change the music (musicBy)
      if (e.face && !e.move){ d.lines.splice(d.i, 1); const m = rpgMap(), n = e.face === "wren" ? null : rpgNpcById(m, e.face), dir = RPG.save ? rpgFaceDir(m, e.face, e.dir) : e.dir; if (n) n.dir = dir; else if (e.face === "wren" && RPG.save) RPG.save.dir = dir; continue; }
      if (d.act !== e) e = d.lines[d.i] = Object.assign({}, e);   // a fresh copy: the step keeps its progress on it
      rpgActStart(d, e); return; }
    d.lines.splice(d.i, 1);
    if (e && e.text != null && !e.choose && rpgOk(e)){ rpgList(e.sets).forEach(rpgSetFlag); d.lines.splice(d.i, 0, ...rpgThenLines(e.text)); }
  }
}
// The player picked choice n of the current entry: set its flags, splice its reply in, move on.
function rpgChoose(n){
  const d = RPG.dlg; if (!d) return; const opts = rpgChoices(d.lines[d.i]), o = opts[n]; if (!o) return;
  rpgList(o.sets).forEach(rpgSetFlag); rpgStore();
  d.lines.splice(d.i + 1, 0, ...rpgThenLines(o.then)); d.sel = 0; d.i++; rpgDlgSettle(d);
  if (d.i >= d.lines.length){ RPG.dlg = null; rpgUI(); d.then && d.then(); } else rpgUI();
}
// Every text key a spec can show (for smoke.js checks).
function rpgSpecKeys(spec){ return rpgList(spec).flatMap(e => typeof e === "string" ? [e] : e && e.text ? rpgList(e.text).filter(k => typeof k === "string") : []); }
// Every text key reachable from a list of dialogue entries (choices' `then`, inserts' `text`), for smoke.js. Literal lines are skipped.
function rpgEntryKeys(list, seen){
  seen = seen || new Set(); const out = [];
  for (const e of rpgList(list)){
    if (!e || typeof e === "string") continue;
    for (const o of rpgList(e.choose)) for (const v of rpgList(o.then)){ if (typeof v === "string"){ if (/^[a-z][a-z0-9_]*$/.test(v)) out.push(v); } else out.push(...rpgEntryKeys([v], seen)); }
    if (!e.choose && e.text != null) for (const v of rpgList(e.text)){ if (typeof v === "string"){ if (/^[a-z][a-z0-9_]*$/.test(v)) out.push(v); } else out.push(...rpgEntryKeys([v], seen)); }
  }
  return out;
}

/* ---- Per-NPC dialogue fields by NPC id, merged onto the NPCs when the world is built (format agreed with Story, board
   m-1797923000002-gamedev): { talk, again, states:[{ when, unless, talk }], ambient }. Story's data files add entries. ---- */
const RPG_NPC_TEXT = {
  // Game Dev's test of the dialogue system (started from the journal): Mads and Dad bark only while the test flag is set.
  mads: { ambient: { when:"gd_dialogue_test", text:"gd_test_bark_mads" } },
  dad: { ambient: { when:"gd_dialogue_test", text:"gd_test_bark_dad" } }
};
// Test conversation for the designer (journal > Dialogue test). Not story: placeholder words to show choices, portraits,
// conditional lines, pronoun tokens and barks working.
Object.assign(RPG_TEXT, {
  gd_test: [
    { when:"gd_test_done", text:["[PORTRAIT: Grin] Mads: Back again? Then you remember what you picked last time, and so does the save."] },
    "[PORTRAIT: Neutral] Mads: This is Game Dev's test of the new dialogue system. None of it is story.",
    "Mads: Pick a reply with the arrow keys and Enter, a number key, or a click. Your pick is saved.",
    { choose: [
      { label:"Ask about the vault.", sets:"gd_test_vault", then:"gd_test_vault" },
      { label:"Ask what people say about Wren.", sets:"gd_test_wren", then:[
        "[PORTRAIT: Grin] Mads: Folk say {they} {is|are} stubborn. {They} never let a thing go, and the Ford loves {them} for it.",
        "Mads: That line used pronoun tokens: it follows the pronouns you picked for Wren." ] },
      { label:"Say nothing.", then:["Mads: Fair enough."] } ] },
    { when:"gd_test_vault", text:["Mads: (This line only plays if you have ever asked about the vault.)"] },
    { unless:"gd_test_vault", text:["Mads: (You haven't asked about the vault yet, so this line plays instead.)"] },
    { text:["Mads: Now walk near Dad or me: we'll call out a short line. That's a bark."], sets:["gd_dialogue_test", "gd_test_done"] }
  ],
  gd_test_vault: [
    "[PORTRAIT: Worried] Mads: The vault? There's a second choice inside this one.",
    { choose: [
      { label:"Go on.", then:["[PORTRAIT: Neutral] Mads: Choices can nest as deep as Story needs."] },
      { label:"Never mind.", then:["Mads: Another time, then."] } ] }
  ],
  gd_test_bark_mads: ["Licence first, questions after.", "Mind the step, it's loose.", "Back so soon?"],
  gd_test_bark_dad: ["Wheel's turning, for now.", "Don't track mud in.", "Mind your father, {they} said. Ha."]
});

/* ---- Rank: the first rank whose flag is set, else the starting rank ---- */
function rpgRank(){ const f = rpgFlags(); for (const r of RPG_STORY.ranks || []) if (f[r.flag]) return r.name; return RPG_STORY.firstRank || ""; }
function rpgSetFlag(k){
  const s = RPG.save; if (!k || !s || s.flags[k]) return;
  const before = rpgRank(); s.flags[k] = true;
  const after = rpgRank(); if (after !== before){ rpgSting(RPG_STORY.rankStinger); RPG.toast = `Promoted to ${after}.`; }
}

/* ---- Playing a line: a cue, the dialogue, then its flags, an optional end card, then whatever comes next ---- */
function rpgPlay(x, then){
  if (!x){ then && then(); return; }
  if (x.stinger) rpgSting(x.stinger);
  if (x.music){ RPG.cue = x.music; rpgMusic(x.music, 1.4); }
  const done = () => {
    rpgList(x.sets).forEach(rpgSetFlag);
    if (x.music){ RPG.cue = null; }
    rpgStore();
    if (x.end){ rpgCard(x.end, () => { render(); then && then(); }); return; }
    render(); then && then();
    if (RPG.save && !rpgBusy()) rpgCheckScenes("now");   // scenes marked now:true play as soon as their flags hold (Ch 1: the last chore done)
  };
  if (x.text) rpgSay(Array.isArray(x.text) ? x.text.flatMap(rpgText) : x.text, done); else done();
}

/* ---- Full-screen text cards: the cold open before the first map, the end card ---- */
function rpgCard(key, then){ RPG.card = { lines: rpgText(key), i:0, then }; rpgUI(); }
function rpgCardNext(){
  const c = RPG.card; if (!c) return;
  c.i++; if (c.i >= c.lines.length){ RPG.card = null; rpgUI(); c.then && c.then(); } else rpgUI();
}
function rpgCardHTML(){
  const c = RPG.card; if (!c) return "";
  const line = c.lines[c.i] || "", [who, txt] = rpgSpeaker(line);
  return `<div class="rpg-card" data-rpgnext role="dialog" aria-live="polite"><div class="rc-in">${who ? `<b>${esc(who)}</b>` : ""}<p>${esc(txt)}</p></div>
    <span class="rc-hint">Enter, Space or tap to continue</span>${c.skip ? `<button class="btn rc-skip" data-btn="rpg-skip">Skip</button>` : ""}</div>`;
}

/* ---- One-time scenes: on entering a map, or on stepping onto a tile or into an area ---- */
function rpgSceneHere(m, onEnter){
  const s = RPG.save, f = rpgFlags();
  return (m.scenes || []).find(sc => {
    if (!sc.repeat && f["scene_"+sc.id]) return false;
    if (!rpgOk(sc)) return false;
    const now = onEnter === "now"; if (now && !sc.now) return false;   // "now": a scene marked now:true, checked when any talk or scene ends
    if (sc.at) return onEnter !== true && sc.at[0]===s.x && sc.at[1]===s.y;
    if (sc.area){ const [x0,y0,x1,y1] = sc.area; return (onEnter !== true || sc.enter) && s.x>=x0 && s.x<=x1 && s.y>=y0 && s.y<=y1; }
    return !!onEnter;
  });
}
function rpgRunScene(sc){
  RPG.held = [];
  rpgPlay({ ...sc, sets:[...rpgList(sc.sets), ...(sc.repeat ? [] : ["scene_"+sc.id])] });
}
function rpgCheckScenes(onEnter){ const sc = rpgSceneHere(rpgMap(), onEnter); if (sc){ rpgRunScene(sc); return true; } return false; }

/* ---- Music (music/player.js, loaded in its own script block; absent in headless sims) ---- */
const rpgHasMusic = () => typeof Music !== "undefined";
// fade: seconds of crossfade (the player fades the old track out over it and the new one in over half of it).
function rpgMusic(id, fade){ if (id === "none"){ if (rpgHasMusic()) try { Music.stop({ fade: fade == null ? 0.4 : fade }); } catch(e){} return; } if (!id || !rpgHasMusic() || !rpgSoundOn()) return;
  // Outside battles, set the layer level first (a scene cue plays at 1; map music at its musicBy intensity): Music.play is a
  // no-op on the track already playing, so a musicBy step from full to low intensity on the same track only moves the layers.
  if (!RPG.battle) try { Music.setIntensity(RPG.cue ? 1 : RPG.mapIntensity != null ? RPG.mapIntensity : 1); } catch(e){}
  try { Music.play(id, { fade: fade == null ? 1.6 : fade }); } catch(e){} }
// A boss's side fight held by the crew (src.html calls this): Music's crew-win stinger.
globalThis.onCrewWin = () => rpgSting("sting-crew-win");
// Orchestral tracks render in the background the first time they're asked for (Music.prepare); start a trainer's battle
// music while the pre-fight dialogue plays so the duel opens on the orchestra rather than the synth fallback.
function rpgMusicPrep(t){ if (!t || !t.music || !rpgHasMusic() || !rpgSoundOn() || !Music.prepare) return; try { Music.prepare([t.music, t.musicHalf].filter(Boolean)); } catch(e){} }
function rpgSting(id){ if (!id || !rpgHasMusic() || !rpgSoundOn()) return; try { Music.stinger(id); } catch(e){} }
function rpgSoundOn(){ try { return localStorage.getItem("eu.sound") !== "off"; } catch(e){ return true; } }
function rpgToggleSound(){
  const on = !rpgSoundOn(); try { localStorage.setItem("eu.sound", on ? "on" : "off"); } catch(e){}
  if (rpgHasMusic()){ try { Music.setVolume(on ? 0.8 : 0); if (Music.setSfxVolume) Music.setSfxVolume(on ? 0.8 : 0); if (on) Music.unlock(); else Music.stop(); } catch(e){} }
  render();
}
// Battle intensity: 1 - (lower life / its starting life), +0.15 on a Manifest turn, 1 with lethal on board, boss phase floors.
function rpgBattleMusic(){
  if (!RPG.battle || !g || !rpgHasMusic() || !rpgSoundOn()) return;
  const lows = g.P.map(p => Math.max(0, p.life) / Math.max(1, p.maxLife)), low = Math.min(...lows);
  let x = 1 - low;
  if (g.manifestTurn === g.turnNo) x += 0.15;
  const a = g.P[g.active], o = g.P[1 - g.active];
  if (!g.over && a.board.filter(canAttack).reduce((s,c)=>s+atkOf(c),0) >= o.life) x = 1;
  const boss = g.P[1].boss ? [0.2, 0.5, 0.8][Math.min(2, g.P[1].phase - 1)] : 0;
  try { Music.setIntensity(Math.max(boss, Math.min(1, x))); } catch(e){}
}
function onManifestCast(p, m){ if (!RPG.battle || !g) return; g.manifestTurn = g.turnNo; rpgSting("sting-manifest"); }
function onBossPhase(p){ if (!RPG.battle) return; rpgSting("sting-phase"); }
