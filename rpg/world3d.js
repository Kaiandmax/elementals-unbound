/* ---------------- RPG layer: live 3D overworld (owner: Game Dev) ----------------
   Draws the same tile maps in 3D with three.js and the CC0 models in art3d/models (see art3d/README.md). Only the
   drawing changes: movement, talking, chests, battles and saves stay on the 2D grid in world.js. The 2D view stays
   as a switch and as the fallback when WebGL or the models are missing. Everything that touches THREE runs only in
   the browser, so the headless sims load this file without side effects.

   Coordinates: tile (x, y) is world (x + 0.5, 0, y + 0.5); one tile is one unit. */
const RPG3D = { on:false, ready:false, failed:false, loading:false, models:{}, renderer:null, scene:null, cam:null, canvas:null,
  chunk:null, mapId:null, statics:null, dyn:{}, mixers:[], clock:null, sun:null };
const RPG3D_CHUNK = 18, RPG3D_HALF = 26;   // the static scene covers the player's area +-26 tiles, rebuilt every 18 tiles moved
// Monster species per element; a roaming monster's species follows its deck, so the same deck always looks the same.
const RPG3D_MOBS = { fire:["mon_whelp","mon_imp","mon_demon"], water:["mon_slime","mon_crab","mon_frog"], earth:["mon_mushroom","mon_horned","mon_wolf"],
  wind:["mon_bat","mon_bee","mon_fluffy"], lightning:["mon_ghost","mon_jelly","mon_pebble","mon_skull"] };
const RPG3D_EL = { fire:"#ff6a2a", water:"#3f9ce8", earth:"#b98a45", wind:"#5fd0a8", lightning:"#f2d23a" };
const RPG3D_RANK = { tin:0.8, copper:0.92, iron:1.05, silver:1.18, gold:1.3, mithril:1.4, adamant:1.5, exalted:1.6 };   // size by hunter rank
const RPG3D_FOLK = ["villager_f1","villager_m1","villager_f2","villager_m2"], RPG3D_GUILD = ["knight","mage","rogue","barbarian"];
const RPG3D_HOUSES = ["house","tavern","market","smithy","mill","mine"];
const RPG3D_TREES = { "#":["tree_a","tree_b","tree_c"], "P":["tree_d"], "Q":["tree_b"], "T":["tree_bare"] };
// Ground colours for walkable tiles; anything else falls back to the region map's colour for that tile.
const RPG3D_GROUND = { ".":"#5c9a48", ",":"#4b8a3c", "f":"#5c9a48", "h":"#6f8a4a", "=":"#c9a873", "+":"#a9a49a", "b":"#8a6a45", ":":"#d6c38a",
  "F":"#b9a24a", "a":"#5b4a45", "A":"#6a3a2a", "N":"#e3e9f0", "k":"#9a8f7a", "_":"#9a7650", ">":"#a34a3a", "v":"#4a4f57", "S":"#5d636c",
  "c":"#4f94b2", "w":"#3f7f9e", "D":"#6d4a2c" };
const RPG3D_WATER = new Set(["~", "w", "c", "C"]);
const RPG3D_FLAT = { L:"#e05a18", Z:"#7fb6e8", K:"#eef5fd" };   // blocking tiles drawn as flat ground (lava, sky, cloud)

// The overworld view: "px" (pixel art, default), "2d" (the original procedural tiles) or "3d" (this file).
function rpgView(){ try { const v = localStorage.getItem("eu.view"); return v === "2d" || v === "3d" ? v : "px"; } catch(e){ return "px"; } }
function rpgSetView(v){ try { localStorage.setItem("eu.view", v); } catch(e){} }
function rpg3dWanted(){ return rpgView() === "3d"; }
function rpg3dSupported(){
  if (typeof THREE === "undefined" || typeof RPG_MODELS === "undefined") return false;
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch(e){ return false; }
}
function rpg3dActive(){ return RPG3D.on && RPG3D.ready && !RPG3D.failed; }

/* ---- Loading the models (base64 .glb files inlined by build.py) ---- */
function rpg3dLoad(){
  if (RPG3D.loading || RPG3D.ready) return; RPG3D.loading = true;
  const loader = new THREE.GLTFLoader(); loader.setMeshoptDecoder(THREE.MeshoptDecoder);
  const ids = Object.keys(RPG_MODELS);
  const one = id => new Promise(res => {
    const bin = Uint8Array.from(atob(RPG_MODELS[id]), ch => ch.charCodeAt(0)).buffer;
    loader.parse(bin, "", g => { RPG3D.models[id] = g; res(); }, err => { console.warn("3D model", id, err); res(); });
  });
  (THREE.MeshoptDecoder.ready || Promise.resolve()).then(() => Promise.all(ids.map(one))).then(() => {
    RPG3D.loading = false; RPG3D.ready = !!RPG3D.models.hero;
    if (!RPG3D.ready) RPG3D.failed = true;
    if (RPG.active && !g) render();
  }).catch(e => { console.warn("3D load failed", e); RPG3D.failed = true; RPG3D.loading = false; if (RPG.active && !g) render(); });
}

/* ---- Scene setup ---- */
function rpg3dMount(stage){
  if (!RPG3D.on || RPG3D.failed) return;
  if (!RPG3D.ready){ rpg3dLoad(); return; }
  // One canvas (and one WebGL context) for the whole session, moved into each freshly rendered stage.
  let cv = RPG3D.canvas || document.createElement("canvas"); cv.id = "rpg3d"; cv.setAttribute("aria-hidden", "true");
  if (cv.parentNode !== stage) stage.insertBefore(cv, stage.firstChild);
  if (!RPG3D.renderer || RPG3D.canvas !== cv){
    try {
      if (RPG3D.renderer) RPG3D.renderer.dispose();
      RPG3D.renderer = new THREE.WebGLRenderer({ canvas:cv, antialias:true });
    } catch(e){ console.warn("WebGL failed", e); RPG3D.failed = true; cv.remove(); return; }
    RPG3D.canvas = cv;
    const r = RPG3D.renderer; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.outputColorSpace = THREE.SRGBColorSpace;
  }
  if (!RPG3D.scene){
    const sc = RPG3D.scene = new THREE.Scene(); sc.background = new THREE.Color("#9cc3e0");
    sc.add(new THREE.HemisphereLight("#dfefff", "#4a5a3a", 1.1));
    const sun = RPG3D.sun = new THREE.DirectionalLight("#fff1dc", 2.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left:-24, right:24, top:24, bottom:-24, near:1, far:90 }); sun.shadow.bias = -0.0008;
    sc.add(sun, sun.target);
    RPG3D.cam = new THREE.PerspectiveCamera(32, 21/13, 0.5, 200); RPG3D.last = 0;
  }
  RPG3D.chunk = null;   // rebuild the static scene for this mount (map may have changed)
}

/* ---- Model helpers ---- */
function rpg3dClone(id){
  const gm = RPG3D.models[id]; if (!gm) return null;
  const o = THREE.SkeletonUtils.clone(gm.scene);
  o.traverse(n => { if (n.isMesh){ n.castShadow = true; n.receiveShadow = true; } });
  return o;
}
// Scales a model so its height is h and stands it on the ground at its centre.
// Bounds after skinning: a rigged model's raw geometry can be in other units (Quaternius monsters are in centimetres).
function rpg3dBox(o){
  o.updateMatrixWorld(true);
  o.traverse(n => { if (n.isSkinnedMesh){ n.skeleton.update(); n.boundingBox = null; n.computeBoundingBox(); } });
  return new THREE.Box3().setFromObject(o);
}
function rpg3dFit(o, h){
  // Height sets the size, but wide, low creatures (frogs, crabs) are capped so their footprint stays near one tile.
  const b = rpg3dBox(o), size = b.getSize(new THREE.Vector3()), k = Math.min(h / Math.max(0.001, size.y), h * 1.4 / Math.max(0.001, size.x, size.z));
  o.scale.multiplyScalar(k); const b2 = rpg3dBox(o), c = b2.getCenter(new THREE.Vector3());
  const pivot = new THREE.Group(); o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y; pivot.add(o); return pivot;
}
function rpg3dClip(id, re){ const gm = RPG3D.models[id]; return gm && gm.animations.find(a => re.test(a.name)); }
// An animated actor: model + mixer + named actions (idle, walk). KayKit characters take their clips from the shared rig files.
function rpg3dActor(id, h){
  const o = rpg3dClone(id); if (!o) return null;
  const pivot = rpg3dFit(o, h), mix = new THREE.AnimationMixer(o), act = {};
  const kay = RPG3D_GUILD.includes(id) || id === "hero";
  const idle = kay ? rpg3dClip("anims_general", /^Idle_A$/) : rpg3dClip(id, /(^|\|)(Idle|idle)$/) || rpg3dClip(id, /idle/i);
  const walk = kay ? rpg3dClip("anims_move", /^Walking_A$/) : rpg3dClip(id, /(^|\|)(Walk|walk)$/) || rpg3dClip(id, /walk|fly|run|hop/i);
  if (idle) act.idle = mix.clipAction(idle); if (walk) act.walk = mix.clipAction(walk);
  (act.idle || act.walk) && (act.idle || act.walk).play();
  pivot.userData = { mix, act, cur: act.idle ? "idle" : "walk" };
  RPG3D.mixers.push(mix);
  return pivot;
}
function rpg3dAnim(p, name){
  const u = p && p.userData; if (!u || !u.act[name] || u.cur === name) return;
  const from = u.act[u.cur], to = u.act[name]; to.reset().play(); if (from) to.crossFadeFrom(from, 0.15, false); u.cur = name;
}
const RPG3D_FACE = { down:0, right:Math.PI/2, up:Math.PI, left:-Math.PI/2 };

/* ---- Static scene: ground, water, trees, rocks, buildings, fences for the tiles around the player ---- */
function rpg3dHash(x, y, k){ return rpgHash(x, y, k || 0); }
function rpg3dColor(ch){ return RPG3D_GROUND[ch] || (typeof RPG_MAP_COL !== "undefined" && RPG_MAP_COL[ch]) || "#777"; }
// The ground under a prop (tree, table, rock): its nearest walkable neighbour's colour, so tables stand on floorboards.
function rpg3dUnder(m, x, y){
  for (const [dx, dy] of [[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){ const c = RPG3D_GROUND[rpgTile(m, x+dx, y+dy)]; if (c && !"wc".includes(rpgTile(m, x+dx, y+dy))) return c; }
  return RPG3D_GROUND["."];
}
function rpg3dBuildStatic(m, cx, cy){
  const sc = RPG3D.scene;
  if (RPG3D.statics){ sc.remove(RPG3D.statics); RPG3D.statics.traverse(n => { if (n.isMesh && n.userData.own){ n.geometry.dispose(); } }); }
  const grp = RPG3D.statics = new THREE.Group(); sc.add(grp);
  const W = m.rows[0].length, H = m.rows.length;
  const x0 = Math.max(0, cx - RPG3D_HALF), x1 = Math.min(W - 1, cx + RPG3D_HALF), y0 = Math.max(0, cy - RPG3D_HALF), y1 = Math.min(H - 1, cy + RPG3D_HALF);
  // Ground: one mesh of coloured quads (water tiles sit a little lower, under a separate water surface).
  const pos = [], col = [], c = new THREE.Color();
  const quad = (x, y, z, hex, j) => { c.set(hex); c.offsetHSL(0, 0, (j - 0.5) * 0.05);
    for (const [dx, dy] of [[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]){ pos.push(x + dx, z, y + dy); col.push(c.r, c.g, c.b); } };
  const water = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++){
    const ch = rpgTile(m, x, y), j = rpg3dHash(x, y, 3);
    if (RPG3D_WATER.has(ch)){ quad(x, y, -0.25, ch === "w" ? "#6a8a5a" : "#2f5f7a", j); water.push([x, y, ch]); continue; }
    quad(x, y, 0, RPG3D_FLAT[ch] || RPG3D_GROUND[ch] || (RPG_TILE[ch] ? rpg3dColor(ch) : rpg3dUnder(m, x, y)), j);
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); gg.computeVertexNormals();
  const ground = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ vertexColors:true })); ground.receiveShadow = true; ground.userData.own = true; grp.add(ground);
  if (water.length){
    const wp = []; for (const [x, y] of water) for (const [dx, dy] of [[0,0],[1,1],[1,0],[0,0],[0,1],[1,1]]) wp.push(x + dx, -0.06, y + dy);
    const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(wp, 3)); wg.computeVertexNormals();
    const wm = new THREE.Mesh(wg, new THREE.MeshPhongMaterial({ color:"#3d8fc7", transparent:true, opacity:0.78, shininess:90, specular:"#cfefff" }));
    wm.userData.own = true; wm.receiveShadow = true; grp.add(wm); RPG3D.water = wm;
  }
  // Props: trees and rocks as instanced copies of each model's meshes.
  const inst = {};   // model id -> [matrix, ...]
  const put = (id, x, y, h, rot, s) => (inst[id] = inst[id] || []).push({ x, y, h, rot, s });
  const blocks = [];  // generic blocking tiles drawn as boxes, by colour
  const done = new Set();
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++){
    const ch = rpgTile(m, x, y), r = rpg3dHash(x, y, 9);
    if (RPG3D_TREES[ch]){ const L = RPG3D_TREES[ch]; put(L[Math.floor(r * L.length)], x + 0.5 + (r - 0.5) * 0.3, y + 0.5, 1.35 + r * 0.55, r * 6.28, 1); }
    else if (ch === "o" || ch === "B" || ch === "I") put(r > 0.5 ? "rock_a" : "rock_b", x + 0.5, y + 0.5, ch === "I" ? 1.4 : 0.6 + r * 0.3, r * 6.28, 1);
    else if ("RHD".includes(ch) && !done.has(x + "," + y)) rpg3dHouse(grp, m, x, y, done);
    else if (ch === "X") blocks.push([x, y, 0.9, "#7a5634", 0.45]);
    else if (ch === "|") blocks.push([x, y, 0.55, "#7a5a34", 0.25]);
    else if (ch === "^") blocks.push([x, y, 1.0 + r * 0.5, "#7d7266", 1]);
    else if (ch === "W") blocks.push([x, y, 1.6, "#5d4c3c", 1]);
    else if (ch === "t") blocks.push([x, y, 0.5, "#6a4a2c", 0.8]);
    else if (!RPG_TILE[ch] && !RPG3D_WATER.has(ch) && !RPG3D_FLAT[ch] && !"RHD".includes(ch)) blocks.push([x, y, 0.8, rpg3dColor(ch), 0.9]);
  }
  for (const id in inst) rpg3dInstance(grp, id, inst[id]);
  if (blocks.length){
    const byCol = {};
    for (const b of blocks) (byCol[b[3]] = byCol[b[3]] || []).push(b);
    const box = new THREE.BoxGeometry(1, 1, 1), M = new THREE.Matrix4();
    for (const hex in byCol){
      const L = byCol[hex], im = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial({ color:hex }), L.length);
      L.forEach((b, i) => { M.compose(new THREE.Vector3(b[0] + 0.5, b[2] / 2, b[1] + 0.5), new THREE.Quaternion(), new THREE.Vector3(b[4], b[2], b[4])); im.setMatrixAt(i, M); });
      im.castShadow = im.receiveShadow = true; grp.add(im);
    }
  }
  RPG3D.chunk = [cx, cy]; RPG3D.mapId = RPG.save.map;
}
// Copies every mesh of a model once per placement as an InstancedMesh (fast for forests).
function rpg3dInstance(grp, id, list){
  const gm = RPG3D.models[id]; if (!gm) return;
  const base = gm.scene.clone(true); base.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(base), size = b.getSize(new THREE.Vector3()), ctr = b.getCenter(new THREE.Vector3());
  const meshes = []; base.traverse(n => { if (n.isMesh) meshes.push(n); });
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  for (const mesh of meshes){
    const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, list.length);
    list.forEach((p, i) => {
      const k = p.h / Math.max(0.001, size.y);
      const place = new THREE.Matrix4().compose(new THREE.Vector3(p.x, 0, p.y), q.setFromAxisAngle(up, p.rot), new THREE.Vector3(k, k, k));
      const recentre = new THREE.Matrix4().makeTranslation(-ctr.x, -b.min.y, -ctr.z);
      M.multiplyMatrices(place, recentre).multiply(mesh.matrixWorld); im.setMatrixAt(i, M);
    });
    im.castShadow = im.receiveShadow = true; grp.add(im);
  }
}
// A house: the connected roof/wall/door tiles become one building model facing its door.
function rpg3dHouse(grp, m, x, y, done){
  const st = [[x, y]], cells = []; done.add(x + "," + y);
  while (st.length){ const [cx, cy] = st.pop(); cells.push([cx, cy]);
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx = cx + dx, ny = cy + dy, k = nx + "," + ny;
      if (!done.has(k) && "RHD".includes(rpgTile(m, nx, ny))){ done.add(k); st.push([nx, ny]); } } }
  const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]);
  const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys), w = bx1 - bx0 + 1, d = by1 - by0 + 1;
  const id = RPG3D_HOUSES[Math.floor(rpg3dHash(bx0, by0, 5) * (w >= 6 ? RPG3D_HOUSES.length : 3))];
  const o = rpg3dClone(id); if (!o) return;
  const b = new THREE.Box3().setFromObject(o), size = b.getSize(new THREE.Vector3());
  const k = Math.min(w / size.x, d / size.z) * 1.05; o.scale.setScalar(k);
  const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(new THREE.Vector3());
  const p = new THREE.Group(); o.position.set(-c.x, -b2.min.y, -c.z); p.add(o);
  p.position.set(bx0 + w / 2, 0, by0 + d / 2); grp.add(p);
}

/* ---- Moving things: the player, NPCs, monsters, chests, signs ---- */
function rpg3dSync(now){
  const s = RPG.save, m = rpgMap(), sc = RPG3D.scene, seen = new Set();
  const get = (key, make) => { seen.add(key); if (!RPG3D.dyn[key]){ const o = make(); if (!o) return null; RPG3D.dyn[key] = o; sc.add(o); } return RPG3D.dyn[key]; };
  // player
  let fx = s.x, fy = s.y; if (RPG.move){ const k = Math.min(1, RPG.move.t / RPG_STEP_MS); fx = RPG.move.fx + (RPG.move.x - RPG.move.fx) * k; fy = RPG.move.fy + (RPG.move.y - RPG.move.fy) * k; }
  const hero = get("hero", () => rpg3dActor("hero", 1.05));
  if (hero){ hero.position.set(fx + 0.5, 0, fy + 0.5); hero.rotation.y = RPG3D_FACE[s.dir] || 0; rpg3dAnim(hero, RPG.move ? "walk" : "idle"); }
  for (const n of (m.npcs || []).filter(o => rpgOk(o))){
    const key = "npc:" + s.map + ":" + n.id, h = rpg3dHash(n.x, n.y, 2);
    const o = get(key, () => n.sprite ? rpg3dActor(RPG3D_MOBS.earth[0], 1.0) : rpg3dActor(n.trainer ? RPG3D_GUILD[Math.floor(h * 4)] : RPG3D_FOLK[Math.floor(h * 4)], n.trainer ? 1.05 : 0.95));
    if (o){ o.position.set(n.x + 0.5, 0, n.y + 0.5); o.rotation.y = RPG3D_FACE[n.dir] || 0; }
  }
  for (const mb of RPG.mobs){
    const key = "mob:" + s.map + ":" + mb.id, base = CONFLUENCE[mb.el] ? CONFLUENCE[mb.el][0] : mb.el, L = RPG3D_MOBS[base] || RPG3D_MOBS.earth;
    const o = get(key, () => {
      const deck = (mb.e && mb.e.deck) || "", sp = L[[...deck].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) % L.length];
      const h = 0.9 * (RPG3D_RANK[mb.e && mb.e.rank] || 1) * (mb.elite ? 1.3 : 1), a = rpg3dActor(sp, h);
      if (a){ rpg3dTint(a, base, 0.28); if (mb.elite) rpg3dAura(a, base, h); }
      return a; });
    if (!o) continue;
    let x = mb.x, y = mb.y; if (mb.move){ const k = Math.min(1, mb.move.t / mb.move.ms); x = mb.move.fx + (mb.move.x - mb.move.fx) * k; y = mb.move.fy + (mb.move.y - mb.move.fy) * k; }
    const dx = x + 0.5 - o.position.x, dz = y + 0.5 - o.position.z;
    if (Math.abs(dx) + Math.abs(dz) > 0.001) o.rotation.y = Math.atan2(dx, dz);
    o.position.set(x + 0.5, 0, y + 0.5); rpg3dAnim(o, mb.move ? "walk" : "idle");
  }
  for (const ch of (m.chests || []).filter(o => rpgOk(o))){
    const o = get("chest:" + s.map + ":" + ch.id, () => rpg3dChest());
    if (o){ o.position.set(ch.x + 0.5, 0, ch.y + 0.5); o.userData.lid.rotation.x = s.opened[ch.id] ? -1.9 : 0; }
  }
  for (const sg of (m.signs || []).filter(o => rpgOk(o))){
    const o = get("sign:" + s.map + ":" + sg.x + "," + sg.y, () => rpg3dSign()); if (o) o.position.set(sg.x + 0.5, 0, sg.y + 0.5);
  }
  for (const k in RPG3D.dyn) if (!seen.has(k)){ sc.remove(RPG3D.dyn[k]); delete RPG3D.dyn[k]; }
  return [fx, fy];
}
// Elites: an element ring on the ground and a small gold crown over the head.
function rpg3dAura(a, el, h){
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.04, 6, 24), new THREE.MeshBasicMaterial({ color:RPG3D_EL[el] || "#fff" }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; a.add(ring);
  const gold = new THREE.MeshLambertMaterial({ color:"#f0c64a", emissive:"#5a3d00" }), crown = new THREE.Group();
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 10, 1, true), gold); crown.add(band);
  for (let i = 0; i < 5; i++){ const t = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), gold), ang = i / 5 * Math.PI * 2; t.position.set(Math.cos(ang) * 0.15, 0.09, Math.sin(ang) * 0.15); crown.add(t); }
  crown.position.y = crown.userData.y = h + 0.18; a.add(crown); a.userData.crown = crown;
}
// Shifts a monster's colours toward its element so the element reads at a glance (materials are copied, not shared).
function rpg3dTint(o, el, k){
  const c = new THREE.Color(RPG3D_EL[el] || "#fff");
  o.traverse(n => { if (!n.isMesh) return; n.material = Array.isArray(n.material) ? n.material.map(m => m.clone()) : n.material.clone();
    for (const m of [].concat(n.material)) if (m.color) m.color.lerp(c, k); });
}
function rpg3dChest(){
  const g = new THREE.Group(), wood = new THREE.MeshLambertMaterial({ color:"#8a5a2a" }), gold = new THREE.MeshLambertMaterial({ color:"#e2c46a" });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.42), wood); body.position.y = 0.18; body.castShadow = true;
  const lid = new THREE.Group(); lid.position.set(0, 0.36, -0.21);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.14, 0.44), wood); top.position.set(0, 0.07, 0.21); top.castShadow = true; lid.add(top);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.05, 0.46), gold); band.position.y = 0.33;
  g.add(body, lid, band); g.userData.lid = lid; return g;
}
function rpg3dSign(){
  const g = new THREE.Group(), wood = new THREE.MeshLambertMaterial({ color:"#8a6a3e" });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.1), wood); post.position.y = 0.35;
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.06), new THREE.MeshLambertMaterial({ color:"#b8925a" })); board.position.y = 0.72;
  post.castShadow = board.castShadow = true; g.add(post, board); return g;
}

/* ---- Per frame ---- */
function rpg3dDraw(now){
  const r = RPG3D.renderer, cv = RPG3D.canvas; if (!r || !cv || !cv.isConnected) return false;
  const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){ r.setPixelRatio(dpr); r.setSize(w, h, false); RPG3D.cam.aspect = w / Math.max(1, h); RPG3D.cam.updateProjectionMatrix(); }
  const s = RPG.save, m = rpgMap();
  if (RPG3D.mapId !== s.map){ for (const k in RPG3D.dyn){ RPG3D.scene.remove(RPG3D.dyn[k]); } RPG3D.dyn = {}; RPG3D.mixers = []; RPG3D.chunk = null; }
  if (!RPG3D.chunk || Math.abs(s.x - RPG3D.chunk[0]) > RPG3D_CHUNK / 2 || Math.abs(s.y - RPG3D.chunk[1]) > RPG3D_CHUNK / 2) rpg3dBuildStatic(m, s.x, s.y);
  const [fx, fy] = rpg3dSync(now), dt = Math.min(0.1, RPG3D.last ? (now - RPG3D.last) / 1000 : 0); RPG3D.last = now;
  for (const mx of RPG3D.mixers) mx.update(dt);
  if (RPG3D.water) RPG3D.water.position.y = Math.sin(now / 900) * 0.02;
  for (const k in RPG3D.dyn){ const cr = RPG3D.dyn[k].userData.crown; if (cr){ cr.rotation.y = now / 700; cr.position.y = cr.userData.y + Math.sin(now / 300) * 0.04; } }
  // camera: a JRPG angle above and behind the player; small maps (interiors) are framed whole
  const W = m.rows[0].length, H = m.rows.length, small = W <= 24 && H <= 16;
  const tx = small ? W / 2 : fx + 0.5, tz = small ? H / 2 + 0.5 : fy + 0.5, dist = small ? Math.max(W, H) * 1.25 : 21;
  RPG3D.cam.position.set(tx, dist * 0.92, tz + dist * 0.46); RPG3D.cam.lookAt(tx, 0, tz);
  RPG3D.scene.background.set(small ? "#15110d" : "#9cc3e0");
  RPG3D.sun.position.set(tx - 8, 18, tz + 6); RPG3D.sun.target.position.set(tx, 0, tz);
  r.render(RPG3D.scene, RPG3D.cam);
  return true;
}
