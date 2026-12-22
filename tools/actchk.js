// Prologue and Act I fights (rpg/encounters.js) against a player on a starter deck, or on the element's common decks
// (a starter plus early shop buys). node actchk.js N   env PLV player AI level (default 3), ONLY=id,id to limit fights,
// SET="a1_mother.lifeMod=-3; a1_gullet.boss.bars=[6]" tries values on RPG_TRAINERS before running.
// survive fights: the engine counts every AI turn, and both seats are AI here, so the count is doubled; `life` is the player's average life left.
// The player always goes first here (the boss sits in seat 1), so player win rates run a few points high.
require(require("path").join(__dirname,"engine.js"));const S=globalThis.__sim,D=S.DECK_BY_ID,fs=require("fs"),path=require("path");
const src=fs.readFileSync(path.join(__dirname,"../rpg/encounters.js"),"utf8");
const {RPG_ENCOUNTERS:E,RPG_TRAINERS:T}=new Function(src+";return {RPG_ENCOUNTERS,RPG_TRAINERS};")();
if(process.env.SET) new Function("T",process.env.SET.split(";").map(x=>x.trim()&&"T."+x.trim()).join(";"))(T);
const N=+(process.argv[2]||20), PLV=+(process.env.PLV||3), ONLY=process.env.ONLY&&process.env.ONLY.split(",");
const els=["fire","water","earth","wind","lightning"];
const kits={starter:els.map(e=>e+"_starter"), common:Object.values(D).filter(d=>!d.conf&&d.tier==="common").map(d=>d.id)};
const fights=[]; for(const [id,t] of Object.entries(T)) fights.push({id,...t});
for(const [k,tb] of Object.entries(E)) for(const x of tb.list) fights.push({id:k+":"+x.deck,...x});
(async()=>{ for(const f of fights){ if(ONLY&&!ONLY.some(o=>f.id.startsWith(o))) continue;
  const row=[]; for(const [kit,ids] of Object.entries(kits)){ let w=0,n=0,turns=0,left=0,lo=1,hi=0;
    for(const me of ids){ let wm=0; for(let i=0;i<N;i++){ const r=await S.newGame(me,f.deck,15+(f.lifeMod||0),[PLV,f.level],f.boss||f.survive?{boss:f.boss,survive:2*f.survive}:null);
      n++; turns+=S.g.turnNo/2; if(r==="you"){w++;wm++;left+=S.g.P[0].life;} } lo=Math.min(lo,wm/N); hi=Math.max(hi,wm/N); }
    row.push(`${kit} ${Math.round(100*w/n)}% (${Math.round(100*lo)}-${Math.round(100*hi)}) ${(turns/n).toFixed(1)}t${f.survive?" life "+(left/(w||1)).toFixed(1):""}`); }
  console.log(f.id.padEnd(30), f.deck.padEnd(16), "L"+f.level, f.boss?"boss":"    ", row.join(" | ")); } })();
