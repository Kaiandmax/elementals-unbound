/* ---------------- RPG layer: regions and dungeons (owner: Game Dev; geography, names and words from Story) ----------------
   Large outdoor regions and generated dungeons; formats at the top of rpg/worldgen.js. Built into RPG_MAPS by
   rpgBuildWorld() when the game loads. Names marked "(working name)" are placeholders for Story. */

// A building for a stamp: two rows of roof, then wall with an optional door at `door` (offset from the left).
function rpgHouse(x, y, w, door){ return { at:[x, y], rows:[ "R".repeat(w), "R".repeat(w), [...Array(w)].map((_,i)=> i===door ? "D" : "H").join("") ] }; }
/* Brindle Ford (designer, 2026-12-23): the town is one Retro Diffusion painting (artpx/map_ford.png, PX_PAINT in rpg/worldpx.js)
   covering x 48-95, y 46-72: the palisade (rows 47 and 66-67, x 53 and 91) with three gates (the mill gate 57,47, the south gate
   64,66 and the east gate 91,56), the river and its two bridges (rows 56 and 61), the branch hall over the cobbled square, the lanes
   (rows 51, 56, 61; x 57, 64, 81-82) and the fields south of the wall. These rows match the painting; tools/art/ford_rows.py builds
   them. Which doors open and what the locked ones say: rpg/book1.js. */
const RPG_FORD_ROWS = [
    "PPPPP.................~~~...................PPPP",
    "P.P..XXXX=XXXXXXXXXXXX~~~XXXXXXXXXXXXXXXXXXX.PPP",
    "P....XRRR=RRRRRRRRRRRR~~~.RRRRRRRRRRRRRRR..X.PPP",
    "P....XRRR=PRRRRRRRRRRR~~~.RRRRRRRRRRRRRRRP.X.PPP",
    ".....XHDH=RRRRRRRRRRHD~~~.HDHDHHHDHHHHDHHP.X.PPP",
    ".P...X====RRRRRRRRRRR=~~~==================X.PPP",
    ".P...XRRR=RRRRRRRRRRR+~~~RRRRRRRRR=RRR|||||X.PPP",
    ".....XRRR=RRRRRRRRRRR+~~~RRRRRRRRR=RRR|||||X.PPP",
    ".....XRRR+RRRRRRRRRRR+~~~RRRRRRRRR=RRR.RRRRX.PPP",
    ".....XHHH+HHHHHDHHHHH+~~~HDHDHHHDH=DHH.HDHHX.PPP",
    ".....X===+++++++++++++bbb=======================",
    ".....XRRR+++++++++++++~~~.RRR||||=RRR.RRRRRX.PPP",
    ".....XRRR+++++++++++++~~~.RRRRRRR=RRR.RRRRRX.PPP",
    ".....XRRH+++++++++++++~~~.RRRRRRR=RRR.RRRRRX.PPP",
    "P....XDH.+++++++++++++~~~.HDHHHDH=HDH.HHDHHX.PPP",
    "P....X================bbb==================X.PPP",
    ".....XRR|||...||=RRRRR~~~.RRR||RRR=||.|||||X.PPP",
    ".....XRR|||RRR||=RRRRR~~~.RRR||RRR=||.RRRRRX.PPP",
    "PPP..XRR|||RRR||=RRRRR~~~.RRR||RRR=||.RRRRRX.PPP",
    "PP...XHH|||HHH||=HHHHH~~~.HHH||HHH=||.HHHHHX.PPP",
    ".....XXXXXXXXXXX=XXXXX~~~XXXXXXXXXXXXXXXXXXX.PPP",
    ".....XXXXXXXXXXX=XXXXX~~~XXXXXXXXXXXXXXXXXXX.PPP",
    "................=.....~~++...................PPP",
    "P....FFFFF.FFFFF=FFFF.~~++.FFFFFFFFFFFFFF....PPP",
    "PP...FFFFF.FFFFF=FFFF.~~++.FFFFFFFFFFFFFF..PPPPP",
    ".....FFFFF.FFFFF=FFFF.~~++.FFFFFFFFFFFFFF....PPP",
    "P....FFFFF.FFFFF=FFFF.~~++.FFFFFFFFFFFFFF....PPP" ];
// Calder Mill's yard outside the north-west wall (x 53-60, y 35-45): the millpond, the race past the wheel, the mill.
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
    name:"The Hearthvale", w:160, h:110, seed:2025, biome:"vale",
    zones:[
      { rect:[2,2,42,107], biome:"sallow", edge:3 },        // Sallow Wood, the whole west side
      { rect:[44,2,100,20], biome:"hills", edge:3 },        // the Brindle Hills
      { rect:[44,21,92,44], biome:"forest", edge:2 },       // along the Millrace Road
      { rect:[94,20,135,95], biome:"moor", edge:3 },        // Brennock Heath
      { rect:[44,68,92,88], biome:"farm", edge:1 },         // strip fields south of the walls
      { rect:[44,95,135,107], biome:"fen", edge:3 },        // the Lowfen
      { rect:[136,2,157,107], biome:"vale", edge:1 },       // the River Ash country
    ],
    rivers:[
      { pts:[[72,2],[71,14],[70,28],[72,40],[69,51],[69,60],[72,72],[74,86],[72,98],[73,107]], width:3 },   // the Brindle
      { pts:[[147,2],[145,28],[147,54],[146,80],[147,107]], width:3 },                                        // the Ash
      { pts:[[69,44],[61,44]], width:1 },                                                                      // the millrace, from the wheel to the Brindle
    ],
    clear:[ [53,48,91,61], [53,35,60,45], [62,35,69,43], [54,86,72,95], [134,48,144,64], [27,60,33,66], [106,40,118,48] ],
    walls:[
      { pts:[[52,46],[92,46]], width:1, tile:"X" },          // the Ford's palisade
      { pts:[[52,66],[92,66]], width:1, tile:"X" },
      { pts:[[52,46],[52,66]], width:1, tile:"X" },
      { pts:[[92,46],[92,66]], width:1, tile:"X" },
      { pts:[[52,34],[61,34]], width:1, tile:"|" },          // Calder Mill's yard hedge, reached by the mill gate
      { pts:[[52,34],[52,45]], width:1, tile:"|" },
      { pts:[[61,34],[61,45]], width:1, tile:"|" },
      { pts:[[43,2],[43,107]], width:1, tile:"P" },          // the edge of Sallow Wood: one way in, at the Waymark Stone
      { pts:[[44,46],[51,46]], width:1, tile:"P" },          // the wood closes in on the palisade's west side
      // Brennock Scarp: the heath sits above the valley, reached only by the Toll Road from the east gate.
      { pts:[[93,46],[93,22],[101,22],[101,2]], width:2, tile:"^" },
      { pts:[[93,66],[93,94],[146,94]], width:2, tile:"^" },
    ],
    roads:[
      { pts:[[52,56],[91,56],[110,52],[125,57],[139,56],[147,56],[157,56]] },   // the main street, the east gate, the Toll Road to the Ash bridge
      { pts:[[65,56],[65,45],[65,38],[64,33],[61,26],[63,16],[60,8],[58,3]] }, // north gate, past the river meadow, the Millrace Road, up into the hills
      { pts:[[64,56],[64,67],[64,80],[61,90]] },                        // south gate to the fields and Pruett's Farm
      { pts:[[61,90],[66,100],[68,107]] },                              // the river road south (Act I)
      { pts:[[57,51],[57,45],[55,45]], tile:"=" },                      // the mill alley, through the mill gate to Calder Mill
      { pts:[[64,76],[41,76],[30,63]], tile:"." },                      // the field path to the Waymark Stone and on into the wood
      { pts:[[63,16],[66,13]], tile:"." },                              // the overgrown turn-off to the Old Weir
      { pts:[[61,18],[50,14],[46,10]], tile:"." },                      // a sheep track to the hill barrow
      { pts:[[110,52],[112,44]], tile:"." },                            // to the standing stones
      { pts:[[63,30],[76,27],[84,16],[90,8]], tile:"." },               // a drovers' ford over the Brindle into the high hills
      { pts:[[150,56],[152,40],[152,20]], tile:"." },                   // a track up the far bank of the Ash
      { pts:[[68,95],[84,101]], tile:"." },                             // a causeway into the fen
    ],
    stamps:[
      { at:[48,46], rows:RPG_FORD_ROWS },                                                   // Brindle Ford (painted)
      { at:[53,35], rows:RPG_MILL_ROWS },                                                   // Calder Mill and its pond
      { at:[61,40], rows:["."] },                                                           // the gap in the mill hedge to the river meadow
      { at:[66,37], rows:["|||"] },                                                         // the meadow rail Jessa sits on (Ch 3)
      { at:[66,12], rows:["^^^^^^^^^^^^"] },                                               // the Old Weir across the river
      { at:[64,10], rows:["VVV","VVV"] },                                                  // the Weir Vault's sealed door
      { at:[55,23], rows:["RRRR","RRRR","HDHH"] },                                          // the carters' hut
      { at:[45,8], rows:["^^^","^D^"] },                                                    // the hill barrow (working name)
      { at:[108,42], rows:[".I...I.","I.....I",".......","I.....I",".I...I."] },          // the standing stones
      { at:[57,88], rows:["RRRRR","RRRRR","HHDHH"] },                                       // Pruett's Farm
      { at:[66,90], rows:["U"] },                                                           // the well
      { at:[136,49], rows:["RRRRRR","RRRRRR","HHDHHH"] },                                   // the toll-house at Ketter's Crossing
      { at:[134,58], rows:["n.n.n",".....","n.n.n"] },                                      // the Pyrrhen relief column's tents
      { at:[28,61], rows:["^.^.^",".....","^...^","..o.."] },                               // ruins in Sallow Wood (working)
    ],
    seeds:[ [46,10], [30,63], [55,45], [62,40] ],
    areas:[
      { rect:[52,46,92,66], name:"Brindle Ford", music:"brindle-ford", safe:true, label:true },
      { rect:[52,34,61,45], name:"Calder Mill", music:"brindle-ford", safe:true, label:true },
      { rect:[62,34,69,45], name:"The river meadow", music:"brindle-ford", safe:true, label:true },
      { rect:[44,21,92,45], name:"The Millrace Road", music:"hearthvale-roads", label:true },
      { rect:[44,2,100,20], name:"The Brindle Hills", music:"wild-hills", label:true },
      { rect:[54,86,72,96], name:"Pruett's Farm", music:"brindle-ford", label:true },
      { rect:[44,67,93,94], name:"The Ford fields", music:"brindle-ford" },
      { rect:[133,44,152,68], name:"Ketter's Crossing", music:"hollins-cross", safe:true, label:true },
      { rect:[93,20,135,94], name:"Brennock Heath", music:"wild-moor", label:true },
      { rect:[2,2,43,107], name:"Sallow Wood", music:"wild-forest", label:true },
      { rect:[44,95,135,107], name:"The Lowfen", music:"wild-moor", label:true },
      { rect:[136,2,157,107], name:"The River Ash", music:"hearthvale-roads" },
    ],
    heal:{ map:"house", x:4, y:6 }, lost:"b1_lost",
    // Roaming monsters by biome and rank (design/world.md): Tin near the walls and on the roads, Copper off-road and
    // in the wilder country, higher in the deep wood and the hills.
    wilds:[
      { area:[44,67,93,94], roster:"fields", rank:"tin", count:9, elites:0.08 },
      { area:[44,21,92,45], roster:"forest", rank:"tin", count:8 },
      { area:[44,2,100,20], roster:"hills", rank:"copper", count:8 },
      { area:[94,20,135,94], roster:"moor", rank:"tin", count:14, elites:0.35 },
      { area:[44,95,135,107], roster:"fen", rank:"copper", count:10 },
      { area:[2,2,42,107], roster:"forest", rank:"copper", count:16 },
      { area:[136,2,157,107], roster:"fields", rank:"copper", count:5 },
    ],
    // Doors that open (the rest are locked; RPG_FORD_DOORS says why). Story NPCs, scenes and gates come from rpg/book1.js.
    warps:[
      { x:54, y:43, to:"house", tx:4, ty:7, dir:"up" },
      { x:63, y:55, to:"hall_ford", tx:6, ty:8, dir:"up" },
      { x:76, y:55, to:"inn_ford", tx:4, ty:7, dir:"up" },
      { x:54, y:60, to:"tanner_house", tx:3, ty:6, dir:"up", when:"b1_jessa_follow" },
      { x:46, y:9, to:"barrow1", dir:"down" },
    ],
    npcs:[
      // Pruett's Farm and Ketter's Crossing: folk with no part in Book 1 yet
      { id:"nan", x:59, y:92, dir:"down", look:{ shirt:"#8a6a9a", hair:"#e8e2d8" }, talk:"b1_nan" },
      { id:"abel", x:62, y:93, dir:"left", look:{ shirt:"#5a8a5a", hair:"#c08a3a" }, talk:"b1_abel" },
      { id:"orla", x:139, y:53, dir:"down", look:{ shirt:"#3a5a7a", hair:"#6a4a2a" }, talk:"b1_orla" },
    ],
    signs:[
      { x:43, y:76, text:"pro_sign_waymark", unless:"b1_done" },
      { x:45, y:77, text:"pro_sign_waymark" },
      { x:66, y:14, text:"pro_sign_vault" },
      { x:98, y:55, text:"pro_sign_heath" },
      { x:68, y:106, text:"gd_road_south" },
      { x:47, y:11, text:"hv_sign_barrow" },
    ],
    chests:[
      { id:"pro_chained", x:66, y:29, card:"water_tidecaller_shaman", text:"pro_chest_chained", when:"b1_done" },
      { id:"mc_hills1", x:86, y:9, minor:{ roster:"hills", rank:"copper" } },
      { id:"mc_heath1", x:111, y:44, minor:{ roster:"moor", rank:"tin" } },
      { id:"mc_heath2", x:124, y:84, minor:{ roster:"moor", rank:"copper" } },
      { id:"mc_fen1", x:84, y:102, minor:{ roster:"fen", rank:"copper" } },
      { id:"mc_sallow1", x:30, y:62, minor:{ roster:"forest", rank:"copper", seedEl:"lightning" } },
      { id:"mc_fields1", x:88, y:84, minor:{ roster:"fields", rank:"tin" } },
      { id:"mc_ash1", x:152, y:20, minor:{ roster:"fields", rank:"copper" } },
    ],
    scenes:[
      { id:"met_barrow", area:[44,8,50,13], text:"hv_sign_barrow" },
    ],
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
