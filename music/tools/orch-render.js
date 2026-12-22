// Renders the orchestral demo tracks (music/orch) offline in headless Chromium and reports length, peak, loudness,
// NaNs and the level in each frequency band (so a part that's missing or too loud shows up without ears).
//   NODE_PATH=$(npm root -g) node music/tools/orch-render.js [--only id,id] [--wav DIR] [--mp3 DIR] [--loops N]
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const root = path.join(__dirname, ".."), argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i < 0 ? null : argv[i + 1]; };
const only = arg("--only") ? arg("--only").split(",") : null, wavDir = arg("--wav"), mp3Dir = arg("--mp3"), loops = +(arg("--loops") || 1);
const FILES = ["palette.js", "orch/orch.js", "orch/themes.js"];

(async () => {
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.setContent("<html><body></body></html>");
  for (const f of FILES) await page.addScriptTag({ content: fs.readFileSync(path.join(root, f), "utf8") });
  const ids = await page.evaluate(() => EU_ORCH_TRACKS.map((t) => t.id));
  let bad = 0;
  for (const id of ids) { if (only && !only.includes(id)) continue;
    const r = await page.evaluate(async ({ id, wav, loops }) => {
      const C = EUOrch.compile(EU_ORCH_TRACKS.find((t) => t.id === id)), sr = 44100, tail = 3, len = C.seconds * loops + tail;
      const ctx = new OfflineAudioContext(2, Math.ceil(len * sr), sr);
      EUOrch.render(ctx, ctx.destination, C, 0, { loops });
      const t0 = performance.now(), buf = await ctx.startRendering(), ms = performance.now() - t0;
      const L = buf.getChannelData(0), R = buf.getChannelData(1), db = (v) => +(20 * Math.log10(v || 1e-9)).toFixed(1);
      let peak = 0, s2 = 0, nan = 0; const body = Math.floor(C.seconds * loops * sr);
      for (let i = 0; i < L.length; i++) { const a = L[i], b = R[i]; if (!isFinite(a) || !isFinite(b)) { nan++; continue; } peak = Math.max(peak, Math.abs(a), Math.abs(b)); if (i < body) s2 += a * a + b * b; }
      // band levels via one-pole splits: low <200, lowmid 200-800, mid 800-3k, high >3k
      const bands = [0, 0, 0, 0]; let a1 = 0, a2 = 0, a3 = 0; const k = (f) => 1 - Math.exp(-2 * Math.PI * f / sr), k1 = k(200), k2 = k(800), k3 = k(3000);
      for (let i = 0; i < body; i++) { const x = (L[i] + R[i]) / 2; a1 += (x - a1) * k1; a2 += (x - a2) * k2; a3 += (x - a3) * k3;
        bands[0] += a1 * a1; bands[1] += (a2 - a1) ** 2; bands[2] += (a3 - a2) ** 2; bands[3] += (x - a3) ** 2; }
      // loudness per section start (bars) to see the arrangement build
      const secs = []; let last = null; C.bars.forEach((b, bi) => { if (b.fi !== last) { last = b.fi; secs.push({ sec: b.sec, bar: bi }); } });
      secs.forEach((s, i) => { const a = Math.floor(s.bar * C.meter * C.spb * sr), e = Math.floor(((secs[i + 1] ? secs[i + 1].bar : C.nBars) * C.meter * C.spb) * sr); let q = 0;
        for (let j = a; j < e; j++) q += L[j] * L[j]; s.rms = db(Math.sqrt(q / Math.max(1, e - a))); });
      let out = null;
      if (wav) { const n = L.length, ab = new ArrayBuffer(44 + n * 4), v = new DataView(ab), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
        w(0, "RIFF"); v.setUint32(4, 36 + n * 4, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
        v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 4, true);
        for (let i = 0; i < n; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
        let s = ""; const u = new Uint8Array(ab); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); out = btoa(s); }
      return { id, seconds: +(C.seconds * loops).toFixed(1), renderMs: Math.round(ms), peak: db(peak), rms: db(Math.sqrt(s2 / (2 * body))), nan,
        bands: bands.map((b) => db(Math.sqrt(b / body))), secs: secs.map((s) => s.sec + ":" + s.rms).join(" "), wav: out };
    }, { id, wav: !!(wavDir || mp3Dir), loops });
    if (r.wav) { const dir = wavDir || fs.mkdtempSync("/tmp/orch-"); fs.mkdirSync(dir, { recursive: true });
      const wf = path.join(dir, id + ".wav"); fs.writeFileSync(wf, Buffer.from(r.wav, "base64"));
      if (mp3Dir) { fs.mkdirSync(mp3Dir, { recursive: true }); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wf, "-codec:a", "libmp3lame", "-b:a", "160k", path.join(mp3Dir, id + ".mp3")]); } }
    delete r.wav;
    const flag = r.nan || r.peak > -0.5 || r.rms < -24 ? " <-- check" : ""; if (flag) bad++;
    console.log(`${r.id.padEnd(10)} ${String(r.seconds).padStart(5)}s  peak ${r.peak}  rms ${r.rms}  bands(low/lowmid/mid/high) ${r.bands.join(" / ")}  sections ${r.secs}  render ${r.renderMs}ms${flag}`);
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
