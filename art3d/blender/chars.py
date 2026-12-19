import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from common import *
reset(); load_anims()
H = HL + "/characters/"
cast = [(H+"Ranger.glb","Idle_A",8), (H+"Knight.glb","Idle_B",14), (H+"Mage.glb","Idle_A",20), (H+"Rogue_Hooded.glb","Interact",10), (H+"Barbarian.glb","Idle_B",4)]
for i, (p, a, f) in enumerate(cast):
    root, objs = place(p, x=(i - 2) * 1.25, h=1.8, rot=[-15, 10, -5, 15, -10][i])
    pose(objs, a, f)
sun(4, (55, 0, 30))
cam((0, -14, 7.5), (0, 0, 0.95), ortho=7.0)
render(os.path.join(OUT, "chars_hi.png"), 1120, 400)
