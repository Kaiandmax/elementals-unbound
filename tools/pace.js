// Collection-pace sim, rule set A (bound cards; Forge by signature recipe). node pace.js MODE RUNS
// MODE decks: drops come from the enemy deck (current rule). MODE all: base drops come from the enemy element's whole card list.
// env TIERONLY=1 only the enemy deck's rarity; CATALL=1 confluence enemies drop from their whole catalog; ESS=x essence multiplier;
// WPR wins per hunter rank before the next opens (story pacing, default 40); DBG=1 lists missing base cards.
require(require("path").join(__dirname,"engine.js"));const S=globalThis.__sim,L=S.LIB,D=S.DECK_BY_ID,C=S.CONFLUENCE;
const MODE=process.argv[2]||"decks", RUNS=+(process.argv[3]||20);
const base=["fire","water","earth","wind","lightning"];
const live=Object.values(L).filter(d=>!d.token&&d.r!=="t"&&!d.retired);
const baseAll=live.filter(d=>base.includes(d.el)&&!d.manifest&&!d.catalog&&!d.fused);
const catAll=live.filter(d=>d.catalog&&!d.manifest);
const byName={};for(const d of baseAll)byName[d.name]=d.id;
const W={s:8,c:8,u:3,r:1}, RK={s:0,c:0,u:1,r:2};
const COST={dual:{c:2,u:3,r:5},triple:{c:3,u:5,r:8}};
const tierR={starter:"s",common:"c",uncommon:"u",rare:"r",special:"r"};
const decks=Object.values(D);
const isTri=el=>(C[el]||[]).length===3, isDual=el=>(C[el]||[]).length===2;
// rank -> enemy decks and forge cap
const RANKS=[
 {n:"tin",   ds:decks.filter(d=>d.tier==="starter")},
 {n:"copper",ds:decks.filter(d=>!d.conf&&d.tier==="common")},
 {n:"iron",  ds:decks.filter(d=>!d.conf&&d.tier==="uncommon")},
 {n:"steel", ds:decks.filter(d=>!d.conf&&d.tier==="rare")},
 {n:"silver",ds:decks.filter(d=>isDual(d.el)&&(d.tier==="common"||d.tier==="uncommon")),cap:{dual:2}},
 {n:"gold",  ds:decks.filter(d=>isDual(d.el)),cap:{dual:3}},
 {n:"adamant",ds:decks.filter(d=>isDual(d.el)||(isTri(d.el)&&(d.tier==="common"||d.tier==="uncommon"))),cap:{dual:3,triple:2}},
 {n:"exalted",ds:decks.filter(d=>d.conf||!d.conf),cap:{dual:3,triple:3}},
];
const WINS_PER_RANK=+(process.env.WPR||40);   // story-paced wins before the next rank opens
function dropPool(dk){ if(MODE==="all" && !dk.conf){ const r=tierR[dk.tier]; const ok=process.env.TIERONLY?[r]:({s:["s"],c:["s","c"],u:["s","c","u"],r:["s","c","u","r"]}[r]); return baseAll.filter(d=>d.el===dk.el&&ok.includes(d.r)).map(d=>d.id); }
  if(process.env.CATALL && dk.conf){ const r=tierR[dk.tier]; const ok=process.env.TIERONLY?[r]:({c:["c"],u:["c","u"],r:["c","u","r"]}[r]); return catAll.filter(c=>c.el===dk.el&&ok.includes(c.r)).map(c=>c.id); }
  return [...new Set(dk.main)].filter(i=>L[i]&&!L[i].manifest); }
function run(){
  const own=new Set(D.fire_starter.main), ess={}; let wins=0, ri=0, sinceRank=0; const at={};
  const goal=baseAll.length+catAll.length;
  const forge=()=>{ const cap=RANKS[ri].cap; if(!cap) return; let did=true; while(did){ did=false;
    for(const c of catAll){ if(own.has(c.id)) continue; const k=isTri(c.el)?"triple":"dual"; if((cap[k]||0)<=RK[c.r]) continue;
      if(!c.sig.every(n=>own.has(byName[n]))) continue; const cost=COST[k][c.r]; if((ess[c.el]||0)<cost) continue; ess[c.el]-=cost; own.add(c.id); did=true; } } };
  let stall=0,last=0;
  while(own.size<goal && wins<20000 && stall<300){ if(own.size>last){last=own.size;stall=0}else stall++;
    const R=RANKS[ri]; let pool=R.ds;
    if(R.n==="exalted"||sinceRank>=WINS_PER_RANK&&ri===RANKS.length-1){ // completionist: pick the deck with most missing value
      let best=null,bs=-1; for(const dk of pool){ const miss=dropPool(dk).filter(i=>!own.has(i)).length + (dk.conf? catAll.filter(c=>c.el===dk.el&&!own.has(c.id)&&c.sig.every(n=>own.has(byName[n]))).length:0); if(miss>bs){bs=miss;best=dk;} } pool=[best]; }
    const dk=pool[Math.floor(Math.random()*pool.length)];
    // drops
    const n=1+Math.floor(Math.random()*2); for(let i=0;i<n;i++){ const p=dropPool(dk).filter(x=>!own.has(x)); if(!p.length)break; const tot=p.reduce((a,x)=>a+(W[L[x].r]||1),0); let r=Math.random()*tot, pick=p[p.length-1]; for(const x of p){ r-=W[L[x].r]||1; if(r<0){pick=x;break;} } own.add(pick); }
    if(dk.conf){ const k=isTri(dk.el)?"triple":"dual"; ess[dk.el]=(ess[dk.el]||0)+COST[k][tierR[dk.tier]]*(+process.env.ESS||1); }
    wins++; sinceRank++; forge();
    if(ri<RANKS.length-1 && sinceRank>=WINS_PER_RANK){ ri++; sinceRank=0; at[RANKS[ri].n]=wins; }
    if(wins%100===0) at["own@"+wins]=own.size;
  }
  if(process.env.DBG){const m=baseAll.filter(d=>!own.has(d.id));const t={};m.forEach(d=>{const k=d.el+':'+d.r;t[k]=(t[k]||0)+1});console.log('missing base',JSON.stringify(t));}
  const b=baseAll.filter(d=>own.has(d.id)).length, c=catAll.filter(d=>own.has(d.id)).length;
  return {wins,b,c,at};
}
const res=[];for(let i=0;i<RUNS;i++)res.push(run());
const avg=f=>Math.round(res.reduce((a,r)=>a+f(r),0)/res.length);
console.log(MODE,"ESS",process.env.ESS||1,"CATALL",!!process.env.CATALL,"WPR",WINS_PER_RANK,"runs",RUNS,"| wins",avg(r=>r.wins),"| base",avg(r=>r.b),"/",baseAll.length,"designed",avg(r=>r.c),"/",catAll.length);
const r0=res[0]; console.log("checkpoints run0:",Object.entries(r0.at).filter(([k])=>k.startsWith("own@")&&(+k.slice(4))%300===0).map(([k,v])=>k.slice(4)+":"+v).join(" "));
