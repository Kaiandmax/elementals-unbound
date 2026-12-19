/* Elementals Unbound - card-game sound effects, synthesized (no samples). Load after palette.js, before player.js.
   Each effect is a short recipe built from three primitives: tone (an oscillator with a pitch sweep), noise
   (filtered white noise with a sweep) and notes (a quick run of pitched blips in an element's mode).
   Played through Music.sfx(id, {el, pan, vel}); see music/sfx/README.md for the ids and where they go.
   In the "chip" finish the same recipes use square/triangle waves and no filter sweeps, to match the music. */
(function (g) {
  const P = () => g.EU_PALETTE;
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midiOf = (n) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n);
    return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); };
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const cache = new WeakMap();
  function noiseBuf(ctx) { let b = cache.get(ctx); if (b) return b;
    b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = b.getChannelData(0);
    let s = 4242; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; }
    cache.set(ctx, b); return b; }

  // the element's home scale (palette.js), used so card plays and charge chimes sound like their element
  const BASE = { fire: 1, water: 1, earth: 1, wind: 1, lightning: 1 };
  const LEAD = { volcano: "fire", wildfire: "fire", plasma: "lightning", steam: "water", swamp: "earth", ice: "water",
    storm: "water", sand: "wind", metal: "earth", tempest: "wind", geyser: "water", mirage: "wind", aurora: "water",
    ash: "fire", forge: "earth", solar: "fire", glacier: "earth", quicksilver: "lightning", hurricane: "wind", glass: "lightning" };
  function scaleOf(el) {
    const key = BASE[el] ? el : LEAD[el] || "main", s = P().PALETTE[key], sc = P().MODES[s.mode];
    const root = midiOf(s.tonic) + 24; // two octaves up: bright enough to cut through the music
    return (d) => { const i = d - 1, o = Math.floor(i / 7); return root + sc[((i % 7) + 7) % 7] + 12 * o; };
  }

  function make(ctx, out, t, o) {
    const chip = o.finish === "chip", vel = o.vel == null ? 1 : o.vel;
    const trim = ctx.createGain(); trim.gain.value = Math.pow(10, (o.trim || 0) / 20); trim.connect(out); // loudness trim (sfx/levels.js)
    const pan = ctx.createStereoPanner(); pan.pan.value = Math.max(-1, Math.min(1, o.pan || 0)); pan.connect(trim);
    const tone = (p) => { // {type, f0, f1, at, dur, gain, atk, lp}
      const s = t + (p.at || 0), osc = ctx.createOscillator(), a = ctx.createGain();
      osc.type = chip ? (p.type === "sine" || p.type === "triangle" ? "triangle" : "square") : (p.type || "sine");
      osc.frequency.setValueAtTime(p.f0, s);
      if (p.f1) osc.frequency.exponentialRampToValueAtTime(p.f1, s + p.dur * (p.sweep || 1));
      const pk = (p.gain || .3) * vel * (chip ? .6 : 1), atk = p.atk || .004;
      a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(pk, s + atk);
      a.gain.setTargetAtTime(0, s + atk, (p.dur - atk) / 4);
      let head = a;
      if (p.lp && !chip) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = p.lp; a.connect(f); head = f; }
      osc.connect(a); head.connect(pan); osc.start(s); osc.stop(s + p.dur * 1.6 + .05);
    };
    const noise = (p) => { // {type, f0, f1, q, at, dur, gain, atk}
      const s = t + (p.at || 0), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain();
      src.buffer = noiseBuf(ctx); src.loop = true;
      f.type = p.type || "bandpass"; f.Q.value = p.q || 1; f.frequency.setValueAtTime(p.f0, s);
      if (p.f1 && !chip) f.frequency.exponentialRampToValueAtTime(p.f1, s + p.dur);
      const pk = (p.gain || .3) * vel, atk = p.atk || .003;
      a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(pk, s + atk); a.gain.setTargetAtTime(0, s + atk, (p.dur - atk) / 4);
      src.connect(f); f.connect(a); a.connect(pan); src.start(s, (s * 5.3) % .5); src.stop(s + p.dur * 1.6 + .05);
    };
    const notes = (degs, step, p = {}) => { const deg = scaleOf(o.el || "main");
      degs.forEach((d, i) => tone(Object.assign({ type: "triangle", f0: hz(deg(d)), at: (p.at || 0) + i * step, dur: p.dur || .18, gain: p.gain || .16 }, p.o || {}))); };
    return { tone, noise, notes };
  }

  // recipes: (k) => length in seconds
  const SFX = {
    // ---- interface and deck builder ----
    "ui-move":    { group: "ui", desc: "Cursor moves between options.", play: (k) => { k.tone({ type: "triangle", f0: 1400, dur: .035, gain: .08 }); return .06; } },
    "ui-select":  { group: "ui", desc: "Confirm a choice.", play: (k) => { k.tone({ type: "square", f0: 880, dur: .06, gain: .07, lp: 3000 }); k.tone({ type: "square", f0: 1320, at: .05, dur: .08, gain: .07, lp: 3000 }); return .16; } },
    "ui-back":    { group: "ui", desc: "Cancel or close.", play: (k) => { k.tone({ type: "square", f0: 990, f1: 620, dur: .09, gain: .07, lp: 2500 }); return .12; } },
    "ui-error":   { group: "ui", desc: "Can't do that (not enough Energy, deck rule broken).", play: (k) => { k.tone({ type: "square", f0: 220, dur: .09, gain: .08, lp: 1500 }); k.tone({ type: "square", f0: 196, at: .1, dur: .12, gain: .08, lp: 1500 }); return .25; } },
    "deck-add":   { group: "ui", desc: "Card added to a deck: a quick slide and a soft click.", play: (k) => { k.noise({ type: "bandpass", f0: 1800, f1: 3600, q: 1.2, dur: .07, gain: .12 }); k.tone({ type: "triangle", f0: 1047, at: .05, dur: .07, gain: .1 }); return .14; } },
    "deck-remove": { group: "ui", desc: "Card taken out of a deck.", play: (k) => { k.noise({ type: "bandpass", f0: 3200, f1: 1500, q: 1.2, dur: .07, gain: .12 }); k.tone({ type: "triangle", f0: 784, at: .05, dur: .07, gain: .09 }); return .14; } },
    "deck-save":  { group: "ui", desc: "Deck saved: three rising notes.", play: (k) => { k.notes([1, 3, 5], .06, { gain: .12, dur: .14 }); return .32; } },
    // ---- cards ----
    "card-draw":  { group: "card", desc: "A card drawn: a paper swish.", play: (k) => { k.noise({ type: "bandpass", f0: 2500, f1: 5000, q: .9, dur: .12, gain: .13 }); return .16; } },
    "card-play":  { group: "card", desc: "A card played to the board: a whoosh and a two-note figure in its element's mode (pass el).", play: (k) => { k.noise({ type: "lowpass", f0: 900, f1: 2500, q: .5, dur: .12, gain: .14 }); k.notes([1, 5], .06, { at: .05, gain: .13, dur: .16 }); return .3; } },
    "spell-cast": { group: "card", desc: "A spell or reaction: a rising zip and a three-note run in its element's mode (pass el).", play: (k) => { k.tone({ type: "sawtooth", f0: 300, f1: 1800, dur: .16, gain: .07, lp: 3500 }); k.notes([1, 3, 5], .045, { at: .08, gain: .12, dur: .13 }); return .32; } },
    "card-reveal": { group: "card", desc: "A card turned face up (loot, drops, the shop): a shimmer.", play: (k) => { k.noise({ type: "highpass", f0: 6000, q: .7, dur: .35, gain: .06, atk: .08 }); k.notes([5, 8, 10, 12], .05, { gain: .09, dur: .3, o: { type: "sine" } }); return .6; } },
    "charge":     { group: "card", desc: "Charge gained: one small chime on the element's tonic (pass el).", play: (k) => { k.notes([8], 0, { gain: .1, dur: .25, o: { type: "sine" } }); return .3; } },
    "manifest":   { group: "card", desc: "A Manifest arrives: a low boom and a rising swell (the sting-manifest music cue can play over it).", play: (k) => { k.tone({ type: "sine", f0: 110, f1: 38, dur: .7, gain: .45, sweep: .6 }); k.noise({ type: "lowpass", f0: 300, f1: 4000, q: .7, dur: .9, gain: .12, atk: .5 }); k.notes([1, 5, 8], .09, { at: .35, gain: .12, dur: .5 }); return 1.4; } },
    // ---- combat ----
    "attack":     { group: "combat", desc: "A creature attacks: a fast whoosh.", play: (k) => { k.noise({ type: "bandpass", f0: 600, f1: 2400, q: 1.4, dur: .16, gain: .16 }); return .2; } },
    "hit":        { group: "combat", desc: "Damage to a creature: a thud.", play: (k) => { k.tone({ type: "sine", f0: 180, f1: 70, dur: .14, gain: .4 }); k.noise({ type: "lowpass", f0: 1200, q: .7, dur: .06, gain: .16 }); return .2; } },
    "hit-face":   { group: "combat", desc: "Damage to a player: a heavier impact with a low drop.", play: (k) => { k.tone({ type: "sine", f0: 140, f1: 45, dur: .28, gain: .5 }); k.noise({ type: "lowpass", f0: 2000, f1: 400, q: .7, dur: .18, gain: .2 }); return .35; } },
    "block":      { group: "combat", desc: "A blocker steps in: a dull metallic clang.", play: (k) => { [520, 787, 1213].forEach((f, i) => k.tone({ type: "triangle", f0: f, dur: .3, gain: .09 - i * .02 })); k.noise({ type: "bandpass", f0: 3000, q: 2, dur: .05, gain: .12 }); return .35; } },
    "barrier":    { group: "combat", desc: "A Barrier breaks: glassy crack.", play: (k) => { k.noise({ type: "highpass", f0: 4000, q: .8, dur: .12, gain: .14 }); [2200, 3100].forEach((f, i) => k.tone({ type: "sine", f0: f, f1: f * .8, at: i * .02, dur: .18, gain: .06 })); return .25; } },
    "destroy":    { group: "combat", desc: "A creature is destroyed: a falling crumble.", play: (k) => { k.tone({ type: "triangle", f0: 400, f1: 90, dur: .4, gain: .16 }); k.noise({ type: "lowpass", f0: 1500, f1: 200, q: .6, dur: .4, gain: .16 }); return .5; } },
    "heal":       { group: "combat", desc: "Life or health restored: a bright rising arpeggio.", play: (k) => { k.notes([1, 3, 5, 8], .05, { gain: .1, dur: .22, o: { type: "sine" } }); return .45; } },
    "buff":       { group: "combat", desc: "A creature grows stronger: two rising notes.", play: (k) => { k.notes([5, 8], .07, { gain: .11, dur: .18 }); return .3; } },
    "freeze":     { group: "combat", desc: "Frozen: an icy glass glint.", play: (k) => { [2637, 3136, 3951].forEach((f, i) => k.tone({ type: "sine", f0: f, at: i * .03, dur: .35, gain: .05 })); k.noise({ type: "highpass", f0: 5000, q: .6, dur: .25, gain: .05 }); return .45; } },
    "bounce":     { group: "combat", desc: "A creature returned to hand: a quick reverse swish.", play: (k) => { k.noise({ type: "bandpass", f0: 4000, f1: 1200, q: 1, dur: .15, gain: .13 }); k.tone({ type: "triangle", f0: 900, f1: 1400, dur: .12, gain: .06 }); return .2; } },
    // ---- turns ----
    "turn-start": { group: "turn", desc: "Your turn begins: a soft bell.", play: (k) => { k.tone({ type: "sine", f0: 1175, dur: .5, gain: .12 }); k.tone({ type: "sine", f0: 2350, dur: .3, gain: .04 }); return .55; } },
    "turn-enemy": { group: "turn", desc: "The enemy's turn begins: a lower bell.", play: (k) => { k.tone({ type: "sine", f0: 784, dur: .5, gain: .12 }); k.tone({ type: "sine", f0: 1568, dur: .3, gain: .04 }); return .55; } },
  };

  // target peak per group (dBFS); music sits near -16 dBFS RMS with peaks around -2, so impacts land just under it
  const PEAK = { ui: -15, card: -11, combat: -8, turn: -13 };
  Object.entries(SFX).forEach(([id, x]) => { x.peak = x.peak || PEAK[x.group]; });
  SFX.manifest.peak = -5; SFX.attack.peak = -11; SFX["card-draw"].peak = -14;

  function play(ctx, out, id, t, opts = {}) {
    const s = SFX[id]; if (!s) throw new Error("no sound effect " + id);
    const finish = opts.finish || "enhanced", lv = (g.EU_SFX_LEVELS || {})[id];
    const trim = opts.trim != null ? opts.trim : (lv && lv[finish]) || 0;
    return s.play(make(ctx, out, t, Object.assign({}, opts, { finish, trim })));
  }
  g.EU_SFX = { SFX, play, ids: () => Object.keys(SFX) };
})(typeof window !== "undefined" ? window : globalThis);
