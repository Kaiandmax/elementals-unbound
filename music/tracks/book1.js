/* Elementals Unbound - new cues for Book 1's scene sheets (story/book1/scenes/, 2026-12-22). The Prologue first:
   the harvest fair's fiddle tune (P1), the attack on the Ford (P3-P5) and the Stag's own theme (P7). Each melody
   grows from music already in the game, so the town's tune, the burning and the Stag belong together:
   - fair: Brindle Ford's tune as a reel, then the "Unbound" motif as the second strain.
   - attack: the cold open's lament (The Ford Burning) driven hard, with a new running second half. Layered, so the
     game can drop it to layer 0-1 for P5's "attack music, lower" (setIntensity .2-.5).
   - battle-stag: low and heavy, Phrygian dominant, the crowned fire wild that walks through the gate.
   - battle-jessa (Ch 7): Jessa's work song in G Dorian; its second strain is the fair reel in the minor. */
(function (g) {
  const T = (g.EU_TRACKS = g.EU_TRACKS || []), find = (id) => T.find((t) => t.id === id);
  const add = (t) => T.push(Object.assign({ book: 1 }, t));

  add({ id: "fair", name: "The Harvest Fair", group: "scene", sound: "main", tonic: "G3", mode: "ionian", bpm: 132,
    desc: "Prologue P1-P2: the Brindle Ford theme played as a fair, a fiddle reel over stamping feet, with the motif as its second strain. Stops dead at the bell.",
    p1: { duty: .5, env: { vol: 12, dir: -1, step: 4 }, vib: { delay: .15, rate: 6, cents: 14 } },
    p2: { style: "oompah", duty: .25, env: { vol: 7, dir: -1, step: 2 } }, bass: { style: "octave", wave: "tri" },
    drums: "k.h.k.hhk.h.k.hh", pad: false,
    sections: {
      A: { mel: "3:.5 4:.5 3:.5 2:.5 1:.5 2:.5 5:1 | 3:.5 4:.5 5:.5 4:.5 3:.5 2:.5 1:1 | 1:.5 2:.5 3:.5 4:.5 6:.5 5:.5 6:.5 7:.5 | 8:.5 7:.5 6:.5 7:.5 5:2 | 3:.5 4:.5 3:.5 2:.5 1:.5 2:.5 5:1 | 6:.5 7:.5 6:.5 5:.5 4:.5 5:.5 3:1 | 2:.5 3:.5 4:.5 3:.5 2:.5 1:.5 2:.5 0:.5 | 1:1 5:.5 3:.5 1:2",
           chords: "1 1 4 5 1 4 5 1" },
      B: { mel: "1:.5 1:.5 5:.5 5:.5 4:.5 3:.5 4:1 | 5:.5 6:.5 5:.5 6:.5 8:2 | 8:.5 9:.5 8:.5 7:.5 6:.5 5:.5 6:1 | 5:.5 4:.5 3:.5 2:.5 5:2 | 1:.5 1:.5 5:.5 5:.5 4:.5 3:.5 4:1 | 5:.5 6:.5 5:.5 6:.5 8:.5 9:.5 10:1 | 9:.5 8:.5 7:.5 6:.5 5:.5 4:.5 2:1 | 1:1 5:.5 3:.5 1:2",
           chords: "1 1 4 5 1 4 5 1" },
    } });

  const co = find("cold-open");
  add({ id: "attack", name: "Fire Over the Ford", group: "scene", sound: "fire", tonic: "C3", mode: "harmonic", bpm: 138, layered: true,
    desc: "Prologue P3-P5: the attack. The cold open's lament driven hard under running strings, then a falling second strain. Layered: at low intensity only the drums, bass and drone play (P5, the way home).",
    p1: { duty: .25, env: { vol: 13, dir: -1, step: 6 }, vib: { delay: .2, rate: 6, cents: 14 } },
    p2: { style: "arp", div: 16, duty: .125, env: { vol: 6, dir: -1, step: 1 } }, bass: { style: "drive", wave: "saw" },
    drums: "k.k.s..kk.k.s.s.", drums2: "h.hhh.hhh.hhh.hh", pad: true, fill: true,
    sections: {
      A: { mel: co.sections.A.mel, chords: co.sections.A.chords },
      B: { mel: "8:1 7:.5 6:.5 5:1 3:1 | 4:1 3:.5 2:.5 1:1 0:1 | 6:1 5:.5 4:.5 3:1 1:1 | 2:2 5:2 | 8:1 7:.5 6:.5 5:1 8:1 | 9:1 8:.5 7:.5 6:1 4:1 | 5:1 6:1 7:1 2:1 | 5:4",
           chords: "1 4 6 5 1 2 5 5" },
    } });

  add({ id: "battle-stag", name: "The Stag", group: "battle", layered: true, sound: "fire", tonic: "F2", mode: "phrygdom", bpm: 84,
    desc: "Prologue P7: the crowned Stag at the hedge gap. Slow and enormous, a tread more than a tune: low brass on the flat second, war drums, the choir underneath. The fight can't be won; the music doesn't pretend it can.",
    p1: { duty: .5, env: { vol: 13, dir: -1, step: 10 }, vib: { delay: .4, rate: 4, cents: 10 } },
    p2: { style: "stabs", duty: .25, env: { vol: 8, dir: -1, step: 3 } }, bass: { style: "drive", wave: "saw" },
    drums: "k.......k..k....", drums2: "....s.......s.s.", pad: true,
    sections: {
      A: { mel: "1:2 2:1 1:1 | 3:3 2:1 | 1:2 0:1 1:1 | 5:4 | 6:2 5:1 4:1 | 3:3 2:1 | 2:1 3:1 2:1 0:1 | 1:4",
           chords: "1 2 1 5 4 1 2 1" },
      B: { mel: "8:2 7:1 6:1 | 5:2 6:1 5:1 | 4:2 3:1 2:1 | 1:4 | 8:2 9:1 8:1 | 10:2 9:1 8:1 | 7:1 6:1 5:1 2:1 | 1:4",
           chords: "6 6 4 1 6 4 2 1" },
    } });
  add({ id: "battle-jessa", name: "Hob's Deck", group: "battle", layered: true, sound: "earth", tonic: "G3", mode: "dorian", bpm: 96,
    desc: "Ch 7 P3 (b1_jessa3): Jessa's theme, for the last turns of her bracket duel against Wren. A work song, plain and low: a stamping tread, the tune on the celli, no fanfare. The second strain is the Prologue's fair reel (Hob's last night) slowed into the minor, faint, on a fiddle above. It should sound like holding on, not winning.",
    p1: { duty: .5, env: { vol: 13, dir: -1, step: 8 }, vib: { delay: .35, rate: 4.5, cents: 10 } },
    p2: { style: "third", duty: .5, env: { vol: 7, dir: -1, step: 5 } }, bass: { style: "whole", wave: "hollow" },
    drums: "k.......k...s...", drums2: "....h.......h.h.", pad: true,
    sections: {
      A: { mel: "1:1 1:1 3:1 2:1 | 1:1.5 0:.5 1:2 | 3:1 3:1 5:1 4:1 | 3:1.5 2:.5 3:2 | 5:1 5:1 4:1 3:1 | 4:1 3:1 2:2 | 3:1 2:1 1:1 0:1 | 1:4",
           chords: "1 1 3 3 5 4 7 1" },
      B: { mel: "3:.5 4:.5 3:.5 2:.5 1:.5 2:.5 5:1 | 5:2 4:1 3:1 | 3:.5 4:.5 5:.5 4:.5 3:.5 2:.5 1:1 | 1:3 0:1 | 4:1 4:1 5:1 6:1 | 5:2 4:1 3:1 | 2:1 3:1 4:1 2:1 | 1:4",
           chords: "1 5 3 1 4 5 7 1" },
    } });
})(typeof window !== "undefined" ? window : globalThis);
