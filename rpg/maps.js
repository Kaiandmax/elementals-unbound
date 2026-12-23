/* ---- RPG maps (owner: Game Dev; place names and all words come from Story) ----
   A map is a grid of one-character tiles plus things placed on it.
   Tiles:  .  grass          ,  long grass               w  shallow water             =  path      f  flowers
           #  tree (solid)   ~  water (solid)             R  roof       H  house wall    D  door
           s  sign post      _  floor                     W  inside wall   t  table (solid)   >  doormat / exit
   Map fields:
     name, music (a track id from music/). Wild duels come only from monsters roaming the map (wilds, in rpg/regions.js).
     heal  where you wake up after losing: [x, y] on this map or { map, x, y }      lost  text key played when you do
   Things (every one can carry when: "flag" / unless: "flag", or lists of flags, to appear only in some story states):
     warps   [{ x, y, to, tx, ty, dir }]   step on (x,y) -> map `to` at (tx,ty) facing dir
     npcs    [{ id, x, y, dir, look:{shirt,hair}, talk, sets?, trainer?, flag?, win?, after?, music?, still? }]
               talk/after: a text spec (below); trainer: an RPG_TRAINERS key; flag: set when beaten;
               win: text key after a win (default <id>_win); sets: flag(s) set after talking
     signs   [{ x, y, text }]              text is a text spec; a sign is solid, so a sign with `unless` can block a road
     chests  [{ id, x, y, card, text?, sets?, stinger? }]   card is a card id, opened once per save; text plays after the reveal
     scenes  [{ id, at:[x,y] | area:[x0,y0,x1,y1] | (neither: on entering the map), text, sets?, stinger?, music?, end?, repeat?, enter? }]   (enter:true: an area scene also plays when Wren arrives in the area through a warp)
               one-time unless repeat: playing it sets the flag scene_<id>; end: a text key shown as a full-screen end card
               again?: talking to them twice in a row (ends on another talk, a map change or any new flag); states?: [{ when, unless,
               talk }] checked first; ambient?: short lines, one floats over them when you walk within 3 tiles. Talking sets met_<id>.
               Story can set these by NPC id in RPG_NPC_TEXT (rpg/story.js) instead of here.
   Text spec: "key" | { text, sets?, stinger?, music?, end? } | a list of those with when/unless, where the first match wins.
   when/unless take a flag or a list; "!flag" means not.
   Lines: "Name: words"; "[PORTRAIT: Grin] Name: words" picks an expression (artpx/port_<name>_<expr>.png, else no portrait).
   Text lists may also hold { choose:[{ label, then:"key" | [lines], sets?, when?, unless? }] } (put it after the line it answers;
   replies can hold more choices) and conditional inserts { text, when?, unless?, sets? }. Choices don't work on full-screen cards.
   Wren's pronouns: {they} {them} {their} {theirs} {themself}; {x|y} = she/he | they ({is|are}); {x|y|z} = he | she | they.
   Keys are RPG_TEXT entries (placeholders below; Story's real words in story/data/*.js). smoke.js checks every reference.
   Since v0.89 (rpg/actors.js): NPC routes (route:{ pts, loop, speed, wait }) and followers (follow:true), scene steps inside any
   text list ({ move }, { face }, { wait }, { fx }, { chapter }, { warp }, { sets }, { give }, { battle }), locked-door words per map
   (doors:{ "x,y": text spec }), time of day (tod:[{ when, unless, mode }]) and music by story state (musicBy). Book 1 lives in
   rpg/book1.js. Trainers may set survive:N (win by lasting N enemy turns) and lossOk (losing carries the story on). */

/* Story setup: the cold open before the first map, the deck-pick prompt, hunter ranks (first match wins) and their stinger.
   Book 1 (v0.89): you start as a hopeful and earn the Tin licence at the trials. */
const RPG_STORY = {
  intro: "b1_intro", introMusic: "cold-open", pickPrompt: "b1_pick_deck", startText: null,
  firstRank: "Hopeful", ranks: [ { flag:"b1_licensed", name:"Tin" } ], rankStinger: "sting-rankup"
};
// Book 1 opens on the night of the fire: the harvest fair in Brindle Ford's square (rpg/book1.js has the story).
const RPG_START = { map:"hearthvale", x:68, y:63, dir:"up" };
const PRO_FORD_HEAL = { map:"house", x:4, y:6 };
// Interiors. Calder Mill, the branch hall and the inn always open; the Tanners' house only when Jessa lets you in.
// Story NPCs, scenes and lighting for these rooms come from rpg/book1.js.
const RPG_MAPS = {
  house: {
    name:"Calder Mill", parent:"hearthvale", music:"brindle-ford", heal:[4,6], lost:"b1_lost",
    rows:[
      "WWWWWWWWWWWW",
      "W_t__t___t_W",
      "W__________W",
      "W___tt_____W",
      "W___tt_____W",
      "W__________W",
      "W__________W",
      "W__________W",
      "WWWW>>WWWWWW" ],
    warps:[ { x:4, y:8, to:"hearthvale", tx:76, ty:44, dir:"down" }, { x:5, y:8, to:"hearthvale", tx:76, ty:44, dir:"down" } ],
    npcs:[], signs:[ { x:6, y:1, text:"b1_sign_tin", sets:"b1_tin", show:"mads" } ], chests:[], scenes:[]
  },
  hall_ford: {
    name:"Brindle Ford Branch Hall", parent:"hearthvale", music:"branch-hall", heal:PRO_FORD_HEAL, lost:"b1_lost",
    rows:[
      "WWWWWWWWWWWWWW",
      "W_t________t_W",
      "W____________W",
      "W_ttt____ttt_W",
      "W____________W",
      "W____________W",
      "W____________W",
      "W____________W",
      "W____________W",
      "WWWWWW>>WWWWWW" ],
    warps:[ { x:6, y:9, to:"hearthvale", tx:71, ty:59, dir:"down" }, { x:7, y:9, to:"hearthvale", tx:71, ty:59, dir:"down" } ],
    npcs:[], signs:[ { x:7, y:1, text:"b1_notice", sets:"b1_read_notice" } ], chests:[], scenes:[]
  },
  inn_ford: {
    name:"The Ford Inn (working name)", parent:"hearthvale", music:"brindle-ford", heal:PRO_FORD_HEAL, lost:"b1_lost",
    rows:[
      "WWWWWWWWWWWW",
      "W_t______t_W",
      "W__________W",
      "W____ttt___W",
      "W__________W",
      "W_tt____tt_W",
      "W_tt____tt_W",
      "W__________W",
      "WWWW>>WWWWWW" ],
    warps:[ { x:4, y:8, to:"hearthvale", tx:87, ty:60, dir:"down" }, { x:5, y:8, to:"hearthvale", tx:87, ty:60, dir:"down" } ],
    npcs:[], signs:[], chests:[], scenes:[]
  },
  tanner_house: {
    name:"The Tanners' house", parent:"hearthvale", music:"brindle-ford", heal:PRO_FORD_HEAL, lost:"b1_lost",
    rows:[
      "WWWWWWWW",
      "W______W",
      "W______W",
      "W__tt__W",
      "W__tt__W",
      "W______W",
      "W______W",
      "WWW>>WWW" ],
    warps:[ { x:3, y:7, to:"hearthvale", tx:55, ty:75, dir:"down" }, { x:4, y:7, to:"hearthvale", tx:55, ty:75, dir:"down" } ],
    npcs:[], signs:[], chests:[], scenes:[]
  }
};

/* Placeholder words so the prototype runs. Story owns all of these: supply story/data/*.js that does
   Object.assign(RPG_TEXT, { key: ["line", "line", ...] }) and it overrides these at build time.
   A line may start with "Name: " to show a speaker. */
const RPG_TEXT = {
  gd_gate_south:    ["(placeholder) The south gate is barred. The fields are for licensed hunters on a contract."],
  gd_gate_east:     ["(placeholder) The east gate is shut. The Toll Road is no place for a Tin without a reason."],
  gd_gate_millrace: ["(placeholder) The mill's back gate is latched. Something big moves in the millrace."],
  gd_road_south:    ["(placeholder) South: the river road to Hollin's Cross. The road is out past the fen; not today."],
  gd_door_locked:   ["(placeholder) Locked."],
  hv_sign_barrow: ["(placeholder) An old barrow mouth, half buried in the hill. Cold air breathes out of it."],
  lost:        ["(placeholder) You were defeated and made your way back to safety."],
  chest_empty: ["The chest is empty."]
};
