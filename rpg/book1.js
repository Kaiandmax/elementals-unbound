/* ---------------- RPG layer: Book 1, "The Trials", as the demo (owner: Game Dev; every word is Story's) ----------------
   Story's chapter plan: https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC (Prologue + Chapters 1-9). This file places
   Book 1's people, scenes, gates, doors and lighting in Brindle Ford, Calder Mill and the trials fields.
   The words below are GAME DEV DRAFTS adapted from the plan so the demo plays end to end: Story replaces them by key
   (b1_*) from story/data/*.js with Object.assign(RPG_TEXT, {...}), or edits them here. Formats: the header of rpg/maps.js
   (text, choices, NPC states) and rpg/actors.js (routes, followers, scene steps, doors, time of day).

   Flags, in story order:
     Prologue  b1_card (Mads gives the card) · b1_bell · b1_stag_in · b1_hob_down · b1_mads_down · b1_dad_gone · b1_hid (reeds;
               dawn) · b1_sera · b1_stag_gone · b1_dad_back · b1_pro_done
     Ch 1      b1_tin · b1_dad_talk1 · b1_tilly_in · b1_tilly_done · b1_flour
     Ch 2      b1_signed · b1_read_notice · b1_sowerby · b1_jessa_met · b1_ch3 (set at home)
     Ch 3      b1_duel1 · b1_duel2 · b1_sprite_out · b1_sprite_gone · b1_hopefuls · b1_ch3_done · b1_ch4
     Ch 4      b1_barge_in · b1_landed · b1_inn · b1_ch5 (home)
     Ch 5      b1_rules · b1_bound · b1_ada_done (b1_helped_ada: remembered) · b1_ch5_done (dusk bell)
     Ch 6      b1_drawn · b1_ch7 (home)
     Ch 7      b1_jessa_beaten · b1_jessa_follow | b1_jessa_letbe (remembered) · b1_ch7_done · b1_ch8 (home)
     Ch 8      b1_coll_beaten · b1_final (b1_pell_beaten | b1_pell_won) · b1_ch8_done
     Ch 9      b1_badges (= b1_licensed, the Tin rank) · b1_done (end of Book 1; the gates open) */

(function(){
  const HV = RPG_REGIONS.hearthvale, M = RPG_MAPS;
  const npc = (list, o) => list.push(o);
  const town = o => npc(HV.npcs, o);
  // Ambient townsfolk say something about the day; `days` is [flag, key] pairs, latest first.
  const days = (pairs, last) => [...pairs.map(([f, k]) => ({ when:f, text:k })), ...(last ? [{ text:last }] : [])];

  /* ---- Lighting, music, gates, doors ---- */
  HV.tod = [
    { unless:"b1_bell", mode:"dusk" },
    { unless:"b1_hid", mode:"fire" },
    { unless:"b1_pro_done", mode:"dawn" },
    { when:"b1_landed", unless:"b1_ch5", mode:"night" },
    { when:"b1_ch4", unless:"b1_ch5", mode:"dusk" },
    { when:"b1_ch5_done", unless:"b1_ch7", mode:"night" },
    { when:"b1_final", unless:"b1_ch8_done", mode:"night" },
    { when:"b1_badges", unless:"b1_done", mode:"night" },
    { when:"b1_ch8_done", unless:"b1_done", mode:"dusk" },
  ];
  HV.musicBy = [
    { when:"b1_bell", unless:"b1_hid", music:"battle-crowned" },
    { when:"b1_sera", unless:"b1_pro_done", music:"seraphine" },
    { when:"b1_hid", unless:"b1_pro_done", music:"cold-open" },
    { when:"b1_ch8_done", unless:"b1_done", music:"homecoming", rect:[52,46,92,66] },
    { when:"b1_ch7", unless:"b1_final", music:"battle-tournament", rect:[52,46,92,66] },
  ];
  M.house.musicBy = [ { when:"b1_badges", unless:"b1_done", music:"homecoming" } ];
  const lamplit = list => list.map(([when, unless]) => ({ when, unless, mode:"lamplit" }));
  M.house.tod = lamplit([["b1_landed", "b1_ch5"], ["b1_drawn", "b1_ch7"], ["b1_ch7_done", "b1_ch8"], ["b1_badges", "b1_done"]]);
  M.hall_ford.tod = lamplit([["b1_ch5_done", "b1_ch7"], ["b1_final", "b1_ch8_done"]]);
  M.inn_ford.tod = lamplit([["b1_landed", "b1_ch5"], ["b1_ch5_done", "b1_ch7"], ["b1_final", "b1_ch8_done"]]);
  M.tanner_house.tod = [{ mode:"lamplit" }];

  // Gates: a sign on the gate tile is solid, so a closed gate is a sign with words.
  HV.signs.push(
    { x:65, y:46, text:"b1_gate_north_fair", unless:"b1_bell" },
    { x:65, y:46, text:"b1_gate_north", when:"b1_pro_done", unless:"b1_done" },
    { x:64, y:66, text:"b1_gate_south", unless:"b1_rules" },
    { x:64, y:66, text:"b1_gate_south_shut", when:"b1_ch5_done", unless:"b1_done" },
    { x:92, y:56, text:"b1_gate_east", unless:"b1_done" },
    { x:59, y:51, text:"b1_sign_tally" },
    { x:63, y:57, text:"b1_sign_landing" },
  );
  // The doors that open close during the fire; the rest say why they're shut.
  for (const w of HV.warps) if (["house", "hall_ford", "inn_ford"].includes(w.to)) w.when = "b1_pro_done";
  const fire = [ { unless:"b1_bell", text:"b1_door_fair" }, { when:"b1_bell", unless:"b1_pro_done", text:"b1_door_fire" } ];
  HV.doors = {
    "54,43": [ { unless:"b1_bell", text:"b1_door_mill_fair" }, { when:"b1_bell", unless:"b1_pro_done", text:"b1_door_mill_fire" } ],
    "60,50": fire, "76,54": fire,
    "53,49": [ ...fire, "b1_door_weaver" ], "68,49": [ ...fire, "b1_door_gatehouse" ], "75,49": [ ...fire, "b1_door_singer" ],
    "81,49": [ ...fire, "b1_door_barn" ], "85,49": [ ...fire, "b1_door_cat" ], "84,54": [ ...fire, "b1_door_smithy" ],
    "89,54": [ ...fire, "b1_door_bakery" ], "55,60": [ ...fire, "b1_door_tanner" ], "61,60": [ ...fire, "b1_door_washing" ],
    "75,60": [ ...fire, "b1_door_burnt" ], "80,60": [ ...fire, "b1_door_notbuying" ], "83,60": [ ...fire, "b1_door_snoring" ],
    "88,60": [ ...fire, "b1_door_boots" ],
  };

  /* ---- Prologue: the harvest fair, the fire, the reeds, dawn ---- */
  town({ id:"bea_small", x:60, y:56, dir:"up", px:"char_bea", size:30, follow:true, unless:"b1_pro_done", talk:"b1_pro_bea" });
  town({ id:"dad_fair", x:59, y:53, dir:"right", unless:"b1_dad_gone", talk:"b1_pro_dad" });
  town({ id:"mads_fair", x:64, y:53, dir:"left", unless:"b1_mads_down", talk:[ { when:"b1_card", text:"b1_pro_mads_after" }, { text:"b1_pro_mads", sets:"b1_card" } ] });
  town({ id:"hob_fair", x:67, y:53, dir:"down", unless:"b1_hob_down", talk:"b1_pro_hob" });
  town({ id:"ilse_fair", x:68, y:54, dir:"left", unless:"b1_hob_down", talk:"b1_pro_ilse" });
  town({ id:"folk_fair1", x:59, y:52, dir:"right", unless:"b1_bell", route:{ pts:[[59,52],[64,52]], wait:1800, speed:1 }, talk:"b1_pro_folk1" });
  town({ id:"folk_fair2", x:55, y:56, dir:"right", unless:"b1_bell", route:{ pts:[[55,56],[68,56]], wait:1200 }, talk:"b1_pro_folk2" });
  town({ id:"folk_fair3", x:56, y:53, dir:"up", unless:"b1_bell", talk:"b1_pro_folk3" });
  town({ id:"folk_fair4", x:66, y:61, dir:"right", unless:"b1_bell", talk:"b1_pro_folk4" });
  town({ id:"keeper_fair", x:75, y:55, dir:"down", unless:"b1_bell", talk:"b1_pro_folk5" });
  // the attack
  town({ id:"stag_walk", x:89, y:56, dir:"left", px:"mon_stag", size:0.95, when:"b1_bell", unless:"b1_stag_in", talk:"b1_hound_growl" });
  town({ id:"stag_sq", x:67, y:55, dir:"left", px:"mon_stag", size:0.95, when:"b1_stag_in", unless:"b1_hid", talk:"b1_stag_look" });
  for (const [i, x, y] of [[1, 71, 55], [2, 71, 56], [3, 71, 57], [7, 69, 51], ...[62,63,64,65,66,67,68,69].map((x, i) => [10 + i, x, 36])])
    town({ id:"hound_t" + i, x, y, dir:"left", px:"mon_hound", size:0.6, when:"b1_bell", unless:"b1_hid", talk:"b1_hound_growl" });
  for (const [i, x, y] of [[1, 57, 50], [2, 57, 49], [3, 64, 55], [4, 54, 56], [5, 69, 52]])
    town({ id:"fire_" + i, x, y, px:"fx_fire", when:"b1_bell", unless:"b1_hid", talk:"b1_fire_lane" });
  // dawn at the mill
  for (const [i, x, y] of [[1, 55, 45], [2, 53, 44], [3, 59, 45]])
    town({ id:"hound_m" + i, x, y, dir:"right", px:"mon_hound", size:0.6, when:"b1_hid", unless:"b1_stag_gone", talk:"b1_hound_growl" });
  town({ id:"stag_mill", x:57, y:46, dir:"left", px:"mon_stag", size:0.95, when:"b1_hid", unless:"b1_stag_gone",
        talk:"b1_pro_stag", trainer:"b1_stag", flag:"b1_stag_held", win:"b1_pro_saved", lose:"b1_pro_saved" });
  town({ id:"seraphine", x:60, y:45, dir:"left", when:"b1_sera", unless:"b1_pro_done", talk:"b1_pro_sera" });
  town({ id:"dad_dawn", x:57, y:47, dir:"up", when:"b1_dad_back", unless:"b1_pro_done", talk:"b1_pro_dad_dawn" });
  HV.scenes.push(
    { id:"b1_open", unless:"b1_card", text:"b1_pro_open" },
    { id:"b1_out", area:[62,34,69,45], when:"b1_bell", text:"b1_pro_meadow" },
    { id:"b1_hide", area:[52,35,61,40], when:"b1_bell", unless:"b1_hid", text:"b1_pro_hide" },
  );

  /* ---- The town after the Prologue: people with somewhere to be ---- */
  const D = (k) => "b1_" + k;
  town({ id:"hattie_town", x:56, y:56, dir:"right", when:"b1_pro_done", unless:"b1_ch5",
         route:{ pts:[[56,56],[68,56],[68,57],[74,57],[74,56],[56,56]], loop:true, wait:1400, speed:1.2 },
         ambient:{ text:"b1_bark_hattie" }, talk:days([["b1_ch4", D("hattie_ch4")], ["b1_ch3", D("hattie_ch3")]], D("hattie_ch1")) });
  town({ id:"hattie_late", x:62, y:57, dir:"down", when:"b1_ch5_done", unless:"b1_ch8_done", talk:days([["b1_ch8", D("hattie_ch8")], ["b1_ch7", D("hattie_ch7")]], D("hattie_ch6")) });
  town({ id:"tilly_town", x:60, y:52, dir:"right", when:"b1_flour", unless:"b1_ch5",
         route:{ pts:[[60,52],[64,52],[64,55],[60,55]], loop:true, wait:300, speed:2.2 }, ambient:{ text:"b1_bark_tilly" }, talk:days([["b1_ch3", D("tilly_ch3")]], D("tilly_ch2")) });
  town({ id:"hesk", x:58, y:51, dir:"down", when:"b1_pro_done", talk:days([["b1_ch7", D("hesk_ch7")], ["b1_ch5", D("hesk_ch5")]], D("hesk_ch2")) });
  town({ id:"carter", x:74, y:56, dir:"right", when:"b1_pro_done", route:{ pts:[[74,56],[90,56]], wait:2200, speed:1.1 },
         talk:days([["b1_ch8", D("carter_ch8")], ["b1_ch5", D("carter_ch5")], ["b1_ch4", D("carter_ch4")]], D("carter_ch1")) });
  town({ id:"washer", x:54, y:61, dir:"right", when:"b1_pro_done", route:{ pts:[[54,61],[63,61]], wait:2600, speed:0.9 }, talk:days([["b1_ch6", D("washer_ch6")]], D("washer_ch1")) });
  town({ id:"walker_e", x:73, y:61, dir:"right", when:"b1_pro_done", route:{ pts:[[73,61],[90,61]], wait:1800, speed:1 }, talk:days([["b1_ch5", D("walker_ch5")]], D("walker_ch1")) });
  town({ id:"smith", x:83, y:55, dir:"down", when:"b1_pro_done", talk:days([["b1_ch5", D("smith_ch5")]], D("smith_ch1")) });
  town({ id:"baker", x:88, y:55, dir:"down", when:"b1_pro_done", talk:[ { when:"b1_flour", text:"b1_baker_after" }, { when:"b1_dad_talk1", text:"b1_baker_flour", sets:"b1_flour" }, { text:"b1_baker_early" } ] });
  town({ id:"fisher", x:67, y:62, dir:"right", when:"b1_pro_done", unless:"b1_ch4", talk:"b1_fisher" });
  town({ id:"gatekeeper", x:66, y:50, dir:"down", when:"b1_pro_done", talk:days([["b1_done", D("gate_done")]], D("gate_ch1")) });
  town({ id:"watch", x:90, y:57, dir:"left", when:"b1_pro_done", talk:"b1_watch" });
  // out in the Hearthvale: people on the roads
  town({ id:"farmhand", x:64, y:70, dir:"down", when:"b1_pro_done", route:{ pts:[[64,70],[64,80]], wait:2400, speed:1 }, talk:"b1_farmhand" });
  town({ id:"drover", x:96, y:55, dir:"right", when:"b1_pro_done", route:{ pts:[[96,55],[110,52],[124,56]], wait:3000, speed:1.1 }, talk:"b1_drover" });
  town({ id:"angler", x:68, y:30, dir:"down", when:"b1_pro_done", route:{ pts:[[68,30],[68,25]], wait:4000, speed:0.7 }, talk:"b1_angler" });

  /* ---- Chapter 3: the river meadow below the mill ---- */
  town({ id:"jessa_m1", x:66, y:39, dir:"left", when:"b1_ch3", unless:"b1_duel1", talk:"b1_jessa_m1", trainer:"b1_jessa1", flag:"b1_duel1", lostFlag:"b1_duel1", win:"b1_jessa1_win", lose:"b1_jessa1_lose" });
  town({ id:"jessa_m2", x:66, y:39, dir:"left", when:"b1_duel1", unless:"b1_duel2", talk:"b1_jessa_m2", trainer:"b1_jessa2", flag:"b1_duel2", lostFlag:"b1_duel2", win:"b1_jessa2_end", lose:"b1_jessa2_end" });
  town({ id:"jessa_m3", x:66, y:39, dir:"left", when:"b1_duel2", unless:"b1_ch4", talk:"b1_jessa_m3" });
  town({ id:"grass_sprite", x:63, y:42, dir:"right", px:"mon_wind1", sprite:"bird", when:"b1_sprite_out", unless:"b1_sprite_gone", talk:"b1_sprite", trainer:"b1_sprite", flag:"b1_sprite_gone", win:"b1_sprite_win" });
  town({ id:"coll_arrive", x:65, y:35, dir:"down", when:"b1_hopefuls", unless:"b1_ch4", talk:"b1_coll_meadow" });
  town({ id:"ada_arrive", x:66, y:35, dir:"down", when:"b1_hopefuls", unless:"b1_ch4", talk:"b1_ada_meadow" });

  /* ---- Chapter 4: the evening barge ---- */
  const crowd = (pre, when, unless, spots) => spots.forEach(([x, y, dir, k], i) => town({ id:pre + i, x, y, dir, when, unless, talk:k }));
  crowd("crowd_land", "b1_ch4", "b1_ch5", [[65,59,"right","b1_crowd_land1"], [66,58,"down","b1_crowd_land2"], [68,60,"right","b1_crowd_land3"], [65,62,"right","b1_crowd_land4"], [64,60,"right","b1_crowd_land5"]]);
  town({ id:"tilly_land", x:67, y:59, dir:"right", size:32, when:"b1_ch4", unless:"b1_ch5", talk:"b1_tilly_land" });
  town({ id:"jessa_land", x:66, y:63, dir:"right", when:"b1_ch4", unless:"b1_ch5", talk:"b1_jessa_land" });
  town({ id:"barge_arrive", float:true, x:71, y:71, dir:"down", px:"deco_barge", size:0.72, when:"b1_ch4", unless:"b1_barge_in", talk:"b1_barge" });
  town({ id:"barge", float:true, x:71, y:63, dir:"down", px:"deco_barge", size:0.72, when:"b1_barge_in", unless:"b1_ch5_done", talk:"b1_barge" });
  town({ id:"mads_step", float:true, x:71, y:62, dir:"left", when:"b1_barge_in", unless:"b1_landed", talk:"b1_mads_silent" });
  town({ id:"pell_step", float:true, x:72, y:63, dir:"left", when:"b1_barge_in", unless:"b1_landed", talk:"b1_pell_hotwater" });
  town({ id:"mads_land", x:63, y:56, dir:"up", when:"b1_landed", unless:"b1_ch5", talk:"b1_mads_silent" });
  HV.scenes.push({ id:"b1_landing", area:[64,57,69,64], when:"b1_ch4", unless:"b1_landed", text:"b1_landing" });

  /* ---- Chapter 5: day one, the bound-wild test ---- */
  crowd("hope_", "b1_ch5", "b1_rules", [[57,54,"up","b1_hopeful1"], [59,53,"up","b1_hopeful2"], [64,54,"up","b1_hopeful3"], [66,54,"up","b1_hopeful4"]]);
  town({ id:"hattie_rules", x:62, y:52, dir:"down", when:"b1_ch5", unless:"b1_rules", talk:"b1_hattie_rules" });
  town({ id:"jessa_rules", x:60, y:54, dir:"up", when:"b1_ch5", unless:"b1_rules", talk:"b1_jessa_rules" });
  town({ id:"pell_rules", x:65, y:53, dir:"left", when:"b1_ch5", unless:"b1_rules", talk:"b1_pell_rules" });
  town({ id:"coll_rules", x:64, y:53, dir:"up", when:"b1_ch5", unless:"b1_rules", talk:"b1_coll_rules" });
  town({ id:"ada_rules", x:63, y:55, dir:"up", when:"b1_ch5", unless:"b1_rules", talk:"b1_ada_rules" });
  HV.scenes.push({ id:"b1_rules", area:[55,51,69,55], when:"b1_ch5", unless:"b1_rules", text:"b1_rules" });
  town({ id:"mads_wall", x:62, y:65, dir:"down", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_mads_wall" });
  town({ id:"hattie_gate", x:63, y:64, dir:"down", when:"b1_rules", unless:"b1_ch5_done",
         talk:[ { when:"b1_bound", text:"b1_hattie_back" }, { text:"b1_hattie_notyet" } ] });
  town({ id:"reed_sprite", x:69, y:74, dir:"left", px:"mon_water3", sprite:"blob", when:"b1_rules", unless:"b1_bound", talk:"b1_reed", trainer:"b1_reed", flag:"b1_reed_beaten", win:"b1_reed_win" });
  town({ id:"ada_hurt", x:52, y:79, dir:"right", when:"b1_rules", unless:"b1_ada_done", talk:"b1_ada_hurt" });
  town({ id:"pell_field", x:60, y:70, dir:"down", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_pell_field" });
  town({ id:"jessa_field", x:76, y:83, dir:"up", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_jessa_field" });
  town({ id:"coll_field", x:83, y:71, dir:"left", when:"b1_rules", unless:"b1_ch5_done", talk:"b1_coll_field" });
  town({ id:"jessa_late", x:64, y:68, dir:"up", when:"b1_bound", unless:"b1_ch5_done", talk:"b1_jessa_field" });

  /* ---- Chapters 7-9: the bracket in the square, the badges ---- */
  crowd("crowd_sq", "b1_ch7", "b1_final", [[60,52,"down","b1_crowd_sq1"], [57,55,"right","b1_crowd_sq2"], [59,52,"down","b1_crowd_sq3"], [66,55,"left","b1_crowd_sq4"], [68,54,"left","b1_crowd_sq5"], [60,56,"up","b1_crowd_sq6"]]);
  town({ id:"dad_sq", x:64, y:52, dir:"down", when:"b1_ch7", unless:"b1_final", talk:"b1_dad_sq" });
  town({ id:"tilly_sq", x:65, y:52, dir:"down", size:32, when:"b1_ch7", unless:"b1_final", talk:"b1_tilly_sq" });
  town({ id:"hattie_sq", x:62, y:52, dir:"down", when:"b1_ch7", unless:"b1_final", talk:"b1_hattie_sq" });
  town({ id:"jessa_duel", x:63, y:54, dir:"left", when:"b1_ch7", unless:"b1_jessa_beaten", talk:"b1_jessa_duel", trainer:"b1_jessa3", flag:"b1_jessa_beaten", win:"b1_jessa3_win" });
  town({ id:"jessa_pass", x:54, y:57, dir:"right", when:"b1_jessa_letbe", unless:"b1_ch8", talk:"b1_jessa_cold" });
  town({ id:"coll_semi", x:61, y:54, dir:"down", when:"b1_ch8", unless:"b1_coll_beaten", talk:"b1_coll_semi", trainer:"b1_coll", flag:"b1_coll_beaten", win:"b1_coll_win" });
  town({ id:"pell_final", x:63, y:54, dir:"left", when:"b1_coll_beaten", unless:"b1_final", talk:"b1_pell_final", trainer:"b1_pell", flag:"b1_pell_beaten", lostFlag:"b1_pell_won", win:"b1_pell_win", lose:"b1_pell_lose" });
  town({ id:"ada_sq", x:66, y:53, dir:"left", when:"b1_ch8", unless:"b1_final", talk:"b1_ada_sq" });
  // the badges at dusk
  crowd("crowd_badge", "b1_ch8_done", "b1_done", [[59,53,"right","b1_crowd_badge1"], [57,53,"right","b1_crowd_badge2"], [67,55,"left","b1_crowd_badge3"], [68,53,"left","b1_crowd_badge4"]]);
  town({ id:"hattie_badge", x:62, y:52, dir:"down", when:"b1_ch8_done", unless:"b1_done", talk:"b1_hattie_badge" });
  town({ id:"pell_badge", x:60, y:54, dir:"up", when:"b1_ch8_done", unless:"b1_done", talk:"b1_pell_badge" });
  town({ id:"coll_badge", x:64, y:54, dir:"up", when:"b1_ch8_done", unless:"b1_done", talk:"b1_coll_badge" });
  town({ id:"ada_badge", x:65, y:54, dir:"up", when:"b1_ch8_done", unless:"b1_done", talk:[ { when:"b1_helped_ada", text:"b1_ada_badge_helped" }, { text:"b1_ada_badge" } ] });
  town({ id:"jessa_back", x:55, y:57, dir:"up", when:"b1_ch8_done", unless:"b1_done", talk:[ { when:"b1_jessa_follow", text:"b1_jessa_back_warm" }, { text:"b1_jessa_back" } ] });
  HV.scenes.push({ id:"b1_badges", area:[55,51,69,55], when:"b1_ch8_done", unless:"b1_badges", text:"b1_badges" });
  // after Book 1
  town({ id:"jessa_after", x:56, y:61, dir:"down", when:"b1_done", talk:[ { when:"b1_jessa_follow", text:"b1_jessa_after_warm" }, { text:"b1_jessa_after" } ] });
  town({ id:"pell_after", x:76, y:55, dir:"down", when:"b1_done", talk:"b1_pell_after" });

  /* ---- Calder Mill ---- */
  const H = M.house.npcs;
  npc(H, { id:"dad", x:8, y:2, dir:"down", when:"b1_pro_done", talk:[
    { unless:"b1_dad_talk1", text:"b1_ch1_dad", sets:"b1_dad_talk1" },
    { unless:"b1_flour", text:"b1_dad_flour" }, { unless:"b1_ch3", text:"b1_dad_ch2" }, { unless:"b1_ch4", text:"b1_dad_ch3" },
    { unless:"b1_ch5", text:"b1_dad_ch4" }, { unless:"b1_ch7", text:"b1_dad_ch5" }, { unless:"b1_final", text:"b1_dad_ch7" },
    { unless:"b1_done", text:"b1_dad_ch8" }, { text:"b1_dad_after" } ] });
  npc(H, { id:"bea", x:6, y:4, dir:"left", when:"b1_pro_done", talk:days([["b1_done", D("bea_after")], ["b1_ch8", D("bea_ch8")], ["b1_ch7", D("bea_ch7")], ["b1_ch5", D("bea_ch5")], ["b1_ch3", D("bea_ch3")], ["b1_tilly_done", D("bea_ch1b")]], D("bea_ch1")) });
  npc(H, { id:"tilly_run", x:4, y:7, dir:"up", size:32, when:"b1_tilly_in", unless:"b1_tilly_done", talk:"b1_tilly_house" });
  npc(H, { id:"tilly_kitchen", x:5, y:5, dir:"right", size:32, when:"b1_tilly_done", unless:"b1_flour", talk:"b1_tilly_house" });
  npc(H, { id:"mads_home", x:7, y:3, dir:"left", when:"b1_badges", unless:"b1_done", talk:"b1_mads_home" });
  M.house.scenes.push(
    { id:"b1_home2", when:["b1_signed", "b1_jessa_met"], unless:"b1_ch3", text:"b1_home2" },
    { id:"b1_home4", when:"b1_landed", unless:"b1_ch5", text:"b1_home4" },
    { id:"b1_home6", when:"b1_drawn", unless:"b1_ch7", text:"b1_home6" },
    { id:"b1_home7", when:"b1_ch7_done", unless:"b1_ch8", text:"b1_home7" },
    { id:"b1_home9", when:"b1_badges", unless:"b1_done", text:"b1_home9", end:"b1_end_card" },
  );

  /* ---- The branch hall ---- */
  const B = M.hall_ford.npcs;
  npc(B, { id:"teo", x:3, y:2, dir:"down", when:"b1_pro_done", talk:[ { unless:"b1_signed", text:"b1_teo_sign", sets:"b1_signed" }, ...days([["b1_done", D("teo_after")], ["b1_ch7", D("teo_ch7")], ["b1_ch5", D("teo_ch5")]], D("teo_after_sign")) ] });
  npc(B, { id:"sowerby", x:10, y:2, dir:"down", when:"b1_pro_done", talk:[ { unless:"b1_sowerby", text:"b1_sowerby", sets:"b1_sowerby" }, ...days([["b1_ch8_done", D("sowerby_after")]], D("sowerby_again")) ] });
  npc(B, { id:"jessa_hall", x:6, y:5, dir:"left", when:"b1_flour", unless:"b1_ch3", talk:[ { unless:"b1_jessa_met", text:"b1_jessa_hall", sets:"b1_jessa_met" }, { text:"b1_jessa_hall_again" } ] });
  npc(B, { id:"mads_hall", x:12, y:6, dir:"left", when:"b1_landed", unless:"b1_badges", talk:"b1_mads_hall" });
  for (const [id, x, y, dir] of [["hattie_draw", 7, 4, "down"], ["jessa_draw", 5, 6, "up"], ["pell_draw", 9, 6, "up"], ["coll_draw", 4, 5, "right"], ["ada_draw", 10, 5, "left"], ["hope_draw1", 6, 7, "up"], ["hope_draw2", 8, 7, "up"]])
    npc(B, { id, x, y, dir, when:"b1_ch5_done", unless:"b1_ch7", talk:"b1_" + id });
  npc(B, { id:"pell_counter", x:9, y:4, dir:"up", when:"b1_final", unless:"b1_ch8_done", talk:"b1_pell_counter" });
  M.hall_ford.scenes.push(
    { id:"b1_hall_first", when:"b1_flour", unless:"b1_signed", text:"b1_hall_first" },
    { id:"b1_draw", when:"b1_ch5_done", unless:"b1_drawn", text:"b1_draw" },
  );

  /* ---- The inn ---- */
  const I = M.inn_ford.npcs;
  npc(I, { id:"keeper", x:6, y:2, dir:"down", when:"b1_pro_done", talk:days([["b1_ch8", D("keeper_ch8")], ["b1_landed", D("keeper_ch4")]], D("keeper_ch1")) });
  npc(I, { id:"pell_inn", x:3, y:4, dir:"right", when:"b1_landed", unless:"b1_ch5", talk:"b1_pell_inn", sets:"b1_inn" });
  npc(I, { id:"drinker", x:8, y:4, dir:"left", when:"b1_pro_done", talk:days([["b1_ch7", D("drinker_ch7")], ["b1_ch4", D("drinker_ch4")]], D("drinker_ch1")) });

  /* ---- The Tanners' house (only if you go after Jessa) ---- */
  npc(M.tanner_house.npcs, { id:"jessa_home", x:5, y:2, dir:"down", when:"b1_jessa_follow", unless:"b1_done", talk:"b1_jessa_home_again" });
  M.tanner_house.scenes.push({ id:"b1_tanner", when:"b1_jessa_follow", unless:"b1_ch7_done", text:"b1_jessa_home" });
})();

/* ---------------- Book 1 words: GAME DEV DRAFTS from Story's chapter plan, for Story to rewrite ----------------
   Lines quoted in the plan are kept as written there. Scene steps ({ move }, { sets }, ...) sit between the lines. */
Object.assign(RPG_TEXT, {
  b1_intro: [
    "Brindle Ford. The last walled town before the wild country.",
    "Ten years ago, late summer. The night of the harvest fair."
  ],
  b1_pick_deck: ["Pick the element of the cards Wren will grow up with."],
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
    { move:"stag_walk", path:[[80,56],[70,56],[67,55]], speed:2.4 },
    { sets:"b1_stag_in" },
    "And behind them walks something tall, crowned in fire.",
    "Hob: Crowned! Hunters, to me!",
    { move:"hob_fair", to:[64,54], nowait:true, speed:4 }, { move:"ilse_fair", to:[65,53], nowait:true, speed:4 }, { move:"mads_fair", to:[63,54], speed:4 },
    { fx:"flash", ms:400 },
    "Their cards flare. Light and fire tear across the square.",
    { fx:"shake", ms:900 },
    "Hob goes down. Then Ilse.",
    { sets:"b1_hob_down" },
    { fx:"shake", ms:900 },
    "A burning beam comes down off the nearest roof and pins Mads to the cobbles.",
    { sets:"b1_mads_down" },
    { move:"wren", to:[60,55], speed:4 },
    { move:"dad_fair", to:[60,54], speed:4 },
    { face:"dad_fair", dir:"down" }, { face:"wren", dir:"up" },
    "Dad crouches in front of his children.",
    "Dad: Take Bea home. Hold her hand and don't let go.",
    { move:"dad_fair", path:[[61,54],[63,55]], speed:5 },
    { sets:"b1_dad_gone" },
    "Then he runs into the square, toward the beam."
  ],
  b1_pro_mads_after: ["Mads: Go on, the pair of you. Fair's not over yet."],
  b1_hound_growl: ["A cinder hound, lit from the inside like a coal. It bares its teeth at you. Not that way."],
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
    { move:"wren", path:[[59,40],[58,38],[55,38],[53,38]], speed:3 },
    "You pull Bea down into them and hold her close.",
    { fx:"fadeout", ms:1400 },
    "The town burns. The sky goes orange, then red, then grey.",
    "Bea falls asleep against you. You don't.",
    { sets:"b1_hid" },
    { wait:600 },
    { fx:"fadein", ms:1400 },
    "Near dawn, the fires are lower. The mill door is only a few steps away.",
    { move:"wren", path:[[58,38],[58,44],[57,44]], speed:2 },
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
    { move:"seraphine", to:[58,45], speed:1.6 },
    "She plays one card.",
    { fx:"flash", ms:900 },
    { sets:"b1_stag_gone" },
    "The Stag and every hound in the Ford go out together, like a field of candles.",
    { face:"seraphine", dir:"up" },
    "She kneels in front of you, looks at the card, then at Bea behind you.",
    "Seraphine: You stood in front of her the whole time? Good. You can put your arms down now. It's over.",
    { sets:"b1_dad_back" },
    { move:"dad_dawn", to:[57,45], speed:4 },
    "Dad comes up the lane at a run, soot to the eyes.",
    "Behind him, two townspeople carry Mads on a door.",
    { fx:"fadeout", ms:1600 },
    { sets:"b1_pro_done" },
    { warp:{ map:"house", x:5, y:6, dir:"up" } },
    { chapter:"Chapter 1", title:"Spring" },
    { fx:"fadein", ms:1400 },
    "Ten years later.",
    "Morning at Calder Mill: the wheel, the sluice gate, and flour in everything."
  ],
  b1_pro_sera: ["Seraphine: It's over."],
  b1_pro_dad_dawn: ["Dad doesn't say anything. He just holds on to both of you."],

  /* ---- Chapter 1: Spring ---- */
  b1_sign_tin: [
    "A tin on the shelf, with nine cards in it. And one more, worn soft at the corners, that doesn't do anything.",
    "Mads has sent a card every year on the night of the fire, each with a note from wherever he was.",
    "This year's note: \"Off a wild in the Saltmere canals. It bites. M.\""
  ],
  b1_bea_ch1: ["Bea is doing the mill's accounts at the kitchen table.", "Bea: Dad's sums are wrong again. Don't tell him. I'll fix them."],
  b1_bea_ch1b: ["Bea doesn't look up from the accounts, which is how you know she's listening."],
  b1_ch1_dad: [
    "Dad: Sluice is sticking. I'll see to it after.",
    "You work the morning through without talking much. You don't need to.",
    { sets:"b1_tilly_in" },
    { move:"tilly_run", path:[[4,6],[5,5]], speed:4 },
    { sets:"b1_tilly_done" },
    "Tilly: The notice is up! At the hall! The trials notice!",
    "Dad keeps working.",
    "Dad: Eat first.",
    "Dad: Then take the morning's flour to the bakery on your way. They'll want it before noon."
  ],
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
    { move:"coll_arrive", to:[65,40], nowait:true, speed:2 }, { move:"ada_arrive", to:[66,40], speed:2 },
    "Two strangers are coming down the north road with packs on their backs.",
    "Coll: Is this the way to the Ford? For the trials? I'm Coll. Barrow. My father drives the wagons on the Toll Road.",
    "Ada: Ada Quill, from Hollin's Cross. Is there an inn? Please say there's an inn.",
    "Jessa: More of them. Four places, and they're coming from three towns.",
    { sets:"b1_ch3_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 4", title:"The Examiner" },
    { sets:"b1_ch4" },
    { warp:{ map:"hearthvale", x:61, y:56, dir:"right" } },
    { fx:"fadein", ms:1200 },
    "Evening. Half the town has gone down to the landing to see which Gold is coming in on the barge."
  ],
  b1_coll_meadow: ["Coll: Nice meadow. We've got nothing like this on the Toll Road. It's all mud."],
  b1_ada_meadow: ["Ada: An inn. With hot water. That's all I want."],

  /* ---- Chapter 4: The Examiner ---- */
  b1_landing: [
    "The barge from Hollin's Cross comes in slow round the bend, with its lantern lit.",
    { move:"barge_arrive", to:[71,63], speed:1.4 },
    { sets:"b1_barge_in" },
    "People push forward to see.",
    { move:"mads_step", path:[[70,62],[68,61]], speed:1.4 },
    "It's Mads. Home for the first time in ten years.",
    "He steps off and looks at the square for a long moment without saying anything.",
    { move:"pell_step", path:[[70,63],[69,62]], speed:2.2 },
    "Behind him, a young man in a crimson academy jacket with the badges torn off.",
    "Pell: Which inn has hot water? There's an inn, surely. Tell me there's an inn.",
    "Tilly: Is that a Gold? Is HE a Gold?",
    "Hattie: That one's a hopeful, Tilly, same as the rest. Mads is your examiner.",
    "Hattie: He sleeps at the hall, not at the mill, so nobody can say he favoured anyone. Off home, all of you.",
    { sets:"b1_landed" }
  ],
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
  b1_home4: [
    "Supper. Dad sets an extra plate.",
    "Then he looks at it, and puts it back.",
    "Bea: He's at the hall. For the rules.",
    "Dad: I know where he is.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 5", title:"Day One" },
    { sets:"b1_ch5" },
    { fx:"fadein", ms:1200 },
    "Dawn. The hopefuls are gathering in the hall yard."
  ],
  b1_mads_hall: ["Mads is writing in the hall ledger. He looks up, and then back down. Not yet."],

  /* ---- Chapter 5: Day One ---- */
  b1_rules: [
    "Twenty-three hopefuls in the hall yard, every one with the same weak hall deck.",
    "Hattie: Right! Listen, because I'm only shouting it once more.",
    "Hattie: Out past the wall. Beat a wild. Bind something from it. Back through the south gate before the dusk bell.",
    "Hattie: No binding, no bracket. No exceptions, Teo.",
    "Hattie: South gate's open. Go on, then!",
    { sets:"b1_rules" }
  ],
  b1_hattie_rules: ["Hattie: Rules first. Questions never."],
  b1_jessa_rules: ["Jessa: Same deck as everyone. Good. Then it's fair."],
  b1_pell_rules: ["Pell: Hall decks. How quaint."],
  b1_coll_rules: ["Coll: My hands are shaking. Are yours shaking?"],
  b1_ada_rules: ["Ada: I've read the rules four times. They're very short."],
  b1_hopeful1: ["My gran says the fields are worse this year. She says it every year."],
  b1_hopeful2: ["Twenty-three of us. Four places. I've done the sums and I wish I hadn't."],
  b1_hopeful3: ["Hattie shouted the rules three times already."],
  b1_hopeful4: ["Is that the examiner? On the wall?"],
  b1_mads_wall: ["Mads watches the fields from the wall. He says nothing at all today."],
  b1_hattie_notyet: ["Hattie: Back already? With nothing? Out you go. The bell's a long way off yet."],
  b1_reed: ["A reed sprite, quick and small, ducking in and out of the rushes."],
  b1_reed_win: [
    "The sprite is beaten. As it slips back into the water, something stays behind in your hand.",
    { give:"water_deflect" },
    "It's the trick it used to duck your blow: a binding. Your first.",
    { sets:"b1_bound" },
    "The south gate's a long walk back. The bell won't wait."
  ],
  b1_ada_hurt: [
    "Ada Quill is sitting in the hedge bottom, holding her ankle. Something in the hedge got her.",
    "Ada: I'm fine. Go on. You'll lose time.",
    { choose:[
      { label:"Stop and help her.", sets:["b1_helped_ada", "b1_ada_done"], then:[
        "You bind the ankle with your scarf and get her up, and walk her back to the track. It takes a long time.",
        "Ada: You didn't have to do that.",
        "Ada: I won't forget it." ] },
      { label:"Keep going.", sets:"b1_ada_done", then:[
        "Ada: Go. I mean it. I'll manage.",
        "You leave her there. You look back once." ] } ] }
  ],
  b1_pell_field: ["Pell: Three bindings by noon. Is there anything harder out here, or is this it?"],
  b1_jessa_field: ["Jessa is deep in the reeds, soaked to the knee, and hasn't bound anything yet.", "Jessa: Don't. Just don't."],
  b1_coll_field: ["Coll: I bound a beetle! A big one! Is that allowed? Hattie didn't say it wasn't."],
  b1_hattie_back: [
    "Hattie looks at your binding, then at you.",
    "Hattie: That'll do. In you come.",
    { wait:500 },
    "The dusk bell starts to ring.",
    "Hattie: Eight! Eight out of twenty-three. Gates!",
    { move:"jessa_late", to:[64,65], speed:4 },
    "Jessa is the last one through the gate, soaked and furious, with something wriggling in her hand.",
    "Jessa: Don't. Say. Anything.",
    { sets:"b1_ch5_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 6", title:"The Draw" },
    { fx:"fadein", ms:1200 },
    "The draw is tonight, at the hall."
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

  /* ---- Chapter 7: Jessa ---- */
  b1_jessa_duel: ["Jessa: My dad's deck. Your Mads's cards. Come on, then."],
  b1_jessa3_win: [
    "Jessa's last creature goes down. The square goes quiet, then loud.",
    "Hattie: Calder goes through!",
    "Jessa is out. No licence this year.",
    { move:"jessa_duel", path:[[63,56],[57,56],[57,58]], speed:3 },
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

  /* ---- Chapter 8: The Final ---- */
  b1_coll_semi: ["Coll: I'm not going to win, am I. I'm going to try, though. Here goes."],
  b1_coll_win: [
    "Coll: That's fair. That's fair. I'm still licensed, aren't I? Top four?",
    "Hattie: You are, Barrow.",
    "Across the square, Pell beats Ada in four turns.",
    "Hattie: Final! Calder and Varrane!"
  ],
  b1_ada_sq: ["Ada: Four turns. He beat me in four turns, and he looked bored the whole time."],
  b1_pell_final: [
    "Pell shuffles. Every card back has the Cindergate academy's crest on it.",
    "Pell: Let's get this over with."
  ],
  b1_pell_win: [
    { sets:"b1_final" },
    "Pell's last creature goes down. For a moment nobody in the square says anything.",
    "Pell has just lost with the best deck in the Hearthvale. He knows exactly what that means.",
    "Hattie: Calder takes the final!",
    { fx:"fadeout", ms:1200 }, { fx:"fadein", ms:1200 },
    "That night, the hall is still lit."
  ],
  b1_pell_lose: [
    { sets:"b1_final" },
    "Pell takes the cheers. He bows, a little.",
    "But you see his face, after. He's going back over the last turns in his head.",
    "You had him beaten twice. His cards bailed him out both times. He knows the academy's cards won it, not him.",
    { fx:"fadeout", ms:1200 }, { fx:"fadein", ms:1200 },
    "That night, the hall is still lit."
  ],
  b1_pell_counter: [
    "Pell is at the counter, selling his whole deck to Old Sowerby, card by card.",
    "Pell: Don't look at me like that.",
    "Pell: I walked out of that academy to stand on my own feet. And then I played their cards. Every one with their crest on the back.",
    "Pell: From now on I play what I bind. Nothing else.",
    "Pell: Your Reactions are sloppy. You held Energy back and never used it. Just saying.",
    "It's advice. It's the closest he gets to thanks.",
    { sets:"b1_ch8_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 9", title:"Four Tins" },
    { fx:"fadein", ms:1200 },
    "Dusk. The whole town is in the square for the badges."
  ],

  /* ---- Chapter 9: Four Tins ---- */
  b1_badges: [
    "Hattie: Four new Tins for the Brindle Ford hall. Step up when I call you.",
    "Hattie: Ada Quill. Coll Barrow. Pell Varrane.",
    "Hattie: Wren Calder.",
    "She pins the tin badge on you. It's lighter than you thought it would be.",
    { sets:["b1_badges", "b1_licensed"] },
    "Jessa isn't in the crowd.",
    "Then you see her, at the back."
  ],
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
  b1_home9: [
    "That night Mads finally comes to the mill.",
    "He and Dad sit at the kitchen table with a jug of cider and talk about flour prices and the roads.",
    "They don't talk about the fire.",
    "You listen from the stairs.",
    { wait:900 },
    "At the door, Mads stops.",
    "Mads: I'll stay the season, I think. If the hall will have me.",
    "Dad: The hall will have you.",
    { sets:"b1_done" }
  ],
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
