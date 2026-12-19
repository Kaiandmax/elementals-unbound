import sys, os, random; sys.path.insert(0, os.path.dirname(__file__)); from common import *
random.seed(4)
reset(); load_anims()
R = HL + "/real/"
g = plane(60, (0.30, 0.55, 0.22)); retex(g, nmat("grass", (0.26,0.50,0.19), (0.36,0.62,0.25), 0.25))
# stream across the right side, with a stone bridge
w = plane(1, (0.20, 0.45, 0.70), loc=(5.2, 0, 0.02), name="water"); w.scale = (2.2, 30, 1); retex(w, nmat("water", (0.16,0.38,0.66), (0.40,0.66,0.86), 3.0, 0.15))
b = box(2.6, 1.6, 0.25, (0.55, 0.52, 0.48), (5.2, -0.8, 0.12)); retex(b, nmat('stone', (0.45,0.43,0.40), (0.62,0.60,0.56), 4.0))
# dirt paths
PATH = nmat('dirt', (0.55,0.43,0.28), (0.70,0.58,0.40), 1.5)
for bx in [box(14, 1.4, 0.04, (0.62, 0.50, 0.33), (-1.5, -0.8, 0.02)),
box(1.4, 9, 0.04, (0.62, 0.50, 0.33), (-1.5, 1.2, 0.021)),
box(5, 1.4, 0.04, (0.62, 0.50, 0.33), (8.5, -0.8, 0.02))]: retex(bx, PATH)
bld = [("building_home_A_blue",(-6.0, 2.6), 2.4, 0), ("building_tavern_blue",(-3.6, 4.6), 3.0, 0), ("building_market_blue",(1.6, 2.8), 2.2, -10),
       ("building_lumbermill_blue",(3.4, 2.8), 2.6, -90), ("building_blacksmith_blue",(-4.6, -3.6), 2.4, 180), ("building_home_A_blue",(0.8, -3.8), 2.2, 170)]
for n,(x,y),h,r in bld: place(R + f"buildings/{n}.gltf", x, y, h=h, rot=r)
trees = [f"trees/Tree_{a}_{b}_Color1.gltf" for a in (1,2,3) for b in "ABC"]
spots = [(-9,5),(-9,0),(-8.5,-4),(-7,7),(-1,7.5),(2.5,7),(7.6,4),(8,1.5),(9,-3.5),(7.5,-5.5),(3.5,-6.5),(-2,-6.8),(-7.5,-6.5),(9.5,6),(-10,3)]
for (x,y) in spots: place(R + random.choice(trees), x + random.uniform(-.4,.4), y, h=random.uniform(2.0, 3.0), rot=random.uniform(0,360))
for (x,y) in [(-2.8,1.6),(6.7,2.2),(2.8,-1.6)]: place(R + "rocks/Rock_1_A_Color1.gltf", x, y, h=0.5, rot=random.uniform(0,360))
place(R + "resources/Wood_Log_Stack.gltf", 3.6, 0.8, h=0.6, rot=20)
# people: the hero on the path, a mage and a hooded rogue chatting by the market
H = HL + "/characters/"
for p,(x,y),r,a,f in [(H+"Ranger.glb",(-1.5,-0.8),-20,"Walking_A",6),(H+"Mage.glb",(0.4,0.9),-130,"Idle_A",10),(H+"Rogue_Hooded.glb",(-0.4,0.4),60,"Interact",12),(H+"Knight.glb",(6.8,-0.8),90,"Idle_B",3)]:
    _, objs = place(p, x, y, h=1.35, rot=r); pose(objs, a, f)
sun(4.2, (52, 0, 38))
cam((0, -26, 22), (0, 0.4, 0), ortho=19)
bpy.context.scene.render.film_transparent = False
render(os.path.join(OUT, "town_hi.png"), 1280, 720)
