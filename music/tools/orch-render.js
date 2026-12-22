// Renders the orchestral tracks (music/orch) offline in headless Chromium, the way the game's player does
// (EUOrch.renderBuffer), and reports length, peak, loudness, NaNs, the level in each frequency band and render speed.
//   NODE_PATH=$(npm root -g) node music/tools/orch-render.js [--only id,id] [--group battle,zone] [--levels]
//                                                           [--wav DIR] [--mp3 DIR] [--jobs N]
// --levels re-measures and rewrites music/orch/levels.js (trims so every track plays near -16 dBFS RMS, peaks <= -1.5).
// The measurement goes through the same compressor and limiter the player puts on the orchestra.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const root = path.join(__dirname, ".."), argv = process.argv.slice(2);
const arg = (k) => { const i = argv.indexOf(k); return i < 0 ? null : argv[i + 1]; };
const only = arg("--only") ? arg("--only").split(",") : null, groups = arg("--group") ? arg("--group").split(",") : null;
const wavDir = arg("--wav"), mp3Dir = arg("--mp3"), jobs = +(arg("--jobs") || 2), doLevels = argv.includes("--levels");
const ORDER = require(path.join(root, "tracks", "order.json")), lvPath = path.join(root, "orch", "levels.js");
const TARGET = -16, PEAK_MAX = -1.5;

function readLevels() { try { return JSON.parse(fs.readFileSync(lvPath, "utf8").replace(/^[\s\S]*?EU_ORCH_LEVELS = /, "").replace(/;\s*$/, "")); } catch (e) { return {}; } }

async function newPage(browser, levels) {
  const page = await browser.newPage(); await page.setContent("<html><body></body></html>");
  for (const f of ORDER) if (f !== "orch/levels.js") await page.addScriptTag({ content: fs.readFileSync(path.join(root, f), "utf8") });
  await page.addScriptTag({ content: "window.EU_ORCH_LEVELS = " + JSON.stringify(levels) + ";" });
  return page;
}

async function renderOne(page, id, wav) {
  return page.evaluate(async ({ id, wav }) => {
    const t = EU_ORCH_TRACKS.find((x) => x.id === id), C = EUOrch.compile(t), sr = 32000, t0 = performance.now();
    const stems = []; for (const lv of C.layered ? [[0], [1], [2]] : [null]) stems.push(await EUOrch.renderBuffer(C, { sr, lvls: lv, yield: () => null }));
    const ms = performance.now() - t0, n = stems[0].length;
    // sum the stems at full intensity through the player's compressor + limiter
    const ctx = new OfflineAudioContext(2, n, sr), comp = ctx.createDynamicsCompressor(), lim = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 2.5; comp.knee.value = 10; comp.attack.value = .02; comp.release.value = .3;
    lim.threshold.value = -3; lim.ratio.value = 20; lim.knee.value = 0; lim.attack.value = .002; lim.release.value = .1;
    comp.connect(lim); lim.connect(ctx.destination);
    stems.forEach((b) => { const s = ctx.createBufferSource(); s.buffer = b; s.connect(comp); s.start(0); });
    const buf = await ctx.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), db = (v) => +(20 * Math.log10(v || 1e-9)).toFixed(1);
    let peak = 0, s2 = 0, nan = 0; const body = C.once ? Math.min(L.length, Math.round(C.seconds * sr)) : L.length;
    for (let i = 0; i < L.length; i++) { const a = L[i], b = R[i]; if (!isFinite(a) || !isFinite(b)) { nan++; continue; } peak = Math.max(peak, Math.abs(a), Math.abs(b)); if (i < body) s2 += a * a + b * b; }
    const bands = [0, 0, 0, 0]; let a1 = 0, a2 = 0, a3 = 0; const k = (f) => 1 - Math.exp(-2 * Math.PI * f / sr), k1 = k(200), k2 = k(800), k3 = k(3000);
    for (let i = 0; i < body; i++) { const x = (L[i] + R[i]) / 2; a1 += (x - a1) * k1; a2 += (x - a2) * k2; a3 += (x - a3) * k3;
      bands[0] += a1 * a1; bands[1] += (a2 - a1) ** 2; bands[2] += (a3 - a2) ** 2; bands[3] += (x - a3) ** 2; }
    // loop seam: the jump from the last sample to the first, against the median step size (a click shows up as a big ratio)
    let seam = 0; if (!C.once) { const steps = []; for (let i = 1; i < L.length; i += 97) steps.push(Math.abs(L[i] - L[i - 1])); steps.sort((a, b) => a - b);
      seam = +(Math.abs(L[0] - L[L.length - 1]) / (steps[steps.length >> 1] || 1e-9)).toFixed(1); }
    let out = null;
    if (wav) { const m = L.length, ab = new ArrayBuffer(44 + m * 4), v = new DataView(ab), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, "RIFF"); v.setUint32(4, 36 + m * 4, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, m * 4, true);
      for (let i = 0; i < m; i++) { v.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); v.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
      let s = ""; const u = new Uint8Array(ab); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); out = btoa(s); }
    return { id, auto: t.auto || "hand", seconds: +C.seconds.toFixed(1), stems: stems.length, renderMs: Math.round(ms), speed: +(C.seconds * 1000 / ms).toFixed(2),
      peak: db(peak), rms: db(Math.sqrt(s2 / (2 * body))), nan, seam, bands: bands.map((b) => db(Math.sqrt(b / body))), wav: out };
  }, { id, wav });
}

(async () => {
  const browser = await chromium.launch(), levels = readLevels();
  const probe = await newPage(browser, levels);
  const all = await probe.evaluate(() => EU_ORCH_TRACKS.map((t) => ({ id: t.id, group: t.group || (EU_TRACKS.find((x) => x.id === t.id) || {}).group })));
  await probe.close();
  const ids = all.filter((t) => (!only || only.includes(t.id)) && (!groups || groups.includes(t.group))).map((t) => t.id);
  const rows = [], todo = ids.slice();
  await Promise.all([...Array(Math.max(1, jobs))].map(async () => {
    const page = await newPage(browser, levels);
    while (todo.length) { const id = todo.shift(), r = await renderOne(page, id, !!(wavDir || mp3Dir));
      if (r.wav) { const dir = wavDir || fs.mkdtempSync("/tmp/orch-"); fs.mkdirSync(dir, { recursive: true });
        const wf = path.join(dir, id + ".wav"); fs.writeFileSync(wf, Buffer.from(r.wav, "base64"));
        if (mp3Dir) { fs.mkdirSync(mp3Dir, { recursive: true }); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", wf, "-codec:a", "libmp3lame", "-b:a", "160k", path.join(mp3Dir, id + ".mp3")]); } }
      delete r.wav; rows.push(r);
      const flag = r.nan || r.peak > PEAK_MAX + .3 || Math.abs(r.rms - TARGET) > 3 || r.seam > 40 ? " <-- check" : "";
      console.log(`${r.id.padEnd(22)} ${r.auto.padEnd(7)} ${String(r.seconds).padStart(5)}s x${r.stems}  peak ${r.peak}  rms ${r.rms}  seam ${r.seam}  bands ${r.bands.join("/")}  ${r.speed}x realtime${flag}`); }
    await page.close(); }));
  await browser.close();
  if (doLevels) {
    for (const r of rows) { const cur = levels[r.id] || 0; let trim = cur + (TARGET - r.rms); trim = Math.min(trim, cur + (PEAK_MAX - r.peak) + 6); levels[r.id] = +Math.max(-12, Math.min(12, trim)).toFixed(1); }
    const keys = Object.keys(levels).sort();
    fs.writeFileSync(lvPath, "/* Generated by music/tools/orch-render.js --levels: loudness trims in dB per orchestral track, so each plays near " + TARGET +
      " dBFS RMS through the player's compressor and limiter. Don't edit by hand. */\n(typeof window !== \"undefined\" ? window : globalThis).EU_ORCH_LEVELS = {\n" +
      keys.map((k) => `  ${JSON.stringify(k)}: ${levels[k]}`).join(",\n") + "\n};\n");
    console.log("wrote music/orch/levels.js (" + rows.length + " measured)");
  }
  const bad = rows.filter((r) => r.nan || r.seam > 40).length;
  const tot = rows.reduce((a, r) => a + r.seconds, 0), ms = rows.reduce((a, r) => a + r.renderMs, 0);
  console.log(`${rows.length} tracks, ${tot.toFixed(0)} s of music rendered at ${(tot * 1000 / ms).toFixed(2)}x realtime on average; ${bad} with NaNs or a seam click`);
  process.exit(bad ? 1 : 0);
})();
