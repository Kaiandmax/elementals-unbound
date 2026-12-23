/* Elementals Unbound - the orchestral arranger (2026-12-22). The designer approved the orchestral score for the whole game;
   this file orchestrates every track in EU_TRACKS that has no full arrangement in EU_ORCH_TRACKS (themes.js), using
   the hand orchestrations in EU_ORCH_HAND (book1.js) where there are some. Same melodies, chords, form and tempo as the synth score, so the player can crossfade between the two in
   time. The orchestration comes from the track's group (battle, theme, zone, scene, stinger) and its element colour
   (`sound`). Battles and themes are layered: layer 0 rhythm, bass and pads; 1 adds harmony and counter-lines; 2 the tune.
   Load after tracks/*.js and the hand arrangements. */
(function (g) {
  const OT = (g.EU_ORCH_TRACKS = g.EU_ORCH_TRACKS || []), O = g.EUOrch;
  if (!O) return;
  const have = new Set(OT.map((t) => t.id));

  // colour per element: lead instruments, the pad, the moving part, the drum
  const FAM = {
    main:      { lead: "violins", lead2: "horns", wood: "flute", pad: "violas", choir: "choiroo", move: "harp", drum: "timp", low: "celli" },
    fire:      { lead: "trumpets", lead2: "violins", wood: "oboe", pad: "choir", choir: "choir", move: "lowspicc", drum: "taiko", low: "lowbrass", rock: true },
    water:     { lead: "flute", lead2: "violins", wood: "clarinet", pad: "violas", choir: "choiroo", move: "harp", drum: "timp", low: "celli" },
    earth:     { lead: "horns", lead2: "celli", wood: "clarinet", pad: "choir", choir: "choir", move: "lowspicc", drum: "taiko", low: "basses" },
    wind:      { lead: "flute", lead2: "violins", wood: "oboe", pad: "violas", choir: "choiroo", move: "harp", drum: "snare", low: "celli", shine: "celesta" },
    lightning: { lead: "trumpets", lead2: "violins", wood: "oboe", pad: "trem", choir: "choir", move: "spicc", drum: "snare", low: "lowbrass", shine: "glock" },
  };
  // octave shift so each instrument plays the tune in its own register (the tune sits an octave above the tonic)
  const octFor = (inst, tonic) => { const m = tonic + 12;
    if (inst === "flute" || inst === "celesta" || inst === "glock") return m < 60 ? 1 : 0;
    if (inst === "violins" || inst === "oboe" || inst === "clarinet") return m < 55 ? 1 : 0;
    if (inst === "trumpets") return m > 67 ? -1 : 0;
    if (inst === "horns" || inst === "violas") return m >= 62 ? -1 : 0;
    if (inst === "celli" || inst === "lowbrass") return m > 52 ? -1 : 0;
    if (inst === "piano" || inst === "harp") return 0;
    return 0; };
  const P = (meter, four, three) => (meter === 3 ? three : four); // a one-bar rhythm for 4/4 or 3/4

  const ARR = {
    // ---- battles: driving low strings and drums, brass stabs, the tune on top (layered) ----
    battle(f, i, x) { const M = x.meter, lead = i % 2 === 0 ? f.lead : f.lead2, low = f.low === "basses" ? "lowbrass" : f.low;
      return [
        { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: f.rock ? "rock" : "root5", lo: "E2", hi: "E3", vel: .75 },
        { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .7 },
        { lvl: 0, role: "perc", inst: f.drum === "timp" || f.drum === "snare" ? "taiko" : f.drum, pat: P(M, "x..x..x.x...x.x.", "x..x..x..x.x"), vel: .7 },
        { lvl: 0, role: "perc", inst: "timp", pat: P(M, "x.......x.......", "x....."), vel: .55 },
        { lvl: 0, role: "pad", inst: i % 2 ? "choir" : f.pad === "trem" ? "trem" : "violas", lo: "E3", hi: "D4", n: 3, vel: .5 },
        { lvl: 1, role: "hits", inst: low, pat: P(M, "X..x..x.", "X..x.."), lo: "E2", hi: "B2", vel: .65 },
        { lvl: 1, role: "harm", inst: "horns", int: -2, oct: octFor("horns", x.tonic), vel: .55 },
        { lvl: 1, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "E4", hi: "E5", vel: .35 },
        { lvl: 2, role: "mel", inst: lead, oct: octFor(lead, x.tonic), vel: .9 },
        { lvl: 2, role: "mel", inst: i % 2 === 0 ? "violins" : "trumpets", oct: octFor(i % 2 === 0 ? "violins" : "trumpets", x.tonic), vel: .5 },
        { lvl: 2, role: "perc", inst: "snare", pat: P(M, "....x.......x...", "...x.."), vel: .45 },
        { lvl: 2, role: "crash", inst: "cym", vel: .7 },
        { lvl: 2, role: "roll", inst: "timp", beats: 2, vel: .6 } ]; },

    // ---- element and confluence themes: the element's colour, fuller on the second section (layered) ----
    theme(f, i, x) { const M = x.meter, lead = i % 2 === 0 ? f.lead : f.lead2, drive = f.move !== "harp";
      const out = [
        { lvl: 0, role: "pad", inst: f.pad, lo: "F3", hi: "D4", n: 3, vel: .5 },
        { lvl: 0, role: "bass", inst: f.low === "lowbrass" ? "basses" : f.low, pat: drive ? "half" : "whole", lo: "D2", vel: .6 },
        drive ? { lvl: 0, role: "ost", inst: f.move, pat: "8", shape: f.rock ? "rock" : "arp", lo: f.move === "lowspicc" ? "E2" : "D4", hi: f.move === "lowspicc" ? "E3" : "D5", vel: .55 }
              : { lvl: 0, role: "arp", inst: "harp", div: M === 3 ? 6 : 8, lo: "D3", span: 2, vel: .5 },
        { lvl: 1, role: "counter", inst: i % 2 ? "violas" : "clarinet", lo: "A3", hi: "E4", every: M === 3 ? 3 : 2, vel: .45 },
        { lvl: 1, role: "pad", inst: f.choir, lo: "A3", hi: "E4", n: 3, vel: .4 },
        { lvl: 2, role: "mel", inst: lead, oct: octFor(lead, x.tonic), vel: .85 },
        { lvl: 2, role: "harm", inst: i % 2 ? "horns" : f.wood, int: -2, oct: octFor(i % 2 ? "horns" : f.wood, x.tonic), vel: .45 } ];
      if (f.drum === "taiko") out.push({ lvl: 0, role: "perc", inst: "taiko", pat: P(M, "x...x...x...x.x.", "x..x..x..x.."), vel: .55 });
      if (f.drum === "snare") out.push({ lvl: 2, role: "perc", inst: "snare", pat: P(M, "....x.......x..x", "...x.."), vel: .4 });
      if (f.drum === "timp") out.push({ lvl: 1, role: "perc", inst: "timp", pat: P(M, "x.......", "x....."), vel: .45 });
      if (f.shine) out.push({ lvl: 2, role: "mel", inst: f.shine, oct: octFor(f.shine, x.tonic) + 1, vel: .35 });
      if (i % 2) out.push({ lvl: 2, role: "crash", inst: "cym", vel: .55 }, { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .5 });
      return out; },

    // ---- zones: exploring. A woodwind sings over harp and strings; the violins take the second section ----
    zone(f, i, x) { const M = x.meter, dark = /aeolian|phrygian|harmonic|phrygdom/.test(x.mode) && x.bpm < 100, brisk = x.bpm >= 120;
      const lead = i % 2 === 0 ? (dark ? "clarinet" : f.wood) : (dark ? "celli" : "violins");
      const out = [
        { role: "mel", inst: lead, oct: octFor(lead, x.tonic), vel: .8 },
        { role: "pad", inst: dark ? "trem" : "violas", lo: "F3", hi: "D4", n: 3, vel: dark ? .4 : .45 },
        { role: "bass", inst: i % 2 ? "basses" : "celli", pat: M === 3 ? "whole" : brisk ? "half" : "whole", lo: "D2", vel: .55 },
        { role: "arp", inst: f.shine && i % 2 ? f.shine : "harp", div: M === 3 ? 6 : brisk ? 8 : 4, lo: "D3", span: 2, vel: .42 } ];
      if (i % 2) out.push({ role: "counter", inst: "horns", lo: "F3", hi: "C4", every: M, vel: .4 }, { role: "pad", inst: "choiroo", lo: "A3", hi: "E4", n: 3, vel: .3 });
      if (brisk) out.push({ role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "D4", hi: "D5", vel: .28 });
      if (x.wild || brisk) out.push({ role: "perc", inst: f.drum === "taiko" ? "taiko" : "timp", pat: P(M, "x.......x.......", "x....."), vel: .35 });
      if (x.wild && i % 2) out.push({ role: "swell", inst: "cym", beats: 2, vel: .35 });
      return out; },

    // ---- scenes: close and quiet. Piano or a woodwind, soft strings; the violins and an "oo" choir in the second section ----
    scene(f, i, x) { const M = x.meter, lead = i % 2 === 0 ? (f.wood === "flute" ? "flute" : "piano") : "violins";
      return [
        { role: "mel", inst: lead, oct: octFor(lead, x.tonic), vel: .75 },
        { role: "pad", inst: "violas", lo: "F3", hi: "D4", n: 3, vel: .38 },
        { role: "bass", inst: "celli", pat: "whole", lo: "D2", vel: .45 },
        i % 2 ? { role: "pad", inst: "choiroo", lo: "A3", hi: "E4", n: 3, vel: .32 } : { role: "arp", inst: "harp", div: M === 3 ? 3 : 4, lo: "D3", span: 2, vel: .35 },
        i % 2 ? { role: "harm", inst: "celli", int: -5, oct: octFor("celli", x.tonic), vel: .35 } : { role: "pad", inst: "celli", lo: "D3", hi: "A3", n: 2, vel: .3 } ]; },

    // ---- stingers: one-shots, by mood ----
    stinger(f, i, x) { const id = x.id;
      if (/defeat|hollow|lose|slackwater/.test(id)) return [
        { role: "mel", inst: id === "sting-slackwater" ? "clarinet" : "oboe", oct: octFor("oboe", x.tonic), vel: .7 },
        { role: "pad", inst: "violas", lo: "F3", hi: "D4", n: 3, vel: .45 },
        { role: "pad", inst: "choiroo", lo: "A3", hi: "E4", n: 3, vel: .35 },
        { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .55 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .35 } ];
      if (/manifest|phase|crown|pyrrhen/.test(id)) return [
        { role: "crash", inst: "cym", vel: .8 },
        { role: "mel", inst: "horns", oct: octFor("horns", x.tonic), vel: .9 },
        { role: "mel", inst: "trumpets", oct: octFor("trumpets", x.tonic), vel: .6 },
        { role: "pad", inst: "choir", lo: "A3", hi: "E4", n: 3, vel: .6 },
        { role: "hits", inst: "lowbrass", pat: "X.......", lo: "E2", hi: "B2", vel: .8 },
        { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .7 },
        { role: "perc", inst: "taiko", pat: "x.x.....", vel: .7 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .6 } ];
      // bright: a fanfare
      return [
        { role: "crash", inst: "cym", vel: .7 },
        { role: "mel", inst: "trumpets", oct: octFor("trumpets", x.tonic), vel: .85 },
        { role: "mel", inst: "violins", oct: octFor("violins", x.tonic), vel: .7 },
        { role: "harm", inst: "horns", int: -2, oct: octFor("horns", x.tonic), vel: .55 },
        { role: "pad", inst: "choir", lo: "A3", hi: "E4", n: 3, vel: .45 },
        { role: "arp", inst: "harp", div: 16, lo: "D3", span: 3, vel: .45 },
        { role: "bass", inst: "lowbrass", pat: "whole", lo: "D2", vel: .6 },
        { role: "perc", inst: "timp", pat: "x...", vel: .55 } ]; },
  };
  const kindOf = (t) => t.group === "battle" ? "battle" : t.group === "stinger" ? "stinger" : t.group === "scene" ? "scene"
    : ["element", "dual", "triple"].includes(t.group) ? "theme" : "zone";
  const DYN = { battle: 1, theme: .95, zone: .85, scene: .8, stinger: .95 };

  function arrange(t) {
    const pal = (g.EU_PALETTE && g.EU_PALETTE.PALETTE && g.EU_PALETTE.PALETTE[t.sound || "main"]) || {};
    const tonic = t.tonic || pal.tonic, mode = t.mode || pal.mode, bpm = t.bpm || pal.bpm, meter = t.meter || 4, kind = kindOf(t);
    const f = FAM[t.sound] || FAM.main, x = { id: t.id, tonic: O.midiOf(tonic), mode, bpm, meter, wild: !!t.wild || /^wild-/.test(t.id) };
    const sections = {}, hand = (g.EU_ORCH_HAND || {})[t.id];
    Object.entries(t.sections).forEach(([L, s], i) => { const h = hand && hand.sections[L];
      sections[L] = { mel: s.mel, chords: s.chords, mode: s.mode, dyn: hand && hand.dyn != null ? hand.dyn : DYN[kind],
        orch: h || ARR[kind](f, i, Object.assign({}, x, { mode: s.mode || mode })) }; });
    return { id: t.id, name: t.name, group: t.group, desc: t.desc, auto: hand ? "hand" : kind, tonic, mode, bpm, meter, form: t.form, once: !!t.once,
      layered: kind === "battle" || kind === "theme" || (!!hand && !!t.layered), sections };
  }
  for (const t of g.EU_TRACKS || []) if (!have.has(t.id)) OT.push(arrange(t));
  g.EU_ORCH_ARRANGE = arrange;
})(typeof window !== "undefined" ? window : globalThis);
