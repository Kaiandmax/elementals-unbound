import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from common import *
reset()
mons = [("dragon_whelp",1.5),("slime_spiky",0.9),("fox",1.0),("mushroom_imp",1.1),("wyvern",1.6),("crab",0.9),("ghost",1.3),("frog",0.8),("armored_bee",1.2),("dragon",2.0)]
for i,(m,h) in enumerate(mons):
    r, objs = place(f"{LP}/{m}.glb", x=((i%5)-2)*2.0, y=(i//5)*2.6, h=h, rot=[-25,10,-35,0,-20,15,-10,-30,20,-15][i])
    own_idle(objs)
bpy.context.scene.frame_set(6)
sun(4,(55,0,30))
cam((0,-16,11),(0,1.3,0.6),ortho=11.5)
render(os.path.join(OUT,"mons_hi.png"),1200,640)
print("ACTS",[a.name for a in bpy.data.actions][:30])
