/* Elementals Unbound - hand orchestrations for the tracks the Book 1 demo plays (2026-12-22). Each entry gives the
   orchestra for each section of the track's existing score (tracks/*.js): the melody, chords, form and tempo stay the
   same, so the player can still crossfade from the synth version in time. arrange.js uses these instead of its templates.
   Layer roles and instruments: orch.js. On battles, lvl is the intensity layer (0 rhythm, 1 harmony, 2 the tune). */
(function (g) {
  const H = (g.EU_ORCH_HAND = g.EU_ORCH_HAND || {});

  // Home. A clarinet over a harp and soft strings; in the second half the violins take the motif with a horn under it.
  H["brindle-ford"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "clarinet", oct: 0, vel: .8 },
         { role: "arp", inst: "harp", div: 4, lo: "G2", span: 2, vel: .45 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 3, vel: .4 },
         { role: "pad", inst: "horns", lo: "D3", hi: "B3", n: 2, vel: .22 },
         { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .5 } ],
    B: [ { role: "mel", inst: "violins", oct: 0, vel: .82 },
         { role: "harm", inst: "flute", int: -2, oct: 0, vel: .3 },
         { role: "counter", inst: "horns", lo: "D3", hi: "B3", every: 4, vel: .4 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .4 },
         { role: "pad", inst: "choiroo", lo: "B3", hi: "G4", n: 3, vel: .28 },
         { role: "bass", inst: "basses", pat: "half", lo: "G1", vel: .5 },
         { role: "perc", inst: "timp", pat: "x...............", vel: .25 },
         { role: "swell", inst: "cym", beats: 2, vel: .25 } ] } };

  // The branch halls: busy and friendly. Off-beat string chords, a stepping bass, oboe then flute.
  H["branch-hall"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "oboe", oct: 0, vel: .78 },
         { role: "hits", inst: "spicc", pat: "..x...x.", lo: "C4", hi: "A4", vel: .32 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "F2", vel: .5 },
         { role: "pad", inst: "violas", lo: "C3", hi: "A3", n: 3, vel: .32 },
         { role: "arp", inst: "harp", div: 8, lo: "F2", span: 2, vel: .3 } ],
    B: [ { role: "mel", inst: "flute", oct: 0, vel: .8 },
         { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .45 },
         { role: "counter", inst: "horns", lo: "C3", hi: "A3", every: 2, vel: .38 },
         { role: "hits", inst: "spicc", pat: "..x...x.", lo: "C4", hi: "A4", vel: .32 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "F2", vel: .5 },
         { role: "perc", inst: "snare", pat: "....x.......x...", vel: .18 } ] } };

  // The cold open: the Ford burning (low brass, tremolo, choir, war drum), then Seraphine out of the smoke (flute,
  // harp and celesta in Lydian).
  H["cold-open"] = { dyn: .9, sections: {
    A: [ { role: "mel", inst: "horns", oct: 0, vel: .85 },
         { role: "mel", inst: "celli", oct: 0, vel: .45 },
         { role: "pad", inst: "trem", lo: "C3", hi: "G3", n: 3, vel: .45 },
         { role: "pad", inst: "choir", lo: "G3", hi: "D4", n: 3, vel: .42 },
         { role: "bass", inst: "basses", pat: "whole", lo: "C1", vel: .6 },
         { role: "bass", inst: "lowbrass", pat: "whole", lo: "C2", vel: .4 },
         { role: "perc", inst: "taiko", pat: "x.......x..x....", vel: .5 },
         { role: "roll", inst: "timp", beats: 4, vel: .7 },
         { role: "swell", inst: "cym", beats: 4, vel: .55 } ],
    B: [ { role: "mel", inst: "flute", oct: 1, vel: .8 },
         { role: "mel", inst: "celesta", oct: 2, vel: .22 },
         { role: "arp", inst: "harp", div: 8, lo: "C3", span: 2, vel: .45 },
         { role: "pad", inst: "choiroo", lo: "E3", hi: "C4", n: 3, vel: .5 },
         { role: "pad", inst: "violins", lo: "C4", hi: "G4", n: 3, vel: .3 },
         { role: "bass", inst: "celli", pat: "whole", lo: "C2", vel: .4 } ] } };

  // Seraphine: the most comforting music in the game. Flute and harp in Lydian, an "oo" choir; the violins sing the
  // second half with the celli a sixth below.
  H["seraphine"] = { dyn: .8, sections: {
    A: [ { role: "mel", inst: "flute", oct: 0, vel: .8 },
         { role: "arp", inst: "harp", div: 8, lo: "E2", span: 2, vel: .4 },
         { role: "counter", inst: "celesta", lo: "B4", hi: "G#5", every: 2, vel: .28 },
         { role: "pad", inst: "choiroo", lo: "G#3", hi: "E4", n: 3, vel: .42 },
         { role: "pad", inst: "violas", lo: "E3", hi: "B3", n: 3, vel: .3 },
         { role: "bass", inst: "celli", pat: "whole", lo: "E2", vel: .38 } ],
    B: [ { role: "mel", inst: "violins", oct: 0, vel: .8 },
         { role: "harm", inst: "celli", int: -5, oct: 0, vel: .38 },
         { role: "arp", inst: "harp", div: 8, lo: "E2", span: 2, vel: .38 },
         { role: "counter", inst: "horns", lo: "E3", hi: "B3", every: 4, vel: .3 },
         { role: "pad", inst: "choiroo", lo: "G#3", hi: "E4", n: 3, vel: .45 },
         { role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .42 },
         { role: "swell", inst: "cym", beats: 4, vel: .22 } ] } };

  // Homecoming: Brindle Ford's tune slowed for evening. A cello, then violins and flute together climbing home.
  H["homecoming"] = { dyn: .8, sections: {
    A: [ { role: "mel", inst: "celli", oct: -1, vel: .8 },
         { role: "arp", inst: "harp", div: 4, lo: "G2", span: 2, vel: .4 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 3, vel: .33 },
         { role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .42 } ],
    B: [ { role: "mel", inst: "violins", oct: 0, vel: .82 },
         { role: "mel", inst: "flute", oct: 0, vel: .4 },
         { role: "harm", inst: "horns", int: -2, oct: -1, vel: .42 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .38 },
         { role: "pad", inst: "choiroo", lo: "B3", hi: "G4", n: 3, vel: .42 },
         { role: "bass", inst: "celli", pat: "half", lo: "G2", vel: .45 },
         { role: "perc", inst: "timp", pat: "x...............", vel: .22 },
         { role: "swell", inst: "cym", beats: 4, vel: .3 } ] } };

  // Wild duels: driving low strings and taiko, running violins, the motif riff on violins then horns.
  H["battle-wild"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "E2", hi: "E3", vel: .75 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .7 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x..x..x.x...x.x.", vel: .65 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .5 },
         { lvl: 0, role: "pad", inst: "trem", lo: "A3", hi: "E4", n: 3, vel: .32 },
         { lvl: 1, role: "hits", inst: "horns", pat: "X..x..x.", lo: "A3", hi: "E4", vel: .5 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "A4", hi: "A5", vel: .28 },
         { lvl: 1, role: "harm", inst: "violas", int: -2, oct: 0, vel: .42 },
         { lvl: 2, role: "mel", inst: "violins", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: -1, vel: .42 },
         { lvl: 2, role: "perc", inst: "snare", pat: "....x.......x...", vel: .4 },
         { lvl: 2, role: "crash", inst: "cym", vel: .65 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "E2", hi: "E3", vel: .75 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .7 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x...x...x...x.x.", vel: .65 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "A3", hi: "E4", n: 3, vel: .4 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X..x..x.", lo: "E2", hi: "B2", vel: .6 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "A4", hi: "A5", vel: .32 },
         { lvl: 1, role: "counter", inst: "violins", lo: "A4", hi: "E5", every: 2, vel: .4 },
         { lvl: 2, role: "mel", inst: "horns", oct: -1, vel: .9 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: 0, vel: .45 },
         { lvl: 2, role: "perc", inst: "snare", pat: "....x.......x.x.", vel: .42 },
         { lvl: 2, role: "crash", inst: "cym", vel: .7 },
         { lvl: 2, role: "roll", inst: "timp", beats: 2, vel: .6 } ] } };

  // Contract duels: quick runs on strings and flute, then the motif as a brass call to arms.
  H["battle-contract"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "D2", hi: "D3", vel: .72 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .68 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x...x...x...x.x.", vel: .6 },
         { lvl: 0, role: "pad", inst: "violas", lo: "D3", hi: "A3", n: 3, vel: .38 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X..x..x.", lo: "D2", hi: "A2", vel: .6 },
         { lvl: 1, role: "perc", inst: "snare", pat: "....x.......x...", vel: .4 },
         { lvl: 1, role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .4 },
         { lvl: 2, role: "mel", inst: "violins", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "flute", oct: 1, vel: .4 },
         { lvl: 2, role: "crash", inst: "cym", vel: .6 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "D2", hi: "D3", vel: .75 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .7 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x..x..x.x...x.x.", vel: .65 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .5 },
         { lvl: 1, role: "pad", inst: "choir", lo: "A3", hi: "F4", n: 3, vel: .45 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "D4", hi: "D5", vel: .35 },
         { lvl: 1, role: "perc", inst: "snare", pat: "....x.......x.xx", vel: .42 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "horns", oct: -1, vel: .7 },
         { lvl: 2, role: "crash", inst: "cym", vel: .75 },
         { lvl: 2, role: "roll", inst: "timp", beats: 2, vel: .65 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .5 } ] } };

  // Crowned wilds: heavy and relentless. Low horns and celli on the tune, then violins and trumpets; the choir and the
  // brass stabs grow with the phases.
  H["battle-crowned"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "F#2", hi: "F#3", vel: .8 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "F#1", vel: .72 },
         { lvl: 0, role: "bass", inst: "lowbrass", pat: "whole", lo: "F#2", vel: .45 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.x.x..xx.x.x.x.", vel: .65 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x...x...", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "F#3", hi: "C#4", n: 3, vel: .42 },
         { lvl: 1, role: "hits", inst: "trumpets", pat: "X.x..X.x", lo: "C#4", hi: "A4", vel: .5 },
         { lvl: 1, role: "pad", inst: "trem", lo: "C#4", hi: "A4", n: 3, vel: .3 },
         { lvl: 1, role: "harm", inst: "violas", int: -2, oct: -1, vel: .42 },
         { lvl: 2, role: "mel", inst: "horns", oct: -1, vel: .95 },
         { lvl: 2, role: "mel", inst: "celli", oct: -1, vel: .55 },
         { lvl: 2, role: "perc", inst: "snare", pat: "x.xx..x.x.xx..x.", vel: .32 },
         { lvl: 2, role: "crash", inst: "cym", vel: .75 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "F#2", hi: "F#3", vel: .8 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "F#1", vel: .72 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.x.x..xx.x.x.x.", vel: .68 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x...x...", vel: .55 },
         { lvl: 0, role: "pad", inst: "choir", lo: "F#3", hi: "D4", n: 3, vel: .5 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X..X..x.", lo: "F#2", hi: "C#3", vel: .65 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "F#4", hi: "F#5", vel: .26 },
         { lvl: 1, role: "harm", inst: "horns", int: -2, oct: -1, vel: .5 },
         { lvl: 2, role: "mel", inst: "violins", oct: 0, vel: .92 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: 0, vel: .55 },
         { lvl: 2, role: "perc", inst: "snare", pat: "x.xx..x.x.xx.xxx", vel: .35 },
         { lvl: 2, role: "crash", inst: "cym", vel: .8 },
         { lvl: 2, role: "roll", inst: "timp", beats: 2, vel: .7 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .5 } ] } };

  // The licensing tournament: a courtly fanfare. Military snare, trumpets on the tune, then violins, flute and glockenspiel.
  H["battle-tournament"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "Bb3", hi: "Bb4", vel: .42 },
         { lvl: 0, role: "bass", inst: "basses", pat: "half", lo: "Bb1", vel: .62 },
         { lvl: 0, role: "perc", inst: "snare", pat: "x..x..x.x.x.x...", vel: .42 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .52 },
         { lvl: 0, role: "pad", inst: "violas", lo: "D3", hi: "Bb3", n: 3, vel: .38 },
         { lvl: 1, role: "hits", inst: "horns", pat: "x..x..x.", lo: "D3", hi: "Bb3", vel: .5 },
         { lvl: 1, role: "harm", inst: "clarinet", int: -2, oct: 1, vel: .4 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: 1, vel: .88 },
         { lvl: 2, role: "mel", inst: "violins", oct: 1, vel: .45 },
         { lvl: 2, role: "crash", inst: "cym", vel: .6 } ],
    B: [ { lvl: 0, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "Bb3", hi: "Bb4", vel: .42 },
         { lvl: 0, role: "bass", inst: "lowbrass", pat: "half", lo: "Bb1", vel: .55 },
         { lvl: 0, role: "perc", inst: "snare", pat: "x..x..x.x.x.x.xx", vel: .42 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .52 },
         { lvl: 0, role: "pad", inst: "choir", lo: "D3", hi: "Bb3", n: 3, vel: .4 },
         { lvl: 1, role: "counter", inst: "horns", lo: "D3", hi: "Bb3", every: 2, vel: .45 },
         { lvl: 1, role: "arp", inst: "harp", div: 8, lo: "Bb2", span: 2, vel: .35 },
         { lvl: 2, role: "mel", inst: "violins", oct: 1, vel: .88 },
         { lvl: 2, role: "mel", inst: "flute", oct: 1, vel: .45 },
         { lvl: 2, role: "mel", inst: "glock", oct: 2, vel: .2 },
         { lvl: 2, role: "crash", inst: "cym", vel: .65 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .45 } ] } };

  // Pell: swagger. Syncopated low brass and taiko; trumpets and horns strut, then the strings show off Fire's opening.
  H["battle-rival"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "E2", hi: "E3", vel: .8 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "E1", vel: .7 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x..x..x...x..x..", vel: .68 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "E3", hi: "B3", n: 3, vel: .38 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X..X..x.", lo: "E2", hi: "B2", vel: .65 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "8", shape: "arp", lo: "E4", hi: "E5", vel: .33 },
         { lvl: 1, role: "perc", inst: "snare", pat: "....x..x....x...", vel: .45 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "horns", oct: -1, vel: .6 },
         { lvl: 2, role: "crash", inst: "cym", vel: .7 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "E2", hi: "E3", vel: .8 },
         { lvl: 0, role: "bass", inst: "lowbrass", pat: "half", lo: "E1", vel: .6 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x..x..x.x...x.x.", vel: .7 },
         { lvl: 0, role: "perc", inst: "timp", pat: "x.......x.......", vel: .52 },
         { lvl: 0, role: "pad", inst: "choir", lo: "G#3", hi: "E4", n: 3, vel: .55 },
         { lvl: 1, role: "hits", inst: "horns", pat: "x..x..x.", lo: "E3", hi: "C4", vel: .55 },
         { lvl: 1, role: "perc", inst: "snare", pat: "....x..x....x.xx", vel: .45 },
         { lvl: 2, role: "mel", inst: "violins", oct: 0, vel: .92 },
         { lvl: 2, role: "mel", inst: "violas", oct: -1, vel: .65 },
         { lvl: 2, role: "crash", inst: "cym", vel: .75 },
         { lvl: 2, role: "roll", inst: "snare", beats: 2, vel: .6 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .5 } ] } };
  // ---- Book 1 stingers (2026-12-22): one-shots, so no rolls or swells (they land on the last bar's tail) ----

  // Victory: a bright fanfare. Trumpets and violins on the tune, horns a third below, running strings and a harp
  // glissando under it, timpani on every downbeat.
  H["sting-victory"] = { dyn: .95, sections: {
    A: [ { role: "crash", inst: "cym", vel: .7 },
         { role: "mel", inst: "trumpets", oct: 0, vel: .88 },
         { role: "mel", inst: "violins", oct: 0, vel: .62 },
         { role: "harm", inst: "horns", int: -2, oct: -1, vel: .55 },
         { role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "D4", hi: "D5", vel: .28 },
         { role: "arp", inst: "harp", div: 16, lo: "D3", span: 3, vel: .4 },
         { role: "pad", inst: "choir", lo: "F#3", hi: "D4", n: 3, vel: .4 },
         { role: "bass", inst: "lowbrass", pat: "whole", lo: "D2", vel: .58 },
         { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .5 },
         { role: "perc", inst: "timp", pat: "x.......", vel: .55 },
         { role: "perc", inst: "snare", pat: "x.x.x...", vel: .25 } ] } };

  // Defeat: quiet, not crushing. A lone oboe with a cello a sixth below, a slow harp, an "oo" choir, one soft timpani.
  H["sting-defeat"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "oboe", oct: 0, vel: .72 },
         { role: "harm", inst: "celli", int: -5, oct: -1, vel: .38 },
         { role: "arp", inst: "harp", div: 4, lo: "D2", span: 2, vel: .3 },
         { role: "pad", inst: "violas", lo: "D3", hi: "A3", n: 3, vel: .34 },
         { role: "pad", inst: "choiroo", lo: "F3", hi: "D4", n: 3, vel: .3 },
         { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .45 },
         { role: "perc", inst: "timp", pat: "x.......", vel: .28 } ] } };

  // Card found: a treasure chime. Celesta and glockenspiel on the run, a three-octave harp sweep, shimmering high
  // strings and an "oo" choir left ringing.
  H["sting-card"] = { dyn: .9, sections: {
    A: [ { role: "crash", inst: "cym", vel: .35 },
         { role: "mel", inst: "celesta", oct: 0, vel: .7 },
         { role: "mel", inst: "glock", oct: 0, vel: .32 },
         { role: "mel", inst: "flute", oct: 0, vel: .45 },
         { role: "arp", inst: "harp", div: 16, lo: "D3", span: 3, vel: .45 },
         { role: "pad", inst: "trem", lo: "A4", hi: "F#5", n: 3, vel: .3 },
         { role: "pad", inst: "choiroo", lo: "F#3", hi: "D4", n: 3, vel: .4 },
         { role: "bass", inst: "celli", pat: "whole", lo: "D2", vel: .38 } ] } };

  // Promotion: a ceremonial fanfare. Violins over trumpets an octave down, horns in thirds, a military snare, choir
  // and glockenspiel sparkle on the final octave.
  H["sting-rankup"] = { dyn: .95, sections: {
    A: [ { role: "crash", inst: "cym", vel: .7 },
         { role: "mel", inst: "violins", oct: 0, vel: .85 },
         { role: "mel", inst: "trumpets", oct: -1, vel: .75 },
         { role: "mel", inst: "glock", oct: 0, vel: .18 },
         { role: "harm", inst: "horns", int: -2, oct: -1, vel: .55 },
         { role: "arp", inst: "harp", div: 16, lo: "D3", span: 3, vel: .35 },
         { role: "pad", inst: "choir", lo: "F#3", hi: "D4", n: 3, vel: .45 },
         { role: "bass", inst: "lowbrass", pat: "half", lo: "D2", vel: .58 },
         { role: "bass", inst: "basses", pat: "whole", lo: "D1", vel: .5 },
         { role: "perc", inst: "snare", pat: "x.xxx.x.", vel: .35 },
         { role: "perc", inst: "timp", pat: "x...x...", vel: .5 } ] } };

  // An Exalted arrives: Wind's Lydian run in triplets, flute and violins to the top, harp triplets, airy high
  // tremolo, horns answering below.
  H["sting-exalted"] = { dyn: .9, sections: {
    A: [ { role: "crash", inst: "cym", vel: .55 },
         { role: "mel", inst: "flute", oct: 0, vel: .82 },
         { role: "mel", inst: "violins", oct: 0, vel: .6 },
         { role: "mel", inst: "celesta", oct: 0, vel: .2 },
         { role: "arp", inst: "harp", div: 12, lo: "Bb2", span: 3, vel: .42 },
         { role: "pad", inst: "trem", lo: "F4", hi: "D5", n: 3, vel: .3 },
         { role: "pad", inst: "choiroo", lo: "D3", hi: "Bb3", n: 3, vel: .38 },
         { role: "counter", inst: "horns", lo: "D3", hi: "Bb3", every: 2, vel: .42 },
         { role: "bass", inst: "basses", pat: "whole", lo: "Bb1", vel: .48 },
         { role: "perc", inst: "timp", pat: "x.......", vel: .45 } ] } };

  // ---- Book 1 scene sheets: the Prologue (tracks/book1.js) ----
  // The harvest fair: a fiddle reel. Solo-ish violins on the tune, clarinet a third under, pizzicato oom-pah, a
  // stepping bass, frame drum and snare brushes; the flute doubles the motif strain an octave up.
  H["fair"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "violins", oct: 0, vel: .82 },
         { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .35 },
         { role: "hits", inst: "spicc", pat: "x.x.x.x.", lo: "B3", hi: "G4", vel: .3 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "G2", vel: .55 },
         { role: "perc", inst: "bassdrum", pat: "x...x...x...x...", vel: .32 },
         { role: "perc", inst: "snare", pat: "..x...x...x...xx", vel: .14 } ],
    B: [ { role: "mel", inst: "violins", oct: 0, vel: .85 },
         { role: "mel", inst: "flute", oct: 1, vel: .3 },
         { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .35 },
         { role: "hits", inst: "spicc", pat: "x.x.x.x.", lo: "B3", hi: "G4", vel: .3 },
         { role: "counter", inst: "horns", lo: "D3", hi: "B3", every: 2, vel: .28 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "G2", vel: .55 },
         { role: "perc", inst: "bassdrum", pat: "x...x...x...x...", vel: .35 },
         { role: "perc", inst: "snare", pat: "..x...x...x...xx", vel: .16 } ] } };

  // The attack: running low strings and taiko (layer 0: the way home), tremolo and brass hits (1), the lament on
  // horns and celli, then the falling strain on violins over trumpets (2).
  H["attack"] = { dyn: .95, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "C2", hi: "C3", vel: .72 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "C1", vel: .65 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.x...x.x.x...x.", vel: .48 },
         { lvl: 0, role: "pad", inst: "choir", lo: "G3", hi: "D4", n: 3, vel: .38 },
         { lvl: 1, role: "pad", inst: "trem", lo: "C4", hi: "G4", n: 3, vel: .32 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X..x..x.", lo: "C2", hi: "G2", vel: .6 },
         { lvl: 1, role: "perc", inst: "timp", pat: "x...x...", vel: .45 },
         { lvl: 2, role: "mel", inst: "horns", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "celli", oct: 0, vel: .5 },
         { lvl: 2, role: "perc", inst: "snare", pat: "x.xx..x.x.xx..x.", vel: .28 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .4 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "C2", hi: "C3", vel: .74 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "C1", vel: .65 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.x...x.x.x.x.x.", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "G3", hi: "D4", n: 3, vel: .42 },
         { lvl: 1, role: "ost", inst: "spicc", pat: "16", shape: "arp", lo: "C4", hi: "C5", vel: .26 },
         { lvl: 1, role: "harm", inst: "horns", int: -2, oct: -1, vel: .48 },
         { lvl: 1, role: "perc", inst: "timp", pat: "x...x...", vel: .48 },
         { lvl: 2, role: "mel", inst: "violins", oct: 0, vel: .92 },
         { lvl: 2, role: "mel", inst: "trumpets", oct: -1, vel: .55 },
         { lvl: 2, role: "perc", inst: "snare", pat: "x.xx..x.x.xx..x.", vel: .3 },
         { lvl: 2, role: "swell", inst: "cym", beats: 2, vel: .45 } ] } };

  // The Stag: a tread. Basses and low brass on every step, taiko and bass drum, a low choir; tremolo and trumpet
  // stabs join (1); the tune on tubas-and-horns low, the celli doubling (2). B lifts it to violins and horns.
  H["battle-stag"] = { dyn: 1, sections: {
    A: [ { lvl: 0, role: "bass", inst: "basses", pat: "half", lo: "F1", vel: .64 },
         { lvl: 0, role: "bass", inst: "lowbrass", pat: "whole", lo: "F2", vel: .5 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.......x..x....", vel: .6 },
         { lvl: 0, role: "perc", inst: "bassdrum", pat: "x.......x.......", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "F3", hi: "C4", n: 3, vel: .45 },
         { lvl: 1, role: "pad", inst: "trem", lo: "C3", hi: "Ab3", n: 3, vel: .35 },
         { lvl: 1, role: "hits", inst: "trumpets", pat: "X.......", lo: "C4", hi: "A4", vel: .45 },
         { lvl: 1, role: "perc", inst: "timp", pat: "x...x...", vel: .5 },
         { lvl: 2, role: "mel", inst: "lowbrass", oct: 0, vel: .9 },
         { lvl: 2, role: "mel", inst: "horns", oct: 0, vel: .7 },
         { lvl: 2, role: "mel", inst: "celli", oct: 0, vel: .45 },
         { lvl: 2, role: "crash", inst: "cym", vel: .7 } ],
    B: [ { lvl: 0, role: "bass", inst: "basses", pat: "half", lo: "F1", vel: .64 },
         { lvl: 0, role: "bass", inst: "lowbrass", pat: "whole", lo: "F2", vel: .5 },
         { lvl: 0, role: "perc", inst: "taiko", pat: "x.......x..x..x.", vel: .62 },
         { lvl: 0, role: "perc", inst: "bassdrum", pat: "x.......x.......", vel: .5 },
         { lvl: 0, role: "pad", inst: "choir", lo: "F3", hi: "Db4", n: 3, vel: .5 },
         { lvl: 1, role: "pad", inst: "trem", lo: "C4", hi: "Ab4", n: 3, vel: .32 },
         { lvl: 1, role: "hits", inst: "lowbrass", pat: "X...x...", lo: "F2", hi: "C3", vel: .55 },
         { lvl: 1, role: "perc", inst: "timp", pat: "x.x.x...", vel: .5 },
         { lvl: 2, role: "mel", inst: "horns", oct: -1, vel: .92 },
         { lvl: 2, role: "mel", inst: "violins", oct: -1, vel: .6 },
         { lvl: 2, role: "perc", inst: "snare", pat: "x.......x.x.....", vel: .25 },
         { lvl: 2, role: "roll", inst: "timp", beats: 4, vel: .65 } ] } };
  // Jessa (Hob's Deck): a work song. Layer 0 is the tread: low spiccato, stamped bass drum, basses and violas.
  // Layer 1 a horn holding the chord and a clarinet a third under. Layer 2 the tune on the celli; in the second
  // strain the fair reel comes back faintly on violins above, the way Hob's last night would.
  H["battle-jessa"] = { dyn: .95, sections: {
    A: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "G2", hi: "G3", vel: .6 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .6 },
         { lvl: 0, role: "perc", inst: "bassdrum", pat: "x.......x.......", vel: .45 },
         { lvl: 0, role: "perc", inst: "snare", pat: "....x.......x...", vel: .14 },
         { lvl: 0, role: "pad", inst: "violas", lo: "D3", hi: "Bb3", n: 3, vel: .36 },
         { lvl: 1, role: "pad", inst: "horns", lo: "D3", hi: "Bb3", n: 2, vel: .3 },
         { lvl: 1, role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .34 },
         { lvl: 2, role: "mel", inst: "celli", oct: -1, vel: .85 },
         { lvl: 2, role: "perc", inst: "timp", pat: "x...............", vel: .3 } ],
    B: [ { lvl: 0, role: "ost", inst: "lowspicc", pat: "8", shape: "rock", lo: "G2", hi: "G3", vel: .62 },
         { lvl: 0, role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .6 },
         { lvl: 0, role: "perc", inst: "bassdrum", pat: "x.......x.......", vel: .45 },
         { lvl: 0, role: "perc", inst: "snare", pat: "....x.......x.x.", vel: .15 },
         { lvl: 0, role: "pad", inst: "violas", lo: "D3", hi: "Bb3", n: 3, vel: .36 },
         { lvl: 1, role: "counter", inst: "horns", lo: "D3", hi: "Bb3", every: 2, vel: .34 },
         { lvl: 1, role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .3 },
         { lvl: 2, role: "mel", inst: "celli", oct: -1, vel: .8 },
         { lvl: 2, role: "mel", inst: "violins", oct: 1, vel: .26 },
         { lvl: 2, role: "perc", inst: "timp", pat: "x.......x.......", vel: .32 } ] } };
  // The wild fields (Ch 5): open and wide, a little tense. A flute on the tune over open-fifth horns and high
  // violins; a quiet spiccato ticks in eighths under everything (the day running out). The horns and violas take the
  // motif in the second strain over a soft timpani and a brushed snare. No roll on the last bar (seam clicks, #137).
  H["wild-fields"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "flute", oct: 0, vel: .8 },
         { role: "ost", inst: "spicc", pat: "8", shape: "root5", lo: "D4", hi: "D5", vel: .22 },
         { role: "pad", inst: "violins", lo: "A4", hi: "E5", n: 2, vel: .2 },
         { role: "pad", inst: "horns", lo: "D3", hi: "A3", n: 2, vel: .26 },
         { role: "arp", inst: "harp", div: 4, lo: "D3", span: 2, vel: .32 },
         { role: "bass", inst: "celli", pat: "whole", lo: "D2", vel: .45 } ],
    B: [ { role: "mel", inst: "horns", oct: 0, vel: .75 },
         { role: "mel", inst: "violas", oct: 0, vel: .4 },
         { role: "harm", inst: "flute", int: 2, oct: 0, vel: .28 },
         { role: "ost", inst: "spicc", pat: "8", shape: "root5", lo: "D4", hi: "D5", vel: .26 },
         { role: "ost", inst: "lowspicc", pat: "8", shape: "root5", lo: "D2", hi: "D3", vel: .3 },
         { role: "pad", inst: "violins", lo: "A4", hi: "E5", n: 2, vel: .22 },
         { role: "bass", inst: "basses", pat: "half", lo: "D1", vel: .5 },
         { role: "perc", inst: "timp", pat: "x.......x.......", vel: .22 },
         { role: "perc", inst: "snare", pat: "....x.......x.x.", vel: .1 },
         { role: "swell", inst: "cym", beats: 4, vel: .25 } ] } };
  // ---- the Brindle Ford theme for the times of day (tracks/book1.js) ----
  // Morning: flute over a slow harp and high, thin strings; the oboe takes the motif with a celesta above. No drums.
  H["brindle-morning"] = { dyn: .78, sections: {
    A: [ { role: "mel", inst: "flute", oct: 0, vel: .78 },
         { role: "arp", inst: "harp", div: 4, lo: "G3", span: 2, vel: .38 },
         { role: "pad", inst: "violins", lo: "B4", hi: "G5", n: 2, vel: .18 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 2, vel: .26 },
         { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .38 } ],
    B: [ { role: "mel", inst: "oboe", oct: 0, vel: .8 },
         { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .32 },
         { role: "counter", inst: "celesta", lo: "D5", hi: "B5", every: 2, vel: .22 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .34 },
         { role: "pad", inst: "choiroo", lo: "B3", hi: "G4", n: 3, vel: .24 },
         { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .38 } ] } };

  // Market day: quick and busy. Oboe over off-beat spiccato chords and a stepping bass; violins and a horn call after.
  H["brindle-market"] = { dyn: .85, sections: {
    A: [ { role: "mel", inst: "oboe", oct: 0, vel: .8 },
         { role: "hits", inst: "spicc", pat: "..x...x.", lo: "B3", hi: "G4", vel: .26 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "G2", vel: .5 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .28 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 3, vel: .26 },
         { role: "perc", inst: "snare", pat: "....x.......x.x.", vel: .12 } ],
    B: [ { role: "mel", inst: "violins", oct: 0, vel: .82 },
         { role: "mel", inst: "flute", oct: 0, vel: .35 },
         { role: "counter", inst: "horns", lo: "D3", hi: "B3", every: 2, vel: .4 },
         { role: "hits", inst: "spicc", pat: "..x...x.", lo: "B3", hi: "G4", vel: .26 },
         { role: "bass", inst: "lowspicc", pat: "march", lo: "G2", vel: .5 },
         { role: "perc", inst: "snare", pat: "....x.......x.x.", vel: .16 },
         { role: "perc", inst: "timp", pat: "x.......x.......", vel: .16 } ] } };

  // Night: a lone horn over held violas and a harp that hardly moves; a clarinet answers with the celli a sixth below.
  H["brindle-night"] = { dyn: .72, sections: {
    A: [ { role: "mel", inst: "horns", oct: -1, vel: .7 },
         { role: "arp", inst: "harp", div: 2, lo: "G2", span: 2, vel: .3 },
         { role: "pad", inst: "violas", lo: "B2", hi: "G3", n: 3, vel: .28 },
         { role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .36 } ],
    B: [ { role: "mel", inst: "clarinet", oct: 0, vel: .72 },
         { role: "harm", inst: "celli", int: -5, oct: 0, vel: .3 },
         { role: "counter", inst: "celesta", lo: "D5", hi: "B5", every: 4, vel: .14 },
         { role: "arp", inst: "harp", div: 2, lo: "G2", span: 2, vel: .28 },
         { role: "pad", inst: "choiroo", lo: "G3", hi: "D4", n: 3, vel: .22 },
         { role: "bass", inst: "basses", pat: "whole", lo: "G1", vel: .36 } ] } };

  // Four Tins: the fullest arrangement. Violins and celli in octaves on the tune; then trumpets and violins on the motif
  // over horns, choir, harp and timpani. A cymbal swell into the loop rather than a roll (seam clicks, see #137).
  H["brindle-full"] = { dyn: .95, sections: {
    A: [ { role: "mel", inst: "violins", oct: 0, vel: .86 },
         { role: "mel", inst: "celli", oct: -1, vel: .55 },
         { role: "harm", inst: "flute", int: -2, oct: 0, vel: .3 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .4 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 3, vel: .38 },
         { role: "pad", inst: "horns", lo: "D3", hi: "B3", n: 3, vel: .3 },
         { role: "bass", inst: "basses", pat: "half", lo: "G1", vel: .55 },
         { role: "perc", inst: "timp", pat: "x.......x.......", vel: .3 } ],
    B: [ { role: "mel", inst: "trumpets", oct: 0, vel: .7 },
         { role: "mel", inst: "violins", oct: 0, vel: .86 },
         { role: "harm", inst: "horns", int: -2, oct: -1, vel: .5 },
         { role: "counter", inst: "celli", lo: "G2", hi: "D3", every: 2, vel: .4 },
         { role: "arp", inst: "harp", div: 8, lo: "G2", span: 2, vel: .4 },
         { role: "pad", inst: "choir", lo: "B3", hi: "G4", n: 3, vel: .45 },
         { role: "bass", inst: "basses", pat: "half", lo: "G1", vel: .6 },
         { role: "bass", inst: "lowbrass", pat: "whole", lo: "G2", vel: .3 },
         { role: "perc", inst: "timp", pat: "x.......x...x...", vel: .4 },
         { role: "swell", inst: "cym", beats: 4, vel: .4 } ] } };

  // Alone: the tune and nothing under it. A clarinet, then a flute for the motif.
  H["brindle-alone"] = { dyn: .8, sections: {
    A: [ { role: "mel", inst: "clarinet", oct: 0, vel: .8 } ],
    B: [ { role: "mel", inst: "flute", oct: 0, vel: .78 } ] } };

  // Winter evening in the hall (interlude I1, I3): small and indoors. Celli low and warm on the tune over a slow harp,
  // thin violas and a celesta now and then (lamplight); a flute takes the motif with a clarinet a third under it.
  // No basses, brass, choir or percussion: a room of children, not a town.
  H["brindle-hearth"] = { dyn: .74, sections: {
    A: [ { role: "mel", inst: "celli", oct: -1, vel: .74 },
         { role: "arp", inst: "harp", div: 4, lo: "G2", span: 2, vel: .34 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 2, vel: .2 },
         { role: "counter", inst: "celesta", lo: "D5", hi: "B5", every: 4, vel: .14 } ],
    B: [ { role: "mel", inst: "flute", oct: 0, vel: .7 },
         { role: "harm", inst: "clarinet", int: -2, oct: 0, vel: .3 },
         { role: "arp", inst: "harp", div: 4, lo: "G2", span: 2, vel: .32 },
         { role: "pad", inst: "violas", lo: "D3", hi: "B3", n: 2, vel: .2 },
         { role: "bass", inst: "celli", pat: "whole", lo: "G2", vel: .34 } ] } };

  // Bedtime (interlude I2): one harp. The tune alone; then the motif with the harp's own low strings an octave down.
  H["brindle-lullaby"] = { dyn: .78, sections: {
    A: [ { role: "mel", inst: "harp", oct: 0, vel: .8 } ],
    B: [ { role: "mel", inst: "harp", oct: 0, vel: .8 },
         { role: "bass", inst: "harp", pat: "whole", lo: "G2", vel: .34 } ] } };
})(typeof window !== "undefined" ? window : globalThis);
