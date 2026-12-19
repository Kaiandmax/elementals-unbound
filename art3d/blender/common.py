import bpy, math, os, mathutils
# Blender helpers from the 2026-12-19 art test. EU_PACKS points to a folder holding the unpacked npm packs
# (hearthling/ and asset-library-files/, as tools/art/fetch-models.sh unpacks them) and lpu/, the Quaternius/Kenney
# .glb files decompressed with `gltf-transform copy` (Blender can't read meshopt).
ROOT = os.path.dirname(os.path.abspath(__file__))
PACKS = os.environ.get("EU_PACKS", os.path.join(ROOT, "packs"))
LP = os.path.join(PACKS, "lpu")
HL = os.path.join(PACKS, "hearthling", "package", "public", "assets")
OUT = os.environ.get("EU_OUT", os.path.join(ROOT, "out")); os.makedirs(OUT, exist_ok=True)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = 24
    sc.cycles.use_denoising = False
    sc.render.film_transparent = True
    sc.view_settings.view_transform = "Standard"
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.75, 0.8, 0.9, 1); bg.inputs[1].default_value = 0.9
    return sc

def load(path):
    before = set(bpy.data.objects); bacts = set(bpy.data.actions)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    global LAST_ACTS; LAST_ACTS = [a for a in bpy.data.actions if a not in bacts]
    root = bpy.data.objects.new("grp", None); bpy.context.scene.collection.objects.link(root)
    for o in new:
        if o.parent is None: o.parent = root
    # strip animations so models stand in their rest pose
    for o in new:
        if o.animation_data: o.animation_data_clear()
    return root, new

def own_idle(objs, frame=6, prefer=("Flying_Idle","Idle")):
    acts = LAST_ACTS; pick = None
    for k in prefer:
        pick = next((a for a in acts if a.name.split("|")[-1].startswith(k)), None)
        if pick: break
    if not pick: return
    for o in objs:
        if o.type == "ARMATURE":
            o.animation_data_create(); o.animation_data.action = pick
            try: o.animation_data.action_slot = pick.slots[0]
            except Exception: pass

def bbox(objs):
    mn = mathutils.Vector((1e9,)*3); mx = mathutils.Vector((-1e9,)*3)
    bpy.context.view_layer.update()
    for o in objs:
        if o.type != "MESH": continue
        for c in o.bound_box:
            v = o.matrix_world @ mathutils.Vector(c)
            mn = mathutils.Vector(map(min, mn, v)); mx = mathutils.Vector(map(max, mx, v))
    return mn, mx

def place(path, x=0, y=0, h=None, rot=0, scale=None):
    root, objs = load(path)
    mn, mx = bbox(objs)
    s = scale if scale else (h / max(1e-6, (mx.z - mn.z)) if h else 1)
    root.scale = (s, s, s); bpy.context.view_layer.update()
    mn, mx = bbox(objs)
    root.location.x += x - (mn.x + mx.x) / 2; root.location.y += y - (mn.y + mx.y) / 2; root.location.z -= mn.z
    root.rotation_euler.z = math.radians(rot)
    return root, objs

def sun(energy=3.5, ang=(50, 0, 35), color=(1, 0.95, 0.85)):
    d = bpy.data.lights.new("sun", "SUN"); d.energy = energy; d.color = color; d.angle = math.radians(8)
    o = bpy.data.objects.new("sun", d); bpy.context.scene.collection.objects.link(o)
    o.rotation_euler = tuple(math.radians(a) for a in ang)
    return o

def cam(loc, target, ortho=None, lens=50):
    c = bpy.data.cameras.new("cam")
    if ortho: c.type = "ORTHO"; c.ortho_scale = ortho
    else: c.lens = lens
    o = bpy.data.objects.new("cam", c); bpy.context.scene.collection.objects.link(o)
    o.location = loc
    d = mathutils.Vector(target) - mathutils.Vector(loc)
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = o
    return o

def mat(name, rgb, rough=0.9):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    return m

def plane(size, rgb, loc=(0,0,0), name="ground"):
    bpy.ops.mesh.primitive_plane_add(size=size, location=loc); o = bpy.context.active_object; o.name = name
    o.data.materials.append(mat(name, rgb)); return o

def box(sx, sy, sz, rgb, loc):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.active_object
    o.scale = (sx, sy, sz); o.data.materials.append(mat("box", rgb)); return o

def render(path, w, h):
    sc = bpy.context.scene; sc.render.resolution_x = w; sc.render.resolution_y = h; sc.render.resolution_percentage = 100
    sc.render.filepath = path; bpy.ops.render.render(write_still=True)

def load_anims():
    before = set(bpy.data.objects)
    for f in ("Rig_Medium_General.glb", "Rig_Medium_MovementBasic.glb"):
        bpy.ops.import_scene.gltf(filepath=HL + "/anims/" + f)
    for o in set(bpy.data.objects) - before: bpy.data.objects.remove(o, do_unlink=True)
    for a in bpy.data.actions: a.use_fake_user = True

def pose(objs, action, frame=1):
    act = bpy.data.actions.get(action)
    for o in objs:
        if o.type != "ARMATURE" or not act: continue
        o.animation_data_create(); o.animation_data.action = act
        try: o.animation_data.action_slot = act.slots[0]
        except Exception: pass
    bpy.context.scene.frame_set(frame)

def nmat(name, c1, c2, scale=6.0, rough=0.9):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord"); n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 4
    r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].color = (*c1, 1); r.color_ramp.elements[1].color = (*c2, 1)
    r.color_ramp.elements[0].position = 0.4; r.color_ramp.elements[1].position = 0.65
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"]); nt.links.new(n.outputs["Fac"], r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    return m

def retex(o, m):
    o.data.materials.clear(); o.data.materials.append(m)
