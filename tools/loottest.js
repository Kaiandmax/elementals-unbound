// Loot-card test (design/loot.md, progression.md): for each loot Manifest, the element's Starter unchanged, the card swapped
// in for the Starter Manifest nearest in charge, a deck rebuilt around it without the card, and rebuilt with it.
// Each row plays N games (default 120) at AI level 3 against the ten mono common decks, seats alternating.
// node loottest.js [N] [card,card]   cards: blaze leviathan neris colossus throne roc zephyra palace (default all)
require(require("path").join(__dirname,"engine.js"));const S=globalThis.__sim,L=S.LIB,D=S.DECK_BY_ID;
const N=+(process.argv[2]||120), ONLY=process.argv[3]&&process.argv[3].split(","), LV=+(process.env.LV||3);
const mc=id=>Object.values(L[id].mcost||{}).reduce((a,b)=>a+b,0);
// Theme picks: cards a player can buy by that act (Act I commons; Act II commons and uncommons) and which Starter cards stay.
const T={
 blaze:{el:"fire",card:"fire_blaze_covenant",keep:c=>c.type==="spell",
  add:["fire_stoke_the_coals","fire_scorch","fire_kindle_thoughts","fire_combust","fire_blaze_of_insight","fire_call_the_embers"]},
 leviathan:{el:"water",card:"water_leviathan_of_the_abyss",keep:c=>/freeze|return|drain/i.test(c.text||"")||(c.kw||[]).includes("drain"),
  add:["water_kelp_lurker","water_reef_guardian","water_winter_mage","water_cold_snap","water_sea_serpent","water_tideborn_knight","water_glacial_torrent"]},
 neris:{el:"water",card:"water_tide_sovereign_neris",keep:c=>c.type==="reaction"||c.type==="creature",also:"water_slackwater_the_weir_serpent",
  add:["water_chill","water_deflect","water_icy_grip","water_whiplash_tide","water_nullify"]},
 colossus:{el:"earth",card:"earth_ancient_colossus",keep:c=>c.type==="creature"||/wall|vigilant|fortify/i.test((c.kw||[]).join(" ")+" "+(c.text||"")),
  add:["earth_stoneheart_sentinel","earth_granite_guard","earth_bulwark_golem","earth_thornback_boar","earth_fortress_walls"]},
 throne:{el:"earth",card:"earth_throne_of_mountains",keep:c=>c.type==="creature"&&c.cost<=2,
  add:["earth_root_tender","earth_clay_homunculus","earth_burrow_mole","earth_crystal_burrower","earth_seed_bearer","earth_crystal_sprout","earth_unyielding_earth","earth_amber_golem"]},
 roc:{el:"wind",card:"wind_roc_of_the_storm",keep:c=>/airborne|haste/i.test((c.kw||[]).join(" ")),
  add:["wind_gale_rider","wind_gyrfalcon","wind_swiftwing_herald","wind_squall_captain","wind_wingbeat"]},
 // TCG Design's list (2026-12-22): a full deck of basics, no Starter cards kept.
 zephyra:{el:"wind",card:"wind_sky_sovereign_zephyra",
  main:["gust_sprite","wind_gale_rider","wind_wind_wraith","wind_cirrus_dancer","wind_wind_wanderer","wind_featherblade_duelist","wind_gust_knight","wind_skyline_falcon","wind_gust_of_wind","wind_eye_of_the_gale"]},
 palace:{el:"wind",card:"wind_cloud_palace",keep:c=>c.type==="creature"&&c.cost<=2,
  add:["wind_sparrow_scout","wind_swift_courier","wind_feather_sprite","wind_wind_wanderer","wind_tempest_sprite","wind_updraft_swarm","wind_storm_crow","wind_cirrus_dancer"]},
};
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
function swapM(ms,card){ const i=ms.map(m=>Math.abs(mc(m)-mc(card))).reduce((b,d,j,a)=>d<a[b]?j:b,0); const r=ms.slice(); r[i]=card; return r; }
function rebuilt(st,t){ if(t.main) return t.main.slice(); const base=uniq(st.main), keep=base.filter(id=>t.keep(L[id])), add=t.add.filter(id=>L[id]&&!keep.includes(id));
  const out=keep.concat(add).slice(0,10); for(const id of base) if(out.length<10&&!out.includes(id)) out.push(id); return out; }
function reg(id,el,ids,ms){ D[id]={...D[el+"_starter"],id,name:id,main:ids.flatMap(x=>[x,x]),manifests:ms}; return id; }
const opps=Object.values(D).filter(d=>!d.conf&&d.tier==="common").map(d=>d.id);
async function play(deck,card){ let w=0,cast=0; for(let i=0;i<N;i++){ const o=opps[i%opps.length], seat=Math.floor(i/opps.length)%2;
  const r=await S.newGame(seat?o:deck, seat?deck:o, 15, [LV,LV]); const me=S.g.P[seat];
  if(r===(seat?"enemy":"you")) w++; if(card&&!me.manifests.some(m=>m.id===card)) cast++; } return [w/N,cast/N]; }
const pct=x=>Math.round(100*x)+"%";
(async()=>{ const base={};
 for(const [k,t] of Object.entries(T)){ if(ONLY&&!ONLY.includes(k)) continue; const st=D[t.el+"_starter"];
  if(!base[t.el]) base[t.el]=(await play(st.id))[0];
  const rb=rebuilt(st,t), msS=swapM(st.manifests,t.card);
  const sw=await play(reg("lt_"+k+"_swap",t.el,uniq(st.main),msS),t.card);
  const r0=await play(reg("lt_"+k+"_rb0",t.el,rb,st.manifests));
  const r1=await play(reg("lt_"+k+"_rb1",t.el,rb,msS),t.card);
  let extra=""; if(t.also){ const r2=await play(reg("lt_"+k+"_rb2",t.el,rb,swapM(msS.map(m=>m),t.also).map((m,i)=>msS[i]===t.card?t.card:m)),t.card); extra=` | rebuilt + ${L[t.also].name} ${pct(r2[0])}`; }
  console.log(`${L[t.card].name.padEnd(24)} ${t.el.padEnd(6)} starter ${pct(base[t.el])} | swapped in ${pct(sw[0])} (cast ${pct(sw[1])}) | rebuilt without ${pct(r0[0])} | rebuilt with ${pct(r1[0])} (cast ${pct(r1[1])})${extra}`);
  console.log(`   swapped out ${st.manifests.find(m=>!msS.includes(m))}; rebuilt basics: ${rb.join(" ")}`); } })();
