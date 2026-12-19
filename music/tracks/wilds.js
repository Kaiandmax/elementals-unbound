/* Elementals Unbound - wilderness tracks for the open world's biomes (Game Dev's ask, board m-1793023846649-gamedev).
   The world generator paints vale, forest, deepwood, sallow, orchard, farm, hills, crags, moor, marsh, fen, burnt,
   volcano, sky islands and coral reef. Suggested mapping (Game Dev hooks areas to ids):
     hills, crags -> wild-hills          forest, deepwood, sallow -> wild-forest     moor, marsh, fen -> wild-moor
     volcano, burnt -> wild-volcano      sky islands -> wild-sky                     coral reef -> wild-reef
     vale -> hearthvale-roads            farm -> brindle-ford                        orchard -> greyapple-orchard
     dungeon interiors -> vault (the Weir Vault keeps weir-vault) */
(function (g) {
  const T = (g.EU_TRACKS = g.EU_TRACKS || []);
  const W = (t) => T.push(Object.assign({ group: "zone", wild: true }, t));

  W({ id: "wild-hills", name: "The Hills", sound: "main", tonic: "A2", mode: "dorian", bpm: 112,
    desc: "Hills and crags: open and climbing, a walking bass, the tune reaching for the summit in its second half.",
    p1: { duty: .25, env: { vol: 12, dir: -1, step: 7 }, vib: { delay: .2, rate: 5.5, cents: 16 } },
    p2: { style: "counter", duty: .25, env: { vol: 7, dir: -1, step: 8 } }, bass: { style: "walk", wave: "tri" },
    drums: "k...h.h.k.h.h.h.", pad: true,
    sections: {
      A: { mel: "5:1.5 4:.5 5:1 8:1 | 7:1.5 6:.5 5:2 | 4:1.5 5:.5 6:1 4:1 | 5:4 | 5:1.5 4:.5 5:1 8:1 | 10:1.5 9:.5 8:1 7:1 | 6:1 5:1 4:1 2:1 | 1:4",
           chords: "1 7 4 5 1 3 2 1" },
      B: { mel: "1:1 5:1 8:2 | 7:1 5:1 4:2 | 3:1 5:1 7:2 | 6:2 4:2 | 1:1 5:1 8:2 | 9:1 8:1 7:2 | 6:1 7:1 8:1 9:1 | 8:4",
           chords: "1 7 3 4 1 5 2 1" },
    } });

  W({ id: "wild-forest", name: "The Woods", sound: "water", tonic: "E3", mode: "aeolian", bpm: 96,
    desc: "Forest, deepwood and the sallow: a quiet minor tune over rippling arpeggios, then little birdsong figures.",
    p1: { duty: .5, env: { vol: 11, dir: -1, step: 9 }, vib: { delay: .25, rate: 5, cents: 18 } },
    p2: { style: "arp", div: 12, duty: .125, env: { vol: 5, dir: -1, step: 2 } }, bass: { style: "pedal", wave: "soft" },
    drums: "......h.....h.h.", pad: true,
    sections: {
      A: { mel: "1:1 3:1 5:2 | 4:1 3:.5 2:.5 1:2 | 6:1 5:1 3:1 5:1 | 7:4 | 1:1 3:1 5:2 | 8:1 7:.5 6:.5 5:2 | 4:1 5:1 2:1 0:1 | 1:4",
           chords: "1 4 6 7 1 6 7 1" },
      B: { mel: "8:.5 10:.5 8:1 5:2 | 7:.5 9:.5 7:1 4:2 | 6:.5 8:.5 6:1 3:2 | 5:4 | 8:.5 10:.5 8:1 5:2 | 9:.5 11:.5 9:1 6:2 | 5:1 4:1 2:1 0:1 | 1:4",
           chords: "1 7 6 5 1 4 7 1" },
    } });

  W({ id: "wild-moor", name: "The Moor and Fen", sound: "earth", tonic: "B2", mode: "dorian", bpm: 80, drumsHD: .8,
    desc: "Moor, marsh and fen: wind over the heath in long notes, echoing a full beat behind, then mist settling low.",
    p1: { duty: .5, env: { vol: 11, dir: -1, step: 11 }, vib: { delay: .35, rate: 4.5, cents: 16 } },
    p2: { style: "echo", delay: 1, duty: .25, env: { vol: 5, dir: -1, step: 8 } }, bass: { style: "whole", wave: "hollow" },
    drums: "k...............", pad: true,
    sections: {
      A: { mel: "1:3 2:1 | 3:2 2:1 1:1 | 0:3 1:1 | 5:4 | 1:3 2:1 | 3:2 4:1 5:1 | 6:2 5:1 4:1 | 5:4",
           chords: "1 3 7 5 1 3 4 5" },
      B: { mel: "8:2 7:1 5:1 | 6:2 5:1 3:1 | 4:2 3:1 1:1 | 2:4 | 8:2 9:1 10:1 | 11:2 10:1 9:1 | 8:1 7:1 5:1 4:1 | 1:4",
           chords: "1 3 4 2 1 7 5 1" },
    } });

  W({ id: "wild-volcano", name: "The Burning Lands", sound: "fire", tonic: "F#3", mode: "phrygdom", bpm: 120, drumsHD: .75,
    desc: "Volcanoes and burnt country: a slow-boiling Phrygian dominant line, then surges like lava running downhill.",
    bass: { style: "drive", wave: "saw" }, drums: "k..k..k.s..k.ks.", pad: true, fill: true,
    sections: {
      A: { mel: "1:1 2:1 1:1 5:1 | 6:1 5:1 4:1 2:1 | 3:1 4:1 5:1 6:1 | 5:4 | 8:1 9:1 8:1 5:1 | 6:1 7:1 9:1 7:1 | 6:1 5:1 4:1 2:1 | 1:4",
           chords: "1 2 1 1 1 7 2 1" },
      B: { mel: "8:.5 7:.5 6:.5 5:.5 6:1 5:1 | 5:.5 4:.5 3:.5 2:.5 3:1 2:1 | 4:.5 3:.5 2:.5 1:.5 2:1 1:1 | 0:2 1:2 | 8:.5 7:.5 6:.5 5:.5 6:1 5:1 | 9:1 10:1 11:1 9:1 | 8:1 7:1 6:1 2:1 | 1:4",
           chords: "6 2 1 7 6 2 7 1" },
    } });

  W({ id: "wild-sky", name: "The Sky Islands", sound: "wind", tonic: "Ab2", mode: "lydian", bpm: 104,
    desc: "Floating sky islands: Lydian and weightless, harp-like triplets, a tune that drifts upward and stays there.",
    p2: { style: "arp", div: 12, duty: .125, env: { vol: 5, dir: -1, step: 3 } }, drums: "..h..h..h..h", pad: true,
    sections: {
      A: { mel: "5:1 8:1 9:1/3 10:1/3 9:1/3 8:1 | 7:2 6:1 5:1 | 4:1 5:1 6:1/3 7:1/3 6:1/3 5:1 | 5:4 | 5:1 8:1 9:1/3 10:1/3 9:1/3 8:1 | 10:2 9:1 8:1 | 9:1 7:1 6:1 2:1 | 8:4",
           chords: "1 5 2 5 1 6 2 1" },
      B: { mel: "10:2 11:1 12:1 | 11:2 9:2 | 8:2 9:1 10:1 | 9:4 | 10:2 11:1 12:1 | 13:2 12:1 10:1 | 11:1 10:1 9:1 7:1 | 8:4",
           chords: "1 2 6 5 1 6 2 1" },
    } });

  W({ id: "wild-reef", name: "The Coral Reef", sound: "water", tonic: "Eb3", mode: "mixolydian", bpm: 100,
    desc: "Coral forests: bubbling arpeggiated figures, then a slow sway like the tide moving through the reef.",
    p2: { style: "arp", div: 12, duty: .125, env: { vol: 5, dir: -1, step: 2 } }, drums: "..h..h.h..h.", pad: true,
    sections: {
      A: { mel: "1:.5 3:.5 5:1 6:.5 5:.5 3:1 | 4:.5 6:.5 8:1 7:.5 6:.5 4:1 | 5:.5 7:.5 9:1 8:.5 7:.5 5:1 | 8:3 r:1 | 1:.5 3:.5 5:1 6:.5 5:.5 3:1 | 7:.5 9:.5 11:1 10:.5 9:.5 7:1 | 6:1 5:1 4:1 2:1 | 1:3 r:1",
           chords: "1 4 5 1 1 7 2 1" },
      B: { mel: "8:2 7:1 6:1 | 5:2 4:1 3:1 | 4:2 6:1 8:1 | 7:4 | 8:2 9:1 10:1 | 11:2 10:1 9:1 | 8:1 7:1 5:1 4:1 | 8:4",
           chords: "6 1 4 7 6 2 7 1" },
    } });
})(typeof window !== "undefined" ? window : globalThis);
