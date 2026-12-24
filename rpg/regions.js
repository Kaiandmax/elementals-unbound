/* ---------------- RPG layer: regions and dungeons (owner: Game Dev; geography, names and words from Story) ----------------
   Large outdoor regions and generated dungeons; formats at the top of rpg/worldgen.js. Built into RPG_MAPS by
   rpgBuildWorld() when the game loads. Names marked "(working name)" are placeholders for Story. */

// A building for a stamp: two rows of roof, then wall with an optional door at `door` (offset from the left).
function rpgHouse(x, y, w, door){ return { at:[x, y], rows:[ "R".repeat(w), "R".repeat(w), [...Array(w)].map((_,i)=> i===door ? "D" : "H").join("") ] }; }
/* Brindle Ford (designer, 2026-12-23): the town is four seamless Retro Diffusion paintings joined into one (artpx/map_ford_big.png,
   PX_PAINT in rpg/worldpx.js), 85x43 tiles at x 48-132, y 46-88. The north gate 62,48 (to Calder Mill and the Millrace Road), the
   south gate 84,84 (the fields), the east gate 124,47 (the Toll Road); the branch hall over the cobbled square (door 71,58), the
   square x 64-90, y 59-70, its river edge the landing (x 90); the River Brindle with the ford across it (rows 66-67), the canal
   and its bridge (row 57), the channel and the lake by the south wall. These rows match the painting; tools/art/fordbig_rows.py
   builds them. Which doors open and what the locked ones say: rpg/book1.js. */
const RPG_FORD_ROWS = [
    "PPPPPX......===..........................XX~~~~~~..............PPP~~~XX....==........",
    "PPPPPX.......==..........................XX~~~~~~..............PPP~~~XXXXXXX=XXXXXXXX",
    "PPPPPXXXXXXXXX=XXXXXXXXXXXXXXXXXXXXXXXXXXXX~~~~~~XXXXXXXXXXXXXXPPP~~~XX.....=.....RRR",
    "PPPPPXXRRRRXXX=XXXXXXXXXXXXXXXXXXXXXXXXXXXX~~~~~~.P.RRRRRR.RRRR|..~~~XXXX..==.....RRR",
    "PPPPPX.RRRRR..=............==.....==........~~~~~...RRRRRR.RRRR|..~~~.RRRRR=======RRR",
    "PPPPPX.RRRRR..=====RRRRRRRRR==RRRR=RRRRRRR...~~~~...RRRRRR.RRRR|P.~~~.RRRRR.==..=.RRR",
    "PPPPPX.RRRR...=....RRRRRRRRR.=RRRR=RRRRRRR....~~~~..RRRRRR.RRRR|P.~~~.RRRRRX=...=.RRR",
    "PPPPPX.RRRR.===....RRRRRRRRR..RRRR=RRRRRRR....~~~...RRRRRR=RRRR|..~~~.RRRRR.=...=.HHH",
    "PPPPPX.RRRRP.==....RRRRRRRRR.=RRRR=RRRRRRR....~~~~..RRRRRR=HDHH|..~~~.HHHHH.=X..=...X",
    "PPPPPX.HDHH...=....RRRRRRRRR.=RRRR=RRRRRRR....~~~~..RRRRRR===..|..~~~.......=X..==RRR",
    "PPPPPX.......==....RRRRRRRRR.=RRRR=RRRRRRR....~~~~..RRRRRR====.|......RRRRR.=X..==RRR",
    "PPPPPX.RRR.P.==....RRRRRRRRR.=RRRR=RRRRRRR...~~~~~..HHDHHH.=======bbb.RRRRR.=X..==RRR",
    "PPPPPX.RRR.P..=.||.HHHHDHHHH.=RRRR=RRRRRRR....~~~~.........===.|..~~~.RRRRR.=X..==RRR",
    "PPPPPX.RRR.P..==......+=.....=RRRR.HHHHDHH....~~~~....=....==..|..~~~.RRRRR|=X..==RRR",
    "PPPPPX.RRR.P..==+++++++==+++.=HDHH==..........~~~~..=========..|..~~~.RRRRR|=X..==HHH",
    "PPPPPX.RRR.P..=.+++++++=++++.=.+.+==.====....==~~~.=...=.......|..~~~.HHHHH|=X......X",
    "PPPPPX.HDH....==+++++++==++++===+++=.........==~~~=....=.RRRRRR|..~~~......|=XXXXXXXX",
    "PPPPPX...======.++++++==++++++=+++.=.PP......~~~~.=....=.RRRRRR|..~~~.RRRRR|==...=..X",
    "PPPPPX.RRR..==.=+++++++=+++++++++++=.PP.......~~~.=....=.RRRRRR|..~~~.RRRRR|==PP.=..X",
    "PPPPPX.RRR...=.=++++++==+++++++++++=..............=....=.HHHDHH|..~~~.RRRRR|==PP.===X",
    "PPPPPX.RRR.P==..++++++==+++++++++++======+=bbbbbbbb===========.|..~~~.RRRRR|==PP.==.X",
    "PPPPPX.RRR.P.=..=+++++==++++++++++++++==++=bbbbbbbb========.......~~~.RRRRR|==...=..X",
    "PPPPPX.HDH.P.=||.+++++===++++++++++++==+=+==.....~~.......=.......~~~.HHHHH|==...=..X",
    "PPPPPX....========+++++==++++++++++....+====.~~~.~~.......=.......~~~...==.|==...=..X",
    "PPPPPX.RRR...===...+..+=++++++++++.PP......=..~~.~........=RRRRRRR~~~...======...=..X",
    "PPPPPX.RRR...=........+=+.|RRRR......PP....=...~.~~=......=RRRRRRR~~~.P.=P..==...==.X",
    "PPPPPX.RRR...=........+==.|RRRR....P.......=.RRR.~~..RRRRRRRRRRRRR~~~...=.====...=RRR",
    "PPPPPX.RRR...=.........=+.|RRRR............=.RRR..~..RRRRRRRRRRRRR~~~~.RRRRRRRRR==RRR",
    "PPPPPX.DHH...=.........=+.|HHHH...RRRR.RRRR=.HHH..~~.RRRRRRRRRRRRR~~~~~RRRRRRRRR==RRR",
    "PPPPPX..=....==.RRRR...=+.|RRRR.=.RRRR.RRRR==.....~~.HHHHHHHHHHHHH~~~~~RRRRRRRRR.=RRR",
    "XXXXXRRRRRR=====RRRRRRRR..|RRRR===HHDH.HDHH==.....~~......=====...~~~~~RRRRRRRRR.=HHH",
    "X....RRRRRR.P=.PRRRRRRRR=.|RRRR=.=..=...=..==.~~~~~~~~~~~~~~~~=~~~~~~~~RRRRRRRRR.=..X",
    "X....RRRRRR..==.HHDHRRRR=.|HHHH=.=RRRR=======.~~~~~~~~~~~~~~~~=~~~~~~~~RRRRRRRRR.=..X",
    "X....RRRRRR..==...=.RRRR=.|....=.=RRRR.....==XXXXXXXX..~PPPPPP=~.~~~~~~HHHHHHHHH.=..X",
    "X....RRRRRR..===RRRRRRRH=.|.P..===RRRR.....=.X......X.........=....=.....=.......=..X",
    "X....RRRRRR..==.RRRRRRR.=.|.....=.HHDH.....==X.F.FF.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    "X....RRRRRR.P==.RRRRRRR.=.|....====.=.=.==.=.XFFFFFF..........=..........~...........",
    "X....RRRRRR.P==.RRRRRRR.=.||||=============..XFFFFFFFFFFFFFFFF=FFFFFFFFFF~.FFFFFFF=FF",
    "XXXXXHHHHHH..==.HHHHHHH.=.XXXXXXXXXX=XXXXXXXXXFFFFFFFFFFFFFFFF=FFFFFFFFFF~FFFFFFFFFFF",
    "FFFFFXXXXXXXXXXXXXXXXXXXXX.........==.........FFFFFFFFFFFFFFFF=FFFFFFFFFF~FFFFFFFFFFF",
    "FFFFFXXXXXXXXXXXXXXXXXXX=F====FF=====.........FFFFFFFFFFFFFFFF=FFFFFFFFFF~FFFFFFFFFFF",
    "FFFFFFFFFFFF.==.........FFFFFFFFFFF==....~~~~.FFFFFFFFFFFFFFFF=FFFFFFFFF.~FFFFFFFFFFF",
    "FFFFFFFFFFFF.==.........FFFFFFFFFFF==...~~~~~~..=...........=========.==.~.===F=====F" ];
// Calder Mill's yard outside the north wall, east of the north gate (x 75-82, y 35-45): the millpond, the race past the wheel, the mill.
const RPG_MILL_ROWS = [
    ",ww~~w,,",
    ",w~~~~~,",
    ",ww~~w~,",
    ",,....~,",
    "......~.",
    "......b.",
    "RRRRR.~.",
    "RRRRR.~.",
    "HDHHH.~.",
    "......~~",
    "..===..." ];
const RPG_REGIONS = {
  /* The Hearthvale, north end (story/demo/prologue.md, story/regions/hearthvale.md): Brindle Ford, the last walled
     town before wild country, on the River Brindle. North: the Millrace Road, the Old Weir, the Brindle Hills.
     East: the Toll Road over Brennock Heath to Ketter's Crossing on the River Ash. South: the fields, Pruett's Farm
     and the Lowfen marshes. West: Sallow Wood behind the Waymark Stone. */
  hearthvale: {
    name:"The Hearthvale", w:200, h:126, seed:2025, biome:"vale",
    // The big Brindle Ford (2026-12-23): the town painting covers x 48-132, y 46-88 (tools/art/fordbig_rows.py). Calder Mill and the
    // river meadow sit outside its north wall, east of the north gate (62,48); the east gate (124,47) lets out the Toll Road.
    zones:[
      { rect:[2,2,42,123], biome:"sallow", edge:3 },        // Sallow Wood, the whole west side
      { rect:[44,2,140,20], biome:"hills", edge:3 },        // the Brindle Hills
      { rect:[44,21,112,45], biome:"forest", edge:2 },      // along the Millrace Road
      { rect:[134,20,175,111], biome:"moor", edge:3 },      // Brennock Heath
      { rect:[114,20,132,45], biome:"moor", edge:2 },       // the heath's tongue north of the east gate
      { rect:[44,89,132,104], biome:"farm", edge:1 },       // strip fields south of the walls
      { rect:[44,111,175,123], biome:"fen", edge:3 },       // the Lowfen
      { rect:[176,2,197,123], biome:"vale", edge:1 },       // the River Ash country
    ],
    rivers:[
      { pts:[[94,2],[93,14],[92,28],[94,40],[94,47],[94,60]], width:3 },                       // the Brindle, into the town (painted inside)
      { pts:[[121,86],[121,92],[112,98],[96,104],[94,114],[95,123]], width:3 },                  // out by the water gate, south to the fen
      { pts:[[187,2],[185,28],[187,54],[186,80],[187,123]], width:3 },                            // the Ash
      { pts:[[91,44],[83,44]], width:1 },                                                          // the millrace, from the wheel to the Brindle
    ],
    clear:[ [75,35,82,45], [84,35,91,43], [76,102,94,111], [174,48,184,64], [27,60,33,66], [146,40,158,48] ],
    walls:[
      { pts:[[74,34],[83,34]], width:1, tile:"|" },          // Calder Mill's yard hedge; its south side opens on the strip outside the wall
      { pts:[[74,34],[74,45]], width:1, tile:"|" },
      { pts:[[83,34],[83,45]], width:1, tile:"|" },
      { pts:[[43,2],[43,123]], width:1, tile:"P" },          // the edge of Sallow Wood: one way in, at the Waymark Stone
      { pts:[[44,46],[47,46]], width:1, tile:"P" },          // the wood closes in on the town's west side
      // Brennock Scarp: the heath sits above the valley, reached only by the Toll Road from the east gate.
      { pts:[[113,45],[113,22],[141,22],[141,2]], width:2, tile:"^" },
      { pts:[[133,46],[133,110],[186,110]], width:2, tile:"^" },
    ],
    roads:[
      { pts:[[124,46],[124,44],[136,44],[150,52],[165,57],[179,56],[187,56],[197,56]] },   // the east gate, the Toll Road to the Ash bridge
      { pts:[[87,45],[87,38],[86,33],[83,26],[85,16],[82,8],[80,3]] },  // from the strip outside the north wall, past the river meadow, the Millrace Road, up into the hills
      { pts:[[84,89],[84,96],[83,106]] },                                // the south gate to the fields and Pruett's Farm
      { pts:[[83,106],[88,116],[90,123]] },                              // the river road south (Act I)
      { pts:[[84,92],[41,92],[30,63]], tile:"." },                      // the field path to the Waymark Stone and on into the wood
      { pts:[[85,16],[88,13]], tile:"." },                              // the overgrown turn-off to the Old Weir
      { pts:[[83,18],[50,14],[46,10]], tile:"." },                      // a sheep track to the hill barrow
      { pts:[[150,52],[152,44]], tile:"." },                            // to the standing stones
      { pts:[[85,30],[98,27],[106,16],[112,8]], tile:"." },             // a drovers' ford over the Brindle into the high hills
      { pts:[[190,56],[192,40],[192,20]], tile:"." },                   // a track up the far bank of the Ash
      { pts:[[90,111],[106,117]], tile:"." },                           // a causeway into the fen
    ],
    stamps:[
      { at:[48,46], rows:RPG_FORD_ROWS },                                                   // Brindle Ford (painted)
      { at:[75,35], rows:RPG_MILL_ROWS },                                                   // Calder Mill and its pond
      { at:[83,40], rows:["."] },                                                           // the gap in the mill hedge to the river meadow
      { at:[88,37], rows:["|||"] },                                                         // the meadow rail Jessa sits on (Ch 3)
      { at:[88,12], rows:["^^^^^^^^^^^^"] },                                               // the Old Weir across the river
      { at:[86,10], rows:["VVV","VVV"] },                                                  // the Weir Vault's sealed door
      { at:[77,23], rows:["RRRR","RRRR","HDHH"] },                                          // the carters' hut
      { at:[45,8], rows:["^^^","^D^"] },                                                    // the hill barrow (working name)
      { at:[148,42], rows:[".I...I.","I.....I",".......","I.....I",".I...I."] },          // the standing stones
      { at:[79,104], rows:["RRRRR","RRRRR","HHDHH"] },                                      // Pruett's Farm
      { at:[88,106], rows:["U"] },                                                          // the well
      { at:[176,49], rows:["RRRRRR","RRRRRR","HHDHHH"] },                                   // the toll-house at Ketter's Crossing
      { at:[174,58], rows:["n.n.n",".....","n.n.n"] },                                      // the Pyrrhen relief column's tents
      { at:[28,61], rows:["^.^.^",".....","^...^","..o.."] },                               // ruins in Sallow Wood (working)
    ],
    seeds:[ [46,10], [30,63], [77,46], [84,40] ],
    areas:[
      { rect:[53,46,132,84], name:"Brindle Ford", music:"brindle-ford", safe:true, label:true },
      { rect:[74,34,83,45], name:"Calder Mill", music:"brindle-ford", safe:true, label:true },
      { rect:[84,34,91,45], name:"The river meadow", music:"brindle-ford", safe:true, label:true },
      { rect:[44,21,112,45], name:"The Millrace Road", music:"hearthvale-roads", label:true },
      { rect:[44,2,140,20], name:"The Brindle Hills", music:"wild-hills", label:true },
      { rect:[76,102,94,112], name:"Pruett's Farm", music:"brindle-ford", label:true },
      { rect:[44,85,132,110], name:"The Ford fields", music:"brindle-ford" },
      { rect:[173,44,192,68], name:"Ketter's Crossing", music:"hollins-cross", safe:true, label:true },
      { rect:[113,20,175,110], name:"Brennock Heath", music:"wild-moor", label:true },
      { rect:[2,2,43,123], name:"Sallow Wood", music:"wild-forest", label:true },
      { rect:[44,111,175,123], name:"The Lowfen", music:"wild-moor", label:true },
      { rect:[176,2,197,123], name:"The River Ash", music:"hearthvale-roads" },
    ],
    heal:{ map:"house", x:4, y:6 }, lost:"b1_lost",
    // Roaming monsters by biome and rank (design/world.md): Tin near the walls and on the roads, Copper off-road and
    // in the wilder country, higher in the deep wood and the hills.
    wilds:[
      { area:[44,85,132,110], roster:"fields", rank:"tin", count:9, elites:0.08 },
      { area:[44,21,112,45], roster:"forest", rank:"tin", count:8 },
      { area:[44,2,140,20], roster:"hills", rank:"copper", count:8 },
      { area:[134,20,175,110], roster:"moor", rank:"tin", count:14, elites:0.35 },
      { area:[44,111,175,123], roster:"fen", rank:"copper", count:10 },
      { area:[2,2,42,123], roster:"forest", rank:"copper", count:16 },
      { area:[176,2,197,123], roster:"fields", rank:"copper", count:5 },
    ],
    // Doors that open (the rest are locked; RPG_FORD_DOORS says why). Story NPCs, scenes and gates come from rpg/book1.js.
    warps:[
      { x:76, y:43, to:"house", tx:4, ty:7, dir:"up" },
      { x:71, y:58, to:"hall_ford", tx:6, ty:8, dir:"up" },
      { x:87, y:59, to:"inn_ford", tx:4, ty:7, dir:"up" },
      { x:55, y:74, to:"tanner_house", tx:3, ty:6, dir:"up", when:"b1_jessa_follow" },
      { x:46, y:9, to:"barrow1", dir:"down" },
    ],
    npcs:[
      // Pruett's Farm and Ketter's Crossing: folk with no part in Book 1 yet
      { id:"nan", x:81, y:108, dir:"down", look:{ shirt:"#8a6a9a", hair:"#e8e2d8" }, talk:"b1_nan" },
      { id:"abel", x:84, y:109, dir:"left", look:{ shirt:"#5a8a5a", hair:"#c08a3a" }, talk:"b1_abel" },
      { id:"orla", x:179, y:53, dir:"down", look:{ shirt:"#3a5a7a", hair:"#6a4a2a" }, talk:"b1_orla" },
    ],
    signs:[
      { x:43, y:92, text:"pro_sign_waymark", unless:"b1_done" },
      { x:45, y:93, text:"pro_sign_waymark" },
      { x:88, y:14, text:"pro_sign_vault" },
      { x:137, y:46, text:"pro_sign_heath" },
      { x:90, y:122, text:"gd_road_south" },
      { x:47, y:11, text:"hv_sign_barrow" },
    ],
    chests:[
      { id:"pro_chained", x:88, y:29, card:"water_tidecaller_shaman", text:"pro_chest_chained", when:"b1_done" },
      { id:"mc_hills1", x:112, y:8, minor:{ roster:"hills", rank:"copper" } },
      { id:"mc_heath1", x:151, y:44, minor:{ roster:"moor", rank:"tin" } },
      { id:"mc_heath2", x:164, y:100, minor:{ roster:"moor", rank:"copper" } },
      { id:"mc_fen1", x:106, y:118, minor:{ roster:"fen", rank:"copper" } },
      { id:"mc_sallow1", x:30, y:62, minor:{ roster:"forest", rank:"copper", seedEl:"lightning" } },
      { id:"mc_fields1", x:110, y:100, minor:{ roster:"fields", rank:"tin" } },
      { id:"mc_ash1", x:192, y:20, minor:{ roster:"fields", rank:"copper" } },
    ],
    scenes:[
      { id:"met_barrow", area:[44,8,50,13], text:"hv_sign_barrow" },
    ],
    /* Named places (designer, 2026-12-24: scenes name places, not tiles). Story's names from story/book1/scenes/ford-map.md.
       Scene steps use them as "#name" (or "#name:dx,dy" for a tile beside it) anywhere a tile is taken: move to / path, cam,
       fx at / from / to. When the town's layout changes, change the tiles here and every scene that names them follows.
       Each is a standing tile (walkable) unless its note says otherwise; smoke.js checks names and walkability. */
    marks:{
      north_gate:[62,49], north_strip:[70,47], south_gate:[84,83], south_lane:[80,75], south_lane_top:[80,70], east_gate:[124,48],
      east_gate_lane:[124,52], canal_bridge:[115,57], east_bank:[100,66], ford_east:[99,66], ford_west:[90,66], ford_mid:[95,66],
      hall_door:[71,59], hall_steps:[71,59], porch_west:[68,59], square:[76,64], square_east:[82,63], square_west:[66,64],
      well:[70,62], tally:[67,62], cider_table:[67,64], landing:[89,62], inn_door:[87,60], smithy_door:[79,61],
      duel_west:[69,64], duel_east:[79,64], hall_alley:[76,59], back_strip:[70,50], inn_alley:[82,58],
      mill_door:[76,44], mill_yard:[78,45], mill_willow:[76,38], hedge_gap:[83,40], meadow:[87,40], meadow_rail:[89,38],
      bakery_door:[108,66], barn_door:[102,58], singer_door:[108,55], burnt_house:[84,82], weavers_yard:[54,52],
      south_road:[84,89], pruett_door:[81,107], hayrick:[90,103], waymark:[44,92],
    },
  },
};

/* Dungeons. Floors join stairs to stairs: a floor's first stairs lead back up, its last stairs lead on down. */
const RPG_DUNGEONS = {
  barrow1: { name:"The Hill Barrow (working name)", w:40, h:28, seed:4242, rooms:8, wall:"^", floor:"a", music:"vault",
    heal:{ map:"house", x:4, y:6 }, lost:"b1_lost", parent:"hearthvale",
    up:{ map:"hearthvale", x:46, y:9 }, down:"barrow2",
    wilds:[ { roster:"hills", rank:"copper", count:6, elites:0.2 } ],
    chests:[ { id:"barrow_c1", room:3, minor:{ roster:"hills", rank:"iron" } } ] },
  barrow2: { name:"The Hill Barrow, lower (working name)", w:36, h:26, seed:5151, rooms:7, wall:"^", floor:"a", exit:false, music:"vault",
    heal:{ map:"house", x:4, y:6 }, lost:"b1_lost", parent:"hearthvale",
    up:"barrow1",
    wilds:[ { roster:"hills", rank:"iron", count:6, elites:0.1 } ],
    chests:[ { id:"barrow_c2", room:-1, minor:{ roster:"hills", rank:"iron" }, sets:"barrow_c2_found" }, { id:"barrow_c3", room:4, minor:{ roster:"hills", rank:"iron", seedEl:"fire" } } ] },
};

/* Build every region and dungeon into RPG_MAPS, then join stairs and doors, and point quest steps at chests. */
function rpgBuildWorld(){
  if (rpgBuildWorld.done) return; rpgBuildWorld.done = true;
  for (const [id, spec] of Object.entries(RPG_REGIONS)) RPG_MAPS[id] = rpgGenRegion(id, spec);
  for (const [id, spec] of Object.entries(RPG_DUNGEONS)) RPG_MAPS[id] = rpgGenDungeon(id, spec);
  for (const [id, spec] of Object.entries(RPG_DUNGEONS)){
    const d = RPG_MAPS[id]; d.warps = d.warps || [];
    if (spec.up){
      if (typeof spec.up === "string"){ const a = RPG_MAPS[spec.up]; d.warps.push({ x:d.entryAt.x, y:d.entryAt.y, to:spec.up, tx:a.exitLand.x, ty:a.exitLand.y, dir:"down" }); }
      else { const r = RPG_MAPS[spec.up.map]; d.warps.push({ x:d.entryAt.x, y:d.entryAt.y, to:spec.up.map, tx:spec.up.x, ty:spec.up.y + 1, dir:"down" });
        const door = (r.warps || []).find(w => w.to === id); if (door){ door.tx = d.entry.x; door.ty = d.entry.y; door.dir = "down"; } }
    }
    if (spec.down){ const b = RPG_MAPS[spec.down];
      if (b.generated && b.entry) d.warps.push({ x:d.exitAt.x, y:d.exitAt.y, to:spec.down, tx:b.entry.x, ty:b.entry.y, dir:"down" });
      else { const back = (b.warps || []).find(w => w.to === id); d.warps.push({ x:d.exitAt.x, y:d.exitAt.y, to:spec.down, tx:b.start ? b.start.x : 7, ty:b.start ? b.start.y : 8, dir:"up" }); if (back){ back.tx = d.exitLand.x; back.ty = d.exitLand.y; } }
    }
  }
  // Story's per-NPC dialogue table (RPG_NPC_TEXT, rpg/story.js; Story's data files add to it): talk / again / states / ambient by NPC id.
  for (const m of Object.values(RPG_MAPS)) for (const n of m.npcs || []){ const t = RPG_NPC_TEXT[n.id]; if (t) Object.assign(n, t); }
  for (const q of typeof RPG_QUESTS === "undefined" ? [] : RPG_QUESTS) for (const st of q.steps) if (st.at && st.at.chest){
    for (const [mid, m] of Object.entries(RPG_MAPS)){ const c = (m.chests || []).find(c => c.id === st.at.chest); if (c){ st.at = { map:mid, x:c.x, y:c.y }; break; } } }
}
