import sys, os, random, math; sys.path.insert(0, os.path.dirname(__file__)); from common import *
random.seed(11)
reset(); load_anims()
sc = bpy.context.scene
bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.45, 0.30, 0.28, 1); bg.inputs[1].default_value = 0.22
sc.view_settings.view_transform = "Standard"
R = HL + "/real/"
def emis(name, rgb, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Emission Color"].default_value = (*rgb, 1); b.inputs["Emission Strength"].default_value = strength
    return m
# scorched ground
g = plane(70, (0.3, 0.25, 0.22)); retex(g, nmat("ash", (0.07, 0.06, 0.07), (0.17, 0.13, 0.12), 0.35))
# a raised rock plateau the boss stands on
bpy.ops.mesh.primitive_cylinder_add(vertices=9, radius=4.6, depth=1.2, location=(0, 5.2, 0.6)); pl = bpy.context.active_object
retex(pl, nmat("rock", (0.16, 0.13, 0.13), (0.30, 0.25, 0.23), 2.5))
# lava: winding streams made of overlapping flat pools
LM = nmat("lavaN", (0.80, 0.10, 0.0), (1.0, 0.55, 0.05), 3.0, 0.4)
nt = LM.node_tree; b = nt.nodes["Principled BSDF"]; ramp = [n for n in nt.nodes if n.type == "VALTORGB"][0]
nt.links.new(ramp.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 1.6
def stream(pts, r0, r1):
    for k in range(len(pts) - 1):
        (xa, ya), (xb, yb) = pts[k], pts[k+1]
        for t in [i / 6 for i in range(6)]:
            x = xa + (xb - xa) * t; y = ya + (yb - ya) * t; r = r0 + (r1 - r0) * (k + t) / (len(pts) - 1)
            bpy.ops.mesh.primitive_cylinder_add(vertices=14, radius=r * random.uniform(0.85, 1.15), depth=0.04, location=(x, y, 0.02 + random.uniform(0, .01)))
            bpy.context.active_object.data.materials.append(LM)
stream([(-3, 10.5), (-7, 8), (-8.5, 3), (-7, -2), (-9, -7), (-8, -12)], 0.9, 1.4)
stream([(3, 10.5), (7.5, 7.5), (8, 2.5), (9.5, -2), (8.5, -7), (10, -12)], 0.9, 1.3)
stream([(-3, 10.5), (0, 11.2), (3, 10.5)], 1.1, 1.1)
# path of flat stones leading up to the plateau
for i in range(7):
    s = box(1.3, 0.9, 0.08, (0.4, 0.36, 0.33), (random.uniform(-.3, .3), -6 + i * 1.25, 0.04)); s.rotation_euler.z = random.uniform(-.3, .3)
    retex(s, nmat("flag", (0.36, 0.32, 0.30), (0.52, 0.47, 0.43), 3))
# dead trees, boulders, embers
for (x, y) in [(-4.5, -3), (5, -4.5), (-6, 6.5), (6.2, 6), (-3.2, 9.5), (3.8, 9.8), (-9.5, -6), (10, -2)]:
    _, to = place(R + random.choice(["trees/Tree_Bare_1_A_Color1.gltf", "trees/Tree_Bare_2_B_Color1.gltf", "trees/Tree_Bare_1_C_Color1.gltf"]), x, y, h=random.uniform(2.4, 3.4), rot=random.uniform(0, 360))
    for o in to:
        if o.type == "MESH": retex(o, nmat("char", (0.10, 0.08, 0.08), (0.22, 0.17, 0.15), 8))
for (x, y, h) in [(-2.8, -1.5, 0.9), (3.2, -0.8, 1.2), (-4.8, 3.8, 1.6), (4.6, 3.6, 1.4), (1.8, -5.5, 0.6), (-10, 3, 1.8), (10.5, 6, 1.6)]:
    _, ro = place(R + random.choice(["rocks/Rock_1_A_Color1.gltf", "rocks/Rock_2_A_Color1.gltf"]), x, y, h=h, rot=random.uniform(0, 360))
    for o in ro:
        if o.type == "MESH": retex(o, nmat("bas", (0.12, 0.10, 0.10), (0.26, 0.21, 0.19), 5))
em = emis("ember", (1, 0.45, 0.08), 4)
for _ in range(35):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.04, 0.09), location=(random.uniform(-9, 9), random.uniform(-4, 12), random.uniform(0.5, 6)))
    bpy.context.active_object.data.materials.append(em)
# the boss: a great fire drake on the plateau, with a burning crown ring under it
root, objs = place(LP + "/dragon.glb", 0, 4.6, h=6.0, rot=0); root.location.z += 0.5; own_idle(objs, prefer=("Idle", "Flying_Idle"))
bpy.ops.mesh.primitive_torus_add(major_radius=3.0, minor_radius=0.07, location=(0, 5.4, 1.23)); bpy.context.active_object.data.materials.append(emis("ring", (1, 0.6, 0.15), 10))
bpy.ops.object.light_add(type="POINT", location=(0, 3.5, 4)); L = bpy.context.active_object; L.data.energy = 600; L.data.color = (1, 0.45, 0.15); L.data.shadow_soft_size = 2
for x in (-7.5, 8):
    bpy.ops.object.light_add(type="POINT", location=(x, 0, 1.5)); L = bpy.context.active_object; L.data.energy = 250; L.data.color = (1, 0.4, 0.1)
# the hero, small, walking up the stones toward it
_, hero = place(HL + "/characters/Ranger.glb", 0, -4.6, h=1.35, rot=180); pose(hero, "Walking_A", 10)
sun(2.6, (42, 0, -30), (1, 0.78, 0.62))
cam((0, -24, 19), (0, 3.0, 2.4), ortho=22)
sc.render.film_transparent = False; sc.cycles.samples = 64; sc.cycles.use_denoising = True
render(os.path.join(OUT, "boss_hi.png"), 1280, 720)
