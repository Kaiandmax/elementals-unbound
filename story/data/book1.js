/* ---------------- Story: Book 1, "The Trials" (owner: Story) ----------------
   Story's words for the Book 1 demo. Overrides Game Dev's drafts in rpg/book1.js by key (this file loads later).
   Plan: https://claude.ai/artifact/Stt5cfufji6qawxPDtDzNC. Scene steps ({ move }, { sets }, ...) are kept exactly where
   Game Dev placed them; only the words around them change.
   Voice rules (story/bible.md): one dialogue box per line (<= 140 chars), no speeches, nobody explains what the player
   can see. Wren is "you" in narration, so pronoun tokens ({they}, {is|are}) are needed only when someone talks about Wren. */

Object.assign(RPG_TEXT, {
  b1_intro: [
    "Brindle Ford. The last walled town on the River Brindle before the wild country.",
    "Ten years ago, late summer. The night of the harvest fair."
  ],
  b1_pick_deck: ["Choose the element Wren grows up loving: the cards Wren saves for, trades for, and dreams about."],
  b1_lost: ["You wake in your own bed at the mill. There's bread on the stool, and Dad hasn't said a word about it."],

  /* ---- Prologue: The Fire (restaged by Game Dev from the scene sheet, #139; steps are his, words are Story's) ---- */
  b1_pro_open: [
    { chapter:"Prologue", title:"The Fire" },
    "Lanterns strung across the square. Hot cider, burnt sugar, and a fiddle somewhere behind the stalls.",
    "Bea has hold of your hand, and she isn't letting go. She's four. This is the biggest night of her life.",
    "Bea: Mads said he'd show me a real one. A real light. He promised."
  ],
  b1_pro_bea: ["Bea: Where's Mads? You said he'd be by the well.", "She hauls on your hand like a dog on a lead."],
  b1_pro_dad: ["Dad: Where I can see you, the pair of you.", "Dad: And keep your sister off the cider. Last year she was sick on Hob's boots."],
  b1_pro_hob: ["Hob: Calder's two! Your father let you out past dark? Must be a fair.", "Hob: Ilse says the east wall won't last the winter. I say it'll last till spring. Loser buys."],
  b1_pro_ilse: ["Ilse: It won't last the winter.", "Ilse: Hob's lost every bet he's made since the thaw. He keeps making them. It's very good for me."],
  b1_pro_folk1: ["Best cider in the Hearthvale. Hollin's Cross can say what it likes."],
  b1_pro_folk2: ["Mind the lanterns, little ones. Hob strung them himself, so half of them are coming down by midnight."],
  b1_pro_folk3: ["Apples, three for a copper! Bea, love, have one for nothing. Don't tell your father. He'll want paying for flour."],
  b1_pro_folk4: ["The Hollin's Cross barge is late. It's always late on fair night. They stop at every landing for cider."],
  b1_pro_folk5: ["The inn's full to the rafters. Every farm for three miles has come in."],
  b1_pro_bea_bark: ["Bea: The well! He said by the well!", "Bea: Come on. Come on."],
  b1_pro_fiddler: ["The fiddler doesn't stop to talk. He winks at Bea over the bow and plays faster."],
  b1_pro_bridge_fair: ["Too many people on the bridge. Bea would get trodden on."],
  b1_pro_apples_down: ["Apples all over the cobbles. Nobody's picking them up."],
  b1_pro_mads_after: ["Mads: Go on, the pair of you. Fair's not over yet."],
  b1_hound_growl: ["A cinder hound, lit from the inside like a coal in a grate. It shows you its teeth. Not this way."],
  b1_stag_look: ["You can't look at it long. It's like opening the bread oven and putting your face in."],
  b1_fire_lane: ["The lane's burning. You can feel the heat on your face from here."],
  b1_door_fire: ["Barred. Nobody's opening a door tonight."],

  // P2: Mads's light and the card (steps are Game Dev's, #139)
  b1_pro_light: [
    { move:"wren", to:[62,55], speed:2.6 }, { face:"wren", dir:"up" }, { face:"mads_fair", dir:"down" },
    "Mads: There she is. Come here, then. Watch my hands. No, closer. You'll miss it.",
    { move:"bea_small", to:[63,54], speed:2.4 }, { face:"bea_small", dir:"up" },
    { fx:"spark", at:"mads_fair", ms:1300 },
    { fx:"spark", from:"mads_fair", to:"bea_small", ms:900 },
    { music:"none", fade:0.05 }, { fx:"puff", at:"bea_small", ms:400, nowait:true }, { fx:"spark", at:"bea_small", ms:1500, nowait:true },
    "Bea screams so loud the fiddler stops.",
    { music:"map", fade:0.4 },
    "Mads: Put your finger on it.",
    "It isn't hot. It feels like a moth.",
    { fx:"spark", from:"bea_small", to:"mads_fair", ms:900 },
    "Bea: Again.",
    "Mads: That's your lot. It's tired.",
    { face:"mads_fair", dir:"left" }, { wait:450 }, { face:"mads_fair", dir:"right" }, { wait:450 }, { face:"mads_fair", dir:"down" }, { wait:300 },
    "Mads: And you. Hold on. I had it this morning.",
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
    { pose:"mads_fair", as:"" }, { face:"mads_fair", dir:"right" }, { move:"bea_small", to:[62,54], speed:3 },
    { cam:[84,55], speed:7 }, { tint:"#ff8a3a", a:0.14, ms:900 },
    "It's like the sun coming up. But the sun went down an hour ago.",
    { sets:"b1_bell" }, { music:"map", fade:0.6 }, { move:"dad_fair", to:[53,53], speed:3, nowait:true }, { tint:"none", ms:600, nowait:true },
    ...[[1, 72, 55], [2, 74, 57], [3, 71, 57], [4, 78, 55], [5, 69, 53], [6, 82, 57]].map(([i, x, y]) => ({ move:"hound_p" + i, to:[x, y], speed:3.6 + i * 0.2, nowait:true })),
    { wait:900 },
    { cam:[89,56], speed:6 }, { fx:"shake", ms:500 }, { wait:500 }, { fx:"shake", ms:700 },
    { sets:"b1_gate_down" }, { fx:"puff", at:[91,56], ms:700 }, { wait:400 },
    { move:"stag_walk", path:[[88,56],[78,56],[70,56],[68,55]], speed:1.5, nowait:true }, { cam:"stag_walk", speed:3 },
    { sets:["b1_stag_in", "b1_posts"] },
    { move:"hob_fair", to:[64,54], speed:4.5, nowait:true },
    "Hob: Crowned! Ilse! Mads! On me!",
    { move:"ilse_fair", to:[65,53], speed:4.5, nowait:true }, { move:"mads_fair", to:[63,54], speed:4.5 }, { wait:300 },
    { face:"mads_fair", dir:"left" },
    "Mads: Find your dad.",
    { face:"mads_fair", dir:"right" }, { face:"hob_fair", dir:"right" }, { face:"ilse_fair", dir:"right" },
    { pose:["hob_fair", "ilse_fair", "mads_fair"], as:"hold" }, { fx:"flare", on:["hob_fair", "ilse_fair", "mads_fair"], ms:800 },
    { sets:"b1_wild" }, { fx:"rise", on:"hob_wild", ms:1200 }, { fx:"shake", ms:400 },
    "For a moment the Stag stops. People cheer. You cheer.",
    { wait:500 }, { fx:"flash", ms:500 }, { fx:"shake", ms:800 }, { fx:"smoke", on:"hob_wild", ms:700 },
    { sets:["b1_wild_gone", "b1_hob_down"] }, { wait:700 },
    { move:"ilse_fair", to:[65,54], speed:4 }, { face:"ilse_fair", dir:"left" },
    "Ilse: Hob! Hob, get up!",
    "Ilse: Hob!",
    { face:"ilse_fair", dir:"right" }, { fx:"flash", ms:500 }, { fx:"shake", ms:800 },
    { sets:"b1_ilse_down" }, { wait:700 },
    { pose:"mads_fair", as:"" }, { move:"mads_fair", path:[[63,53],[62,52],[61,51]], speed:1.6, nowait:true }, { move:"stag_sq", to:[66,53], speed:1, nowait:true },
    { wait:1500 }, { face:"mads_fair", dir:"right" }, { wait:500 },
    { fx:"shake", ms:900 }, { fx:"puff", at:[61,51], ms:600, nowait:true }, { sfx:"crash" },
    { sets:"b1_mads_down" },
    "Mads: Agh!",
    { move:"stag_sq", path:[[69,55],[72,56],[86,56]], speed:1.3, nowait:true },
    { text:"b1_pro_dadgo" }
  ],
  // P4: Dad
  b1_pro_dadgo: [
    { cam:"wren", speed:7 }, { move:"wren", to:[60,55], speed:3 }, { face:"wren", dir:"left" },
    "Dad: Wren! Wren!",
    { move:"dad_fair", path:[[57,54],[60,54]], speed:4 }, { face:"dad_fair", dir:"down" }, { face:"wren", dir:"up" },
    { pose:"dad_fair", as:"kneel" }, { wait:400 }, { face:"wren", dir:"down" }, { wait:350 }, { face:"wren", dir:"up" }, { wait:250 },
    "Dad: Take Bea home. Up the mill alley. Hold her hand and don't let go of it. Doesn't matter what you see.",
    "Wren: Where are you going?",
    "Dad: Look after your sister. Go on, love. Now.",
    { pose:"dad_fair", as:"" }, { move:"dad_fair", path:[[61,54],[62,52]], speed:4.5 },
    { sets:"b1_dad_gone" }, { wait:500 },
    "Then Bea tugs at your hand, and you go."
  ],
  // P5: the way home
  b1_pro_wait: ["Bea can't keep up. You go back for her."],
  b1_pro_alley: ["The thatch has caught on both sides. Bits of it are coming down in the road."],
  b1_pro_road: ["The gatehouse roof has come down across the road. It's burning."],
  b1_pro_knock: ["You knock. Someone's crying on the other side.", "The crying stops. Nobody comes."],
  b1_hound_yard: ["A cinder hound at the end of the yard. It's smaller than they looked from the square.", "It turns round and shows you its teeth. You back out the way you came."],
  b1_pro_gate_down: ["The east gate, flat on the road. Something walked in over it."],
  b1_pro_hob_down: ["Hob. His hat's still on. He doesn't move."],
  b1_pro_ilse_down: ["Ilse is lying in front of Hob, where she stood. You look away."],
  b1_pro_mads_beam: ["Mads, under the beam. Dad's with him.", "Dad said take Bea home."],
  b1_pro_dad_beam: ["Dad has the beam in both hands, his sleeves pulled down over them. He doesn't see you.", "He told you to go."],
  b1_pro_shoe: [
    "Bea has lost a shoe. She didn't say until now.",
    "Bea: Is Dad coming?",
    "Wren: Mind the step."
  ],
  b1_pro_milldoor: ["Smoke is rolling out under the mill door.", "You thought as far as the mill. You didn't think any further.", { text:"b1_pro_reeds" }],
  b1_pro_carriers: ["They don't stop. They've carried him all the way from the square."],
  b1_pro_mads_door: ["Mads: Don't look at the leg. Look at the tablecloth. It's somebody's best."],
  b1_pro_scorch: ["The hedge is burned black where it came through."],
  // P6: the reeds
  b1_pro_reeds: [
    { sets:"b1_reeds" },
    { move:"wren", path:[[58,44],[58,40],[55,39],[53,38]], speed:2.4 }, { face:"wren", dir:"down" }, { wait:400 },
    "The reeds are higher than your head. You pull her in until the water's over your ankles and you can't see the lane.",
    { pose:["wren", "bea_small"], as:"sit" },
    "You sit on the root of the old willow and put your coat round both of you.",
    "The card is still in your hand. You've bent it.",
    { tint:"#ff6a20", a:0.2, ms:2600 },
    { fx:"sparks", at:[60,44], ms:2600, nowait:true }, { sfx:"crash" }, { fx:"shake", ms:500 }, { wait:1200 },
    "Bea: Was that the hall?",
    "Wren: I don't think so.",
    "Bea cries until she gets hiccups.",
    "Bea: Hic.", { wait:700 }, "Bea: Hic.",
    "Then she's asleep, with her face in your neck and her hand wound into your sleeve.",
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
    "She is.",
    { pose:["wren", "bea_small"], as:"" },
    { move:"wren", path:[[55,39],[58,40],[58,44],[57,44]], speed:2 }, { face:"wren", dir:"left" },
    { sets:"b1_hm1" }, { fx:"puff", at:[55,45], ms:500 }, { wait:700 },
    { sets:"b1_hm2" }, { wait:600 },
    { sets:"b1_hm3" }, { wait:600 },
    { face:"hound_m1", dir:"right" }, { face:"hound_m2", dir:"right" }, { face:"hound_m3", dir:"right" }, { wait:500 },
    "They don't bark. They look at you, and then all three of them look past you.",
    "You can feel it on the back of your neck before you turn round. Like the bread oven when Dad opens it and you're standing too close.",
    { sets:["b1_stag_gap", "b1_hedge_burnt"] }, { music:"map", fade:0.8 }, { fx:"puff", at:[61,39], ms:600, nowait:true },
    { face:"wren", dir:"right" }, { wait:600 },
    { move:"bea_small", to:[56,45], speed:3 }, { face:"bea_small", dir:"right" },
    "You push Bea behind you. She gets two fistfuls of the back of your shirt.",
    "There's the pond. You think about the pond. You couldn't carry her that fast.",
    { pose:"wren", as:"hold" },
    "You hold up the card the way Ilse did, arm out, feet apart. Your arm shakes, so you hold it with the other one.",
    "Wren: Go away.",
    { move:"stag_mill", to:[60,41], speed:0.7 },
    { card:"curl" },
    "It comes on a step. There's mud on its legs, ordinary mud, drying and flaking off. The edge of the card starts to curl.",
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
    { sets:"b1_sera" }, { move:"seraphine", path:[[57,47],[58,45]], speed:1.3 }, { face:"seraphine", dir:"right" },
    "A woman in a long pale coat, with a filthy hem. She isn't running. She has a card between two fingers, and she turns it over.",
    { fx:"flare", on:["seraphine"], ms:700 }, { wait:400 },
    { fx:"smoke", on:"stag_mill", ms:1500 }, { wait:500 },
    { fx:"smoke", on:"hound_m1", ms:800 }, { wait:450 }, { fx:"smoke", on:"hound_m2", ms:800 }, { wait:450 }, { fx:"smoke", on:"hound_m3", ms:800 }, { wait:700 },
    { cam:[64,53], speed:9 }, { wait:500 }, { sets:"b1_stag_gone" }, { fx:"flash", ms:700 }, { wait:1000 }, { cam:"wren", speed:9 },
    { tint:"none", ms:2500, nowait:true }, { wait:1400 },
    "It's very quiet. The wheel is still turning.",
    "Down past the burnt hedge, a stag is running for the trees. Just a stag, singed and shaking.",
    "Three thin dogs go after it. None of them looks back.",
    { face:"seraphine", dir:"left" }, { move:"seraphine", to:[58,44], speed:1.2 }, { face:"seraphine", dir:"left" }, { pose:"seraphine", as:"kneel" },
    "Seraphine: Did you stand in front of her the whole time?",
    "You nod.",
    "Seraphine: Good. You can put your arms down now. It's over.",
    { wait:1100 },
    "Your arms won't go. She takes your wrists and brings them down, one and then the other, and holds on until they stop shaking.",
    { pose:"wren", as:"" }, { wait:600 },
    "Seraphine: I've seen grown hunters run from less than that. What's your name?",
    "Wren: Wren. Calder. That's Bea. She's lost her shoe.",
    "Seraphine: Wren Calder. Hello, Bea.",
    "Bea: Are you a real one?",
    "Seraphine laughs. It seems to surprise her.",
    { pose:"seraphine", as:"" },
    { text:"b1_pro_home" }
  ],
  // P9: Dad and Mads
  b1_pro_home: [
    "Dad: Wren! Bea!",
    { sets:"b1_dad_back" }, { move:"dad_dawn", path:[[57,46],[57,45]], speed:4 }, { face:"dad_dawn", dir:"up" }, { face:"wren", dir:"down" },
    { pose:"dad_dawn", as:"hug" },
    "Dad's black to the eyes, with rags round both hands. He doesn't say anything. He gets an arm round each of you and holds on.",
    { wait:1300 },
    "It hurts, and he smells of smoke, and you find that now you're crying.",
    { sets:"b1_carry" },
    { move:"carrier_a", path:[[57,46],[58,45]], speed:1.4, nowait:true }, { move:"mads_door", to:[57,46], speed:1.3, nowait:true }, { move:"carrier_b", to:[57,47], speed:1.3 },
    "Two men come up the lane in step, with a door between them. Mads is on it under somebody's best tablecloth. He's grey.",
    "Mads: If you hit one more rut you can put the bloody door down and I'll walk.",
    { pose:"dad_dawn", as:"" }, { face:"wren", dir:"down" }, { wait:400 },
    { card:"burnt", title:"Mads's card" },
    "The top corner has burned away. There's a brown thumbprint on it where you held on.",
    { fx:"fadeout", ms:1600 },
    { sets:"b1_pro_done" },
    { warp:{ map:"house", x:5, y:6, dir:"up" } },
    { chapter:"Chapter 1", title:"Spring" },
    { fx:"fadein", ms:1400 },
    "Ten years later.",
    "Morning at Calder Mill. The wheel's turning, the sluice is sticking, and there's flour in everything."
  ],
  // Not reached in the restaged Prologue (the scene runs straight on), kept for the NPCs that still name them.
  b1_pro_sera: ["Seraphine: Stay with your sister. Your father's coming. I can hear him shouting your names from here."],
  b1_pro_dad_dawn: ["Dad doesn't say anything. He gets down in the mud and holds on to both of you."],

  /* ---- Chapter 1: Spring ---- */
  b1_sign_tin: [
    "The tin on the shelf. Nine cards in it, one for every year since the fire. And one more, worn soft, that does nothing.",
    "Mads sends a card every year on the night of the fire, with a note from wherever he is.",
    "This year's reads, \"Drawn off a wild in the Saltmere canals. It bites. Don't let your sister play with it. M.\""
  ],
  b1_bea_ch1: ["Bea's doing the mill's accounts at the kitchen table, ink to the elbow.", "Bea: Dad's added the oats twice again. Don't tell him. I'll fix it."],
  b1_bea_ch1b: ["Bea doesn't look up from the accounts. Which means she heard every word."],
  // Chapter 1 restaged by Game Dev from the scene sheet (#146); steps are his, words are Story's. His short pokes
  // (b1_grain_early/_held/_done, b1_hopper_*, b1_chute_done, b1_stones_early, b1_sluice_*, b1_ch1_dad_nod) and the
  // steps-only keys b1_ch1_tin and b1_ch1_baker stay in rpg/book1.js.
  // P1: waking
  b1_ch1_wake: [
    { move:"wren", path:[[7,6],[7,2],[6,2]], speed:2.6 }, { face:"wren", dir:"up" },
    { cam:[6,1], speed:4 }, { wait:1400 }, { cam:"wren", speed:4 },
    "The wheel's been going since before it was light. So has Dad."
  ],
  b1_hearth: ["Porridge in the pot, gone solid. Dad made it at five and forgot it at five past."],
  b1_cabinet: ["Dad's good shirt, ironed, folded, never worn. And Mum's shawl, which nobody takes out."],
  b1_door_mill_early: ["Dad'll want you on the sacks first."],
  // P2: the morning's work
  b1_ch1_work: [
    "Dad: Sluice is sticking again. Take the pole to it when you've a minute.",
    "He goes back to the stones. The hopper's low, and there are full sacks waiting at the chute."
  ],
  b1_work_grain: ["You heave a sack of grain up across your shoulders. It was heavier when you were twelve. Not by much."],
  b1_work_hopper: [ { fx:"puff", at:[9,3] }, "Grain into the hopper. It goes down with a hiss like rain." ],
  b1_work_sacks: [ { pose:"wren", as:"work" }, { wait:700 }, { pose:"wren", as:"" },
    "Three full sacks. You tie them off the way Dad taught you: two turns and a hitch." ],
  b1_ch1_sluice: [
    { face:"wren", dir:"@sluice" }, { pose:"wren", as:"lean" }, { fx:"shake", ms:350 }, { wait:600 },
    { sets:"b1_job_sluice" }, { pose:"wren", as:"" }, { fx:"puff", at:[59,38] },
    "The gate sticks, then gives all at once. The race runs white under it, and the wheel picks up.",
    { sets:"b1_dad_out" }, { move:"dad_out", path:[[55,44],[58,44],[58,39]], speed:1.6 }, { face:"dad_out", dir:"right" }, { sets:"b1_dad_oiling" }
  ],
  b1_dad_oil: ["Dad's oiling the hinge a drop at a time, working each drop in with his thumb. He's always done it that way."],
  // P3: Tilly
  b1_dad_work_done: ["Dad: That's it."],
  b1_ch1_tilly: [
    { sets:"b1_dad_in" }, { move:"dad_walk", path:[[5,7],[7,7],[7,5],[8,5],[8,4]], speed:2.2 }, { face:"dad_walk", dir:"right" },
    { text:"b1_dad_work_done" }, { pose:"dad_walk", as:"work" }, { wait:900 },
    { sfx:"door-bang" }, { sets:"b1_tilly_in" }, { move:"tilly_run", path:[[4,7],[4,6],[5,5]], speed:5.5 }, { fx:"puff", at:[5,5] }, { face:"tilly_run", dir:"@wren" },
    "Tilly: It's up! The notice! At the hall! The trials!",
    { face:"wren", dir:"@dad_walk" }, { wait:1800 }, { pose:"dad_walk", as:"" }, { wait:900 },
    { pose:"bea", as:"" }, { wait:500 }, { text:"b1_bea_ch1b" },
    "Dad: Eat first.",
    "Dad: Then the baker's flour on your way in. She'll want it before noon.",
    { fx:"puff", at:"tilly_run" }, { text:"b1_tilly_house" },
    { sets:"b1_tilly_done" }
  ],
  // P4: eat first
  b1_hearth_eat: ["You eat the porridge standing up. Dad watches you do it and doesn't say sit down."],
  b1_hearth_after: ["The pot's scraped clean and left to soak."],
  b1_dad_eat: ["Dad: Eat."],
  // P5: the flour
  b1_door_mill_flour: ["The baker's two sacks are still by the chute."],
  b1_take_flour: ["You get the baker's two sacks up across your shoulders. The bakery is at the far end of the main street."],
  b1_washer_flour: ["Calder flour, is it? Mind you don't drop it in my rinse water."],
  b1_carter_flour: ["Carter: Mind the wheel. I'll not stop for flour."],
  b1_baker_ate: ["Baker: You've had breakfast, at least? Your father would've made you."],
  b1_baker_noeat: ["Baker: You look like you've not eaten. Your father will hear about that."],
  b1_tilly_house: ["Tilly: Four places! Teo said! You're going. You're going, aren't you? Everyone says you're going."],
  b1_dad_flour: ["Dad: Flour won't walk itself to the baker."],
  b1_baker_early: ["Baker: No flour, no bread. You can tell your father I said so."],
  b1_baker_flour: [
    "You set the sacks down on her counter.",
    "Baker: Calder flour, and only a bit late. Is your father ill?",
    "Baker: Off to the hall? The whole town's off to the hall. Go on, then."
  ],
  b1_baker_after: ["Baker: Bread at noon. Go and get your name down before Teo runs out of ink."],

  /* ---- Chapter 2: The Notice Board ---- */
  // Chapter 2 restaged by Game Dev from the scene sheet (#152); steps are his, words are Story's. The steps-only keys
  // b1_ch2_hesk, b1_ch2_tally and b1_ch2_notice stay in rpg/book1.js; they insert b1_hesk_ch2, b1_sign_tally and
  // b1_notice/b1_notice_after from here. Retired: b1_teo_sign, b1_sowerby, b1_jessa_hall, b1_home2.
  // P1: the town
  b1_well: ["The well. Scratched into the rim, years ago: an H with a short row of marks under it, and an I with a much longer row."],
  b1_sign_landing: ["The river landing. The barge from Hollin's Cross ties up here, when it bothers to come."],
  // P2: Hattie and the east gate
  b1_ch2_hattie: [
    { cam:"hattie_steps", speed:7 }, { face:"hattie_steps", dir:"right" },
    "Hattie: WHO left the east gate open?",
    { freeze:true }, { wait:1100 },
    { sets:"b1_goat" }, { cam:[72,56], speed:9 }, { move:"goat_ch2", to:[69,56], speed:1.3 }, { wait:400 },
    { cam:"hattie_steps", speed:9 },
    "Hattie: Was it the goat? If it was the goat, I'll know.",
    { cam:[87,56], speed:14 }, { move:"watch", to:[91,56], speed:4.5 }, { face:"watch", dir:"right" }, { sfx:"door-bang" }, { wait:500 },
    { freeze:false }, { cam:"wren", speed:14 },
    { face:"hattie_steps", dir:"@wren" },
    "Hattie: Calder. Notice is up. Don't block my door.",
    { move:"hattie_steps", to:[60,50], speed:2.6 }, { sets:"b1_hattie_in" }
  ],
  b1_goat: ["The goat looks at you as if it knows exactly who left the gate open."],
  // P3: Hesk's tally (the count follows the chapter: 31, 34 at Ch 5, 36 at Ch 7; see b1_hesk_ch5/ch7)
  b1_sign_tally: [
    "Chalked on the hall wall in Hesk's square hand: wild sightings inside a mile of the wall, since the thaw.",
    "Thirty-one. Last year, by this time, it was nine."
  ],
  // P4: the hall, the queue, Teo
  b1_hall_first: ["The branch hall. Ink, wet coats and a stove that smokes when the wind's in the east.", "There's a queue at Teo's desk. You join the end of it."],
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
  b1_teo_after_sign: ["Teo: You're on the list. I've checked. Twice. Three times, actually."],
  b1_teo_ch5: ["Teo: Eight back with essence. I wasn't one of them. There's always next year. Is there? There is."],
  b1_teo_ch7: ["Teo: I'm keeping the bracket. Somebody has to, and Hattie says I've got the neatest hand in the hall."],
  b1_teo_after: ["Teo: Tin. I wrote you into the ledger myself. I did your capital W very carefully."],
  // P5: the notice (printed as a sheet; the bracketed last line becomes Hattie's signature)
  b1_notice: [
    "BRINDLE FORD LICENSING TRIALS",
    "Four Tin places this spring.",
    "Day one: beat a wild and bring back its essence. Days two and three are the bracket, in the market square.",
    "The examiner is a Gold hunter, name to follow. (H. Brask, Branch Master)"
  ],
  b1_notice_after: ["Four places. You count the queue behind you without meaning to."],
  // P6: Sowerby and the glass case (scenery only: never for sale; TCG, m-1798002691700-tcg)
  b1_ch2_sowerby: [
    { pose:"sowerby", as:"work" },
    "Sowerby: Calder's child. I hear you've a tin of Orrin's cards up at the mill.",
    "Sowerby: Forty for the nine.",
    { pose:"sowerby", as:"" }, { face:"sowerby", dir:"@wren" },
    "Sowerby: It's too low.",
    { pose:"sowerby", as:"work" },
    "He doesn't raise it. He goes back to his loupe."
  ],
  b1_sowerby_again: ["Sowerby: Forty. Still too low. Still my offer."],
  // Sowerby's counter after Chapter 2 (a card binder, #157): his talk line, then his counter opens.
  b1_sowerby_bind: ["Sowerby: Forty for the nine. Still too low. Still my offer.", "Sowerby: Or you've brought essence. Plain stock I'll bind for you here. The harder work's done out at the standing stones."],
  // The binder at the standing stones (#157; Uncommons, Rares, confluence cards). Speaker stays "Binder" until named.
  b1_binder_first: [
    "Binder: Mind the ring. The old essence runs strong between these stones. That's why I work out here, and not in some town.",
    "Binder: Bring me what you drew off the wilds, and I'll bind it into a card I've made by hand.",
    "Binder: The harder cards, mind. Plain stock's Sowerby's trade."
  ],
  b1_binder_again: ["Binder: Back, are you? Let's see what you've brought."],
  b1_sowerby_after: ["Sowerby: Bought a whole deck tonight. Academy cards, every one. Don't ask me who from, because I won't say."],
  b1_sowerby_case: ["A glass case, locked. Three cards in it, each with a price on a string. None of the prices is under two hundred."],
  // P7: Jessa
  b1_ch2_jessa: [
    "Jessa Tanner's already signed. She's leaning by the stove like she pays the rent on it.",
    "Jessa: Thought you'd be in yesterday. Thought you'd have slept on the step.",
    { pose:"jessa_hall", as:"" }, { move:"jessa_hall", to:"@wren", speed:2.2 }, { face:"jessa_hall", dir:"@wren" }, { face:"wren", dir:"@jessa_hall" }, { wait:400 },
    "She looks at your hands. Nothing in them.",
    "Jessa: Practice tomorrow? The meadow under your mill. I'll bring two hall decks. Hattie owes me.",
    { move:"jessa_hall", path:[[6,7], [6,8]], speed:2.6 }, { face:"jessa_hall", dir:"down" }, { wait:600 },
    "Jessa: Bring the tin.",
    { sfx:"door-bang", o:{ vel:0.4 } }, { sets:"b1_jessa_met" }
  ],
  b1_jessa_hall_again: ["Jessa: Tomorrow. Meadow. First light. If you're late I'm playing your sister instead."],
  // P8: supper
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

  /* ---- Chapter 3: Practice ---- */
  b1_jessa_m1: [
    "Jessa: You came. Here. Hall deck. It's terrible. So's mine, so it's fair.",
    "Jessa: Energy, creatures, attack. That's all today. Nothing clever."
  ],
  b1_jessa1_win: ["Jessa: Huh.", "Jessa: Right. Again. And this time play your own cards, so I can beat them properly."],
  b1_jessa1_lose: ["Jessa: Ha! Don't sulk. I've had more practice. I've had loads more practice.", "Jessa: Again. Your own cards this time."],
  b1_jessa_m2: [
    "Jessa: Your nine, then. Build round them.",
    "She takes another deck out of her bag. The box is old and mended at one corner with string.",
    "Jessa: My dad's. Earth. And if you go easy on me because of it, I'll know."
  ],
  // Chapter 3 restaged by Game Dev from the scene sheet (#156); steps are his, words are Story's. Retired: b1_jessa2_end,
  // b1_sprite_win. b1_jessa_m1/m2 stay as talk fallbacks. In-battle teaching lines show once each, as barks.
  b1_ch3_meadow: [
    { tint:"#e6edf2", a:0.18, ms:0, nowait:true },
    { face:"wren", dir:"@jessa_m1" }, { wait:500 },
    { sets:"b1_ch3_up" }, { fx:"puff", at:[66,38] }, { face:"jessa_m1", dir:"@wren" }, { wait:300 },
    "Jessa: You came.",
    { fx:"toss", from:"jessa_m1", to:"wren" }, { pose:"wren", as:"hold" },
    "Jessa: Here. Hall deck. It's terrible. So's mine, so it's fair.",
    { pose:"wren", as:"" },
    { move:"jessa_m1", to:[66,40], speed:2.4, nowait:true }, { move:"wren", to:[63,40], speed:2.4 },
    { face:"wren", dir:"right" }, { wait:250 }, { face:"jessa_m1", dir:"left" }, { pose:["jessa_m1", "wren"], as:"ready" }, { wait:400 },
    "Jessa: Energy, creatures, attack. That's all today. Nothing clever.",
    { tint:"none", ms:1200, nowait:true },
    { sets:"scene_b1_ch3_meadow" }, { battle:"jessa_m1" }
  ],
  b1_ch3_box: [
    { sets:"scene_b1_ch3_box" },   // this scene ends in a battle, so mark it played now
    { pose:"wren", as:"" },
    { move:"wren", to:[64,40], speed:2.4 }, { face:"wren", dir:"right" }, { face:"jessa_m2", dir:"left" },
    { pose:"jessa_m2", as:"sit" }, { wait:700 },
    { show:"box", title:"An old deck box, mended at one corner with string" },
    "Jessa: Your nine, then. Build round them.",
    { pose:"wren", as:"sit" }, { wait:400 },
    { show:"nine", title:"Mads's tin, open in the grass between you" },
    { wait:1200 },
    "Jessa: My dad's. Earth.",
    { show:"box", open:true, title:"The string comes off" },
    "Jessa: And if you go easy on me because of it, I'll know.",
    { pose:["jessa_m2", "wren"], as:"" }, { move:"wren", to:[63,40], speed:2.4 }, { face:"wren", dir:"right" },
    { pose:["jessa_m2", "wren"], as:"ready" }, { wait:500 },
    { battle:"jessa_m2" }
  ],
  b1_ch3_sprite: [
    { pose:["jessa_m2", "wren"], as:"" }, { sets:"b1_duel2" },   // the duel's flag now: this scene ends in a battle, so its own sets never run
    "Jessa: Not bad. You got your Manifest out at the right time, anyway.",
    { fx:"rustle", at:[63,43] }, { face:"wren", dir:"down" }, { face:"jessa_m3", dir:"down" }, { cam:[63,41.6], speed:4 }, { wait:300 }, { fx:"rustle", at:[63,43], ms:900 },
    { sets:"b1_sprite_out" }, { fx:"puff", at:[63,42] }, { sfx:"door-bang", o:{ vel:0.4 } },
    { move:"grass_sprite", path:[[63.3,41.5],[63,41.7]], speed:5 },
    "Jessa: Grass sprite, and it's raging! Don't let it get in the mill stream, your dad'll kill us!",
    { move:"wren", to:[62,41.7], speed:5 }, { face:"wren", dir:"right" }, { face:"grass_sprite", dir:"left" }, { pose:"wren", as:"ready" }, { wait:300 }, { cam:"wren", speed:6 },
    { battle:"grass_sprite" }
  ],
  b1_ch3_trials: [
    { pose:"wren", as:"" },
    { cam:[63,42.4], speed:6 }, { move:"grass_sprite", to:[63,43.2], speed:7 }, { sets:"b1_sprite_gone" }, { fx:"rustle", at:[63,43], ms:1100 },
    "The green glare goes out of the sprite all at once, like a lamp turned down, and it's gone into the reeds. Small. Frightened. Fine.",
    { cam:"wren", speed:5 }, { face:"wren", dir:"@jessa_m3" },
    "Jessa: All that essence, gone up in the air. We could've drawn it off, if we were licensed.",
    { face:"jessa_m3", dir:"down" }, { pose:"jessa_m3", as:"hand" }, { wait:900 }, { pose:"jessa_m3", as:"" }, { wait:300 },
    "Jessa: Which is what the trials are for, I suppose.",
    { sets:"b1_hopefuls" }, { pose:"coll_arrive", as:"lean" },
    { cam:[65,36], speed:4 },
    { move:"ada_arrive", to:[64,39], speed:1.7, nowait:true }, { move:"coll_arrive", to:[65,39], speed:1.4 },
    { pose:"ada_arrive", as:"sit" }, { pose:"coll_arrive", as:"" }, { face:"wren", dir:"@coll_arrive" }, { face:"jessa_m3", dir:"@coll_arrive" }, { cam:"wren", speed:4 },
    "Coll: Is this the way to the Ford? For the trials? I'm Coll. Barrow. My dad drives wagons on the Toll Road.",
    { pose:"coll_arrive", as:"hand" }, { wait:500 }, { pose:"coll_arrive", as:"wipe" }, { wait:900 }, { pose:"coll_arrive", as:"hand" }, { wait:600 },
    "Ada: Ada Quill. Hollin's Cross. Is there an inn? Please tell me there's an inn.",
    { pose:"coll_arrive", as:"" },
    "Jessa: Three towns, and four places. Brilliant.",
    { move:"jessa_m3", path:[[63,40],[61,40],[59,40]], speed:2.6 }, { sets:"b1_jessa_left" }, { wait:1100 },
    { sets:"b1_ch3_done" },
    { fx:"fadeout", ms:1200 },
    { pose:["ada_arrive", "coll_arrive"], as:"" },
    { chapter:"Chapter 4", title:"The Examiner" },
    { sets:"b1_ch4" },
    { warp:{ map:"hearthvale", x:61, y:56, dir:"right" } },
    { fx:"fadein", ms:1200 },
    "Evening. Half the town has gone down to the landing to see which Gold is on the barge."
  ],
  b1_teach1_turn: ["Jessa: Three Energy a turn. Spend it or bank it. Spend it."],
  b1_teach1_creature: ["Jessa: Good. Now it sits there and looks at me."],
  b1_teach1_attack: ["Jessa: Hit me, then. That's the idea."],
  b1_teach1_hit: ["Jessa: Block it or take it. Whatever blocks keeps the bruise, too, till something mends it."],
  b1_teach2_charge: ["Jessa: That's charge. Your basics make it. Save it up."],
  b1_teach2_manifest: ["Jessa: That's enough for the big one. Go on. Show me what Mads sent you."],
  b1_jessa_m3: ["Jessa: Next time we draw the essence off properly. When we're allowed."],
  b1_sprite: ["The sprite hisses at you like a kettle coming to the boil."],
  b1_coll_meadow: ["Coll: Nice meadow. It's all mud where I'm from. Mud and wagons. And more mud."],
  b1_ada_meadow: ["Ada: An inn. With hot water. I'm not asking for anything else from life."],

  /* ---- Chapter 4: The Examiner ---- */
  b1_landing: [
    "The barge from Hollin's Cross comes slowly round the bend, its lantern lit.",
    { move:"barge_arrive", to:[71,63], speed:1.4 },
    { sets:"b1_barge_in" },
    "The crowd pushes forward.",
    { move:"mads_step", path:[[70,62],[68,61]], speed:1.4 },
    "It's Mads. Ten years, and he's home.",
    "He steps off, leaning on his staff, and stands looking at the square for a long time.",
    { move:"pell_step", path:[[70,63],[69,62]], speed:2.2 },
    "Behind him comes a young man in a crimson academy jacket. Somebody has torn the badges off it.",
    "Pell: Which inn has hot water? There is an inn? Somebody nod.",
    "Tilly: Is that the Gold? Is HE the Gold?",
    "Hattie: That one's a hopeful, Tilly, same as the rest. Mads is your examiner.",
    "Hattie: He's sleeping at the hall, not the mill, so nobody can say he favoured anyone. Home, all of you!",
    { sets:"b1_landed" }
  ],
  b1_barge: ["The Hollin's Cross barge. It smells of river weed and tar."],
  b1_mads_silent: ["Mads catches your eye and gives you a nod. That's all. Not until the trials are done."],
  b1_pell_hotwater: ["Pell: Hot water? Anyone? I can pay."],
  b1_pell_inn: [
    "Pell: The water's lukewarm and the bed is a sack of something. Rustic.",
    "Pell: You're the miller's. You were at the landing, staring at the Gold like he'd hung the moon.",
    "He's turning a deck over and over in his hands while he talks. The crest on the back is Cindergate's academy.",
    "Pell: See you in the final. Try to get there."
  ],
  b1_crowd_land1: ["That's Mads Orrin. Look at him. He used to run everywhere."],
  b1_crowd_land2: ["A Gold, here, for our trials. Think of that."],
  b1_crowd_land3: ["Who's the lad in the red coat? He looks like he's never carried his own bag."],
  b1_crowd_land4: ["Ten years. Not a word to anyone in town, only the mill."],
  b1_crowd_land5: ["I was at the fair that night. I was right there by the well."],
  b1_tilly_land: ["Tilly: I'm going to be a Gold. Like him. You watch."],
  b1_jessa_land: ["Jessa: So that's the examiner.", "She doesn't say anything else. She doesn't take her eyes off him, either."],
  b1_home4: [
    "Supper. Dad puts out an extra plate.",
    "Then he looks at it for a moment, and puts it back on the shelf.",
    "Bea: He's at the hall. Hattie said.",
    "Dad: I know where he is.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 5", title:"Day One" },
    { sets:"b1_ch5" },
    { fx:"fadein", ms:1200 },
    "Dawn. The hopefuls are gathering in the hall yard."
  ],
  b1_mads_hall: ["Mads is writing in the hall ledger. He looks up, sees it's you, and looks back down. Not yet."],

  /* ---- Chapter 5: Day One ---- */
  b1_rules: [
    "Twenty-three hopefuls in the hall yard, every one of them holding the same tired hall deck and an empty glass jar.",
    "Hattie: Right! Listen, because I'm only shouting this once more.",
    "Hattie: Out past the wall. Find a raging wild, beat it, and draw its essence off into that jar.",
    "Hattie: Back through the south gate before the dusk bell. Empty jar, no bracket. No exceptions. That means you too, Teo.",
    "Hattie: And nobody kills anything. You beat it, you draw it off, you let it go. If I hear different, you're done here. For good.",
    "Hattie: South gate's open. Well? Go!",
    { sets:"b1_rules" }
  ],
  b1_hattie_rules: ["Hattie: You heard me. Questions are for people who weren't listening."],
  b1_jessa_rules: ["Jessa: Same deck for everyone. Good. Then nobody's got an excuse."],
  b1_pell_rules: ["Pell: Hall decks. How charming. Did they find these in a ditch?"],
  b1_coll_rules: ["Coll: My hands are shaking. Are yours? Don't look at my hands."],
  b1_ada_rules: ["Ada: I've read the rules four times. There are five of them."],
  b1_hopeful1: ["My gran says the fields are worse this year. She says that every year. This year I believe her."],
  b1_hopeful2: ["Twenty-three of us. Four places. I've done the sums and I wish I hadn't."],
  b1_hopeful3: ["That's the third time she's shouted the rules. I've got them by heart now. I might be sick."],
  b1_hopeful4: ["Is that the examiner, up on the wall? He hasn't moved."],
  b1_mads_wall: ["Mads is watching the fields from the wall with his chin on his staff. He doesn't speak to anyone all day."],
  b1_hattie_notyet: ["Hattie: Back already, and empty-handed? Out you go. The bell's hours off."],
  b1_reed: ["A reed sprite, raging, all teeth and splash, ducking in and out of the rushes. There's a blue glare coming off it like heat off a road."],
  b1_reed_win: [
    "The sprite's beaten. The blue glare pours off it into your jar, and it goes still.",
    "Just a reed sprite now, small and tired. It slips back into the water.",
    "The jar's warm in your hand, and you can feel a shape in it: the twist the sprite used to slip your last blow.",
    { give:"water_deflect" },
    "That's what Sowerby will bind it into. Your first card that's truly yours.",
    { sets:"b1_bound" },
    "The south gate's a long walk back, and the bell won't wait for you."
  ],
  // Chapter 6 P0, the first binding at Sowerby's counter (new scene for Game Dev; the give goes between the lines, see 06-the-draw.md)
  b1_first_bind: [
    "Sowerby's cleared his counter. There's a row of blank cards on it, cut and lettered by hand. The eight queue for it, jars in hand.",
    "Sowerby: First one's on the hall. After this, you pay like everybody else.",
    "The card's warm. It hums, very faintly, if you hold it to your ear."
  ],
  b1_ada_hurt: [
    "Ada Quill is sitting in the bottom of the hedge, holding her ankle. Something in the hedge got her.",
    "Ada: I'm fine. Go on. You'll lose time.",
    { choose:[
      { label:"Stop and help her.", sets:["b1_helped_ada", "b1_ada_done"], then:[
        "You strap the ankle with your scarf and walk her back to the track, one hop at a time. It takes a long while.",
        "Ada: You didn't have to.",
        "Ada: I won't forget it." ] },
      { label:"Keep going.", sets:"b1_ada_done", then:[
        "Ada: Go. I mean it. I'll manage.",
        "You leave her there. You look back once, and she waves you on." ] } ] }
  ],
  b1_pell_field: ["Pell: Jar full by ten. Is there anything out here that actually fights back?"],
  b1_jessa_field: ["Jessa's deep in the reeds, soaked to the knee, and empty-handed.", "Jessa: Don't. Just don't."],
  b1_coll_field: ["Coll: I did a beetle! A big one! Look, the jar's gone all yellow. That counts, doesn't it? Hattie never said beetles didn't count."],
  b1_hattie_back: [
    "Hattie holds your jar up to the light, then looks at you, for longer than you'd like.",
    "Hattie: That'll do. In.",
    { wait:500 },
    "The dusk bell starts to ring.",
    "Hattie: Eight! Eight out of twenty-three! Shut the gates!",
    { move:"jessa_late", to:[64,65], speed:4 },
    "Jessa comes through as the gate swings shut, soaked and furious, with a jar in her fist that's only just glowing.",
    "Jessa: Don't. Say. Anything.",
    { sets:"b1_ch5_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 6", title:"The Draw" },
    { fx:"fadein", ms:1200 },
    "The draw is tonight, at the hall."
  ],

  /* ---- Chapter 6: The Draw ---- */
  b1_draw: [
    "Eight names on scraps of paper. Hattie drops them into her own hat and gives it a shake.",
    "Hattie: First out of the hat plays the second. Calder, you're first. In you go.",
    "You put your hand in the hat.",
    "You draw Jessa.",
    "Jessa: Don't you dare go easy.",
    { sets:"b1_drawn" }
  ],
  b1_hattie_draw: ["Hattie: Bracket starts at noon, in the square. Late, and you'll play me instead. You won't like it."],
  b1_jessa_draw: ["Jessa: I mean it. Don't."],
  b1_pell_draw: ["Pell: Two farm hands, a wagon boy, and you. I'll try to look interested."],
  b1_coll_draw: ["Coll: I've got Ada. She's nice. That's worse, somehow."],
  b1_ada_draw: ["Ada: The ankle's fine. Mostly. It'll be fine by noon. It will."],
  b1_hope_draw1: ["I can't believe I got through. My mum's going to cry. I might cry."],
  b1_hope_draw2: ["I drew the academy boy. Wish me luck. No, don't. I don't want to hear it."],
  b1_home6: [
    "You can't sleep.",
    "Long after midnight, Dad finds you sitting on the stairs. He sits down two steps below you.",
    "Dad: Hob Tanner taught me to play, you know. Before you were born. He was terrible at it.",
    "Dad: Lost every game, and laughed every time. Drove your mother mad.",
    "Dad: Jessa plays like him. Don't let that fool you. She doesn't laugh when she loses.",
    "He gets up, slowly, and puts a hand on your head on the way past.",
    "Dad: Bed.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 7", title:"Jessa" },
    { sets:"b1_ch7" },
    { fx:"fadein", ms:1200 },
    "Day two. The whole town has squeezed into the market square."
  ],

  /* ---- Chapter 7: Jessa ---- */
  b1_jessa_duel: ["Jessa: My dad's deck. Mads's cards. Come on, then."],
  b1_jessa3_win: [
    "Jessa's last creature goes down. The square goes quiet, and then very loud.",
    "Hattie: Calder goes through!",
    "Jessa is out. No licence this year.",
    { move:"jessa_duel", path:[[63,56],[57,56],[57,58]], speed:3 },
    "She gathers up her father's cards one at a time, and walks off without a word.",
    { choose:[
      { label:"Go after her.", sets:"b1_jessa_follow", then:[ "She's gone down the back lane, toward the Tanners' house." ] },
      { label:"Let her be.", sets:["b1_jessa_letbe", "b1_ch7_done"], then:"b1_jessa_letbe" } ] }
  ],
  b1_jessa_letbe: [
    "You let her go.",
    "Later she passes you on the bridge, and stops.",
    "Jessa: You had his cards. I had my dad's.",
    "She walks on before you can answer.",
    { text:"b1_qf_results" }
  ],
  b1_jessa_home: [
    "The Tanners' kitchen. Jessa's at the table with her father's cards laid out in rows in front of her.",
    "Jessa: Come to say sorry?",
    "Jessa: Don't. You won. You played it right. I'd rather you'd played it badly.",
    "Jessa: You had his cards. I had my dad's.",
    "She starts putting them back in the box, in an order only she knows.",
    { sets:"b1_ch7_done" },
    { text:"b1_qf_results" }
  ],
  b1_jessa_home_again: ["Jessa: Go home, Wren. I'm all right. Go home."],
  b1_jessa_cold: ["Jessa looks straight through you, like you're a fence post."],
  b1_qf_results: ["Outside, Teo's calling the other results down the street: Pell, Coll and Ada are through."],
  b1_door_tanner_shut: ["The Tanners' door. Nobody comes."],
  b1_door_tanner_letbe: ["The Tanners' door. You said you'd leave her be."],
  b1_home7: [
    "Dad doesn't ask about Jessa. He puts the kettle on instead, which comes to the same thing.",
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 8", title:"The Final" },
    { sets:"b1_ch8" },
    { fx:"fadein", ms:1200 },
    "Day three. The semi-finals, and then the final."
  ],
  b1_dad_sq: ["Dad: Go on. Tilly's asked me eleven times if you've won yet."],
  b1_tilly_sq: ["Tilly's up on Dad's shoulders, waving a rag tied to a stick.", "Tilly: WREN! WREN! That's you! I made a flag!"],
  b1_hattie_sq: ["Hattie: Fair play, clean cards, and no shouting from the crowd. That last one's for you, Tilly."],
  b1_crowd_sq1: ["Go on, the miller's!"],
  b1_crowd_sq2: ["I've got a copper on the academy lad. Don't tell my wife. She's got two on him."],
  b1_crowd_sq3: ["Hob's girl, playing Hob's deck. Shame she drew the mill."],
  b1_crowd_sq4: ["Look at Mads. He hasn't moved since the first game."],
  b1_crowd_sq5: ["Best trials in years. Best since before the fire."],
  b1_crowd_sq6: ["Mind your elbows! Some of us are trying to see!"],

  /* ---- Chapter 8: The Final ---- */
  b1_coll_semi: ["Coll: I'm not going to win, am I? I'm going to have a proper go, though. Here goes."],
  b1_coll_win: [
    "Coll: That's fair. That was fair. I'm still licensed, though? Top four?",
    "Hattie: You are, Barrow. Go and tell your father.",
    "Across the square, Pell finishes Ada in four turns.",
    "Hattie: The final! Calder and Varrane!"
  ],
  b1_ada_sq: ["Ada: Four turns. He beat me in four turns and looked bored for every one of them."],
  b1_pell_final: [
    "Pell shuffles. Every card has Cindergate's academy crest on the back, and they're all new.",
    "Pell: Let's not drag this out."
  ],
  b1_pell_win: [
    { sets:"b1_final" },
    "Pell's last creature goes down. For a breath, nobody in the square makes a sound.",
    "Pell stares at the cards in his hand. Every one of them the best the academy had.",
    "Hattie: Calder takes the final!",
    "The square erupts. Pell bows to you, very correctly, and leaves before the cheering stops.",
    { fx:"fadeout", ms:1200 }, { fx:"fadein", ms:1200 },
    "That night, there's still a lamp burning in the hall."
  ],
  b1_pell_lose: [
    { sets:"b1_final" },
    "Pell takes the cheers. He even bows.",
    "But afterwards you catch his face, and he isn't smiling. He's counting something.",
    "You had him twice. Twice his cards got him out of it, and you both know it.",
    { fx:"fadeout", ms:1200 }, { fx:"fadein", ms:1200 },
    "That night, there's still a lamp burning in the hall."
  ],
  b1_pell_counter: [
    "Pell's at Sowerby's counter. The academy deck is laid out on the wood, and Sowerby is counting it.",
    "Pell: Good evening. If you've come to gloat, you'll have to wait. Mr Sowerby is very slow.",
    "Sowerby: Forty-eight. Fifty. That's the lot.",
    "Pell: They gave me those the day I enrolled. I tore off the badges when I left. I didn't think to give the cards back.",
    "Pell: Tomorrow I'll go out past the wall and draw something off myself. Then I'll have one card that's mine.",
    "Pell: Your Reactions are sloppy, by the way. You held Energy back and never used it. Just saying.",
    "He takes the money and goes. That was advice. It's the nearest Pell gets to thank you.",
    { sets:"b1_ch8_done" },
    { fx:"fadeout", ms:1200 },
    { chapter:"Chapter 9", title:"Four Tins" },
    { fx:"fadein", ms:1200 },
    "Dusk. The whole town is in the square for the badges."
  ],

  /* ---- Chapter 9: Four Tins ---- */
  b1_badges: [
    "Hattie: Four new Tins for the Brindle Ford hall. Step up when I call your name, and not before.",
    "Hattie: Ada Quill. Coll Barrow. Pell Varrane.",
    "Hattie: Wren Calder.",
    "She pins the tin badge on you. It's lighter than you thought it would be.",
    { sets:["b1_badges", "b1_licensed"] },
    "You look for Jessa in the crowd. She isn't there.",
    "Then you see her, right at the back."
  ],
  b1_hattie_badge: ["Hattie: Tin. Lowest licence there is. You'll be clearing rats out of woodpiles by Thursday."],
  b1_pell_badge: ["Pell: Tin. The very bottom. Good. I'd like to see how it's done from here."],
  b1_coll_badge: ["Coll: Dad's going to nail this to the front of the wagon. I know he is. I can't stop him."],
  b1_ada_badge: ["Ada: Congratulations. I mean it."],
  b1_ada_badge_helped: ["Ada: I wouldn't be wearing this if you hadn't stopped in that hedge. I told you I wouldn't forget."],
  b1_jessa_back: ["Jessa: Congratulations.", "She's gone before you can answer."],
  b1_jessa_back_warm: ["Jessa: Suits you. Annoyingly.", "Jessa: Next year. You watch."],
  b1_crowd_badge1: ["Four Tins! Four, in one spring!"],
  b1_crowd_badge2: ["The miller's. Who'd have thought it? Everyone. Everyone thought it."],
  b1_crowd_badge3: ["Where's Mads got to? He was here a minute ago."],
  b1_crowd_badge4: ["I saw it, the night of the fire. The miller's one, standing in front of the little one. I saw it with my own eyes."],
  b1_mads_home: ["Mads and Dad at the kitchen table with a jug of cider. Flour prices. The roads. The weather."],
  b1_home9: [
    "That night, Mads comes up to the mill at last.",
    "He and Dad sit at the kitchen table with a jug of cider and talk about flour prices, and the state of the roads.",
    "They don't talk about the fire.",
    "You listen from the stairs.",
    { wait:900 },
    "At the door, Mads stops and looks back at the kitchen.",
    "Mads: I might stay the season. If the hall will have me.",
    "Dad: The hall will have you.",
    { sets:"b1_done" }
  ],
  b1_end_card: ["The Trials. End of Book 1.", "The gates of Brindle Ford are open. The Hearthvale is yours to explore."],

  /* ---- Folk in the town, by chapter ---- */
  b1_bark_hattie: ["WHO left the east gate open?", "Teo! Ink!", "Mind that cart!"],
  b1_bark_tilly: ["Wren's going to win!", "Tag! You're it!", "I'm a Gold!"],
  b1_hattie_ch1: ["Hattie: Yes, it's up. Yes, you can sign.", "Hattie: Finish whatever your father's got you on first, or he'll come down here and look at me. I hate it when he looks at me."],
  b1_hattie_ch2: ["Hattie: Signed? Good. Day one's out past the wall. It's on the notice, and no, I won't read it to you."],
  b1_hattie_ch3: ["Hattie: Practising? Good. Half the hopefuls walking in can't tell a Manifest from a mushroom."],
  b1_hattie_ch4: ["Hattie: Barge is due. Clear the landing. It's a landing, not a fair."],
  b1_hattie_ch6: ["Hattie: Draw's done. Bed. All of you. Now."],
  b1_hattie_ch7: ["Hattie: Noon, in the square. That's the third time I've said it, and the last."],
  b1_hattie_ch8: ["Hattie: Final today. If anyone so much as sneezes during it, I'll hear about it."],
  b1_tilly_ch2: ["Tilly: You signed! I saw! I'm signing in eight years. I'm counting the days. It's a lot of days."],
  b1_tilly_ch3: ["Tilly: Did you beat Jessa? Did you? Show me how. Show me now."],
  b1_hesk_ch2: ["Hesk: Thirty-one since the thaw. I count them. Somebody has to.", "Hesk: Last spring, it was nine."],
  b1_hesk_ch5: ["Hesk: Thirty-four. And they're coming in closer to the wall."],
  b1_hesk_ch7: ["Hesk: Thirty-six. I'm running out of wall to chalk on."],
  b1_carter_ch1: ["Carter: Road from Hollin's Cross is mud to the axles. Every spring."],
  b1_carter_ch4: ["Carter: A Gold, coming here? I'll believe it when I see the badge."],
  b1_carter_ch5: ["Carter: Hopefuls everywhere. I nearly ran one over. It wouldn't have been my fault."],
  b1_carter_ch8: ["Carter: Final today. Half the Toll Road's come in to watch."],
  b1_washer_ch1: ["The miller's! Off to the trials, they say. Your father must be proud. Not that he'd ever say it."],
  b1_washer_ch6: ["You should be in bed. Big day tomorrow."],
  b1_walker_ch1: ["Lovely morning for it. Whatever it is."],
  b1_walker_ch5: ["Eight came back. Only eight! My nephew wasn't one of them. Thank goodness, his mother says."],
  b1_smith_ch1: ["Smith: Not for sale. Not finished. Not today."],
  b1_smith_ch5: ["Smith: Every hopeful in the Ford wants a card case. I make horseshoes. I've told them."],
  b1_gate_ch1: ["Gatekeeper: North gate's barred till the trials are done. Hattie's orders.", "Gatekeeper: Mind, there's a way round past your mill. Nobody's stopped you yet."],
  b1_gate_done: ["Gatekeeper: Gate's open. Licensed hunters come and go as they please. That's you, now."],
  b1_watch: ["Watch: I ring the bell. Ten years I've been hoping I'd never have to again."],
  b1_fisher: ["Fisher: The barge'll be in tomorrow, and I'll lose my spot. Every time."],
  b1_keeper_ch1: ["Innkeeper: Every bed's taken, trials week. Even the cupboard under the stairs."],
  b1_keeper_ch4: ["Innkeeper: The academy boy wanted hot water. I gave him what we've got. He's still complaining."],
  b1_keeper_ch8: ["Innkeeper: Drinks on the house for the winners. One drink. A small one."],
  b1_drinker_ch1: ["I was at the fair that night. I still can't stand the smell of burnt apples."],
  b1_drinker_ch4: ["Mads Orrin. Home. Well, well. Took him long enough."],
  b1_drinker_ch7: ["Hob's girl lost to the miller's. Hob would've bought her a drink anyway. And lost a bet on it."],
  b1_bea_ch3: ["Bea: Jessa's in the meadow. She's been there since it got light. I watched her from the window."],
  b1_bea_ch5: ["Bea: Bring back a full jar. Not beetle. Anything but beetle."],
  b1_bea_ch7: ["Bea: I'm not coming to watch. Tilly will tell me every move anyway. Louder than it happened."],
  b1_bea_ch8: ["Bea: I've done the sums on Pell. You can beat him. Probably. Possibly."],
  b1_bea_after: ["Bea: Tin. I've put it in the accounts. Under improvements."],
  b1_dad_ch2: ["Dad: Signed, then. Right."],
  b1_dad_ch3: ["Dad: Meadow's wet. Mind your boots."],
  b1_dad_ch4: ["Dad: Barge is in, I hear. Go on, if you want to see."],
  b1_dad_ch5: ["Dad: Eat something first."],
  b1_dad_ch7: ["Dad: I'll be there. Tilly's made me swear on the wheel."],
  b1_dad_ch8: ["Dad: Whatever happens today. You know."],
  b1_dad_after: ["Dad: Hear that? Wheel's turning right. First time all spring."],
  b1_jessa_after: ["Jessa: Next year."],
  b1_jessa_after_warm: ["Jessa: Next year I'm having that badge off you. Wait and see."],
  b1_pell_after: ["Pell: My new deck is one beetle, one very cross sprite and a lot of determination. It's wonderful. I mean that."],

  /* ---- Gates and doors ---- */
  b1_gate_north_fair: ["The north gate's shut for the fair."],
  b1_gate_north: ["The north gate is barred until the trials are done."],
  b1_gate_south: ["The south gate is barred. It opens for the trials."],
  b1_gate_south_shut: ["The south gate is shut for the night."],
  b1_gate_east: ["The east gate is barred. The Toll Road is for licensed hunters and the wagons."],
  b1_door_fair: ["Shut. Everyone's out at the fair."],
  b1_door_mill_fair: ["Dad said to stay at the fair, where he can see you."],
  b1_farmhand: ["Farmhand: Plough, mend, plough. Spring's the same every year. Except the wilds. They're new."],
  b1_drover: ["Drover: Sheep for Ketter's Crossing. They don't want to go. Neither do I."],
  b1_angler: ["Angler: Nothing biting but the midges."],
  b1_door_weaver: ["Locked. A loom's clacking away inside."],
  b1_door_gatehouse: ["The gatekeeper's house. A note on the door: \"On the wall. Knock loud.\""],
  b1_door_singer: ["Locked. Someone inside is singing, badly, and with feeling."],
  b1_door_barn: ["The hall's barn. Barred. Hattie keeps the key, and she isn't lending it."],
  b1_door_cat: ["Nobody answers. A cat watches you from the windowsill, unimpressed."],
  b1_door_smithy: ["The forge door's barred. The smith works round the side and doesn't care for visitors."],
  b1_door_bakery: ["Shut. A chalk sign: \"Bread at noon. Calder flour, or no bread at all.\""],
  b1_door_washing: ["Locked. Washing's out in the yard; they must be at market."],
  b1_door_burnt: ["Boarded up. Scorch marks on the stone, ten years on. Nobody ever rebuilt it."],
  b1_door_notbuying: ["A voice through the door: \"We're not buying!\""],
  b1_door_snoring: ["Locked. Steady snoring from inside."],
  b1_door_boots: ["Locked. Muddy boots on the step. Whoever lives here is out."],
});
