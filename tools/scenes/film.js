/* Scene film strip (Game Dev): plays a scene in the built page (index.html) in headless Chromium and saves one frame per beat
   (each new line, close-up, card, chapter card, and each camera move), then a contact sheet, so anyone can skim what a scene
   actually shows. Part of the 2026-12-24 pattern: check that the action is on camera before anyone plays it.
     node tools/scenes/film.js --begin fire --talk mads_fair --until b1_dad_gone --out /tmp/film      the Prologue fair to the attack
     node tools/scenes/film.js --flags b1_pro_done,b1_flour --at hall_ford:6,8 --out /tmp/film          enter a map with flags set
   Options: --begin <el> (new game), --flags a,b (set first), --at map:x,y (put Wren there and run its scenes), --talk <npcId>
   (stand by them and press A), --until <flag> (stop when it's set), --max <frames> (default 80), --out <dir>.
   Frames are 1024x640 crops of the map view; contact.png tiles them 4 across with the beat's text. Needs: python3 + PIL. */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), { execFileSync } = require("child_process");
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
const out = A.out || path.join(require("os").tmpdir(), "film"); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^f\d+\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 860 } })).newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto("file://" + path.join(__dirname, "../../index.html")); await p.waitForTimeout(1200);
  await p.evaluate(el => { rpgOpen(); RPG.introShown = true; RPG.card = null; if (el) rpgBegin(el); }, A.begin || null);
  const beats = []; let n = 0, last = "";
  const state = () => p.evaluate(() => { const d = RPG.dlg, e = d && d.lines[d.i];
    const act = d && d.act ? Object.keys(d.act).filter(k => !["t", "done", "who", "until", "cn", "cto"].includes(k)).map(k => k + ":" + JSON.stringify(d.act[k])).join(" ").slice(0, 90) : "";
    return { busy: !!(d || RPG.reveal || RPG.card || RPG.chap || RPG.fade), line: typeof e === "string" ? e : "", act, reveal: RPG.reveal ? (RPG.reveal.show || RPG.reveal.prop || "card") : "", chap: RPG.chap ? RPG.chap.title : "",
      cam: !!(d && d.act && d.act.cam != null), flags: RPG.save ? RPG.save.flags : {} }; });
  const shot = async (txt) => { const f = path.join(out, `f${String(++n).padStart(3, "0")}.png`); const box = await p.$("#rpgc");
    await (box || p).screenshot({ path: f }); beats.push({ f: path.basename(f), txt }); };
  const pump = async (ms) => { const t0 = Date.now();
    while (Date.now() - t0 < ms && n < (+A.max || 80)){
      const s = await state();
      if (A.until && s.flags[A.until]) return true;
      if (!s.busy) return false;
      const key = s.reveal ? "rv:" + s.reveal : s.chap ? "ch:" + s.chap : s.line ? "ln:" + s.line : s.cam ? "cam:" + s.act : "";
      if (key && key !== last){ last = key; if (s.cam) await p.waitForTimeout(900); else await p.waitForTimeout(250); await shot(s.reveal ? "[close-up " + s.reveal + "]" : s.chap ? "[chapter " + s.chap + "]" : s.line || "[" + s.act + "]"); }
      if (s.chap){ await p.waitForTimeout(400); continue; }
      if (s.line || s.reveal || (!s.act && !s.cam && (await p.evaluate(() => !!RPG.card)))) await p.evaluate(() => rpgAction());
      await p.waitForTimeout(140);
    } return false; };
  if (A.begin) await pump(30000);
  if (A.flags) await p.evaluate(fl => fl.split(",").forEach(rpgSetFlag), A.flags);
  if (A.at){ const [map, xy] = A.at.split(":"), [x, y] = xy.split(",").map(Number);
    await p.evaluate(([map, x, y]) => { const s = RPG.save; s.map = map; s.x = x; s.y = y; RPG.pos = null; RPG.cam = null; rpgActorsReset(rpgMap()); render(); rpgCheckScenes(true); }, [map, x, y]); await pump(240000); }
  if (A.talk){ await p.evaluate(id => { const m = rpgMap(), n = rpgNpcById(m, id), s = RPG.save; s.x = Math.round(n.x); s.y = Math.round(n.y) + 1; s.dir = "up"; RPG.pos = null; render(); rpgAction(); }, A.talk); await pump(240000); }
  fs.writeFileSync(path.join(out, "beats.json"), JSON.stringify(beats, null, 1));
  console.log(`${n} frames in ${out}${errs.length ? "; page errors: " + errs.slice(0, 5).join(" | ") : ""}`);
  await b.close();
  try { execFileSync("python3", [path.join(__dirname, "contact.py"), out], { stdio: "inherit" }); } catch (e) { console.log("contact sheet skipped:", e.message); }
})();
