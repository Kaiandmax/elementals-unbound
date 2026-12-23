/* Elementals Unbound - music player: the API the game calls. Needs palette.js, synth.js, tracks/*.js, orch/*.js and
   levels.js loaded first (order in music/tracks/order.json, then levels.js, then this file).

   Finishes: "orchestral" (default, the Final Fantasy-style score, approved 2026-12-22), "enhanced" and "chip" (the
   original synth score). The orchestra is too heavy to synthesize live, so each orchestral track is rendered to audio in
   the background the first time it's asked for (EUOrch.renderBuffer) and kept in a cache. Until it's ready the enhanced
   version plays, and the player crossfades to the orchestra in time when the render lands. Battles are rendered as
   three stems (one per intensity layer) so setIntensity still adds parts. Common battle music and stingers are
   rendered right after unlock().

     Music.unlock()                  call from the first click/key/touch (browsers start audio only after one)
     Music.play(id, {fade})          loop a track; crossfades from whatever is playing (no-op if it already is)
     Music.stop({fade})              fade out and stop
     Music.stinger(id)               play a one-shot (victory, defeat, card found, promotion) over the music,
                                     ducking it; returns its length in seconds
     Music.setIntensity(x)           0..1; layered tracks (battles) add parts as it rises; applies from the next bar
     Music.setVolume(v)              0..1 master volume
     Music.setFinish(f)              "orchestral" (default), "enhanced" or "chip"
     Music.prepare([ids])            render orchestral tracks ahead of time (e.g. a boss theme before its scene)
     Music.ready(id)                 true once the orchestral version of id is rendered
     Music.sfx(id, {el, pan, vel})   a card-game sound effect (ids in music/sfx/README.md); el = element key for
                                     effects that take their element's colour (card-play, spell-cast, charge)
     Music.loopSfx(id, {vel, pan})   loop a scene sound or ambience bed (bell-alarm, mill-wheel, crowd...) until stopped;
                                     calling it again for the same id just changes vel; one loop per id
     Music.stopSfx(id?, {fade})      stop one loop (fade 0 cuts it dead, e.g. the bell stopping mid-ring), or all of them
     Music.setSfxVolume(v)           0..1, separate from the music volume
     Music.tracks(group?)            [{id, name, group, desc, parents?}]  groups: element dual triple zone battle stinger
     Music.current()                 {id, beat, bar} or null (beat counts from the start of the loop)
   Track ids: see music/tracks/README.md. */
(function (g) {
  const S = () => g.EUSynth, O = () => g.EUOrch, LIST = () => g.EU_TRACKS || [], OLIST = () => g.EU_ORCH_TRACKS || [];
  const compiled = {}, ocompiled = {};
  const get = (id) => { if (!compiled[id]) { const t = LIST().find((x) => x.id === id); if (!t) throw new Error("Music: no track " + id);
    compiled[id] = S().compile(t); } return compiled[id]; };
  const oget = (id) => { if (!(id in ocompiled)) { const t = O() && OLIST().find((x) => x.id === id); ocompiled[id] = t ? O().compile(t) : null; } return ocompiled[id]; };
  let ctx = null, vol = null, sfxBus = null, orchIn = null, cur = null, timer = null, volume = .8, sfxVolume = .8, intensity = 1;
  let orch = !!g.EUOrch; // the orchestral finish is on
  const lastSfx = {}, loops = {};

  function ensure() {
    if (ctx) return ctx;
    const AC = g.AudioContext || g.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); vol = ctx.createGain(); vol.gain.value = volume; vol.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = sfxVolume; sfxBus.connect(ctx.destination);
    // the orchestral stems are rendered dry; they share one gentle compressor and a limiter here
    orchIn = ctx.createGain(); const comp = ctx.createDynamicsCompressor(), lim = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 2.5; comp.knee.value = 10; comp.attack.value = .02; comp.release.value = .3;
    lim.threshold.value = -3; lim.ratio.value = 20; lim.knee.value = 0; lim.attack.value = .002; lim.release.value = .1;
    orchIn.connect(comp); comp.connect(lim); lim.connect(vol);
    return ctx;
  }
  const layerOf = (C) => !C.layered ? 2 : intensity < 1 / 3 ? 0 : intensity < 2 / 3 ? 1 : 2;

  /* ---- orchestral renders: a queue (one at a time) and a cache with a memory cap ---- */
  const OSR = 32000, CAP = 128e6, cache = new Map(), queue = [], failed = new Set();
  let busy = false, bytes = 0;
  const canOrch = (id) => orch && !!O() && !!(g.OfflineAudioContext || g.webkitOfflineAudioContext) && !!oget(id) && !failed.has(id);
  function want(id, front) {
    if (!canOrch(id) || cache.has(id) || (busy && busy === id)) return;
    const i = queue.indexOf(id); if (i >= 0) { if (!front) return; queue.splice(i, 1); }
    front ? queue.unshift(id) : queue.push(id); pump();
  }
  async function pump() {
    if (busy || !queue.length) return; const id = queue.shift(); busy = id;
    try { const C = oget(id), stems = [];
      for (const lv of C.layered ? [[0], [1], [2]] : [null]) stems.push(await O().renderBuffer(C, { sr: OSR, lvls: lv }));
      const size = stems.reduce((a, b) => a + b.length * b.numberOfChannels * 4, 0);
      cache.set(id, { C, stems, size, used: Date.now() }); bytes += size; trim(id); landed(id);
    } catch (e) { failed.add(id); }
    busy = false; setTimeout(pump, 30);
  }
  function trim(keep) {
    const live = new Set([keep, cur && cur.id]);
    while (bytes > CAP) { let old = null; for (const [k, v] of cache) if (!live.has(k) && (!old || v.used < cache.get(old).used)) old = k;
      if (!old) break; bytes -= cache.get(old).size; cache.delete(old); }
  }
  // a render finished: if that track is playing on the synth fallback, crossfade to the orchestra at the same spot
  function landed(id) {
    if (!cur || cur.id !== id || cur.kind !== "synth" || cur.C.once) return;
    const E = cache.get(id), now = Music.current(), same = E.C.nBars === cur.C.nBars && E.C.meter === cur.C.meter && Math.abs(E.C.bpm - cur.C.bpm) < .01;
    const off = same && now ? now.beat * E.C.spb + .06 : 0, old = cur;
    fadeOut(old, 1.6); startBuf(id, 2, off);
  }

  /* ---- playback ---- */
  function look() { return (g.document && g.document.hidden) ? 1.6 : .35; }
  function startTimer() { if (!timer) timer = setInterval(tick, 50); }
  function tick() {
    if (!cur || cur.kind !== "synth") return;
    const now = ctx.currentTime, C = cur.C;
    if (cur.next < now - .05) { cur.next = now + .05; } // fell behind (tab was asleep): rejoin at the next bar
    while (cur.next < now + look()) {
      if (C.once && cur.bar >= C.nBars) { cur = null; return; }
      cur.mix.intensity = intensity;
      S().scheduleBar(cur.mix, C, cur.bar % C.nBars, cur.next);
      cur.marks.push({ t: cur.next, bar: cur.bar % C.nBars }); if (cur.marks.length > 8) cur.marks.shift();
      cur.next += C.meter * C.spb; cur.bar = C.once ? cur.bar + 1 : (cur.bar + 1) % C.nBars;
    }
  }
  function fadeOut(state, fade) {
    const t = ctx.currentTime, gn = state.out.gain;
    gn.cancelScheduledValues(t); gn.setValueAtTime(gn.value, t); gn.linearRampToValueAtTime(0, t + fade);
    if (state.srcs) state.srcs.forEach((x) => { try { x.src.stop(t + fade + .05); } catch (e) {} });
    setTimeout(() => { try { state.out.disconnect(); } catch (e) {} }, (fade + 3) * 1000);
  }
  function startSynth(id, fade) {
    const C = get(id), mix = S().createMix(ctx, vol, { finish: S().finish, intensity });
    mix.setTrack(C);
    const t = ctx.currentTime;
    mix.out.gain.setValueAtTime(0, t); mix.out.gain.linearRampToValueAtTime(1, t + Math.max(.02, fade * .5));
    cur = { id, kind: "synth", C, mix, out: mix.out, bar: 0, next: t + .08, marks: [] };
    startTimer(); tick();
  }
  function startBuf(id, fade, offset) {
    const E = cache.get(id); E.used = Date.now();
    const out = ctx.createGain(); out.connect(orchIn); const t = ctx.currentTime + .04, dur = E.stems[0].duration, off = (offset || 0) % dur;
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(1, t + Math.max(.02, fade * .5));
    const top = layerOf(E.C), srcs = E.stems.map((b, i) => { const src = ctx.createBufferSource(), gn = ctx.createGain();
      src.buffer = b; src.loop = true; gn.gain.value = E.stems.length > 1 && i > top ? 0 : 1; src.connect(gn); gn.connect(out); src.start(t, off); return { src, gn }; });
    cur = { id, kind: "buf", C: E.C, out, srcs, t0: t - off, dur };
  }
  function duck(t0, len) {
    if (!cur) return; const gn = cur.out.gain; gn.cancelScheduledValues(t0); gn.setValueAtTime(gn.value, t0);
    gn.linearRampToValueAtTime(.25, t0 + .1); gn.setValueAtTime(.25, t0 + len); gn.linearRampToValueAtTime(1, t0 + len + .8);
  }
  const COMMON = ["battle-wild", "sting-victory", "sting-defeat", "battle-contract", "sting-card", "sting-manifest", "sting-rankup", "sting-phase", "sting-crown", "battle-crowned"];

  const Music = {
    unlock() { const c = ensure(); if (c && c.state !== "running") c.resume(); if (c && !Music._warm) { Music._warm = true; setTimeout(() => COMMON.forEach((id) => want(id)), 1500); } return !!c; },
    play(id, opts = {}) {
      if (!ensure()) return;
      if (cur && cur.id === id && !cur.C.once) return;
      const fade = opts.fade == null ? .8 : opts.fade;
      get(id); // throws on an unknown id, before anything stops
      if (cur) fadeOut(cur, fade);
      if (orch && cache.has(id)) startBuf(id, fade, 0); else { startSynth(id, fade); want(id, true); }
      ctx.resume();
    },
    stop(opts = {}) { if (!cur) return; fadeOut(cur, opts.fade == null ? .8 : opts.fade); cur = null; },
    stinger(id) {
      if (!ensure()) return 0;
      const t0 = ctx.currentTime + .05; let len;
      if (orch && cache.has(id)) { const E = cache.get(id); E.used = Date.now(); const src = ctx.createBufferSource(); src.buffer = E.stems[0]; src.connect(orchIn); src.start(t0); len = E.C.seconds; }
      else { len = S().render(ctx, vol, get(id), t0, { finish: S().finish }); want(id); } // its own short-lived mix
      duck(t0, len); ctx.resume(); return len;
    },
    prepare(ids) { [].concat(ids || []).forEach((id) => want(id)); },
    ready(id) { return cache.has(id); },
    sfx(id, opts = {}) {
      if (!g.EU_SFX || !ensure()) return 0;
      const now = ctx.currentTime, k = id + (opts.el || ""), q = lastSfx[k] || (lastSfx[k] = []);
      while (q.length && q[0] < now - .08) q.shift();
      if (q.length >= 3) return 0; // a sweeper hitting eight creatures plays three hits, not a wall of them
      q.push(now); if (ctx.state !== "running") ctx.resume();
      try { return g.EU_SFX.play(ctx, sfxBus, id, now + .01 + q.length * .025, Object.assign({ finish: orch ? "orchestral" : S().finish }, opts)); } catch (e) { return 0; }
    },
    loopSfx(id, opts = {}) {
      if (!g.EU_SFX || !g.EU_SFX.SFX[id] || !ensure()) return false;
      if (ctx.state !== "running") ctx.resume();
      const L = loops[id]; if (L) { if (opts.vel != null) L.gn.gain.setTargetAtTime(opts.vel, ctx.currentTime, .3); return true; }
      const gn = ctx.createGain(); gn.gain.value = opts.vel == null ? 1 : opts.vel; gn.connect(sfxBus);
      const lp = loops[id] = { gn, next: ctx.currentTime + .02, timer: 0 };
      const o = Object.assign({ finish: orch ? "orchestral" : S().finish }, opts, { vel: 1 });
      const tick = () => { if (loops[id] !== lp) return; if (lp.next < ctx.currentTime) lp.next = ctx.currentTime + .02; // after a throttled tab
        while (lp.next < ctx.currentTime + .6) { let len = 0; try { len = g.EU_SFX.play(ctx, gn, id, lp.next, o); } catch (e) {} lp.next += Math.max(.2, len || 1); }
        lp.timer = setTimeout(tick, 200); };
      tick(); return true;
    },
    stopSfx(id, opts = {}) {
      const ids = id ? [id] : Object.keys(loops), fade = opts.fade == null ? .4 : opts.fade;
      ids.forEach((k) => { const L = loops[k]; if (!L) return; delete loops[k]; clearTimeout(L.timer);
        const t = ctx.currentTime; L.gn.gain.cancelScheduledValues(t); L.gn.gain.setValueAtTime(L.gn.gain.value, t);
        if (fade > 0) L.gn.gain.setTargetAtTime(0, t, fade / 3); else L.gn.gain.linearRampToValueAtTime(0, t + .015);
        setTimeout(() => L.gn.disconnect(), (fade + .5) * 1000 + 3000); });
    },
    loopingSfx() { return Object.keys(loops); },
    setSfxVolume(v) { sfxVolume = Math.max(0, Math.min(1, +v)); if (sfxBus) sfxBus.gain.setTargetAtTime(sfxVolume, ctx.currentTime, .05); },
    sfxList() { return g.EU_SFX ? Object.entries(g.EU_SFX.SFX).map(([id, x]) => ({ id, group: x.group, desc: x.desc, loop: !!x.loop })) : []; },
    setIntensity(x) {
      intensity = Math.max(0, Math.min(1, +x || 0));
      if (cur && cur.kind === "buf" && cur.srcs.length > 1) { const top = layerOf(cur.C), t = ctx.currentTime;
        cur.srcs.forEach((s, i) => s.gn.gain.setTargetAtTime(i > top ? 0 : 1, t, cur.C.spb * .6)); }
    },
    getIntensity() { return intensity; },
    setVolume(v) { volume = Math.max(0, Math.min(1, +v)); if (vol) vol.gain.setTargetAtTime(volume, ctx.currentTime, .05); },
    setFinish(f) {
      const ok = f === "orchestral" ? !!O() : S().FINISHES.includes(f); if (!ok) return;
      orch = f === "orchestral"; if (!orch) S().finish = f; else S().finish = "enhanced"; // the fallback while a render runs
      if (cur && ctx) { const id = cur.id; fadeOut(cur, .3); cur = null; Music.play(id, { fade: .6 }); }
    },
    getFinish() { return orch ? "orchestral" : S().finish; },
    finishes() { return (O() ? ["orchestral"] : []).concat(S().FINISHES); },
    tracks(group) { return LIST().filter((t) => !group || t.group === group).map((t) => ({ id: t.id, name: t.name, group: t.group, desc: t.desc, parents: t.parents })); },
    info(id) { return orch && oget(id) ? oget(id) : get(id); },
    current() {
      if (!cur || !ctx) return null;
      const now = ctx.currentTime;
      if (cur.kind === "buf") { const beat = (((now - cur.t0) % cur.dur) + cur.dur) % cur.dur / cur.C.spb; return { id: cur.id, beat, bar: Math.floor(beat / cur.C.meter), orchestral: true }; }
      let m = null; for (const x of cur.marks) if (x.t <= now) m = x;
      if (!m) return { id: cur.id, beat: 0, bar: 0 };
      const beat = m.bar * cur.C.meter + (now - m.t) / cur.C.spb;
      return { id: cur.id, beat, bar: Math.floor(beat / cur.C.meter) };
    },
    get context() { return ctx; },
  };
  if (orch && S()) S().finish = "enhanced";
  g.Music = Music;
})(typeof window !== "undefined" ? window : globalThis);
