/* ---------------- RPG layer: collection and deck builder (owner: Game Dev) ----------------
   What you own, your saved decks, and the deck editor panel (B). A deck has the engine's shape: one base element,
   10 different basic cards (two copies of each, 20 in all) and 4 Manifests. Reserve, retired and token cards never
   show up here. Confluence decks (Forge) come later.

   The collection rule set (A, B or C in design/progression.md) isn't picked yet. These settings follow A's defaults
   (bound cards, no copies) and are the knobs the pick will set:
     starterSets  which Starter sets you own besides the cards you find:
                  "mine" (only your starting element's), "beaten" (also each element you've beaten a wild of), "all"
     maxDecks     how many decks you can save */
const RPG_COLL = { starterSets:"beaten", maxDecks:8 };

// Can this card go in an Adventure deck at all?
// Base cards, plus the designed cards of each confluence (old fused cards of catalog confluences are left out, as in the library).
function rpgDeckable(d){ return !!d && rpgDeckEl(d.el) && d.r !== "t" && !d.token && !d.reserve && !d.retired && !(d.fused && (!CONFLUENCE[d.el] || CATALOG_ELS.has(d.el))); }
function rpgDeckEl(el){ return BASE_ELS.includes(el) || (!!CONFLUENCE[el] && CATALOG_ELS.has(el)); }
const RPG_DECK_ELS = () => [...BASE_ELS, ...Object.keys(CONFLUENCE).filter(rpgDeckEl)];
// The prebuilt deck a new deck of an element starts from: its Starter, or for a confluence its common deck.
function rpgBaseDeck(el){ return DECK_BY_ID[el+"_starter"] || Object.values(DECK_BY_ID).find(d => d.el === el && d.tier === "common") || Object.values(DECK_BY_ID).find(d => d.el === el); }
// A Starter set: the element's Starter-rarity cards (basics and Manifests).
// The Starter rarity cards plus whatever the Starter deck swapped in (Quake for Earth, #147/#148), so the default deck is always owned.
function rpgStarterSet(el){
  const ids = new Set(Object.values(LIB).filter(d => d.el === el && d.r === "s" && rpgDeckable(d)).map(d => d.id));
  const dk = typeof DECK_BY_ID !== "undefined" && DECK_BY_ID[el + "_starter"];
  if (dk) for (const id of [...dk.main, ...dk.manifests]) if (LIB[id] && rpgDeckable(LIB[id])) ids.add(id);
  return [...ids];
}
// Elements whose Starter set you own.
function rpgSetEls(s){
  if (RPG_COLL.starterSets === "all") return BASE_ELS.slice();
  const els = new Set([s.starter]);
  if (RPG_COLL.starterSets === "beaten") for (const e of Object.keys(s.beat || {})) if (BASE_ELS.includes(e)) els.add(e);
  return BASE_ELS.filter(e => els.has(e));
}
// Mads's nine (TCG Design, design/book1.md; confirmed by Story): the picked element's 4 Starter Manifests plus these 5
// basics. The other 5 Starter basics are Wren's own, so together they are the normal Starter deck.
const RPG_MADS = {
  fire: ["cinder_hound", "pyre_dancer", "magma_golem", "kindling_hearth", "fireball"],
  water: ["riverbank_sage", "whirlpool_mage", "leviathan_calf", "healing_spring", "undertow"],
  earth: ["stonecaller", "geode_burrower", "ironbark_treant", "granite_behemoth", "mountains_patience"],
  wind: ["skyward_scout", "featherfall_hawk", "wind_dancer", "storm_roc", "sky_temple"],
  lightning: ["volt_runner", "thunderclap_adept", "galvanic_golem", "overclock", "tesla_coil"]
};
function rpgMadsNine(s){ return [...RPG_MADS[s.starter], ...DECK_BY_ID[s.starter+"_starter"].manifests]; }
// Confluence unlock sets (design/confluence-sets.md): the four Manifests of the confluence's Common deck, given once, by
// its first boss or contract (a trainer with `boss` or `contract:true`). Returns the set, or null if there's nothing to give.
function rpgConfSet(el){ return CONFLUENCE[el] ? rpgBaseDeck(el).manifests.slice() : null; }
function rpgConfUnlock(s, el){
  const set = rpgConfSet(el); s.confSets = s.confSets || {}; if (!set || s.confSets[el]) return null;
  s.confSets[el] = true; for (const id of set) if (!s.collection.includes(id)) s.collection.push(id);
  return set;
}
// Every card id you own and can build with.
function rpgOwned(s){
  const own = new Set();
  for (const e of rpgSetEls(s)) for (const id of rpgStarterSet(e)) own.add(id);
  for (const id of s.collection || []) if (rpgDeckable(LIB[id])) own.add(id);
  return own;
}
function rpgOwnedOf(s, el){
  const own = rpgOwned(s), ord = { s:0, c:1, u:2, r:3 };
  const L = [...own].map(id => LIB[id]).filter(d => d.el === el)
    .sort((a,b) => (ord[a.r]-ord[b.r]) || (a.manifest ? sumObj(a.mcost)-sumObj(b.mcost) : a.cost-b.cost) || a.name.localeCompare(b.name));
  return { basics: L.filter(d => !d.manifest), manis: L.filter(d => d.manifest) };
}
// Elements you have enough cards in to build a full deck.
function rpgBuildableEls(s){ return RPG_DECK_ELS().filter(e => { const o = rpgOwnedOf(s, e); return o.basics.length >= 10 && o.manis.length >= 4; }); }

/* ---- Saved decks: s.decks = [{ id:"rpg:N", name, el, main:[10 ids], manifests:[4 ids] }]; s.deck holds the one in use ---- */
function rpgDeckProblems(d, s){
  const out = [], own = s ? rpgOwned(s) : null, uniq = a => new Set(a).size === a.length;
  if (!rpgDeckEl(d.el)) out.push("Pick an element.");
  const bad = id => !rpgDeckable(LIB[id]) || LIB[id].el !== d.el || (own && !own.has(id));
  if (d.main.length !== 10) out.push(`Pick 10 basic cards (${d.main.length} now).`);
  if (d.manifests.length !== 4) out.push(`Pick 4 Manifests (${d.manifests.length} now).`);
  if (!uniq(d.main) || !uniq(d.manifests)) out.push("Each card can be picked once.");
  if (d.main.some(id => bad(id) || LIB[id].manifest) || d.manifests.some(id => bad(id) || !LIB[id].manifest)) out.push("A card here isn't one you can use.");
  return out;
}
function rpgDeckObj(d){ return { id:d.id, el:d.el, name:d.name, tier:"custom", desc:"Your deck", main:d.main.slice(), manifests:d.manifests.slice(), conf:!!CONFLUENCE[d.el], rpg:true }; }
// The deck the save uses: a saved deck, or a prebuilt one (the Starter you picked). Falls back to your Starter if a
// saved deck stopped being legal (say, a card was retired).
function rpgDeckOf(s, id){
  id = id || s.deck;
  const mine = (s.decks || []).find(d => d.id === id);
  if (mine) return rpgDeckProblems(mine, s).length ? DECK_BY_ID[s.starter+"_starter"] : rpgDeckObj(mine);
  return DECK_BY_ID[id] || DECK_BY_ID[s.starter+"_starter"];
}
// Battles look decks up by id, so a saved deck is registered only while its battle runs (keeps it out of the
// playtest deck lists and the roster tables).
function rpgUseDeck(s){ const dk = rpgDeckOf(s); if (dk && dk.rpg) DECK_BY_ID[dk.id] = dk; return dk ? dk.id : null; }
// The branch hall's loan decks (TCG Design, design/book1.md: the mono common deck of each element). A trainer with myDeck:"hall"
// hands you the one of your element for that duel (Chapter 3's first practice duel, Chapter 5's field wilds).
const RPG_HALL_DECKS = { fire:"fire_swarm", water:"water_tide", earth:"earth_roots", wind:"wind_flock", lightning:"lightning_spark" };
function rpgHallDeck(s){ const id = RPG_HALL_DECKS[s.starter]; return DECK_BY_ID[id] ? id : rpgUseDeck(s); }
function rpgDropDeck(id){ if (id && DECK_BY_ID[id] && DECK_BY_ID[id].rpg) delete DECK_BY_ID[id]; }
function rpgNextDeckId(s){ let n = 1; const ids = new Set((s.decks||[]).map(d => d.id)); while (ids.has("rpg:"+n)) n++; return "rpg:"+n; }
// A starting point for a new deck of an element: your current deck if it's that element, else the Starter deck's
// cards you own, topped up from your other cards of that element.
function rpgDraftFor(s, el){
  const cur = rpgDeckOf(s), o = rpgOwnedOf(s, el), own = rpgOwned(s);
  const base = cur && cur.el === el ? cur : rpgBaseDeck(el);
  const main = base.main.filter(id => own.has(id)), manifests = base.manifests.filter(id => own.has(id));
  for (const d of o.basics) if (main.length < 10 && !main.includes(d.id)) main.push(d.id);
  for (const d of o.manis) if (manifests.length < 4 && !manifests.includes(d.id)) manifests.push(d.id);
  return { el, main, manifests };
}
function rpgDeckName(s, el){ const n = (s.decks||[]).filter(d => d.el === el).length + 1; return `${ELS[el]} deck ${n}`; }

/* ---- The panel ---- */
// RPG.edit: the draft being edited, { id (null for new), name, el, main, manifests, fresh (card id to highlight) }.
// Closing the panel keeps the draft, so reopening picks up where you left off.
function rpgDecksOpen(tab){ RPG.deckTab = tab || RPG.deckTab || "decks"; rpgPanel("decks"); }
function rpgEditStart(src){ RPG.edit = { id:null, name:"", fresh:null, ...src, main:src.main.slice(), manifests:src.manifests.slice() }; RPG.deckTab = "decks"; }
// "Build around it" from a card reveal or a drop: a draft of that element with the new card already in.
function rpgBuildAround(id){
  const s = RPG.save, d = LIB[id]; if (!s || !rpgDeckable(d)) return;
  const cur = (s.decks||[]).find(x => x.id === s.deck && x.el === d.el);
  const base = cur ? { ...cur } : { ...rpgDraftFor(s, d.el), name: rpgDeckName(s, d.el) };
  const k = d.manifest ? "manifests" : "main";
  if (!base[k].includes(id)) base[k] = [...base[k], id];
  rpgEditStart({ ...base, id: cur ? cur.id : null, fresh:id });
  RPG.panel = "decks"; RPG.held = []; rpgUI();
}
function rpgEditToggle(id){
  const e = RPG.edit, d = LIB[id]; if (!e || !d) return;
  const k = d.manifest ? "manifests" : "main", cap = d.manifest ? 4 : 10;
  if (e[k].includes(id)){ e[k] = e[k].filter(x => x !== id); rpgSfx("deck-remove"); }
  else if (e[k].length < cap){ e[k] = [...e[k], id]; rpgSfx("deck-add", { el:d.el }); }
  else { rpgSfx("ui-error"); RPG.toast = d.manifest ? "4 Manifests already: take one out first." : "10 basic cards already: take one out first."; }
  rpgUI();
}
function rpgEditFill(){
  const e = RPG.edit; if (!e) return;
  const f = rpgDraftFor({ ...RPG.save, deck:null }, e.el), o = rpgOwnedOf(RPG.save, e.el);
  for (const id of [...f.main, ...o.basics.map(d=>d.id)]) if (e.main.length < 10 && !e.main.includes(id)) e.main.push(id);
  for (const id of [...f.manifests, ...o.manis.map(d=>d.id)]) if (e.manifests.length < 4 && !e.manifests.includes(id)) e.manifests.push(id);
  rpgUI();
}
function rpgEditSave(use){
  const s = RPG.save, e = RPG.edit; if (!s || !e) return;
  const nameBox = document.getElementById("rpgdeckname"); if (nameBox) e.name = nameBox.value;
  if (rpgDeckProblems(e, s).length){ rpgSfx("ui-error"); return rpgUI(); }
  s.decks = s.decks || [];
  const rec = { id: e.id || rpgNextDeckId(s), name: (e.name || "").trim().slice(0, 32) || rpgDeckName(s, e.el), el:e.el, main:e.main.slice(), manifests:e.manifests.slice() };
  const i = s.decks.findIndex(d => d.id === rec.id);
  if (i >= 0) s.decks[i] = rec; else if (s.decks.length < RPG_COLL.maxDecks) s.decks.push(rec); else { RPG.toast = `You can keep ${RPG_COLL.maxDecks} decks: delete one first.`; return rpgUI(); }
  if (use || s.deck === rec.id) s.deck = rec.id;
  rpgSfx("deck-save"); RPG.edit = null; RPG.toast = use ? `Now using ${rec.name}.` : `Saved ${rec.name}.`;
  rpgStore(); render();
}
function rpgDeckUse(id){ const s = RPG.save; if (!rpgDeckOf(s, id)) return; s.deck = id; rpgSfx("deck-save"); RPG.toast = `Now using ${rpgDeckOf(s).name}.`; rpgStore(); render(); }
function rpgDeckDelete(id){
  const s = RPG.save; if (RPG.delArm !== id){ RPG.delArm = id; return rpgUI(); }
  RPG.delArm = null; s.decks = (s.decks||[]).filter(d => d.id !== id);
  if (s.deck === id) s.deck = s.starter+"_starter";
  rpgStore(); render();
}
function rpgDeckCopy(id){ const s = RPG.save, dk = rpgDeckOf(s, id); if (!dk) return; rpgEditStart({ el:dk.el, main:dk.main, manifests:dk.manifests, name: dk.rpg ? dk.name+" (copy)" : rpgDeckName(s, dk.el) }); rpgUI(); }
function rpgDeckEdit(id){ const d = (RPG.save.decks||[]).find(x => x.id === id); if (d) { rpgEditStart(d); rpgUI(); } }

function rpgDecksHTML(){
  const s = RPG.save, tab = RPG.edit ? "decks" : (RPG.deckTab || "decks");
  const tabs = `<div class="rp-tabs" role="tablist"><button class="btn${tab==="decks"?" on":""}" role="tab" aria-selected="${tab==="decks"}" data-btn="rpg-tab-decks">Decks</button><button class="btn${tab==="coll"?" on":""}" role="tab" aria-selected="${tab==="coll"}" data-btn="rpg-tab-coll">Collection</button></div>`;
  const body = RPG.edit ? rpgEditorHTML() : tab === "coll" ? rpgCollectionHTML() : rpgDeckListHTML();
  return `<div class="rpg-panel rpg-decks" role="dialog" aria-label="Decks"><div class="rp-head"><h2>${RPG.edit ? (RPG.edit.id ? "Edit deck" : "New deck") : "Decks"}</h2>${RPG.edit ? "" : tabs}<button class="btn" data-btn="rpg-close">Close (B)</button></div>
    <div class="rp-body">${body}${RPG.toast && RPG.panel === "decks" ? `<p class="muted" role="status">${esc(RPG.toast)}</p>` : ""}</div></div>`;
}
function rpgDeckRowHTML(dk, mine){
  const s = RPG.save, on = s.deck === dk.id, mani = dk.manifests.map(id => LIB[id] ? esc(LIB[id].name) : "?").join(", ");
  return `<li class="dk-row el-${dk.el}${on ? " on" : ""}"><div><b>${esc(dk.name)}</b> <span class="muted">· ${esc(ELS[dk.el])} · ♥ ${EL_LIFE[dk.el] || 15}${on ? " · in use" : ""}</span><div class="muted dk-manis">Manifests: ${mani}</div></div>
    <div class="row">${on ? "" : `<button class="btn" data-deckuse="${esc(dk.id)}">Use</button>`}${mine ? `<button class="btn" data-deckedit="${esc(dk.id)}">Edit</button>` : ""}<button class="btn" data-deckcopy="${esc(dk.id)}">Copy</button>${mine ? `<button class="btn" data-deckdel="${esc(dk.id)}">${RPG.delArm === dk.id ? "Click again to delete" : "Delete"}</button>` : ""}</div></li>`;
}
function rpgDeckListHTML(){
  const s = RPG.save, mine = (s.decks||[]).map(d => rpgDeckOf(s, d.id) && rpgDeckObj(d));
  const starter = DECK_BY_ID[s.starter+"_starter"];
  const els = rpgBuildableEls(s);
  const newBtns = els.map(e => `<button class="btn el-${e}" data-decknew="${e}">New ${esc(ELS[e])} deck</button>`).join("");
  return `<ul class="dk-list">${rpgDeckRowHTML(starter, false)}${mine.map(d => rpgDeckRowHTML(d, true)).join("")}</ul>
    <div class="row">${(s.decks||[]).length < RPG_COLL.maxDecks ? newBtns : `<span class="muted">You can keep ${RPG_COLL.maxDecks} decks.</span>`}</div>
    <p class="muted">A deck is 10 different basic cards (two copies of each) and 4 Manifests, all one element. Your Starter deck stays as it is; copy it to change it. Change decks any time outside a battle. More cards: win duels for essence, then take it to a card binder (Sowerby in the Brindle Ford hall; the binder at the standing stones) to have cards infused.${RPG_COLL.starterSets === "beaten" ? " Beat a wild monster of another element to get that element's Starter set." : ""}</p>`;
}
function rpgCardBtn(d, on, fresh){
  return `<button class="dk-pick${on ? " on" : ""}${fresh ? " fresh" : ""}" data-deckpick="${esc(d.id)}" aria-pressed="${on}" title="${on ? "In the deck: click to take it out" : "Click to put it in"}">${cardHTML(d)}${fresh ? `<span class="dk-new">New</span>` : ""}</button>`;
}
function rpgEditorHTML(){
  const s = RPG.save, e = RPG.edit, o = rpgOwnedOf(s, e.el), probs = rpgDeckProblems(e, s);
  const cnt = (n, cap) => `<span class="${n === cap ? "ok" : "warn"}">${n}/${cap}</span>`;
  return `<div class="dk-ed el-${e.el}"><div class="row"><label>Name <input id="rpgdeckname" maxlength="32" value="${esc(e.name || "")}" placeholder="${esc(rpgDeckName(s, e.el))}"></label><span class="muted">${esc(ELS[e.el])} · ♥ ${EL_LIFE[e.el] || 15} life</span></div>
    <h3 class="lbl">Manifests ${cnt(e.manifests.length, 4)} <span class="muted">· never drawn; cast with charge</span></h3>
    <div class="dk-grid">${o.manis.map(d => rpgCardBtn(d, e.manifests.includes(d.id), d.id === e.fresh)).join("")}</div>
    <h3 class="lbl">Basic cards ${cnt(e.main.length, 10)} <span class="muted">· two copies of each go in the deck</span></h3>
    <div class="dk-grid">${o.basics.map(d => rpgCardBtn(d, e.main.includes(d.id), d.id === e.fresh)).join("")}</div>
    ${probs.length ? `<p class="warn">${probs.map(esc).join(" ")}</p>` : ""}
    <div class="row dk-actions"><button class="btn primary" data-btn="rpg-deck-saveuse"${probs.length ? " disabled" : ""}>Save and use</button><button class="btn" data-btn="rpg-deck-save"${probs.length ? " disabled" : ""}>Save</button>${e.main.length < 10 || e.manifests.length < 4 ? `<button class="btn" data-btn="rpg-deck-fill">Fill empty slots</button>` : ""}<button class="btn" data-btn="rpg-deck-cancel">Cancel</button></div></div>`;
}
function rpgCollectionHTML(){
  const s = RPG.save, own = rpgOwned(s), sets = rpgSetEls(s);
  const groups = RPG_DECK_ELS().map(e => { const o = rpgOwnedOf(s, e), n = o.basics.length + o.manis.length; if (!n) return "";
    return `<h3 class="lbl el-${e}">${esc(ELS[e])} <span class="muted">· ${n} cards${sets.includes(e) ? " · Starter set owned" : ""}</span></h3><div class="dk-grid">${[...o.manis, ...o.basics].map(d => `<div class="dk-pick view">${cardHTML(d)}</div>`).join("")}</div>`; }).join("");
  return `<p class="muted">${own.size} cards you can build with. Cards a binder infuses for you, or that you find, are yours to keep; there are no copies to collect.</p>${groups}`;
}
function rpgSfx(id, o){ if (typeof Music === "undefined" || !Music.sfx || !rpgSoundOn()) return; try { Music.sfx(id, o || {}); } catch(e){} }
/* ---- Card binders (designer, 2026-12-23; replaces the Card Shop in the Decks panel): a binder hand-crafts a card and infuses it
   with the essence a tamer has taken from monsters, and only then is it yours. Binders keep stores at certain places in the world;
   talking to one (an NPC with binder:"<id>") opens their counter. Each binder works some rarities and elements (their speciality):
     rarities  which card rarities they craft ("s" Starter, "c" Common, "u" Uncommon, "r" Rare)
     els       "base" (the five elements) or "all" (the five, plus confluence cards of every rarity once you hold that essence)
   Prices are RPG_DROPS.prices (Balance's). Manifests are never crafted: they're treasure. Deck building stays open anywhere. ---- */
const RPG_BINDERS = {
  sowerby: { name:"Sowerby's counter", where:"the branch hall in Brindle Ford", rarities:["s", "c"], els:"base",
             blurb:"Old Sowerby crafts the plain cards every tamer starts from: Starter and Common cards of the five elements." },
  stones:  { name:"The binder at the standing stones", where:"the standing stones east of Brindle Ford", rarities:["u", "r"], els:"all",
             blurb:"Out at the stones, where the old energy runs strong, the binder works the harder cards: Uncommons and Rares, and confluence cards too." },
};
function rpgPrice(d){ return RPG_DROPS.prices[d.r]; }
// Every card a binder could ever craft (owned or not): basics of their rarities and elements.
// A binder with els:"all" also crafts confluence cards of any rarity (no one else does).
function rpgBinderCan(b, d){ if (!d || !rpgDeckable(d) || d.manifest || rpgPrice(d) == null) return false;
  return CONFLUENCE[d.el] ? b.els === "all" : b.rarities.includes(d.r) && BASE_ELS.includes(d.el); }
function rpgBinderEls(b, s){ const ess = s.essence || {}; return [...BASE_ELS, ...(b.els === "all" ? Object.keys(CONFLUENCE).filter(e => rpgDeckEl(e) && (ess[e] || 0) > 0) : [])]; }
function rpgShopPool(s, el, b){
  const own = rpgOwned(s), ord = { s:0, c:1, u:2, r:3 };
  return Object.values(LIB).filter(d => d.el === el && (b ? rpgBinderCan(b, d) : rpgDeckable(d) && !d.manifest && rpgPrice(d) != null) && !own.has(d.id))
    .sort((a,b) => (ord[a.r]-ord[b.r]) || a.cost-b.cost || a.name.localeCompare(b.name));
}
// Where a card can be infused (binder names), for the hints elsewhere.
function rpgBindersFor(d){ return Object.values(RPG_BINDERS).filter(b => rpgBinderCan(b, d)).map(b => b.name); }
function rpgBinderOpen(id){ if (!RPG_BINDERS[id]) return; RPG.binder = id; RPG.panel = "binder"; RPG.toast = null; RPG.held = []; rpgUI(); }
function rpgBuy(id){
  const s = RPG.save, d = LIB[id], b = RPG_BINDERS[RPG.binder]; if (!s || !b || RPG.panel !== "binder" || !rpgBinderCan(b, d)) return;
  const p = rpgPrice(d), have = (s.essence || {})[d.el] || 0;
  if (rpgOwned(s).has(id)) return;
  if (have < p){ rpgSfx("ui-error"); RPG.toast = `${d.name} takes ${p} ${ELS[d.el]} essence to infuse; you have ${have}.`; return rpgUI(); }
  s.essence[d.el] = have - p; s.collection.push(id); rpgSfx("card-reveal", { el:d.el }); RPG.toast = `${d.name} is infused and in your collection. ${have - p} ${ELS[d.el]} essence left.`;
  rpgStore(); rpgUI();
}
function rpgBinderHTML(){
  const s = RPG.save, ess = s.essence || {}, b = RPG_BINDERS[RPG.binder]; if (!b) return "";
  const els = rpgBinderEls(b, s);
  const el = RPG.shopEl && els.includes(RPG.shopEl) ? RPG.shopEl : els.slice().sort((a,c) => (ess[c]||0) - (ess[a]||0))[0];
  const chips = els.map(e => `<button class="btn el-${e}${e===el?" on":""}" data-shopel="${e}" aria-pressed="${e===el}">${esc(ELS[e])} · ${ess[e]||0}</button>`).join("");
  const pool = rpgShopPool(s, el, b), have = ess[el] || 0, R = { s:"Starter", c:"Common", u:"Uncommon", r:"Rare" };
  const groups = ["s", "c", "u", "r"].map(r => { const L = pool.filter(d => d.r === r); if (!L.length) return "";
    return `<h3 class="lbl">${R[r]} <span class="muted">· ${RPG_DROPS.prices[r]} essence to infuse · ${L.length} to craft</span></h3><div class="dk-grid">${L.map(d =>
      `<div class="dk-pick view shop">${cardHTML(d)}<button class="btn${have >= RPG_DROPS.prices[r] ? " primary" : ""}" data-buy="${esc(d.id)}"${have >= RPG_DROPS.prices[r] ? "" : " disabled"}>Infuse · ${RPG_DROPS.prices[r]}</button></div>`).join("")}</div>`; }).join("");
  const others = Object.entries(RPG_BINDERS).filter(([k]) => k !== RPG.binder).map(([, o]) => `${o.name} (${o.where})`).join("; ");
  const body = `<p class="muted">${esc(b.blurb)} Pick a card and the binder infuses it with your essence; then it's in your collection to build with, anywhere. You have <b>${have} ${esc(ELS[el])} essence</b>.${CONFLUENCE[el] ? ` A ${esc(ELS[el])} deck also needs 4 ${esc(ELS[el])} Manifests.` : ""} Manifests are never crafted: find them in chests and earn them in quests.</p>
    <div class="row">${chips}</div>
    ${groups || `<p class="muted">You own every ${esc(ELS[el])} card this binder crafts.</p>`}
    ${others ? `<p class="muted">Other binders: ${esc(others)}.</p>` : ""}`;
  return `<div class="rpg-panel rpg-decks rpg-binder" role="dialog" aria-label="${esc(b.name)}"><div class="rp-head"><h2>${esc(b.name)}</h2><button class="btn" data-btn="rpg-close">Leave (Esc)</button></div>
    <div class="rp-body">${body}${RPG.toast ? `<p class="muted" role="status">${esc(RPG.toast)}</p>` : ""}</div></div>`;
}
// Click handling for the panel; returns true when it handled the click.
function rpgDecksClick(el){
  const ds = el.dataset;
  if (ds.deckpick){ rpgEditToggle(ds.deckpick); return true; }
  if (ds.deckuse){ rpgDeckUse(ds.deckuse); return true; }
  if (ds.deckedit){ rpgDeckEdit(ds.deckedit); return true; }
  if (ds.deckcopy){ rpgDeckCopy(ds.deckcopy); return true; }
  if (ds.deckdel){ rpgDeckDelete(ds.deckdel); return true; }
  if (ds.decknew){ rpgEditStart({ ...rpgDraftFor(RPG.save, ds.decknew), name: rpgDeckName(RPG.save, ds.decknew) }); rpgUI(); return true; }
  if (ds.shopel){ RPG.shopEl = ds.shopel; RPG.toast = null; rpgUI(); return true; }
  if (ds.buy){ rpgBuy(ds.buy); return true; }
  if (ds.build){ const id = ds.build; RPG.reveal = null; rpgBuildAround(id); return true; }
  switch (ds.btn){
    case "rpg-decks": rpgDecksOpen(); return true;
    case "rpg-tab-decks": RPG.deckTab = "decks"; RPG.toast = null; rpgUI(); return true;
    case "rpg-tab-coll": RPG.deckTab = "coll"; RPG.toast = null; rpgUI(); return true;
    case "rpg-deck-save": rpgEditSave(false); return true;
    case "rpg-deck-saveuse": rpgEditSave(true); return true;
    case "rpg-deck-fill": rpgEditFill(); return true;
    case "rpg-deck-cancel": RPG.edit = null; RPG.toast = null; rpgUI(); return true;
  }
  return false;
}
