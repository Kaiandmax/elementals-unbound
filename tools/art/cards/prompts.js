/* Card art prompts (Game Dev, 2026-12-25). One Retro Diffusion prompt per mono-element card, built from the card's name,
   type, keywords and text, with a per-element backdrop so a set reads as one family.
     node tools/art/cards/prompts.js [el|all] [rarity]   -> JSON lines {id, el, r, prompt}
   Needs tools/engine.js (bash tools/mk.sh). Art goes to cardart/<id>.png (see tools/art/cards/README.md). */
require("../../engine.js");
const LIB = globalThis.__sim.LIB || globalThis.LIB;
const EL = ["fire", "water", "earth", "wind", "lightning"];
const BACK = {   // three backdrops per element, picked by the card id, so a set reads as one family without every card looking alike
  fire: ["scorched volcanic land with glowing embers under a red-orange dusk sky", "a burning forest edge with smoke and sparks at night", "a hall of black stone lit by braziers and lava channels"],
  water: ["a misty lake shore and deep blue water under a cool moonlit sky", "a stormy sea with high waves and spray", "an underwater reef cave with shafts of blue light"],
  earth: ["a rocky canyon of brown stone and moss under a warm amber sky", "an ancient forest of huge roots and standing stones", "a crystal cavern deep underground"],
  wind: ["high green hills and drifting clouds under a pale teal sky", "a windswept mountain peak above a sea of clouds", "a golden grassland bending under a strong breeze at sunrise"],
  lightning: ["a stormy plain under dark violet clouds lit by distant lightning", "a ruined stone tower crackling with blue sparks at night", "a rain-soaked moor under a sky split by lightning"],
};
const hash = s => { let h = 2166136261; for (const ch of s){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const ELW = { fire: "fire", water: "water", earth: "earth and stone", wind: "wind and air", lightning: "lightning and storm" };
const KW = { haste: "lunging forward fast", airborne: "flying with spread wings", pierce: "with a piercing strike", guard: "standing guard",
  ward: "shielded by a shimmering ward", lifesteal: "draining life", frenzy: "in a frenzy", stealth: "half hidden in shadow", regen: "regenerating",
  overload: "crackling with overloaded power", untargetable: "faintly translucent" };
function effect(t){
  t = (t || "").toLowerCase(); const out = [];
  if (/damage to every|every enemy creature/.test(t)) out.push("a wave of destruction sweeping over many foes");
  else if (/damage/.test(t)) out.push("a bolt of power striking a foe");
  if (/draw/.test(t)) out.push("swirling glowing runes of insight");
  if (/heal|restore|gain \d+ life/.test(t)) out.push("soft healing light");
  if (/freeze|frozen/.test(t)) out.push("a creature encased in ice");
  if (/return .* to .* hand|bounce/.test(t)) out.push("a creature swept away by a vortex");
  if (/summon|token|create/.test(t)) out.push("small creatures being summoned");
  if (/\+\d+\/\+\d+|gets \+|buff/.test(t)) out.push("allies glowing with empowering energy");
  if (/can't block|can't attack/.test(t)) out.push("a foe held back by binding magic");
  if (/destroy/.test(t)) out.push("a foe crumbling to dust");
  if (/charge/.test(t) && !out.length) out.push("orbs of elemental energy gathering");
  return out.slice(0, 2).join(" and ");
}
function prompt(c){
  // "Sprite" makes RD draw a game sprite on white: call it a fairy spirit, and always ask for the full backdrop
  const name = c.name.replace(/[\u2019']/g, "'").replace(/\bSprite\b/, "Sprite (a tiny glowing fairy spirit)"), b = BACK[c.el][hash(c.id) % 3], fx = effect(c.text), big = c.manifest ? "epic, awe-inspiring, " : "";
  if (c.type === "creature"){
    const kw = (c.kw || []).map(k => KW[k]).filter(Boolean).slice(0, 2).join(", ");
    const person = /\b(sage|mage|magus|knight|scholar|keeper|guard|guardian|dancer|herald|bearer|raider|brawler|pyromancer|shaman|priest|priestess|monk|warden|hunter|archer|captain|apprentice|adept|acolyte|oracle|seer|druid|witch|wizard|sorcer\w*|smith|tamer|rider|champion|duelist|scout|ranger|sentinel|caller|speaker|weaver|dancer|bard|chanter|singer|pilgrim|hermit|elder|king|queen|lord|lady|prince|princess|chief\w*|warrior|soldier|veteran|zealot|cultist|channeler|conductor|tinker|engineer|diver|fisher\w*|sailor|navigator|pirate|corsair|mystic|summoner|invoker|student|initiate|master|marshal|herder|shepherd|nomad|courier|messenger|thief|rogue|assassin|monarch|empress|emperor)\b/i.test(name);
    const who = person ? `a fantasy ${ELW[c.el]} mage or warrior, full body` : `a fantasy ${ELW[c.el]} creature, full body`;
    return `${big}card illustration of the ${name}, ${who}, dynamic pose${kw ? ", " + kw : ""}, in a full detailed scene on ${b}`;
  }
  const kind = c.type === "aura" ? "a lasting enchanted place or object" : c.type === "reaction" ? "a sudden counter-spell" : "a spell";
  return `${big}card illustration of ${name}, ${kind} of ${ELW[c.el]} magic${fx ? ": " + fx : ""}, no text, in a full detailed scene on ${b}`;
}
const [want = "all", rar] = process.argv.slice(2);
for (const c of Object.values(LIB)){
  if (!EL.includes(c.el) || (want !== "all" && c.el !== want) || (rar && c.r !== rar)) continue;
  console.log(JSON.stringify({ id: c.id, el: c.el, r: c.r, prompt: prompt(c) }));
}
if (require.main === module) {}
module.exports = { prompt };
