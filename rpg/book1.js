/* ---------------- RPG layer: Book 1, "The Trials", as the demo (owner: Game Dev; every word is Story's) ----------------
   Story's chapter plan: https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC (Prologue + Chapters 1-9). This file places
   Book 1's people, scenes, gates, doors and lighting in Brindle Ford, Calder Mill and the trials fields.
   The words below are GAME DEV DRAFTS adapted from the plan so the demo plays end to end: Story replaces them by key
   (b1_*) from story/data/*.js with Object.assign(RPG_TEXT, {...}), or edits them here. Formats: the header of rpg/maps.js
   (text, choices, NPC states) and rpg/actors.js (routes, followers, scene steps, doors, time of day).

   Flags, in story order:
     Prologue  b1_card (Mads gives the card) · b1_bell · b1_stag_in · b1_hob_down · b1_mads_down · b1_dad_gone · b1_gate_out (out of the north gate) · b1_hid (reeds;
               dawn) · b1_finch (the practice card's finch) · b1_finch_gone · b1_sera · b1_stag_gone · b1_dad_back · b1_pro_done
     Ch 1      b1_tin · b1_dad_talk1 · chores in any order: b1_grain (a sack on Wren's shoulders) → b1_job_hopper, b1_job_sacks,
               b1_job_sluice (b1_dad_out → b1_dad_oiling) · b1_dad_in · b1_tilly_in · b1_tilly_done · b1_flour_up · b1_ate (remembered) ·
               b1_eat_ok · b1_flour
     Ch 2      b1_goat · b1_hattie_in (the square, P2) · b1_hesk2 · b1_q1 · b1_q2 · b1_q3 (the queue, P4) · b1_signed · b1_read_notice ·
               b1_sowerby · b1_jessa_met · b1_ch3 (set at home)
     Ch 2+     b1_ch2_heard (P7b overheard at the tally) · b1_pruett_gone (Ch 3 P0, Pruett's cart)
     Ch 3      b1_ch3_up (Jessa off the rail) · b1_duel1 · b1_duel2 · b1_sprite_out · b1_sprite_gone · b1_hopefuls · b1_jessa_left ·
               b1_ch3_done · b1_ch4
     Ch 4      scene_b1_ch4_waiting · b1_barge_in · b1_crowd_home · b1_mads_in · b1_landed · b1_inn (the inn scene) · b1_plate · b1_plate_back · b1_ch5 (home)
     Ch 5      b1_rush (the yard empties) · b1_doors · b1_rules (gate open) · b1_gone · b1_sun1-3 (the sun) · <wild>_beaten / <wild>_gone ·
               b1_bound + b1_jar_<el> (the jar, remembered) · b1_runner_in · b1_ada_done (b1_helped_ada: remembered) · b1_dusk · b1_ch5_done
     Ch 6      b1_bk1-4 (the bracket chalked) · b1_drawn · b1_jessa_out6 · b1_inn6 (the inn after the draw) · b1_dad_down / b1_dad_up (the stairs) · b1_ch7 (home)
     Ch 7      b1_jessa_beaten · b1_jessa_follow | b1_jessa_letbe (remembered) · b1_ch7_done · b1_ch8 (home)
     Ch 8      b1_sf1_on · b1_coll_beaten · b1_sf_cut · b1_semi2 · b1_hush8 · b1_glimpse8(_x) · b1_final_sq · b1_cheer8 · b1_final (b1_pell_beaten | b1_pell_won) + b1_ch8_done
     Ch 9      b1_quiet9 · b1_cheer9 · b1_mads_gone9 · b1_pell_in9 · b1_jessa9 · b1_badges · b1_ch9_heard (the tally) · b1_deck_sold · b1_case_full
               · b1_counter (Pell at the counter, after the badges) · b1_stick9 · b1_mads_out9 · b1_done
     Ch 9      b1_badges (= b1_licensed, the Tin rank) · b1_done (end of Book 1; the gates open) */

(function(){
  const HV = RPG_REGIONS.hearthvale, M = RPG_MAPS;
  const npc = (list, o) => list.push(o);
  const KID = 28;   // children's drawn height (adults are 42 before PX_PEOPLE_K): Tilly, Bea in the Prologue; Wren at seven is KID / 42 (designer, 2026-12-24)
  const town = o => npc(HV.npcs, o);
  // Ambient townsfolk say something about the day; `days` is [flag, key] pairs, latest first.
  const days = (pairs, last) => [...pairs.map(([f, k]) => ({ when:f, text:k })), ...(last ? [{ text:last }] : [])];

  /* ---- Lighting, music, gates, doors ---- */
  HV.tod = [
    { unless:"b1_bell", mode:"dusk" },
    { unless:"b1_hid", mode:"fire" },
    { unless:"b1_pro_done", mode:"dawn" },
    { when:"b1_ch3", unless:"b1_duel1", mode:"dawn" },   // Ch 3 P1: early morning in the meadow, mist on the grass
    { when:"b1_landed", unless:"b1_ch5", mode:"night" },
    { when:"b1_ch4", unless:"b1_ch5", mode:"dusk" },
    { when:"b1_ch5", unless:"b1_rules", mode:"dawn" },          // Ch 5: the yard at dawn, then the sun moves one step per fight
    { when:["b1_rules", "b1_dusk"], unless:"b1_ch5_done", mode:"dusk" },
    { when:"b1_sun3", unless:"b1_ch5_done", mode:"evening" },
    { when:"b1_sun2", unless:"b1_ch5_done", mode:"afternoon" },
    { when:"b1_sun1", unless:"b1_ch5_done", mode:"day" },
    { when:"b1_rules", unless:"b1_ch5_done", mode:"morning" },
    { when:"b1_ch5_done", unless:"b1_ch7", mode:"night" },
    { when:"b1_qf_late", unless:"b1_ch8", mode:"afternoon" },   // Ch 7: the other quarter-finals, an afternoon later
    { when:"b1_counter", unless:"b1_done", mode:"night" },   // Ch 9: dusk for the badges and the tally, night after the hall
    { when:"b1_ch8_done", unless:"b1_done", mode:"dusk" },
  ];
  HV.musicBy = [   // the Prologue follows Music's cue sheet (music/tracks/README.md, "Book 1 scene sheets")
    { unless:"b1_alarm", music:"fair" },
    { when:"b1_mads_down", unless:"b1_reeds", music:"attack", intensity:0.3 },   // P4-P5, Dad and the way home: drums, bass and drone only (cue sheet)
    { when:"b1_bell", unless:"b1_reeds", music:"attack" },
    { when:"b1_sera", unless:"b1_pro_done", music:"seraphine" },
    { when:"b1_stag_gap", unless:"b1_pro_done", music:"battle-stag" },
    { when:"b1_reeds", unless:"b1_pro_done", music:"none" },
    { when:"b1_rules", unless:"b1_ch5_done", music:"wild-fields", rect:[44,85,132,110] },   // Ch 5 P3: the fields on day one (Music, m-1798092300000-music)
    { when:"b1_drawn", unless:"b1_ch7", music:"brindle-night", rect:[44,33,132,112] },   // Ch 6 P3: the town at night
    // Chapters 1-3 (Music's #154 arrangements, music/tracks/README.md): the mill and meadow in the morning, the square on market day
    { when:"b1_pro_done", unless:"b1_flour", music:"brindle-morning", rect:[74,33,83,47] },
    { when:"b1_ch3", unless:"b1_ch3_done", music:"brindle-morning", rect:[74,33,94,47] },
    { when:"b1_flour", unless:"b1_ch3", music:"brindle-market", rect:[53,48,132,85] },
    { when:"b1_counter", unless:"b1_done", music:"brindle-night", rect:[53,48,132,85] },     // Ch 9 (Music's cue table): walking home that night
    { when:"b1_badges", unless:"b1_done", music:"brindle-morning", rect:[53,48,132,85] },   // P1b: the quiet arrangement as the crowd breaks up
    { when:"b1_ch8_done", unless:"b1_done", music:"homecoming", rect:[53,48,132,85] },
    { when:"b1_ch7", unless:"b1_final", music:"battle-tournament", rect:[53,48,132,85] },
  ];
  M.house.musicBy = [ { when:"b1_drawn", unless:"b1_ch7", music:"none" }, { when:"b1_counter", unless:"b1_done", music:"none" }, { when:"b1_badges", unless:"b1_done", music:"homecoming" }, { when:"b1_pro_done", unless:"b1_flour", music:"brindle-morning" } ];
  const lamplit = list => list.map(([when, unless]) => ({ when, unless, mode:"lamplit" }));
  M.house.tod = [ { when:"b1_drawn", unless:"b1_ch7", mode:"candle" }, ...lamplit([["b1_landed", "b1_ch5"], ["b1_ch7_done", "b1_ch8"], ["b1_badges", "b1_done"]]) ];
  M.hall_ford.tod = lamplit([["b1_ch5_done", "b1_ch7"], ["b1_badges", "b1_done"]]);
  M.inn_ford.tod = lamplit([["b1_landed", "b1_ch5"], ["b1_ch5_done", "b1_ch7"], ["b1_badges", "b1_done"]]);
  M.tanner_house.tod = [{ mode:"lamplit" }];

  // Gates: a sign on the gate tile is solid, so a closed gate is a sign with words.
  HV.signs.push(
    { x:84, y:84, text:"b1_gate_south", unless:"b1_rules" },
    { x:84, y:84, text:"b1_gate_south_shut", when:"b1_ch5_done", unless:"b1_done" },
    { x:124, y:47, text:"b1_gate_east", unless:"b1_gate_down" }, { x:124, y:47, text:"b1_gate_east", when:"b1_pro_done", unless:"b1_done" },
    { x:67, y:61, text:[ { when:"b1_ch9_heard", text:"b1_ch9_tally_look" }, { text:"b1_ch2_tally" } ] },
    { x:89, y:63, text:"b1_sign_landing" },
  );
  // The doors that open close during the fire; the rest say why they're shut.
  for (const w of HV.warps) if (["house", "hall_ford", "inn_ford"].includes(w.to)) w.when = "b1_pro_done";
  { const i = HV.warps.findIndex(w => w.to === "house"), w = HV.warps[i];   // Ch 4: home only once the inn scene has played (sheet 04 P3)
    HV.warps.splice(i, 1, { ...w, unless:"b1_ch4" }, { ...w, when:"b1_inn" }); }
  const fire = [ { unless:"b1_bell", text:"b1_door_fair" }, { when:"b1_bell", unless:"b1_pro_done", text:"b1_door_fire" } ];
  HV.doors = {
    "76,43": [ { unless:"b1_bell", text:"b1_door_mill_fair" }, { when:"b1_bell", unless:"b1_pro_done", text:"b1_pro_milldoor" }, { when:"b1_ch4", unless:"b1_inn", text:"b1_door_mill_ch4" } ],
    "71,58": fire, "87,59": fire,
    "56,55": [ { unless:"b1_bell", text:"b1_door_fair" }, { when:"b1_bell", unless:"b1_pro_done", text:"b1_pro_knock" }, "b1_door_weaver" ], "56,68": [ ...fire, "b1_door_gatehouse" ], "108,54": [ ...fire, "b1_door_singer" ],
    "102,57": [ ...fire, "b1_door_barn" ], "56,62": [ ...fire, "b1_door_cat" ], "79,60": [ ...fire, "b1_door_smithy" ],
    "108,65": [ ...fire, "b1_door_bakery" ], "55,74": [ ...fire, "b1_door_tanner" ],
    "84,81": [ ...fire, "b1_door_burnt" ], "84,76": [ ...fire, "b1_door_notbuying" ], "88,76": [ ...fire, "b1_door_snoring" ],
    "66,78": [ ...fire, "b1_door_boots" ],
  };

  /* ---- Prologue: the harvest fair, the fire, the reeds, dawn. Restaged from Story's scene sheet (story/book1/scenes/00-prologue.md,
     v0.104): P1 fair · P2 Mads's light (b1_pro_light) · P3 the attack (b1_pro_attack) · P4 Dad (b1_pro_dadgo) · P5 the way home
     (player) · P6 the reeds (b1_pro_reeds) · P7 dawn (b1_pro_dawn) · P8 Seraphine (b1_pro_sera_in) · P9 Dad and Mads (b1_pro_home). ---- */
  HV.wrenSize = M.house.wrenSize = [ { unless:"b1_pro_done", k:KID / 42 } ];   // Wren is seven
  HV.ambBy = [
    { unless:"b1_alarm", loops:["crowd"], vel:0.8 },
    { when:"b1_alarm", unless:"b1_stag_in", loops:["bell-alarm"], vel:0.6 },   // the alarm bell: only while the attack opens, quieter; it stops
                                                                               // when the Stag comes into the square (designer, 2026-12-29: constant bell annoying)
    { when:"b1_bell", unless:"b1_hid", loops:["fire-crackle"] },
    { when:"b1_reeds", unless:"b1_pro_done", loops:["mill-wheel"] },
    { when:"b1_pro_done", unless:"b1_job_sluice", loops:["mill-wheel"], vel:0.7, rect:[72,33,84,47] },   // Ch 1: the wheel, heard in the yard;
    { when:"b1_job_sluice", loops:["mill-wheel-fast"], vel:0.7, rect:[72,33,84,47] },                     // faster once the sluice is freed
  ];
  HV.young = [ { unless:"b1_pro_done", who:["wren", "bea"] } ];   // no grown-up faces for the children (port_<name>_young when drawn)
  HV.strings = [ { a:[71,58], b:[87,59], unless:"b1_stag_in" }, { a:[87,59], b:[71,62], unless:"b1_stag_in" }, { a:[65,59], b:[71,58], unless:"b1_stag_in" } ];
  town({ id:"bea_small", x:68, y:59, dir:"up", px:"char_bea", size:KID, unless:"b1_pro_done", talk:"b1_pro_bea",
         follow:{ speed:3.3, leash:2.3, text:"b1_pro_wait", when:"b1_dad_gone" }, ambient:{ text:"b1_pro_bea_bark", unless:"b1_card" } });
  // P1: the fair
  // P1 marks from Story's big-Ford sheet (#170): Dad at the end of the cider table, Hob and Ilse with the lantern between the hall
  // and the smithy, fair-goers spread over the square, the inn door and the landing so the big square looks full.
  town({ id:"dad_fair", x:67, y:63, dir:"left", unless:"b1_dad_gone", talk:"b1_pro_dad" });
  for (const [i, x] of [[1, 65], [2, 66]]) town({ id:"cider_table" + i, x, y:63, px:"furn_table", size:0.9, unless:"b1_bell", talk:"b1_pro_dad" });
  town({ id:"mads_fair", x:71, y:61, dir:"down", pose:"sit", unless:"b1_mads_down", talk:[ { when:"b1_card", text:"b1_pro_mads_after" }, { text:"b1_pro_light" } ] });
  town({ id:"hob_fair", x:76, y:60, dir:"down", unless:"b1_hob_down", talk:"b1_pro_hob" });
  town({ id:"ilse_fair", x:77, y:61, dir:"left", unless:"b1_ilse_down", talk:"b1_pro_ilse" });
  town({ id:"folk_fair1", x:68, y:67, dir:"right", unless:"b1_bell", route:{ pts:[[68,67],[73,67]], wait:1800, speed:1 }, talk:"b1_pro_folk1" });
  town({ id:"folk_fair2", x:76, y:68, dir:"left", unless:"b1_bell", route:{ pts:[[76,68],[81,66]], wait:1400, speed:0.9 }, talk:"b1_pro_folk2" });
  town({ id:"folk_fair6", x:87, y:60, dir:"down", unless:"b1_bell", talk:"b1_pro_folk5" });   // at the inn door
  for (const [i, x, y, d, k] of [[7, 80, 63, "left", "b1_pro_folk2"], [8, 72, 65, "up", "b1_pro_folk1"], [9, 84, 65, "left", "b1_pro_folk4"], [10, 79, 66, "up", "b1_pro_folk5"]])
    town({ id:"folk_fair" + i, x, y, dir:d, unless:"b1_bell", talk:k });   // more fair-goers, so the long square reads as full
  town({ id:"folk_fair3", x:66, y:60, dir:"up", unless:"b1_bell", talk:"b1_pro_folk3" });
  town({ id:"folk_fair4", x:89, y:63, dir:"right", unless:"b1_bell", talk:"b1_pro_folk4" });
  town({ id:"keeper_fair", x:100, y:66, dir:"down", unless:"b1_bell", talk:"b1_pro_folk5" });
  town({ id:"fiddler", x:67, y:60, dir:"up", px:"char_folk2", unless:"b1_bell", talk:"b1_pro_fiddler" });
  town({ id:"apples", x:65, y:60, px:"deco_stall", unless:"b1_bell", talk:"b1_pro_folk3" });
  town({ id:"apples_down", x:65, y:60, px:"deco_stall", pose:"tipped", when:"b1_bell", unless:"b1_pro_done", talk:"b1_pro_apples_down" });
  for (const [i, x, y, d] of [[1, 94, 66, "right"], [2, 93, 66, "left"], [3, 95, 66, "left"], [4, 94, 67, "up"]])   // a crowd on the ford
    town({ id:"bridge_crowd" + i, x, y, dir:d, unless:"b1_bell", look:{ hair: i % 2 ? "#ddd" : "#333" }, talk:"b1_pro_bridge_fair" });
  // P3: the attack. Hounds pour in from the east gate, then hold the square and the street (touching one turns Wren back).
  for (const [i, x, y, tx, ty] of [[1, 104, 66, 95, 66], [2, 108, 66, 99, 66], [3, 106, 67, 94, 66], [4, 108, 67, 103, 66], [5, 106, 66, 77, 61], [6, 105, 67, 107, 66]])
    town({ id:"hound_p" + i, x, y, dir:"left", px:"mon_hound", size:0.6, when:"b1_bell", unless:"b1_posts", talk:"b1_hound_growl", go:[tx, ty] });
  for (const [i, x, y, pts] of [[1, 76, 60, [[76,60],[76,63]]], [2, 99, 66, [[99,66],[106,66]]], [3, 85, 60, [[85,60],[85,64]]], [4, 95, 66, [[95,66],[103,66]]]])
    town({ id:"hound_r" + i, x, y, dir:"left", px:"mon_hound", size:0.6, when:"b1_posts", unless:"b1_hid", bump:true, talk:"b1_hound_growl", route:{ pts, speed:1.1, wait:1400 } });
  // P5 (Story #170): a hound lies at the top of Weaver's Yard (a dead end) and one stands in the inn alley; the alley beside the hall is the way.
  town({ id:"hound_yard", x:54, y:51, dir:"down", px:"mon_hound", size:0.6, when:"b1_posts", unless:"b1_hid", bump:true, talk:"b1_hound_yard" });
  town({ id:"hound_inn", x:82, y:55, dir:"down", px:"mon_hound", size:0.6, when:"b1_posts", unless:"b1_hid", bump:true, talk:"b1_hound_growl" });
  town({ id:"gate_down", x:124, y:47, px:"@gate_down", when:"b1_gate_down", unless:"b1_pro_done", talk:"b1_pro_gate_down" });
  town({ id:"stag_walk", x:124, y:45, dir:"left", px:"mon_stag", size:0.95, when:"b1_gate_down", unless:"b1_stag_in", talk:"b1_stag_look" });
  town({ id:"stag_sq", x:76, y:63, dir:"left", px:"mon_stag", size:0.95, when:"b1_stag_in", unless:"b1_dad_gone", talk:"b1_stag_look" });
  town({ id:"hob_wild", x:74, y:63, dir:"right", px:"mon_earth3", size:1.1, when:"b1_wild", unless:"b1_wild_gone", talk:"b1_stag_look" });
  town({ id:"hob_down", x:72, y:63, dir:"right", pose:"down", when:"b1_hob_down", unless:"b1_hid", talk:"b1_pro_hob_down" });
  town({ id:"ilse_down", x:73, y:62, dir:"right", pose:"down", when:"b1_ilse_down", unless:"b1_hid", talk:"b1_pro_ilse_down" });
  town({ id:"mads_beam", x:69, y:59, dir:"left", pose:"down", px:"char_mads", when:"b1_mads_down", unless:"b1_hid", talk:"b1_pro_mads_beam" });
  town({ id:"beam", x:69, y:59, px:"@beam", layer:0.1, when:"b1_mads_down", unless:"b1_hid", talk:"b1_pro_mads_beam" });
  town({ id:"dad_beam", x:70, y:59, dir:"left", pose:"lift", px:"char_dad", when:"b1_dad_gone", unless:"b1_hid", talk:"b1_pro_dad_beam" });
  // P5: the way home, restaged by Story for the big Ford (#170). The lane past the hall (x 62) burns across 59-66,54 (the weaver's
  // thatch to the hall's west wall); the alley beside the hall (x 76-77) is open, with the hall's east end burning beside it
  // (fires on the hall's own tiles, fx only); then the back strip (row 50) west to the lane above the fire and out of the gate.
  // Nothing burns on the strip outside the wall.
  for (const [i, x, y, t, u] of [[15, 59, 54, "b1_pro_alley", "b1_hid"], [1, 60, 54, "b1_pro_alley", "b1_hid"], [2, 61, 54, "b1_pro_alley", "b1_hid"], [3, 62, 54, "b1_pro_alley", "b1_hid"], [4, 63, 54, "b1_pro_alley", "b1_hid"],
                                  [9, 64, 54, "b1_pro_alley", "b1_hid"], [10, 65, 54, "b1_pro_alley", "b1_hid"], [11, 66, 54, "b1_pro_alley", "b1_hid"],
                                  [5, 62, 59, "b1_fire_lane", "b1_stag_gone"], [7, 87, 61, "b1_fire_lane", "b1_stag_gone"], [8, 68, 61, "b1_fire_lane", "b1_stag_gone"],
                                  [16, 90, 51, "b1_fire_lane", "b1_hid"], [17, 91, 51, "b1_fire_lane", "b1_hid"], [18, 92, 51, "b1_fire_lane", "b1_hid"],   // the inn's back, on the bank
                                  [12, 75, 52, "b1_fire_lane", "b1_hid"], [13, 75, 55, "b1_fire_lane", "b1_hid"], [14, 75, 57, "b1_fire_lane", "b1_hid"]])
    town({ id:"fire_" + i, x, y, px:"fx_fire", when:"b1_bell", unless:u, talk:t });
  // P7: dawn at the mill. The Stag comes from the village: behind the palisade at the right, over it onto the strip, then into the yard
  // from the south (designer, 2026-12-24: not through the mill wheel).
  for (const [i, x, y] of [[1, 80, 43], [2, 76, 44], [3, 77, 44]])   // round the mill's east corner, by the door, on the step
    town({ id:"hound_m" + i, x, y, dir:"right", px:"mon_hound", size:0.6, when:"b1_hm" + i, unless:"b1_stag_gone", talk:"b1_hound_growl" });
  // P7: the spent practice card's finch (Mads's), half there in front of Wren until the Stag's breath burns it away (designer, 2026-12-29)
  town({ id:"finch", x:80, y:44, dir:"right", px:"mon_finch", size:0.55, alpha:0.78, when:"b1_finch", unless:"b1_finch_gone", talk:"b1_finch_look" });
  town({ id:"stag_mill", x:86, y:50, dir:"left", px:"mon_stag", size:0.95, when:"b1_stag_gap", unless:"b1_stag_gone",
        talk:"b1_stag_look", trainer:"b1_stag", flag:"b1_stag_held", win:"b1_pro_sera_in", lose:"b1_pro_sera_in" });
  for (const [i, x, y] of [[1, 86, 48], [2, 85, 46]]) town({ id:"scorch_" + i, x, y, px:"@scorch", when:"b1_hedge_burnt", unless:"b1_pro_done", talk:"b1_pro_scorch" });
  // P8, P9
  town({ id:"seraphine", x:64, y:46, dir:"up", when:"b1_sera", unless:"b1_pro_done", talk:"b1_pro_sera" });
  town({ id:"dad_dawn", x:64, y:46, dir:"up", px:"char_dad", when:"b1_dad_back", unless:"b1_pro_done", talk:"b1_pro_dad_dawn" });
  town({ id:"carrier_a", x:64, y:47, dir:"up", px:"char_folk1", when:"b1_carry", unless:"b1_pro_done", talk:"b1_pro_carriers" });
  town({ id:"mads_door", x:65, y:47, dir:"right", px:"char_mads", pose:"carried", when:"b1_carry", unless:"b1_pro_done", talk:"b1_pro_mads_door" });
  town({ id:"carrier_b", x:63, y:47, dir:"up", px:"char_folk3", when:"b1_carry", unless:"b1_pro_done", talk:"b1_pro_carriers" });
  HV.scenes.push(
    { id:"b1_open", unless:"b1_card", text:"b1_pro_open" },
    { id:"b1_gate", area:[59,46,64,47], when:"b1_dad_gone", unless:"b1_hid", sets:"b1_gate_out" },   // out of the north gate
    { id:"b1_out", area:[66,46,69,47], when:"b1_dad_gone", unless:"b1_hid", text:"b1_pro_meadow" },   // on the strip: the lost shoe
  );

  /* ---- The town after the Prologue: people with somewhere to be ---- */
  const D = (k) => "b1_" + k;
  for (const [id, when, unless] of [["hattie_town", "b1_pro_done", ["b1_flour", "b1_ch5"]], ["hattie_town2", "b1_signed", ["b1_ch4", "b1_ch5"]]])   // Ch 2: on the hall steps, then inside
    town({ id, x:64, y:59, dir:"right", when, unless, px:"char_hattie",
           route:{ pts:[[64,59],[84,66],[100,66]], wait:1400, speed:1.2 },
           ambient:{ text:"b1_bark_hattie" }, talk:days([["b1_ch4", D("hattie_ch4")], ["b1_ch3", D("hattie_ch3")]], D(id === "hattie_town2" ? "hattie_ch2" : "hattie_ch1")) });   // Story #153: signed-up Hattie has her own line until Ch 3
  for (const [when, unless] of [["b1_ch5_done", "b1_ch7"], ["b1_final", "b1_ch8_done"]])   // Ch 7-8: she's the judge on the hall steps (hattie_sq)
    town({ id:"hattie_late", x:70, y:60, dir:"down", when, unless, talk:days([["b1_ch8", D("hattie_ch8")]], D("hattie_ch6")) });
  town({ id:"tilly_town", x:68, y:60, dir:"right", size:KID, when:"b1_flour", unless:"b1_ch4",
         route:{ pts:[[68,60],[72,60],[72,63],[68,63]], loop:true, wait:300, speed:2.2 }, ambient:{ text:"b1_bark_tilly" }, talk:days([["b1_ch3", D("tilly_ch3")]], D("tilly_ch2")) });
  town({ id:"hesk", x:66, y:59, dir:"down", when:"b1_pro_done", talk:[ { when:"b1_ch9_heard", unless:"b1_done", text:"b1_hesk_ch9" }, ...days([["b1_ch7", D("hesk_ch7")], ["b1_ch5", D("hesk_ch5")]]), { unless:"b1_hesk2", text:"b1_ch2_hesk", sets:"b1_hesk2" }, { text:D("hesk_ch2") } ] });
  town({ id:"carter", x:99, y:66, dir:"right", when:"b1_pro_done", route:{ pts:[[99,66],[110,66]], wait:2200, speed:1.1 },
         talk:[ { when:"b1_flour_up", unless:"b1_flour", text:"b1_carter_flour" }, ...days([["b1_ch8", D("carter_ch8")], ["b1_ch5", D("carter_ch5")], ["b1_ch4", D("carter_ch4")]], D("carter_ch1")) ] });
  const flourFirst = key => ({ when:"b1_flour_up", unless:"b1_flour", text:key });   // Ch 1 P5: a word about the flour on Wren's shoulders
  town({ id:"washer", x:55, y:75, dir:"right", when:"b1_pro_done", route:{ pts:[[55,75],[61,75],[61,64],[71,64]], wait:2600, speed:0.9 }, talk:[ flourFirst("b1_washer_flour"), ...days([["b1_ch6", D("washer_ch6")]], D("washer_ch1")) ] });
  town({ id:"walker_e", x:98, y:70, dir:"right", when:"b1_pro_done", route:{ pts:[[98,70],[106,70]], wait:1800, speed:1 }, talk:days([["b1_ch5", D("walker_ch5")]], D("walker_ch1")) });
  town({ id:"smith", x:108, y:66, dir:"down", when:"b1_pro_done", talk:days([["b1_ch5", D("smith_ch5")]], D("smith_ch1")) });
  for (const [when, unless] of [["b1_pro_done", "b1_ch4"], ["b1_crowd_home", null]])   // Ch 4: at the landing with everyone else (below)
  town({ id:"baker", x:113, y:66, dir:"down", when, unless, talk:[ { when:"b1_flour", text:"b1_baker_after" }, { when:"b1_flour_up", text:"b1_ch1_baker" }, { text:"b1_baker_early" } ] });
  town({ id:"fisher", x:89, y:63, dir:"right", when:"b1_pro_done", unless:"b1_ch4", talk:"b1_fisher" });
  town({ id:"gatekeeper", x:64, y:54, dir:"down", when:"b1_pro_done", talk:days([["b1_done", D("gate_done")]], D("gate_ch1")) });
  town({ id:"watch", x:124, y:48, dir:"left", when:"b1_pro_done", talk:[ { when:"b1_ch5_done", unless:"b1_ch7", text:"b1_night_watch" }, { text:"b1_watch" } ] });
  // out in the Hearthvale: people on the roads
  town({ id:"farmhand", x:72, y:87, dir:"down", when:"b1_pro_done", route:{ pts:[[72,87],[80,87]], wait:2400, speed:1 }, talk:"b1_farmhand" });
  town({ id:"drover", x:136, y:55, dir:"right", when:"b1_pro_done", route:{ pts:[[136,55],[150,52],[164,56]], wait:3000, speed:1.1 }, talk:"b1_drover" });
  // The binder at the standing stones (designer, 2026-12-23): Uncommon, Rare and confluence cards (RPG_BINDERS.stones). Story names them.
  town({ id:"stone_binder", x:150, y:44, dir:"right", px:"char_folk2", when:"b1_pro_done", binder:"stones", talk:[ { unless:"met_stone_binder", text:"b1_binder_first" }, { text:"b1_binder_again" } ] });
  town({ id:"angler", x:90, y:30, dir:"down", when:"b1_pro_done", route:{ pts:[[90,30],[90,25]], wait:4000, speed:0.7 }, talk:"b1_angler" });

  /* ---- Chapter 3: the river meadow below the mill (restaged from story/book1/scenes/03-practice.md, v0.123) ----
     P1 Jessa perched on the meadow rail (88,38); stepping into the meadow plays b1_ch3_meadow (the thrown deck, the stance) into
     Duel 1. P2 b1_ch3_box (now:true after the Duel 1 result): sitting in the grass, the tin and Hob's box, into Duel 2.
     P3 b1_ch3_sprite (Duel 2's result): the reeds rustle, the sprite runs for the mill stream, Wren steps in. P4 b1_ch3_trials
     (the sprite won): Jessa's closed hand, Coll and Ada down the north road, Jessa walks off. In-battle teaching: `teach`. */
  town({ id:"jessa_m1", x:88, y:38, dir:"left", when:"b1_ch3", unless:"b1_duel1", pose:[ { unless:"b1_ch3_up", as:"perch" } ], talk:"b1_jessa_m1", trainer:"b1_jessa1", flag:"b1_duel1", lostFlag:"b1_duel1", win:"b1_jessa1_win", lose:"b1_jessa1_lose",
         teach:{ hit:"b1_teach1_hit" } });   // TCG #205: a refresher now that Hattie's class (the interlude) taught the basics
  town({ id:"jessa_m2", x:88, y:40, dir:"left", when:"b1_duel1", unless:"b1_duel2", talk:"b1_jessa_m2", trainer:"b1_jessa2", flag:"b1_duel2", lostFlag:"b1_duel2", win:"b1_ch3_sprite", lose:"b1_ch3_sprite",
         teach:{ overcharge:"b1_teach2_overcharge", reaction:"b1_teach2_reaction" } });   // the next layer (TCG #205)
  town({ id:"jessa_m3", x:88, y:40, dir:"left", when:"b1_duel2", unless:["b1_ch4", "b1_jessa_left"], talk:"b1_jessa_m3" });
  town({ id:"grass_sprite", x:85, y:42, dir:"left", px:"mon_wind1", sprite:"bird", when:"b1_sprite_out", unless:"b1_sprite_gone", talk:"b1_sprite", trainer:"b1_sprite", flag:"b1_sprite_gone", win:"b1_ch3_trials" });
  town({ id:"coll_arrive", x:87, y:33, dir:"down", when:"b1_hopefuls", unless:"b1_ch4", talk:"b1_coll_meadow" });
  town({ id:"ada_arrive", x:86, y:33, dir:"down", when:"b1_hopefuls", unless:"b1_ch4", talk:"b1_ada_meadow" });
  HV.scenes.push(
    { id:"b1_ch3_meadow", area:[84,34,91,45], when:"b1_ch3", unless:"b1_duel1", text:"b1_ch3_meadow" },
    { id:"b1_ch3_box", now:true, when:"b1_duel1", unless:"b1_duel2", text:"b1_ch3_box" },
  );

  /* Ch 3 P0, "Pruett at the mill gate" (sheet 03, added 2026-12-23): the first time Wren steps out of the mill in Chapter 3, Dad is
     loading seed grain onto Pruett's cart. Marks fitted to the yard: Dad 77,44 by the door, the cart on the path at 78,45 (clear of
     the yard's parked cart and the barrels), Pruett at its head 80,45. The cart leaves through the mill gate (62,47) down the alley. */
  const yard = { when:"b1_ch3", unless:["b1_pruett_gone", "b1_duel1"] };
  town({ id:"dad_pruett", x:77, y:44, dir:"right", px:"char_dad", pose:"work", ...yard, talk:"b1_dad_ch3" });
  town({ id:"cart_pruett", x:78, y:45, dir:"left", px:"deco_cart", size:0.95, ...yard, talk:"b1_pruett_cart" });
  town({ id:"pruett", x:80, y:45, dir:"left", px:"char_pruett", ...yard, talk:"b1_pruett_cart" });
  HV.scenes.push({ id:"b1_ch3_pruett", area:[75,44,77,45], enter:true, when:"b1_ch3", unless:["b1_pruett_gone", "b1_duel1"], text:"b1_ch3_pruett" });

  /* ---- Chapter 4: the evening barge (restaged from story/book1/scenes/04-the-examiner.md on the big Ford, v0.141) ----
     P1 the crowd on the landing and the square's east end, facing the river. P1a b1_ch4_waiting (first step toward the landing):
     the baker and the fisher, Hattie behind them, "Four who stay", her look up to the water arch. P1 + P2 b1_ch4_landing (at the
     front, x 89-93): the barge comes DOWN the river from the water arch (94,48) to the landing (93,62); the crowd leans; Mads limps
     up to 82,63 and the camera looks west across the whole square; Pell; the nod; the crowd goes home; Mads limps to the lane
     corner (63,59), looks up toward the mill, turns back to the hall door (71,58) and goes in. P3 b1_ch4_inn (the inn, the first
     time after the barge): three hopefuls at one table, Pell's deck (the crest close-up). The mill stays shut until then
     (b1_door_mill_ch4; the watch on the square points at the inn). P4 b1_ch4_home: the extra plate, put down and put back. */
  const crowd = (pre, when, unless, spots) => spots.forEach(([x, y, dir, k], i) => town({ id:pre + i, x, y, dir, when, unless, talk:k }));
  const land = { when:"b1_ch4", unless:"b1_crowd_home" };
  crowd("crowd_land", "b1_ch4", "b1_crowd_home", [[89,60,"right","b1_crowd_land1"], [86,60,"right","b1_crowd_land2"], [87,62,"right","b1_crowd_land3"], [88,63,"right","b1_crowd_land4"],
        [86,63,"right","b1_crowd_land5"], [85,61,"right","b1_crowd_land6"], [84,67,"right","b1_crowd_land7"]]);
  town({ id:"fisher", x:88, y:61, dir:"right", ...land, talk:"b1_fisher" });   // P1a: side by side in the middle of the crowd
  town({ id:"baker", x:87, y:61, dir:"right", ...land, talk:"b1_baker_land" });
  town({ id:"hattie_land", x:90, y:60, dir:"down", px:"char_hattie", ...land, route:{ pts:[[90,60],[90,64]], wait:1800, speed:0.9 }, talk:"b1_hattie_ch4" });
  town({ id:"tilly_land", x:89, y:62, dir:"right", size:KID, ...land, talk:"b1_tilly_land" });
  town({ id:"jessa_land", x:87, y:64, dir:"right", ...land, talk:"b1_jessa_land" });
  town({ id:"barge_arrive", float:true, x:94, y:46, dir:"down", px:"deco_barge", size:1, when:"b1_ch4", unless:"b1_barge_in", talk:"b1_barge" });
  town({ id:"barge", float:true, x:95.2, y:62, dir:"down", px:"deco_barge", size:1, when:"b1_barge_in", unless:"b1_ch5_done", talk:"b1_barge" });
  town({ id:"mads_step", float:true, x:94, y:61.5, dir:"left", when:"b1_barge_in", unless:"b1_mads_in", talk:"b1_mads_silent" });
  town({ id:"pell_step", float:true, x:94.4, y:62.4, dir:"left", when:"b1_barge_in", unless:"b1_crowd_home", talk:"b1_pell_hotwater" });
  town({ id:"watch_inn", x:78, y:64, dir:"right", when:"b1_landed", unless:"b1_inn", talk:"b1_watch_inn" });   // points at the inn (sheet: optional; made required)
  HV.scenes.push(
    { id:"b1_ch4_waiting", area:[76,59,88,70], when:"b1_ch4", unless:"b1_barge_in", text:"b1_ch4_waiting" },
    { id:"b1_ch4_landing", area:[89,59,93,66], when:["b1_ch4", "scene_b1_ch4_waiting"], unless:"b1_landed", text:"b1_ch4_landing" },
  );
  HV.ambBy.push({ when:"b1_ch4", unless:"b1_crowd_home", loops:["crowd"], vel:0.35, rect:[74,56,96,72] }, { when:"b1_ch4", unless:"b1_ch5", loops:["river"], vel:0.4, rect:[84,56,96,70] });

  /* ---- Chapter 5 restaged from Story's scene sheet (story/book1/scenes/05-day-one.md, big-Ford marks): P1 the yard at dawn, Teo's
     hand-out walk, Hattie's rules and the rush (b1_ch5_rules) · P1b the town sees them off down the south lane, Mads apart on the wall
     (b1_ch5_wall, chained) · P2 Hattie ticks Wren through the gate; Mads above it (b1_ch5_tick) · P3 the open day: five wilds, one
     jar (the first wild drawn off fills it: b1_bound + b1_jar_<element>), the sun moving one step per fight and for helping Ada
     (b1_sun1 noon, b1_sun2 afternoon + b1_ch5_sun, b1_sun3 evening + the warning bell), three hopefuls failing (runner, stile,
     argument) · P4 the reed sprite's essence into the jar (b1_ch5_reed_win) · P5 Ada at the west hedge (b1_ch5_hedge, b1_ch5_ada)
     · P6 the dusk bell at the gate (b1_ch5_back). Every field wild is fought with the hall deck (trainer myDeck:"hall"). The card
     comes at Sowerby's counter that night (b1_ch6_bind, Chapter 6 P0). ---- */
  const ch5yard = { when:"b1_ch5", unless:"b1_gone" };
  // P1: sixteen hopefuls in three loose rows facing the hall steps (twelve townsfolk plus the four)
  [[66,62], [68,62], [72,62], [74,62], [76,62], [69,63], [71,63], [75,63], [66,64], [68,64], [70,64], [72,64]].forEach(([x, y], i) =>
    town({ id:"hope_" + i, x, y, dir:"up", ...ch5yard, talk:"b1_hopeful" + (i % 4 + 1) }));
  town({ id:"jessa_rules", x:67, y:63, dir:"up", ...ch5yard, talk:"b1_jessa_rules" });
  town({ id:"coll_rules", x:70, y:62, dir:"up", ...ch5yard, talk:"b1_coll_rules" });
  town({ id:"ada_rules", x:73, y:63, dir:"up", ...ch5yard, talk:"b1_ada_rules" });
  town({ id:"pell_rules", x:75, y:64, dir:"left", ...ch5yard, talk:"b1_pell_rules" });
  town({ id:"hattie_rules", x:71, y:59, dir:"down", when:"b1_ch5", unless:"b1_rush", talk:"b1_hattie_rules" });
  town({ id:"teo_yard", x:72, y:59, dir:"down", px:"char_teo", when:"b1_ch5", unless:"b1_rules", talk:"b1_teo_ch5" });
  // P1b: the town up at dawn to watch: the washer and the baker at the lane mouth, doors open on the gate road, folk on the wall walk
  town({ id:"washer_rush", x:79, y:71, dir:"left", px:"char_folk4", when:"b1_ch5", unless:"b1_rules", talk:"b1_washer_rush" });
  town({ id:"baker_rush", x:81, y:72, dir:"left", px:"char_folk5", when:"b1_ch5", unless:"b1_rules", talk:"b1_baker_rush" });
  for (const [i, x] of [[1, 84], [2, 88]]) town({ id:"door_rush" + i, x, y:77, dir:"down", when:"b1_doors", unless:"scene_b1_ch5_tick", talk:"b1_door_rush" });
  [78, 80, 82, 86, 87, 89].forEach((x, i) => town({ id:"wall_folk" + i, x, y:84, dir:"down", layer:1.2, when:"b1_ch5", unless:"scene_b1_ch5_tick", talk:"b1_wall_folk" }));
  // Mads on the wall walk all day, chin on his stick, drawn over the wall so he's seen from the fields
  town({ id:"mads_field", float:true, x:90, y:84, dir:"down", layer:1.2, pose:"lean", when:"b1_ch5", unless:"b1_ch5_done", talk:"b1_mads_wall" });
  // P2 / P6: Hattie at the gate with her ledger (and the hand bell), from the moment the yard empties
  town({ id:"hattie_gate", x:85, y:83, dir:"down", px:"char_hattie", when:"b1_rush", unless:"b1_ch5_done", talk:[ { when:"b1_bound", text:"b1_ch5_back" }, { text:"b1_hattie_notyet" } ] });
  HV.scenes.push(
    { id:"b1_ch5_rules", area:[64,59,90,70], when:"b1_ch5", unless:"b1_rules", text:"b1_ch5_rules" },
    { id:"b1_ch5_tick", area:[82,85,86,87], when:"b1_rules", unless:"b1_ch5_done", text:"b1_ch5_tick" },
  );
  // P3: the wilds, one per element (design/book1.md). Each stays through its win scene, then goes free (b1_<wild>_gone).
  const ch5wild = (id, x, y, px, sprite, trainer, talk, size) => town({ id, x, y, dir:"left", px, sprite, size, when:"b1_rules", unless:["b1_ch5_done", id + "_gone"], talk, trainer, flag:id + "_beaten", win:"b1_ch5_" + id + "_win" });
  ch5wild("mouse", 88, 91, "mon_mouse", "bird", "b1_mouse", "b1_mouse", 0.5);          // near fields, either side of the south road
  ch5wild("beetle", 106, 92, "mon_beetle", "blob", "b1_beetle", "b1_beetle", 0.42);  // east fields, by Coll
  ch5wild("reed", 115, 93, "mon_water3", "blob", "b1_reed", "b1_reed");           // the reeds by the Brindle (stands in the shallows)
  ch5wild("thornback", 56, 94, "mon_earth3", "blob", "b1_hedge", "b1_hedge");     // the west hedgerows, the one that hurt Ada
  ch5wild("smoulder", 90, 104, "mon_smoulder", "blob", "b1_smoulder", "b1_smoulder", 0.72); // on Pruett's hayrick
  town({ id:"sim_pruett", x:82, y:107, dir:"right", px:"char_folk3", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_smoulder_hint" });
  // the cohort in the fields; they move as the sun does
  town({ id:"pell_field", x:86, y:88, dir:"down", pose:"perch", when:"b1_rules", unless:["b1_ch5_done", "b1_sun1"], talk:"b1_pell_field" });
  town({ id:"pell_noon", x:91, y:103, dir:"down", when:"b1_sun1", unless:"b1_ch5_done", talk:"b1_pell_field" });
  town({ id:"coll_field", x:104, y:91, dir:"down", pose:"hold", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_coll_field" });
  town({ id:"jessa_field", x:104, y:101, dir:"left", when:"b1_rules", unless:["b1_ch5_done", "b1_sun2"], talk:"b1_jessa_field" });
  town({ id:"jessa_deep", x:102, y:102, dir:"left", when:"b1_sun2", unless:["b1_ch5_done", "b1_bound"], talk:"b1_jessa_field" });
  // hopefuls failing: the runner up the south road, the one on the stile, the two arguing
  town({ id:"hope_runner", x:84, y:99, dir:"up", when:"b1_rules", unless:"b1_runner_in", talk:"b1_hopeful_run" });
  town({ id:"runner_wild", x:84, y:101, dir:"up", px:"mon_wind2", sprite:"bird", when:"b1_rules", unless:"b1_runner_in", talk:"b1_hopeful_run" });   // the wild chasing the runner: talking to it replays the shout, not the mouse line
  town({ id:"hope_stile", x:70, y:92, dir:"down", pose:"sit", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_hopeful_quit" });
  town({ id:"hope_argue1", x:98, y:95, dir:"right", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_hopeful_argue" });
  town({ id:"hope_argue2", x:99, y:95, dir:"left", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_hopeful_argue" });
  // P5: Ada at the bottom of the west hedge; walked back to the field path if Wren stops
  town({ id:"ada_hurt", x:60, y:95, dir:"right", pose:[ { unless:"b1_helped_ada", as:"sit" } ], when:"b1_rules", unless:"b1_ada_done", talk:"b1_ch5_ada" });
  town({ id:"ada_track", x:60, y:92, dir:"down", pose:"sit", when:["b1_ada_done", "b1_helped_ada"], unless:"b1_ch5_done", talk:"b1_ada_track" });
  town({ id:"ada_hedge", x:60, y:95, dir:"right", pose:"sit", when:"b1_ada_done", unless:["b1_helped_ada", "b1_ch5_done"], talk:"b1_ada_track" });
  // P6: back at the gate: hopefuls against the inside of the wall, a few with glowing jars; Jessa still out in the fields
  [78, 80, 82, 86, 88, 90].forEach((x, i) => town({ id:"hope_back" + i, x, y:83, dir:i < 3 ? "right" : "left", pose:"sit", when:"b1_bound", unless:"b1_ch5_done", talk:"b1_hopeful_back" + (i % 2 + 1) }));
  town({ id:"jessa_late", x:86, y:94, dir:"up", when:"b1_bound", unless:"b1_ch5_done", talk:"b1_jessa_field" });
  HV.scenes.push(
    { id:"b1_ch5_runner", area:[82,89,86,95], when:"scene_b1_ch5_tick", unless:"b1_runner_in", text:"b1_ch5_runner" },
    { id:"b1_ch5_stile", area:[67,91,73,93], when:"b1_rules", unless:"b1_ch5_done", text:"b1_ch5_stile" },
    { id:"b1_ch5_argue", area:[95,93,102,97], when:"b1_rules", unless:"b1_ch5_done", text:"b1_ch5_argue" },
    { id:"b1_ch5_hedge", area:[57,91,66,97], when:"b1_rules", unless:["b1_ada_done", "b1_ch5_done"], text:"b1_ch5_hedge" },
    { id:"b1_ch5_sun", now:true, when:"b1_sun2", unless:"b1_ch5_done", text:"b1_ch5_sun" },
    { id:"b1_ch5_bell", now:true, when:"b1_sun3", unless:"b1_ch5_done", text:"b1_ch5_bell" },
    { id:"b1_ch5_back", area:[80,82,88,83], when:"b1_bound", unless:"b1_ch5_done", text:"b1_ch5_back" },
  );
  HV.ambBy.push({ when:"b1_rules", unless:"b1_ch5_done", loops:["larks"], vel:0.35, rect:[44,85,132,112] });

  /* ---- Chapters 7-9: the bracket in the square, the badges ---- */
  /* Chapter 7 restaged from Story's sheet (story/book1/scenes/07-jessa.md) on the big-Ford marks. The square is a duelling ground
     from Ch 7 to the badges: a roped rectangle x 69-79, rows 62-66 (HV.ropes, the way in on the north side), chalk crosses on the
     marks (duel_west 69,64 / duel_east 79,64), bunting from the hall to the inn, two benches on row 67 for the duellists who are
     waiting, the crowd packed round the west, south and east sides. Hattie judges from the hall steps (72,59, beside the door),
     Teo's table and the bracket board at 73,60, Mads on the porch (68,59), Dad at the front of the south crowd (74,68) with
     Tilly on his shoulders. P1b b1_ch7_overheard (the thatcher and the netmaker at the back of the west crowd, the first time
     Wren comes down the lane) · P2 b1_ch7_qf2 (Coll v Sim, watched: rpgB1Watch) chains into P3 b1_ch7_duel (to the marks; Hob's
     box open on the ground; battle b1_jessa3) · P4 b1_ch7_out (Jessa's win text: her cards picked up one at a time, the crowd
     opens for her, the choice) · P5a b1_ch7_tanner · P5b b1_ch7_letbe (the other quarter-finals, then the north gateway) · P6
     b1_ch7_home. Flags: b1_hush / b1_ch7_heard · b1_qf2 · b1_squared · b1_box7 · b1_jessa_mark · b1_jc1-5 (cards picked up) ·
     b1_box7_shut · b1_jessa_gone7 · b1_qf_late (afternoon) · b1_qf3 · b1_qf34 · b1_cup7. */
  const sq7 = { when:"b1_ch7", unless:"b1_final" }, ground = { when:"b1_ch7", unless:"b1_ch8_done" }, day7 = { when:"b1_ch7", unless:"b1_qf_late" };
  HV.ropes = [ { rect:[69,62,79,66], marks:[[69,64],[79,64]], gap:[73,75], ...ground } ];
  HV.strings.push({ a:[64,60], b:[71,58], bunting:true, ...ground }, { a:[71,58], b:[87,59], bunting:true, ...ground });
  for (const x of [71, 77]) town({ id:"bench7_" + x, float:true, x, y:67.05, px:"deco_bench", size:1, still:true, layer:-0.3, ...ground, talk:"b1_bench_ch7" });
  const sqTalk = i => "b1_crowd_sq" + (i % 6 + 1), folk = i => "char_folk" + (i % 5 + 1);
  [ [65,61,"right"], [66,62,"right"], [64,62,"right"], [66,63,"right"], [64,64,"right"], [66,64,"right"], [65,65,"right"], [64,66,"right"], [66,66,"right"], [65,67,"right"],   // west
    [67,68,"up"], [69,68,"up"], [71,68,"up"], [72,69,"up"], [68,69,"up"], [76,68,"up"], [77,69,"up"], [78,68,"up"], [80,68,"up"], [81,69,"up"], [70,69,"up"],       // south
    [81,61,"left"], [82,62,"left"], [81,63,"left"], [83,64,"left"], [81,65,"left"], [82,66,"left"], [84,62,"left"], [83,67,"left"] ]                                // east
    .forEach(([x, y, dir], i) => town({ id:"crowd_sq" + i, x, y, dir, px:folk(i), ...sq7, ...(i === 21 ? { unless:["b1_final", "b1_ch8"] } : {}), talk:sqTalk(i) }));
  town({ id:"dad_sq", x:74, y:68, dir:"up", px:"char_dad", ...sq7, talk:[ { when:"b1_ch8", text:"b1_dad_ch8" }, { text:"b1_dad_sq" } ] });
  town({ id:"tilly_sq", float:true, x:74, y:67.1, dir:"up", px:"char_tilly", size:KID, layer:1.2, pose:[ { unless:"b1_jessa_gone7", as:"lift" } ], ...sq7, talk:"b1_tilly_sq" });   // up on Dad's shoulders
  town({ id:"hattie_sq", x:72, y:59, dir:"down", px:"char_hattie", ...sq7, talk:days([["b1_ch8", D("hattie_ch8")]], "b1_hattie_sq") });
  town({ id:"teo_sq", x:74, y:59, dir:"down", px:"char_teo", ...ground, talk:"b1_ch6_board" });
  town({ id:"table_sq", x:73, y:60, px:"furn_table", size:0.9, still:true, ...ground, talk:"b1_ch6_board" });
  town({ id:"board_sq", float:true, x:75.3, y:60, px:"@chalkboard", easel:true, still:true, ...ground, talk:"b1_ch6_board" });
  town({ id:"mads_sq7", x:68, y:59, dir:"down", px:"char_mads", ...sq7, talk:[ { when:"b1_semi2", text:"b1_mads_porch_final" }, { text:"b1_mads_porch" } ] });
  // P1b: two at the back of the west crowd, facing the ground
  town({ id:"thatcher", x:63, y:63, dir:"right", px:"char_folk3", ...sq7, talk:"b1_thatcher_ch7" });
  town({ id:"netmaker", x:63, y:64, dir:"right", px:"char_folk4", ...sq7, talk:"b1_netmaker_ch7" });
  // the eight: Coll and Sim on their marks for the first duel; the rest on the benches (Jessa with Hob's box on her knees)
  town({ id:"coll7", x:69, y:64, dir:"right", px:"char_coll", when:"b1_ch7", unless:"b1_qf2", pose:"ready", talk:"b1_coll_draw" });
  town({ id:"sim7", x:79, y:64, dir:"left", px:"char_folk3", when:"b1_ch7", unless:"b1_qf2", pose:"ready", talk:"b1_sim_draw" });
  town({ id:"coll_bench", x:71, y:67, dir:"up", px:"char_coll", pose:"sit", when:"b1_qf2", unless:"b1_qf_late", talk:"b1_coll_qf" });
  for (const [id, x, px, talk] of [["robin7", 70, "char_folk5", "b1_hope_draw1"], ["pell7", 76, "char_pell", "b1_pell_draw"], ["nell7", 77, "char_folk2", "b1_hope_draw2"], ["ada7", 78, "char_ada", "b1_ada_draw"]])
    town({ id, x, y:67, dir:"up", px, pose:"sit", ...day7, talk });
  town({ id:"jessa_bench", x:72, y:67, dir:"up", px:"char_jessa", pose:"sit", when:"b1_ch7", unless:"b1_jessa_mark", talk:"b1_jessa_bench" });
  town({ id:"jessa_duel", x:79, y:64, dir:"left", px:"char_jessa", when:"b1_jessa_mark", unless:"b1_jessa_gone7", talk:"b1_jessa_duel", trainer:"b1_jessa3", flag:"b1_jessa_beaten", win:"b1_ch7_out" });
  town({ id:"box7", float:true, x:80.2, y:64.3, px:"@box", still:true, layer:-0.4, when:"b1_box7", unless:"b1_box7_shut", talk:"b1_jessa_duel" });
  [[78.9, 64.1], [79.5, 64.7], [78.5, 64.8], [79.9, 63.9], [79.2, 65.1]].forEach(([x, y], i) =>
    town({ id:"cards7_" + i, float:true, x, y, px:"@cards", rows:1, cols:2, scatter:true, still:true, layer:-0.5, when:"b1_jessa_beaten", unless:"b1_jc" + (i + 1), talk:"b1_ch7_cards" }));
  // the summoned shapes of the watched duels (rpgB1Watch) and Jessa's last creature
  for (const [id, x, px] of [["coll_mon", 71, "mon_wind1"], ["sim_mon", 77, "mon_earth2"], ["pell_mon", 71, "mon_fire2"], ["nell_mon", 77, "mon_water2"], ["ada_mon", 71, "mon_lightning1"], ["robin_mon", 77, "mon_earth1"], ["jessa_mon", 77, "mon_earth3"]])
    town({ id, x, y:64, dir:x < 74 ? "right" : "left", px, size:0.62, when:"b1_m_" + id, unless:"b1_m_" + id + "_x", talk:"b1_ch7_cards" });
  // P5b: the other quarter-finals, an afternoon later
  town({ id:"pell_qf", x:69, y:64, dir:"right", px:"char_pell", when:"b1_qf_late", unless:"b1_qf3", talk:"b1_pell_draw" });
  town({ id:"nell_qf", x:79, y:64, dir:"left", px:"char_folk2", when:"b1_qf_late", unless:"b1_qf3", talk:"b1_hope_draw2" });
  town({ id:"ada_qf", x:69, y:64, dir:"right", px:"char_ada", when:"b1_qf3", unless:"b1_qf34", talk:"b1_ada_draw" });
  town({ id:"robin_qf", x:79, y:64, dir:"left", px:"char_folk5", when:"b1_qf3", unless:"b1_qf34", talk:"b1_hope_draw1" });
  town({ id:"jessa_gate", x:62, y:46, dir:"down", px:"char_jessa", when:"b1_jessa_letbe", unless:"b1_ch7_done", talk:"b1_jessa_cold" });
  town({ id:"jessa_pass", x:62, y:59, dir:"right", when:["b1_jessa_letbe", "b1_ch7_done"], unless:"b1_ch8", talk:"b1_jessa_cold" });
  HV.scenes.push(
    { id:"b1_ch7_overheard", area:[58,55,64,62], when:"b1_ch7", unless:["b1_squared", "b1_ch7_heard"], text:"b1_ch7_overheard" },
    { id:"b1_ch7_qf2", area:[67,59,80,66], when:"b1_ch7", unless:"b1_qf2", text:"b1_ch7_qf2" },
  );
  // the crowd, loud all day; it drops under the two voices (P1b) and as Wren and Jessa square up (P3)
  HV.ambBy.push({ when:"b1_ch7", unless:"b1_ch7_done", loops:["crowd"], vel:0.85, rect:[58,55,92,72] },
    { when:"b1_hush", unless:"b1_ch7_heard", loops:["crowd"], vel:0.35, rect:[58,55,92,72] },
    { when:"b1_squared", unless:"b1_jessa_beaten", loops:["crowd"], vel:0.3, rect:[58,55,92,72] });
  /* Chapter 8 (08-the-final.md) on Chapter 7's duelling ground, day three. P1 b1_ch8_semi (stepping up to the ground: Coll on the
     east mark; battle b1_coll) · win b1_ch8_semi_win: the handshake, Coll's father, then a cut to P2 (Pell v Ada watched from the
     benches, four exchanges, Pell's far bigger) · P3 free on the square (Coll on the bench, Ada by the hall, Pell alone by the
     landing) · P4 b1_ch8_final (stepping onto the west mark: the crowd goes quiet, one camera pass finds Jessa at the back, Pell
     walks the length of the square and squares up properly, the crest fan; battle b1_pell) · P5a b1_ch8_won / P5b b1_ch8_lost,
     both ending in the Chapter 9 card at dusk. Story's order (sheet 08 P6 note): the counter scene follows the badges, in Chapter 9.
     Flags: b1_sf1_on · b1_sf_cut · b1_semi2 · b1_hush8 · b1_glimpse8(_x) · b1_final_sq · b1_cheer8 · then b1_final + b1_ch8_done. */
  const d8 = { when:"b1_ch8", unless:"b1_final" };
  town({ id:"coll_semi", x:79, y:64, dir:"left", px:"char_coll", when:"b1_ch8", unless:"b1_sf_cut", talk:"b1_coll_semi", trainer:"b1_coll", flag:"b1_coll_beaten", win:"b1_ch8_semi_win" });
  town({ id:"coll_dad", x:81, y:64, dir:"left", px:"char_folk1", ...d8, talk:"b1_coll_dad" });   // a big man in a carter's coat
  town({ id:"coll_bench8", x:71, y:67, dir:"up", px:"char_coll", pose:"sit", when:"b1_sf_cut", unless:"b1_final", talk:"b1_coll_bench8" });
  town({ id:"pell_sf", x:76, y:67, dir:"up", px:"char_pell", pose:[ { unless:"b1_sf_cut", as:"sit" } ], when:"b1_ch8", unless:"b1_semi2", talk:"b1_pell_draw" });
  town({ id:"ada_sf", x:78, y:67, dir:"up", px:"char_ada", pose:[ { unless:"b1_sf_cut", as:"sit" } ], when:"b1_ch8", unless:"b1_semi2", talk:"b1_ada_draw" });
  town({ id:"ada_sq", x:74, y:61, dir:"left", px:"char_ada", when:"b1_semi2", unless:"b1_final", talk:"b1_ada_sq" });
  town({ id:"pell_wait", x:88, y:62, dir:"right", px:"char_pell", when:"b1_semi2", unless:"b1_final_sq", talk:"b1_pell_wait" });   // P3: alone, looking at the river
  town({ id:"pell_final", x:79, y:64, dir:"left", px:"char_pell", when:"b1_final_sq", unless:"b1_final", talk:"b1_pell_final", trainer:"b1_pell", flag:"b1_pell_beaten", lostFlag:"b1_pell_won", win:"b1_ch8_won", lose:"b1_ch8_lost" });
  town({ id:"jessa_glimpse", x:62, y:66, dir:"right", px:"char_jessa", when:"b1_glimpse8", unless:"b1_glimpse8_x", talk:"b1_jessa_cold" });   // P4: one camera pass, then gone
  for (const [id, x, px, size] of [["pell_mon8", 71, "mon_fire3", 0.8], ["ada_mon8", 77, "mon_lightning1", 0.6], ["pell_monf", 77, "mon_fire3", 0.8]])
    town({ id, x, y:64, dir:x < 74 ? "right" : "left", px, size, when:"b1_m_" + id, unless:"b1_m_" + id + "_x", talk:"b1_ch7_cards" });
  // the crowd at its biggest: half the Toll Road has come in, filling the landing end too (crowd_sq21 makes way for Pell's walk)
  [ [85,63,"left"], [86,64,"left"], [87,65,"left"], [88,64,"left"], [85,65,"left"], [86,66,"left"], [89,60,"down"], [90,61,"left"], [84,65,"left"], [87,67,"left"] ]
    .forEach(([x, y, dir], i) => town({ id:"crowd8_" + i, x, y, dir, px:folk(i + 2), ...d8, talk:sqTalk(i + 3) }));
  HV.scenes.push(
    { id:"b1_ch8_semi", area:[67,59,80,66], when:"b1_ch8", unless:"b1_sf1_on", text:"b1_ch8_semi" },
    { id:"b1_ch8_final", area:[68,63,70,65], when:"b1_semi2", unless:"b1_final_sq", text:"b1_ch8_final" },
  );
  HV.ambBy.push({ when:"b1_ch8", unless:["b1_hush8", "b1_ch8_done"], loops:["crowd"], vel:0.9, rect:[58,55,92,72] },
    { when:"b1_cheer8", unless:"b1_ch8_done", loops:["crowd"], vel:1, rect:[58,55,92,72] });
  /* Chapter 9 (09-four-tins.md) on the big-Ford marks. The rope and benches are gone; the whole square is the crowd's, under the
     Prologue fair's lantern strings, lit again. P1 b1_ch9_pin (scene id b1_badges, on stepping into the square at dusk): the four in
     a line below the steps (72-75,61), each called up to 71,60 in front of Hattie (71,59) and pinned, Teo writing (72,59); Wren
     last: the badge close-up, Hattie's quiet line, Dad's nod at the front (71-73,63 with Tilly and Bea), the search across the
     crowd that finds Jessa at the mouth of the west lane (62,67). Mads leaves the porch (68,59) and Pell goes into the hall while
     the camera is on the far side. P1b b1_ch9_tally (the first time Wren goes near the tally after: Hesk's four marks, mirroring
     Chapter 2's overheard scene) · P2 b1_ch9_hall (the counter) · P3 b1_ch9_mill (house, scene id b1_home9).
     Flags: b1_quiet9 · b1_cheer9 · b1_mads_gone9 · b1_pell_in9 · b1_jessa9 · b1_badges (+ b1_licensed) · b1_ch9_heard · b1_counter
     · b1_stick9 · b1_mads_out9 · b1_done. */
  const d9 = { when:"b1_ch8_done", unless:"b1_done" }, pin9 = { when:"b1_ch8_done", unless:"b1_badges" };
  HV.strings.push(...[ [[71,58],[87,59]], [[87,59],[71,62]], [[65,59],[71,58]] ].map(([a, b]) => ({ a, b, ...d9 })));   // the fair's lanterns, deliberately
  town({ id:"hattie_pin", x:71, y:59, dir:"down", px:"char_hattie", ...pin9, talk:"b1_hattie_badge" });
  town({ id:"hattie_badge", x:70, y:60, dir:"down", px:"char_hattie", when:"b1_badges", unless:"b1_done", talk:"b1_hattie_badge" });   // off the steps, so the hall door is clear
  town({ id:"teo_pin", x:72, y:59, dir:"down", px:"char_teo", ...d9, talk:"b1_teo_ch9" });
  town({ id:"mads_pin", x:68, y:59, dir:"down", px:"char_mads", when:"b1_ch8_done", unless:"b1_mads_gone9", talk:"b1_mads_porch_final" });
  town({ id:"pell9", x:72, y:61, dir:"up", px:"char_pell", when:"b1_ch8_done", unless:"b1_pell_in9", talk:"b1_pell_badge" });
  town({ id:"ada9", x:73, y:61, dir:"up", px:"char_ada", ...d9, talk:[ { when:"b1_helped_ada", text:"b1_ada_badge_helped" }, { text:"b1_ada_badge" } ] });
  town({ id:"coll9", x:74, y:61, dir:"up", px:"char_coll", ...d9, talk:"b1_coll_badge" });
  town({ id:"dad9", x:71, y:63, dir:"up", px:"char_dad", ...d9, talk:"b1_dad_ch9" });
  town({ id:"tilly9", x:72, y:63, dir:"up", px:"char_tilly", size:KID, ...d9, talk:"b1_tilly_ch9" });
  town({ id:"bea9", x:73, y:63, dir:"up", px:"char_bea", ...d9, talk:"b1_bea_ch9" });   // the only time in the book she leaves the mill for the trials
  town({ id:"coll_dad9", x:76, y:63, dir:"up", px:"char_folk1", ...d9, talk:"b1_coll_dad" });
  [ [69,63,"up"], [75,64,"up"], [68,64,"up"], [64,64,"right"], [77,64,"up"], [70,65,"up"], [74,65,"up"], [78,63,"up"], [79,65,"up"], [67,66,"up"],
    [72,66,"up"], [81,64,"left"], [77,67,"up"], [83,62,"left"], [65,63,"right"], [80,61,"left"], [69,67,"up"], [82,66,"left"], [75,67,"up"], [66,65,"right"] ]
    .forEach(([x, y, dir], i) => town({ id:"crowd9_" + i, x, y, dir, px:folk(i + 1), ...d9, talk:"b1_crowd_badge" + (i % 4 + 1) }));
  town({ id:"jessa_back", x:62, y:67, dir:"right", px:"char_jessa", when:"b1_jessa9", unless:"b1_done", talk:[ { when:"b1_jessa_follow", text:"b1_jessa_back_warm" }, { text:"b1_jessa_back" } ] });
  // P1b: the carter and the washer at the tally with Hesk, where they stood in Chapter 2 (no cart, no basket this time)
  town({ id:"washer9", x:65, y:60, dir:"right", px:"char_folk1", when:"b1_badges", unless:"b1_done", talk:[ { when:"b1_ch9_heard", text:"b1_washer_ch9" }, { text:"b1_crowd_badge2" } ] });
  town({ id:"carter9", x:68, y:60, dir:"left", px:"char_folk3", when:"b1_badges", unless:"b1_done", talk:[ { when:"b1_ch9_heard", text:"b1_carter_ch9" }, { text:"b1_crowd_badge1" } ] });
  HV.scenes.push({ id:"b1_badges", area:[64,59,90,70], when:"b1_ch8_done", unless:"b1_badges", text:"b1_ch9_pin" },
    { id:"b1_ch9_tally", area:[63,58,69,62], when:"b1_badges", unless:["b1_ch9_heard", "b1_counter"], text:"b1_ch9_tally" });
  HV.ambBy.push({ when:"b1_ch8_done", unless:["b1_quiet9", "b1_badges"], loops:["crowd"], vel:0.55, rect:[58,55,92,72] },
    { when:"b1_cheer9", unless:"b1_badges", loops:["crowd"], vel:1, rect:[58,55,92,72] },
    { when:"b1_badges", unless:"b1_counter", loops:["crowd"], vel:0.3, rect:[58,55,92,72] });
  // after Book 1
  town({ id:"jessa_after", x:64, y:64, dir:"down", when:"b1_done", talk:[ { when:"b1_jessa_follow", text:"b1_jessa_after_warm" }, { text:"b1_jessa_after" } ] });
  town({ id:"pell_after", x:87, y:60, dir:"down", when:"b1_done", talk:"b1_pell_after" });

  /* ---- Calder Mill. Chapter 1 restaged from Story's scene sheet (story/book1/scenes/01-spring.md, v0.116): P1 waking, a look at the
     tin (b1_ch1_wake) · P2 the morning's work with Dad (b1_ch1_work), three chores in any order: a grain sack from the stack (8,6)
     into the hopper (9,4), the full sacks tied off at the chute (10,4), the sluice gate freed outside (81,38; Dad follows with the
     oil can) · P3 Tilly (b1_ch1_tilly), the moment the last chore is done, or on coming back in · P4 eat first: the hearth, and Dad
     stops you once at the door · P5 the flour on Wren's shoulders through the town to the baker (b1_ch1_baker). ---- */
  const H = M.house.npcs;
  M.house.ambBy = [ { when:"b1_pro_done", unless:"b1_job_sluice", loops:["mill-wheel"], vel:0.45 }, { when:"b1_job_sluice", unless:"b1_drawn", loops:["mill-wheel-fast"], vel:0.45 },
    { when:"b1_ch7", loops:["mill-wheel-fast"], vel:0.45 }, { when:"b1_drawn", unless:"b1_ch7", loops:["mill-wheel-slow"], vel:0.4 } ];   // Ch 6: the sluice down for the night
  const carry = [ { when:"b1_grain", unless:"b1_job_hopper", as:"carry" }, { when:"b1_flour_up", unless:"b1_flour", as:"carry" } ];
  M.house.wrenPose = carry; HV.wrenPose = carry.slice(1);
  // The way out: shut until Dad's set the morning's work; after Tilly, take the flour and eat (Dad says so once).
  const exitWords = [ { unless:"b1_dad_talk1", text:"b1_door_mill_early" }, { when:"b1_tilly_done", unless:"b1_flour_up", text:"b1_door_mill_flour" },
                      { when:"b1_flour_up", unless:"b1_eat_ok", text:"b1_dad_eat", sets:"b1_eat_ok" } ];
  M.house.doors = { "4,8": exitWords, "5,8": exitWords };
  M.house.warps = [4,5].flatMap(x => [ { when:"b1_dad_talk1", unless:"b1_tilly_done" }, { when:["b1_flour_up", "b1_eat_ok"] }, { when:"b1_flour" } ]
    .map(o => ({ x, y:8, to:"hearthvale", tx:76, ty:44, dir:"down", ...o })));
  M.house.signs[0].text = "b1_ch1_tin";
  M.house.signs.push(
    { x:2, y:1, hide:true, unless:"b1_flour", text:[ { when:"b1_ate", text:"b1_hearth_after" }, { when:"b1_tilly_done", text:"b1_hearth_eat", sets:["b1_ate", "b1_eat_ok"] }, { text:"b1_hearth" } ] },
    { x:9, y:1, hide:true, text:"b1_cabinet" },
    { x:8, y:6, hide:true, text:[ { unless:"b1_dad_talk1", text:"b1_grain_early" }, { when:"b1_job_hopper", text:"b1_grain_done" }, { when:"b1_grain", text:"b1_grain_held" }, { text:"b1_work_grain", sets:"b1_grain" } ] },
    { x:9, y:4, hide:true, text:[ { unless:"b1_dad_talk1", text:"b1_stones_early" }, { when:"b1_job_hopper", text:"b1_hopper_done" }, { when:"b1_grain", text:"b1_work_hopper", sets:"b1_job_hopper" }, { text:"b1_hopper_empty" } ] },
    { x:10, y:4, hide:true, text:[ { unless:"b1_dad_talk1", text:"b1_stones_early" }, { when:"b1_tilly_done", unless:"b1_flour_up", text:"b1_take_flour", sets:"b1_flour_up" },
                                   { when:"b1_job_sacks", text:"b1_chute_done" }, { text:"b1_work_sacks", sets:"b1_job_sacks" } ] },
  );
  const working = [ { when:"b1_dad_talk1", as:"work" } ];
  npc(H, { id:"dad_work", x:8, y:4, dir:"right", px:"char_dad", when:"b1_pro_done", unless:["b1_job_sluice", "b1_tilly_done"], pose:working,
           talk:[ { unless:"b1_dad_talk1", text:"b1_ch1_work", sets:"b1_dad_talk1" }, { text:"b1_ch1_dad_nod" } ] });
  npc(H, { id:"dad_walk", x:4, y:8, dir:"up", px:"char_dad", when:"b1_dad_in", unless:"b1_tilly_done", talk:"b1_ch1_dad_nod" });
  const dadTalk = [
    { unless:"b1_flour", text:"b1_dad_flour" }, { unless:"b1_ch3", text:"b1_dad_ch2" }, { unless:"b1_ch4", text:"b1_dad_ch3" },
    { unless:"b1_ch5", text:"b1_dad_ch4" }, { unless:"b1_ch7", text:"b1_dad_ch5" }, { unless:"b1_final", text:"b1_dad_ch7" },
    { unless:"b1_done", text:"b1_dad_ch8" }, { text:"b1_dad_after" } ];
  // Ch 3 P0: on the morning of Chapter 3 Dad is out in the yard loading Pruett's cart (dad_pruett) until that scene sends him in.
  // Same id in three entries with separate flags, so scenes that move "dad" find whichever is shown.
  for (const [when, unless] of [["b1_tilly_done", "b1_ch3"], [["b1_ch3", "b1_pruett_gone"], "b1_ch4"], ["b1_ch4", "b1_drawn"], ["b1_ch7", "b1_ch7_done"], ["b1_ch8", "b1_counter"], ["b1_done", null]])
    npc(H, { id:"dad", x:8, y:4, dir:"right", when:[].concat(when, "b1_tilly_done"), unless, talk:dadTalk });
  npc(H, { id:"dad_kettle", x:2, y:2, dir:"up", px:"char_dad", pose:"work", when:"b1_ch7_done", unless:"b1_ch8", talk:"b1_ch7_home_look" });   // Ch 7 P6: at the hearth with the kettle
  for (const [i, x] of [[1, 4], [2, 5]]) npc(H, { id:"cup7_" + i, x, y:3, px:"@cup", still:true, layer:1.6, when:"b1_cup7", unless:"b1_ch8", talk:"b1_ch7_home_look" });
  for (const [when, unless] of [["b1_pro_done", "b1_drawn"], ["b1_ch7", "b1_ch7_done"], ["b1_ch8", "b1_counter"], ["b1_done", null]])   // Ch 6 and Ch 9: asleep upstairs (and Ch 7's evening)
  npc(H, { id:"bea", x:6, y:4, dir:"left", when, unless, pose:[ { unless:"b1_tilly_done", as:"work" } ], talk:days([["b1_done", D("bea_after")], ["b1_ch8", D("bea_ch8")], ["b1_ch7", D("bea_ch7")], ["b1_ch5", D("bea_ch5")], ["b1_ch3", D("bea_ch3")], ["b1_tilly_done", D("bea_ch1b")]], D("bea_ch1")) });
  npc(H, { id:"tilly_run", x:4, y:8, dir:"up", size:KID, when:"b1_tilly_in", unless:"b1_tilly_done", talk:"b1_tilly_house" });
  npc(H, { id:"tilly_kitchen", x:5, y:5, dir:"right", size:KID, when:"b1_tilly_done", unless:"b1_flour", talk:"b1_tilly_house" });
  // outside: the sluice gate, and Dad with the oil can once it's freed
  town({ id:"millwheel", x:81, y:41, px:"@wheel", still:true, layer:0.4, talk:"b1_millwheel" });   // the wheel (kit town: the mill painting had it)
  town({ id:"sluice", x:81, y:38, px:"@sluice", still:true, when:"b1_pro_done", unless:"b1_job_sluice", talk:[ { unless:"b1_dad_talk1", text:"b1_sluice_early" }, { text:"b1_ch1_sluice" } ] });
  town({ id:"sluice_open", x:81, y:38, px:"@sluice_open", still:true, when:"b1_job_sluice", talk:"b1_sluice_done" });
  town({ id:"dad_out", x:76, y:44, dir:"down", px:"char_dad", when:"b1_dad_out", unless:"b1_dad_oiling", talk:"b1_ch1_dad_nod" });
  town({ id:"dad_yard", x:80, y:39, dir:"right", px:"char_dad", pose:"kneel", when:"b1_dad_oiling", unless:"b1_dad_in", talk:"b1_dad_oil" });
  // Ch 4 P4: three places set at the table (Dad, Bea, Wren); a fourth plate goes down at the empty end and back onto the shelf (b1_plate)
  for (const [i, x, y] of [[1, 5, 3], [2, 5, 4], [4, 4, 3]]) npc(H, { id:"plate_" + i, x, y, px:"@plate", still:true, layer:1.6, when:"b1_inn", unless:"b1_ch5", talk:"b1_plate" });
  npc(H, { id:"plate_3", x:4, y:4, px:"@plate", still:true, layer:1.6, when:"b1_plate", unless:"b1_plate_back", talk:"b1_plate" });
  /* Ch 6 P4 (and Ch 9): the stairs up to the bedrooms against the left wall, bottom step on row 6, top at row 2 (drawn behind
     whoever sits on them). The night of the draw the room has one candle on the table (tod "candle"); Dad comes down the stairs
     with his own (dad_night, candle:true) and sits two steps below Wren. */
  npc(H, { id:"stairs", x:1, y:6, px:"@stairs", still:true, layer:-5, when:"b1_pro_done", talk:[ { when:"b1_drawn", unless:"b1_ch7", text:"b1_ch6_stairs_look" }, { text:"b1_stairs" } ] });
  npc(H, { id:"candle_table", x:4, y:3, px:"@candle", still:true, layer:1.6, candle:true, when:"b1_drawn", unless:"b1_ch7", talk:"b1_ch6_stairs_look" });
  npc(H, { id:"dad_night", x:2, y:2, dir:"down", px:"char_dad", candle:true, when:["b1_drawn", "b1_dad_down"], unless:["b1_ch7", "b1_dad_up"], talk:"b1_ch6_stairs_look" });
  /* Ch 9 P3 (sheet 09): Dad and Mads either side of the table with a jug and two cups, Mads's stick leaning at Dad's corner. */
  const n9 = { when:"b1_counter", unless:"b1_done" };
  npc(H, { id:"dad9", x:3, y:3, dir:"right", px:"char_dad", ...n9, talk:"b1_mads_home" });
  npc(H, { id:"mads9", x:6, y:3, dir:"left", px:"char_mads", when:"b1_counter", unless:"b1_mads_out9", talk:"b1_mads_home" });
  for (const [i, x] of [[1, 4], [2, 5]]) npc(H, { id:"cup9_" + i, x, y:3, px:"@cup", still:true, layer:1.6, ...n9, talk:"b1_mads_home" });
  npc(H, { id:"jug9", float:true, x:4.5, y:3.8, px:"@jug", still:true, layer:1.6, ...n9, talk:"b1_mads_home" });
  npc(H, { id:"stick9", float:true, x:3.55, y:4.2, px:"@stick", still:true, layer:1.4, when:"b1_counter", unless:"b1_stick9", talk:"b1_mads_home" });
  M.house.scenes.push(
    { id:"b1_ch1_wake", now:true, when:"b1_pro_done", unless:"b1_dad_talk1", text:"b1_ch1_wake" },
    { id:"b1_ch1_tilly", now:true, when:["b1_job_hopper", "b1_job_sacks", "b1_job_sluice"], unless:"b1_tilly_in", text:"b1_ch1_tilly" },
    { id:"b1_home2", when:["b1_signed", "b1_jessa_met"], unless:"b1_ch3", text:"b1_ch2_supper" },
    { id:"b1_ch4_home", when:["b1_landed", "b1_inn"], unless:"b1_ch5", text:"b1_ch4_home" },
    { id:"b1_home6", when:"b1_drawn", unless:"b1_ch7", text:"b1_ch6_stairs" },
    { id:"b1_home7", when:"b1_ch7_done", unless:"b1_ch8", text:"b1_ch7_home" },
    { id:"b1_home9", when:"b1_counter", unless:"b1_done", text:"b1_ch9_mill", end:"b1_end_card" },
  );

  /* ---- The branch hall ---- */
  const B = M.hall_ford.npcs;
  npc(B, { id:"teo", x:3, y:2, dir:"down", when:"b1_pro_done", talk:[ { unless:"b1_signed", text:"b1_ch2_teo", sets:"b1_signed" }, ...days([["b1_done", D("teo_after")], ["b1_ch7", D("teo_ch7")], ["b1_ch5", D("teo_ch5")]], D("teo_after_sign")) ] });
  // Sowerby is Brindle Ford's card binder (designer, 2026-12-23): after the first meeting, talking to him opens his counter (RPG_BINDERS.sowerby).
  npc(B, { id:"sowerby", x:10, y:2, dir:"down", when:"b1_pro_done", binder:{ id:"sowerby", when:"b1_sowerby" },
           talk:[ { unless:"b1_sowerby", text:"b1_ch2_sowerby", sets:"b1_sowerby" }, ...days([["b1_ch8_done", D("sowerby_after")]], D("sowerby_bind")) ] });
  npc(B, { id:"jessa_hall", x:6, y:5, dir:"left", pose:"lean", when:"b1_flour", unless:["b1_jessa_met", "b1_ch3"], talk:"b1_ch2_jessa" });
  npc(B, { id:"mads_hall", x:12, y:6, dir:"left", when:"b1_landed", unless:"b1_badges", pose:[ { when:"b1_ch5_done", unless:"b1_ch7", as:"work" } ], talk:"b1_mads_hall" });
  /* Ch 6 (06-the-draw.md): the eight in a half circle facing Hattie. hope_draw1 is Robin Carse, hope_draw2 Nell Ashby, and Sim
     Pruett is new (Story's bracket). Jessa leaves the hall as Wren reaches her after the draw (b1_ch6_jessa). Teo chalks the
     bracket on the board by his desk (@chalkboard: b1_bk1-4 are the pairs chalked so far). Mads writes in his corner. */
  for (const [id, x, y, dir, px] of [["hattie_draw", 7, 4, "down"], ["pell_draw", 9, 6, "up"], ["coll_draw", 4, 5, "right"], ["ada_draw", 10, 5, "left"], ["hope_draw1", 6, 7, "up"], ["hope_draw2", 8, 7, "up", "char_folk2"], ["sim_draw", 8, 6, "up", "char_folk3"]])
    npc(B, { id, x, y, dir, px, when:"b1_ch5_done", unless:"b1_ch7", talk:"b1_" + id });
  npc(B, { id:"jessa_draw", x:5, y:6, dir:"up", when:"b1_ch5_done", unless:["b1_ch7", "b1_jessa_out6"], talk:[ { when:"b1_drawn", text:"b1_ch6_jessa" }, { text:"b1_jessa_draw" } ] });
  npc(B, { id:"chalkboard", x:4, y:1, px:"@chalkboard", still:true, layer:-1, when:"b1_pro_done", talk:[ { when:"b1_drawn", unless:"b1_ch8_done", text:"b1_ch6_board" }, { text:"b1_board" } ] });
  /* Ch 9 P2 (sheet 08 P6, moved after the badges: Story's order, agreed): Pell at Sowerby's counter that night, the academy deck
     in rows on the wood; he pushes it across, Sowerby locks it in the glass case behind him (11,1), scenery for good. */
  npc(B, { id:"pell_counter", x:9, y:4, dir:"up", px:"char_pell", when:"b1_badges", unless:"b1_counter", talk:"b1_ch9_hall" });
  npc(B, { id:"deck_counter", float:true, x:9.2, y:3.05, px:"@cards", rows:2, cols:5, still:true, layer:1.6, when:"b1_badges", unless:"b1_deck_sold", talk:"b1_ch9_hall" });
  npc(B, { id:"deck_case", float:true, x:11, y:1.05, px:"@cards", rows:2, cols:4, still:true, layer:1.6, when:"b1_case_full", talk:"b1_sowerby_case_after" });
  M.hall_ford.scenes.push(
    { id:"b1_hall_first", when:"b1_flour", unless:"b1_signed", text:"b1_ch2_hall" },
    { id:"b1_ch6_bind", when:"b1_ch5_done", unless:"b1_drawn", text:"b1_ch6_bind" },   // Ch 6 P0, chains into the draw
    { id:"b1_draw", when:["b1_ch5_done", "scene_b1_ch6_bind"], unless:"b1_drawn", text:"b1_ch6_draw" },
    { id:"b1_ch9_counter", when:"b1_badges", unless:"b1_counter", text:"b1_ch9_hall" },   // Ch 9 P2, on entering the hall after the badges
  );

  /* ---- Chapter 2 restaged from Story's scene sheet (story/book1/scenes/02-the-notice-board.md, v0.118): P1 the town after the fire
     (blackened footings west of the river, weathered timber east of it: PX_SOOT in worldpx.js; the well's rim, b1_well) · P2 Hattie
     on the hall steps, the square freezes, the goat (b1_ch2_hattie) · P3 Hesk chalks a stroke (b1_ch2_hesk), the tally close up
     (b1_ch2_tally) · P4 the queue at Teo's desk (b1_ch2_hall), Teo writes slowly (b1_ch2_teo) · P5 the notice close up (b1_ch2_notice)
     · P6 Sowerby over his loupe (b1_ch2_sowerby), the glass case (b1_sowerby_case) · P7 Jessa off the stove, "Bring the tin" at the
     door (b1_ch2_jessa) · P8 supper at the table (b1_ch2_supper). ---- */
  town({ id:"hattie_steps", x:71, y:59, dir:"down", when:"b1_flour", unless:"b1_hattie_in", talk:"b1_hattie_ch1" });
  town({ id:"goat_ch2", x:84, y:64, dir:"left", px:"deco_goat", when:"b1_goat", unless:"b1_ch3", talk:"b1_goat" });
  HV.scenes.push({ id:"b1_ch2_hattie", area:[64,59,90,70], when:"b1_flour", unless:"b1_hattie_in", text:"b1_ch2_hattie" });
  HV.signs.push({ x:70, y:61, hide:true, when:"b1_pro_done", text:"b1_well" });
  town({ id:"jessa_well", x:71, y:62, dir:"left", when:"b1_jessa_met", unless:"b1_ch3", talk:"b1_jessa_hall_again" });
  // the queue at Teo's desk (P4): three hopefuls who sign and leave while Wren waits
  for (const [i, y] of [[1,4], [2,5], [3,6]]) npc(B, { id:"hope_q" + i, x:3, y, dir:"up", when:"b1_flour", unless:"b1_q" + i, talk:"b1_queue_hopeful" });
  M.hall_ford.signs.push({ x:11, y:1, hide:true, when:"b1_pro_done", unless:"b1_case_full", text:"b1_sowerby_case" }, { x:11, y:1, hide:true, when:"b1_case_full", text:"b1_sowerby_case_after" });
  M.hall_ford.signs[0].text = "b1_ch2_notice";
  HV.ambBy.push(
    { when:"b1_pro_done", unless:"b1_ch4", loops:["market"], vel:0.5, rect:[53,48,90,70] },   // the square by day
    { when:"b1_ch5", unless:"b1_ch5_done", loops:["market"], vel:0.4, rect:[53,48,90,70] },
    { when:"b1_pro_done", loops:["smithy"], vel:0.5, rect:[75,55,84,63] },
  );
  M.hall_ford.ambBy = [ { when:"b1_pro_done", loops:["kettle"], vel:0.4 } ];
  /* Ch 2 P7b, "Overheard at the tally" (Story's sheet 02, added 2026-12-23 after the v0.90 playtest): the first time Wren steps
     out of the hall after signing and meeting Jessa, Hesk, the carter and the washer are talking at the tally and don't see her.
     Marks in the painted town (#164): Hesk 66,59 at the tally (facing the hall wall), the washer 65,60, the carter 68,60 with his
     cart at 69,60, Wren on the hall step at 71,59. The cart leaves along row 58 and over the row-56 bridge; the washer goes in
     at her door (55,74). */
  const heard = { when:"b1_jessa_met", unless:["b1_ch3", "b1_ch2_heard"] };
  town({ id:"washer_tally", x:65, y:60, dir:"right", px:"char_folk1", ...heard, talk:"b1_washer_ch1" });
  town({ id:"carter_tally", x:68, y:60, dir:"left", px:"char_folk3", ...heard, talk:"b1_carter_ch1" });
  town({ id:"cart_tally", x:69, y:60, dir:"right", px:"deco_cart", size:0.95, ...heard, talk:"b1_carter_ch1" });
  HV.scenes.push({ id:"b1_ch2_overheard", area:[70,59,72,60], enter:true, when:["b1_signed", "b1_jessa_met"], unless:["b1_ch3", "b1_ch2_heard"], text:"b1_ch2_overheard" });

  /* ---- The inn ---- */
  const I = M.inn_ford.npcs;
  npc(I, { id:"keeper", x:6, y:2, dir:"down", when:"b1_pro_done", talk:days([["b1_ch8", D("keeper_ch8")], ["b1_landed", D("keeper_ch4")]], D("keeper_ch1")) });
  // Ch 4 P3: Pell arguing at the bar's left end, then at Coll and Ada's table with his bags (same id, so scenes find whichever shows)
  npc(I, { id:"pell_inn", x:5, y:4, dir:"up", when:"b1_landed", unless:"b1_inn", talk:"b1_pell_hotwater" });
  npc(I, { id:"pell_inn", x:9, y:4, dir:"down", pose:"sit", when:"b1_inn", unless:"b1_ch5", talk:"b1_pell_inn" });
  npc(I, { id:"coll_inn", x:10, y:5, dir:"left", pose:"sit", when:"b1_landed", unless:"b1_ch5", talk:"b1_coll_inn" });
  npc(I, { id:"ada_inn", x:10, y:6, dir:"left", pose:"sit", when:"b1_landed", unless:"b1_ch5", talk:"b1_ada_inn" });
  npc(I, { id:"bowl_inn", x:9, y:5, px:"@bowl", still:true, layer:1.6, when:"b1_landed", unless:"b1_ch5", talk:"b1_coll_inn" });
  M.inn_ford.scenes.push({ id:"b1_ch4_inn", when:"b1_landed", unless:"b1_inn", sets:"b1_inn", text:"b1_ch4_inn" });
  npc(I, { id:"drinker", x:3, y:2, dir:"right", when:"b1_pro_done", talk:[ { when:"b1_ch5_done", unless:"b1_ch7", text:"b1_night_inn" }, ...days([["b1_ch7", D("drinker_ch7")], ["b1_ch4", D("drinker_ch4")]], D("drinker_ch1")) ] });
  /* Ch 6 P3b (06-the-draw.md): the inn after the draw, overheard. Same table as Chapter 4: Pell 9,4, Coll 10,5, Ada 10,6, the bowl
     9,5. Plays the first time Wren comes into the inn that night (b1_inn6); after it, their talk lines. Music stops at the door
     (the hearth and the river instead). */
  const inn6 = { when:"b1_drawn", unless:"b1_ch7" };
  npc(I, { id:"pell_inn6", x:9, y:4, dir:"down", pose:"sit", ...inn6, talk:"b1_pell_inn6" });
  npc(I, { id:"coll_inn6", x:10, y:5, dir:"left", pose:"sit", ...inn6, talk:"b1_coll_inn6" });
  npc(I, { id:"ada_inn6", x:10, y:6, dir:"left", pose:"sit", ...inn6, talk:"b1_ada_inn6" });
  npc(I, { id:"bowl_inn6", x:9, y:5, px:"@bowl", still:true, layer:1.6, ...inn6, talk:"b1_coll_inn6" });
  M.inn_ford.scenes.push({ id:"b1_ch6_inn", when:"b1_drawn", unless:["b1_ch7", "b1_inn6"], sets:"b1_inn6", text:"b1_ch6_inn" });
  M.inn_ford.musicBy = [ { when:"b1_drawn", unless:"b1_ch7", music:"none" } ];
  M.inn_ford.ambBy = [ { when:"b1_drawn", unless:"b1_ch7", loops:["hearth"], vel:0.4 } ];
  /* Ch 6 P3, the town at night: a watchman on the north gate (on the way home; the east gate's watch has the same line), the
     fisher at the landing, brindle-night over the town (Music's cue table). */
  town({ id:"night_watch", x:64, y:50, dir:"left", px:"char_folk3", ...inn6, talk:"b1_night_watch" });
  town({ id:"night_fisher", x:89, y:62, dir:"right", ...inn6, talk:"b1_night_fisher" });
  HV.ambBy.push({ when:"b1_drawn", unless:"b1_ch7", loops:["river"], vel:0.35, rect:[84,56,96,70] });

  /* ---- The Tanners' house (only if you go after Jessa) ---- */
  /* Ch 7 P5a (07-jessa.md): the kitchen, shutters closed, lamplit by day. Jessa at the table (5,3) with her father's cards laid out
     in rows on it; Hob's hunter's coat on its peg on the back wall, never moved (nobody says so). b1_ch7_tanner, then out into the
     lane, where Teo is calling the other results. */
  const TH = M.tanner_house.npcs;
  npc(TH, { id:"jessa_home", x:5, y:3, dir:"left", pose:"sit", when:"b1_jessa_follow", unless:"b1_done", talk:"b1_jessa_home_again" });
  npc(TH, { id:"cards_home", x:3, y:3, px:"@cards", rows:3, cols:5, still:true, layer:1.6, when:"b1_jessa_follow", unless:"b1_tanner_packed", talk:"b1_ch7_cards" });
  npc(TH, { id:"coat_peg", x:6, y:1, px:"@coat", still:true, when:"b1_pro_done", talk:"b1_ch7_coat" });
  M.tanner_house.scenes.push({ id:"b1_tanner", when:"b1_jessa_follow", unless:"b1_ch7_done", text:"b1_ch7_tanner" });
  /* ---- The Years Between (Story's interlude, story/book1/scenes/00b-the-years-between.md, #202-#207) ----
     Played between Prologue P9 and Chapter 1. Flags: b1_int (set with b1_pro_done at the end of P9) · b1_int_box (a practice box
     taken; b1_el_<el> is the element) · b1_int_jessa_took · b1_int_teo_done · b1_int2 (the mill, a year on; b1_int_sill, b1_int_dark)
     · b1_int3 (the hall, five winters on; map pokes b1_im_<region>, b1_im_one, b1_im_two) · b1_int4 (the square, two summers later)
     · b1_int_done (Chapter 1 starts: everything Chapters 1-9 placed on b1_pro_done now waits for this; see the end of this block).
     Flavour flags from the small choices: b1_int_bold, b1_int_quiz_right, b1_int_defended.
     The hall is staged where the room allows: the class table runs along row 6 (x 4-8, one box per tile: fire, water, earth, wind,
     lightning), Hattie at its head (9,6), Teo below it (5,7), Wren's seat across from him (5,5). In I3 the map of Aster hangs on
     the back wall over x 4-10 (one poke per tile, the Hearthvale two tiles in the middle), the coat pegs at 12,1. */
  const I1 = { when:"b1_int", unless:"b1_int2" }, I2 = { when:"b1_int2", unless:"b1_int3" }, I3 = { when:"b1_int3", unless:"b1_int4" }, I4 = { when:"b1_int4", unless:"b1_int_done" };
  const INT = { when:"b1_int", unless:"b1_int_done" };
  M.hall_ford.marks = { class_head:[9,6], class_seat:[5,5], class_teo:[5,7], class_door:[6,8], map_hattie:[7,2], map_aside:[11,2] };
  M.house.marks = { bed_wren:[7,6], bed_bea:[5,6], dad_side:[6,6], sill:[4,1], candle_side:[6,4] };
  const kid = { size:KID }, teen = { size:36 };
  // I1: Hattie's class
  BASE_ELS.forEach((el, i) => npc(B, { id:"int_box_" + el, x:4 + i, y:6, px:"@cbox", el, end:i === 0 ? "l" : i === 4 ? "r" : "", still:true, ...I1, talk:"b1_int_box_" + el }));
  npc(B, { id:"hattie_i1", x:9, y:6, dir:"left", px:"char_hattie", ...I1, talk:"b1_int_hattie_wait" });
  npc(B, { id:"teo_i1", x:5, y:7, dir:"up", px:"char_teo", ...kid, when:"b1_int", unless:["b1_int_box", "b1_int2"], talk:"b1_int_teo_wait" });
  npc(B, { id:"teo_duel", x:5, y:7, dir:"up", px:"char_teo", ...kid, when:"b1_int_box", unless:"b1_int2", talk:"b1_int_pair", trainer:"b1_int_teo", flag:"b1_int_teo_done", lostFlag:"b1_int_teo_done",
           win:"b1_int_teo_win", lose:"b1_int_teo_lose", teach:{ turn:"b1_int_teach_turn", creature:"b1_int_teach_creature", attack:"b1_int_teach_attack", hit:"b1_int_teach_hit", charge:"b1_int_teach_charge", manifest:"b1_int_teach_manifest" } });
  npc(B, { id:"jessa_i1", x:2, y:7, dir:"up", px:"char_jessa", ...kid, ...I1, talk:[ { when:"b1_int_box", text:"b1_int_jessa_after" }, { text:"b1_int_jessa_wait" } ] });
  npc(B, { id:"sim_i1", x:10, y:7, dir:"up", px:"char_folk3", ...kid, ...I1, talk:"b1_int_sim_wait" });
  npc(B, { id:"kid_i1a", x:11, y:7, dir:"up", px:"char_folk1", size:24, ...I1, talk:"b1_int_kids" });
  npc(B, { id:"kid_i1b", x:12, y:7, dir:"left", px:"char_folk5", size:24, ...I1, talk:"b1_int_kids" });
  // I3: Hattie's map
  npc(B, { id:"wallmap", x:4, y:0, px:"@wallmap", still:true, layer:1.2, ...I3, talk:"b1_int_map_hearth" });
  npc(B, { id:"pegs_i3", x:12, y:1, px:"@pegs", still:true, ...I3, talk:"b1_int_pegs" });
  npc(B, { id:"hattie_i3", x:7, y:2, dir:"down", px:"char_hattie", ...I3, talk:"b1_int_hattie_map" });
  npc(B, { id:"teo_i3", x:2, y:4, dir:"up", px:"char_teo", ...teen, ...I3, talk:"b1_int_teo_map" });
  npc(B, { id:"jessa_i3", x:10, y:4, dir:"up", px:"char_jessa", ...teen, ...I3, talk:"b1_int_jessa_map" });
  npc(B, { id:"sim_i3", x:2, y:7, dir:"up", px:"char_folk3", ...teen, ...I3, talk:"b1_int_sim_map" });
  const region = (x, r) => M.hall_ford.signs.push({ x, y:1, hide:true, ...I3, text:"b1_int_map_" + r });
  [[4, "fire"], [5, "earth"], [6, "hearth"], [7, "hearth"], [8, "water"], [9, "wind"], [10, "lightning"]].forEach(([x, r]) => region(x, r));
  M.hall_ford.signs[0].when = "b1_int_done";   // the notice board is up from Chapter 2's day (the map hangs there in I3)
  M.hall_ford.warps.forEach(w => { w.when = "b1_int_done"; });
  const hallDoor = [ { when:["b1_int3", "b1_im_hearth", "b1_im_two"], unless:"b1_int4", text:"b1_int_quiz" }, { ...I3, text:"b1_int_map_door" }, { ...I1, text:"b1_int_door" } ];
  M.hall_ford.doors = { "6,9": hallDoor, "7,9": hallDoor };
  M.hall_ford.young = [ { ...I1, who:["wren", "jessa", "teo"] } ];
  M.hall_ford.tod.unshift({ ...INT, mode:"lamplit" });
  M.hall_ford.musicBy = [ { ...INT, music:"none" } ];   // cues in the scenes (Music, #207)
  M.hall_ford.ambBy.unshift({ ...INT, loops:["stove"], vel:0.5 }, { ...I1, loops:["winter-wind"], vel:0.4 });
  // I2: the mill, a year after the fire
  npc(H, { id:"bed_bea", x:5, y:6, px:"@bed", still:true, ...I2, talk:"b1_int_bea" });
  npc(H, { id:"bed_wren", x:7, y:6, px:"@bedb", still:true, layer:-0.5, ...I2, talk:"b1_int_room" });
  npc(H, { id:"bed_wren_f", x:7, y:6, px:"@bedf", still:true, layer:0.4, ...I2, talk:"b1_int_room" });
  npc(H, { id:"dad_i2", x:6, y:6, dir:"right", px:"char_dad", ...I2, talk:"b1_int_bed3" });
  npc(H, { id:"candle_i2", x:5, y:4, px:"@candle", still:true, layer:1.6, candle:true, when:"b1_int2", unless:["b1_int_dark", "b1_int3"], talk:"b1_int_room" });
  npc(H, { id:"sill_i2", x:4, y:1, px:"@sillcard", still:true, layer:0.2, when:"b1_int_sill", unless:"b1_int3", talk:"b1_int_room" });
  M.house.tod.unshift({ ...I2, mode:"candle" });
  M.house.musicBy.unshift({ ...I2, music:"none" });
  M.house.ambBy.unshift({ ...I2, loops:["mill-wheel-slow"], vel:0.5 });
  M.house.young = [ { ...I2, who:["wren", "bea"] } ];
  // I4: market day in the square, at Hesk's tally (the tally post 67,61; marks from ford-map.md)
  town({ id:"hesk_i4", x:67, y:62, dir:"up", px:"char_folk2", ...I4, talk:"b1_int_seven_hesk" });
  town({ id:"tilly_i4", x:68, y:62, dir:"left", px:"char_tilly", ...kid, ...I4, talk:"b1_int_seven_tilly" });
  town({ id:"cart_i4", x:64, y:63, px:"deco_cart", still:true, ...I4, talk:"b1_int_seven_cart" });
  town({ id:"carter_i4", x:65, y:62, dir:"right", px:"char_folk3", pose:"hold", ...I4, talk:"b1_int_seven_carter" });
  town({ id:"pruett_i4", x:66, y:63, dir:"right", px:"char_pruett", ...I4, talk:"b1_int_seven_pruett" });
  town({ id:"washer_i4", x:70, y:62, dir:"left", px:"char_folk1", ...I4, talk:"b1_int_seven_washer" });
  for (const [i, x, y, px] of [[1, 74, 61, "deco_stall"], [2, 78, 66, "deco_stall2"], [3, 72, 67, "deco_stall"]]) town({ id:"stall_i4_" + i, x, y, px, still:true, ...I4, talk:"b1_int_stall" });
  HV.tod.splice(3, 0, { ...I4, mode:"afternoon" });
  HV.musicBy.unshift({ ...I4, music:"brindle-market" });
  HV.ambBy.push({ ...I4, loops:["market"], vel:0.5, rect:[53,48,90,70] });
  HV.wrenPose.unshift({ ...I4, as:"carry" });   // a flour sack from the mill
  // Wren grows up: seven in the Prologue and I1, eight in I2, thirteen in I3, fifteen in I4 (the same sprite, smaller; no new frames)
  const grow = [ { unless:"b1_int3", k:KID / 42 }, { unless:"b1_int4", k:36 / 42 }, { unless:"b1_int_done", k:40 / 42 } ];
  HV.wrenSize = M.house.wrenSize = M.hall_ford.wrenSize = grow;
  HV.young = [ { unless:"b1_int3", who:["wren", "bea"] } ];
  // The setup screen keeps only "Who is Wren?": the element is picked at Hattie's table (Story's ask 2, #202).
  RPG_STORY.pickInStory = true;
  // Saves from before the interlude existed (b1_pro_done without b1_int) skip it and keep their element.
  RPG_STORY.saveFix = s => { const f = s.flags || {}; if (f.b1_pro_done && !f.b1_int && !f.b1_int_done) f.b1_int_done = true; if (s.picked == null) s.picked = true; };
  /* Everything placed for Chapters 1-9 on b1_pro_done (townsfolk, rooms, music, the Chapter 1 wake-up) now starts at b1_int_done,
     so the interlude has the town and rooms to itself. The Prologue's own entries (unless:"b1_pro_done") are unchanged; the
     mill's stairs and wheel stay. */
  const keepIds = new Set(["stairs", "millwheel"]);
  const swap = v => v === "b1_pro_done" ? "b1_int_done" : Array.isArray(v) ? v.map(swap) : v;
  const fix = (o, d) => { if (!o || typeof o !== "object" || d > 8) return; if (Array.isArray(o)){ o.forEach(x => fix(x, d + 1)); return; }
    if (o.id && keepIds.has(o.id)) return; if (o.when != null) o.when = swap(o.when);
    for (const k of Object.keys(o)) if (k !== "rows" && k !== "when" && o[k] && typeof o[k] === "object") fix(o[k], d + 1); };
  for (const m of new Set([HV, ...Object.values(M)])) for (const k of ["npcs", "scenes", "signs", "warps", "musicBy", "ambBy", "tod", "wrenPose", "doors", "chests", "strings", "ropes"]) fix(m[k], 0);
})();

/* A duel watched from the crowd, without the battle screen (Ch 7 P2, P5b): the two square up, a shape rises in front of each,
   `rounds` exchanges of light across the middle of the ground, the loser's shape goes out as smoke. w / e are the duellists'
   NPC ids, wm / em their shapes (NPCs shown while b1_m_<id> is set, hidden by b1_m_<id>_x). */
function rpgB1Watch(w, e, wm, em, rounds, westWins = true){
  const show = id => "b1_m_" + id, gone = id => "b1_m_" + id + "_x", [win, lose] = westWins ? [wm, em] : [em, wm], st = [
    { sfx:"duel-start" }, { pose:[w, e], as:"ready" }, { wait:700 }, { pose:[w, e], as:"hold" }, { sfx:"card-play" },
    { sets:show(wm) }, { fx:"rise", on:wm }, { wait:250 }, { sets:show(em) }, { fx:"rise", on:em } ];
  for (let i = 0; i < rounds; i++){ const a = i % 2 ? em : wm;
    st.push({ fx:"flare", on:[a] }, { sfx:"attack" }, { fx:"sparks", at:"#square:-2,0", ms:900 }, { sfx:"hit" }, { wait:500 }); }
  st.push({ fx:"flare", on:[win] }, { sfx:"attack" }, { fx:"shake", ms:180 }, { sfx:"destroy" }, { fx:"smoke", on:lose }, { sets:gone(lose) }, { wait:500 },
    { fx:"puff", on:[win] }, { sets:gone(win) }, { pose:[w, e], as:"" }, { wait:300 });
  return st;
}
// Ch 8: the crowd surges in toward the ropes when the final ends (moves only: no cheering frames), and the cut to Chapter 9 at dusk.
function rpgB1Surge(){
  return [[3, 67, 63], [6, 67, 65], [11, 69, 67], [12, 70, 67], [15, 76, 67], [18, 80, 67], [23, 80, 63], [25, 80, 65]]
    .map(([i, x, y]) => ({ move:"crowd_sq" + i, to:[x, y], speed:3, nowait:true }));
}
function rpgB1Dusk(){
  return [ { fx:"fadeout", ms:1400 }, { freeze:false }, { sets:["b1_final", "b1_ch8_done"] }, { pose:"wren", as:"" },
    { move:"wren", to:"#duel_west:6,-2", speed:60 }, { face:"wren", dir:"up" }, { cam:"wren", speed:60 },
    { chapter:"Chapter 9", title:"Four Tins" }, { fx:"fadein", ms:1200 },
    "Dusk. The whole town is in the square for the badges." ];
}
// Chapter 5's sun: each fight in the fields (and stopping for Ada) moves it one step. Checked latest first, so only one step is taken.
const RPG_B1_SUN = [ { when:"b1_sun2", unless:"b1_sun3", text:[{ sets:"b1_sun3" }] }, { when:"b1_sun1", unless:"b1_sun2", text:[{ sets:"b1_sun2" }] }, { unless:"b1_sun1", text:[{ sets:"b1_sun1" }] } ];
// A field wild's win (Ch 5): the first one drawn off fills the jar and is remembered (b1_jar_<el>); later ones are practice.
function rpgB1Wild(id, el, filled, away){
  return [ { fx:"spark", from:id, to:"wren", ms:1300 }, { wait:300 },
    { when:"b1_bound", text:[ "The glare comes off it, but your jar's already full. It thins away into the air.", ...away, { sets:id + "_gone" } ] },
    { unless:"b1_bound", text:[ ...filled(away), { sets:[id + "_gone", "b1_bound", "b1_jar_" + el] }, "The south gate's a long walk back, and the bell won't wait for you." ] },
    ...RPG_B1_SUN ];
}

/* ---------------- Book 1 words: GAME DEV DRAFTS/* ---------------- Book 1 words: GAME DEV DRAFTS from Story's chapter plan, for Story to rewrite ----------------
   Lines quoted in the plan are kept as written there. Scene steps ({ move }, { sets }, ...) sit between the lines. */
Object.assign(RPG_TEXT, {
  b1_intro: [
    "Brindle Ford. The last walled town before the wild country.",
    "Ten years ago, late summer. The night of the harvest fair."
  ],
  b1_lost: ["You wake at the mill. Dad has left bread by the bed and said nothing about it."],
  gd_door_locked: ["Locked."],

  /* ---- Prologue ---- */
  b1_pro_open: [
    { chapter:"Prologue", title:"The Fire" },
    "Lanterns over the square, cider in the air, and a fiddle somewhere behind the stalls.",
    "Bea has hold of your hand and won't let go of it. She's four, and the fair is the biggest thing she has ever seen.",
    "Bea: Mads said he'd show me a real one. A real light. He promised."
  ],
  b1_pro_bea: ["Bea: Where's Mads? He promised.", "She tugs your hand toward the well."],
  b1_pro_dad: ["Dad: Stay where I can see you. Both of you.", "Dad: And don't let your sister near the cider."],
  b1_pro_hob: ["Hob: The miller's two! Out late for a fair night.", "Hob: Ilse's betting me a round the wall will need fixing again by winter. I say spring."],
  b1_pro_ilse: ["Ilse: Don't listen to Hob. He's lost every bet he's made since the thaw."],
  b1_pro_folk1: ["Best cider in the Hearthvale, and I'll fight anyone who says it's Hollin's Cross."],
  b1_pro_folk2: ["Mind the lanterns, little ones. Hob strung them himself, so they'll fall down if you look at them."],
  b1_pro_folk3: ["Apples, three a copper! Bea, love, you can have one for nothing. Don't tell your father."],
  b1_pro_folk4: ["The barge is late. It's always late on fair night."],
  b1_pro_folk5: ["The inn's full. Everyone from three farms out has come in for the fair."],
  b1_pro_mads: [
    "Mads: There she is. Come on, then. Watch my hands.",
    "He cups them. A little light opens between his palms and dances up his wrist, then hops onto Bea's sleeve. She shrieks with laughter.",
    "Mads: There. Now you've seen a real one.",
    "He fishes in his coat and holds out a card to you, worn soft at the corners.",
    "Mads: Practice card. Doesn't do anything any more. Don't tell anyone.",
    { wait:700 },
    { fx:"shake", ms:700 },
    "The bell on the watchtower by the east gate starts to ring. It doesn't stop.",
    { sets:"b1_bell" },
    { wait:400 },
    "Something pours over the east wall: low shapes that glow like coals. Dozens of them.",
    { move:"stag_walk", path:[[124,52],[124,62]], speed:2.4 },
    { sets:"b1_stag_in" },
    "And behind them walks something tall, crowned in fire.",
    "Hob: Crowned! Hunters, to me!",
    { move:"hob_fair", to:[72,62], nowait:true, speed:4 }, { move:"ilse_fair", to:[73,61], nowait:true, speed:4 }, { move:"mads_fair", to:[71,62], speed:4 },
    { fx:"flash", ms:400 },
    "Their cards flare. Light and fire tear across the square.",
    { fx:"shake", ms:900 },
    "Hob goes down. Then Ilse.",
    { sets:"b1_hob_down" },
    { fx:"shake", ms:900 },
    "A burning beam comes down off the nearest roof and pins Mads to the cobbles.",
    { sets:"b1_mads_down" },
    { move:"wren", to:[68,63], speed:4 },
    { move:"dad_fair", to:[68,62], speed:4 },
    { face:"dad_fair", dir:"down" }, { face:"wren", dir:"up" },
    "Dad crouches in front of his children.",
    "Dad: Take Bea home. Hold her hand and don't let go.",
    { move:"dad_fair", path:[[69,62],[71,63]], speed:5 },
    { sets:"b1_dad_gone" },
    "Then he runs into the square, toward the beam."
  ],
  b1_pro_mads_after: ["Mads: Go on, the pair of you. Fair's not over yet."],
  b1_hound_growl: ["A cinder hound, lit from the inside like a coal. It bares its teeth at you. Not that way."],
  b1_finch_look: ["The finch is puffed up to twice its size. You can see the Stag through it."],   // draft for Story
  b1_stag_look: ["You can't look at it for long. It's like looking into the oven door."],
  b1_fire_lane: ["The way is burning. You can feel it on your face from here."],
  b1_door_fire: ["The door's barred. Nobody's opening a door tonight."],
  b1_door_mill_fire: ["Smoke is rolling under the mill door. You can't get Bea in that way."],
  b1_pro_meadow: [
    "The meadow is dark, and the noise of the town is behind you now.",
    "Bea: Is Dad coming?",
    "The mill hedge is just ahead. There's a gap in it, by the race."
  ],
  b1_pro_hide: [
    "The mill lane is on fire from end to end. But the reeds by the pond are taller than you are.",
    { move:"wren", path:[[81,40],[80,40],[80,38],[77,38],[75,38]], speed:3 },
    "You pull Bea down into them and hold her close.",
    { fx:"fadeout", ms:1400 },
    "The town burns. The sky goes orange, then red, then grey.",
    "Bea falls asleep against you. You don't.",
    { sets:"b1_hid" },
    { wait:600 },
    { fx:"fadein", ms:1400 },
    "Near dawn, the fires are lower. The mill door is only a few steps away.",
    { move:"wren", path:[[80,38],[80,44],[79,44]], speed:2 },
    "Then something moves in the lane.",
    "Cinder hounds. Three of them, between you and the door.",
    "And behind them, filling the gate, the Stag.",
    { face:"wren", dir:"down" },
    "You push Bea behind you and stand in front of her, with the spent card held up, as if it could do something."
  ],
  b1_pro_stag: ["The Stag lowers its burning crown.", "You can't win this. You only have to hold on."],
  b1_pro_saved: [
    "The grey sky turns green and gold.",
    { fx:"flash", ms:1600 },
    "Light comes down over the whole town at once, and someone walks out of it.",
    { sets:"b1_sera" },
    { move:"seraphine", path:[[80,46],[80,45]], speed:1.6 },
    "She plays one card.",
    { fx:"flash", ms:900 },
    { sets:"b1_stag_gone" },
    "The Stag and every hound in the Ford go out together, like a field of candles.",
    { face:"seraphine", dir:"up" },
    "She kneels in front of you, looks at the card, then at Bea behind you.",
    "Seraphine: You stood in front of her the whole time? Good. You can put your arms down now. It's over.",
    { sets:"b1_dad_back" },
    { move:"dad_dawn", path:[[79,46],[79,45]], speed:4 },
    "Dad comes up the lane at a run, soot to the eyes.",
    "Behind him, two townspeople carry Mads on a door.",
    { fx:"fadeout", ms:1600 },
    { sets:["b1_pro_done", "b1_int"] },
    { warp:{ map:"hall_ford", x:6, y:8, dir:"up" } },
    { text:"b1_int_start" }
  ],
  b1_pro_sera: ["Seraphine: It's over."],
  b1_pro_dad_dawn: ["Dad doesn't say anything. He just holds on to both of you."],

  /* ---- Prologue, restaged from Story's scene sheet (story/book1/scenes/00-prologue.md). Lines the sheet quotes are Story's,
     word for word; lines marked "draft" are Game Dev's where the sheet shows a beat with no words. Story moves them all into
     story/data/book1.js under these keys. ---- */
  b1_pro_bea_bark: ["Bea: The well! Mads is at the well!", "Bea: Come ON."],   // draft
  b1_pro_fiddler: ["The fiddler doesn't stop to talk. He nods at you over the bow and plays faster."],   // draft
  b1_pro_bridge_fair: ["Too many people on the bridge. Bea would get trodden on."],
  b1_pro_apples_down: ["Apples all over the cobbles. Nobody's picking them up."],   // draft
  // P2: Mads's light and the card
  b1_pro_light: [
    { move:"wren", to:[70,63], speed:2.6 }, { face:"wren", dir:"up" }, { face:"mads_fair", dir:"down" },
    "Mads: There she is. Come here, then. Watch my hands. No, closer. You'll miss it.",
    { move:"bea_small", to:[71,62], speed:2.4 }, { face:"bea_small", dir:"up" },
    { fx:"spark", at:"mads_fair", ms:1300 },
    { fx:"spark", from:"mads_fair", to:"bea_small", ms:900 },
    { music:"none", fade:0.05 }, { fx:"puff", at:"bea_small", ms:400, nowait:true }, { fx:"spark", at:"bea_small", ms:1500, nowait:true },
    "Bea shrieks.",   // draft
    { music:"map", fade:0.4 },
    "It isn't hot. It feels like a moth.",
    { fx:"spark", from:"bea_small", to:"mads_fair", ms:900 },
    "Bea: Again.",
    "Mads: That's your lot. It's tired.",
    { face:"mads_fair", dir:"left" }, { wait:450 }, { face:"mads_fair", dir:"right" }, { wait:450 }, { face:"mads_fair", dir:"down" }, { wait:300 },
    { card:"spent", title:"Mads's card" },
    "Mads: It's a practice card. It's spent. Doesn't do anything any more. Don't tell people I'm giving you rubbish.",
    "Wren: What was it?",
    "Mads: A finch. Bad-tempered. I was about your age, and I—",
    { sets:"b1_card" },
    { text:"b1_pro_attack" }
  ],
  // P3: the bell and the attack
  b1_pro_attack: [
    { music:"none", fade:0.05 }, { fx:"shake", ms:300 },
    { sets:"b1_alarm" }, { wait:900 },
    { face:"folk_fair1", dir:"right" }, { face:"folk_fair2", dir:"right" }, { face:"folk_fair3", dir:"right" }, { face:"keeper_fair", dir:"right" }, { face:"fiddler", dir:"right" },
    { pose:"mads_fair", as:"" }, { face:"mads_fair", dir:"right" }, { move:"bea_small", to:[70,62], speed:3 },
    { cam:"#square:4,0", speed:7 }, { tint:"#ff8a3a", a:0.14, ms:900 },
    "It's like the sun coming up. But the sun went down an hour ago.",
    { sets:"b1_bell" }, { music:"map", fade:0.6 }, { move:"dad_fair", to:[65,61], speed:3, nowait:true }, { tint:"none", ms:600, nowait:true },
    ...[[1, 92, 66], [2, 99, 66], [3, 94, 67], [4, 103, 66], [5, 88, 66], [6, 107, 66]].map(([i, x, y]) => ({ move:"hound_p" + i, to:[x, y], speed:3.6 + i * 0.2, nowait:true, offcam:true })),   // seen again on the ford
    { wait:900 },
    { fx:"fadeout", ms:350 }, { cam:"#east_gate", speed:90 }, { fx:"fadein", ms:350 }, { fx:"shake", ms:500 }, { wait:500 }, { fx:"shake", ms:700 },
    { sets:"b1_gate_down" }, { fx:"puff", at:"#east_gate:0,-1", ms:700 }, { wait:400 },
    { move:"stag_walk", path:["#east_gate", "#east_gate_lane"], speed:1.5, nowait:true }, { cam:"stag_walk", speed:3 },
    { fx:"fadeout", ms:350 }, { move:"stag_walk", to:"#ford_east", speed:90 }, { cam:"#ford_mid:-4,-1", speed:90 }, { fx:"fadein", ms:350 },
    { move:"stag_walk", path:["#ford_mid", "#ford_west", "#square:2,0", "#square:0,-1"], speed:2.2, nowait:true }, { cam:"stag_walk", speed:4 },
    { sets:["b1_stag_in", "b1_posts"] }, { cam:"#square:-3,-1", speed:5 },
    { move:"hob_fair", to:[72,62], speed:4.5, nowait:true },
    "Hob: Crowned! Ilse! Mads! On me!",
    { move:"ilse_fair", to:[73,61], speed:4.5, nowait:true }, { move:"mads_fair", to:[71,62], speed:4.5 }, { wait:300 },
    { face:"mads_fair", dir:"left" },
    "Mads: Find your dad.",
    { face:"mads_fair", dir:"right" }, { face:"hob_fair", dir:"right" }, { face:"ilse_fair", dir:"right" },
    { pose:["hob_fair", "ilse_fair", "mads_fair"], as:"hold" }, { fx:"flare", on:["hob_fair", "ilse_fair", "mads_fair"], ms:800 },
    { sets:"b1_wild" }, { fx:"rise", on:"hob_wild", ms:1200 }, { fx:"shake", ms:400 },
    "The Stag stops. Somebody behind the stalls cheers.",   // draft
    { wait:500 }, { fx:"flash", ms:500 }, { fx:"shake", ms:800 }, { fx:"smoke", on:"hob_wild", ms:700 },
    { sets:["b1_wild_gone", "b1_hob_down"] }, { wait:700 },
    { move:"ilse_fair", to:[73,62], speed:4 }, { face:"ilse_fair", dir:"left" },
    "Ilse: Hob! Hob, get up!",
    "Ilse: Hob!",
    { face:"ilse_fair", dir:"right" }, { fx:"flash", ms:500 }, { fx:"shake", ms:800 },
    { sets:"b1_ilse_down" }, { wait:700 },
    { pose:"mads_fair", as:"" }, { move:"mads_fair", path:[[71,61],[70,60],"#porch_west:1,0"], speed:1.6, nowait:true }, { move:"stag_sq", to:[74,61], speed:1, nowait:true },
    { wait:1500 }, { face:"mads_fair", dir:"right" }, { wait:500 },
    { fx:"shake", ms:900 }, { fx:"puff", at:"#porch_west:1,0", ms:600, nowait:true }, { sfx:"crash" },
    { sets:"b1_mads_down" },
    "Mads: Agh!",
    { move:"stag_sq", path:["#square:1,-1", "#ford_west", "#ford_east", "#east_bank:10,0"], speed:1.3, nowait:true },
    { text:"b1_pro_dadgo" }
  ],
  // P4: Dad
  b1_pro_dadgo: [
    { cam:"wren", speed:7 }, { move:"wren", to:[68,63], speed:3 }, { face:"wren", dir:"left" },
    "Dad: Wren! Wren!",
    { move:"dad_fair", path:[[65,62],[68,62]], speed:4 }, { face:"dad_fair", dir:"down" }, { face:"wren", dir:"up" },
    { pose:"dad_fair", as:"kneel" }, { wait:400 }, { face:"wren", dir:"down" }, { wait:350 }, { face:"wren", dir:"up" }, { wait:250 },
    "Dad: Take Bea home. Up the mill alley. Hold her hand and don't let go of it. Doesn't matter what you see.",
    "Wren: Where are you going?",
    "Dad: Look after your sister. Go on, love. Now.",
    { pose:"dad_fair", as:"" }, { move:"dad_fair", path:[[69,62],[70,60]], speed:4.5 },
    { sets:"b1_dad_gone" }, { wait:500 },
    "Bea pulls at your hand."   // draft
  ],
  // P5: the way home
  b1_pro_wait: ["Bea can't keep up. You go back for her."],
  b1_pro_alley: ["The thatch has caught on both sides. Bits of it are coming down in the road."],
  b1_pro_road: ["The gatehouse roof is down across the road, burning."],   // draft
  b1_pro_knock: ["You knock. Someone is crying behind the door.", "The crying stops. Nobody comes."],   // draft from the sheet
  b1_hound_yard: ["A cinder hound at the end of the yard. It turns its head and shows you its teeth.", "There's no way out down here. You back away."],   // draft
  b1_pro_gate_down: ["The east gate, flat on the road. Something walked in over it."],   // draft
  b1_pro_hob_down: ["Hob. His hat's still on. He doesn't move."],   // draft
  b1_pro_ilse_down: ["Ilse is lying next to Hob. You can't look."],   // draft
  b1_pro_mads_beam: ["Mads is under the beam. Dad's there. Dad said go home."],   // draft
  b1_pro_dad_beam: ["Dad has the beam in both hands. He doesn't see you. He told you to go."],   // draft
  b1_pro_shoe: [
    "Bea has lost a shoe. She didn't say until now.",
    "Bea: Is Dad coming?",
    "Wren: Mind the step."
  ],
  b1_pro_milldoor: ["Smoke is rolling out under the mill door.", "You thought as far as the mill. You didn't think any further.", { text:"b1_pro_reeds" }],
  b1_pro_carriers: ["They don't stop. They've carried him all the way from the square."],   // draft
  b1_pro_mads_door: ["Mads: Don't look at the leg. Look at the tablecloth. It's Hattie's best."],   // draft
  b1_pro_scorch: ["The hedge is burned black where it came through."],   // draft
  // P6: the reeds
  b1_pro_reeds: [
    { sets:"b1_reeds" },
    { move:"wren", path:[[74.6,43.7],[74.6,40],[75,38]], speed:2.4, through:true }, { face:"wren", dir:"down" }, { wait:400 },
    { pose:["wren", "bea_small"], as:"sit" },
    "You put your coat round the both of you.",   // draft
    "The card is still in your hand. You've bent it.",
    { tint:"#ff6a20", a:0.2, ms:2600 },
    { fx:"sparks", at:[82,44], ms:2600, nowait:true }, { sfx:"crash" }, { fx:"shake", ms:500 }, { wait:1200 },
    "Bea: Was that the hall?",
    "Wren: I don't think so.",
    "Bea cries until she gets hiccups.",   // draft
    "Bea: Hic.", { wait:700 }, "Bea: Hic.",
    "Then she's asleep against you, with her hand wound in your sleeve.",   // draft
    "You count the turns of the mill wheel. You get to four hundred and lose your place, and start again.",
    { tint:"#b0281a", a:0.26, ms:3200 }, { tint:"#5a6078", a:0.3, ms:3200 },
    { sets:"b1_hid" }, { tint:"#7a8098", a:0.2, ms:2200 },
    { text:"b1_pro_dawn" }
  ],
  // P7: dawn, the Stag
  b1_pro_dawn: [
    "By the time the sky goes grey you can't feel your feet. The smoke has stopped coming from under the mill door.",
    "Twenty steps. There's a stove in there and dry stockings.",
    "Wren: Bea. We're going in.",
    "Bea: I'm not asleep.",
    { pose:["wren", "bea_small"], as:"" },
    { move:"wren", path:[[74.6,40],[74.6,43.7],[78.6,43.7],[79,44]], speed:3, through:true }, { face:"wren", dir:"left" },
    { sets:"b1_hm1" }, { fx:"puff", at:[77,45], ms:500 }, { wait:500 },
    { sets:"b1_hm2" }, { wait:400 },
    { sets:"b1_hm3" }, { wait:400 },
    { face:"hound_m1", dir:"right" }, { face:"hound_m2", dir:"right" }, { face:"hound_m3", dir:"right" }, { wait:500 },
    "You can feel it on the back of your neck before you turn round. Like the bread oven when Dad opens it and you're standing too close.",
    { sets:"b1_stag_gap" }, { music:"map", fade:0.8 }, { face:"wren", dir:"right" }, { wait:900 },
    { fx:"puff", at:[86,48], ms:600, nowait:true }, { move:"stag_mill", to:[86,46], speed:60 }, { fx:"shake", ms:260 }, { sets:"b1_hedge_burnt" }, { fx:"puff", at:[86,46], ms:600, nowait:true }, { wait:500 },
    { move:"stag_mill", path:[[84,46],[83,46]], speed:1.2 }, { face:"stag_mill", dir:"left" },
    { move:"bea_small", to:[78,44], speed:3 }, { face:"bea_small", dir:"right" },
    "There's the pond. You think about the pond. You couldn't carry her that fast.",
    { pose:"wren", as:"hold" },
    "Wren: Go away.",
    { move:"stag_mill", path:[[82,46]], speed:0.7 },
    { card:"curl" },
    "It lowers its head until all you can see is fire.",
    "You can't win this. Keep your eyes open. If you shut them, you'll run.",
    { battle:"stag_mill" }
  ],
  // P8: Seraphine (after the battle, win or lose)
  b1_pro_sera_in: [
    { pose:"wren", as:"hold" }, { face:"wren", dir:"right" },
    "It breathes out. The hair on your arms goes. You're still here. It lifts one foot.",
    { music:"none", fade:0.05 },
    { tint:"#3aa86a", a:0.26, ms:1800, shimmer:true }, { tint:"#f0c860", a:0.3, ms:1800, shimmer:true },
    { music:"seraphine", fade:1.2 },
    { sets:"b1_sera" }, { move:"seraphine", to:[69,46], speed:60, offcam:true }, { move:"seraphine", path:[[74,46]], speed:2.6 },
    { move:"seraphine", path:[[80,46],[80,45]], speed:2.6 }, { face:"seraphine", dir:"right" },
    { fx:"flare", on:["seraphine"], ms:700 }, { wait:400 },
    { fx:"smoke", on:"stag_mill", ms:1500 }, { wait:500 },
    { fx:"smoke", on:"hound_m1", ms:800 }, { wait:450 }, { fx:"smoke", on:"hound_m2", ms:800 }, { wait:450 }, { fx:"smoke", on:"hound_m3", ms:800 }, { wait:700 },
    { sets:"b1_stag_gone" }, { fx:"flash", ms:700 }, { wait:1000 },
    { tint:"none", ms:2500, nowait:true }, { wait:1400 },
    { face:"seraphine", dir:"left" }, { move:"seraphine", to:[80,44], speed:1.2 }, { face:"seraphine", dir:"left" }, { pose:"seraphine", as:"kneel" },
    "Seraphine: Did you stand in front of her the whole time?",
    "You nod.",   // draft
    "Seraphine: Good. You can put your arms down now. It's over.",
    { wait:1100 },
    "Your arms don't move. She takes your wrists and brings them down, one and then the other, and holds on until they stop shaking.",   // draft
    { pose:"wren", as:"" }, { wait:600 },
    "Seraphine: I've seen grown hunters run from less than that. What's your name?",
    "Wren: Wren. Calder. That's Bea. She's lost her shoe.",
    "Seraphine: Wren Calder. Hello, Bea.",
    "Bea: Are you a real one?",
    "Seraphine laughs, as if it surprised her.",   // draft
    { pose:"seraphine", as:"" },
    { text:"b1_pro_home" }
  ],
  // P9: Dad and Mads
  b1_pro_home: [
    "Dad: Wren! Bea!",
    { sets:"b1_dad_back" }, { move:"dad_dawn", path:[[79,46],[79,45]], speed:4 }, { face:"dad_dawn", dir:"up" }, { face:"wren", dir:"down" },
    { pose:"dad_dawn", as:"hug" }, { wait:1300 },
    "It hurts, and he smells of smoke, and you find that now you're crying.",
    { sets:"b1_carry" },
    { move:"carrier_a", to:[70,47], speed:60, offcam:true }, { move:"mads_door", to:[71,47], speed:60, offcam:true }, { move:"carrier_b", to:[69,47], speed:60, offcam:true },
    { move:"carrier_a", path:[[80,46],[80,45]], speed:2.4, nowait:true }, { move:"mads_door", to:[78,46], speed:2.4, nowait:true }, { move:"carrier_b", to:[77,47], speed:2.4, nowait:true }, { wait:1000 },
    "Mads: If you hit one more rut you can put the bloody door down and I'll walk.",
    { pose:"dad_dawn", as:"" }, { face:"wren", dir:"down" }, { wait:400 },
    { card:"burnt", title:"Mads's card" },
    { fx:"fadeout", ms:1600 },
    { sets:"b1_pro_done" },
    { warp:{ map:"house", x:5, y:6, dir:"up" } },
    { chapter:"Chapter 1", title:"Spring" },
    { fx:"fadein", ms:1400 },
    "Ten years later.",
    "Morning at Calder Mill. The wheel's turning, the sluice is sticking, and there's flour in everything."
  ],

  /* ---- Chapter 1: Spring ---- */
  b1_sign_tin: [
    "A tin on the shelf, with nine cards in it. And one more, worn soft at the corners, that doesn't do anything.",
    "Mads has sent a card every year on the night of the fire, each with a note from wherever he was.",
    "This year's note: \"Off a wild in the Saltmere canals. It bites. M.\""
  ],
  b1_bea_ch1: ["Bea is doing the mill's accounts at the kitchen table.", "Bea: Dad's sums are wrong again. Don't tell him. I'll fix them."],
  b1_bea_ch1b: ["Bea doesn't look up from the accounts, which is how you know she's listening."],
  // Chapter 1 restaged (v0.116, story/book1/scenes/01-spring.md). Lines marked // sheet are Story's draft wording from the sheet;
  // the rest are Game Dev drafts. Story's b1_ch1_dad is no longer used (its beats are spread over the keys below).
  b1_ch1_wake: [   // P1: Wren by the shelf, looking up at the tin
    { move:"wren", path:[[7,6],[7,2],[6,2]], speed:2.6 }, { face:"wren", dir:"up" },
    { cam:[6,1], speed:4 }, { wait:1400 }, { cam:"wren", speed:4 },
    "The tin's where it always is. Dad's at the stones. Bea's at the accounts."
  ],
  b1_ch1_tin: [ { text:"b1_sign_tin" }, { card:"spent", title:"The tenth card" } ],   // Story's tin lines, then the spent card itself
  b1_hearth: ["Porridge in the pot, gone solid. Dad made it at five and forgot it at five past."],                   // sheet
  b1_cabinet: ["Dad's good shirt, ironed, folded, never worn. And Mum's shawl, which nobody takes out."],           // sheet
  b1_door_mill_early: ["Dad'll want you on the sacks first."],                                                        // sheet
  b1_ch1_work: ["Dad: Sluice is sticking again. Hand me the pole."],                                                 // sheet
  b1_ch1_dad_nod: ["Dad nods at the work still waiting, and goes on with his."],
  b1_stones_early: ["The stones are turning over empty. Dad'll say what wants doing."],
  b1_grain_early: ["Grain for the hopper. Dad'll say when."],
  b1_work_grain: ["You get a sack of grain up onto your shoulder."],
  b1_grain_held: ["One sack at a time. Dad's rule."],
  b1_grain_done: ["Enough grain up for the morning."],
  b1_hopper_empty: ["The hopper's nearly empty. The grain sacks are stacked by the wall."],
  b1_work_hopper: [ { fx:"puff", at:[9,3] }, "Grain into the hopper. It goes down with a hiss like rain." ],          // sheet
  b1_hopper_done: ["The hopper's full. The stones grind on."],
  b1_work_sacks: [ { pose:"wren", as:"work" }, { wait:700 }, { pose:"wren", as:"" },
    "Three full sacks. You tie them off the way Dad taught you: two turns and a hitch." ],                            // sheet
  b1_chute_done: ["The sacks are tied. Flour settles on everything anyway."],
  b1_sluice_early: ["The sluice gate, stuck halfway again. Dad'll want it done."],
  b1_ch1_sluice: [   // P2: Wren leans on the pole; the gate lifts, the race runs faster, the wheel picks up; Dad follows with the oil can
    { face:"wren", dir:"@sluice" }, { pose:"wren", as:"lean" }, { fx:"shake", ms:350 }, { wait:600 },
    { sets:"b1_job_sluice" }, { pose:"wren", as:"" }, { fx:"puff", at:[81,38] },
    "The gate sticks, then gives. The wheel picks up.",                                                              // sheet (b1_work_sluice)
    { sets:"b1_dad_out" }, { move:"dad_out", path:[[74.6,43.7],[74.6,39.4],[80,39]], through:true, speed:2.6 }, { face:"dad_out", dir:"right" }, { sets:"b1_dad_oiling" }
  ],
  b1_sluice_done: ["The race is running fast and clear under the gate."],
  b1_dad_oil: ["Dad's working oil into the gate's hinge, a drop at a time, the way he always does. He doesn't look up."],
  b1_dad_work_done: ["Dad: That's it."],                                                                             // sheet
  b1_ch1_tilly: [   // P3: Dad comes back in; the door bangs; Tilly; the held silence; Bea's pen stops; "Eat first."
    { sets:"b1_dad_in" }, { move:"dad_walk", path:[[5,7],[7,7],[7,5],[8,5],[8,4]], speed:2.2 }, { face:"dad_walk", dir:"right" },
    { text:"b1_dad_work_done" }, { pose:"dad_walk", as:"work" }, { wait:900 },
    { sfx:"door-bang" }, { sets:"b1_tilly_in" }, { move:"tilly_run", path:[[4,7],[4,6],[5,5]], speed:5.5 }, { fx:"puff", at:[5,5] }, { face:"tilly_run", dir:"@wren" },
    "Tilly: It's up! The notice! At the hall! The trials!",                                                          // sheet
    { face:"wren", dir:"@dad_walk" }, { wait:1800 }, { pose:"dad_walk", as:"" }, { wait:900 },
    { pose:"bea", as:"" }, { wait:500 }, { text:"b1_bea_ch1b" },
    "Dad: Eat first.",                                                                                               // sheet
    "Dad: Then the baker's flour on your way in. She'll want it before noon.",                                       // sheet
    { fx:"puff", at:"tilly_run" }, { text:"b1_tilly_house" },
    { sets:"b1_tilly_done" }
  ],
  b1_hearth_eat: ["You eat the porridge standing up. Dad watches you do it and doesn't say sit down."],               // sheet
  b1_hearth_after: ["The pot's scraped clean. Nobody's mentioned it."],
  b1_dad_eat: ["Dad: Eat."],                                                                                         // sheet
  b1_door_mill_flour: ["The baker's flour is tied off by the chute. It won't walk there on its own."],
  b1_take_flour: ["The baker's two sacks, tied off and waiting. You get them up on your shoulders."],
  b1_washer_flour: ["Calder flour, is it? Mind you don't drop it in my rinse."],                                     // sheet
  b1_carter_flour: ["Carter: Mind the wheel, I'll not stop for flour."],                                             // sheet
  b1_ch1_baker: [ { sets:"b1_flour" }, { text:"b1_baker_flour" }, { when:"b1_ate", text:"b1_baker_ate" }, { unless:"b1_ate", text:"b1_baker_noeat" } ],
  b1_baker_ate: ["Baker: You've had breakfast, at least? Your father would've made you."],                           // sheet
  b1_baker_noeat: ["Baker: You look like you've not eaten. Your father will hear about that."],                     // sheet
  b1_tilly_house: ["Tilly: Four places this year! Teo said! Are you going? You're going. Everyone knows you're going."],
  b1_dad_flour: ["Dad: Flour won't carry itself."],
  b1_baker_early: ["Baker: No flour yet? Then there's no bread yet. Tell your father."],
  b1_baker_flour: [
    "You hand over the sacks.",
    "Baker: Calder flour, and only two minutes late. Your father must be ill.",
    "Baker: Off to the hall, are you? Everyone's off to the hall. Go on."
  ],
  b1_baker_after: ["Baker: Bread at noon. Go and sign your name before Teo runs out of ink."],

  /* ---- Chapter 2: The Notice Board ---- */
  b1_sign_tally: [
    "Chalked on the hall wall, in Hesk's square hand: a tally of wild sightings since the thaw.",
    "Thirty-one. Last spring, by now, it was nine."
  ],
  b1_sign_landing: ["The river landing. The barge from Hollin's Cross ties up here, when it comes."],
  b1_hall_first: ["The branch hall smells of ink, wet coats and the stove.", "There's a queue at Teo's desk. You join it."],
  b1_teo_sign: [
    "Teo: Name?",
    "Teo: Wren Calder. Right.",
    "He writes it slowly, the way people write when they're worried about spelling.",
    "Teo: I've failed twice, did you know? Third time lucky. That's what they say. Somebody says it.",
    "Teo: Day one is out past the wall. Read the notice; Hattie will shout it all again anyway."
  ],
  b1_teo_after_sign: ["Teo: Your name's on the list. I checked it twice. Three times."],
  b1_teo_ch5: ["Teo: Eight back with a binding. I wasn't one of them. Next year."],
  b1_teo_ch7: ["Teo: I'm keeping the bracket. Somebody has to, and I've got the neatest hand."],
  b1_teo_after: ["Teo: Tin. You. I wrote it in the ledger myself."],
  b1_notice: [
    "BRINDLE FORD LICENSING TRIALS",
    "Four Tin places this year.",
    "Day one: the bound-wild test. Days two and three: the bracket.",
    "The examiner will be a Gold hunter. Name to follow."
  ],
  b1_sowerby: [
    "Sowerby: Calder's child. You've got Orrin's cards in that tin of yours, I hear.",
    "Sowerby: I'll give you forty for the nine. It's too low.",
    "He doesn't raise it."
  ],
  b1_sowerby_again: ["Sowerby: Forty. Still too low. Still the offer."],
  b1_sowerby_after: ["Sowerby: Bought a whole deck tonight, I did. Academy cards. Don't ask me who from."],
  b1_jessa_hall: [
    "Jessa Tanner is already signed up. She's leaning on the wall by the stove like she owns it.",
    "Jessa: Thought you'd be in yesterday. Thought you'd camp on the step.",
    "Jessa: Practice tomorrow? The meadow below your mill. I'll bring two of the hall's decks.",
    "Jessa: Bring your tin."
  ],
  b1_jessa_hall_again: ["Jessa: Tomorrow. Meadow. Don't be late."],
  // Ch 2, restaged (v0.118). Words are Story's from story/data/book1.js where they existed (moved here so steps fit between lines);
  // b1_well, b1_queue_hopeful, b1_notice_after, b1_sowerby_case and b1_goat are drafts from the scene sheet.
  b1_ch2_hattie: [
    { cam:"hattie_steps", speed:7 }, { face:"hattie_steps", dir:"right" },
    "Hattie: WHO left the east gate open?",
    { freeze:true }, { wait:600 },
    { sets:"b1_goat" }, { cam:"#square:5,-1", speed:8 }, { move:"goat_ch2", path:[[79,63],[77,61],[77,59]], speed:2.4, nowait:true },
    "A goat trots across the square as if it owns the place.",   // draft (designer 2026-12-28: no long silent moves)
    { wait:300 },
    { cam:"hattie_steps", speed:9 },
    "Hattie: Was it the goat? If it was the goat, I'll know.",
    { sfx:"door-bang" }, { wait:500 },
    { freeze:false }, { cam:"wren", speed:14 },
    { face:"hattie_steps", dir:"@wren" },
    "Hattie: Calder. Notice is up. Don't block my door.",
    { move:"hattie_steps", to:[71,58], speed:2.6 }, { sets:"b1_hattie_in" }
  ],
  b1_goat: ["The goat looks at you as if it knows exactly who left the gate open."],
  b1_well: ["The well. Scratched into the rim, years ago: an H with a short row of marks under it, and an I with a much longer row."],
  b1_ch2_hesk: [ { face:"hesk", dir:"up" }, { pose:"hesk", as:"work" }, { sfx:"chalk" }, { wait:700 }, { pose:"hesk", as:"" }, { face:"hesk", dir:"@wren" }, { text:"b1_hesk_ch2" } ],
  b1_ch2_tally: [ { show:"tally", n:[ { when:"b1_ch7", n:36 }, { when:"b1_ch5", n:34 }, { n:31 } ], was:9 }, { text:"b1_sign_tally" } ],
  b1_ch2_hall: [
    { text:"b1_hall_first" },
    { move:"wren", path:[[5,7], [3,7]], speed:2.6 }, { face:"wren", dir:"up" },
    { pose:"teo", as:"work" }, { sfx:"pen-scratch" }, { wait:500 }, { sfx:"pen-scratch" }, { wait:500 }, { pose:"teo", as:"" },
    { move:"hope_q1", path:[[5,4], [5,8], [6,8]], speed:2.4, nowait:true }, { wait:900 },
    { move:"hope_q2", to:[3,4], speed:2, nowait:true }, { move:"hope_q3", to:[3,5], speed:2, nowait:true }, { move:"wren", to:[3,6], speed:2 }, { sets:"b1_q1" },
    { face:"hope_q3", dir:"down" },
    "Hopeful: Do you think they'll take farm kids? My mum says they'll take anyone who can hold a card. My mum's never held a card.",
    { face:"hope_q3", dir:"up" },
    { pose:"teo", as:"work" }, { sfx:"pen-scratch" }, { wait:450 }, { sfx:"pen-scratch" }, { wait:450 }, { pose:"teo", as:"" },
    { move:"hope_q2", path:[[5,4], [5,8], [6,8]], speed:2.4, nowait:true }, { wait:900 },
    { move:"hope_q3", to:[3,4], speed:2, nowait:true }, { move:"wren", to:[3,5], speed:2 }, { sets:"b1_q2" },
    { pose:"teo", as:"work" }, { sfx:"pen-scratch" }, { wait:450 }, { sfx:"pen-scratch" }, { wait:450 }, { pose:"teo", as:"" },
    { move:"hope_q3", path:[[5,4], [5,8], [6,8]], speed:2.6, nowait:true }, { wait:700 },
    { move:"wren", to:[3,4], speed:2 }, { face:"wren", dir:"up" }, { sets:"b1_q3" }
  ],
  b1_queue_hopeful: ["Hopeful: Do you think they'll take farm kids? My mum says they'll take anyone who can hold a card. My mum's never held a card."],
  b1_ch2_teo: [
    "Teo: Name?",
    "Teo: Wren Calder. I know. I have to ask. It's the rules.",
    { pose:"teo", as:"work" },
    { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:500 },
    { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:240 }, { sfx:"pen-scratch" }, { wait:300 },
    "He writes it slowly, the way people write when they're worried about getting it wrong.",
    { pose:"teo", as:"" },
    "Teo: I've sat the trials twice. Third time lucky, they say. Somebody says it. I'm sure somebody does.",
    "Teo: Day one's out past the wall. It's on the notice. Hattie'll shout it all again anyway."
  ],
  b1_ch2_notice: [ { show:"notice" }, { unless:"b1_ch3", text:"b1_notice_after" } ],
  b1_notice_after: ["Four places. You count the queue behind you without meaning to."],
  b1_ch2_sowerby: [
    { pose:"sowerby", as:"work" },
    "Sowerby: Calder's child. I hear you've a tin of Orrin's cards up at the mill.",
    "Sowerby: Forty for the nine.",
    { pose:"sowerby", as:"" }, { face:"sowerby", dir:"@wren" },
    "Sowerby: It's too low.",
    { pose:"sowerby", as:"work" },
    "He doesn't raise it. He goes back to his loupe."
  ],
  b1_sowerby_case: ["A glass case, locked. Three cards in it, each with a price on a string. None of the prices is under two hundred."],
  b1_ch2_jessa: [
    "Jessa Tanner's already signed. She's leaning by the stove like she pays the rent on it.",
    "Jessa: Thought you'd be in yesterday. Thought you'd have slept on the step.",
    { pose:"jessa_hall", as:"" }, { move:"jessa_hall", to:"@wren", speed:2.2 }, { face:"jessa_hall", dir:"@wren" }, { face:"wren", dir:"@jessa_hall" }, { wait:400 },
    "Jessa: Practice tomorrow? The meadow under your mill. I'll bring two hall decks. Hattie owes me.",
    { move:"jessa_hall", path:[[6,7], [6,8]], speed:2.6 }, { face:"jessa_hall", dir:"down" }, { wait:600 },
    "Jessa: Bring the tin.",
    { sfx:"door-bang", o:{ vel:0.4 } }, { sets:"b1_jessa_met" }
  ],
  b1_ch2_supper: [
    { fx:"fadeout", ms:10 }, { music:"none" },
    { move:"dad", to:[3.5,3.7], speed:60 }, { move:"bea", to:[6.2,3.7], speed:60 }, { face:"dad", dir:"right" }, { face:"bea", dir:"left" }, { pose:["dad", "bea"], as:"sit" },
    { fx:"fadein", ms:700 },
    { move:"wren", path:[[4.8,6], [4.8,4.9]], speed:2.4 }, { face:"wren", dir:"up" }, { pose:"wren", as:"sit" }, { wait:500 },
    "Supper at the mill. Dad asks what the notice said, and you tell him.",
    "Dad: Four places.",
    { pose:"dad", as:"work" }, { wait:900 }, { pose:"dad", as:"sit" }, { wait:1400 },
    "Bea: He means good luck.",
    "Dad: I know what I mean.",
    { face:"bea", dir:"@wren" }, { wait:700 }, { face:"bea", dir:"up" }, { wait:350 }, { face:"bea", dir:"@wren" }, { wait:500 },
    { fx:"fadeout", ms:1200 },
    { pose:["wren", "dad", "bea"], as:"" }, { move:"dad", to:[8,4], speed:60 }, { move:"bea", to:[6,4], speed:60 }, { move:"wren", to:[5,6], speed:60 },
    { chapter:"Chapter 3", title:"Practice" },
    { sets:"b1_ch3" }, { music:"map" },
    { fx:"fadein", ms:1200 },
    "Morning. Jessa will already be down in the river meadow, below the mill."
  ],
  b1_home2: [
    "Supper at the mill. Dad asks what the notice said and you tell him.",
    "Dad: Four places.",
    "That's all he says about it.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 3", title:"Practice" },
    { sets:"b1_ch3" },
    { fx:"fadein", ms:1200 },
    "Morning. Jessa will be waiting in the river meadow, below the mill."
  ],

  /* ---- Chapter 3: Practice ---- */
  b1_jessa_m1: [
    "Jessa: You came. Good. Take this one: it's a hall deck, it's terrible, so's mine.",
    "Jessa: Energy, creatures, attacking. That's all today. Ready?"
  ],
  b1_jessa1_win: ["Jessa: Huh. Beginner's luck.", "Jessa: Again. This time play your own cards."],
  b1_jessa1_lose: ["Jessa: Ha! Don't feel bad. I've had more practice. I've had loads more practice.", "Jessa: Again. This time play your own cards."],
  b1_jessa_m2: [
    "Jessa: Your nine, then. Build round them.",
    "She takes another deck out of her bag. The box is old, and mended.",
    "Jessa: This was my dad's. Earth. Don't go easy because of it."
  ],
  b1_jessa2_end: [
    "Jessa: Not bad. Your Manifest came out at the right time, at least.",
    { sets:"b1_sprite_out" },
    { fx:"shake", ms:400 },
    "Something comes out of the reeds: small, green and very angry. A real wild.",
    "Jessa: Grass sprite! Don't let it get to the race!"
  ],
  b1_jessa_m3: ["Jessa: We'll bind them properly next week. When we're allowed to."],
  b1_sprite: ["The sprite hisses like a kettle."],
  b1_sprite_win: [
    "The sprite bolts back into the reeds.",
    "Jessa: We could've bound that. If we were licensed.",
    "Jessa: That's what the trials are for, I suppose.",
    { sets:"b1_hopefuls" },
    { move:"coll_arrive", to:[87,40], nowait:true, speed:2 }, { move:"ada_arrive", to:[88,40], speed:2 },
    "Two strangers are coming down the north road with packs on their backs.",
    "Coll: Is this the way to the Ford? For the trials? I'm Coll. Barrow. My father drives the wagons on the Toll Road.",
    "Ada: Ada Quill, from Hollin's Cross. Is there an inn? Please say there's an inn.",
    "Jessa: More of them. Four places, and they're coming from three towns.",
    { sets:"b1_ch3_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 4", title:"The Examiner" },
    { sets:"b1_ch4" },
    { warp:{ map:"hearthvale", x:69, y:59, dir:"right" } },
    { fx:"fadein", ms:1200 },
    "Evening. Half the town has gone down to the landing to see which Gold is coming in on the barge."
  ],
  /* Card binders (designer, 2026-12-23): Game Dev drafts for Story. Sowerby's counter, and the binder at the standing stones. */
  b1_sowerby_bind: ["Sowerby: Forty. Still too low. Still my offer.", "Sowerby: Or you've brought essence. Plain stock I'll bind you here. The fancy work's done out at the stones."],
  b1_binder_first: [
    "Binder: Mind the ring. The old energy runs strong between these stones. It's why I work here, and not in some town.",
    "Binder: Bring me what you took off the wilds, and I'll put it into a card I've made by hand. The harder cards, mind. Plain stock's Sowerby's trade."
  ],
  b1_binder_again: ["Binder: Back, are you? Let's see what you've brought."],
  b1_coll_meadow: ["Coll: Nice meadow. We've got nothing like this on the Toll Road. It's all mud."],
  /* Ch 3 restaged (sheet 03): Game Dev drafts, for Story to move into story/data/book1.js. Lines are Story's where they exist. */
  // Ch 2 P7b (sheet 02): words quoted from Story's sheet; staging is Game Dev's.
  b1_ch2_overheard: [
    { freeze:true }, { face:"wren", dir:"left" }, { face:"hesk", dir:"up" }, { face:"washer_tally", dir:"right" }, { face:"carter_tally", dir:"left" },
    { cam:[68,60], speed:7 }, { wait:500 },
    "Carter: That one this morning's, Hesk?",
    "Hesk: Pruett's top field, first light. Sim saw it from the rick.",
    { sfx:"chalk" }, { wait:500 },
    "Washer: Thirty-one. My mother never saw ten in a year, and she's seventy.",
    "Carter: Your mother never saw a lot of things.",
    "Washer: She saw the fire.",
    { wait:900 }, { face:"carter_tally", dir:"down" }, { wait:1500 }, { face:"carter_tally", dir:"left" }, { wait:500 },
    "Carter: Who goes out for them, then? Hattie can't be out in the fields and in that hall both.",
    { face:"hesk", dir:"down" },
    "Hesk: Hollin's Cross sends a hunter when they've one to spare. Last one came in the snow. Gone before the thaw.",
    "Washer: So it's us and the wall.",
    "Hesk: Four Tins by the end of the week. Four's not nothing.",
    "Carter: Four children with a card each.",
    { face:"washer_tally", dir:"up" }, { wait:350 }, { face:"washer_tally", dir:"@wren" }, { wait:400 },
    "Washer: One of them's right behind you.",
    { face:"carter_tally", dir:"@wren" }, { face:"hesk", dir:"@wren" }, { wait:1000 },
    { face:"carter_tally", dir:"down" }, { wait:300 },
    { move:"carter_tally", path:[[69,61], [77,61], [84,66], [104,66]], speed:3.6, nowait:true, offcam:true }, { wait:550 },
    { move:"cart_tally", path:[[70,61], [76,61], [84,67], [103,67]], speed:3.6, nowait:true, offcam:true }, { wait:700 },
    { face:"washer_tally", dir:"@wren" },
    "Washer: Good luck, love. We mean it.",
    { face:"hesk", dir:"up" },
    { move:"washer_tally", path:[[65,63], [56,63], [56,62]], speed:2.6, nowait:true, offcam:true }, { wait:900 },
    { cam:"wren", speed:9 }, { sets:"b1_ch2_heard" }
  ],
  // Ch 3 P0 (sheet 03): words quoted from Story's sheet; Dad's last line is b1_dad_ch3's, said here first.
  b1_ch3_pruett: [
    { freeze:true }, { face:"wren", dir:"right" }, { cam:[78,44], speed:7 }, { wait:600 },
    "Pruett: Four hens Tuesday. Four. Left the feathers on my step like it was paying me for them.",
    "Dad: The fox.",
    "Pruett: The fox. Had my hens since before the fire, that fox. Now it smokes. Sim says its tail smokes.",
    { pose:"dad_pruett", as:"" }, { wait:500 }, { face:"dad_pruett", dir:"down" }, { wait:700 }, { face:"dad_pruett", dir:"right" },
    "Pruett: I wrote to Hollin's Cross for a hunter. They wrote back. Lovely letter. Good paper.",
    "Dad: Hattie's doing what she can.",
    "Pruett: Hattie's one woman with a bad knee and a bell.",
    { face:"pruett", dir:"@wren" }, { wait:700 }, { face:"pruett", dir:"@dad_pruett" }, { wait:300 },
    "Pruett: That's yours sitting the trials? Sim's sitting too. Somebody had better get through.",
    { pose:"dad_pruett", as:"work" }, { wait:1100 }, { pose:"dad_pruett", as:"" }, { wait:500 },
    { move:"pruett", path:[[62,47], [62,55], [65,56]], speed:2.4, nowait:true, offcam:true }, { wait:500 },
    { move:"cart_pruett", path:[[78,46], [62,46], [62,55], [65,55]], speed:2.4, nowait:true, offcam:true }, { wait:900 },
    { face:"dad_pruett", dir:"@wren" }, { wait:400 },
    "Dad: Meadow's wet. Mind your boots.",
    { move:"wren", to:[75,44], speed:2 }, { face:"wren", dir:"right" },
    { move:"dad_pruett", path:[[76,44], [76,43]], speed:1.8 }, { wait:1200 },
    { cam:"wren", speed:9 }, { sets:"b1_pruett_gone" }
  ],
  b1_pruett_cart: ["Pruett: Seed grain for the top field. If the fox leaves me any field."],   // draft (only reachable mid-scene)
  b1_ch3_meadow: [
    { tint:"#e6edf2", a:0.18, ms:0, nowait:true },
    { face:"wren", dir:"@jessa_m1" }, { wait:500 },
    { sets:"b1_ch3_up" }, { fx:"puff", at:[88,38] }, { face:"jessa_m1", dir:"@wren" }, { wait:300 },
    "Jessa: You came.",
    { fx:"toss", from:"jessa_m1", to:"wren" }, { pose:"wren", as:"hold" },
    "Jessa: Here. Hall deck. It's terrible. So's mine, so it's fair.",
    { pose:"wren", as:"" },
    { move:"jessa_m1", to:[88,40], speed:2.4, nowait:true }, { move:"wren", to:[85,40], speed:2.4 },
    { face:"wren", dir:"right" }, { wait:250 }, { face:"jessa_m1", dir:"left" }, { pose:["jessa_m1", "wren"], as:"ready" }, { wait:400 },
    "Jessa: Energy, creatures, attack. That's all today. Nothing clever.",
    { tint:"none", ms:1200, nowait:true },
    { sets:"scene_b1_ch3_meadow" }, { battle:"jessa_m1" }
  ],
  b1_ch3_box: [
    { sets:"scene_b1_ch3_box" },   // this scene ends in a battle, so mark it played now
    { pose:"wren", as:"" },
    { move:"wren", to:[86,40], speed:2.4 }, { face:"wren", dir:"right" }, { face:"jessa_m2", dir:"left" },
    { pose:"jessa_m2", as:"sit" }, { wait:700 },
    { show:"box", title:"An old deck box, mended at one corner with string" },
    "Jessa: Your nine, then. Build round them.",
    { pose:"wren", as:"sit" }, { wait:400 },
    { show:"nine", title:"Mads's tin, open in the grass between you" },
    { wait:1200 },
    "Jessa: My dad's. Earth.",
    { show:"box", open:true, title:"The string comes off" },
    "Jessa: And if you go easy on me because of it, I'll know.",
    { pose:["jessa_m2", "wren"], as:"" }, { move:"wren", to:[85,40], speed:2.4 }, { face:"wren", dir:"right" },
    { pose:["jessa_m2", "wren"], as:"ready" }, { wait:500 },
    { battle:"jessa_m2" }
  ],
  b1_ch3_sprite: [
    { pose:["jessa_m2", "wren"], as:"" }, { sets:"b1_duel2" },   // the duel's flag now: this scene ends in a battle, so its own sets never run
    "Jessa: Not bad. You got your Manifest out at the right time, anyway.",
    { fx:"rustle", at:[85,43] }, { face:"wren", dir:"down" }, { face:"jessa_m3", dir:"down" }, { cam:[85,42], speed:4 }, { wait:300 }, { fx:"rustle", at:[85,43], ms:900 },
    { sets:"b1_sprite_out" }, { fx:"puff", at:[85,42] }, { sfx:"door-bang", o:{ vel:0.4 } },
    { move:"grass_sprite", path:[[85.3,41.5],[85,41.7]], speed:5 },
    "Jessa: Grass sprite! Don't let it get in the mill stream, your dad'll kill us!",
    { move:"wren", to:[84,41.7], speed:5 }, { face:"wren", dir:"right" }, { face:"grass_sprite", dir:"left" }, { pose:"wren", as:"ready" }, { wait:300 }, { cam:"wren", speed:6 },
    { battle:"grass_sprite" }
  ],
  b1_ch3_trials: [
    { pose:"wren", as:"" },
    { cam:[85,42.4], speed:6 }, { move:"grass_sprite", to:[85,43.2], speed:7 }, { sets:"b1_sprite_gone" }, { fx:"rustle", at:[85,43], ms:1100 },
    { cam:"wren", speed:5 }, { face:"wren", dir:"@jessa_m3" },
    "Jessa: We could've bound something off that. If we were licensed.",
    { face:"jessa_m3", dir:"down" }, { pose:"jessa_m3", as:"hand" }, { wait:900 }, { pose:"jessa_m3", as:"" }, { wait:300 },
    "Jessa: Which is what the trials are for, I suppose.",
    { sets:"b1_hopefuls" }, { pose:"coll_arrive", as:"lean" },
    { cam:[87,36], speed:4 },
    { move:"ada_arrive", to:[86,39], speed:1.7, nowait:true }, { move:"coll_arrive", to:[87,39], speed:1.4 },
    { pose:"ada_arrive", as:"sit" }, { pose:"coll_arrive", as:"" }, { face:"wren", dir:"@coll_arrive" }, { face:"jessa_m3", dir:"@coll_arrive" }, { cam:"wren", speed:4 },
    "Coll: Is this the way to the Ford? For the trials? I'm Coll. Barrow. My dad drives wagons on the Toll Road.",
    { pose:"coll_arrive", as:"hand" }, { wait:500 }, { pose:"coll_arrive", as:"wipe" }, { wait:900 }, { pose:"coll_arrive", as:"hand" }, { wait:600 },
    "Ada: Ada Quill. Hollin's Cross. Is there an inn? Please tell me there's an inn.",
    { pose:"coll_arrive", as:"" },
    "Jessa: Three towns, and four places. Brilliant.",
    { move:"jessa_m3", path:[[85,40],[83,40],[81,40]], speed:2.6 }, { sets:"b1_jessa_left" }, { wait:1100 },
    { sets:"b1_ch3_done" },
    { fx:"fadeout", ms:1200 },
    { pose:["ada_arrive", "coll_arrive"], as:"" },
    { chapter:"Chapter 4", title:"The Examiner" },
    { sets:"b1_ch4" },
    { warp:{ map:"hearthvale", x:69, y:59, dir:"right" } },
    { fx:"fadein", ms:1200 },
    "Evening. Half the town has gone down to the landing to see which Gold is on the barge."
  ],
  /* In-battle teaching (a trainer's `teach`: one line each, the first time it happens; src.html teachTick). Story's drafts, sheet 03. */
  b1_teach1_hit: ["Jessa: Block it or take it. Whatever blocks keeps the bruise, too, till something mends it."],
  b1_ada_meadow: ["Ada: An inn. With hot water. That's all I want."],

  /* ---- Chapter 4: The Examiner ---- */
  /* Chapter 4 restaged (v0.141) from sheet 04 on the big Ford. New keys, because story/data/book1.js overrides by key:
     b1_ch4_waiting (P1a), b1_ch4_landing (P1 + P2), b1_ch4_inn (P3), b1_ch4_home (P4). The words are Story's from the sheet. */
  b1_ch4_waiting: [
    { freeze:true }, { cam:[87,60], speed:5 },
    "Fisher: A Gold could clear every wild between here and Hollin's Cross in a week.",
    "Baker: And be gone in a fortnight. They always go.",
    "Fisher: So what's he for, then?",
    { move:"hattie_land", path:[[90,59.4],[86,59.4],[86,61]], speed:2.2 }, { face:"hattie_land", dir:"right" }, { wait:400 },
    "Hattie: He's for picking four. Four who stay.",
    { face:"fisher", dir:"left" }, { face:"baker", dir:"left" }, { wait:500 },
    { face:"hattie_land", dir:"up" }, { cam:[93,49], speed:7 },
    "Hattie: Ten years I've had a wall and a bell, and nobody to send out past either of them.",
    { cam:[87,60], speed:7 },
    { face:"hattie_land", dir:"right" }, { wait:400 },
    "Hattie: Off the edge, you two. You'll be in the river, and I'm not fishing you out.",
    { move:"fisher", to:[87.9,61.2], speed:1.5, nowait:true }, { move:"baker", to:[86.9,61.2], speed:1.5, nowait:true }, { wait:300 },
    { move:"hattie_land", path:[[86,59.4],[90,59.4],[90,60]], speed:2 }, { face:"fisher", dir:"right" }, { face:"baker", dir:"right" },
    { cam:"wren", speed:6 }
  ],
  b1_ch4_landing: [
    { freeze:true }, { move:"hattie_land", to:[90,64], speed:3, nowait:true, offcam:true }, { move:"wren", to:[90,61], speed:3, offcam:true }, { face:"wren", dir:"up" },
    { cam:[94,50], speed:6 }, { wait:700 },
    { cam:"barge_arrive", speed:3, nowait:true },
    { move:"barge_arrive", path:[[95,48],[95,58]], speed:4 },
    { move:"crowd_land0", to:[89.35,60], speed:1.2, nowait:true }, { move:"crowd_land1", to:[86.35,60], speed:1.2, nowait:true }, { move:"crowd_land2", to:[87.35,62], speed:1.2, nowait:true }, { move:"crowd_land3", to:[88.35,63], speed:1.2, nowait:true }, { move:"crowd_land4", to:[86.35,63], speed:1.2, nowait:true }, { move:"crowd_land5", to:[85.35,61], speed:1.2, nowait:true }, { move:"fisher", to:[88.35,61], speed:1.2, nowait:true }, { move:"baker", to:[87.35,61], speed:1.2, nowait:true }, { move:"tilly_land", to:[89.35,62], speed:1.2, nowait:true }, { move:"jessa_land", to:[87.35,64], speed:1.2, nowait:true },
    { cam:[90,59], speed:6, nowait:true },
    "Everyone on the landing shuffles forward to the edge to see.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"barge_arrive", path:[[95.2,62]], speed:3 },
    { sets:"b1_barge_in" }, { fx:"shake", ms:300 }, { face:"wren", dir:"right" }, { wait:200 },
    { cam:[89,61], speed:5 },
    "A man stands up on the deck, leaning on a stick, and steps off onto the landing: two steps, the bad leg, the stick.",   // draft (designer 2026-12-28: no long silent moves) (sheet 04 P2 beat 3)
    { move:"mads_step", path:[[91.6,61.8],[90.6,62.6]], speed:1.8, limp:true },
    "It's Mads. Ten years, and he's home.",
    { move:"mads_step", path:[[89.6,65],[83,65],[82,63]], speed:2.2, limp:true, nowait:true }, { cam:"mads_step", speed:5, nowait:true },
    "He limps up off the landing into the square, and stops.",   // draft (designer 2026-12-28: no long silent moves) (beat 5)
    { wait:300 }, { face:"mads_step", dir:"left" },
    { cam:[68,60], speed:7 },
    "He's looking at the square: the hall built again, the well, the black footings where the houses stood.",   // draft (designer 2026-12-28: no long silent moves)
    { cam:"mads_step", speed:7 }, { face:"mads_step", dir:"down" },
    "Then at the cobbles in front of him, a moment longer. Then he looks away.",   // draft (designer 2026-12-28: no long silent moves) (beat 6)
    { move:"pell_step", path:[[92,63],[90.4,64.6]], speed:2.8 }, { face:"mads_step", dir:"right" },
    "Pell: Which inn has hot water? There is an inn? Somebody nod.",
    "Tilly: Is that the Gold? Is HE the Gold?",
    "Hattie: That one's a hopeful, Tilly, same as the rest. Mads is your examiner.",
    { face:"mads_step", dir:"@wren" }, { face:"wren", dir:"@mads_step" }, { wait:1400 }, { face:"mads_step", dir:"left" },
    "Hattie: Home, all of you!",
    { move:"crowd_land0", path:[[90,65],[96,67],[104,66]], speed:2.2, nowait:true, offcam:true }, { move:"crowd_land1", path:[[84,60],[82,60],[82,58],[82,50]], speed:2.4, nowait:true, offcam:true }, { move:"crowd_land2", path:[[84,63],[80,70],[80,80]], speed:2.2, nowait:true, offcam:true }, { move:"crowd_land3", path:[[90,65],[97,67],[106,66]], speed:2.3, nowait:true, offcam:true }, { move:"crowd_land4", path:[[84,64],[80,71],[80,82]], speed:2, nowait:true, offcam:true }, { move:"crowd_land5", path:[[83,61],[82,61],[82,59],[82,50]], speed:2.2, nowait:true, offcam:true }, { move:"crowd_land6", path:[[81,70],[80,82]], speed:2.4, nowait:true, offcam:true }, { move:"fisher", path:[[89,64],[92,67],[100,66]], speed:2, nowait:true, offcam:true }, { move:"baker", path:[[88,65],[96,67],[108,66]], speed:2.1, nowait:true, offcam:true }, { move:"tilly_land", path:[[86,65],[81,70],[80,82]], speed:3, nowait:true, offcam:true }, { move:"jessa_land", path:[[84,66],[81,70],[80,82]], speed:2.6, nowait:true, offcam:true }, { move:"hattie_land", path:[[86,66],[81,70],[80,82]], speed:1.8, nowait:true, offcam:true }, { move:"pell_step", path:[[88,60.6],[87,60.2]], speed:2, nowait:true, offcam:true },
    { move:"mads_step", path:[[78,62.6]], speed:2.2, limp:true, nowait:true }, { cam:"mads_step", speed:5 }, { sets:"b1_crowd_home" },
    "As the crowd clears, Mads limps off across the square.",   // draft (designer 2026-12-28: no long silent moves) (sheet 04 P5 beat 1)
    { fx:"fadeout", ms:500 }, { move:"mads_step", to:[63,59], speed:60 }, { cam:"mads_step", speed:99 }, { fx:"fadein", ms:500 },
    { face:"mads_step", dir:"up" }, { cam:[62,53], speed:4 },
    "At the corner he stops, and looks up the lane toward the north gate, and the mill beyond it.",   // draft (designer 2026-12-28: no long silent moves) (beat 2)
    { cam:"mads_step", speed:6 }, { face:"mads_step", dir:"right" },
    "Then he turns away, and goes on to the hall.",   // draft (designer 2026-12-28: no long silent moves) (beat 3)
    { cam:"mads_step", speed:6, nowait:true }, { move:"mads_step", path:[[64,60],[70,60],[71,59],[71,58]], speed:3.4, limp:true }, { sfx:"door-creak" }, { sets:"b1_mads_in" }, { wait:400 },
    "He's sleeping at the hall. So nobody can say he favoured anyone.",
    { fx:"fadeout", ms:900 }, { sets:"b1_landed" }, { cam:"wren", speed:99 }, { fx:"fadein", ms:900 }
  ],
  b1_ch4_inn: [
    "Innkeeper: Every bed's taken. There's the cupboard under the stairs, and there's a carter in it.",
    "Pell: I'll pay double.",
    "Innkeeper: Then there's a carter in it at double.",
    { pose:"coll_inn", as:"hand" },
    "Coll: There's floor in our room. It's good floor. I've checked it.",
    { face:"pell_inn", dir:"@coll_inn" }, { wait:600 }, { face:"pell_inn", dir:"down" }, { wait:500 }, { face:"pell_inn", dir:"@coll_inn" }, { wait:500 },
    { pose:"coll_inn", as:"sit" }, { move:"pell_inn", to:[9,4], speed:2.2 }, { face:"pell_inn", dir:"down" }, { wait:400 },
    "Ada: You tore your badges off.",
    "Pell: They came off.",
    "Ada: With a knife. Those threads are cut, not pulled. My father sells cloth.",
    "Pell: Your father must be wonderful at parties.",
    "Coll: I'm Coll. That's Ada. She's nice, really.",
    "Ada: I'm not.",
    { pose:"pell_inn", as:"shuffle" }, { wait:1800 },
    { show:"crest", title:"The back of Pell's deck" },
    "Coll: Is that a real academy deck?",
    "Pell: It's a deck.",
    { pose:"pell_inn", as:"sit" }, { wait:600 },
    "Ada: Twenty-three signed. Four places. Three of us at one table.",
    { face:"pell_inn", dir:"@wren" }, { wait:600 },
    "Pell: Four, if you count the miller's.",
    { face:"coll_inn", dir:"@wren" }, { face:"ada_inn", dir:"@wren" }, { wait:300 }, { pose:"coll_inn", as:"hand" }, { wait:900 }, { pose:"coll_inn", as:"sit" }
  ],
  b1_ch4_home: [
    "Supper. Dad takes a third plate down from the shelf.",   // draft (designer 2026-12-28: no long silent moves) (Story's earlier line, back)
    { move:"dad", path:[[7,2],[5,2]], speed:2.6 }, { face:"dad", dir:"up" }, { wait:400 },
    { move:"dad", path:[[3,2],[3,4]], speed:2.6 }, { face:"dad", dir:"right" }, { sets:"b1_plate" }, { sfx:"cup-down" },
    "He sets it at the end of the table, where nobody sits, and looks at it for a moment.",   // draft (designer 2026-12-28: no long silent moves)
    { sets:"b1_plate_back" }, { move:"dad", path:[[3,2],[5,2]], speed:2.6 }, { face:"dad", dir:"up" }, { wait:400 },
    "Then he puts it back on the shelf.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"dad", path:[[6,2],[6,3]], speed:2.6 }, { face:"dad", dir:"left" },
    "Bea: He's at the hall. Hattie said.",
    "Dad: I know where he is.",
    { wait:900 },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 5", title:"Day One" },
    { sets:"b1_ch5" },
    { fx:"fadein", ms:1200 },
    "Dawn. The hopefuls are gathering in the hall yard."
  ],
  b1_crowd_land6: ["It'll be a Silver, you watch. They never send a real Gold to a town this size."],
  b1_crowd_land7: ["I heard Seraphine Vael herself. My cousin's friend heard it at Hollin's Cross."],
  b1_coll_inn: ["Coll: He's all right. He gave me his pudding. I don't think he meant to, but he did."],
  b1_ada_inn: ["Ada: Pell Varrane. Cindergate academy, till about a month ago. I'd like to know why he left, and he'd like me not to."],
  b1_door_mill_ch4: ["Dad won't have supper till Mads is settled. Go and see the town."],
  b1_watch_inn: ["Watch: Half the hopefuls are at the inn. The other half are being sick behind it."],
  b1_plate: ["A plate, set for supper."],
  b1_barge: ["The Hollin's Cross barge. It smells of river and tar."],
  b1_mads_silent: ["Mads nods to you. That's all. He's keeping away until the trials are done."],
  b1_pell_hotwater: ["Pell: Hot water. Anyone?"],
  b1_pell_inn: [
    "Pell: The water is lukewarm and the bed is a sack. Charming.",
    "Pell: You're one of the locals. The miller's one. Don't look so worried, I'm not going to hurt anyone.",
    "Pell: Much."
  ],
  b1_crowd_land1: ["It's Mads Orrin. I'd know him anywhere. He's gone grey."],
  b1_crowd_land2: ["A Gold, here. For our trials. Think of that."],
  b1_crowd_land3: ["Who's the boy in the red coat?"],
  b1_crowd_land4: ["Ten years. Ten years and not a word, except to the mill."],
  b1_crowd_land5: ["I was at the fair that night. I was there."],
  b1_tilly_land: ["Tilly: I'm going to be a Gold. Like him. Watch me."],
  b1_jessa_land: ["Jessa: So that's the examiner.", "She doesn't say anything else."],
  b1_mads_hall: ["Mads is writing in the hall ledger. He looks up, and then back down. Not yet."],

  /* ---- Chapter 5: Day One. Restaged from sheet 05 on the big Ford; lines quoted from the sheet and Story's #181 data, the rest
     marked "draft". Old keys b1_rules / b1_reed_win / b1_ada_hurt / b1_hattie_back are no longer played. ---- */
  b1_ch5_rules: [
    { move:"wren", to:[71,65], speed:3 }, { face:"wren", dir:"up" }, { move:"hesk", to:[66,61], speed:3, nowait:true },
    "Teo goes down the front line with an armful of hall decks, one for everybody,",   // draft (designer 2026-12-28: no long silent moves)
    { move:"teo_yard", path:[[72,61],[66,61]], speed:4 },
    { pose:["hope_0", "hope_1", "coll_rules", "hope_2", "hope_3", "hope_4"], as:"hand" },
    "then round the back line with a crate of empty glass jars.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"teo_yard", path:[[76,61],[77,61],[77,65],[72,65]], speed:4.5 },
    { pose:["hope_0", "hope_1", "coll_rules", "hope_2", "hope_3", "hope_4"], as:"" }, { face:"wren", dir:"@teo_yard" },
    "Twenty-three hopefuls in the hall yard, every one of them holding the same tired hall deck and an empty glass jar.",
    { move:"teo_yard", path:[[66,65],[65,65],[65,60],[72,60],[72,59]], speed:3.6, nowait:true }, { face:"wren", dir:"up" },
    "The same tired hall decks as every year. You get the one with your element on the lid, because Teo bothered to sort them.",
    "Hattie: Right! Listen, because I'm only shouting this once more.",
    { pose:"hattie_rules", as:"hand" },
    "Hattie: Out past the wall. Find a raging wild, beat it, and draw its essence off into that jar.",
    { pose:"hattie_rules", as:"" },
    "Hattie: Back through the south gate before the dusk bell. Empty jar, no bracket. No exceptions. That means you too, Teo.",
    { move:"teo_yard", to:[73,59], speed:2.4 }, { face:"teo_yard", dir:"down" },
    "Hattie: And nobody kills anything. You beat it, you draw it off, you let it go. If I hear different, you're done here. For good.",
    { wait:1400 },
    "Hattie: South gate's open. Well? Go!",
    { text:"b1_ch5_wall" }
  ],
  // P1b, straight after the rush: the camera runs ahead down the south lane; the town is out on its walls
  b1_ch5_wall: [
    { sfx:"feet-rush" },
    ...[[0,66,62,3.4], [1,68,62,3.2], [2,72,62,3.5], [3,74,62,3.3], [4,76,62,3.6], [5,69,63,3.1], [6,71,63,3.4], [7,75,63,3.2], [8,66,64,3.0], [9,68,64,3.3], [10,70,64,3.5], [11,72,64,3.1]]
      .map(([i, x, y, sp]) => ({ move:"hope_" + i, path:[[x,66],[79 + i % 3,69],[79 + i % 3,82],[84,83],[84,90]], speed:sp, nowait:true, offcam:true })),
    { move:"jessa_rules", path:[[67,66],[80,69],[80,82],[84,83],[84,90]], speed:3.8, nowait:true, offcam:true },
    { move:"ada_rules", path:[[73,66],[81,69],[81,82],[84,83],[84,90]], speed:3.0, nowait:true, offcam:true },
    { move:"coll_rules", path:[[70,66],[80,69],[80.6,71.6],[80,82],[84,83],[84,90]], speed:3.2, nowait:true, offcam:true },
    { move:"pell_rules", path:[[76,66],[80,69],[80,82],[84,83],[84,90]], speed:1.2, nowait:true, offcam:true },
    { sfx:"chalk" }, { wait:500 },
    { cam:[80,70], speed:7 }, { sets:["b1_rush", "b1_doors"] }, { sfx:"door-creak" }, { wait:900 },
    "Washer: Is that another one?",
    "Hesk: Pruett's again, in the night. The fox.",
    { pose:"baker_rush", as:"hand" }, { wait:900 }, { pose:"baker_rush", as:"" },
    "Coll: Thank you! I'll pay you back! I won't, but thank you!",
    { cam:[84,81], speed:6 }, { sfx:"crowd" },
    "From the wall: \"Go on, then!\" \"Bring something back!\" \"Mind Pruett's fox!\"",
    { cam:[88,83], speed:3 }, { wait:1800 },
    { fx:"fadeout", ms:600 }, { move:"wren", to:[83,83], speed:60 }, { cam:"wren", speed:60 }, { fx:"fadein", ms:600 },
    { sets:["b1_rules", "b1_gone"] }, { face:"wren", dir:"down" }
  ],
  // P2: through the gate; Mads above it, looking out over the fields
  b1_ch5_tick: [
    { face:"hattie_gate", dir:"@wren" }, { sfx:"pen-scratch" },
    "Hattie: Calder. Tick.",
    { face:"wren", dir:"up" }, { cam:[90,84], speed:4 }, { wait:2000 }, { cam:"wren", speed:6 }
  ],
  b1_hopeful_back1: ["(draft) Empty. I had it. I had it right there."],
  b1_hopeful_back2: ["(draft) She holds her jar in both hands. It's glowing a faint green, and she won't put it down."],
  b1_washer_rush: ["Washer: Out in my nightdress, at my age. Don't you look."],
  b1_baker_rush: ["Baker: Yesterday's heels. They'll need something in them."],
  b1_door_rush: ["(draft) Go on. Go on, then. Bring something back."],
  b1_wall_folk: ["(draft) Go on, then! Bring something back!"],
  // P3: the wilds (talk and win lines from the sheet's table)
  b1_mouse: ["A harvest mouse the size of a cat. It sits up in the stubble and looks at you as if you're slow."],
  b1_beetle: ["A beetle as big as your fist. Little blue sparks keep running along its shell and going out."],
  b1_hedge: ["Something in the hedge the size of a sheepdog, all quills. A thornback. It doesn't move. It doesn't need to."],
  b1_smoulder: ["An old fox with a coat like banked coals, sitting on Pruett's hayrick. Its tail is smoking."],
  b1_smoulder_hint: ["Sim: Dad's been after that fox since before the fire. It's had every hen we own. Don't go near the rick."],
  b1_ch5_mouse_win: rpgB1Wild("mouse", "wind", away => [
    "The mouse is beaten. The pale glare pours off it into your jar,", { text:away }, "and it streaks off into the stubble, an ordinary mouse.",
    "The jar's cool and restless in your hand, like the dash it made at your ankles." ], [{ move:"mouse", path:[[92,91]], speed:6 }]),
  b1_ch5_beetle_win: rpgB1Wild("beetle", "lightning", away => [
    "The beetle's beaten. Its sparks crackle off into your jar,", { text:away }, "and it trundles away into the furrow, just a beetle.",
    "The jar snaps at your fingers when you pick it up. Like the beetle did." ], [{ move:"beetle", path:[[109,92]], speed:1 }]),
  // P4: the reed sprite, the story's first essence: the glare pours into the jar, the sprite slips back into the water, calm
  b1_ch5_reed_win: rpgB1Wild("reed", "water", away => [
    "The sprite's beaten. The blue glare pours off it into your jar, and it goes still.",
    { text:away }, "Just a reed sprite now, small and tired. It slips back into the water.",
    "The jar's warm in your hand, and you can feel a shape in it: the twist the sprite used to slip your last blow.",
    "That's what Sowerby will bind it into. Your first card that's truly yours.",
    { face:"wren", dir:"left" }, { cam:[90,85], speed:4 }, { wait:1800 }, { cam:"wren", speed:6 } ], [{ move:"reed", path:[[116,94],[117,95]], speed:1.2 }]),
  b1_ch5_thornback_win: rpgB1Wild("thornback", "earth", away => [
    "The thornback's beaten. A slow brown glare seeps off it into your jar,", { text:away }, "and it trundles back under the hedge.",
    "The jar's heavy, heavier than it should be. It sits in your hand the way the thornback sat in the hedge." ], [{ move:"thornback", path:[[55,94],[54,95]], speed:0.8 }]),
  b1_ch5_smoulder_win: rpgB1Wild("smoulder", "fire", away => [
    "Smoulder's beaten. The coal-light pours off it into your jar,", { text:away }, "and an old grey fox drops off the rick and limps away under the hedge.",
    "The jar's too hot to hold for long. Every snap it threw back at you is in there." ], [{ move:"smoulder", path:[[93,104],[95,106]], speed:1.6, limp:true }]),
  // the clock: afternoon, then Hattie's warning bell
  b1_ch5_sun: ["The sun's past the top of the sky. The shadows are starting to lean toward the wall."],
  b1_ch5_bell: [ { sfx:"bell-hand" }, { wait:900 }, "One bell from the town. Hattie's warning. An hour to dusk." ],
  // hopefuls failing, seen not told
  b1_ch5_runner: [
    { move:"hope_runner", path:[[84,85]], speed:5, nowait:true }, { move:"runner_wild", path:[[84,92]], speed:5, nowait:true }, { wait:700 },
    "Hopeful: Don't go in the long grass by the stile! Don't!",
    { move:"runner_wild", path:[[86,93],[89,95]], speed:5 }, { sets:"b1_runner_in" }
  ],
  b1_hopeful_run: ["Hopeful: Don't go in the long grass by the stile! Don't!"],
  b1_ch5_stile: [ { face:"hope_stile", dir:"@wren" }, { text:"b1_hopeful_quit" } ],
  b1_hopeful_quit: [
    "Hopeful: I beat it. I beat it, and the glare came off it, and I didn't get the lid off in time. It just went. Into the air.",
    "There's an empty jar on the step of the stile beside them."
  ],
  b1_ch5_argue: [ { text:"b1_hopeful_argue" } ],
  b1_hopeful_argue: [
    "(draft) Hopeful: I had it first! It was down! I had it down!",
    "(draft) Hopeful: You fell on it. Falling on it isn't beating it.",
    "Both their jars are empty."
  ],
  // P5: Ada at the hedge. The thornback crashes out and back; her deck's in the grass.
  b1_ch5_hedge: [
    { fx:"rustle", at:[57,94] }, { move:"thornback", path:[[58,95],[59,96]], speed:5, through:true }, { fx:"puff", at:[59,96] },
    { move:"thornback", path:[[57,95],[56,94]], speed:5, through:true }, { face:"thornback", dir:"right" },
    { cam:"ada_hurt", speed:5 }, { wait:400 }, { cam:"wren", speed:6, nowait:true },
    { text:"b1_ch5_ada" }
  ],
  b1_ch5_ada: [
    "Ada Quill is sitting in the bottom of the hedge, holding her ankle. Her deck's all over the grass. Something in the hedge got her.",
    "Ada: I'm fine. Go on. You'll lose time.",
    { choose:[
      { label:"Stop and help her.", sets:"b1_helped_ada", then:[
        { move:"wren", to:"@ada_hurt", speed:3 }, { pose:"wren", as:"kneel" }, { wait:1100 },
        "You pick her cards out of the grass, strap the ankle with your scarf, and get her up.",
        { pose:"wren", as:"" },
        { move:"ada_hurt", path:[[60,93],[60,92]], speed:0.7, limp:true, nowait:true }, { move:"wren", path:[[61,93],[61,92]], speed:0.7 },
        "You walk her back to the track, one hop at a time. It takes a long while.",
        "Ada: You didn't have to.",
        "Ada: I won't forget it.",
        { sets:"b1_ada_done" }, ...RPG_B1_SUN ] },
      { label:"Keep going.", then:[
        "Ada: Go. I mean it. I'll manage.",
        { move:"wren", path:[[63,94],[64,93]], speed:2.4 }, { face:"wren", dir:"@ada_hurt" }, { pose:"ada_hurt", as:"hand" }, { wait:1100 },
        "You leave her there. You look back once, and she waves you on.",
        { sets:"b1_ada_done" } ] } ] }
  ],
  b1_ada_track: ["(draft) Ada: Go on. I'll get myself back. I've read the rules; nobody said you had to walk."],
  // P6: the dusk bell at the gate (Jessa through first, then Hattie's count: Story's ask, m-1798063056451-story)
  b1_ch5_back: [
    { face:"hattie_gate", dir:"@wren" }, { face:"wren", dir:"@hattie_gate" }, { pose:"hattie_gate", as:"hold" },
    "Hattie holds your jar up to the light, then looks at you, for longer than you'd like.",
    { pose:"hattie_gate", as:"" },
    "Hattie: That'll do. In.",
    { sfx:"pen-scratch" }, { wait:600 },
    { pose:"hattie_gate", as:"lift" }, { sfx:"bell-hand" }, { sets:"b1_dusk" }, { wait:1200 }, { pose:"hattie_gate", as:"" },
    "The dusk bell starts to ring.",
    { cam:[84,86], speed:6 },
    { move:"jessa_late", path:[[84,94],[84,84],[84,83],[83,83]], speed:5.5 }, { face:"jessa_late", dir:"right" },
    "Jessa comes through as the gate swings shut, soaked and furious, with a jar in her fist that's only just glowing.",
    "Jessa: Don't. Say. Anything.",
    { face:"hattie_gate", dir:"@jessa_late" }, { pose:"hattie_gate", as:"hold" }, { wait:1100 }, { pose:"hattie_gate", as:"" },
    "Hattie: Eight! Eight out of twenty-three! Shut the gates!",
    { sfx:"door-bang" }, { fx:"shake", ms:250 },
    { cam:[86,84], speed:5 }, { pose:"mads_field", as:"" },
    "On the wall above, Mads straightens up off his stick. For the first time all day, he moves.",   // draft (designer 2026-12-28: no long silent moves) (sheet 05 P7 beat 7)
    { move:"mads_field", path:[[86,84],[78,84],[74,84]], speed:1.8, limp:true, nowait:true }, { cam:"mads_field", speed:3, nowait:true },
    "He walks off along the wall walk toward the town, and doesn't look down at any of you.",   // draft (designer 2026-12-28: no long silent moves)
    { sets:"b1_ch5_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 6", title:"The Draw" },
    { fx:"fadein", ms:1200 },
    "The draw is tonight, at the hall."
  ],
  // Chapter 6 P0 (06-the-draw.md): the first binding at Sowerby's counter, then the draw (b1_draw)
  b1_ch6_bind: [
    "Sowerby's cleared his counter. There's a row of blank cards on it, cut and lettered by hand. The eight queue for it, jars in hand.",
    { sfx:"card-reveal" },
    "(draft) Coll goes first. Sowerby uncorks his jar over a blank, and the yellow light runs into it. Coll holds his card up to the lamp.",
    { wait:500 }, { sfx:"charge" },
    ...[["water", "water_deflect"], ["wind", "wind_swift_courier"], ["lightning", "lightning_shock_reflex"], ["earth", "earth_stone_sentry"], ["fire", "fire_backdraft"]]
      .map(([el, card]) => ({ when:"b1_jar_" + el, text:[{ give:card }] })),
    "Sowerby: First one's on the hall. After this, you pay like everybody else.",
    "The card's warm. It hums, very faintly, if you hold it to your ear.",
    { text:"b1_ch6_draw" }
  ],

  /* ---- Chapter 6: The Draw ---- */
  b1_draw: [
    "Eight names on scraps of paper. Hattie drops them into her own hat.",
    "Hattie: Pairs! First out of the hat plays second out. Calder, you're first.",
    "You put your hand in the hat.",
    "You draw Jessa.",
    "Jessa: Don't go easy.",
    { sets:"b1_drawn" }
  ],
  b1_hattie_draw: ["Hattie: Bracket starts at noon. In the square. Don't be late, or I'll play you myself."],
  b1_jessa_draw: ["Jessa: I mean it. Don't go easy."],
  b1_pell_draw: ["Pell: Two hall rats and a wagon boy. And you. Hm."],
  b1_coll_draw: ["Coll: I've got Ada. She's nice. That's worse, somehow."],
  b1_ada_draw: ["Ada: My ankle's fine. Mostly. I'll be fine."],
  b1_hope_draw1: ["I can't believe I got through. My mum's going to cry."],
  b1_hope_draw2: ["I drew the academy boy. Wish me luck. Actually, don't."],
  b1_home6: [
    "You don't sleep.",
    "Dad finds you on the stairs, long after midnight.",
    "Dad: The wheel's sticking on the downstroke. Has been all spring.",
    "Dad: You don't fight it. You find where it catches, and you ease it.",
    "Dad: Then it turns.",
    "He goes back to bed.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 7", title:"Jessa" },
    { sets:"b1_ch7" },
    { fx:"fadein", ms:1200 },
    "Day two. The whole town is in the square."
  ],

  /* ---- Chapter 6 restaged from Story's sheet (story/book1/scenes/06-the-draw.md). Words are the sheet's; "(draft)" lines are mine.
     P1 b1_ch6_draw (chained from b1_ch6_bind) · P2 b1_ch6_jessa (she leaves as Wren reaches her) · P3 night folk · P3b b1_ch6_inn
     · P4 b1_ch6_stairs (the mill's new stairs, one candle). ---- */
  b1_ch6_draw: [
    { pose:"hattie_draw", as:"lift" }, { wait:700 },
    "Hattie takes her hat off her head. Nobody has ever seen her do that.",
    { music:"none" },
    "Eight names on scraps of paper. Hattie drops them into her own hat and gives it a shake.",
    { pose:"hattie_draw", as:"hold" },
    "Hattie: First out of the hat plays the second. Calder, you're first. In you go.",
    { move:"wren", to:[7,5], speed:2.2 }, { face:"wren", dir:"up" }, { pose:"wren", as:"hand" },
    { wait:700 },
    { pose:"wren", as:"" },
    { show:"scrap", n:"J. Tanner", title:"A scrap of paper" },
    "You draw Jessa.",
    { pose:"mads_hall", as:"" }, { cam:[11,5], speed:9 },
    "In the corner, Mads's pen stops. He doesn't look up.",   // draft (sheet 06 P1 beat 6, as narration)
    { pose:"mads_hall", as:"work" },
    "After a moment, it starts again.",   // draft
    { cam:"wren", speed:9, nowait:true },
    { move:"teo", path:[[4,2]], speed:3 }, { face:"teo", dir:"up" }, { pose:"teo", as:"work" }, { sfx:"chalk" }, { sets:"b1_bk1" },
    "Teo chalks it up on the board. Calder v Tanner.",   // draft (beat 7)
    { pose:"teo", as:"" },
    { face:"coll_draw", dir:"@jessa_draw" }, { face:"pell_draw", dir:"@jessa_draw" }, { face:"ada_draw", dir:"@jessa_draw" }, { face:"hope_draw1", dir:"@jessa_draw" }, { face:"hope_draw2", dir:"@jessa_draw" }, { face:"sim_draw", dir:"@jessa_draw" },
    { face:"jessa_draw", dir:"down" }, { wait:700 }, { face:"jessa_draw", dir:"@wren" }, { wait:300 },
    "Jessa: Don't you dare go easy.",
    { move:"wren", to:[7,6], speed:2.2 }, { face:"wren", dir:"up" },
    "The rest of the draw goes quickly.",   // draft (beat 10)
    { face:"hattie_draw", dir:"@coll_draw" }, { move:"coll_draw", to:[6,4], speed:3.4 }, { pose:"coll_draw", as:"hand" }, { wait:300 }, { pose:"coll_draw", as:"" }, { sfx:"chalk" }, { sets:"b1_bk2" },
    "Coll draws Sim Pruett.",   // draft
    { move:"coll_draw", to:[4,5], speed:3.4, nowait:true },
    { face:"hattie_draw", dir:"@pell_draw" }, { move:"pell_draw", to:[8,4], speed:3.4 }, { pose:"pell_draw", as:"hand" }, { wait:300 }, { pose:"pell_draw", as:"" }, { sfx:"chalk" }, { sets:"b1_bk3" },
    "Pell draws Nell Ashby. He doesn't look at the scrap twice.",   // draft
    { move:"pell_draw", to:[9,6], speed:3.4, nowait:true },
    { face:"hattie_draw", dir:"@ada_draw" }, { move:"ada_draw", to:[8,5], speed:2.4, limp:true }, { pose:"ada_draw", as:"hand" }, { wait:300 }, { pose:"ada_draw", as:"" }, { sfx:"chalk" }, { sets:"b1_bk4" },
    "Ada draws Robin Carse.",   // draft
    { move:"ada_draw", to:[10,5], speed:2.4, limp:true, nowait:true },
    { face:"teo", dir:"down" }, { move:"teo", to:[3,2], speed:3 }, { face:"teo", dir:"down" },
    { show:"bracket", rows:[["Calder", "Tanner"], ["Barrow", "Pruett"], ["Varrane", "Ashby"], ["Quill", "Carse"]], title:"The bracket, in Teo's chalk" },
    { pose:"hattie_draw", as:"" }, { face:"hattie_draw", dir:"down" },
    { face:"coll_draw", dir:"@hattie_draw" }, { face:"pell_draw", dir:"up" }, { face:"ada_draw", dir:"left" }, { face:"hope_draw1", dir:"up" }, { face:"hope_draw2", dir:"up" }, { face:"sim_draw", dir:"up" }, { face:"jessa_draw", dir:"up" },
    { text:"b1_hattie_draw" },
    { music:"map" },
    { sets:"b1_drawn" }
  ],
  b1_ch6_jessa: [
    { text:"b1_jessa_draw" },
    { move:"jessa_draw", path:[[5,8],[6,8],[6,9]], speed:3 }, { sfx:"door-creak" },
    { sets:"b1_jessa_out6" }
  ],
  b1_sim_draw: ["Sim: Barrow. The wagon lad. He's quick. I'm not. Never have been."],
  b1_ch6_board: ["Calder v Tanner. Barrow v Pruett. Varrane v Ashby. Quill v Carse. Teo's chalk, very neat."],
  b1_board: ["(draft) The hall's chalkboard. Somebody has written MILK and rubbed it out."],
  b1_night_watch: ["Watch: Can't sleep? Nor can half the town. I've seen more candles tonight than at midwinter."],
  b1_night_fisher: ["Fisher: Jessa Tanner was down here an hour ago. Throwing stones at the river. I didn't ask."],
  b1_night_inn: ["Hob's girl and the miller's. In the first round. Somebody up there's got a nasty sense of humour."],
  b1_ch6_inn: [
    { sfx:"door-creak" }, { wait:600 },
    "Coll: Sim Pruett. I don't know anything about Sim Pruett.",
    "Ada: He counts his charge on his fingers under the table. He thinks nobody sees.",
    "Coll: How do you know that?",
    "Ada: I watched him all afternoon. You were eating.",
    "Coll: Who's Robin Carse, then?",
    "Ada: Robin Carse is my problem. Eat your stew.",
    { face:"coll_inn6", dir:"up" }, { pose:"coll_inn6", as:"hand" }, { wait:500 },
    "Coll: You've got Nell Ashby. She's nice. She lent me a pencil.",
    { pose:"coll_inn6", as:"sit" }, { wait:2200 },
    "Ada: He's been like that since the draw.",
    "Pell: I'm thinking.",
    "Coll: About Nell?",
    "Pell: No.",
    { pose:"pell_inn6", as:"hold" }, { sfx:"cup-down" }, { wait:800 }, { pose:"pell_inn6", as:"sit" },
    { face:"pell_inn6", dir:"@wren" }, { wait:1200 }, { face:"pell_inn6", dir:"down" }, { wait:500 },
    { face:"coll_inn6", dir:"@wren" },
    "Coll: Jessa Tanner. That's rotten luck. Really rotten.",
    { face:"ada_inn6", dir:"@wren" },
    "Ada: Go to bed, Wren. We're all about to."
  ],
  b1_coll_inn6: ["Coll: Ada says I'll beat Sim if I don't rush. I always rush. That's my whole plan."],
  b1_ada_inn6: ["Ada: I'm not worried about Robin. I'm worried about my ankle, and I'm not talking about my ankle."],
  b1_pell_inn6: ["Pell: Not tonight, Calder."],
  b1_stairs: ["(draft) The stairs up to the bedrooms. The third one creaks. Everybody knows which."],
  b1_millwheel: ["(draft) The wheel. It turns whether anyone's watching or not."],
  b1_ch6_stairs_look: ["(draft) One candle, and the wheel turning slowly in the dark."],
  b1_ch6_stairs: [
    { move:"wren", path:[[4,6],[2,6],[1.6,4]], speed:2.8 }, { face:"wren", dir:"down" }, { pose:"wren", as:"sit" },
    "You can't sleep.",
    { tint:"#101830", a:0.3, ms:1400 }, { wait:600 },
    { sfx:"door-creak" }, { wait:400 },
    { sets:"b1_dad_down" }, { move:"dad_night", path:[[2.3,2.4]], speed:2 },
    "A creak on the stairs above you. Dad, in his nightshirt, with a candle.",   // draft (sheet 06 P4 beat 2)
    { move:"dad_night", path:[[2.3,5.2]], speed:1.6 }, { face:"dad_night", dir:"down" }, { pose:"dad_night", as:"sit" }, { wait:500 },
    "Dad: Wheel's slow tonight. Hear it? I had the sluice down at ten.",
    "Dad: Your gran used to say you can tell what kind of day it'll be from the wheel at night. I've never once been able to.",
    "Dad: Hob Tanner taught me to play, you know. Before you were born. Sat right there. He was terrible at it.",
    "Dad: Lost every game, and laughed every time.",
    "Dad: Jessa plays like him. Don't let that fool you. She doesn't laugh when she loses.",
    { wait:900 },
    { pose:"dad_night", as:"work" }, { wait:500 }, { pose:"dad_night", as:"" },
    { move:"dad_night", to:[2.3,4.2], speed:1.4 }, { face:"dad_night", dir:"left" }, { pose:"dad_night", as:"hand" },
    "He gets up slowly, hands on his knees, and puts a hand on your head on the way past.",   // draft (beat 4)
    "Dad: Bed.",
    { pose:"dad_night", as:"" }, { move:"dad_night", to:[2.3,2.2], speed:1.8 }, { sets:"b1_dad_up" },
    "He goes back up. You sit a moment longer.",   // draft (beat 6)
    { pose:"wren", as:"" }, { move:"wren", to:[1.6,2.4], speed:2.4 },
    { tint:"none", ms:400, nowait:true },
    { fx:"fadeout", ms:1200 },
    { warp:{ map:"house", x:5, y:5, dir:"down" } },
    { chapter:"Chapter 7", title:"Jessa" },
    { sets:"b1_ch7" },
    { fx:"fadein", ms:1200 },
    "Day two. The whole town is in the square."
  ],

  /* ---- Chapter 7: Jessa ---- */
  b1_jessa_duel: ["Jessa: My dad's deck. Your Mads's cards. Come on, then."],
  b1_jessa3_win: [
    "Jessa's last creature goes down. The square goes quiet, then loud.",
    "Hattie: Calder goes through!",
    "Jessa is out. No licence this year.",
    { move:"jessa_duel", path:[[71,59],[65,59],[65,61]], speed:3 },
    "She picks up her father's deck and walks off without a word.",
    { choose:[
      { label:"Go after her.", sets:"b1_jessa_follow", then:[ "She's gone down the back lane, toward the Tanners' house." ] },
      { label:"Let her be.", sets:["b1_jessa_letbe", "b1_ch7_done"], then:"b1_jessa_letbe" } ] }
  ],
  b1_jessa_letbe: [
    "You let her go.",
    "Later, she passes you by the bridge and stops.",
    "Jessa: You had his cards. I had my dad's.",
    "Then she walks on.",
    { text:"b1_qf_results" }
  ],
  b1_jessa_home: [
    "The Tanners' kitchen. Jessa is sitting at the table with her father's deck spread out in front of her.",
    "Jessa: Come to say sorry?",
    "Jessa: Don't. You won. You played well. That's the worst part.",
    "Jessa: You had his cards. I had my dad's.",
    { sets:"b1_ch7_done" },
    { text:"b1_qf_results" }
  ],
  b1_jessa_home_again: ["Jessa: Go home, Wren."],
  b1_jessa_cold: ["Jessa looks through you."],
  b1_qf_results: ["Outside, Teo is calling the other results down the street: Pell, Coll and Ada go through."],
  b1_door_tanner: [ { when:"b1_jessa_letbe", text:"b1_door_tanner_letbe" }, { text:"b1_door_tanner_shut" } ],
  b1_door_tanner_shut: ["The Tanners' door. Nobody answers."],
  b1_door_tanner_letbe: ["The Tanners' door. You leave her be."],
  b1_home7: [
    "Dad doesn't ask about Jessa. He puts the kettle on instead, which is the same thing.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 8", title:"The Final" },
    { sets:"b1_ch8" },
    { fx:"fadein", ms:1200 },
    "Day three. The semi-finals, then the final."
  ],
  b1_dad_sq: ["Dad: Go on. Tilly won't stop asking me if you've won yet."],
  b1_tilly_sq: ["Tilly is up on Dad's shoulders, waving a rag on a stick.", "Tilly: WREN! WREN! That's you!"],
  b1_hattie_sq: ["Hattie: Fair play, clean cards, and no shouting from the crowd. That last one's for you, Tilly."],
  b1_crowd_sq1: ["The miller's one! Go on!"],
  b1_crowd_sq2: ["I've got a copper on the academy boy. Don't tell my wife."],
  b1_crowd_sq3: ["Hob's girl, playing Hob's deck. Shame she drew the mill."],
  b1_crowd_sq4: ["Look at Mads. He hasn't moved."],
  b1_crowd_sq5: ["Best trials in years. Best since before the fire."],
  b1_crowd_sq6: ["Mind your elbows, I can't see!"],

  /* ---- Chapter 7 restaged from Story's sheet (story/book1/scenes/07-jessa.md). Words are the sheet's (Story's current lines where
     the sheet says "as now"); "(draft)" lines are mine. ---- */
  b1_mads_porch: ["Mads doesn't take his eyes off the duelling ground. 'Not now, Wren.' It's the first thing he's said to you in ten years."],
  b1_jessa_bench: ["Jessa doesn't look up. She's got the box on her knees and her hands flat on the lid."],
  b1_thatcher_ch7: ["Thatcher: I've known that girl since she could walk. I've known you as long. Go on."],
  b1_netmaker_ch7: ["Netmaker: Don't mind him. He's said the same to her."],
  b1_bench_ch7: ["(draft) Benches carried out of the hall for the ones waiting their turn."],
  b1_coll_qf: ["(draft) Coll: I won! Did you see? I didn't rush. Well. I rushed a bit."],
  b1_ch7_cards: ["(draft) Hob Tanner's cards."],
  b1_ch7_coat: ["(draft) A hunter's coat on a peg, the leather gone stiff."],
  b1_ch7_home_look: ["(draft) The kettle's on."],
  // P1b: two in the crowd (overheard; nobody turns to explain)
  b1_ch7_overheard: [
    { move:"wren", to:"#duel_west:-7,-2", speed:2.4 }, { face:"wren", dir:"right" }, { sets:"b1_hush" },
    { cam:"#duel_west:-5,0", speed:4 },
    "Thatcher: Hob's girl and the miller's. In the first round.",
    { face:"netmaker", dir:"@thatcher" },
    "Netmaker: Hattie drew them out of her own hat. I watched her do it.",
    "Thatcher: I didn't say she didn't.",
    { face:"netmaker", dir:"right" }, { wait:2200 },
    "Thatcher: I put the Tanners' roof back on, after. Nobody asked me to. Nobody paid me.",
    "Netmaker: And Calder carried flour up their lane every week that winter. I know. I saw him.",
    "Thatcher: Nobody's taking sides.",
    { sets:"b1_ch7_heard" }, { fx:"shake", ms:120 },
    "From the crowd, two shouts at once, over each other: \"Go on, the miller's!\" \"Come on, Jessa!\"",
    { face:"thatcher", dir:"@netmaker" }, { face:"netmaker", dir:"@thatcher" }, { wait:900 },
    "Netmaker: Half this square is.",
    "Thatcher: Hob went into the square that night. So did Calder. One of them came home.",
    "Netmaker: That's not Wren's fault.",
    "Thatcher: I know it isn't. I'd just rather it wasn't those two out there.",
    { face:"netmaker", dir:"@wren" }, { wait:700 }, { pose:"netmaker", as:"hand" }, { wait:500 }, { face:"thatcher", dir:"@wren" }, { wait:600 }, { pose:"netmaker", as:"" },
    { face:"thatcher", dir:"right" },
    "Thatcher: Good luck, Wren. I mean that.",
    { face:"netmaker", dir:"right" }, { cam:"wren", speed:5 }
  ],
  // P2: the first duel, watched (plays the first time Wren steps up to the ground; chains into P3)
  b1_ch7_qf2: [
    { move:"wren", to:"#duel_west:0,-3", speed:3 }, { face:"wren", dir:"down" },
    { cam:"#square:-2,0", speed:4 },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Barrow. Pruett. Squared up? Begin.",
    { pose:"hattie_sq", as:"" },
    ...rpgB1Watch("coll7", "sim7", "coll_mon", "sim_mon", 3, true),
    { move:"sim7", to:"@coll7", speed:2.2 }, { face:"coll7", dir:"@sim7" }, { pose:["sim7", "coll7"], as:"hand" }, { wait:1300 }, { pose:["sim7", "coll7"], as:"" },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Barrow goes through!",
    { pose:"hattie_sq", as:"" }, { face:"teo_sq", dir:"right" }, { pose:"teo_sq", as:"work" }, { sfx:"chalk" }, { wait:900 }, { pose:"teo_sq", as:"" }, { face:"teo_sq", dir:"down" },
    { move:"coll7", path:["#duel_west:1,1", "#duel_west:2,3"], speed:2.6, nowait:true }, { move:"sim7", path:["#duel_east:1,2", "#duel_east:3,2"], speed:2.2 },
    { sets:["b1_qf2", "scene_b1_ch7_qf2"] },
    "Hattie: Calder. Tanner. Squared up.",
    { text:"b1_ch7_duel" }
  ],
  // P3: Wren and Jessa (into the battle)
  b1_ch7_duel: [
    { sets:"b1_squared" },
    { move:"wren", to:"#duel_west", speed:2.6 }, { face:"wren", dir:"right" },
    { pose:"jessa_bench", as:"" }, { move:"jessa_bench", path:["#duel_west:3,2", "#duel_east:-1,1", "#duel_east"], speed:2.6 }, { face:"jessa_bench", dir:"left" },
    { pose:"jessa_bench", as:"kneel" }, { wait:600 },
    { show:"box", open:true },
    { pose:"jessa_bench", as:"work" }, { sfx:"card-draw" }, { wait:900 }, { sfx:"card-draw" }, { wait:900 },
    { face:"jessa_bench", dir:"right" }, { sets:"b1_box7" }, { wait:700 }, { face:"jessa_bench", dir:"left" }, { pose:"jessa_bench", as:"" },
    { show:"nine", title:"Mads's nine, out of the tin" },
    { pose:["wren", "jessa_bench"], as:"ready" }, { wait:600 },
    { text:"b1_jessa_duel" },
    { cam:"dad_sq", speed:6 }, { pose:"dad_sq", as:"lift" },
    "At the front of the crowd, Dad lifts a hand.",   // draft (designer 2026-12-28: no long silent moves)
    { cam:"mads_sq7", speed:6 }, { pose:"mads_sq7", as:"lean" },
    "On the hall porch, Mads leans on his stick. He doesn't take his eyes off the two of you.",   // draft (designer 2026-12-28: no long silent moves)
    { cam:"#square:-2,0", speed:7 }, { wait:300 },
    { sets:["b1_jessa_mark", "scene_b1_ch7_duel"] },
    { battle:"jessa_duel" }
  ],
  // P4: Jessa is out (jessa_duel's win)
  b1_ch7_out: [
    { cam:"#square:-2,0", speed:8 }, { pose:"wren", as:"" }, { pose:"jessa_duel", as:"ready" },
    { sets:"b1_m_jessa_mon" }, { wait:500 }, { sfx:"destroy" }, { fx:"smoke", on:"jessa_mon" }, { sets:"b1_m_jessa_mon_x" },
    { music:"none" }, { wait:1600 }, { music:"map" },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Calder goes through!",
    { pose:"hattie_sq", as:"" }, { face:"teo_sq", dir:"right" }, { sfx:"chalk" }, { face:"teo_sq", dir:"down" },
    { pose:"jessa_duel", as:"kneel" },
    "Jessa kneels and picks up her father's cards from the cobbles, one at a time.",   // draft (designer 2026-12-28: no long silent moves)
    ...[1, 2, 3, 4, 5].flatMap(i => [ { pose:"jessa_duel", as:"work" }, { wait:300 + (i % 2) * 150 }, { sets:"b1_jc" + i }, { sfx:"card-draw" }, { pose:"jessa_duel", as:"kneel" }, { wait:200 } ]),
    { face:"jessa_duel", dir:"right" }, { wait:400 }, { sets:"b1_box7_shut" }, { pose:"jessa_duel", as:"work" }, { wait:600 },
    { show:"box", title:"Hob's box, the string tied" },
    "Jessa is out. No licence this year.",
    { pose:"jessa_duel", as:"" }, { face:"jessa_duel", dir:"left" }, { wait:600 },
    // the crowd opens for her on the west side
    { move:"jessa_duel", path:["#duel_west:2,0"], speed:2.4 },
    { move:"crowd_sq5", to:"#duel_west:-3,-0.6", speed:2, nowait:true }, { move:"crowd_sq6", to:"#duel_west:-3.6,1.6", speed:2, nowait:true }, { move:"crowd_sq4", to:"#duel_west:-5,-0.6", speed:2.6 },
    "The crowd opens to let her through. Nobody says anything.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"jessa_duel", path:["#duel_west:-2,1", "#duel_west:-6,1"], speed:3, offcam:true },
    { move:"jessa_duel", path:["#duel_west:-7,2", "#duel_west:-8,3", "#duel_west:-8,8"], speed:2.4, offcam:true, nowait:true },
    { wait:500 },
    { move:"crowd_sq5", to:"#duel_west:-3,0", speed:2.4, nowait:true }, { move:"crowd_sq6", to:"#duel_west:-4,1", speed:2.4, nowait:true }, { move:"crowd_sq4", to:"#duel_west:-5,0", speed:2.4, nowait:true }, { wait:300 },
    { sets:"b1_jessa_gone7" },
    { face:"wren", dir:"@dad_sq" }, { cam:"dad_sq", speed:6 },
    "Across the square, Dad is watching you.",   // draft (designer 2026-12-28: no long silent moves)
    { cam:"wren", speed:6 },
    { choose:[
      { label:"Go after her.", sets:"b1_jessa_follow", then:[ "She's gone down the west lane, toward the Tanners' house." ] },
      { label:"Let her be.", sets:"b1_jessa_letbe", then:[ { text:"b1_ch7_letbe" } ] } ] }
  ],
  // P5a: the Tanners' kitchen
  b1_ch7_tanner: [
    { sfx:"door-creak" }, { move:"wren", to:[3,5], speed:1.6 }, { face:"wren", dir:"up" }, { wait:600 },
    "The Tanners' kitchen. Jessa's at the table with her father's cards laid out in rows in front of her.",
    { face:"jessa_home", dir:"down" }, { wait:500 },
    "Jessa: Come to say sorry?",
    "Jessa: Don't. You won. You played it right. I'd rather you'd played it badly.",
    { face:"jessa_home", dir:"left" }, { wait:900 },
    "Jessa: You had his cards. I had my dad's.",
    { pose:"jessa_home", as:"work" }, { sfx:"card-draw" }, { wait:1100 }, { sfx:"card-draw" }, { wait:1100 }, { sets:"b1_tanner_packed" }, { sfx:"card-draw" }, { wait:900 },
    "She starts putting them back in the box, in an order only she knows.",
    { wait:1200 }, { move:"wren", to:[3,6], speed:1.4 }, { face:"wren", dir:"down" },
    { sets:["b1_qf_late", "b1_qf3", "b1_qf34", "b1_ch7_done"] },
    { warp:{ map:"hearthvale", x:55, y:75, dir:"down" } },
    { text:"b1_qf_results" }
  ],
  // P5b: let her be. The other quarter-finals, then the north gateway
  b1_ch7_letbe: [
    "You let her go.",
    { fx:"fadeout", ms:900 }, { sets:"b1_qf_late" }, { cam:"#square:-2,0", speed:60 }, { fx:"fadein", ms:900 },
    ...rpgB1Watch("pell_qf", "nell_qf", "pell_mon", "nell_mon", 0, true),
    { pose:"hattie_sq", as:"lift" }, "Hattie: Varrane goes through!", { pose:"hattie_sq", as:"" },
    { fx:"fadeout", ms:500 }, { sets:"b1_qf3" }, { fx:"fadein", ms:500 },
    ...rpgB1Watch("ada_qf", "robin_qf", "ada_mon", "robin_mon", 1, true),
    { pose:"hattie_sq", as:"lift" }, "Hattie: Quill goes through!", { pose:"hattie_sq", as:"" },
    { sets:"b1_qf34" },
    { cam:"wren", speed:5 },
    { move:"wren", path:["#duel_west:0,-3", "#porch_west:-5,1", "#north_gate:0,3"], speed:3.6 }, { face:"wren", dir:"up" },
    { move:"jessa_gate", to:"#north_gate:0,-1", speed:2.6 }, { wait:400 },
    { move:"wren", to:"#north_gate:0,2", speed:2.4 },
    "Jessa: You had his cards. I had my dad's.",
    { move:"wren", to:"#north_gate:-1,2", speed:2 }, { face:"wren", dir:"right" },
    { move:"jessa_gate", path:["#north_gate:0,3", "#north_gate:0,10"], speed:2.2, offcam:true, nowait:true }, { wait:900 }, { face:"wren", dir:"down" },
    "She walks on before you can answer.",
    { sets:"b1_ch7_done" }
  ],
  // P6: home
  b1_ch7_home: [
    { move:"wren", path:[[4,6], [3,5], [3,3]], speed:1.6 }, { face:"wren", dir:"right" }, { pose:"wren", as:"sit" },
    { wait:1200 },
    "Dad doesn't ask about Jessa. He puts the kettle on instead, which comes to the same thing.",
    { pose:"dad_kettle", as:"" }, { move:"dad_kettle", path:[[3,2], [4,2]], speed:1.2 }, { face:"dad_kettle", dir:"down" }, { pose:"dad_kettle", as:"hand" }, { sfx:"cup-down" }, { sets:"b1_cup7" }, { wait:700 }, { pose:"dad_kettle", as:"" },
    { move:"dad_kettle", path:[[6,2], [6,3]], speed:1.2 }, { face:"dad_kettle", dir:"left" }, { pose:"dad_kettle", as:"sit" },
    { wait:3200 },
    { fx:"fadeout", ms:1400 },
    { chapter:"Chapter 8", title:"The Final" },
    { sets:"b1_ch8" },
    { pose:["wren", "dad_kettle"], as:"" },
    { fx:"fadein", ms:1200 },
    "Day three. The semi-finals, and then the final."
  ],

  /* ---- Chapter 8: The Final ---- */
  /* ---- Chapter 8 restaged (sheet 08 on the duelling ground; Story's lines quoted as written, // draft marks mine) ---- */
  // P1: stepping up to the ground; Coll on the east mark (into battle b1_coll)
  b1_ch8_semi: [
    { sets:["b1_sf1_on", "scene_b1_ch8_semi"] },
    { move:"wren", path:["#duel_west:5,-3"], speed:2.6 }, { face:"wren", dir:"down" },
    { cam:"#square:-2,0", speed:4 },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Calder. Barrow. Squared up.",
    { pose:"hattie_sq", as:"" },
    { move:"wren", path:["#duel_west:5,-1", "#duel_west"], speed:2.6 }, { face:"wren", dir:"right" },
    // Coll loosening up like a wagon driver before a long haul: a step back, a look round, a step in (no frames for the shoulders)
    { move:"coll_semi", to:"#duel_east:0.4,0", speed:2.2 }, { face:"coll_semi", dir:"up" }, { wait:350 }, { face:"coll_semi", dir:"down" }, { wait:350 },
    { move:"coll_semi", to:"#duel_east", speed:2.2 }, { face:"coll_semi", dir:"left" }, { wait:300 },
    { text:"b1_coll_semi" },
    { pose:["wren", "coll_semi"], as:"ready" }, { wait:600 },
    { battle:"coll_semi" }
  ],
  // P1 after (coll_semi's win), then a cut to P2: Pell v Ada, watched from the benches
  b1_ch8_semi_win: [
    { cam:"#square:-2,0", speed:8 }, { pose:["wren", "coll_semi"], as:"" },
    { move:"coll_semi", to:"@wren", speed:2.2 }, { face:"wren", dir:"@coll_semi" }, { face:"coll_semi", dir:"@wren" },
    { pose:["wren", "coll_semi"], as:"hand" }, { wait:1400 }, { pose:["wren", "coll_semi"], as:"" },
    "Coll: That's fair. That was fair. I'm still licensed, though? Top four?",
    { pose:"hattie_sq", as:"lift" },
    "Hattie: You are, Barrow. Go and tell your father.",
    { pose:"hattie_sq", as:"" },
    { move:"coll_semi", path:["#duel_east:0,0", "#duel_east:1,0"], speed:3, nowait:true }, { cam:"coll_semi", speed:4 },
    { move:"coll_dad", to:"@coll_semi", speed:2.4 }, { face:"coll_dad", dir:"@coll_semi" }, { face:"coll_semi", dir:"@coll_dad" },
    { sfx:"crowd" }, { wait:500 },
    "His father, a big man in a carter's coat, picks Coll clean up off the ground.",   // draft: the hug is a line until there are frames for it
    { wait:600 },
    { fx:"fadeout", ms:900 }, { sets:"b1_sf_cut" }, { move:"wren", to:[72,67], speed:60 }, { face:"wren", dir:"up" }, { cam:"#square:-2,0", speed:60 }, { fx:"fadein", ms:900 },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Varrane. Quill. Squared up.",
    { pose:"hattie_sq", as:"" },
    { move:"ada_sf", path:["#duel_east:0,2", "#duel_east"], speed:2, nowait:true },
    { move:"pell_sf", path:["#duel_west:4,2", "#duel_west:1,1", "#duel_west"], speed:2.2 }, { face:"pell_sf", dir:"right" }, { face:"ada_sf", dir:"left" },
    { pose:"ada_sf", as:"ready" }, { wait:500 },   // Ada squares up properly; Pell doesn't, he just stands there
    { sfx:"duel-start" }, { pose:["pell_sf", "ada_sf"], as:"hold" }, { sfx:"card-play" },
    { sets:"b1_m_pell_mon8" }, { fx:"rise", on:"pell_mon8" }, { wait:250 }, { sets:"b1_m_ada_mon8" }, { fx:"rise", on:"ada_mon8" }, { wait:400 },
    // four exchanges, counted: each of Pell's is a big fire flash, each of Ada's a small one; the fourth ends it
    ...[1, 2, 3, 4].flatMap(i => [
      ...[[], ["Pell plays first, and plays big."], ["Ada answers. It costs her."], ["She answers again, smaller."], ["Pell doesn't give her time for another."]][i],   // draft (designer 2026-12-28: no long silent moves)
      { fx:"flare", on:["pell_mon8"], ms:700 }, { sfx:"attack" }, { fx:"spark", from:"pell_mon8", to:"ada_mon8", ms:500 }, { fx:"flash", ms:260 },
      { fx:"sparks", at:"ada_mon8", ms:1500, nowait:true }, { sfx:"hit" }, { fx:"shake", ms:i === 4 ? 360 : 200 }, { wait:350 },
      ...(i < 4 ? [ { fx:"flare", on:["ada_mon8"], ms:450 }, { sfx:"attack" }, { fx:"spark", from:"ada_mon8", to:"pell_mon8", ms:600 }, { wait:300 } ]
                : [ { sfx:"destroy" }, { fx:"smoke", on:"ada_mon8" }, { sets:"b1_m_ada_mon8_x" } ]) ]),
    // he puts his cards away before Ada has lowered hers
    { fx:"puff", on:["pell_mon8"] }, { sets:"b1_m_pell_mon8_x" }, { pose:"pell_sf", as:"" }, { sfx:"card-draw" }, { wait:800 }, { pose:"ada_sf", as:"" }, { wait:300 },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: The final! Calder and Varrane!",
    { pose:"hattie_sq", as:"" }, { face:"teo_sq", dir:"right" }, { sfx:"chalk" }, { wait:700 }, { face:"teo_sq", dir:"down" },
    { fx:"fadeout", ms:900 }, { sets:"b1_semi2" }, { move:"wren", to:"#duel_west:4,-3", speed:60 }, { face:"wren", dir:"right" }, { cam:"wren", speed:60 }, { fx:"fadein", ms:900 },
    { text:"b1_ada_sq" }
  ],
  // P4: stepping onto the west mark. The crowd goes quiet; one pass finds Jessa at the back; Pell walks the length of the square (into battle b1_pell)
  b1_ch8_final: [
    { sets:["b1_hush8", "scene_b1_ch8_final"] }, { music:"none" }, { freeze:true },
    { move:"wren", to:"#duel_west", speed:2.4 }, { face:"wren", dir:"right" }, { wait:300 },
    { sets:"b1_glimpse8" }, { cam:"#square_west:-4,2", speed:6 }, { wait:700 },
    { cam:"#square", speed:7 }, { sets:"b1_glimpse8_x" },
    { move:"pell_wait", path:[[85,61], [75,61], [75,62], "#duel_east"], speed:2.6, nowait:true }, { cam:"pell_wait", speed:5 },
    "Pell walks out to his mark. This time he squares up properly.",   // draft (designer 2026-12-28: no long silent moves)
    { face:"pell_wait", dir:"left" }, { wait:300 },
    { pose:"pell_wait", as:"ready" }, { wait:600 },   // this time he squares up properly
    { sets:"b1_final_sq" }, { pose:"pell_final", as:"hold" }, { sfx:"card-draw" }, { wait:450 }, { sfx:"card-draw" }, { wait:450 },
    { show:"crest", n:5, title:"Pell's deck: every card new" },
    "Pell shuffles. Every card has Cindergate's academy crest on the back, and they're all new.",
    { music:"battle-rival" },
    "Pell: Let's not drag this out.",
    { pose:["wren", "pell_final"], as:"ready" }, { cam:"#square:-2,0", speed:6 }, { wait:300 },
    { battle:"pell_final" }
  ],
  // P5a: Wren wins (pell_final's win)
  b1_ch8_won: [
    { cam:"#square:-2,0", speed:8 }, { pose:"wren", as:"" }, { pose:"pell_final", as:"hold" },
    { sets:"b1_m_pell_monf" }, { wait:500 }, { sfx:"destroy" }, { fx:"smoke", on:"pell_monf" }, { sets:"b1_m_pell_monf_x" },
    { music:"none" }, { freeze:true }, { wait:2000 },
    { show:"crest", n:4, title:"Pell's hand, unplayed" },
    "Pell stares at the cards in his hand. Every one of them the best the academy had.",
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Calder takes the final!",
    { pose:"hattie_sq", as:"" }, { sets:"b1_cheer8" }, { sfx:"crowd" }, { music:"map" },
    ...rpgB1Surge(),
    { pose:"pell_final", as:"" }, { face:"pell_final", dir:"@wren" }, { wait:900 },
    "Pell bows to you, very correctly, and leaves before the cheering stops.",
    { move:"pell_final", path:[[80,61], "#inn_alley:0,3", "#inn_alley", "#inn_alley:0,-4"], speed:2.2, offcam:true, nowait:true }, { wait:3200 },
    ...rpgB1Dusk()
  ],
  // P5b: Pell wins (pell_final's lose)
  b1_ch8_lost: [
    { cam:"#square:-2,0", speed:8 }, { pose:["wren", "pell_final"], as:"" },
    { sfx:"destroy" }, { fx:"shake", ms:240 }, { wait:700 },
    { pose:"hattie_sq", as:"lift" },
    "Hattie: Varrane takes the final!",   // draft
    { pose:"hattie_sq", as:"" }, { sets:"b1_cheer8" }, { sfx:"crowd" }, { music:"map" },
    ...rpgB1Surge(),
    "Pell takes the cheers. He even bows.",
    { cam:"pell_final", speed:4 }, { face:"pell_final", dir:"down" }, { pose:"pell_final", as:"hold" }, { wait:1500 },
    "But afterwards you catch his face, and he isn't smiling. He's counting something.",
    // the replay in his head: two narration lines over a tint (the battle screen doesn't record turns yet)
    { tint:"#4a5a8a", a:0.45, ms:600 }, { fx:"flash", ms:300 },
    "Two turns from the end, you had him. Then he drew the one card in his deck that could answer it.",   // draft
    { fx:"flash", ms:300 },
    "The very next turn, you had him again. And again his deck had something.",   // draft
    { tint:"none", ms:800 },
    "You had him twice. Twice his cards got him out of it, and you both know it.",
    { pose:"pell_final", as:"" }, { cam:"wren", speed:4 },
    ...rpgB1Dusk()
  ],
  /* ---- Chapter 9 restaged (sheet 09): Game Dev staging, Story's words where the sheet has them; // draft marks mine ---- */
  // P1: the badges at dusk (scene id b1_badges)
  b1_ch9_pin: [
    { sets:"scene_b1_badges" }, { music:"brindle-full" },
    { move:"wren", to:[75,61], speed:1.6 }, { face:"wren", dir:"up" }, { cam:"#hall_steps:2,2", speed:3 }, { wait:500 },
    "Hattie: Four new Tins for the Brindle Ford hall. Step up when I call your name, and not before.",
    // Ada (her ankle), and Coll cheers for her
    "Hattie: Ada Quill.",
    { move:"ada9", path:[[73,60], [71,60]], speed:1.2, limp:true }, { face:"ada9", dir:"up" },
    { pose:"hattie_pin", as:"hand" }, { sfx:"cup-down" }, { wait:700 }, { pose:"hattie_pin", as:"" }, { pose:"teo_pin", as:"work" }, { sfx:"pen-scratch" }, { wait:600 }, { pose:"teo_pin", as:"" },
    { face:"coll9", dir:"left" }, "Coll: Go on, Ada!",   // draft
    { move:"ada9", path:[[73,60], [73,61]], speed:1.2, limp:true }, { face:"ada9", dir:"up" }, { face:"coll9", dir:"up" },
    // Coll, and his father's roar
    "Hattie: Coll Barrow.",
    { move:"coll9", path:[[74,60], [71,60]], speed:1.6 }, { face:"coll9", dir:"up" },
    { pose:"hattie_pin", as:"hand" }, { sfx:"cup-down" }, { wait:700 }, { pose:"hattie_pin", as:"" }, { pose:"teo_pin", as:"work" }, { sfx:"pen-scratch" }, { wait:600 }, { pose:"teo_pin", as:"" },
    { sfx:"crowd" }, "Coll's father: THAT'S MY BOY!",   // draft
    { move:"coll9", path:[[74,60], [74,61]], speed:1.6 }, { face:"coll9", dir:"up" },
    // Pell, and a polite clap
    "Hattie: Pell Varrane.",
    { move:"pell9", path:[[72,60], [71,60]], speed:1.4 }, { face:"pell9", dir:"up" },
    { pose:"hattie_pin", as:"hand" }, { sfx:"cup-down" }, { wait:700 }, { pose:"hattie_pin", as:"" }, { pose:"teo_pin", as:"work" }, { sfx:"pen-scratch" }, { wait:600 }, { pose:"teo_pin", as:"" },
    "A few polite claps for Pell. He bows to them anyway.",   // draft
    { move:"pell9", path:[[72,60], [72,61]], speed:1.4 }, { face:"pell9", dir:"up" },
    // Wren
    { wait:500 }, "Hattie: Wren Calder.",
    { move:"wren", path:[[75,60], [71,60]], speed:1.5 }, { face:"wren", dir:"up" }, { wait:300 },
    { pose:"hattie_pin", as:"hand" }, { sfx:"cup-down" }, { wait:500 },
    { show:"badge", title:"Tin" },
    "She pins the tin badge on you. It's lighter than you thought it would be.",
    { pose:"hattie_pin", as:"" }, { sets:"b1_quiet9" }, { music:"none", fade:1.5 }, { wait:900 },
    { text:"b1_hattie_pin" },
    { wait:600 }, { sets:["b1_licensed", "b1_cheer9"] }, { sfx:"crowd" }, { music:"brindle-full" },
    { pose:"teo_pin", as:"work" }, { sfx:"pen-scratch" }, { wait:500 }, { pose:"teo_pin", as:"" },
    // Wren turns to the crowd: Dad at the front doesn't cheer
    { face:"wren", dir:"down" }, { cam:"dad9", speed:2 }, { wait:600 },
    "Tilly: WREN! THAT'S WREN! THAT'S OUR WREN!",   // draft
    "Bea is clapping with her hands over her head. Dad doesn't cheer. He looks at you and nods, once.",   // draft (the nod has no frames yet)
    { move:"wren", path:[[75,60], [75,61]], speed:1.5 }, { face:"wren", dir:"down" }, { cam:"wren", speed:3 },
    // the search: across the crowd, nothing, back; then right at the back
    "You look for Jessa in the crowd. She isn't there.",
    { cam:"#square_east:1,2", speed:8 }, { sets:["b1_mads_gone9", "b1_pell_in9", "b1_jessa9"] }, { wait:300 },
    { cam:"#square:-6,2", speed:8 }, { wait:200 },
    { cam:"jessa_back", speed:6 }, { wait:300 },
    "Then you see her, right at the back.",
    { face:"jessa_back", dir:"right" }, { wait:900 },
    { cam:"wren", speed:6 },
    { move:"hattie_pin", to:[70,60], speed:2.6 }, { face:"hattie_pin", dir:"down" },
    { sets:"b1_badges" }, { music:"map" }
  ],
  b1_hattie_pin: ["Hattie: Your mother would have had something to say about this. She'd have said it loud."],
  b1_teo_ch9: ["Teo: Four names in the ledger, in my best hand. I did Calder twice. The first one blotted."],   // draft
  b1_dad_ch9: ["Dad: Go on. Whoever you want to see, go and see them. I'll be up at the mill."],   // draft
  b1_tilly_ch9: ["Tilly: Can I hold it? I won't drop it. I'll hold it with both hands."],   // draft
  b1_bea_ch9: ["Bea: I don't come down for these. I came down for this one."],   // draft
  // P1b: a different count (Story's words, sheet 09); Chapter 2's overheard scene, mirrored
  b1_ch9_tally: [
    { sets:"b1_ch9_heard" }, { freeze:true }, { face:"wren", dir:"left" }, { face:"hesk", dir:"up" }, { face:"washer9", dir:"right" }, { face:"carter9", dir:"right" },
    { cam:[68,60], speed:4 }, { wait:600 },
    "Carter: Well. Four.",
    { face:"carter9", dir:"left" },
    "Washer: Four children with a card each, you said.",
    "Carter: I did say that.",
    "Washer: Say it now, then.",
    { face:"carter9", dir:"right" }, { wait:2600 },
    "Carter: Four hunters.",
    "Carter: Hollin's Cross can keep its hunter.",
    { pose:"hesk", as:"work" }, { sfx:"chalk" }, { wait:450 }, { sfx:"chalk" }, { wait:450 }, { sfx:"chalk" }, { wait:450 }, { sfx:"chalk" }, { wait:500 }, { pose:"hesk", as:"" },
    { show:"tally", n:36, was:9, four:4, title:"The tally" },
    { face:"hesk", dir:"down" },
    "Hesk: Different count.",
    { face:"washer9", dir:"@wren" }, { wait:600 },
    "Washer: We meant it, love.",
    { freeze:false }, { cam:"wren", speed:4 }
  ],
  b1_ch9_tally_look: [ { show:"tally", n:36, was:9, four:4 }, "Below the long count, and apart from it, four small marks in a row." ],   // draft
  b1_hesk_ch9: ["Hesk: I'll not rub those four out. Tell the others."],
  b1_carter_ch9: ["Carter: I'll still not stop the wagon for you. Hunter or not."],
  b1_washer_ch9: ["Washer: Go and find your father. He'll not say it, so I will. Well done, love."],
  // P2 (sheet 08 P6, moved after the badges): Story's b1_ch9_counter words, with the badge on Pell's jacket and the sheet's new ending
  b1_ch9_hall: [
    { move:"wren", path:[[6,7]], speed:1.6 }, { face:"wren", dir:"up" }, { wait:500 },
    "Pell's at Sowerby's counter. The academy deck is laid out on the wood, and Sowerby is counting it.",
    "His new Tin badge is pinned just below the torn threads where the academy's badges used to be.",   // draft
    "Pell: Good evening. If you've come to gloat, you'll have to wait. Mr Sowerby is very slow.",
    { pose:"sowerby", as:"work" }, { sfx:"card-draw" }, { wait:700 }, { sfx:"card-draw" }, { wait:700 }, { pose:"sowerby", as:"" },
    "Sowerby: Forty-eight. Fifty. That's the lot.",
    { pose:"pell_counter", as:"hand" }, { sfx:"deck-remove" }, { sets:"b1_deck_sold" }, { wait:900 }, { pose:"pell_counter", as:"" },
    "Pell: They gave me those the day I enrolled. I tore off the badges when I left. I didn't think to give the cards back.",
    "Pell: Tomorrow I'll go out past the wall and draw something off myself. Then I'll have one card that's mine.",
    { move:"sowerby", to:[11,2], speed:1.2 }, { face:"sowerby", dir:"up" }, { pose:"sowerby", as:"work" }, { wait:900 }, { sets:"b1_case_full" }, { sfx:"door-creak" }, { wait:500 },
    { pose:"sowerby", as:"" }, { move:"sowerby", to:[10,2], speed:1.2 }, { face:"sowerby", dir:"down" },
    "Pell: Your Reactions are sloppy, by the way. You held Energy back and never used it. Just saying.",
    { face:"pell_counter", dir:"down" }, { wait:400 },
    { move:"pell_counter", path:[[9,6], [7,7], [7,8]], speed:1.8 }, { face:"wren", dir:"@pell_counter" },
    { move:"pell_counter", path:[[7,9]], speed:1.8, offcam:true, nowait:true }, { sfx:"door-creak" }, { wait:800 },
    "That was advice. It's the nearest Pell gets to thank you.",
    { sets:"b1_counter" },
    "Up at the mill, there's a lamp still lit too."
  ],
  // P3: the mill (scene id b1_home9; Story's words from sheet 09, mostly without narration)
  b1_ch9_mill: [
    { face:"dad9", dir:"down" }, { wait:500 }, { face:"dad9", dir:"left" }, { wait:400 }, { face:"dad9", dir:"down" }, { wait:300 }, { face:"dad9", dir:"right" },   // go on up
    { move:"wren", path:[[4,6], [2,6], [1.6,4]], speed:2.6 }, { face:"wren", dir:"down" }, { pose:"wren", as:"sit" }, { wait:500 },
    "Mads: Barley's dear in Saltmere. Dearer than here.",
    "Dad: It'll come down. It always comes down after the thaw.",
    "Mads: Road from Hollin's Cross is worse than I remember.",
    "Dad: It's always worse than you remember.",
    { pose:"dad9", as:"work" }, { sfx:"cup-down" }, { wait:600 }, { sfx:"cup-down" }, { wait:500 }, { pose:"dad9", as:"" },   // he fills both cups
    "Mads: Hattie's put a new roof on the barn.",
    "Dad: Last autumn. Took her a month. She did most of it herself.",
    // the silence: only the wheel; Dad looks at the leg under the table, and away
    { wait:1000 }, { face:"dad9", dir:"down" }, { wait:700 }, { face:"dad9", dir:"right" }, { wait:1800 },
    "They don't talk about the fire.",
    // the leg locks on the way to the door
    { face:"mads9", dir:"down" }, { move:"mads9", to:[6,4], speed:1.4 }, { face:"mads9", dir:"left" }, { wait:1400 },
    "Mads: Oh, for the love of... come on, you useless bloody thing.",
    { move:"dad9", to:[3,4], speed:2 }, { face:"dad9", dir:"down" }, { wait:300 }, { sets:"b1_stick9" }, { pose:"dad9", as:"stick" },
    { move:"dad9", path:[[3,5], [5,5]], speed:2 }, { face:"dad9", dir:"right" }, { wait:500 },
    { pose:"dad9", as:"" }, { pose:"mads9", as:"stick" }, { face:"dad9", dir:"down" }, { face:"mads9", dir:"down" },
    "Dad gets up, fetches the stick from by the hearth, and puts it in Mads's hand without a word.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"mads9", path:[[6,6]], speed:1.4 }, { face:"mads9", dir:"up" }, { wait:1400 },   // a hold on the room on his way to the door: the table, the two cups, the shelf with the tin (row 7 sits under the dialogue box)
    "Mads: I might stay the season. If the hall will have me.",
    "Dad: The hall will have you.",
    { face:"mads9", dir:"@wren" },
    "On his way to the door, Mads looks up at you on the stairs, a long moment.",   // draft (designer 2026-12-28: no long silent moves)
    { face:"mads9", dir:"down" }, { move:"mads9", path:[[5,7], [5,8]], speed:1.4 }, { sfx:"door-creak" }, { sets:"b1_mads_out9" }, { wait:400 },
    { move:"dad9", to:[5,7], speed:1.8 }, { face:"dad9", dir:"down" }, { wait:700 }, { sfx:"door-bang" },
    "Dad stands at the shut door a while.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"dad9", to:[5,6], speed:1.8 }, { face:"dad9", dir:"right" }, { wait:300 },   // back up out from under the box; he doesn't look at the stairs
    "Dad: Bed.",
    { music:"brindle-alone", fade:2 }, { wait:2400 }, { pose:"wren", as:"" },
    { fx:"fadeout", ms:2400 }, { sets:"b1_done" }, { fx:"fadein", ms:800 }
  ],
  b1_mads_porch_final: ["Mads looks at you for a second longer than he has all week. Then back at the ground."],
  b1_coll_bench8: ["Coll: Dad's telling everyone. He's told people who were standing next to him and saw it.", "Coll: Go on. Beat him."],   // draft
  b1_coll_dad: ["A big man in a carter's coat. He hasn't stopped grinning since this morning."],   // draft
  b1_pell_wait: ["Pell's at the end of the landing with his back to the square, looking at the river. He doesn't turn round."],   // draft
  b1_sowerby_case_after: ["The glass case. Pell's deck is in it now, every card face up. The prices are gone. A card propped against the glass says NOT FOR SALE."],
  b1_coll_semi: ["Coll: I'm not going to win, am I. I'm going to try, though. Here goes."],
  b1_ada_sq: ["Ada: Four turns. He beat me in four turns, and he looked bored the whole time."],
  b1_pell_final: [
    "Pell shuffles. Every card back has the Cindergate academy's crest on it.",
    "Pell: Let's get this over with."
  ],

  /* ---- Chapter 9: Four Tins ---- */
  b1_hattie_badge: ["Hattie: Tin. Lowest licence there is. Wear it like it's gold."],
  b1_pell_badge: ["Pell: Tin. Starting from the bottom. Good."],
  b1_coll_badge: ["Coll: My dad's going to put this on the wagon. On the front."],
  b1_ada_badge: ["Ada: Congratulations. Truly."],
  b1_ada_badge_helped: ["Ada: I wouldn't be wearing this if you hadn't stopped in that hedge. I meant it. I won't forget."],
  b1_jessa_back: ["Jessa: Congratulations.", "She doesn't stay."],
  b1_jessa_back_warm: ["Jessa: Suits you.", "Jessa: Next year. Watch."],
  b1_crowd_badge1: ["Four Tins! Four, in one year!"],
  b1_crowd_badge2: ["The miller's one. Who'd have thought it. Everyone, that's who."],
  b1_crowd_badge3: ["Where's Mads? He's gone off already."],
  b1_crowd_badge4: ["I was at the fair that night. I saw the miller's one stand in front of the little one. I saw it."],
  b1_mads_home: ["Mads and Dad are at the kitchen table with the cider. They talk about flour prices, and the roads."],
  b1_end_card: ["End of Book 1: The Trials.", "The gates of Brindle Ford are open now. The Hearthvale is yours to explore."],

  /* ---- Folk in the town, by chapter ---- */
  b1_bark_hattie: ["Who left the east gate open?!", "Teo! Ink!", "Mind that cart!"],
  b1_bark_tilly: ["Wren's going to win!", "Tag! You're it!", "I'm a Gold!"],
  b1_hattie_ch1: ["Hattie: WHO left the east gate open? Was it you? Was it the goat?"],
  b1_hattie_ch3: ["Hattie: Practising? Good. Half the hopefuls coming in can't tell a Manifest from a mushroom."],
  b1_hattie_ch4: ["Hattie: Barge is due. Clear the landing, it's not a fair."],
  b1_hattie_ch6: ["Hattie: Draw's done. Go to bed, all of you."],
  b1_hattie_ch7: ["Hattie: Day two. Noon in the square. I've told you three times now."],
  b1_hattie_ch8: ["Hattie: Final today. If anyone so much as sneezes during it, I'll hear about it."],
  b1_tilly_ch2: ["Tilly: You signed! I saw! I'm going to sign in eight years. I'm counting."],
  b1_tilly_ch3: ["Tilly: Did you win? Against Jessa? Did you?"],
  b1_hesk_ch2: ["Hesk: Thirty-one since the thaw. I count them. Somebody has to.", "Hesk: Last spring it was nine."],
  b1_hesk_ch5: ["Hesk: Thirty-four now. They're getting closer to the wall."],
  b1_hesk_ch7: ["Hesk: Thirty-six. I've run out of wall to chalk on."],
  b1_carter_ch1: ["Carter: Road from Hollin's Cross is mud to the axles. Spring."],
  b1_carter_ch4: ["Carter: A Gold, coming here. I'll believe it when I see the badge."],
  b1_carter_ch5: ["Carter: Hopefuls everywhere. I nearly ran one over. Wouldn't have been my fault."],
  b1_carter_ch8: ["Carter: Final today. Half the Toll Road's come in to watch."],
  b1_washer_ch1: ["The miller's one! Off to the trials, they say. Your father must be proud. Not that he'd say."],
  b1_washer_ch6: ["You should be asleep. Tomorrow's a big day."],
  b1_walker_ch1: ["Lovely morning for it. Whatever it is."],
  b1_walker_ch5: ["Eight came back. Eight! My nephew wasn't one of them."],
  b1_smith_ch1: ["Smith: Not for sale. Not finished. Not today."],
  b1_smith_ch5: ["Smith: Every hopeful in the Ford wants a card case. I make horseshoes."],
  b1_gate_ch1: ["Gatekeeper: North gate's barred till the trials are done. Hattie's orders.", "Gatekeeper: There's a way round by your mill, I expect. Nobody's ever stopped you."],
  b1_gate_done: ["Gatekeeper: Gate's open. Licensed hunters come and go as they like now. That's you."],
  b1_watch: ["The watch: I ring the bell. I hope I never have to. I was ringing it the night of the fire."],
  b1_fisher: ["Fisher: Barge is due back tomorrow. I'll lose my spot, see if I don't."],
  b1_keeper_ch1: ["Innkeeper: Every room's spoken for, trials week. Even the cupboard."],
  b1_keeper_ch4: ["Innkeeper: The academy boy wanted hot water. I gave him what we've got."],
  b1_keeper_ch8: ["Innkeeper: Drinks are on the house for the winners. One drink. Small."],
  b1_drinker_ch1: ["Old Ford hands like me remember the fire. You don't forget a thing like that."],
  b1_drinker_ch4: ["Mads Orrin. Home. Well, well."],
  b1_drinker_ch7: ["Hob's girl lost to the miller's. Hob would've been proud of her anyway."],
  b1_bea_ch3: ["Bea: Jessa's waiting in the meadow. I saw her from the window. She's been there an hour."],
  b1_bea_ch5: ["Bea: Bring back a binding. Not a beetle. Anything but a beetle."],
  b1_bea_ch7: ["Bea: I'm not coming to watch. I'll hear it from Tilly anyway, louder."],
  b1_bea_ch8: ["Bea: I've done the sums. You can beat him. Probably."],
  b1_bea_after: ["Bea: Tin. I've put it in the accounts. Under 'improvements'."],
  b1_dad_ch2: ["Dad: Signed, then. Good."],
  b1_dad_ch3: ["Dad: Meadow's wet. Mind your boots."],
  b1_dad_ch4: ["Dad: Barge is in, I hear. Go on, if you want to see."],
  b1_dad_ch5: ["Dad: Eat first."],
  b1_dad_ch7: ["Dad: I'll be there. Tilly's made me promise."],
  b1_dad_ch8: ["Dad: Whatever happens. You know."],
  b1_dad_after: ["Dad: Wheel's turning."],
  b1_jessa_after: ["Jessa: Next year."],
  b1_jessa_after_warm: ["Jessa: Next year, I'm taking that badge off you. Wait and see."],
  b1_pell_after: ["Pell: My new deck is three wild cards and some string. It's wonderful."],

  /* ---- Gates and doors ---- */
  b1_gate_north_fair: ["The north gate is shut for the fair night."],
  b1_gate_north: ["The north gate is barred until the trials are done."],
  b1_gate_south: ["The south gate is barred. It opens for the trials."],
  b1_gate_south_shut: ["The south gate is shut for the night."],
  b1_gate_east: ["The east gate is barred. The Toll Road is for licensed hunters and the wagons."],
  b1_door_fair: ["Shut. Everyone's out at the fair."],
  b1_door_mill_fair: ["Dad said to stay at the fair, where he can see you."],
  b1_farmhand: ["Farmhand: Ploughing, mending, ploughing. Spring's the same every year. Except the wilds. Those are new."],
  b1_drover: ["Drover: Sheep for Ketter's Crossing. They don't want to go. Nor do I."],
  b1_angler: ["Angler: Nothing biting but the midges."],
  b1_door_weaver: ["Locked. A loom is clacking inside."],
  b1_door_gatehouse: ["The gatekeeper's house. A note on the door: \"On the wall. Knock loud.\""],
  b1_door_singer: ["Locked. Someone inside is singing, badly."],
  b1_door_barn: ["The hall's barn. Barred, and Hattie keeps the key."],
  b1_door_cat: ["Nobody answers. A cat watches you from the window."],
  b1_door_smithy: ["The forge door is barred. The smith works round the side and doesn't like visitors."],
  b1_door_bakery: ["Shut. A chalk sign: \"Bread at noon. Flour from Calder's, or no bread at all.\""],
  b1_door_washing: ["Locked. Washing in the yard: they must be at the market."],
  b1_door_burnt: ["Boarded up. Scorch marks on the stone, ten years on. Nobody has rebuilt it."],
  b1_door_notbuying: ["A voice through the door: \"We're not buying!\""],
  b1_door_snoring: ["Locked. Snoring from inside, faint and steady."],
  b1_door_boots: ["Locked. Muddy boots on the step: whoever lives here is out."],

  /* ---- Folk outside Book 1 ---- */
  b1_nan: ["Nan: Trials week. The road's full of hopefuls and not one of them can mend a fence."],
  b1_abel: ["Abel: Gran says I can try for the trials when I'm bigger. How much bigger?"],
  b1_orla: ["Orla: Ketter's Crossing. Toll's a copper. Hunters ride free, when they've got a badge to show."],
});

/* ---------------- The Years Between (interlude): Story's lines from story/book1/scenes/00b-the-years-between.md (v3 + #206),
   staged by Game Dev. Lines quoted in the sheet are Story's, word for word; lines marked // draft are Game Dev's. Story moves them
   into story/data/book1.js under these keys. ---------------- */
Object.assign(RPG_TEXT, {
  // P9's last steps (story/data/book1.js b1_pro_home) set b1_pro_done + b1_int and warp Wren into the hall, then this plays.
  b1_int_start: [
    { chapter:"The Years Between", title:"The winter after the fire" },
    { fx:"fadein", ms:1400 },
    { text:"b1_int_class_open" }
  ],
  // I1. Hattie's class
  b1_int_class_open: [
    { wait:500 },
    { face:"teo_i1", dir:"@wren" }, { face:"jessa_i1", dir:"@wren" }, { face:"sim_i1", dir:"@wren" }, { face:"kid_i1a", dir:"@wren" }, { face:"kid_i1b", dir:"@wren" },
    "The whole class turns round to look at you.",   // draft (designer 2026-12-28: no long silent moves)
    { face:"teo_i1", dir:"up" }, { face:"jessa_i1", dir:"up" }, { face:"sim_i1", dir:"up" }, { face:"kid_i1a", dir:"up" }, { face:"kid_i1b", dir:"left" },
    { wait:300 },
    { move:"hattie_i1", path:[[9,5],[7,5]], speed:2.2, limp:true }, { face:"hattie_i1", dir:"up" }, { wait:400 },
    { move:"hattie_i1", path:[[9,5],[9,6]], speed:2.2, limp:true }, { face:"hattie_i1", dir:"left" }, { wait:200 },
    "Hattie: Shut the door behind you, Calder, you're letting the snow in. Sit wherever there's room.",
    { choose:[
      { label:"Sorry. I ran all the way here.", then:[ "Hattie: I can see that. You're dripping all over my floor. Stand by the stove for a minute, then sit.",
        { move:"wren", path:[[6,7],[6,5]], speed:2.4 }, { face:"wren", dir:"up" }, { wait:900 }, { face:"wren", dir:"right" } ] },
      { label:"Is this where you learn to be a hunter?", then:[ "Hattie: It's where you start, if you're willing to work at it. Sit down and we'll soon find out." ] },
      { label:"(Shut the door and sit down.)", then:[ { face:"wren", dir:"down" }, { sfx:"door-creak" }, { face:"wren", dir:"up" }, "Hattie: Good. At least one of you can come into a room without a fuss." ] },
    ] },
    { music:"brindle-hearth", fade:3 },
    "Hattie: Right. Every one of you was in this town on the night of the fair, so I won't tell you what happened. You saw it.",
    "Hattie: The Ford had three hunters that night. Ilse and Hob died in the square, and Mads will never walk properly again.",
    { face:"jessa_i1", dir:"down" }, { wait:600 }, { face:"jessa_i1", dir:"up" },
    "Hattie: Hollin's Cross will lend us a hunter when they can spare one, and that won't be often. So this town has to look after itself.",
    "Hattie: I can't go out into the fields on this knee any more. But I can teach, and every one of you is old enough to learn.",
    { face:"hattie_i1", dir:"@wren" }, { wait:700 },
    "Hattie: Wren Calder stood in front of that Stag holding a spent card, and that took nerve.",
    "Hattie: Next time, whoever stands there will know how to use one.",
    { choose:[
      { label:"I'd do it again.", sets:"b1_int_bold", then:[ "Hattie: I believe you would. That's exactly why you're going to learn what the cards do first." ] },
      { label:"I didn't know what else to do.", then:[ "Hattie: Nobody did that night, Calder, grown hunters included. By the spring, you will." ] },
      { label:"It didn't do anything, though. The card was spent.", then:[ "Hattie: It kept you standing there long enough for help to come. Next time I want the card to do the work." ] },
    ] },
    { face:"hattie_i1", dir:"left" },
    "Hattie: Hunters fight wilds with cards. Every card holds a little essence, the power a wild carries, bound into it by a card binder.",
    "Hattie: Every deck is built on one element: fire, water, earth, wind or lightning. Each one fights in its own way.",
    "Hattie: These five boxes are the hall's practice decks, one for each element. Look at the lids, listen to what I tell you, then pick one."
  ],
  // The five boxes: each lid plays Hattie's two lines on that element, then take it or look on.
  b1_int_box_fire: [ "A red lid with a flame painted on it.",   // draft
    "Hattie: Fire hits hard and fast: burning spells, and creatures that can attack the turn they arrive. The idea is to finish it quickly.",
    "Hattie: The trouble is it spends everything early. If the other side is still standing after a few turns, a fire deck runs short.",
    { text:"b1_int_take_fire" } ],
  b1_int_box_water: [ "A blue lid with a wave painted on it.",   // draft
    "Hattie: Water is patient. It freezes creatures in place, sends them back to the hand, and answers on the other player's turn.",
    "Hattie: It doesn't win quickly. It wears the other side down, so a fast deck that hits it before it settles is its worst enemy.",
    { text:"b1_int_take_water" } ],
  b1_int_box_earth: [ "A brown lid with a mountain painted on it.",   // draft
    "Hattie: Earth is slow to start, but its creatures are the biggest you'll see, and they keep growing. It has walls to hide behind, too.",
    "Hattie: What it hates is anything that flies over those walls, or freezes its big creatures before they get going.",
    { text:"b1_int_take_earth" } ],
  b1_int_box_wind: [ "A pale green lid with a feather painted on it.",   // draft
    "Hattie: Wind fights from the air. Most of its creatures fly, so they're hard to block, and they can pull back to the hand and come again.",
    "Hattie: They're small and light, though. A deck built to stop flyers, or one spell that hits them all at once, knocks them down.",
    { text:"b1_int_take_wind" } ],
  b1_int_box_lightning: [ "A yellow lid with a fork of lightning painted on it.",   // draft
    "Hattie: Lightning is cheap and quick: small spells one after another, each setting up the next, with plenty of damage at the end.",
    "Hattie: Play it well and it's over before the other side has settled. Play it badly and you've run out of cards in three turns.",
    { text:"b1_int_take_lightning" } ],
  b1_int_hattie_wait: ["Hattie: Go on, Calder, the boxes won't bite. Look at the lids and I'll tell you how each one plays."],   // draft
  b1_int_teo_wait: ["Teo: I've played three times now. Earth is the best, or Water. It depends who you're playing against, and what they've got."],
  b1_int_jessa_wait: ["Jessa's on the bench with her hands under her knees. She keeps looking at the brown box and then away from it."],
  b1_int_jessa_after: ["Jessa has the Earth box on her knees, both hands flat on the lid."],   // draft
  b1_int_sim_wait: ["Sim's watching the stove more than the boxes. It's warm, at least."],   // draft
  b1_int_kids: ["Two small children squashed on the end of the bench, mittens still on. They don't say anything."],   // draft
  b1_int_door: ["Hattie: Not yet, Calder. Pick a box first. That's what you walked through the snow for."],
  // 4-6: the pick, Jessa takes Earth, the pairing, the duel
  b1_int_took: [
    { sets:"b1_int_box" },
    { fx:"fadeout", ms:500 }, { move:"wren", to:"#class_seat", speed:90 }, { face:"wren", dir:"down" }, { fx:"fadein", ms:500 },
    { face:"teo_duel", dir:"up" }, { wait:500 },
    { move:"jessa_i1", path:[[4,7],[4,8],[6,8],[6,7]], speed:1.6 }, { face:"jessa_i1", dir:"up" }, { wait:500 },
    { text:[ "Hattie: Don't look like that, Tanner. There are two Earth boxes in this hall, so nobody has to fight over one.",
      { move:"jessa_i1", path:[[6,8],[8,8],[8,7]], speed:1.6 }, { face:"jessa_i1", dir:"@hattie_i1" }, { face:"hattie_i1", dir:"@jessa_i1" }, { wait:900 } ], when:"b1_el_earth" },
    { sets:"b1_int_jessa_took" },
    "Jessa: I'm having Earth. My dad always played Earth, and I want to learn it the way he did.",
    { face:"hattie_i1", dir:"@jessa_i1" },
    "Hattie: He'd be glad of that, Jessa. Go and sit by Sim, and keep the lid shut until I say.",
    { text:[ { move:"jessa_i1", path:[[8,8],[9,8],[9,7]], speed:1.6 } ], when:"b1_el_earth" },
    { text:[ { move:"jessa_i1", path:[[6,8],[9,8],[9,7]], speed:1.6 } ], unless:"b1_el_earth" },
    { face:"jessa_i1", dir:"up" },
    { face:"hattie_i1", dir:"@wren" },
    { text:"b1_int_pair" }
  ],
  b1_int_pair: [
    "Hattie: Calder, you're across from Teo. He's played three games already, so he'll tell you he's an expert.",
    "Teo: I've read the whole rule card as well, both sides. There's a lot more on it than people think.",
    "Hattie: Then you can show Calder how a game goes, and I'll tell you both when you've got something wrong.",
    { choose:[
      { label:"Go easy on me, Teo.", then:[ "Teo: I'm not allowed to. Hattie says going easy teaches you nothing. I'll play properly, but I'll play slowly." ] },
      { label:"I'm going to beat you.", sets:"b1_int_bold", then:[ "Teo: Everyone says that before their first game. Then they find out about charge." ] },
      { label:"What happens if I lose?", then:[ "Teo: Nothing happens. You shuffle and play again. That's what practice decks are for." ] },
    ] },
    { battle:"teo_duel" }
  ],
  // Hattie teaches from her chair, one line per trigger, the first time it happens
  b1_int_teach_turn: ["Hattie: You get three Energy a turn to play cards with. Whatever you don't spend carries over, up to three more."],
  b1_int_teach_creature: ["Hattie: A creature that's just come out can't attack until your next turn, unless the card says Haste. Teo, hands off."],
  b1_int_teach_attack: ["Hattie: Now send it at him. If he has nothing to block with, the damage comes straight off his life."],
  b1_int_teach_hit: ["Hattie: Block with one of your creatures or take it on your life. Damage stays on a creature until something heals it."],
  b1_int_teach_charge: ["Hattie: Your plain cards leave charge behind, in the colour of their element. Save it: charge is what the big cards cost."],
  b1_int_teach_manifest: ["Hattie: That's a Manifest, the strongest kind of card. Once you've enough charge you can play it, but only once a game."],
  b1_int_teo_win: [
    "Wren: I won! Can we play again straight away? I want to try it a different way.",
    "Teo: You're not meant to win your first game. I'm almost sure it says that somewhere on the rule card.",
    "Hattie: It says nothing of the sort, Teo. Calder played well. Shake hands and set the cards out again.",
    { text:"b1_int_class_close" }
  ],
  b1_int_teo_lose: [
    "Wren: I nearly had you at the end. I know I did. I just ran out of cards.",
    "Teo: Don't feel bad. I lost my first game, and my second. Losing is how you find out what the rules really mean.",
    "Hattie: He's right, for once. Shake hands, and you can both have another go tomorrow night.",
    { text:"b1_int_class_close" }
  ],
  b1_int_class_close: [
    { move:"hattie_i1", path:[[9,5],[6,5]], speed:1.8, limp:true }, { face:"hattie_i1", dir:"left" }, { sfx:"chalk" }, { wait:600 },
    { show:"lid", title:"Your practice box" },
    "Hattie: The boxes live here in the hall, but each one has a name on it now, so it's yours to come back to.",
    "Hattie: Same time tomorrow, and every night after that until the thaw, for anyone who wants it.",
    "Hattie: Now go home, all of you, and mind the ice on the steps.",
    { fx:"fadeout", ms:1600 },
    { sets:"b1_int2" },
    { warp:{ map:"house", x:7, y:6, dir:"down" } },
    { chapter:"The Years Between", title:"A year after the fire" },
    { fx:"fadein", ms:1600 },
    { text:"b1_int_card" }
  ],
  // I2. The first card
  b1_int_card: [
    { pose:"wren", as:"hold" }, { wait:600 },
    { show:"first", title:"The first card from Mads" },
    "The parcel came this afternoon, on the day the fair would have been. String, brown paper, and one new card.",
    { music:"brindle-lullaby", fade:2 },
    "The note says: Hattie wrote and told me which box you picked. Good choice. I'll send you one of these every year. Mads.",
    { face:"wren", dir:"left" }, { wait:500 },
    { text:"b1_int_bed" }
  ],
  b1_int_bed: [
    "Wren: Dad, what do hunters actually do? When there isn't a fire, I mean.",
    "Dad: Small jobs, mostly. A wild gets into somebody's farm, or onto a road, or into a woodpile, and they send to the hall for help.",
    "Dad: Wilds are animals with too much of their element in them. A fox with fire in it, an eel full of river water, that kind of thing.",
    "Dad: Most of them are harmless. But if too much essence floods into one, it goes mad with it. Hunters call that raging.",
    "Dad: A raging wild will go through a fence or set a barn alight. That stag at the fair was raging worse than anything I've heard of.",
    { choose:[
      { label:"The lady didn't kill the stag, though. It ran off into the trees.", then:[] },
      { label:"Could more hunters have stopped it sooner?", then:[ "Dad: Maybe, if we'd had more of them. We had three, and it was bigger than all three put together.", "Dad: The lady stopped it in the end, and she didn't kill it either. It ran off into the trees." ] },
      { label:"Does it hurt the wild, when a hunter beats it?", then:[ "Dad: Hattie says it's like a fever breaking. The animal's tired and sore afterwards, but it's itself again." ] },
    ] },
    "Dad: That's the job. A hunter beats the wild with cards, draws the extra essence off into a jar, and lets the animal go home calm.",
    "Dad: Hunters never kill one. It's the oldest rule they have, and Hattie would throw anyone out of that hall for breaking it.",
    "Dad: The essence they bring back goes to a card binder, like old Sowerby at the hall.",
    "Dad: He binds it into new cards. That's where every card in a hunter's deck comes from.",
    "Dad: The hunters belong to a guild called the Covenant. There's a hall in every town big enough for a notice board, and ours is Hattie's.",
    "Dad: Jobs go up on the board, ranked from Tin at the bottom up through Gold and beyond. A hunter takes the jobs their rank allows.",
    "Dad: It's a lot of walking. Out to a farm in the rain, a fight, a long walk home. And nobody gets rich doing it.",
    { choose:[
      { label:"Mads is a hunter.", then:[ "Dad: He is, and a good one. He's out on the roads now, taking the work that nobody else wants or can manage." ] },
      { label:"Is that why Mads went away? To find harder work?", then:[ "Dad: Partly. He couldn't stay where Hob and Ilse died. So he goes where the work's hardest, and he's very good at it." ] },
    ] },
    { text:"b1_int_bed2" }
  ],
  b1_int_bed2: [
    { face:"dad_i2", dir:"up" }, { wait:2000 },
    "Dad: Hob and Ilse were hunters too. Sometimes the wild is bigger than anybody expected, and the hunter doesn't come home.",
    { wait:900 },
    { choose:[
      { label:"I'm still going to be one, Dad.", then:[ { wait:1200 }, { face:"dad_i2", dir:"right" }, "Dad: I know you are. I've known since the morning after the fire. I wanted you to hear all of it from me first." ] },
      { label:"Would you mind, if I became one?", then:[ { face:"dad_i2", dir:"right" }, "Dad: I'd worry every day you were out there. But I wouldn't stop you, and I'd be proud of you at the same time." ] },
    ] },
    { text:"b1_int_bed3" }
  ],
  b1_int_bed3: [
    { pose:"wren", as:"" },
    { move:"dad_i2", path:[[6,2],[4,2]], speed:2.2 }, { face:"dad_i2", dir:"up" }, { wait:400 }, { sets:"b1_int_sill" },
    "Dad props your card up on the windowsill, where you'll see it first thing.",   // draft (designer 2026-12-28: no long silent moves)
    { move:"dad_i2", path:[[6,2],[6,4]], speed:2.2 }, { face:"dad_i2", dir:"left" }, { wait:300 }, { sets:"b1_int_dark" }, { wait:500 },
    { face:"dad_i2", dir:"@wren" },
    "Wren: Will you tell me the dam story?",
    "Dad: Not tonight. It's a long one, and you've Hattie's class tomorrow. Another night, I promise.",
    { cam:"#sill", speed:2 }, { wait:2400 },
    { music:"none", fade:3 },
    { fx:"fadeout", ms:2000 },
    { sets:"b1_int3" },
    { warp:{ map:"hall_ford", x:4, y:4, dir:"up" } },
    { chapter:"The Years Between", title:"Five winters on" },
    { fx:"fadein", ms:1400 },
    { text:"b1_int_map" }
  ],
  b1_int_room: ["It's late. The wheel's turning slowly through the wall."],   // draft
  b1_int_bea: ["Bea's asleep with her thumb in her mouth. She's four."],   // draft
  // I3. Hattie's map
  b1_int_map: [
    { music:"brindle-hearth", fade:2 },
    { face:"hattie_i3", dir:"up" }, { sfx:"block" }, { wait:400 }, { face:"hattie_i3", dir:"down" },
    "Hattie: Before anyone touches a card tonight, I want to know who can tell me where we are on this map.",
    { face:"hattie_i3", dir:"@sim_i3" },
    "Sim: That's easy. We're in Brindle Ford.",
    "Hattie: The Ford's the little dot under my stick, Sim, yes. I meant the land around it. Anyone else?",
    { face:"hattie_i3", dir:"@jessa_i3" },
    "Jessa: The Hearthvale. All the green in the middle, along the river.",
    { face:"hattie_i3", dir:"down" },
    "Hattie: Good. The Hearthvale is farmland and market towns. It's nobody's capital, and every road between the nations runs through it.",
    "Hattie: So every army that marches anywhere marches through here, and not one of them has ever stayed to help us.",
    "Hattie: Around us are five nations. Every element turns up everywhere, but each nation has a home element, in its wilds and its hunters.",
    { face:"hattie_i3", dir:"up" },
    "Hattie: This is the Pyrrhen Dominion, fire country. Its seat is Cindergate, and it's ruled by a Regent with a very large army.",
    "Hattie: Here's the Tidewater League, water country. Saltmere is all canals and counting houses, and they'll sell you anything there.",
    "Hattie: This is the Kingdom of Holdfast, earth country. Deepgate is a city inside a mountain, and the king says who comes through its gates.",
    "Hattie: Up here is Skyreach, wind country. Highcourt sits on islands floating in the sky, and its princes compete to hire the best hunters.",
    "Hattie: And this is the Stormcourt of Vol, lightning country. Thunderhold is run by storm priests, so be polite about their god if you go.",
    { face:"hattie_i3", dir:"down" }, { wait:400 }, { face:"hattie_i3", dir:"@teo_i3" }, { wait:900 },
    "Teo: So which of the five does the Covenant belong to?",
    "Hattie: None of them, and that's on purpose. The Covenant has halls in every nation, but it takes orders from no king, regent or priest.",
    { face:"hattie_i3", dir:"down" },
    "Hattie: Hunters are ranked: Tin, Copper, Iron, Steel, Silver, Gold and Adamant. I made Steel before this knee finished me.",
    "Hattie: Wilds are ranked the same way. A Tin hunter takes Tin jobs, and nobody with any sense sends a Tin after something Iron.",
    "Hattie: Above Adamant are the Seven Exalted, the seven strongest hunters alive. They lead the Covenant, and the world knows their names.",
    "Hattie: A new hunter starts at Tin and works out of their home hall until they make Copper. Then the Covenant posts them away.",
    "Hattie: They go from hall to hall, one nation after another, a season or two in each. That's called the Circuit.",
    { face:"hattie_i3", dir:"@jessa_i3" },
    "Jessa: Why send them away, though? Towns like ours need their hunters at home.",
    "Hattie: Because a hunter who's worked in every nation doesn't belong to any one of them, so no king can order them about.",
    "Hattie: When Holdfast shuts its gates, a hunter who's worked a season in Deepgate still gets let through. That's worth a great deal.",
    { face:"hattie_i3", dir:"down" },
    "Hattie: At Silver you come off the Circuit and choose a hall to call home. Most come back to where they started, if they can.",
    { choose:[
      { label:"So I'd have to leave the Ford too, for years?", then:[ { face:"hattie_i3", dir:"@wren" }, "Hattie: Every hunter does, Calder. The mill will still be here, and so will your dad. I'd bet on that wheel outlasting all of us." ] },
      { label:"I'd go. I want to see every one of those places.", sets:"b1_int_bold", then:[ { face:"hattie_i3", dir:"@wren" }, "Hattie: You say that now. Wait till you're sleeping in a wet barn in Holdfast. But yes, it's worth seeing." ] },
      { label:"Do the nations like that? Hunters they can't order about?", then:[ { face:"hattie_i3", dir:"@wren" }, "Hattie: They hate it, and they put up with it, because when a crowned wild comes down on them, the Covenant is who they send for." ] },
    ] },
    { face:"teo_i3", dir:"right" }, { wait:700 }, { face:"hattie_i3", dir:"right" }, { wait:500 },
    "Teo: How many hunters work out of this hall now, Hattie? Real ones, I mean. Not you.",
    { face:"hattie_i3", dir:"@teo_i3" },
    "Hattie: None, Teo, not since the fire. Hollin's Cross lends us one in a bad winter, and the rest of the year it's me and the town wall.",
    "Hattie: That's why I teach you lot every winter. Some of you will sit the trials one day, and I'm hoping some of you will stay.",
    { face:"hattie_i3", dir:"down" },
    "Hattie: Now go and look at the map properly, all of you. I'll be asking questions before anyone goes home.",
    { move:"hattie_i3", to:"#map_aside", speed:1.8, limp:true, nowait:true }
  ],
  // The six regions (seven pokes: the Hearthvale is two tiles). Each nation counts once toward the two the door wants.
  ...(() => { const o = {}, nation = (k, line) => { o["b1_int_map_" + k] = [ line,
      { text:[], when:"b1_im_one", unless:"b1_im_" + k, sets:"b1_im_two" }, { text:[], unless:"b1_im_one", sets:"b1_im_one" }, { text:[], sets:"b1_im_" + k } ]; };
    o.b1_int_map_hearth = [ "The Hearthvale, painted green, with the Brindle down the middle in blue. Someone's left a floury thumbprint where the Ford is.", { text:[], sets:"b1_im_hearth" } ];
    nation("fire", "The Pyrrhen Dominion: fire. Cindergate is painted as a red tower with a flag on it, and soldiers drawn all along the border.");
    nation("water", "The Tidewater League: water. Saltmere sits on the coast in a knot of blue canals. Every river on the map ends up there.");
    nation("earth", "Holdfast: earth. Grey mountains, and a great gate drawn into the side of one. That's Deepgate, the city inside the rock.");
    nation("wind", "Skyreach: wind. The painter ran out of wall and drew islands floating off the top. Highcourt is the biggest of them.");
    nation("lightning", "The Stormcourt of Vol: lightning. Thunderhold sits under a painted thundercloud, with a temple spire poking up into it.");
    return o; })(),
  b1_int_pegs: ["Eight pegs by the door for hunters' coats. Hattie's is the only one with anything hanging on it."],
  b1_int_teo_map: ["Teo: I've copied the whole map onto my slate. I'm sitting the trials at seventeen, and Hattie says I'll pass if I stop worrying."],
  b1_int_jessa_map: ["Jessa: Five winters, and you still haven't beaten me at cards. You can try again after the map, if you like."],
  b1_int_hattie_map: ["Hattie: Look properly, Calder. I'll be asking you something about that map before you go home, and wrong answers sweep the hall."],
  b1_int_sim_map: ["Sim's copying the map onto the back of his hand in charcoal. He's got as far as the river."],   // draft
  b1_int_map_door: ["Hattie: Not yet, Calder. Find the Hearthvale on that map, and two of the nations, then you can go."],   // draft
  b1_int_quiz: [
    { move:"hattie_i3", path:[[11,6],[8,7]], speed:2.2, limp:true }, { face:"hattie_i3", dir:"@wren" }, { face:"wren", dir:"@hattie_i3" },
    "Hattie: Not so fast, Calder. Where's Cindergate, and who rules it?",
    { choose:[
      { label:"In the Pyrrhen Dominion. The Regent rules it, with his army.", sets:"b1_int_quiz_right", then:[ "Hattie: Correct. You can go home without a broom tonight. Mind the steps." ] },
      { label:"In the Tidewater League, by the canals?", then:[ "Hattie: That's Saltmere you're thinking of. Cindergate is the Dominion's, and the Regent rules it. The broom's behind the door.",
        { move:"wren", path:[[4,7],[9,7],[4,7],[6,7]], speed:1.4 }, { fx:"puff", at:[5,7] }, { fx:"puff", at:[8,7] } ] },
      { label:"Somewhere with a lot of soldiers?", then:[ "Hattie: That's half an answer. It's in the Pyrrhen Dominion, and the Regent rules it. Half a sweep, then: just the front step.",
        { move:"wren", path:[[5,8],[8,8],[6,8]], speed:1.4 }, { fx:"puff", at:[7,8] } ] },
    ] },
    { fx:"fadeout", ms:1600 },
    { sets:"b1_int4" },
    { warp:{ map:"hearthvale", x:64, y:56, dir:"down" } },
    { chapter:"The Years Between", title:"Two summers later" },
    { fx:"fadein", ms:1400 },
    { text:"b1_int_seven" }
  ],
  // I4. The Seven Exalted
  b1_int_seven: [
    { move:"wren", path:[[64,60],[69,60],[69,63]], speed:2.2 }, { face:"wren", dir:"left" },
    { cam:"#tally", speed:3 }, { wait:500 },
    "Carter: News from Hollin's Cross. Gorran Stoneheart held back a rockslide on the Kettle Pass for three days, so a whole caravan got through.",
    "Pruett: Held back half a mountain with what, his bare hands?",
    "Carter: With his cards. He's the Holdfast man among the Seven Exalted, and they say nobody alive plays earth like him.",
    "Washer: Is there anything else in it?",
    "Carter: Neris Saltwind turned a storm away from Saltmere harbour, and the League is paying the Covenant a fortune for it.",
    "Pruett: Of course they are. Nobody in Saltmere does anything for free, and it seems the Exalted don't either.",
    { face:"tilly_i4", dir:"@hesk_i4" }, { face:"hesk_i4", dir:"@tilly_i4" }, { wait:500 },
    "Tilly: Hesk, who are the Seven Exalted? Everybody keeps talking about them.",
    "Hesk: They're the seven strongest hunters in the world, Tilly. They sit at the very top of the Covenant and decide what it does.",
    "Hesk: There are only ever seven. When one of them dies or steps down, the other six vote on which hunter takes the empty seat.",
    "Tilly: Is the lady who saved us one of them?",
    "Hesk: She's the first of them: Seraphine Vael. People call her the Lantern, and you won't find a town with a bad word for her.",
    { face:"washer_i4", dir:"up" }, { wait:800 },
    "Washer: And they shouldn't have one. She saved this town. I was standing by that well when the fire went out.",
    { face:"washer_i4", dir:"@pruett_i4" },
    "Pruett: She saved half of it. The other half was already burning when she got here, and two of our hunters were dead.",
    { face:"hesk_i4", dir:"@pruett_i4" }, { face:"tilly_i4", dir:"@pruett_i4" }, { face:"carter_i4", dir:"@pruett_i4" }, { face:"wren", dir:"@pruett_i4" }, { wait:1000 },
    "Washer: Keep your voice down saying things like that in this square, Pruett. People lost family here.",
    "Pruett: I lost a barn and half a flock. I'm only saying there are seven of them for the whole world, and we come a long way down the list.",
    { choose:[
      { label:"She came as fast as anyone could have. I was there.", sets:"b1_int_defended", then:[ { face:"pruett_i4", dir:"@wren" },
        "Pruett: Maybe so, Calder. You were closer to it than I was. I'm only saying how it looked from my farm.", "Washer: There. Now leave it be, the pair of you." ] },
      { label:"Pruett's got a point. Nobody's come to help since, either.", then:[ { face:"washer_i4", dir:"@wren" },
        "Washer: Don't you start as well, Wren Calder. Your dad would have something to say about that.", "Pruett: The miller's {son|daughter|child} has more sense than most of this square." ] },
      { label:"(Keep listening.)", then:[] },
    ] },
    { face:"carter_i4", dir:"right" },
    "Carter: It says here the Skyreach princes are bidding for Aeris Calloway again, as if he were a prize horse at a fair.",
    "Pruett: There, you see? Princes pay for them, the League pays for them, and a town like ours waits its turn.",
    { text:"b1_int_seven_end" }
  ],
  b1_int_seven_end: [
    { face:"hesk_i4", dir:"up" }, { sfx:"chalk" }, { wait:700 },
    "Hesk: That's four sightings this year, one more than last year. I'll keep counting, and maybe somebody at the hall will read it.",
    "Seraphine came to the mill first. She knelt by the pond and held your wrists until they stopped shaking. You've never told anyone that.",
    { cam:"wren", speed:3 },
    { move:"wren", path:[[69,64],[76,64]], speed:2 }, { face:"wren", dir:"right" },
    { tint:"#fffaf0", a:1, ms:1800 },
    { sets:"b1_int_done" },
    { warp:{ map:"house", x:5, y:6, dir:"up" } },
    { chapter:"Chapter 1", title:"Spring" },
    { fx:"fadein", ms:1400 },
    "Spring, ten years after the fire.",   // Story's change (sheet I4 beat 6), moved here from P9
    "Morning at Calder Mill. The wheel's turning, the sluice is sticking, and there's flour in everything."
  ],
  b1_int_seven_hesk: ["Hesk's chalk squeaks on the post. He doesn't look round."],   // draft
  b1_int_seven_tilly: ["Tilly's holding on to Hesk's sleeve with both hands."],   // draft
  b1_int_seven_cart: ["The carter's cart, a news sheet folded on the seat."],   // draft
  b1_int_seven_carter: ["The carter shakes his news sheet flat and squints at the small print."],   // draft
  b1_int_seven_pruett: ["Pruett leans on the cart wheel with his arms folded."],   // draft
  b1_int_seven_washer: ["The washer has a basket on her hip and an opinion ready."],   // draft
  b1_int_stall: ["A market stall: summer apples, onions, a bolt of blue cloth."],   // draft
});
// The five "take it?" choices: the line before the choice (Hattie's second) stays up as the prompt.
for (const el of ["fire", "water", "earth", "wind", "lightning"]) RPG_TEXT["b1_int_take_" + el] = [ { choose:[
  { label:"Take this box", then:[ { element:el }, { text:"b1_int_took" } ] },
  { label:"Look at the others", then:[] } ] } ];

/* ---- Chapter select for playtests (designer, 2026-12-28: "swap between chapters at will"). Header button "Chapters" and the
   start screen open it (rpgChaptersHTML / rpgJumpChapter in rpg/explore.js). A jump starts a fresh save at that chapter's
   opening: every flag the earlier chapters set, worked out at jump time so it keeps up with the story:
     - `sets` in every text key whose name starts with an earlier chapter's prefix (b1_pro_, b1_int_, b1_ch1_ ...), choices left out;
     - scene_<id> for every map scene whose text is such a key (and the hand-listed `scenes`);
     - the chapter's `flags`: what NPC talks, signs, trainers (their `flag`) and choices set (keep these lists up to date:
       smoke.js fails if a chapter key sets a flag no chapter covers);
     - Ch 5's jar and wild for the picked element only (EL_WILD);
     - cards from earlier `give` steps that pass their conditions.
   `open` names the key holding the chapter card (`from`) and the card's chapter: the jump plays from that card on (warps skipped). */
RPG_STORY.chapters = [
  { id:"pro", title:"Prologue: The Fire", prefix:"b1_pro_", flags:["b1_gate_out"], scenes:["b1_gate"], fresh:true },
  { id:"int", title:"The Years Between", prefix:"b1_int_", flags:[], at:["hall_ford", 6, 8, "up"], open:{ key:"b1_int_start" } },
  { id:"ch1", title:"Chapter 1: Spring", prefix:"b1_ch1_", flags:["b1_tin", "b1_dad_talk1", "b1_grain", "b1_job_hopper", "b1_job_sacks", "b1_flour_up", "b1_ate", "b1_eat_ok"],
    at:["house", 5, 6, "up"], open:{ from:"b1_int_seven_end", chapter:"Chapter 1" }, picked:true },
  { id:"ch2", title:"Chapter 2: The Notice Board", prefix:"b1_ch2_", flags:["b1_hesk2", "b1_signed", "b1_read_notice", "b1_sowerby"],
    at:["hearthvale", 110, 67, "left"], open:{ card:["Chapter 2", "The Notice Board"] } },
  { id:"ch3", title:"Chapter 3: Practice", prefix:"b1_ch3_", flags:["b1_duel1"], at:["house", 5, 6, "up"], open:{ from:"b1_ch2_supper", chapter:"Chapter 3" } },
  { id:"ch4", title:"Chapter 4: The Examiner", prefix:"b1_ch4_", flags:[], at:["hearthvale", 69, 59, "right"], open:{ from:"b1_ch3_trials", chapter:"Chapter 4" } },
  { id:"ch5", title:"Chapter 5: Day One", prefix:"b1_ch5_", flags:["b1_ada_done", "b1_helped_ada"], at:["house", 5, 6, "up"], open:{ from:"b1_ch4_home", chapter:"Chapter 5" } },
  { id:"ch6", title:"Chapter 6: The Draw", prefix:"b1_ch6_", flags:[], at:["hearthvale", 84, 82, "up"], open:{ from:"b1_ch5_back", chapter:"Chapter 6" } },
  { id:"ch7", title:"Chapter 7: Jessa", prefix:"b1_ch7_", flags:["b1_jessa_beaten", "b1_jessa_follow"], at:["house", 5, 5, "down"], open:{ from:"b1_ch6_stairs", chapter:"Chapter 7" } },
  { id:"ch8", title:"Chapter 8: The Final", prefix:"b1_ch8_", flags:["b1_coll_beaten", "b1_pell_beaten"], at:["house", 5, 6, "up"], open:{ from:"b1_ch7_home", chapter:"Chapter 8" } },
  { id:"ch9", title:"Chapter 9: Four Tins", prefix:"b1_ch9_", flags:[], at:["hearthvale", 75, 62, "up"], open:{ from:"b1_ch8_won", chapter:"Chapter 9" } }
];
RPG_STORY.EL_WILD = { lightning:"beetle", wind:"mouse", water:"reed", fire:"smoulder", earth:"thornback" };
// The save state at the start of chapter i (index into RPG_STORY.chapters) for element el: { flags, gives }.
function rpgChapterState(i, el){
  const C = RPG_STORY.chapters, flags = {}, gives = [], set = f => { flags[f] = true; };
  const wilds = Object.values(RPG_STORY.EL_WILD), jarOrWild = f => /^b1_jar_/.test(f) || wilds.some(w => f === w + "_gone" || f === w + "_beaten");
  const walk = (list, pre) => { for (const e of list || []){ if (!e || typeof e !== "object") continue;
    for (const f of rpgList(e.sets)) if (!jarOrWild(f)) pre.push(f);
    if (e.give) gives.push({ card:e.give, when:e.when, unless:e.unless });
    if (Array.isArray(e.text)) walk(e.text.map(x => x && typeof x === "object" && !x.when && !x.unless && (e.when || e.unless) ? Object.assign({ when:e.when, unless:e.unless }, x) : x), pre); } };
  for (let k = 0; k < i; k++){ const c = C[k], pre = [];
    for (const [key, list] of Object.entries(RPG_TEXT)) if (key.startsWith(c.prefix) && Array.isArray(list)) walk(list, pre);
    pre.forEach(set); (c.flags || []).forEach(set); (c.scenes || []).forEach(id => set("scene_" + id));
    for (const m of Object.values(RPG_MAPS)) for (const sc of m.scenes || []) if (typeof sc.text === "string" && sc.text.startsWith(c.prefix)){ set("scene_" + sc.id); rpgList(sc.sets).forEach(set); }
    if (c.id === "int") set("b1_el_" + el);
    if (c.id === "ch5"){ const w = RPG_STORY.EL_WILD[el]; set("b1_jar_" + el); set(w + "_gone"); set(w + "_beaten"); } }
  return { flags, gives };
}
