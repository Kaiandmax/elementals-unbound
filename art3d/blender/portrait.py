import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from common import *
reset(); load_anims()
_, objs = place(HL+"/characters/Ranger.glb", 0, 0, h=1.8, rot=-20); pose(objs, "Idle_A", 8)
sun(4.5, (60, 0, 20)); 
cam((0.3, -4.5, 1.65), (0, 0, 1.42), ortho=0.95)
bpy.context.scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.18, 0.2, 0.28, 1)
bpy.context.scene.render.film_transparent = False
render(os.path.join(OUT, "portrait_hi.png"), 512, 512)
