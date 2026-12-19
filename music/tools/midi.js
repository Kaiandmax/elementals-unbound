// MIDI export: writes any track as a standard MIDI file (type 1), so it can go into a DAW or to a human composer.
// Parts become tracks/channels: lead (ch 1), harmony (ch 2), bass (ch 3), pad (ch 4, chords), drums (ch 10, General MIDI kit).
// Plays one loop at full intensity. Usage:
//   node music/tools/midi.js <track-id> [more ids...] [--out dir]    (default dir: ./midi)
//   node music/tools/midi.js --all --out dir
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
require(path.join(root, "tracks", "order.json")).forEach((f) => require(path.join(root, f)));
const { EUSynth, EU_TRACKS } = globalThis;
const argv = process.argv.slice(2), oi = argv.indexOf("--out"), outDir = oi >= 0 ? argv[oi + 1] : "midi";
const ids = argv.includes("--all") ? EU_TRACKS.map((t) => t.id) : argv.filter((a, i) => !a.startsWith("--") && argv[i - 1] !== "--out");
if (!ids.length) { console.log("usage: node music/tools/midi.js <track-id>... [--out dir] | --all"); process.exit(1); }

const PPQ = 480;
const vlq = (n) => { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
const chunk = (type, bytes) => Buffer.concat([Buffer.from(type), Buffer.from([(bytes.length >>> 24) & 255, (bytes.length >>> 16) & 255, (bytes.length >>> 8) & 255, bytes.length & 255]), Buffer.from(bytes)]);
const text = (type, s) => [0, 0xff, type, ...vlq(Buffer.byteLength(s)), ...Buffer.from(s)];
function trackBytes(name, ch, program, notes) { // notes: [{t, dur, m, v}] in beats
  const ev = [];
  notes.forEach((n) => { const on = Math.round(n.t * PPQ), off = Math.max(on + 1, Math.round((n.t + n.dur) * PPQ));
    ev.push([on, 1, [0x90 | ch, n.m, n.v]], [off, 0, [0x80 | ch, n.m, 0]]); });
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out = [...text(3, name)];
  if (program != null) out.push(0, 0xc0 | ch, program);
  let last = 0; ev.forEach(([t, , d]) => { out.push(...vlq(t - last), ...d); last = t; });
  out.push(0, 0xff, 0x2f, 0);
  return out;
}
const GM_DRUM = { k: 36, s: 38, r: 40, h: 42, z: 39 };
const PROGRAM = { p1: 80, p2: 81, wave: 38, pad: 89 }; // square lead, saw lead, synth bass, warm pad

function exportTrack(id) {
  const t = EU_TRACKS.find((x) => x.id === id); if (!t) throw new Error("no track " + id);
  const C = EUSynth.compile(t), all = C.byBar.flat();
  const vel = (x) => Math.max(1, Math.min(127, Math.round(100 * (x.vel || 1))));
  const part = (ch) => all.filter((x) => x.ch === ch).map((x) => ({ t: x.t, dur: x.dur, m: x.m, v: vel(x) }));
  const drums = all.filter((x) => x.ch === "noise").map((x) => ({ t: x.t, dur: .1, m: GM_DRUM[x.drum] || 42, v: vel(x) }));
  const tempo = Math.round(60000000 / C.bpm);
  const meta = [...text(3, t.name), 0, 0xff, 0x51, 3, (tempo >> 16) & 255, (tempo >> 8) & 255, tempo & 255,
    0, 0xff, 0x58, 4, C.meter, 2, 24, 8, ...text(1, `${t.desc} Key ${C.T.tonic.replace(/-?\d/, "")} ${C.T.mode}. Elementals Unbound.`), 0, 0xff, 0x2f, 0];
  const tracks = [meta, trackBytes("Lead", 0, PROGRAM.p1, part("p1")), trackBytes("Harmony", 1, PROGRAM.p2, part("p2")),
    trackBytes("Bass", 2, PROGRAM.wave, part("wave")), trackBytes("Pad", 3, PROGRAM.pad, part("pad")), trackBytes("Drums", 9, null, drums)];
  const head = chunk("MThd", [0, 1, 0, tracks.length, (PPQ >> 8) & 255, PPQ & 255]);
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, id + ".mid");
  fs.writeFileSync(file, Buffer.concat([head, ...tracks.map((b) => chunk("MTrk", b))]));
  return { file, bars: C.nBars, notes: all.length };
}
ids.forEach((id) => { const r = exportTrack(id); console.log(`${r.file}  ${r.bars} bars, ${r.notes} notes`); });
