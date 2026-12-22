/* Elementals Unbound - orchestral engine (demo, 2026-12-22). Web Audio, no samples, no dependencies.

   The designer asked for a modern orchestral, Final Fantasy-style score. This engine plays the same melodies as the
   handheld score (scale degrees, one chord root per bar; see music/tracks/README.md) through a synthesized orchestra:
   string sections (legato, spiccato, tremolo), horns, trumpets, low brass, flute, oboe, clarinet, harp, celesta,
   choir, timpani, taiko, bass drum, snare and cymbals, in a stereo hall.

   Each section of a track lists its orchestration as layers: { role, inst, ...options }.
     mel     the tune                      { oct, vel }
     harm    the tune a third (or `int` degrees) below { int: -2, oct }
     pad     sustained chord              { lo, hi, n (notes), len: "bar" | "half" | beats }
     bass    the chord root               { pat: "whole" | "half" | "beat" | "8" | "oct8" | "march", oct, lo }
     ost     ostinato on chord tones      { pat: "8" | "16" | "trip", shape: "root5" | "arp" | "pedal" | "rock", lo, hi }
     arp     rising arpeggio (harp)       { div: notes per bar, lo, span (octaves) }
     counter slow line against the tune   { lo, hi, every: beats }
     hits    chord stabs on a rhythm      { pat: "x..x....", lo, hi }
     perc    unpitched or timpani rhythm  { pat: "x...", pitch: "root" | "fifth" (timpani) }
     roll    timpani/snare roll into the next section, last `beats` of the section
     swell   cymbal swell over the last `beats` of the section, crash on the next downbeat
   Every layer takes vel (0..1) and, on any section, `dyn` scales the whole section.

   API (mirrors EUSynth so the game player could use either):
     EUOrch.compile(track) -> compiled; EUOrch.createMix(ctx, dest) -> mix; EUOrch.scheduleBar(mix, C, bar, when);
     EUOrch.render(ctx, dest, track, t0, {loops}) -> seconds.  compile() runs in Node. */
(function (g) {
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midiOf = (n) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw new Error("bad note " + n);
    return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); };
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const MODES = () => (g.EU_PALETTE && g.EU_PALETTE.MODES) || {
    ionian: [0, 2, 4, 5, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10],
    phrygdom: [0, 1, 4, 5, 7, 8, 10], lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10],
    aeolian: [0, 2, 3, 5, 7, 8, 10], harmonic: [0, 2, 3, 5, 7, 8, 11] };

  /* ================= compile ================= */
  const beatsOf = (s) => { if (s.includes("/")) { const [a, b] = s.split("/"); return +a / +b; } return +s; };
  function parseMel(str) {
    return String(str || "").split("|").map((b) => b.trim()).filter((b, i, a) => b || i < a.length - 1).map((bar) =>
      bar.split(/\s+/).filter(Boolean).map((tok) => { const m = /^(r|-?\d+)([#b]?):([\d.\/]+)$/.exec(tok);
        if (!m) throw new Error("bad melody token '" + tok + "'");
        return { d: m[1] === "r" ? null : +m[1], acc: m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0, b: beatsOf(m[3]) }; }));
  }
  // chord token: root degree, optional "7" suffix after a dot ("5.7" adds the seventh), "s" for sus4 ("5s")
  const parseChord = (tok) => { const m = /^(-?\d+)(s?)(\.7)?$/.exec(String(tok)); if (!m) throw new Error("bad chord " + tok);
    return { r: +m[1], sus: !!m[2], sev: !!m[3] }; };

  function compile(track) {
    const T = track, meter = T.meter || 4, tonic = midiOf(T.tonic), MD = MODES();
    const scaleOf = (mode) => { const sc = MD[mode]; if (!sc) throw new Error(T.id + ": unknown mode " + mode); return sc; };
    const degIn = (sc) => (d) => { const i = d - 1, o = Math.floor(i / 7); return sc[((i % 7) + 7) % 7] + 12 * o; };
    const form = T.form || Object.keys(T.sections).join("");
    const bars = [];
    [...form].forEach((L, fi) => { const s = T.sections[L]; if (!s) throw new Error(T.id + ": form uses missing section " + L);
      const mel = parseMel(s.mel), ch = String(s.chords).trim().split(/\s+/).map(parseChord), n = s.bars || Math.max(mel.length, 1);
      for (let i = 0; i < n; i++) bars.push({ mel: mel[i] || [], chord: ch[i % ch.length], sec: L, si: i, sn: n, fi,
        mode: s.mode || T.mode, layers: s.orch || [], dyn: s.dyn == null ? 1 : s.dyn, last: fi === form.length - 1 }); });

    // the tune, in absolute pitch (lead octave = tonic + 12)
    const lead = [];
    bars.forEach((bar, bi) => { let b = bi * meter; const deg = degIn(scaleOf(bar.mode));
      bar.mel.forEach((n) => { if (n.d !== null) lead.push({ d: n.d, acc: n.acc, m: tonic + 12 + deg(n.d) + n.acc, t: b, len: n.b, bar: bi }); b += n.b; }); });

    const ev = [], push = (x) => ev.push(x);
    const pcsOf = (bar) => { const sc = scaleOf(bar.mode), deg = degIn(sc), c = bar.chord;
      const ds = c.sus ? [c.r, c.r + 3, c.r + 4] : [c.r, c.r + 2, c.r + 4]; if (c.sev) ds.push(c.r + 6);
      return { root: tonic + deg(c.r), pcs: ds.map((d) => ((tonic + deg(d)) % 12 + 12) % 12) }; };
    const inRange = (pcs, lo, hi) => { const out = []; for (let m = lo; m <= hi; m++) if (pcs.includes(m % 12)) out.push(m); return out; };
    const nearest = (cands, target) => cands.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a), cands[0]);
    const lowRoot = (root, lo) => { let m = root; while (m < lo) m += 12; while (m - 12 >= lo) m -= 12; return m; };
    const state = {}; // per-layer memory (voice leading)

    bars.forEach((bar, bi) => {
      const tb = bi * meter, { root, pcs } = pcsOf(bar), deg = degIn(scaleOf(bar.mode)), inBar = lead.filter((n) => n.bar === bi);
      bar.layers.forEach((Lr, li) => {
        const key = bar.sec + li, vel = (Lr.vel == null ? .8 : Lr.vel) * bar.dyn, inst = Lr.inst, oct = 12 * (Lr.oct || 0);
        const lo = Lr.lo != null ? midiOf(Lr.lo) : null, hi = Lr.hi != null ? midiOf(Lr.hi) : null;
        const N = (m, t, dur, v, extra) => push(Object.assign({ inst, m, t, dur, vel: v == null ? vel : v * bar.dyn, lvl: Lr.lvl || 0 }, extra));
        switch (Lr.role) {
          case "mel": inBar.forEach((n, k) => { const nx = lead[lead.indexOf(n) + 1];
              const legato = nx && Math.abs(nx.t - (n.t + n.len)) < 1e-6;
              N(n.m + oct, n.t, n.len * (legato ? 1.02 : .92), vel * (n.t % meter === 0 ? 1 : .88), { legato }); }); break;
          case "harm": inBar.forEach((n) => N(tonic + 12 + deg(n.d + (Lr.int || -2)) + oct, n.t, n.len * .98, vel * .85)); break;
          case "pad": { const L0 = lo || 55, H0 = hi || 74, n = Lr.n || 4, len = Lr.len === "half" ? meter / 2 : (Lr.len || meter);
            const cands = inRange(pcs, L0, H0), prev = state[key] || (L0 + H0) / 2;
            // a close voicing near the previous one
            let best = null; for (let s = 0; s + n <= cands.length; s++) { const v = cands.slice(s, s + n), c = v.reduce((a, b) => a + b) / n;
              if (!best || Math.abs(c - prev) < Math.abs(best.c - prev)) best = { v, c }; }
            if (!best) best = { v: cands, c: prev }; state[key] = best.c;
            for (let t = 0; t < meter - 1e-6; t += len) best.v.forEach((m) => N(m, tb + t, len * 1.01, vel * .7));
            break; }
          case "bass": { const r = lowRoot(root, lo || 33) + oct, pat = Lr.pat || "whole";
            if (pat === "whole") N(r, tb, meter * 1.01);
            if (pat === "half") for (let t = 0; t < meter; t += meter / 2) N(r, tb + t, meter / 2 * .98);
            if (pat === "beat") for (let t = 0; t < meter; t++) N(r, tb + t, .9, vel * (t ? .8 : 1));
            if (pat === "8") for (let s = 0; s < meter * 2; s++) N(r, tb + s / 2, .42, vel * (s % 2 ? .75 : 1), { short: true });
            if (pat === "oct8") for (let s = 0; s < meter * 2; s++) N(r + (s % 2 ? 12 : 0), tb + s / 2, .42, vel * (s % 2 ? .75 : 1), { short: true });
            if (pat === "march") for (let t = 0; t < meter; t++) N(r + (t % 2 ? 7 : 0), tb + t, .6, vel * (t ? .8 : 1), { short: true });
            break; }
          case "ost": { const L0 = lo || 50, H0 = hi || 67, cands = inRange(pcs, L0, H0), r = lowRoot(root, L0), five = r + 7;
            const per = Lr.pat === "16" ? meter * 4 : Lr.pat === "trip" ? meter * 3 : meter * 2, step = meter / per;
            const shapes = { root5: [r, five, r + 12, five], pedal: [r], rock: [r, r, five, r, r + 12, r, five, r],
              arp: cands.length ? cands : [r] };
            const seq = shapes[Lr.shape || "root5"];
            for (let s = 0; s < per; s++) N(seq[s % seq.length], tb + s * step, step * .8, vel * (s % (per / meter) ? .7 : 1), { short: true });
            break; }
          case "arp": { const L0 = lo || 43, span = Lr.span || 2, div = Lr.div || 8, all = inRange(pcs, lowRoot(root, L0), lowRoot(root, L0) + 12 * span);
            const step = meter / div; for (let s = 0; s < div; s++) { const up = Lr.down ? all.length - 1 - (s % all.length) : s % all.length;
              N(all[up], tb + s * step, Lr.ring || 2.5, vel * (s ? .8 : 1)); } break; }
          case "counter": { const L0 = lo || 55, H0 = hi || 69, every = Lr.every || meter / 2, cands = inRange(pcs, L0, H0);
            for (let t = 0; t < meter - 1e-6; t += every) {
              const tune = inBar.find((n) => n.t <= tb + t && n.t + n.len > tb + t), prev = state[key] || (L0 + H0) / 2;
              const dir = tune && state[key + "t"] != null ? Math.sign(tune.m - state[key + "t"]) : 0; if (tune) state[key + "t"] = tune.m;
              const pool = cands.filter((m) => m !== prev && (!tune || Math.abs(m - (tune.m + oct)) > 2));
              const want = prev - dir * 2, m = nearest(pool.length ? pool : cands, want); state[key] = m;
              N(m, tb + t, every * 1.01, vel * .85); } break; }
          case "hits": { const L0 = lo || 55, H0 = hi || 72, chord = inRange(pcs, L0, H0).slice(0, 4), pat = Lr.pat || "x.......", step = meter / pat.length;
            [...pat].forEach((c, s) => { if (c === "x" || c === "X") chord.forEach((m) => N(m, tb + s * step, step * (Lr.hold || .9), vel * (c === "X" ? 1 : .8), { short: true })); });
            break; }
          case "perc": { const pat = Lr.pat || "x...", step = meter / pat.length, tim = lowRoot(root, midiOf("E2")) + (Lr.pitch === "fifth" ? 7 : 0);
            [...pat].forEach((c, s) => { if (c === "x" || c === "X" || c === "o") N(inst === "timp" ? (c === "o" ? tim + 7 : tim) : 0, tb + s * step, step, vel * (c === "X" ? 1 : .75)); });
            break; }
          case "roll": if (bar.si === bar.sn - 1) { const beats = Lr.beats || 2, n = Math.round(beats * 8), tim = lowRoot(root, midiOf("E2"));
              for (let s = 0; s < n; s++) N(inst === "timp" ? tim : 0, tb + meter - beats + s / 8, .2, vel * (.35 + .65 * s / n)); } break;
          case "swell": if (bar.si === bar.sn - 1) { const beats = Lr.beats || meter; N(0, tb + meter - beats, beats, vel, { swell: true }); } break;
          case "crash": if (bar.si === 0) N(0, tb, 4, vel); break;
          default: throw new Error(T.id + ": unknown role " + Lr.role);
        }
      });
    });

    const byBar = bars.map(() => []);
    ev.forEach((x) => { const bi = Math.min(bars.length - 1, Math.floor(x.t / meter + 1e-6)); byBar[bi].push(x); });
    const loopBeats = bars.length * meter;
    return { id: T.id, name: T.name, T, meter, bpm: T.bpm, spb: 60 / T.bpm, nBars: bars.length, loopBeats, byBar, bars,
      lead: lead.map((n) => ({ m: n.m, t: n.t, len: n.len })), once: !!T.once, layered: !!T.layered, seconds: loopBeats * 60 / T.bpm, events: ev.length };
  }

  /* ================= instruments ================= */
  // Every filter and oscillator param runs at control rate (once per 128 samples). Vibrato, filter sweeps and envelopes
  // don't need more, and audio-rate automation of a filter recomputes its coefficients every sample, which is what
  // made the first version of this engine too heavy to play live.
  const krate = (...ps) => { for (const p of ps) try { p.automationRate = "k-rate"; } catch (e) {} };
  const bq = (ctx) => { const f = ctx.createBiquadFilter(); krate(f.frequency, f.Q, f.gain, f.detune); return f; };
  const osc = (ctx) => { const o = ctx.createOscillator(); krate(o.frequency, o.detune); return o; };
  const cache = new WeakMap(), store = (ctx) => { let c = cache.get(ctx); if (!c) cache.set(ctx, (c = {})); return c; };
  function noiseBuf(ctx) { const c = store(ctx); if (c.n) return c.n;
    const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
    let s = 9871; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; } return (c.n = b); }
  // a hall: early reflections, then a long smooth tail, slightly different per side
  function hallIR(ctx) { const c = store(ctx); if (c.ir) return c.ir;
    const sr = ctx.sampleRate, len = Math.floor(sr * 3.4), b = ctx.createBuffer(2, len, sr), pre = Math.floor(sr * .022);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let s = 4242 + ch * 977, lp = 0;
      for (let i = pre; i < len; i++) { s = (s * 16807) % 2147483647; const x = (i - pre) / sr;
        const w = s / 1073741823.5 - 1; lp += (w - lp) * (0.55 - 0.4 * Math.min(1, x / 2.5)); // tail darkens with time
        d[i] = lp * Math.exp(-x * 2.1) * (x < .08 ? .5 + 6 * x : 1); }
      [.011, .019, .027, .034, .043, .052].forEach((e, k) => { const i = pre + Math.floor((e + ch * .003) * sr); if (i < len) d[i] += (k % 2 ? -1 : 1) * (.5 - k * .06); }); }
    return (c.ir = b); }
  function periodic(ctx, name, amps) { const c = store(ctx), k = "pw" + name; if (c[k]) return c[k];
    const re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1); amps.forEach((a, i) => (im[i + 1] = a));
    return (c[k] = ctx.createPeriodicWave(re, im)); }
  const WAVE = {
    // soft-saw for bowed strings: harmonics 1/n, rolled off a little above the 10th
    bow: [...Array(28)].map((_, i) => (1 / (i + 1)) * (i < 10 ? 1 : Math.pow(.82, i - 9))),
    brass: [...Array(24)].map((_, i) => (1 / Math.pow(i + 1, .85))),
    reed: [...Array(20)].map((_, i) => (i % 2 === 0 ? 1 / (i + 1) : .18 / (i + 1))), // clarinet: odd harmonics
    oboe: [...Array(20)].map((_, i) => [.5, 1, .8, .45, .35, .22, .15, .1][i] || .06 / (i - 6)),
    flute: [1, .22, .06, .02],
    choir: [...Array(24)].map((_, i) => 1 / (i + 1)),
  };

  // deterministic "random" so offline renders repeat
  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  function env(p, t, atk, peak, end, rel, curve) { p.setValueAtTime(0, t);
    if (curve === "exp") { p.linearRampToValueAtTime(peak, t + atk); } else p.linearRampToValueAtTime(peak, t + atk);
    p.setValueAtTime(peak, Math.max(t + atk, end - .001)); p.setTargetAtTime(0, Math.max(t + atk, end), rel); }
  function vibrato(ctx, oscs, t, stop, rate, cents, delay) {
    const l = osc(ctx), lg = ctx.createGain(); l.frequency.value = rate;
    lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(0, t + delay); lg.gain.linearRampToValueAtTime(cents, t + delay + .4);
    l.connect(lg); oscs.forEach((o) => lg.connect(o.detune)); l.start(t); l.stop(stop); }

  // bowed strings: an ensemble of detuned voices sharing one vibrato, a bow-noise onset on short notes. The body and air
  // resonances are static per section, so they sit on the section's bus (createMix), not on every note.
  function strings(ctx, out, ev, o) {
    const t = ev.t, end = t + ev.dur, short = o.style === "spicc", trem = o.style === "trem";
    const atk = short ? .012 : o.atk || (ev.legato ? .14 : .22), rel = short ? .09 : .32, stop = end + (short ? .5 : rel * 5);
    const voices = o.voices || 3, f = hz(ev.m), amp = ctx.createGain(); amp.gain.value = 0;
    const lp = bq(ctx); lp.type = "lowpass"; lp.Q.value = .6;
    const cut = Math.min(o.bright || 5200, f * (short ? 7 : 9)) * (.6 + .5 * ev.vel); lp.frequency.setValueAtTime(cut * .55, t); lp.frequency.linearRampToValueAtTime(cut, t + atk * 1.5);
    lp.connect(amp); amp.connect(out);
    const oscs = [], sum = ctx.createGain(); sum.gain.value = 1 / Math.sqrt(voices); sum.connect(lp);
    for (let v = 0; v < voices; v++) { const os = osc(ctx); os.setPeriodicWave(periodic(ctx, "bow", WAVE.bow)); os.frequency.value = f;
      os.detune.value = (v - (voices - 1) / 2) * (o.spread || 9) + (rnd() - .5) * 4; os.connect(sum); oscs.push(os); }
    if (!short && ev.dur > .35) vibrato(ctx, oscs, t, stop, 4.6 + rnd() * 1.4, 8 + rnd() * 4, .15 + rnd() * .15);
    const peak = (o.gain || .11) * ev.vel;
    if (trem) { const l = osc(ctx), lg = ctx.createGain(), base = ctx.createGain(); l.frequency.value = 11; lg.gain.value = .45;
      base.gain.value = 0; amp.disconnect(); amp.connect(base); base.connect(out); l.connect(lg); lg.connect(base.gain); l.start(t); l.stop(stop);
      env(base.gain, t, atk, .55, end, rel); amp.gain.value = peak; }
    else if (short) { amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(peak * 1.3, t + atk); amp.gain.setTargetAtTime(peak * .25, t + atk, .05); amp.gain.setTargetAtTime(0, Math.min(end, t + .18), rel); }
    else env(amp.gain, t, atk, peak, end, rel);
    // bow noise: the scratch at the start of a short stroke (on long notes it's masked by the attack anyway)
    if (short || !ev.legato && ev.vel > .7) { const nz = ctx.createBufferSource(); nz.buffer = noiseBuf(ctx); const nf = bq(ctx); nf.type = "bandpass"; nf.frequency.value = Math.min(6000, f * 4); nf.Q.value = 1.5;
      const ng = ctx.createGain(); ng.gain.setValueAtTime(peak * (short ? .35 : .18), t); ng.gain.setTargetAtTime(0, t + .01, short ? .03 : .08);
      nz.connect(nf); nf.connect(ng); ng.connect(out); nz.start(t, rnd()); nz.stop(t + .25); }
    oscs.forEach((os) => { os.start(t); os.stop(stop); });
  }

  // brass: the filter opens as the note speaks (the "blat"), a small scoop into pitch
  function brass(ctx, out, ev, o) {
    const t = ev.t, end = t + ev.dur, short = ev.short, f = hz(ev.m);
    const atk = short ? .03 : (o.atk || .07), rel = short ? .08 : .2, stop = end + rel * 5, amp = ctx.createGain(); amp.gain.value = 0;
    const lp = bq(ctx); lp.type = "lowpass"; lp.Q.value = 1.2;
    const open = Math.min(o.bright || 2600, f * (o.harm || 6)) * (.45 + .7 * ev.vel);
    lp.frequency.setValueAtTime(f * 1.2, t); lp.frequency.linearRampToValueAtTime(open * 1.25, t + atk * 1.3); lp.frequency.setTargetAtTime(open, t + atk * 1.3, .2);
    lp.connect(amp); amp.connect(out); const oscs = [];
    (o.voices || [-5, 5]).forEach((det, i, a) => { const os = osc(ctx); os.setPeriodicWave(periodic(ctx, "brass", WAVE.brass)); os.frequency.value = f;
      os.detune.setValueAtTime(det - (o.scoop == null ? 25 : o.scoop), t); os.detune.linearRampToValueAtTime(det, t + .06);
      const vg = ctx.createGain(); vg.gain.value = 1 / Math.sqrt(a.length); os.connect(vg); vg.connect(lp); oscs.push(os); });
    if (!short && ev.dur > .6) vibrato(ctx, oscs, t, stop, 5, 6, .35);
    const peak = (o.gain || .1) * ev.vel;
    if (short) { amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(peak, t + atk); amp.gain.setTargetAtTime(peak * .4, t + atk, .08); amp.gain.setTargetAtTime(0, end, rel); }
    else env(amp.gain, t, atk, peak, end, rel);
    oscs.forEach((os) => { os.start(t); os.stop(stop); });
  }

  // woodwinds: flute (near-sine with breath), oboe (nasal), clarinet (hollow)
  function wind(ctx, out, ev, o) {
    const t = ev.t, end = t + ev.dur, f = hz(ev.m), atk = o.atk || (ev.legato ? .05 : .08), rel = .12, stop = end + .8;
    const amp = ctx.createGain(); amp.gain.value = 0; const lp = bq(ctx); lp.type = "lowpass"; lp.frequency.value = o.cut || 4500; lp.Q.value = .5;
    lp.connect(amp); amp.connect(out);
    const os = osc(ctx); os.setPeriodicWave(periodic(ctx, o.wave, WAVE[o.wave])); os.frequency.value = f; os.connect(lp);
    if (o.wave === "oboe") { const bp = bq(ctx); bp.type = "peaking"; bp.frequency.value = 1300; bp.Q.value = 1.2; bp.gain.value = 5; lp.disconnect(); lp.connect(bp); bp.connect(amp); }
    vibrato(ctx, [os], t, stop, o.vibRate || 5.2, o.vib || 10, .22);
    const peak = (o.gain || .1) * ev.vel; env(amp.gain, t, atk, peak, end, rel);
    if (o.breath) { const nz = ctx.createBufferSource(); nz.buffer = noiseBuf(ctx); nz.loop = true; const nf = bq(ctx); nf.type = "bandpass"; nf.frequency.value = Math.min(8000, f * 2); nf.Q.value = 2;
      const ng = ctx.createGain(); env(ng.gain, t, atk * .7, peak * o.breath, end, rel); ng.gain.setTargetAtTime(peak * o.breath * .4, t + atk, .1);
      nz.connect(nf); nf.connect(ng); ng.connect(out); nz.start(t, rnd()); nz.stop(stop); }
    os.start(t); os.stop(stop);
  }

  // choir "aah" / "oo": an ensemble of three voices; the vowel formants are static, so they sit on the bus (createMix)
  const VOWEL = { aa: [[750, 1, 7], [1150, .55, 8], [2700, .18, 10]], oo: [[350, 1, 6], [600, .35, 8], [2400, .08, 10]] };
  function choir(ctx, out, ev, o) {
    const t = ev.t, end = t + ev.dur, f = hz(ev.m), atk = o.atk || .35, rel = .45, stop = end + 2.5;
    const amp = ctx.createGain(); amp.gain.value = 0; amp.connect(out);
    const oscs = []; for (let v = 0; v < 3; v++) { const os = osc(ctx); os.setPeriodicWave(periodic(ctx, "choir", WAVE.choir)); os.frequency.value = f;
      os.detune.value = (v - 1) * 9 + (rnd() - .5) * 5; os.connect(amp); oscs.push(os); }
    vibrato(ctx, oscs, t, stop, 4.8 + rnd(), 12, .3);
    env(amp.gain, t, atk, (o.gain || .05) * ev.vel * .66, end, rel); oscs.forEach((os) => { os.start(t); os.stop(stop); });
  }

  // plucked and struck: harp, celesta, glockenspiel, piano-ish (additive partials, each with its own decay)
  function struck(ctx, out, ev, o) {
    const t = ev.t, f = hz(ev.m), parts = o.partials, ring = o.ring || 2, amp = ctx.createGain(); amp.gain.value = (o.gain || .1) * ev.vel; amp.connect(out);
    const lpf = bq(ctx); lpf.type = "lowpass"; lpf.frequency.setValueAtTime(Math.min(12000, f * 10), t); lpf.frequency.setTargetAtTime(Math.min(9000, f * 3), t, .15); lpf.connect(amp);
    parts.forEach(([mult, a, dec]) => { const os = osc(ctx); os.type = "sine"; os.frequency.value = f * mult;
      const g2 = ctx.createGain(); g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(a, t + .003); g2.gain.setTargetAtTime(0, t + .003, ring * dec / 3);
      os.connect(g2); g2.connect(lpf); os.start(t); os.stop(t + ring * dec * 1.8 + .1); });
  }

  // percussion
  function perc(ctx, out, ev, o) {
    const t = ev.t, v = ev.vel, kind = o.kind;
    const tone = (f1, f2, gn, dec, type) => { const os = osc(ctx); os.type = type || "sine"; os.frequency.setValueAtTime(f1, t); os.frequency.exponentialRampToValueAtTime(f2, t + dec * .6);
      const a = ctx.createGain(); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(gn * v, t + .004); a.gain.setTargetAtTime(0, t + .004, dec / 3.5); os.connect(a); a.connect(out); os.start(t); os.stop(t + dec * 2 + .1); };
    const noise = (type, f, q, gn, dec, atk) => { const src = ctx.createBufferSource(); src.buffer = noiseBuf(ctx); src.loop = true;
      const fl = bq(ctx); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const a = ctx.createGain();
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(gn * v, t + (atk || .003)); a.gain.setTargetAtTime(0, t + (atk || .003), dec / 3.5);
      src.connect(fl); fl.connect(a); a.connect(out); src.start(t, rnd()); src.stop(t + (atk || 0) + dec * 2 + .1); };
    if (kind === "timp") { const f = hz(ev.m); tone(f * 1.03, f, .33, 1.3); tone(f * 1.5, f * 1.49, .14, .7); tone(f * 1.99, f * 1.98, .07, .5); noise("lowpass", 420, .7, .25, .09); }
    if (kind === "taiko") { tone(95, 48, .5, .5); tone(180, 90, .16, .18); noise("lowpass", 900, .8, .3, .12); }
    if (kind === "bassdrum") { tone(62, 40, .45, 1.3); noise("lowpass", 300, .6, .25, .3); }
    if (kind === "snare") { noise("bandpass", 2200, .8, .28, .16); noise("highpass", 5000, .5, .1, .1); tone(210, 170, .1, .08, "triangle"); }
    if (kind === "cym") { if (ev.swell) { const src = ctx.createBufferSource(); src.buffer = noiseBuf(ctx); src.loop = true; const fl = bq(ctx); fl.type = "highpass"; fl.frequency.value = 3500;
        const a = ctx.createGain(), end = t + ev.dur; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.001, t + .05); a.gain.exponentialRampToValueAtTime(.16 * v, end); a.gain.setTargetAtTime(0, end, .05);
        src.connect(fl); fl.connect(a); a.connect(out); src.start(t, rnd()); src.stop(end + .4); }
      else { noise("highpass", 4200, .4, .22, 2.6); noise("bandpass", 9000, .8, .1, 1.4); } }
  }

  // the orchestra: instrument -> voice, options, pan, reverb send
  const INST = {
    violins:  { fn: strings, gain: .14, voices: 3, bright: 6000, pan: -.3, send: .32 },
    violas:   { fn: strings, gain: .1, voices: 3, bright: 4200, body: 380, pan: .1, send: .3 },
    celli:    { fn: strings, gain: .09, voices: 3, bright: 3200, body: 260, pan: .3, send: .26 },
    basses:   { fn: strings, gain: .075, voices: 2, bright: 1500, body: 120, pan: .2, send: .22 },
    spicc:    { fn: strings, style: "spicc", gain: .11, voices: 2, bright: 4500, pan: -.15, send: .25 },
    lowspicc: { fn: strings, style: "spicc", gain: .075, voices: 2, bright: 2200, body: 220, pan: .25, send: .22 },
    trem:     { fn: strings, style: "trem", gain: .08, voices: 3, bright: 5500, pan: -.2, send: .38 },
    horns:    { fn: brass, gain: .11, bright: 1500, harm: 5, voices: [-6, 0, 6], pan: -.15, send: .4, scoop: 18 },
    trumpets: { fn: brass, gain: .09, bright: 3800, harm: 8, pan: .15, send: .32 },
    lowbrass: { fn: brass, gain: .07, bright: 1100, harm: 6, voices: [-7, 7], pan: .25, send: .3, scoop: 12 },
    flute:    { fn: wind, wave: "flute", gain: .15, breath: .5, vib: 12, pan: -.1, send: .38 },
    oboe:     { fn: wind, wave: "oboe", gain: .09, cut: 4000, vib: 9, pan: .05, send: .33 },
    clarinet: { fn: wind, wave: "reed", gain: .1, cut: 2600, vib: 5, pan: .12, send: .33 },
    choir:    { fn: choir, gain: .05, pan: 0, send: .5 },
    choiroo:  { fn: choir, vowel: "oo", gain: .06, pan: 0, send: .5 },
    harp:     { fn: struck, partials: [[1, .6, 1], [2, .28, .55], [3, .1, .35], [4, .05, .22]], ring: 2.2, gain: .17, pan: -.35, send: .45 },
    celesta:  { fn: struck, partials: [[1, .7, 1], [4, .3, .25], [7.1, .08, .1]], ring: 1.6, gain: .09, pan: .3, send: .5 },
    glock:    { fn: struck, partials: [[1, .6, 1], [2.76, .3, .5], [5.4, .15, .25]], ring: 1.4, gain: .07, pan: .25, send: .45 },
    piano:    { fn: struck, partials: [[1, .55, 1], [2, .3, .6], [3, .12, .4], [4.02, .06, .3], [5.03, .03, .2]], ring: 2.6, gain: .13, pan: .05, send: .3 },
    timp:     { fn: perc, kind: "timp", gain: 1, pan: .1, send: .3 },
    taiko:    { fn: perc, kind: "taiko", gain: 1, pan: 0, send: .35 },
    bassdrum: { fn: perc, kind: "bassdrum", gain: 1, pan: 0, send: .4 },
    snare:    { fn: perc, kind: "snare", gain: 1, pan: .15, send: .25 },
    cym:      { fn: perc, kind: "cym", gain: 1, pan: -.1, send: .3 },
  };

  /* ================= mix and scheduling ================= */
  function createMix(ctx, dest, opts = {}) {
    const mix = { ctx };
    const out = ctx.createGain(); out.gain.value = 1; out.connect(dest); mix.out = out;
    const master = ctx.createGain(); master.gain.value = opts.gain || .9; mix.master = master;
    const hp = bq(ctx); hp.type = "highpass"; hp.frequency.value = 28;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 2.5; comp.knee.value = 10; comp.attack.value = .02; comp.release.value = .3;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.ratio.value = 20; lim.knee.value = 0; lim.attack.value = .002; lim.release.value = .1;
    if (opts.dry) master.connect(out); // rendered stems: the player compresses the sum live
    else { master.connect(hp); hp.connect(comp); comp.connect(lim); lim.connect(out); }
    const verb = ctx.createConvolver(); verb.buffer = hallIR(ctx); const wet = ctx.createGain(); wet.gain.value = .55; verb.connect(wet); wet.connect(master);
    const buses = {};
    mix.bus = (name) => { if (buses[name]) return buses[name]; const I = INST[name]; if (!I) throw new Error("unknown instrument " + name);
      const b = ctx.createGain(), pn = ctx.createStereoPanner(), sd = ctx.createGain(); pn.pan.value = I.pan || 0; sd.gain.value = I.send || .3;
      let head = b;
      if (I.fn === strings) { // the section's body and air resonances, shared by every note
        const body = bq(ctx); body.type = "peaking"; body.frequency.value = I.body || 450; body.Q.value = 1.1; body.gain.value = 3;
        const air = bq(ctx); air.type = "peaking"; air.frequency.value = 2800; air.Q.value = 1.4; air.gain.value = 2.5;
        b.connect(body); body.connect(air); head = air; }
      if (I.fn === choir) { // vowel formants plus a little of the plain tone underneath
        head = ctx.createGain();
        VOWEL[I.vowel === "oo" ? "oo" : "aa"].forEach(([fr, g0, q]) => { const bp = bq(ctx); bp.type = "bandpass"; bp.frequency.value = fr; bp.Q.value = q;
          const gg = ctx.createGain(); gg.gain.value = g0 * 3; b.connect(bp); bp.connect(gg); gg.connect(head); });
        const low = bq(ctx); low.type = "lowpass"; low.frequency.value = 900; const lg = ctx.createGain(); lg.gain.value = .5; b.connect(low); low.connect(lg); lg.connect(head); }
      head.connect(pn); pn.connect(master); head.connect(sd); sd.connect(verb); return (buses[name] = b); };
    mix.play = (ev) => { const I = INST[ev.inst]; I.fn(ctx, mix.bus(ev.inst), ev, I); };
    mix.setTrack = () => {};
    return mix;
  }
  // Which layers play: `lvls` (a list) when rendering stems; otherwise layered tracks follow mix.intensity like EUSynth
  // (below 1/3 layer 0, below 2/3 adds layer 1, above adds layer 2).
  const levelFor = (mix, C) => { if (!C.layered) return 2; const i = mix.intensity == null ? 1 : mix.intensity; return i < 1 / 3 ? 0 : i < 2 / 3 ? 1 : 2; };
  function scheduleBar(mix, C, bi, when, lvls) {
    const b0 = bi * C.meter, top = lvls ? null : levelFor(mix, C);
    C.byBar[bi].forEach((x) => { if (lvls ? !lvls.includes(x.lvl || 0) : (x.lvl || 0) > top) return;
      mix.play(Object.assign({}, x, { t: when + (x.t - b0) * C.spb, dur: x.dur * C.spb })); });
  }
  const trimOf = (C) => Math.pow(10, ((C.T.trim || 0) + ((g.EU_ORCH_LEVELS || {})[C.id] || 0)) / 20);
  function render(ctx, dest, track, t0 = 0, opts = {}) {
    const C = track.byBar ? track : compile(track); seed = 1; const mix = createMix(ctx, dest, Object.assign({ gain: .9 * trimOf(C) }, opts)), loops = C.once ? 1 : (opts.loops || 1);
    for (let l = 0; l < loops; l++) for (let bi = 0; bi < C.nBars; bi++) scheduleBar(mix, C, bi, t0 + (l * C.nBars + bi) * C.meter * C.spb, opts.lvls);
    return loops * C.seconds;
  }
  /* Renders a track (or some of its layers) to an AudioBuffer for the player. Notes are built a few bars at a time so the
     page doesn't freeze, then the hall's tail past the loop end is folded back onto the start, so the buffer loops with no
     seam (exactly what the next pass would hear). A one-shot keeps its tail instead. Dry: the player compresses live. */
  async function renderBuffer(track, o = {}) {
    const C = track.byBar ? track : compile(track), sr = o.sr || 32000, tail = 3.2, OAC = g.OfflineAudioContext || g.webkitOfflineAudioContext;
    const n = Math.round(C.seconds * sr), ctx = new OAC(2, n + Math.round(tail * sr), sr);
    seed = 1 + (o.seed || 0); const mix = createMix(ctx, ctx.destination, { gain: .9 * trimOf(C), dry: o.dry !== false });
    const pause = o.yield || (() => new Promise((r) => setTimeout(r, 0)));
    for (let bi = 0; bi < C.nBars; bi++) { scheduleBar(mix, C, bi, bi * C.meter * C.spb, o.lvls || null); if (bi % 2 === 1) await pause(); }
    const buf = await ctx.startRendering();
    if (C.once) return buf;
    const out = ctx.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) { const src = buf.getChannelData(ch), dst = out.getChannelData(ch); dst.set(src.subarray(0, n));
      for (let i = n; i < src.length; i++) dst[(i - n) % n] += src[i]; }
    return out;
  }

  g.EUOrch = { compile, createMix, scheduleBar, render, renderBuffer, INST, midiOf, hz };
  g.EU_ORCH_TRACKS = g.EU_ORCH_TRACKS || [];
})(typeof window !== "undefined" ? window : globalThis);
