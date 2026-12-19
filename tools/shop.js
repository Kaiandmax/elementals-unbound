// Currency-pace sim: each win pays the enemy deck's currency (one per element and per confluence, 25 in all);
// players buy any basic card of that currency at a fixed price by rarity. Manifests are treasure and are not counted.
// node shop.js RUNS   env PRICE="s,c,u,r" (default 5,10,30,100), PAY="starter,common,uncommon,rare" mono pay,
// CPAY="common,uncommon,rare" confluence pay, WPR wins per hunter rank before the next opens (default 40), BOSS=n a boss (x3 pay) every n wins (default 10).
require(require("path").join(__dirname,"engine.js"));const S=globalThis.__sim,L=S.LIB,D=S.DECK_BY_ID,C=S.CONFLUENCE;
const RUNS=+(process.argv[2]||20), num=(s,d)=>(s||d).split(",").map(Number);
const [ps,pc,pu,pr]=num(process.env.PRICE,"5,10,30,100"), PRICE={s:ps,c:pc,u:pu,r:pr};
const [m0,m1,m2,m3]=num(process.env.PAY,"10,20,35,45"), [c1,c2,c3]=num(process.env.CPAY,"45,65,90");
const PAY={starter:m0,common:m1,uncommon:m2,rare:m3}, CPAYT={common:c1,uncommon:c2,rare:c3};
const base=["fire","water","earth","wind","lightning"];
const cards=Object.values(L).filter(d=>!d.token&&d.r!=="t"&&!d.retired&&!d.manifest&&!d.fused&&(base.includes(d.el)||d.catalog));
const decks=Object.values(D), isTri=el=>(C[el]||[]).length===3, isDual=el=>(C[el]||[]).length===2;
const RANKS=[
 {n:"tin",ds:decks.filter(d=>d.tier==="starter")},
 {n:"copper",ds:decks.filter(d=>!d.conf&&d.tier==="common")},
 {n:"iron",ds:decks.filter(d=>!d.conf&&d.tier==="uncommon")},
 {n:"steel",ds:decks.filter(d=>!d.conf&&d.tier==="rare")},
 {n:"silver",ds:decks.filter(d=>isDual(d.el)&&(d.tier==="common"||d.tier==="uncommon"))},
 {n:"gold",ds:decks.filter(d=>isDual(d.el))},
 {n:"adamant",ds:decks.filter(d=>isDual(d.el)||(isTri(d.el)&&d.tier!=="rare"))},
 {n:"exalted",ds:decks},
];
const WPR=+(process.env.WPR||40), BOSS=+(process.env.BOSS??10);
const pay=dk=>(dk.conf?CPAYT[dk.tier==="special"?"rare":dk.tier]:PAY[dk.tier])||0;
function run(){
  const own=new Set(D.fire_starter.main), purse={}; let wins=0, ri=0, since=0; const at={}, firstR={};
  const open=()=>{ const s=new Set(); for(let i=0;i<=ri;i++) RANKS[i].ds.forEach(d=>s.add(d)); return [...s]; };
  const missing=el=>cards.filter(c=>c.el===el&&!own.has(c.id));
  while(own.size<cards.length && wins<20000){
    const pool=open(); let dk;
    if(ri<RANKS.length-1) dk=RANKS[ri].ds[Math.floor(Math.random()*RANKS[ri].ds.length)]; // story: this rank's enemies
    else { let best=0; for(const d of pool){ const need=missing(d.el).reduce((a,c)=>a+PRICE[c.r],0)-(purse[d.el]||0); if(need<=0) continue; const v=pay(d); if(v>best){best=v;dk=d;} } if(!dk) dk=pool[0]; }
    let p=pay(dk); if(BOSS && (wins+1)%BOSS===0) p*=3;
    purse[dk.el]=(purse[dk.el]||0)+p; wins++; since++;
    // buy: rares first once affordable is how a hunter saves up; for completion, order does not change the total
    for(const c of missing(dk.el).sort((a,b)=>PRICE[a.r]-PRICE[b.r])){ if(purse[dk.el]<PRICE[c.r]) break; purse[dk.el]-=PRICE[c.r]; own.add(c.id); if(c.r==="r"&&!firstR.w) firstR.w=wins; }
    if(ri<RANKS.length-1 && since>=WPR){ ri++; since=0; at[RANKS[ri].n]=own.size; }
  }
  return {wins,firstR:firstR.w||0,at};
}
const res=[];for(let i=0;i<RUNS;i++)res.push(run());
const avg=f=>Math.round(res.reduce((a,r)=>a+f(r),0)/res.length);
const total=cards.reduce((a,c)=>a+PRICE[c.r],0);
console.log(`price ${ps}/${pc}/${pu}/${pr} pay mono ${m0}/${m1}/${m2}/${m3} conf ${c1}/${c2}/${c3} WPR ${WPR} BOSS ${BOSS||"-"} | cards ${cards.length} total cost ${total} | wins ${avg(r=>r.wins)} (~${Math.round(avg(r=>r.wins)*5/60)} h at 5 min) | a rare costs ${(pr/m3).toFixed(1)} wins vs a mono rare deck, ${(pr/c3).toFixed(1)} vs a confluence rare deck; an uncommon ${(pu/m2).toFixed(1)} vs a mono uncommon deck`);
console.log("owned when each rank opens (run 0):",Object.entries(res[0].at).map(([k,v])=>k+":"+v).join(" "));
