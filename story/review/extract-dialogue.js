// Lists every dialogue box the demo shows, for the dialogue review page (story/review/index.html).
// Usage: bash tools/mk.sh && node story/review/extract-dialogue.js "$PWD" /path/to/dialogue.json
// Usage: node extract.js <repo> <out.json>
const repo=process.argv[2], out=process.argv[3];
require(repo+"/tools/engine.js"); const S=globalThis.__sim, T=S.RPG_TEXT;
const keys=Object.keys(T), isKey=s=>typeof s==="string"&&Object.prototype.hasOwnProperty.call(T,s);
// where each key is used
const refs={}; const addRef=(k,w)=>{(refs[k]=refs[k]||[]); if(!refs[k].includes(w)&&refs[k].length<6) refs[k].push(w);};
const walk=(o,where,depth=0)=>{ if(depth>12||o==null) return;
  if(typeof o==="string"){ if(isKey(o)) addRef(o,where); return; }
  if(Array.isArray(o)){ o.forEach(x=>walk(x,where,depth+1)); return; }
  if(typeof o==="object") for(const [k,v] of Object.entries(o)){ if(k==="rows") continue; walk(v,where,depth+1); } };
for(const [mid,m] of Object.entries(S.RPG_MAPS)){
  const nm=m.name||mid;
  for(const sc of m.scenes||[]) walk(sc,`Scene in ${nm}`);
  for(const n of m.npcs||[]) walk(n,`Talking to ${n.name||n.id} (${nm})`);
  walk(m.signs,`Sign in ${nm}`);
  walk(m.chests,`Chest in ${nm}`);
  walk(m.doors,`Door in ${nm}`);
  walk(m.warps,`Exit in ${nm}`);
  walk({lost:m.lost},`${nm}`);
}
for(const [id,n] of Object.entries(S.RPG_NPC_TEXT||{})) walk(n,`Talking to ${id}`);
for(const [id,t] of Object.entries(S.RPG_TRAINERS||{})) walk(t,`Duel: ${t.name||id}`);
const pre=new Set(Object.keys(refs));
for(const name of ["RPG_STORY","RPG_QUESTS","RPG_ENCOUNTERS","RPG_BINDERS","RPG_MADS","RPG_COLL","RPG_REGIONS"]) walk(S[name],name.replace("RPG_","").toLowerCase());
for(const k of Object.keys(refs)) if(pre.has(k)) refs[k]=refs[k].filter(w=>!/^(story|quests|encounters|binders|mads|coll|regions)$/.test(w));
// reachability: start from referenced keys, follow choice/insert keys
const reach=new Set(Object.keys(refs).filter(k=>!/^gd_test/.test(k))); const q=[...reach];
while(q.length){ const k=q.pop(); for(const k2 of S.rpgEntryKeys(T[k])) if(isKey(k2)&&!reach.has(k2)){ reach.add(k2); q.push(k2); addRef(k2,`Reply inside ${k}`);} }
// chapters: name hint, then the section header above the key in story data, then in rpg/book1.js
const CH=S.RPG_STORY.chapters.map(c=>({id:c.id,title:c.title,prefix:c.prefix}));
const fs=require("fs");
const secOf=(file)=>{ const map={}; let sec=null; for(const ln of fs.readFileSync(file,"utf8").split("\n")){
  if(/^\s*(\/\*|\/\/)/.test(ln)){ const h=ln; if(/Prologue/i.test(h)) sec="pro"; else if(/Years Between|interlude/i.test(h)) sec="int"; else if(/Folk in the town|Gates and doors/i.test(h)) sec="town"; else { const m=h.match(/\bCh(?:apter)?\s?([1-9])\b/); if(m&&/^\s*\/\*\s*-{4}|^\/\*|^\s*\/\* Ch|^\s*\/\*\s*Chapter/.test(h)) sec="ch"+m[1]; } }
  const m=ln.match(/^\s{2,4}([a-z][a-z0-9_]*)\s*:\s*[\[{"]/); if(m&&sec&&!map[m[1]]) map[m[1]]=sec; } return map; };
const SD=secOf(repo+"/story/data/book1.js"), BK=secOf(repo+"/rpg/book1.js");
const hint=k=>{ for(const c of CH) if(k.startsWith(c.prefix)) return c.id; const m=k.match(/_ch([1-9])(?![0-9])/); if(m) return "ch"+m[1]; return null; };
const chOf={}; for(const k of keys) chOf[k]=hint(k)||SD[k]||BK[k]||"sys"; for(const k of ["b1_intro","b1_lost"]) chOf[k]="sys";
// speaker parse like rpgSpeaker
const PR=/^\s*\[PORTRAIT:\s*([^\]]+)\]\s*/i;
const speak=line=>{ let expr="",m=line.match(PR); if(m){expr=m[1].trim(); line=line.slice(m[0].length);} const k=line.indexOf(": "),who=k>0&&k<24?line.slice(0,k):""; const ok=who&&(who==="???"||(!/[.,]/.test(who)&&who!==who.toUpperCase())); let txt=ok?line.slice(k+2):line; if(ok&&!expr&&(m=txt.match(PR))){expr=m[1].trim(); txt=txt.slice(m[0].length);} return {who:ok?who:"",text:txt,expr}; };
const cond=e=>{ const a=[]; const L=v=>v==null?[]:[].concat(v); if(L(e.when).length) a.push("if "+L(e.when).join(", ")); if(L(e.unless).length) a.push("unless "+L(e.unless).join(", ")); return a.join(" · "); };
const groups=[];
for(const k of keys){
  const boxes=[];
  const lines=(list,path,depth,c)=>{ list=[].concat(list); list.forEach((e,i)=>{ const p=path+"."+i;
    if(typeof e==="string"){ if(path.includes("t")&&isKey(e)){ boxes.push({id:k+p,kind:"jump",to:e,depth,cond:c}); return; } boxes.push({id:k+p,kind:"line",...speak(e),depth,cond:c,raw:e}); return; }
    if(!e||typeof e!=="object") return;
    if(e.chapter){ boxes.push({id:k+p,kind:"card",text:e.chapter+(e.title?": "+e.title:""),depth}); return; }
    if(Array.isArray(e.choose)){ e.choose.forEach((o,j)=>{ const cp=p+"c"+j; boxes.push({id:k+cp,kind:"choice",who:"Wren (choice)",text:o.label||"",depth,cond:cond(o),raw:o.label});
        if(o.then!=null){ if(typeof o.then==="string"&&isKey(o.then)) boxes.push({id:k+cp+"t",kind:"jump",to:o.then,depth:depth+1}); else lines(o.then,cp+"t",depth+1,""); } }); return; }
    if(e.text!=null&&!e.move){ const cc=cond(e); if(typeof e.text==="string"&&isKey(e.text)) boxes.push({id:k+p+"t",kind:"jump",to:e.text,depth,cond:cc}); else lines(e.text,p+"t",depth+(cc?1:0),cc); return; }
  }); };
  lines(T[k],"",0,"");
  if(!boxes.some(b=>b.kind==="line"||b.kind==="choice")) continue;
  for(const b of boxes){ for(const f of ["cond","expr","who"]) if(!b[f]) delete b[f]; if(!b.depth) delete b.depth; if(b.raw===b.text||b.raw===(b.who+": "+b.text)) delete b.raw; }
  groups.push({key:k,ch:chOf[k],reached:reach.has(k),refs:refs[k]||[],boxes});
}
CH.unshift({id:"sys",title:"Opening and system text"}); CH.push({id:"town",title:"Around town: folk, gates and doors"});
const n=groups.reduce((a,g)=>a+g.boxes.filter(b=>b.kind==="line"||b.kind==="choice").length,0);
require("fs").writeFileSync(out,JSON.stringify({built:new Date().toISOString(),commit:require("child_process").execSync("git -C "+repo+" rev-parse --short HEAD").toString().trim(),chapters:CH,groups}));
console.log(groups.length,"keys",n,"boxes", groups.filter(g=>!g.reached).length,"unreached keys");
const byc={}; groups.forEach(g=>byc[g.ch]=(byc[g.ch]||0)+g.boxes.length); console.log(byc);
console.log(groups.filter(g=>!g.reached).map(g=>g.key).join(" "));
