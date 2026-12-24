/* Elementals Unbound - orchestral demo arrangements (2026-12-22): the title theme and the five element themes.
   Same melodies as music/tracks/elements.js (each A opens with its own version of the "Unbound" motif; only the title states it as written), re-scored for orchestra in a
   modern Final Fantasy style: an intro that sets the colour, the tune stated softly, the element's own tune (B), and a
   full statement at the end. Layer roles and instruments: music/orch/orch.js. */
(function (g) {
  const T = (g.EU_ORCH_TRACKS = g.EU_ORCH_TRACKS || []);
  const MAIN_A = "1:1 5:1 4:.5 3:.5 4:1 | 5:.5 6:.5 5:1 8:2 | 7:1 6:.5 5:.5 4:1 5:1 | 3:3 r:1 | 1:1 5:1 4:.5 3:.5 4:1 | 5:.5 6:.5 8:1 9:2 | 10:1 9:.5 8:.5 7:1 9:1 | 8:4";
  const MAIN_B = "3:1.5 4:.5 5:1 3:1 | 4:1.5 5:.5 6:2 | 5:1.5 6:.5 7:1 5:1 | 8:3 r:1 | 6:1 5:1 4:1 3:1 | 4:1 3:1 2:2 | 3:1 4:1 5:1 7:1 | 5:4";

  T.push({
    id: "main", trim: 2, name: "Elementals Unbound (title)", tonic: "D3", mode: "dorian", bpm: 84, form: "IABC",
    desc: "Harp and a distant choir open; a flute sings the motif; horns take the bridge; then the whole orchestra, lifted into D major.",
    sections: {
      I: { bars: 4, chords: "1 3 7 1", mel: "", dyn: .8, orch: [
        { role: "arp", inst: "harp", div: 8, lo: "D3", span: 2, vel: .7 },
        { role: "pad", inst: "choiroo", lo: "A3", hi: "F4", n: 3, vel: .6 },
        { role: "bass", inst: "celli", pat: "whole", lo: "D2", vel: .6 },
        { role: "swell", inst: "cym", beats: 4, vel: .6 } ] },
      A: { chords: "1 4 7 3 1 4 7 1", mel: MAIN_A, dyn: .85, orch: [
        { role: "mel", inst: "flute", oct: 1, vel: .85 },
        { role: "pad", inst: "violas", lo: "F3", hi: "D4", n: 3, vel: .55 },
        { role: "arp", inst: "harp", div: 8, lo: "D3", span: 2, vel: .5 },
        { role: "bass", inst: "celli", pat: "half", lo: "D2", vel: .6 } ] },
      B: { chords: "3 4 5 4 4 7 3 5", mel: MAIN_B, dyn: .95, orch: [
        { role: "mel", inst: "horns", oct: 0, vel: .9 },
        { role: "counter", inst: "violins", lo: "A4", hi: "F5", every: 2, vel: .55 },
        { role: "pad", inst: "choir", lo: "A3", hi: "E4", n: 3, vel: .55 },
        { role: "pad", inst: "violas", lo: "D3", hi: "A3", n: 2, vel: .5 },
        { role: "bass", inst: "basses", pat: "half", lo: "D2", vel: .7 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .5 },
        { role: "roll", inst: "timp", beats: 2, vel: .8 },
        { role: "swell", inst: "cym", beats: 2, vel: .8 } ] },
      C: { chords: "1 4 7 3 1 4 7 1", mel: MAIN_A, mode: "ionian", dyn: 1, orch: [
        { role: "crash", inst: "cym", vel: .9 },
        { role: "mel", inst: "violins", oct: 1, vel: .95 },
        { role: "mel", inst: "trumpets", oct: 0, vel: .7 },
        { role: "harm", inst: "horns", int: -2, oct: 0, vel: .7 },
        { role: "pad", inst: "choir", lo: "A3", hi: "F#4", n: 3, vel: .7 },
        { role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "D4", hi: "D5", vel: .45 },
        { role: "bass", inst: "lowbrass", pat: "half", lo: "D2", vel: .8 },
        { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .7 },
        { role: "perc", inst: "timp", pat: "x...x...", vel: .7 },
        { role: "perc", inst: "bassdrum", pat: "x.......", vel: .5 },
        { role: "swell", inst: "cym", beats: 4, vel: .5 } ] },
    },
  });

  T.push({
    id: "fire", trim: -0.4, name: "Fire", tonic: "E3", mode: "phrygdom", bpm: 144, form: "IAB",
    desc: "War drums and low strings driving, brass shouting the motif in Phrygian dominant, a choir on the element's own tune.",
    sections: {
      I: { bars: 4, chords: "1 1 2 1", mel: "", dyn: .9, orch: [
        { role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "E2", hi: "E3", vel: .8 },
        { role: "perc", inst: "taiko", pat: "x..x..x.x...x.x.", vel: .8 },
        { role: "hits", inst: "lowbrass", pat: "X.......", lo: "E2", hi: "B2", vel: .8 },
        { role: "pad", inst: "choir", lo: "E3", hi: "B3", n: 2, vel: .55 },
        { role: "swell", inst: "cym", beats: 4, vel: .7 } ] },
      A: { chords: "1 6 2 1 1 2 7 1", mel: "1:.5 1:.5 r:.5 5:.5 4:.5 3:.5 4:1 | 6:.5 5:.5 r:.5 6:.5 8:.5 7:.5 8:1 | 8:.5 7:.5 6:.5 5:.5 6:1 2:1 | 3:1.5 2:.5 1:2 | 5:.5 5:.5 6:.5 5:.5 3:1 1:1 | 2:.5 3:.5 4:.5 3:.5 2:1 1:1 | 6:.5 5:.5 4:.5 3:.5 2:1 0:1 | 1:3 r:1",
        dyn: 1, orch: [
        { role: "crash", inst: "cym", vel: .8 },
        { role: "mel", inst: "trumpets", oct: 0, vel: .85 },
        { role: "mel", inst: "horns", oct: -1, vel: .8 },
        { role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "E2", hi: "E3", vel: .75 },
        { role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "E4", hi: "E5", vel: .4 },
        { role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .7 },
        { role: "hits", inst: "lowbrass", pat: "X..x..x.", lo: "E2", hi: "B2", vel: .7 },
        { role: "perc", inst: "taiko", pat: "x..x..x.x...x.x.", vel: .75 },
        { role: "perc", inst: "snare", pat: "....x.......x...", vel: .5 } ] },
      B: { chords: "1 6 5 2 1 6 2 1", mel: "8:.5 8:.5 r:.5 8:.5 9:1 8:1 | 7:.5 6:.5 7:.5 8:.5 6:2 | 5:.5 5:.5 r:.5 5:.5 6:1 5:1 | 4:.5 3:.5 4:.5 5:.5 2:2 | 1:.5 2:.5 3:.5 4:.5 5:.5 6:.5 7:.5 8:.5 | 9:1 8:1 6:1 5:1 | 6:.5 5:.5 3:.5 2:.5 3:1 2:.5 0:.5 | 1:2 5:1 8:1",
        dyn: 1, orch: [
        { role: "mel", inst: "violins", oct: 0, vel: .9 },
        { role: "mel", inst: "violas", oct: -1, vel: .7 },
        { role: "pad", inst: "choir", lo: "G#3", hi: "E4", n: 3, vel: .75 },
        { role: "hits", inst: "horns", pat: "x..x..x.", lo: "E3", hi: "C4", vel: .7 },
        { role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "E2", hi: "E3", vel: .7 },
        { role: "bass", inst: "lowbrass", pat: "half", lo: "E1", vel: .7 },
        { role: "perc", inst: "taiko", pat: "x...x...x...x.x.", vel: .75 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .6 },
        { role: "roll", inst: "snare", beats: 2, vel: .7 },
        { role: "swell", inst: "cym", beats: 2, vel: .8 } ] },
    },
  });

  T.push({
    id: "water", trim: 2.3, name: "Water", tonic: "G3", mode: "dorian", bpm: 80, form: "IAB",
    desc: "Rippling harp and celesta, a flute on the long-breathed tune, then the violins carry it over a soft choir.",
    sections: {
      I: { bars: 2, chords: "1 4", mel: "", dyn: .8, orch: [
        { role: "arp", inst: "harp", div: 12, lo: "G2", span: 3, vel: .6 },
        { role: "pad", inst: "choiroo", lo: "D4", hi: "B4", n: 3, vel: .5 },
        { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .5 } ] },
      A: { chords: "1 2 3 1 4 7 5 1", mel: "5:1.5 4:.5 3:2 | 2:1 3:.5 4:.5 6:2 | 7:1.5 6:.5 5:1 4:1 | 3:3 r:1 | 3:1 4:.5 5:.5 6:2 | 5:1 4:.5 3:.5 2:2 | 3:1 2:.5 1:.5 0:1 2:1 | 1:4",
        dyn: .85, orch: [
        { role: "mel", inst: "flute", oct: 0, vel: .85 },
        { role: "arp", inst: "harp", div: 12, lo: "G2", span: 3, vel: .5 },
        { role: "pad", inst: "violas", lo: "D3", hi: "Bb3", n: 3, vel: .45 },
        { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .55 },
        { role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .4 } ] },
      B: { chords: "1 7 4 5 4 5 7 1", mel: "8:2 9:1 10:1 | 9:3 r:1 | 6:2 7:1 8:1 | 7:2 5:2 | 4:1.5 5:.5 6:1 8:1 | 7:1 6:1 5:2 | 4:1 3:1 2:1 5:1 | 1:4",
        dyn: .95, orch: [
        { role: "mel", inst: "violins", oct: 0, vel: .85 },
        { role: "counter", inst: "clarinet", lo: "D4", hi: "Bb4", every: 2, vel: .6 },
        { role: "arp", inst: "celesta", div: 6, lo: "G4", span: 1, vel: .4, ring: 1.5 },
        { role: "arp", inst: "harp", div: 12, lo: "G2", span: 2, vel: .4 },
        { role: "pad", inst: "choiroo", lo: "D4", hi: "Bb4", n: 3, vel: .5 },
        { role: "pad", inst: "violas", lo: "Bb2", hi: "G3", n: 3, vel: .45 },
        { role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .5 },
        { role: "swell", inst: "cym", beats: 4, vel: .4 } ] },
    },
  });

  T.push({
    id: "earth", trim: 2.2, name: "Earth", tonic: "A2", mode: "aeolian", bpm: 76, form: "IABC",
    desc: "Low brass chorale and timpani; horns on the hymn; the stamping march goes to taiko, low strings and trumpets; then everyone.",
    sections: {
      I: { bars: 2, chords: "1 6", mel: "", dyn: .85, orch: [
        { role: "pad", inst: "lowbrass", lo: "A2", hi: "E3", n: 3, vel: .6 },
        { role: "bass", inst: "basses", pat: "whole", lo: "A1", vel: .6 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .7 },
        { role: "roll", inst: "timp", beats: 2, vel: .7 } ] },
      A: { chords: "1 7 6 3 3 7 5 1", mel: "1:2 5:2 | 4:1 3:1 4:2 | 6:2 5:1 4:1 | 5:4 | 3:1 3:.5 4:.5 5:2 | 4:1 4:.5 3:.5 2:2 | 3:1 2:1 0:1 2:1 | 1:4",
        dyn: .9, orch: [
        { role: "mel", inst: "horns", oct: 0, vel: .9 },
        { role: "pad", inst: "celli", lo: "C3", hi: "A3", n: 3, vel: .55 },
        { role: "pad", inst: "choiroo", lo: "E3", hi: "C4", n: 2, vel: .45 },
        { role: "bass", inst: "basses", pat: "whole", lo: "A1", vel: .65 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .55 } ] },
      B: { chords: "1 4 5 6 3 7 5 1", mel: "1:.5 1:.5 1:1 3:1 1:1 | 4:.5 4:.5 4:1 6:1 4:1 | 5:.5 5:.5 5:1 7:1 5:1 | 8:2 7:1 6:1 | 5:2 4:1 3:1 | 4:2 3:1 2:1 | 3:1 4:1 2:1 0:1 | 1:2 r:2",
        dyn: 1, orch: [
        { role: "mel", inst: "trumpets", oct: 1, vel: .75 },
        { role: "mel", inst: "horns", oct: 0, vel: .85 },
        { role: "bass", inst: "lowspicc", pat: "march", lo: "A1", vel: .8 },
        { role: "bass", inst: "lowbrass", pat: "half", lo: "A1", vel: .6 },
        { role: "perc", inst: "taiko", pat: "x.x.x.x.", vel: .75 },
        { role: "perc", inst: "snare", pat: "..x...x.", vel: .45 },
        { role: "roll", inst: "timp", beats: 2, vel: .8 },
        { role: "swell", inst: "cym", beats: 2, vel: .7 } ] },
      C: { chords: "1 7 6 3 3 7 5 1", mel: "1:2 5:2 | 4:1 3:1 4:2 | 6:2 5:1 4:1 | 5:4 | 3:1 3:.5 4:.5 5:2 | 4:1 4:.5 3:.5 2:2 | 3:1 2:1 0:1 2:1 | 1:4",
        dyn: 1, orch: [
        { role: "crash", inst: "cym", vel: .8 },
        { role: "mel", inst: "violins", oct: 1, vel: .9 },
        { role: "mel", inst: "horns", oct: 0, vel: .85 },
        { role: "pad", inst: "choir", lo: "E3", hi: "C4", n: 3, vel: .7 },
        { role: "pad", inst: "lowbrass", lo: "A2", hi: "E3", n: 2, vel: .5 },
        { role: "bass", inst: "basses", pat: "half", lo: "A1", vel: .7 },
        { role: "perc", inst: "timp", pat: "x...x...", vel: .65 },
        { role: "perc", inst: "bassdrum", pat: "x.......", vel: .5 } ] },
    },
  });

  T.push({
    id: "wind", trim: 1.3, name: "Wind", tonic: "F3", mode: "lydian", bpm: 120, form: "IAB",
    desc: "Shimmering string tremolo and harp, flute and clarinet chasing each other, then violins soar with horns beneath.",
    sections: {
      I: { bars: 2, chords: "1 2", mel: "", dyn: .8, orch: [
        { role: "pad", inst: "trem", lo: "A4", hi: "F5", n: 3, vel: .5 },
        { role: "arp", inst: "harp", div: 8, lo: "F3", span: 2, vel: .6 },
        { role: "bass", inst: "celli", pat: "whole", lo: "F2", vel: .5 } ] },
      A: { chords: "1 2 5 2 1 6 2 1", mel: "3:1 5:1 8:1.5 7:.5 | 6:1 8:1 11:2 | 8:1/3 9:1/3 8:1/3 7:1 6:1/3 7:1/3 6:1/3 5:1 | 4:2 5:2 | 3:1 4:.5 5:.5 6:1 5:1 | 8:1.5 7:.5 6:2 | 5:1/3 6:1/3 5:1/3 4:1 3:1 2:1 | 1:3 r:1",
        dyn: .9, orch: [
        { role: "mel", inst: "flute", oct: 1, vel: .85 },
        { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .6 },
        { role: "pad", inst: "trem", lo: "A4", hi: "F5", n: 3, vel: .4 },
        { role: "arp", inst: "harp", div: 8, lo: "F3", span: 2, vel: .5 },
        { role: "bass", inst: "celli", pat: "half", lo: "F2", vel: .55 },
        { role: "perc", inst: "timp", pat: "x.......", vel: .35 } ] },
      B: { chords: "1 3 2 6 1 2 3 1", mel: "5:1 8:1 9:2 | 10:1 9:.5 8:.5 9:2 | 6:1 9:1 11:2 | 10:4 | 8:1 7:1 6:1 5:1 | 6:1/3 5:1/3 4:1/3 5:1 2:2 | 3:1 4:1 5:1 7:1 | 8:4",
        dyn: 1, orch: [
        { role: "mel", inst: "violins", oct: 0, vel: .9 },
        { role: "mel", inst: "flute", oct: 1, vel: .6 },
        { role: "counter", inst: "horns", lo: "C4", hi: "A4", every: 2, vel: .6 },
        { role: "arp", inst: "celesta", div: 8, lo: "F4", span: 2, vel: .35 },
        { role: "pad", inst: "violas", lo: "C3", hi: "A3", n: 3, vel: .45 },
        { role: "bass", inst: "basses", pat: "half", lo: "F1", vel: .6 },
        { role: "perc", inst: "timp", pat: "x...x...", vel: .45 },
        { role: "swell", inst: "cym", beats: 4, vel: .6 } ] },
    },
  });

  T.push({
    id: "lightning", trim: 1.4, name: "Lightning", tonic: "B2", mode: "mixolydian", bpm: 156, form: "IAB",
    desc: "Racing string ostinato and snare, trumpets crackling through the syncopated motif, brass stabs; violins and flutes take the second tune.",
    sections: {
      I: { bars: 2, chords: "1 7", mel: "", dyn: .9, orch: [
        { role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "B3", hi: "B4", vel: .55 },
        { role: "ost", inst: "lowspicc", pat: "8", shape: "pedal", lo: "B1", hi: "B2", vel: .7 },
        { role: "perc", inst: "snare", pat: "x.x.x.xxx.x.x.xx", vel: .45 },
        { role: "swell", inst: "cym", beats: 4, vel: .7 } ] },
      A: { chords: "1 5 7 1 1 4 7 1", mel: "1:.5 r:.5 5:.5 r:.5 4:.5 3:.5 4:.5 r:.5 | 7:.5 7:.5 r:.5 8:.5 r:.5 5:.5 8:1 | 7:.5 8:.5 r:.5 7:.5 5:1 7:1 | 8:.5 7:.5 5:.5 4:.5 5:2 | 1:.5 1:.5 r:.5 3:.5 5:.5 r:.5 7:1 | 8:.5 7:.5 5:.5 3:.5 4:2 | 3:.5 4:.5 5:.5 3:.5 2:1 0:1 | 1:2 5:.5 r:1.5",
        dyn: 1, orch: [
        { role: "crash", inst: "cym", vel: .8 },
        { role: "mel", inst: "trumpets", oct: 1, vel: .8 },
        { role: "mel", inst: "horns", oct: 0, vel: .75 },
        { role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "B3", hi: "B4", vel: .45 },
        { role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "B1", hi: "B2", vel: .7 },
        { role: "hits", inst: "lowbrass", pat: "X..x..x.", lo: "B1", hi: "F#2", vel: .65 },
        { role: "perc", inst: "snare", pat: "....x..x....x.x.", vel: .5 },
        { role: "perc", inst: "taiko", pat: "x..x..x.", vel: .6 } ] },
      B: { chords: "5 1 4 1 4 6 7 1", mel: "5:.5 5:.5 r:.5 5:.5 r:.5 6:.5 7:1 | 8:.5 8:.5 r:.5 8:.5 r:.5 9:.5 10:1 | 11:1 10:.5 9:.5 8:1 7:1 | 8:3 r:1 | 4:.5 5:.5 4:.5 3:.5 4:.5 5:.5 6:.5 7:.5 | 8:1 7:1 6:1 5:1 | 4:.5 r:.5 4:.5 5:.5 6:1 7:1 | 8:2 r:1 7:1",
        dyn: 1, orch: [
        { role: "mel", inst: "violins", oct: 1, vel: .9 },
        { role: "mel", inst: "flute", oct: 1, vel: .5 },
        { role: "hits", inst: "horns", pat: ".x.x.x.x", lo: "D#3", hi: "B3", vel: .6 },
        { role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "B1", hi: "B2", vel: .7 },
        { role: "bass", inst: "basses", pat: "whole", lo: "B0", vel: .55 },
        { role: "perc", inst: "snare", pat: "x.x.x.xxx.x.x.xx", vel: .4 },
        { role: "perc", inst: "timp", pat: "x...x...", vel: .55 },
        { role: "roll", inst: "timp", beats: 2, vel: .8 },
        { role: "swell", inst: "cym", beats: 2, vel: .8 } ] },
    },
  });
})(typeof window !== "undefined" ? window : globalThis);
