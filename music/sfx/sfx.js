/* Elementals Unbound - card-game sound effects, synthesized (no samples). Load after palette.js, before player.js.
   Each effect is a short recipe built from three primitives: tone (an oscillator with a pitch sweep), noise
   (filtered white noise with a sweep) and notes (a quick run of pitched blips in an element's mode).
   Played through Music.sfx(id, {el, pan, vel}); see music/sfx/README.md for the ids and where they go.
   In the "chip" finish the same recipes use square/triangle waves and no filter sweeps, to match the music.
   In the "orchestral" finish (the game's default) the musical blips become plucked harp and celesta notes, the
   interface clicks and turn bells get orchestral versions (recipe field `orch`), and everything but the ambience
   beds goes through a short hall so it sits in the same room as the score. */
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
  // one small hall per output bus (orchestral finish): a 0.9 s decaying stereo noise impulse, mixed in low
  const halls = new WeakMap();
  function hallOf(ctx, out) { let h = halls.get(out); if (h) return h;
    const sr = ctx.sampleRate, n = Math.ceil(sr * .9), ir = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let s = 977 + c * 131;
      for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; const t = i / sr;
        d[i] = (s / 1073741823.5 - 1) * Math.exp(-t * 7.7) * Math.min(1, t / .012); } }
    const cv = ctx.createConvolver(), lp = ctx.createBiquadFilter(), wet = ctx.createGain();
    cv.buffer = ir; lp.type = "lowpass"; lp.frequency.value = 5000; wet.gain.value = .22;
    cv.connect(lp); lp.connect(wet); wet.connect(out); h = cv; halls.set(out, h); return h; }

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
    const chip = o.finish === "chip", orch = o.finish === "orchestral", vel = o.vel == null ? 1 : o.vel;
    const trim = ctx.createGain(); trim.gain.value = Math.pow(10, (o.trim || 0) / 20); trim.connect(out); // loudness trim (sfx/levels.js)
    if (orch && o.hall) trim.connect(hallOf(ctx, out));
    const pan = ctx.createStereoPanner(); pan.pan.value = Math.max(-1, Math.min(1, o.pan || 0)); pan.connect(trim);
    const tone = (p) => { // {type, f0, f1, at, dur, gain, atk, lp}
      const s = t + (p.at || 0), osc = ctx.createOscillator(), a = ctx.createGain();
      osc.type = chip ? (p.type === "sine" || p.type === "triangle" ? "triangle" : "square") : (p.type || "sine");
      osc.frequency.setValueAtTime(p.f0, s);
      if (p.f1) osc.frequency.exponentialRampToValueAtTime(p.f1, s + p.dur * (p.sweep || 1));
      const pk = (p.gain || .3) * vel * (chip ? .6 : 1), atk = p.atk || .004;
      a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(pk, s + atk);
      a.gain.setTargetAtTime(0, s + atk + (p.hold || 0), Math.max(.005, (p.dur - atk) / 4));
      let head = a;
      if (p.lp && !chip) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = p.lp; a.connect(f); head = f; }
      osc.connect(a); head.connect(pan); osc.start(s); osc.stop(s + (p.hold || 0) + p.dur * 1.6 + .05);
    };
    const noise = (p) => { // {type, f0, f1, q, at, dur, gain, atk}
      const s = t + (p.at || 0), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain();
      src.buffer = noiseBuf(ctx); src.loop = true;
      f.type = p.type || "bandpass"; f.Q.value = p.q || 1; f.frequency.setValueAtTime(p.f0, s);
      if (p.f1 && !chip) f.frequency.exponentialRampToValueAtTime(p.f1, s + p.dur);
      const pk = (p.gain || .3) * vel, atk = p.atk || .003;
      a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(pk, s + atk); a.gain.setTargetAtTime(0, s + atk + (p.hold || 0), Math.max(.005, (p.dur - atk) / 4));
      src.connect(f); f.connect(a); a.connect(pan); src.start(s, (s * 5.3 + (p.seed || 0)) % .9); src.stop(s + (p.hold || 0) + p.dur * 1.6 + .05);
    };
    // a plucked or struck orchestral note: harp (warm, a few partials) or celesta (bell-like, bright)
    const KIND = { harp: [[1, 1], [2, .32], [3, .1], [4, .04]], celesta: [[1, 1], [2, .12], [4.02, .22], [6.1, .05]] };
    const pluck = (f, at, dur, gain, kind = "harp") => KIND[kind].forEach(([r, gg], j) =>
      tone({ type: "sine", f0: f * r, at, dur: dur / (1 + j * .6), gain: gain * gg, atk: kind === "harp" ? .003 : .0015 }));
    const notes = (degs, step, p = {}) => { const deg = scaleOf(o.el || "main");
      if (orch) return degs.forEach((d, i) => pluck(hz(deg(d)), (p.at || 0) + i * step, (p.dur || .18) * 2.2, (p.gain || .16) * .9,
        p.o && p.o.type === "sine" ? "celesta" : "harp"));
      degs.forEach((d, i) => tone(Object.assign({ type: "triangle", f0: hz(deg(d)), at: (p.at || 0) + i * step, dur: p.dur || .18, gain: p.gain || .16 }, p.o || {}))); };
    const mainHz = (d) => hz(scaleOf("main")(d));
    // a timpani stroke: a pitched drum that sags a little in pitch, two inharmonic partials and a felt mallet thump
    const timp = (f, at, dur, gain) => {
      [[1, 1], [1.5, .3], [1.98, .16]].forEach(([r, gg], j) =>
        tone({ type: "sine", f0: f * r, f1: f * r * .985, at, dur: dur / (1 + j * .7), gain: gain * gg, atk: .004 }));
      noise({ type: "lowpass", f0: 500, q: .5, at, dur: .05, gain: gain * .35 });
    };
    // a bowed low-string note (celli and basses): two detuned saws through a lowpass, f1 for a slide
    const bowed = (f, at, dur, gain, p = {}) => [1.003, .997].forEach((d) =>
      tone({ type: "sawtooth", f0: f * d, f1: p.f1 ? p.f1 * d : 0, sweep: p.sweep, at, dur, gain: gain * .5, atk: p.atk || .02, hold: p.hold || 0, lp: p.lp || 900 }));
    return { tone, noise, notes, pluck, mainHz, timp, bowed };
  }

  // recipes: (k) => length in seconds
  const SFX = {
    // ---- interface and deck builder ----
    "ui-move":    { group: "ui", desc: "Cursor moves between options.", play: (k) => { k.tone({ type: "triangle", f0: 1400, dur: .035, gain: .08 }); return .06; },
      orch: (k) => { k.pluck(k.mainHz(12), 0, .09, .07, "celesta"); return .1; } },
    "ui-select":  { group: "ui", desc: "Confirm a choice.", play: (k) => { k.tone({ type: "square", f0: 880, dur: .06, gain: .07, lp: 3000 }); k.tone({ type: "square", f0: 1320, at: .05, dur: .08, gain: .07, lp: 3000 }); return .16; },
      orch: (k) => { k.pluck(k.mainHz(5), 0, .3, .1); k.pluck(k.mainHz(8), .055, .4, .1); return .3; } },
    "ui-back":    { group: "ui", desc: "Cancel or close.", play: (k) => { k.tone({ type: "square", f0: 990, f1: 620, dur: .09, gain: .07, lp: 2500 }); return .12; },
      orch: (k) => { k.pluck(k.mainHz(8), 0, .25, .09); k.pluck(k.mainHz(4), .06, .35, .09); return .3; } },
    "ui-error":   { group: "ui", desc: "Can't do that (not enough Energy, deck rule broken).", play: (k) => { k.tone({ type: "square", f0: 220, dur: .09, gain: .08, lp: 1500 }); k.tone({ type: "square", f0: 196, at: .1, dur: .12, gain: .08, lp: 1500 }); return .25; },
      orch: (k) => { [[0, 110], [.11, 103.8]].forEach(([at, f]) => { k.pluck(f, at, .3, .25); k.noise({ type: "bandpass", f0: 600, q: 2, at, dur: .02, gain: .05 }); }); return .4; } }, // low pizzicato, a semitone down
    "deck-add":   { group: "ui", desc: "Card added to a deck: a quick slide and a soft click.", play: (k) => { k.noise({ type: "bandpass", f0: 1800, f1: 3600, q: 1.2, dur: .07, gain: .12 }); k.tone({ type: "triangle", f0: 1047, at: .05, dur: .07, gain: .1 }); return .14; } },
    "deck-remove": { group: "ui", desc: "Card taken out of a deck.", play: (k) => { k.noise({ type: "bandpass", f0: 3200, f1: 1500, q: 1.2, dur: .07, gain: .12 }); k.tone({ type: "triangle", f0: 784, at: .05, dur: .07, gain: .09 }); return .14; } },
    "deck-save":  { group: "ui", desc: "Deck saved: three rising notes.", play: (k) => { k.notes([1, 3, 5], .06, { gain: .12, dur: .14 }); return .32; } },
    // ---- cards ----
    "card-draw":  { group: "card", desc: "A card drawn: a paper swish.", play: (k) => { k.noise({ type: "bandpass", f0: 2500, f1: 5000, q: .9, dur: .12, gain: .13 }); return .16; } },
    "card-play":  { group: "card", desc: "A card played to the board: a whoosh and a two-note figure in its element's mode (pass el).", play: (k) => { k.noise({ type: "lowpass", f0: 900, f1: 2500, q: .5, dur: .12, gain: .14 }); k.notes([1, 5], .06, { at: .05, gain: .13, dur: .16 }); return .3; } },
    "spell-cast": { group: "card", desc: "A spell or reaction: a rising zip and a three-note run in its element's mode (pass el).", play: (k) => { k.tone({ type: "sawtooth", f0: 300, f1: 1800, dur: .16, gain: .07, lp: 3500 }); k.notes([1, 3, 5], .045, { at: .08, gain: .12, dur: .13 }); return .32; },
      orch: (k) => { k.noise({ type: "bandpass", f0: 800, f1: 3000, q: .8, dur: .16, gain: .06 }); k.notes([-2, 1, 3, 5, 8], .028, { gain: .09, dur: .12 }); k.notes([10], 0, { at: .15, gain: .08, dur: .2, o: { type: "sine" } }); return .5; } }, // harp glissando up into a celesta note
    "card-reveal": { group: "card", desc: "A card turned face up (loot, drops, the shop): a shimmer.", play: (k) => { k.noise({ type: "highpass", f0: 6000, q: .7, dur: .35, gain: .06, atk: .08 }); k.notes([5, 8, 10, 12], .05, { gain: .09, dur: .3, o: { type: "sine" } }); return .6; } },
    "charge":     { group: "card", desc: "Charge gained: one small chime on the element's tonic (pass el).", play: (k) => { k.notes([8], 0, { gain: .1, dur: .25, o: { type: "sine" } }); return .3; } },
    "manifest":   { group: "card", desc: "A Manifest arrives: a low boom and a rising swell (the sting-manifest music cue can play over it).", play: (k) => { k.tone({ type: "sine", f0: 110, f1: 38, dur: .7, gain: .45, sweep: .6 }); k.noise({ type: "lowpass", f0: 300, f1: 4000, q: .7, dur: .9, gain: .12, atk: .5 }); k.notes([1, 5, 8], .09, { at: .35, gain: .12, dur: .5 }); return 1.4; },
      orch: (k) => { const D2 = k.mainHz(1) / 8; // a timpani roll swelling under a cymbal, then the full low strings on the downbeat with a harp sweep in the element's mode
        for (let i = 0; i < 11; i++) k.timp(D2, i * .044, .18, .1 + i * .022);
        k.noise({ type: "highpass", f0: 2500, f1: 6000, q: .5, dur: .3, gain: .05, atk: .42 });
        k.timp(D2, .5, 1.1, .5); k.timp(D2 * 1.5, .5, .8, .18);
        [[1, .2], [1.5, .14], [2, .12], [3, .06]].forEach(([r, gg]) => k.bowed(D2 * r, .5, .7, gg, { atk: .03, hold: .35, lp: 1300 }));
        k.notes([1, 3, 5, 8, 10, 12], .035, { at: .56, gain: .1, dur: .3 }); return 1.4; } },
    // ---- combat ----
    "attack":     { group: "combat", desc: "A creature attacks: a fast whoosh.", play: (k) => { k.noise({ type: "bandpass", f0: 600, f1: 2400, q: 1.4, dur: .16, gain: .16 }); return .2; } },
    "hit":        { group: "combat", desc: "Damage to a creature: a thud.", play: (k) => { k.tone({ type: "sine", f0: 180, f1: 70, dur: .14, gain: .4 }); k.noise({ type: "lowpass", f0: 1200, q: .7, dur: .06, gain: .16 }); return .2; },
      orch: (k) => { k.timp(k.mainHz(5) / 8, 0, .35, .34); k.bowed(k.mainHz(1) / 4, 0, .09, .12, { atk: .006, lp: 1500 }); return .3; } }, // a timpani stroke and a short cello stab
    "hit-face":   { group: "combat", desc: "Damage to a player: a heavier impact with a low drop.", play: (k) => { k.tone({ type: "sine", f0: 140, f1: 45, dur: .28, gain: .5 }); k.noise({ type: "lowpass", f0: 2000, f1: 400, q: .7, dur: .18, gain: .2 }); return .35; },
      orch: (k) => { const D2 = k.mainHz(1) / 8; k.timp(D2, 0, .7, .46); // low timpani and a celli+basses sforzando sagging a semitone
        k.bowed(D2, 0, .42, .2, { f1: D2 * .944, atk: .008, lp: 700 }); k.bowed(D2 * 2, 0, .36, .12, { f1: D2 * 2 * .944, atk: .008, lp: 1100 });
        k.noise({ type: "highpass", f0: 4000, q: .6, dur: .2, gain: .035 }); return .55; } },
    "block":      { group: "combat", desc: "A blocker steps in: a dull metallic clang.", play: (k) => { [520, 787, 1213].forEach((f, i) => k.tone({ type: "triangle", f0: f, dur: .3, gain: .09 - i * .02 })); k.noise({ type: "bandpass", f0: 3000, q: 2, dur: .05, gain: .12 }); return .35; } },
    "barrier":    { group: "combat", desc: "A Barrier breaks: glassy crack.", play: (k) => { k.noise({ type: "highpass", f0: 4000, q: .8, dur: .12, gain: .14 }); [2200, 3100].forEach((f, i) => k.tone({ type: "sine", f0: f, f1: f * .8, at: i * .02, dur: .18, gain: .06 })); return .25; } },
    "destroy":    { group: "combat", desc: "A creature is destroyed: a falling crumble.", play: (k) => { k.tone({ type: "triangle", f0: 400, f1: 90, dur: .4, gain: .16 }); k.noise({ type: "lowpass", f0: 1500, f1: 200, q: .6, dur: .4, gain: .16 }); return .5; },
      orch: (k) => { [8, 5, 3, 1].forEach((d, i) => k.pluck(k.mainHz(d) / 4, i * .07, .4, .15)); // a falling low harp, a cello sliding down, a soft timpani to close
        k.bowed(k.mainHz(1) / 4, 0, .45, .09, { f1: k.mainHz(1) / 6, atk: .04, lp: 900 }); k.timp(k.mainHz(1) / 8, .24, .5, .22); return .65; } },
    "heal":       { group: "combat", desc: "Life or health restored: a bright rising arpeggio.", play: (k) => { k.notes([1, 3, 5, 8], .05, { gain: .1, dur: .22, o: { type: "sine" } }); return .45; } },
    "buff":       { group: "combat", desc: "A creature grows stronger: two rising notes.", play: (k) => { k.notes([5, 8], .07, { gain: .11, dur: .18 }); return .3; } },
    "freeze":     { group: "combat", desc: "Frozen: an icy glass glint.", play: (k) => { [2637, 3136, 3951].forEach((f, i) => k.tone({ type: "sine", f0: f, at: i * .03, dur: .35, gain: .05 })); k.noise({ type: "highpass", f0: 5000, q: .6, dur: .25, gain: .05 }); return .45; } },
    "bounce":     { group: "combat", desc: "A creature returned to hand: a quick reverse swish.", play: (k) => { k.noise({ type: "bandpass", f0: 4000, f1: 1200, q: 1, dur: .15, gain: .13 }); k.tone({ type: "triangle", f0: 900, f1: 1400, dur: .12, gain: .06 }); return .2; } },
    // ---- turns ----
    "turn-start": { group: "turn", desc: "Your turn begins: a soft bell.", play: (k) => { k.tone({ type: "sine", f0: 1175, dur: .5, gain: .12 }); k.tone({ type: "sine", f0: 2350, dur: .3, gain: .04 }); return .55; },
      orch: (k) => { k.pluck(k.mainHz(5), 0, .7, .1, "celesta"); k.pluck(k.mainHz(8), .09, .9, .1, "celesta"); return .8; } },
    "turn-enemy": { group: "turn", desc: "The enemy's turn begins: a lower bell.", play: (k) => { k.tone({ type: "sine", f0: 784, dur: .5, gain: .12 }); k.tone({ type: "sine", f0: 1568, dur: .3, gain: .04 }); return .55; },
      orch: (k) => { k.pluck(k.mainHz(1) / 2, 0, .8, .14); k.pluck(k.mainHz(5) / 4, 0, .9, .18); return .8; } }, // a low harp fifth
    // ---- Book 1 scenes (story/book1/scenes/): bells, crashes and small foley, as scene steps ----
    "bell-alarm": { group: "scene", loop: true, desc: "The gate bell (Prologue P3): a hard alarm, struck fast with no gaps, unlike any other bell. Loops with Music.loopSfx('bell-alarm') until the player reaches the meadow; Music.stopSfx cuts it mid-ring.",
      play: (k) => { for (let i = 0; i < 4; i++) bell(k, 698 * (i % 2 ? .997 : 1), i * .3, 1.1, .11); return 1.2; } },
    "bell-hand":  { group: "scene", desc: "Hattie's hand bell (the day-one warning bell, the dusk bell): a small bright bell shaken five times.",
      play: (k) => { for (let i = 0; i < 5; i++) bell(k, 1568, i * .17, .5, .07 - i * .006); return 1.4; } },
    "duel-start": { group: "scene", desc: "A duel begins in the square (Chapter 7): one drum stroke and a small bell.",
      play: (k) => { k.tone({ type: "sine", f0: 95, f1: 48, dur: .5, gain: .5 }); k.noise({ type: "lowpass", f0: 900, q: .6, dur: .12, gain: .2 }); bell(k, 1175, .12, .7, .06); return .9; } },
    "crash":      { group: "scene", desc: "A roof comes down offscreen (Prologue P6, P3's porch beam): a long low collapse with sparks crackling up after it.",
      play: (k) => { k.tone({ type: "sine", f0: 80, f1: 30, dur: 1.6, gain: .5, sweep: .7 });
        k.noise({ type: "lowpass", f0: 2600, f1: 160, q: .6, dur: 2.2, gain: .3, atk: .02 });
        k.noise({ type: "bandpass", f0: 500, f1: 180, q: .8, dur: 1.4, gain: .2, at: .25 });
        for (let i = 0; i < 14; i++) k.noise({ type: "highpass", f0: 3000 + (i * 997) % 3000, q: 1, at: .5 + i * .11 + (i * 37 % 7) * .012, dur: .03, gain: .09 - i * .005 });
        return 2.4; } },
    "door-bang":  { group: "scene", desc: "A door flung open against the wall (Tilly runs in, Chapter 1).",
      play: (k) => { k.tone({ type: "sine", f0: 130, f1: 55, dur: .18, gain: .45 }); k.noise({ type: "lowpass", f0: 1800, f1: 500, q: .8, dur: .12, gain: .25 }); k.tone({ type: "triangle", f0: 310, f1: 290, at: .02, dur: .25, gain: .05 }); return .35; } },
    "pen-scratch": { group: "scene", desc: "A pen on paper, one stroke (Teo writing a name: one per letter, Chapter 2).",
      play: (k) => { k.noise({ type: "bandpass", f0: 5200, f1: 4200, q: 3, dur: .09, gain: .1, atk: .01 }); k.noise({ type: "bandpass", f0: 4600, q: 4, at: .08, dur: .05, gain: .07 }); return .18; } },
    "chalk":      { group: "scene", desc: "Chalk on a board, a short word (the bracket, Chapter 6).",
      play: (k) => { [0, .14, .3].forEach((t, i) => k.noise({ type: "bandpass", f0: 2600 + i * 300, f1: 2200, q: 5, at: t, dur: .11, gain: .1, atk: .01 }));
        k.tone({ type: "triangle", f0: 2400, at: .3, dur: .05, gain: .02 }); return .5; } },
    "door-creak": { group: "scene", desc: "A wooden door swung open on old hinges (Chapter 5 P1b, doors opening along the street; the inn door, Chapter 6 P3b).",
      play: (k) => { k.tone({ type: "sawtooth", f0: 170, f1: 250, dur: .55, hold: .2, gain: .04, lp: 1200, atk: .05 });
        for (let i = 0; i < 16; i++) k.noise({ type: "bandpass", f0: 900 + i * 25, q: 6, at: .02 + i * .034 - i * i * .0006, dur: .02, gain: .07 - i * .002 });
        k.tone({ type: "sine", f0: 150, f1: 90, at: .62, dur: .08, gain: .08 }); return .8; } },
    "cup-down":   { group: "scene", desc: "A wooden cup set down on a table (the inn, Chapter 6 P3b): a small knock and a rattle.",
      play: (k) => { k.tone({ type: "sine", f0: 240, f1: 170, dur: .08, gain: .3 }); k.noise({ type: "bandpass", f0: 1800, q: 2, dur: .03, gain: .12 });
        k.tone({ type: "triangle", f0: 900, at: .07, dur: .05, gain: .03 }); k.noise({ type: "bandpass", f0: 2400, q: 2, at: .07, dur: .02, gain: .05 }); return .25; } },
    "cockerel":   { group: "scene", desc: "A cockerel crowing from a yard across town (Chapter 5, dawn of day one): once, a little distant.",
      play: (k) => { crow(k); return 1.5; } },
    // ---- ambience beds: loop with Music.loopSfx(id), stop with Music.stopSfx(id, {fade}) ----
    "mill-wheel": { group: "ambience", loop: true, desc: "Calder Mill's wheel, close and steady: water spilling, paddles slapping, the axle's creak. One turn per loop. Prologue P6-P8, Chapters 1, 2, 6, 9.", play: (k) => wheel(k, 2.4) },
    "mill-wheel-fast": { group: "ambience", loop: true, desc: "The wheel with the sluice open (Chapter 1, after the sluice job): the same sound, turning faster.", play: (k) => wheel(k, 1.7) },
    "mill-wheel-slow": { group: "ambience", loop: true, desc: "The wheel at night with the sluice down (Chapter 6): slow and quiet.", play: (k) => wheel(k, 3.4, .7) },
    "fire-crackle": { group: "ambience", loop: true, desc: "The town burning, a street away (Prologue P5-P6): a low roar and crackle.",
      play: (k) => { bed(k, { type: "lowpass", f0: 420, q: .5, gain: .22, seed: .3 }, 2.5, .6);
        for (let i = 0; i < 9; i++) k.noise({ type: "highpass", f0: 2500 + (i * 1373) % 3500, q: .9, at: .1 + i * .27 + (i * 53 % 9) * .02, dur: .025, gain: .03 + (i % 3) * .012 });
        return 2.5; } },
    "crowd":      { group: "ambience", loop: true, desc: "A crowd murmuring (the fair, the examiner's arrival, the duelling ground): voices without words.",
      play: (k) => { for (let i = 0; i < 6; i++) k.noise({ type: "bandpass", f0: 420 + (i * 173) % 500, f1: 380 + (i * 211) % 520, q: 3, at: i * .4, dur: .6, gain: .12, atk: .25, hold: .6, seed: i * .13 });
        bed(k, { type: "bandpass", f0: 700, q: .8, gain: .07, seed: .5 }, 2.6, .6); return 2.6; } },
    "river":      { group: "ambience", loop: true, desc: "The river Brindle running by: a soft wash with a little burble.",
      play: (k) => { bed(k, { type: "lowpass", f0: 1100, q: .4, gain: .2, seed: .7 }, 3.2, .7);
        for (let i = 0; i < 6; i++) k.tone({ type: "sine", f0: 500 + (i * 211) % 400, f1: 800 + (i * 157) % 500, at: .3 + i * .45, dur: .06, gain: .025 });
        return 3.2; } },
    "millstones": { group: "ambience", loop: true, desc: "The millstones grinding (Chapter 1 chores, inside the mill): a low stone rumble with grit, under the wheel.",
      play: (k) => { bed(k, { type: "lowpass", f0: 240, q: .5, gain: .4, seed: .21 }, 2.4, .5);
        bed(k, { type: "bandpass", f0: 900, q: 1.2, gain: .05, seed: .37 }, 2.4, .5);
        [[46, .1], [92, .035]].forEach(([f, gain]) => k.tone({ type: "sine", f0: f, f1: f * .97, atk: 1, hold: .2, dur: 2.2, gain })); // one slow swell per turn of the stone
        for (let i = 0; i < 5; i++) k.noise({ type: "bandpass", f0: 1400 + (i * 433) % 900, q: 2, at: .2 + i * .45 + (i * 29 % 7) * .02, dur: .05, gain: .03 });
        return 2.4; } },
    "market":     { group: "ambience", loop: true, desc: "Market chatter (Brindle Ford square by day, Chapter 2): busier and brighter than the crowd, a stall-holder calling now and then, a cart rolling by.",
      play: (k) => { for (let i = 0; i < 8; i++) k.noise({ type: "bandpass", f0: 480 + (i * 191) % 700, f1: 420 + (i * 233) % 760, q: 3.5, at: i * .42, dur: .5, gain: .11, atk: .12, hold: .35, seed: i * .11 });
        [[.8, 620, 880], [2.3, 760, 540]].forEach(([at, a, b]) => k.noise({ type: "bandpass", f0: a, f1: b, q: 7, at, dur: .5, gain: .16, atk: .05, hold: .25 }));
        for (let i = 0; i < 6; i++) k.noise({ type: "lowpass", f0: 300, q: 1.5, at: 1.4 + i * .09, dur: .06, gain: .06 });
        bed(k, { type: "bandpass", f0: 800, q: .7, gain: .08, seed: .45 }, 3.4, .6); return 3.4; } },
    "smithy":     { group: "ambience", loop: true, desc: "A hammer at the smithy across the square (Chapter 2 market): metal on the anvil, a short pattern and a rest, heard from a distance.",
      play: (k) => { [0, .42, .84, 1.12, 1.4].forEach((t, i) => anvil(k, t, i === 4 ? 1 : .7)); return 3.2; } },
    "kettle":     { group: "ambience", loop: true, desc: "A kettle simmering on the stove (the branch hall, Chapter 2; the mill hearth, Chapter 7): a soft hiss and small bubbles.",
      play: (k) => { bed(k, { type: "highpass", f0: 3200, q: .5, gain: .07, seed: .63 }, 2.8, .6);
        bed(k, { type: "bandpass", f0: 450, q: .9, gain: .07, seed: .81 }, 2.8, .6);
        for (let i = 0; i < 11; i++) k.tone({ type: "sine", f0: 320 + (i * 173) % 380, f1: 600 + (i * 211) % 500, at: .1 + i * .24 + (i * 41 % 5) * .02, dur: .04, gain: .05 });
        return 2.8; } },
    "birdsong":   { group: "ambience", loop: true, desc: "Birdsong over the meadow (Chapter 3 morning): a few small birds chirping and answering, near and far.",
      play: (k) => { chirp(k, [[0, 3200, 4200], [.12, 3400, 4500], [.24, 3600, 4800]], .05);
        chirp(k, [[.9, 2600, 2200], [1.05, 2900, 2400]], .04);
        chirp(k, [[1.7, 4400, 3600], [1.78, 4400, 3600], [1.86, 4400, 3600], [1.94, 4600, 3800]], .03);
        chirp(k, [[2.8, 2100, 3000], [3.1, 2300, 1900]], .045);
        chirp(k, [[3.6, 5000, 4200], [3.7, 5200, 4400]], .02);
        return 4.2; } },
    "hearth":     { group: "ambience", loop: true, desc: "A small fire in a hearth (the inn, Chapter 6 P3b): a soft low flutter with the odd pop, far smaller than the town burning.",
      play: (k) => { bed(k, { type: "lowpass", f0: 300, q: .5, gain: .18, seed: .17 }, 2.6, .6);
        bed(k, { type: "bandpass", f0: 1200, q: .7, gain: .025, seed: .29 }, 2.6, .6);
        for (let i = 0; i < 6; i++) k.noise({ type: "highpass", f0: 2200 + (i * 911) % 2600, q: .9, at: .15 + i * .41 + (i * 31 % 7) * .02, dur: .02, gain: .025 + (i % 3) * .01 });
        k.noise({ type: "lowpass", f0: 500, q: .8, at: 1.7, dur: .1, gain: .05 }); return 2.6; } },
    "stove":      { group: "ambience", loop: true, desc: "An iron stove going in a closed room (the branch hall on a winter evening, interlude I1 and I3): a low muffled roar behind the iron and the metal ticking now and then as it heats.",
      play: (k) => { bed(k, { type: "lowpass", f0: 220, q: .5, gain: .16, seed: .53 }, 3, .6);
        bed(k, { type: "bandpass", f0: 700, q: .8, gain: .02, seed: .67 }, 3, .6);
        [[.35, 2300], [1.1, 1900], [1.42, 2600], [2.25, 2100]].forEach(([at, f], i) => {
          k.tone({ type: "sine", f0: f, f1: f * .99, at, dur: .07, gain: .035 - i % 2 * .01 });
          k.noise({ type: "bandpass", f0: f * 1.8, q: 3, at, dur: .015, gain: .04 }); });
        return 3; } },
    "winter-wind": { group: "ambience", loop: true, desc: "Winter wind outside, heard through the walls and the window (interlude I1): a low moan that rises in a gust or two with a thin whistle at the top, then settles.",
      play: (k) => { bed(k, { type: "bandpass", f0: 380, q: .9, gain: .16, seed: .91 }, 4.4, .8);
        k.noise({ type: "bandpass", f0: 420, f1: 760, q: 1.6, at: .6, dur: 2.2, gain: .12, atk: 1, hold: .2 });
        k.noise({ type: "bandpass", f0: 1150, f1: 1450, q: 14, at: 1.1, dur: 1.5, gain: .05, atk: .6, hold: .2 });
        k.noise({ type: "bandpass", f0: 520, f1: 640, q: 1.4, at: 3, dur: 1.1, gain: .06, atk: .4 });
        return 4.4; } },
    "feet-rush":  { group: "ambience", loop: true, desc: "Many feet running on packed earth (Chapter 5 P1b, the hopefuls' rush to the gate): uneven steps, near and far.",
      play: (k) => { [[.29, 1, 0], [.33, .8, .07], [.27, .6, .15], [.37, .45, .21], [.31, .35, .11]].forEach(([T, v, off], r) => {
          for (let t = off; t < 2; t += T) { const j = ((r * 7 + Math.round(t * 100)) % 5) * .006;
            k.noise({ type: "lowpass", f0: 420 + r * 60, q: .8, at: t + j, dur: .05, gain: .16 * v });
            k.tone({ type: "sine", f0: 95 - r * 5, f1: 60, at: t + j, dur: .06, gain: .12 * v });
            k.noise({ type: "bandpass", f0: 1600, q: 1.5, at: t + j + .01, dur: .03, gain: .03 * v }); } });
        bed(k, { type: "bandpass", f0: 900, q: .7, gain: .035, seed: .41 }, 2, .5); // dust and breath under the steps
        return 2; } },
    "larks":      { group: "ambience", loop: true, desc: "Skylarks high over the wild fields (Chapter 5): a long, fast, warbling song from far above.",
      play: (k) => { for (let i = 0; i < 34; i++) { const f = 3000 + ((i * 1597) % 1900), up = i % 3 ? 1.15 : .88;
          k.tone({ type: "sine", f0: f, f1: f * up, at: i * .1 + (i * 17 % 5) * .006, dur: .06, gain: .03 + (i % 4) * .006 }); }
        for (let i = 0; i < 12; i++) k.tone({ type: "sine", f0: 4200 + (i * 677) % 1200, f1: 3800, at: .05 + i * .29, dur: .05, gain: .012 });
        return 3.5; } },
  };
  // a struck bell: inharmonic partials (hum, prime, tierce, quint, nominal) that ring on
  function bell(k, f, at, dur, gain) {
    [[.5, .5], [1, 1], [1.19, .55], [1.5, .35], [2, .45], [2.74, .2]].forEach(([r, gg]) => k.tone({ type: "sine", f0: f * r, at, dur: dur * (r < 1.1 ? 1.3 : .8), gain: gain * gg }));
    k.noise({ type: "bandpass", f0: f * 3, q: 2, at, dur: .02, gain: gain * .6 });
  }
  // a cockerel crowing far off: a reedy voice (sawtooth through a lowpass) in four notes, the last long and falling
  function crow(k, d = 1) {
    [[0, 620, 780, .14], [.17, 820, 900, .14], [.34, 900, 860, .16], [.53, 980, 640, .7]].forEach(([at, a, b, dur]) => {
      k.tone({ type: "sawtooth", f0: a, f1: b, at, dur, hold: dur * .5, gain: .12 * d, lp: 2200, atk: .03 });
      k.tone({ type: "square", f0: a * 2, f1: b * 2, at, dur, hold: dur * .5, gain: .025 * d, lp: 3000, atk: .03 }); });
    k.noise({ type: "bandpass", f0: 2400, q: 2, at: .53, dur: .7, hold: .3, gain: .04 * d, atk: .05 });
  }
  // a hammer blow on an anvil, distant: inharmonic ring, dulled
  function anvil(k, at, v) {
    [[1, 1], [2.32, .5], [3.88, .3], [5.1, .15]].forEach(([r, gg]) => k.tone({ type: "sine", f0: 1180 * r, at, dur: .5 / r + .1, gain: .07 * gg * v }));
    k.noise({ type: "bandpass", f0: 2600, q: 1.5, at, dur: .03, gain: .12 * v });
  }
  // a small bird's chirps: [at, f0, f1] each
  function chirp(k, list, gain) { list.forEach(([at, a, b]) => k.tone({ type: "sine", f0: a, f1: b, at, dur: .07, gain })); }
  // a steady noise bed that crossfades into the next pass of its loop: fades in over atk, holds past len by half
  // of that, then fades out while the next pass fades in
  function bed(k, p, len, atk) { k.noise(Object.assign({ atk, hold: len - atk * .5, dur: atk * 2.4 }, p)); }
  // one turn of the mill wheel; period in seconds
  function wheel(k, T, v = 1) {
    bed(k, { type: "lowpass", f0: 700, q: .5, gain: .2 * v, seed: T * .1 }, T, .5);
    for (let i = 0; i < 4; i++) k.noise({ type: "bandpass", f0: 380 - i * 15, q: 1.6, at: i * T / 4 + .02, dur: .16, gain: .13 * v, atk: .015 });
    k.tone({ type: "sawtooth", f0: 150, f1: 128, at: T * .55, dur: .35, gain: .035 * v, lp: 800, atk: .08 });
    return T;
  }

  // target peak per group (dBFS); music sits near -16 dBFS RMS with peaks around -2, so impacts land just under it
  const PEAK = { ui: -15, card: -11, combat: -8, turn: -13, scene: -9, ambience: -20 };
  Object.entries(SFX).forEach(([id, x]) => { x.peak = x.peak || PEAK[x.group]; });
  SFX.manifest.peak = -5; SFX.attack.peak = -11; SFX["card-draw"].peak = -14; SFX["pen-scratch"].peak = SFX.chalk.peak = -16; SFX["bell-alarm"].peak = -10; SFX.crash.peak = -6; SFX.cockerel.peak = -15; SFX["cup-down"].peak = -16; SFX["door-creak"].peak = -14;

  function play(ctx, out, id, t, opts = {}) {
    const s = SFX[id]; if (!s) throw new Error("no sound effect " + id);
    const finish = opts.finish || "enhanced", lv = (g.EU_SFX_LEVELS || {})[id];
    const trim = opts.trim != null ? opts.trim : (lv && lv[finish]) || 0, orch = finish === "orchestral";
    const hall = orch && s.group !== "ambience", fn = orch && s.orch ? s.orch : s.play;
    return fn(make(ctx, out, t, Object.assign({}, opts, { finish, trim, hall }))); // the hall rings ~0.35 s past this
  }
  g.EU_SFX = { SFX, play, ids: () => Object.keys(SFX) };
})(typeof window !== "undefined" ? window : globalThis);
