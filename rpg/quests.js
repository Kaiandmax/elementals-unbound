/* ---------------- RPG layer: quests (owner: Game Dev; titles and objective lines are Story's) ----------------
   A quest shows in the journal once its `start` flag is set (or always, without one). Its current step is the first
   step whose `done` flag isn't set; `at` is where the pointer and the map marker lead ({ map, x, y }, or { chest:id }).
   kind: "main" | "contract" | "side". A step may take when / unless: it's skipped while they don't hold (chores done in any order).
   Book 1 (v0.89): one main quest per chapter of Story's plan (https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC). The
   objective lines are Game Dev drafts for Story to rewrite; flags are b1_* (rpg/book1.js lists them). */
const B1_HOME = { map:"house", x:5, y:6 }, B1_HALL = { map:"hall_ford", x:6, y:7 }, B1_SQUARE = { map:"hearthvale", x:70, y:63 };
const RPG_QUESTS = [
  { id:"b1_pro", kind:"main", title:"Prologue: The Fire", steps:[
    { done:"b1_card",        text:"Find Mads at the fair. He said he'd show Bea something.", at:{ map:"hearthvale", x:72, y:61 } },
    { done:"b1_gate_out",    text:"Fire across the lane to the north gate. Find another way out with Bea.", at:{ map:"hearthvale", x:62, y:48 } },
    { done:"b1_hid",         text:"Take Bea home to the mill, along the outside of the wall.", at:{ map:"hearthvale", x:76, y:44 } },
    { done:"b1_pro_done",    text:"Stand in front of Bea.", at:{ map:"hearthvale", x:79, y:45 } },
  ] },
  { id:"b1_int", kind:"main", title:"The Years Between", start:"b1_pro_done", steps:[   // Story's interlude (#202); objective lines are Game Dev drafts
    { done:"b1_int_box",     text:"Look at the five boxes on Hattie's table, and pick one.", at:{ map:"hall_ford", x:6, y:5 } },
    { done:"b1_int2",        text:"Play your first game, against Teo.", at:{ map:"hall_ford", x:5, y:7 }, unless:"b1_int2" },
    { done:"b1_im_hearth",   text:"Find the Hearthvale on Hattie's map.", at:{ map:"hall_ford", x:6, y:2 }, when:"b1_int3" },
    { done:"b1_im_two",      text:"Look at two of the five nations on the map.", at:{ map:"hall_ford", x:8, y:2 }, when:"b1_int3" },
    { done:"b1_int4",        text:"Head home. Hattie's watching the door.", at:{ map:"hall_ford", x:6, y:8 }, when:"b1_int3" },
    { done:"b1_int_done",    text:"Market day in the square.", at:{ map:"hearthvale", x:69, y:63 }, when:"b1_int4" },
  ] },
  { id:"b1_ch1", kind:"main", title:"Chapter 1: Spring", start:"b1_int_done", steps:[
    { done:"b1_dad_talk1",   text:"Morning at the mill. Talk to Dad.", at:{ map:"house", x:8, y:4 } },
    { done:"b1_job_hopper",  text:"Fill the hopper: a sack of grain from the stack by the wall.", at:{ map:"house", x:8, y:6 }, when:"b1_dad_talk1", unless:"b1_grain" },
    { done:"b1_job_hopper",  text:"Tip the grain into the hopper.", at:{ map:"house", x:9, y:4 }, when:"b1_grain" },
    { done:"b1_job_sacks",   text:"Tie off the full sacks at the chute.", at:{ map:"house", x:10, y:4 } },
    { done:"b1_job_sluice",  text:"Free the sticking sluice gate by the pond.", at:{ map:"hearthvale", x:81, y:38 } },
    { done:"b1_tilly_done",  text:"Back inside to Dad.", at:{ map:"house", x:8, y:4 } },
    { done:"b1_flour_up",    text:"Pick up the baker's flour from the chute.", at:{ map:"house", x:10, y:4 } },
    { done:"b1_flour",       text:"Carry the morning's flour to the bakery.", at:{ map:"hearthvale", x:108, y:66 } },
  ] },
  { id:"b1_ch2", kind:"main", title:"Chapter 2: The Notice Board", start:"b1_flour", steps:[
    { done:"b1_signed",      text:"Sign up for the trials at the branch hall.", at:{ map:"hall_ford", x:3, y:2 } },
    { done:"b1_jessa_met",   text:"Jessa's in the hall. Talk to her.", at:{ map:"hall_ford", x:6, y:5 } },
    { done:"b1_ch3",         text:"Go home.", at:B1_HOME },
  ] },
  { id:"b1_ch3", kind:"main", title:"Chapter 3: Practice", start:"b1_ch3", steps:[
    { done:"b1_duel1",       text:"Meet Jessa in the river meadow below the mill.", at:{ map:"hearthvale", x:88, y:39 } },
    { done:"b1_duel2",       text:"Again. This time, build around Mads's cards.", at:{ map:"hearthvale", x:88, y:39 } },
    { done:"b1_ch3_done",    text:"A wild in the reeds. Drive it off.", at:{ map:"hearthvale", x:85, y:41 } },
  ] },
  { id:"b1_ch4", kind:"main", title:"Chapter 4: The Examiner", start:"b1_ch4", steps:[
    { done:"b1_landed",      text:"Half the town is at the landing to see the barge come in.", at:{ map:"hearthvale", x:90, y:61 } },
    { done:"b1_inn",         text:"Coll and Ada wanted an inn. See how they're getting on before supper.", at:{ map:"hearthvale", x:87, y:59 } },
    { done:"b1_ch5",         text:"Go home for supper.", at:B1_HOME },
  ] },
  { id:"b1_ch5", kind:"main", title:"Chapter 5: Day One", start:"b1_ch5", steps:[
    { done:"b1_rules",       text:"Be in the hall yard at dawn.", at:B1_SQUARE },
    { done:"b1_bound",       text:"Go out through the south gate, beat a wild and bind something from it.", at:{ map:"hearthvale", x:84, y:89 } },
    { done:"b1_ch5_done",    text:"Back through the south gate before the dusk bell.", at:{ map:"hearthvale", x:71, y:64 } },
  ] },
  { id:"b1_ch6", kind:"main", title:"Chapter 6: The Draw", start:"b1_ch5_done", steps:[
    { done:"b1_drawn",       text:"The draw is at the hall tonight.", at:B1_HALL },
    { done:"b1_ch7",         text:"Go home. Try to sleep.", at:B1_HOME },
  ] },
  { id:"b1_ch7", kind:"main", title:"Chapter 7: Jessa", start:"b1_ch7", steps:[
    { done:"b1_squared",     text:"The square's a duelling ground today. Coll and Sim are on first. Get up to the rope.", at:{ map:"hearthvale", x:69, y:61 } },
    { done:"b1_jessa_beaten", text:"Jessa's on her mark, waiting.", at:{ map:"hearthvale", x:79, y:64 } },
    { done:"b1_ch7_done", when:"b1_jessa_follow", text:"Jessa went home. Go after her.", at:{ map:"hearthvale", x:55, y:75 } },
    { done:"b1_ch8",         text:"Go home.", at:B1_HOME },
  ] },
  { id:"b1_ch8", kind:"main", title:"Chapter 8: The Final", start:"b1_ch8", steps:[
    { done:"b1_coll_beaten", text:"Semi-final: Coll, in the square.", at:{ map:"hearthvale", x:69, y:63 } },
    { done:"b1_final",       text:"The final: step onto the west mark.", at:{ map:"hearthvale", x:69, y:64 } },
  ] },
  { id:"b1_ch9", kind:"main", title:"Chapter 9: Four Tins", start:"b1_ch8_done", steps:[
    { done:"b1_badges",      text:"Dusk. The badges, in the square.", at:B1_SQUARE },
    { done:"b1_counter",     text:"A lamp's still burning in the hall.", at:{ map:"hall_ford", x:9, y:4 } },
    { done:"b1_done",        text:"Go home.", at:B1_HOME },
  ] },
  { id:"hv_barrow", kind:"side", title:"The Breathing Barrow", start:"scene_met_barrow", steps:[
    { done:"barrow_c2_found", text:"Something cold breathes out of the barrow in the hills. Find the bottom of it.", at:{ chest:"barrow_c2" } },
  ] },
];
