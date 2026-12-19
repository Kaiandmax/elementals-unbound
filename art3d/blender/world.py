import sys, os, random, math; sys.path.insert(0, os.path.dirname(__file__)); from common import *
import numpy as np, bmesh
random.seed(7); np.random.seed(7)
reset()
W, H = 200, 120; SX, SY = 40.0, 24.0
def fbm(x, y, oct=5):
    v = np.zeros_like(x); a = 1; f = 1
    for i in range(oct):
        ph = np.random.RandomState(i).rand(4) * 100
        v += a * (np.sin(x*f*0.9+ph[0]) * np.cos(y*f*1.1+ph[1]) + np.sin((x+y)*f*0.7+ph[2]) * 0.5 + np.cos((x-y)*f*1.3+ph[3]) * 0.3)
        a *= 0.5; f *= 2.03
    return v
xs = np.linspace(-SX/2, SX/2, W); ys = np.linspace(-SY/2, SY/2, H); X, Y = np.meshgrid(xs, ys)
mask = 1 - ((X/(SX*0.52))**2 + (Y/(SY*0.55))**2)          # one big continent
hgt = fbm(X*0.25, Y*0.25) * 0.55 + mask * 1.6 - 0.35
mnt = np.exp(-(((X-11)/4.5)**2 + ((Y-3)/6)**2)) * 2.6       # mountain range in the east
vol = np.exp(-(((X+2)/2.2)**2 + ((Y+7.5)/2.2)**2)) * 2.4    # volcano in the south
hgt += mnt + vol
river = np.exp(-((Y - 1.8*np.sin(X*0.35) - 0.5)/0.45)**2) * (X < 5)   # a river winding to the west coast
hgt = np.where(river > 0.25, np.minimum(hgt, -0.15 - river*0.2), hgt)
hgt -= np.exp(-(((X+2)/0.9)**2 + ((Y+7.5)/0.9)**2)) * 1.2   # crater
hgt = np.maximum(hgt, -0.6)
def ZF(h): h = max(h, -0.3); return h*0.55 + max(h-1.3, 0)**1.4 * 1.5
me = bpy.data.meshes.new("terrain"); bm = bmesh.new()
verts = [[bm.verts.new((X[j,i], Y[j,i], ZF(hgt[j,i]))) for i in range(W)] for j in range(H)]
col = bm.loops.layers.color.new("col")
def c_for(h, x, y):
    volc = math.exp(-(((x+2)/2.6)**2 + ((y+7.5)/2.6)**2))
    if h < 0.05: return (0.80, 0.74, 0.52)
    if volc > 0.75 and h > 0.6: return (1.0, 0.42, 0.06)
    if volc > 0.35 and h > 0.6: return (0.32, 0.22, 0.20)
    if h > 2.3: return (0.93, 0.95, 0.98)
    if h > 1.5: return (0.50, 0.47, 0.44)
    if h > 0.9: return (0.22, 0.42, 0.20)
    return (0.36, 0.62, 0.26)
for j in range(H-1):
    for i in range(W-1):
        f = bm.faces.new((verts[j][i], verts[j][i+1], verts[j+1][i+1], verts[j+1][i]))
        for l in f.loops:
            jj = int(round((l.vert.co.y + SY/2)/SY*(H-1))); ii = int(round((l.vert.co.x + SX/2)/SX*(W-1))); c = c_for(hgt[jj, ii], l.vert.co.x, l.vert.co.y); l[col] = (*c, 1)
bm.to_mesh(me); ob = bpy.data.objects.new("terrain", me); bpy.context.scene.collection.objects.link(ob)
for p in me.polygons: p.use_smooth = False
m = bpy.data.materials.new("terr"); m.use_nodes = True; nt = m.node_tree
a = nt.nodes.new("ShaderNodeVertexColor"); a.layer_name = "col"; nt.links.new(a.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 1
me.materials.append(m)
sea = plane(80, (0.2, 0.45, 0.7), loc=(0, 0, 0.0)); retex(sea, nmat("sea", (0.14, 0.36, 0.62), (0.20, 0.45, 0.72), 0.6, 0.25))
# forests: linked copies of two trees on mid-height ground
R = HL + "/real/trees/"
tmpl = []
for n in ("Tree_1_A_Color1", "Tree_3_B_Color1"):
    root, objs = place(R + n + ".gltf", 0, 0, h=0.7); tmpl.append(root)
def tree_at(x, y, z):
    t = random.choice(tmpl); n = t.copy(); bpy.context.scene.collection.objects.link(n)
    for ch in t.children:
        c = ch.copy(); bpy.context.scene.collection.objects.link(c); c.parent = n
    n.location = (x, y, z); n.rotation_euler.z = random.uniform(0, 6.28); s = random.uniform(0.8, 1.2) * t.scale.x; n.scale = (s, s, s)
for _ in range(1600):
    i, j = random.randrange(W), random.randrange(H); h = hgt[j, i]
    forest = fbm(np.array([X[j,i]*0.6]), np.array([Y[j,i]*0.6]), 2)[0]
    if 0.35 < h < 1.45 and forest > 0.25 and abs(X[j,i]+2) + abs(Y[j,i]+7.5) > 4: tree_at(X[j,i], Y[j,i], ZF(h))
for t in tmpl: t.location = (100, 100, -50)
# towns: small houses and the tavern as map icons
B = HL + "/real/buildings/"
def town(x, y, kind):
    j = np.abs(ys - y).argmin(); i = np.abs(xs - x).argmin(); z = ZF(max(hgt[j, i], 0))
    r, objs = place(B + kind + ".gltf", x, y, h=0.9, rot=random.uniform(-30, 30)); r.location.z += z
town(-9.5, 0.6, "building_home_A_blue"); town(-8.6, 1.1, "building_tavern_blue")      # Calder Mill by the river
town(-3.0, 4.6, "building_market_blue"); town(5.0, -2.0, "building_blacksmith_blue"); town(-14.5, -3.5, "building_lumbermill_blue")
sun(4.0, (48, 0, 40))
cam((0, -30, 30), (0, 0, 0), ortho=34)
bpy.context.scene.render.film_transparent = False
bpy.context.scene.cycles.samples = 20
render(os.path.join(OUT, "world_hi.png"), 1280, 720)
