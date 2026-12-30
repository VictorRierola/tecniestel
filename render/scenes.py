# Escenas de Tecniestel. Uso:
#   blender -b -P scenes.py -- <escena> <day|night> <ancho> <alto> <muestras>
# La misma camara para day y night: las dos imagenes encajan pixel a pixel.
import bpy, sys, os, math, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
scene_name, mode, W, H, SPP = (sys.argv[sys.argv.index("--") + 1:] + ["", "", "", "", ""])[:5]
NIGHT = mode == "night"
W, H, SPP = int(W), int(H), int(SPP)
GLOW = (0.16, 1.0, 0.30, 1)
random.seed(4)

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
marks = {}


def link(o):
    S.collection.objects.link(o)
    return o


def pbr(name, col, rough=.6, metal=0, noise=0.0, scale=4, bump=0.0, bscale=60, coat=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = .12
    co = n.new("ShaderNodeNewGeometry")
    if noise:
        t = n.new("ShaderNodeTexNoise")
        t.inputs["Scale"].default_value = scale
        t.inputs["Detail"].default_value = 8
        t.inputs["Roughness"].default_value = .65
        r = n.new("ShaderNodeValToRGB")
        r.color_ramp.elements[0].position = .3
        r.color_ramp.elements[1].position = .72
        r.color_ramp.elements[0].color = (*[c * (1 - noise) for c in col], 1)
        r.color_ramp.elements[1].color = (*[min(1, c * (1 + noise)) for c in col], 1)
        l.new(co.outputs["Position"], t.inputs["Vector"])
        l.new(t.outputs["Fac"], r.inputs["Fac"])
        l.new(r.outputs["Color"], b.inputs["Base Color"])
        rr = n.new("ShaderNodeMapRange")
        rr.inputs["To Min"].default_value = rough * .75
        rr.inputs["To Max"].default_value = min(1, rough * 1.3)
        l.new(t.outputs["Fac"], rr.inputs["Value"])
        l.new(rr.outputs["Result"], b.inputs["Roughness"])
    if bump:
        t2 = n.new("ShaderNodeTexNoise")
        t2.inputs["Scale"].default_value = bscale
        t2.inputs["Detail"].default_value = 4
        bp = n.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = bump
        bp.inputs["Distance"].default_value = .01
        l.new(co.outputs["Position"], t2.inputs["Vector"])
        l.new(t2.outputs["Fac"], bp.inputs["Height"])
        l.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def emit(name, col, strength):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col[:3], 1)
    b.inputs["Emission Color"].default_value = (*col[:3], 1)
    b.inputs["Emission Strength"].default_value = strength
    return m


def lum(name="lum", k=1.0):
    """Material fotoluminiscente: marfil verdoso con luz, verde a oscuras."""
    if NIGHT:
        return emit(name, GLOW, 1.5 * k)
    return pbr(name, (.80, .86, .60), .45)


_signs = {}


def signmat(tex, k=1.0):
    if tex in _signs:
        return _signs[tex]
    m = bpy.data.materials.new("sign_" + tex)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Roughness"].default_value = .38
    d = n.new("ShaderNodeTexImage")
    d.image = bpy.data.images.load(f"{HERE}/tex/{tex}_day.png")
    l.new(d.outputs["Color"], b.inputs["Base Color"])
    if NIGHT:
        g = n.new("ShaderNodeTexImage")
        g.image = bpy.data.images.load(f"{HERE}/tex/{tex}_glow.png")
        mx = n.new("ShaderNodeMix")
        mx.data_type = "RGBA"
        mx.blend_type = "MULTIPLY"
        mx.inputs["Factor"].default_value = 1
        mx.inputs["B"].default_value = GLOW
        ci = [i for i in mx.inputs if i.type == "RGBA"]
        ci[1].default_value = GLOW
        l.new(g.outputs["Color"], ci[0])
        l.new([o for o in mx.outputs if o.type == "RGBA"][0], b.inputs["Emission Color"])
        b.inputs["Emission Strength"].default_value = 1.5 * k
    if tex in ("luna", "floor2"):
        l.new(d.outputs["Alpha"], b.inputs["Alpha"])
    _signs[tex] = m
    return m


def box(c, s, mat, bevel=0.0, rot=None):
    x, y, z = [v / 2 for v in s]
    me = bpy.data.meshes.new("box")
    v = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    me.from_pydata(v, [], f)
    me.materials.append(mat)
    o = link(bpy.data.objects.new("box", me))
    o.location = c
    if rot:
        o.rotation_euler = rot
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel
        b.segments = 3
        for p in me.polygons:
            p.use_smooth = True
        me.shade_smooth()
        o.modifiers.new("wn", "WEIGHTED_NORMAL")
    return o


def cyl(a, b, r, mat, v=28):
    a, b = Vector(a), Vector(b)
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(b - a).length, vertices=v, location=(a + b) / 2)
    o = bpy.context.object
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(b - a)
    o.data.materials.append(mat)
    for p in o.data.polygons:
        p.use_smooth = len(p.vertices) == 4
    return o


def quad(c, right, up, w, h, mat):
    c, r, u = Vector(c), Vector(right).normalized() * w / 2, Vector(up).normalized() * h / 2
    me = bpy.data.meshes.new("q")
    me.from_pydata([c - r - u, c + r - u, c + r + u, c - r + u], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new()
    for i, t in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]):
        uv.data[i].uv = t
    me.materials.append(mat)
    return link(bpy.data.objects.new("q", me))


def sign(tex, c, right, up, w, h, k=1.0, thick=.008, edge=None):
    """Placa con grosor; c = centro de la cara trasera (pegada a la pared)."""
    r, u = Vector(right).normalized(), Vector(up).normalized()
    n = r.cross(u)
    c = Vector(c)
    if thick:
        o = box((0, 0, 0), (w, h, thick), edge or MET, .001)
        m = o.matrix_world.copy()
        for i in range(3):
            m[i][0], m[i][1], m[i][2] = r[i], u[i], n[i]
        m.translation = c + n * thick / 2
        o.matrix_world = m
    quad(c + n * (thick + .0008), r, u, w, h, signmat(tex, k))


def area(c, size, power, rot=(0, 0, 0), col=(1, .97, .92)):
    if NIGHT:
        return
    li = bpy.data.lights.new("a", "AREA")
    li.shape = "RECTANGLE"
    li.size, li.size_y = size
    li.energy = power
    li.color = col
    o = link(bpy.data.objects.new("a", li))
    o.location = c
    o.rotation_euler = rot
    o.visible_glossy = False


def lamp(c, s, power=18):
    box(c, s, emit("lamp", (1, .97, .93), power) if not NIGHT else pbr("off", (.55, .57, .56), .5))


def cam(loc, look, lens, shift=(0, 0), fstop=0, focus=None):
    c = bpy.data.cameras.new("c")
    c.lens = lens
    c.shift_x, c.shift_y = shift
    c.clip_start = .02
    o = link(bpy.data.objects.new("c", c))
    o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    if fstop:
        c.dof.use_dof = True
        c.dof.aperture_fstop = fstop
        c.dof.focus_distance = (Vector(focus or look) - Vector(loc)).length
    S.camera = o


WALL = pbr("wall", (.66, .68, .66), .8, noise=.10, scale=1.6, bump=.12, bscale=90)
CONC = pbr("conc", (.40, .42, .41), .75, noise=.28, scale=2.2, bump=.25, bscale=40)
DADO = pbr("dado", (.050, .062, .062), .45, noise=.12, scale=3)
FLOOR = pbr("floor", (.20, .22, .22), .22, noise=.22, scale=1.3, coat=.35)
DARK = pbr("dark", (.030, .036, .037), .42)
MET = pbr("met", (.55, .57, .57), .32, 1)
DUCT = pbr("duct", (.42, .44, .45), .38, 1, noise=.12, scale=6)
RED = pbr("red", (.50, .025, .018), .28, coat=.6)
WHITE = pbr("white", (.82, .83, .81), .6)
LUM = lum()
LUMS = lum("lumsoft", .7)
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))


def extinguisher(x, y, side):
    """side = +1 pared derecha (normal -X), -1 pared izquierda."""
    px = x - side * .10
    cyl((px, y, .75), (px, y, 1.18), .075, RED)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.075, location=(px, y, 1.18), segments=28, ring_count=14)
    o = bpy.context.object
    o.data.materials.append(RED)
    o.data.shade_smooth()
    cyl((px, y, 1.22), (px, y, 1.31), .02, DARK)
    box((px, y - .03, 1.32), (.03, .13, .025), DARK, .004)
    cyl((px - side * .05, y + .06, .85), (px - side * .03, y + .05, 1.26), .011, DARK)
    sign("ext", (x, y, 1.78), -Y if side > 0 else Y, Z, .3, .3)


def corridor():
    L = 19
    box((0, L / 2, -.05), (3.2, L + 6, .1), FLOOR)
    box((0, L / 2, 3.25), (3.2, L + 6, .1), CONC)
    for s in (-1, 1):
        box((s * 1.6, L / 2, 1.6), (.2, L + 6, 3.2), WALL)
        box((s * 1.494, L / 2, .55), (.02, L + 6, 1.1), DADO)
        box((s * 1.488, L / 2, 1.115), (.03, L + 6, .03), MET)
        # banda guia de baja altura y linea de suelo
        box((s * 1.482, L / 2, .20), (.006, L + 6, .07), LUM)
        box((s * 1.28, L / 2, .0015), (.05, L + 6, .003), LUM)
    # vigas y conductos
    for i in range(8):
        box((0, 1.2 + i * 2.6, 3.1), (3.0, .22, .22), CONC, .01)
    cyl((.98, -3, 2.82), (.98, L, 2.82), .15, DUCT, 40)
    for i in range(16):
        cyl((.98, -1 + i * 1.3, 2.82), (.98, -.96 + i * 1.3, 2.82), .162, DUCT, 40)
    for j, (px, r) in enumerate([(-1.05, .045), (-1.2, .035), (-1.32, .025)]):
        cyl((px, -3, 2.86), (px, L, 2.86), r, RED if j == 0 else DUCT)
    for i in range(7):
        y = 0 + i * 2.6
        lamp((-.12, y, 2.98), (.16, 1.5, .05), 16)
        area((-.12, y, 2.93), (.3, 1.5), 46)
    # puertas laterales
    for s, y in ((-1, 5.4), (1, 7.6), (-1, 10.2), (1, 12.8)):
        x = s * 1.49
        box((x, y, 1.06), (.05, 1.08, 2.12), MET, .006)
        box((x - s * .012, y, 1.04), (.06, .96, 2.04), DARK, .006)
        box((x - s * .05, y - .36, 1.02), (.04, .13, .025), MET, .005)
        box((x - s * .044, y + .1, 1.55), (.004, .16, .6), pbr("gl", (.25, .32, .30), .1))
    # salida al fondo
    box((0, L, 1.6), (3.2, .2, 3.2), WALL)
    y = L - .1
    box((0, y - .02, 1.1), (1.96, .06, 2.24), MET, .01)
    for s in (-1, 1):
        box((s * .455, y - .05, 1.07), (.88, .05, 2.1), DARK, .006)
        cyl((s * .15, y - .13, 1.02), (s * .8, y - .13, 1.02), .02, MET)
        box((s * .455, y - .078, 1.60), (.26, .006, .5), emit("win", (.75, .9, 1), 3) if not NIGHT else DARK)
    for s in (-1, 1):
        box((s * 1.03, y - .012, 1.12), (.08, .012, 2.30), LUM)
    box((0, y - .012, 2.31), (2.14, .012, .08), LUM)
    sign("exitD", (0, y, 2.66), X, Z, .96, .48)
    # banderola colgante
    for px in (-.38, .38):
        cyl((px, 6.2, 2.62), (px, 6.2, 3.2), .006, MET, 10)
    box((0, 6.2, 2.40), (.96, .02, .48), MET, .003)
    sign("exitU", (0, 6.189, 2.40), X, Z, .94, .47, thick=.001)
    marks["banderola"] = (0, 6.18, 2.4)
    # paredes: senal, extintor y plano
    extinguisher(1.5, 4.3, 1)
    sign("exitR", (-1.5, 3.0, 1.85), Y, Z, .56, .28)
    sign("plan", (-1.5, 7.6, 1.62), Y, Z, .60, .424)
    sign("exitL", (1.5, 9.6, 1.85), -Y, Z, .56, .28)
    # flechas de suelo
    for yy in (3.4, 8.4, 13.4):
        o = [(-.16, -.02), (0, .20), (.16, -.02), (.16, .12), (0, .34), (-.16, .12)]
        me = bpy.data.meshes.new("ar")
        me.from_pydata([(a, yy + b, .003) for a, b in o], [], [(0, 1, 4, 5), (1, 2, 3, 4)])
        me.materials.append(LUM)
        link(bpy.data.objects.new("ar", me))


def sc_pasillo():
    corridor()
    cam((-.15, -.2, 1.48), (-.15, 10, 1.50), 23, shift=(-.13, .02))


def sc_emergencia():
    corridor()
    cam((-.62, 4.5, 1.86), (.08, 6.2, 2.36), 38, fstop=2.0, focus=(0, 6.19, 2.4))


def sc_escalera():
    n, rise, run, w = 11, .168, .29, 2.5
    y0 = 1.3
    top = n * rise
    yT = y0 + n * run
    box((0, 0, -.05), (8, 9, .1), FLOOR)
    for i in range(n):
        z = (i + 1) * rise
        y = y0 + i * run
        box((0, (y + yT + 2) / 2, z - rise / 2), (w, yT + 2 - y, rise), CONC, .004)
        # huella y contrahuella luminiscentes
        box((0, y + .026, z + .0015), (w - .10, .05, .003), LUM)
        box((0, y - .0015, z - .026), (w - .10, .003, .03), LUM)
    marks["peldano"] = (-.2, y0 + 3 * run, 4 * rise)
    # paredes
    box((-w / 2 - .1, 3, 3), (.2, 12, 6.4), CONC)
    box((1.5, yT + 2, 3), (6.2, .2, 6.4), WALL)
    box((1.5, yT + 1.905, top + .55), (6.2, .02, 1.1), DADO)
    box((w / 2 + 1.7, 3, 3), (.2, 12, 6.4), WALL)
    box((0, 3, 5.0), (9, 12, .1), WHITE)
    # zocalo luminiscente que sube con la escalera
    ang = math.atan2(rise, run)
    ln = math.hypot(n * run, n * rise)
    box((-w / 2 + .004, y0 + n * run / 2, top / 2 + .30), (.008, ln, .07), LUM, rot=(ang, 0, 0))
    box((-w / 2 + .004, y0 - 2.0, .23), (.008, 3.9, .07), LUM)
    box((-w / 2 + .004, yT + 1.0, top + .23), (.008, 2.0, .07), LUM)
    marks["zocalo"] = (-w / 2, y0 + 1.6, 1.23)
    # barandilla
    hx = w / 2 - .06
    p = lambda i, h: (hx, y0 + i * run + .14, (i + 1) * rise + h)
    cyl(p(-1, .95), p(n, .95), .024, MET)
    cyl(Vector(p(-1, .955)) - X * .017, Vector(p(n, .955)) - X * .017, .014, LUM)
    for i in range(0, n, 1):
        cyl(p(i, 0), p(i, .93), .008, DARK, 12)
    cyl((hx, y0 - .15, 0), (hx, y0 - .15, .95), .024, MET)
    cyl((hx, yT + .14, top), (hx, yT + .14, top + 1.12), .024, MET)
    marks["pasamanos"] = p(1.5, .92)
    # rellano: puerta, senales, numero de planta
    yb = yT + 1.9
    box((.52, yb - .02, top + 1.05), (1.06, .06, 2.12), MET, .006)
    box((.52, yb - .045, top + 1.03), (.94, .05, 2.04), DARK, .006)
    cyl((.2, yb - .11, top + 1.0), (.84, yb - .11, top + 1.0), .02, MET)
    for a, sz in (((-.055, yb - .008, top + 1.0825), (.07, .012, 2.165)), ((1.095, yb - .008, top + 1.0825), (.07, .012, 2.165)), ((.52, yb - .008, top + 2.2), (1.22, .012, .07))):
        box(a, sz, LUM)
    sign("exitD", (.52, yb, top + 2.52), X, Z, .84, .42)
    marks["salida"] = (.52, yb, top + 2.5)
    box((-.72, yb - .004, top + 1.72), (.80, .008, .80), DARK, .002)
    quad((-.72, yb - .010, top + 1.72), X, Z, .62, .62, signmat("floor2"))
    marks["planta"] = (-.72, yb, top + 1.72)
    sign("plan", (-w / 2, .35, 1.62), Y, Z, .72, .509)
    marks["plano"] = (-w / 2, .35, 1.62)
    lamp((0, 1.2, 4.92), (.18, 2.4, .05), 22)
    lamp((0, yT + .9, 4.92), (1.6, .18, .05), 22)
    area((0, 1.0, 4.85), (1.2, 2.6), 105)
    area((0, yT + .8, 4.85), (1.8, .6), 38)
    area((3, -1.5, 3.5), (2, 2), 30, (0, math.radians(55), 0), (.9, .95, 1))
    cam((.62, -2.15, 1.72), (-.10, 3, 1.95), 25)


def sc_plano():
    box((0, .1, 1.5), (8, .2, 4), WALL)
    box((0, -.012, .46), (8, .02, .92), DADO)
    box((0, -2, -.05), (8, 5, .1), FLOOR)
    box((0, -.024, .30), (8, .006, .08), LUM)
    # marco
    sign("plan", (-.12, -.014, 1.56), X, Z, .84, .594, thick=.012)
    for a, s in (((-.12, -.016, 1.872), (.90, .032, .03)), ((-.12, -.016, 1.248), (.90, .032, .03)), ((-.555, -.016, 1.56), (.03, .032, .594)), ((.315, -.016, 1.56), (.03, .032, .594))):
        box(a, s, DARK, .003)
    # puerta
    box((1.13, -.02, 1.08), (1.06, .06, 2.16), MET, .006)
    box((1.13, -.045, 1.06), (.94, .05, 2.08), DARK, .006)
    box((.57, -.006, 1.12), (.05, .012, 2.28), LUM)
    cyl((.76, -.1, 1.04), (.92, -.1, 1.04), .012, MET)
    cyl((.77, -.03, 1.04), (.77, -.1, 1.04), .012, MET)
    area((-.8, -1.9, 2.9), (1.4, .9), 62, (math.radians(38), 0, math.radians(-18)))
    area((2, -2.6, 2.2), (1, 1), 18, (math.radians(60), 0, math.radians(35)), (.85, .93, 1))
    cam((-.86, -1.62, 1.42), (.10, 0, 1.50), 36, fstop=2.8, focus=(-.12, 0, 1.56))


def sc_mapa():
    box((0, .1, 1.8), (12, .2, 3.8), CONC)
    box((0, -3, -.05), (12, 7, .1), FLOOR)
    box((0, -3, 3.65), (12, 7, .1), WHITE)
    box((5, -3, 1.8), (.2, 7, 3.8), WALL)
    for i in range(26):
        box((-3.6 + i * .085, -.02, 1.8), (.045, .05, 3.6), pbr("wood", (.20, .11, .055), .5, noise=.35, scale=9), .003)
    sign("mapa", (.62, -.001, 1.75), X, Z, 2.72, 1.53, thick=.04, edge=DARK)
    # bancada
    box((.5, -1.15, .43), (2.3, .46, .07), DARK, .015)
    for x in (-.45, 1.45):
        box((x, -1.15, .2), (.05, .40, .4), MET, .004)
    box((0, -.02, .10), (12, .012, .06), LUM)
    for x in (-2.2, .4, 3.0):
        lamp((x, -1.5, 3.58), (1.9, .09, .03), 26)
        area((x, -1.5, 3.54), (1.9, .3), 85, (math.radians(16), 0, 0))
    cam((-1.95, -4.0, 1.42), (.25, 0, 1.50), 30)


def sc_industria():
    L = 24
    box((0, L / 2, -.05), (16, L + 8, .1), pbr("wf", (.33, .35, .34), .25, noise=.2, scale=1, coat=.3))
    box((0, L / 2, 7), (16, L + 8, .1), CONC)
    box((0, L, 3.5), (16, .2, 7), WALL)
    for s in (-1, 1):
        box((s * 4.2, L / 2, 3.5), (.2, L + 8, 7), WALL)
    card = [pbr("c%d" % i, c, .85, noise=.1, scale=5) for i, c in enumerate([(.42, .28, .16), (.50, .35, .21), (.34, .22, .13), (.58, .60, .58)])]
    beam = pbr("beam", (.62, .20, .02), .4)
    for s in (-1, 1):
        for d in (0, 1):
            x0 = s * (1.75 + d * 1.05)
            for y in range(0, 9):
                box((x0, y * 2.6, 2.7), (.09, .07, 5.4), DARK, .004)
        for lv in range(4):
            z = .12 + lv * 1.35
            for d in (0, 1):
                box((s * (1.75 + d * 1.05), 10.4, z), (.05, 20.8, .11), beam, .004)
            box((s * 2.27, 10.4, z + .06), (1.0, 20.8, .02), DUCT)
            for y in range(8):
                for k in range(2):
                    if random.random() < .12:
                        continue
                    h = random.uniform(.6, 1.0)
                    box((s * 2.25 + random.uniform(-.04, .04), y * 2.6 + .75 + k * 1.12, z + .08 + h / 2), (.86, random.uniform(.8, 1.0), h), random.choice(card), .008)
        box((s * 1.45, L / 2, .0015), (.09, L + 8, .003), LUM)
        for y in range(0, 9):
            box((s * 1.70, y * 2.6 - .038, .95), (.10, .004, .9), LUMS)
    # flechas de suelo
    for yy in (2.2, 7, 12, 17):
        o = [(-.3, 0), (0, .42), (.3, 0), (.3, .26), (0, .68), (-.3, .26)]
        me = bpy.data.meshes.new("ar")
        me.from_pydata([(a, yy + b, .003) for a, b in o], [], [(0, 1, 4, 5), (1, 2, 3, 4)])
        me.materials.append(LUM)
        link(bpy.data.objects.new("ar", me))
    for px in (-.62, .62):
        cyl((px, 5.2, 3.7), (px, 5.2, 7), .008, MET, 10)
    box((0, 5.2, 3.35), (1.54, .03, .78), MET, .004)
    sign("aisle", (0, 5.184, 3.35), X, Z, 1.5, .75, thick=.001)
    box((0, L - .13, 1.2), (2.0, .06, 2.4), DARK, .01)
    for s in (-1, 1):
        box((s * 1.05, L - .11, 1.24), (.1, .02, 2.5), LUM)
    box((0, L - .11, 2.5), (2.2, .02, .1), LUM)
    sign("exitD", (0, L - .1, 3.05), X, Z, 1.6, .8)
    for i in range(7):
        lamp((0, .5 + i * 3.6, 6.2), (.35, 1.8, .06), 30)
        area((0, .5 + i * 3.6, 6.1), (.6, 1.8), 330)
    cam((-.55, -1.9, 1.55), (.1, 8, 2.05), 27)


def sc_medida():
    box((0, .1, 1.5), (8, .2, 4), CONC)
    bench = pbr("bench", (.24, .15, .085), .5, noise=.3, scale=7, bump=.1, bscale=30)
    box((0, -.45, .90), (5, .95, .06), bench, .006)
    box((0, -.94, .82), (5, .02, .10), DARK)
    t = math.radians(9)
    up = Vector((0, math.sin(t), math.cos(t)))

    def lean(tex, x, y, w, h, yaw=0, k=1, th=.012):
        r = Vector((math.cos(yaw), math.sin(yaw), 0))
        nn = Vector((math.sin(yaw), -math.cos(yaw), 0))
        u = (Z * math.cos(t) - nn * math.sin(t)).normalized()
        sign(tex, Vector((x, y, .932)) + u * h / 2, r, u, w, h, k, th)
    sign("dir", (-.56, 0, 1.66), X, Z, 1.12, .35, thick=.012)
    sign("mapa", (.66, 0, 1.62), X, Z, .96, .54, thick=.016, edge=DARK)
    lean("sala", -.80, -.20, .60, .25, .08)
    lean("punto", -.24, -.16, .32, .32, -.03)
    lean("muelle", .26, -.22, .42, .2625, -.06)
    lean("exitU", .84, -.18, .52, .26, -.12)
    # rollo de banda luminiscente y regla
    cyl((.52, -.62, .931), (.52, -.62, .985), .085, LUM, 60)
    cyl((.52, -.62, .930), (.52, -.62, .9862), .045, DARK, 40)
    box((-.30, -.66, .936), (.62, .035, .006), MET, .001, rot=(0, 0, .07))
    area((-1.0, -1.5, 2.6), (1.2, .7), 48, (math.radians(35), 0, math.radians(-25)))
    area((1.6, -1.8, 2.0), (.8, .8), 14, (math.radians(55), 0, math.radians(40)), (.85, .93, 1))
    cam((-.24, -2.8, 1.60), (-.02, -.1, 1.36), 36, fstop=4, focus=(0, -.15, 1.2))


def sc_hogar():
    wall = pbr("hw", (.22, .29, .28), .85, noise=.05, scale=2, bump=.05)
    box((0, .1, 1.5), (8, .2, 4), wall)
    box((0, -2, -.05), (8, 5, .1), pbr("hf", (.36, .24, .15), .4, noise=.25, scale=4))
    linen = pbr("linen", (.74, .73, .68), .95, bump=.4, bscale=160)
    blanket = pbr("blk", (.10, .20, .17), .95, bump=.5, bscale=120)
    wood = pbr("hwood", (.42, .27, .15), .45, noise=.25, scale=7)
    # cama
    box((-.75, -.04, .62), (2.0, .07, 1.0), wood, .02)
    box((-.75, -1.2, .36), (1.8, 2.2, .34), linen, .08)
    box((-.75, -1.55, .47), (1.86, 1.6, .20), blanket, .09)
    for x in (-1.18, -.33):
        o = box((x, -.30, .70), (.74, .22, .44), linen, .10, rot=(math.radians(-20), 0, 0))
        o.modifiers.new("s", "SUBSURF").render_levels = 2
    # mesilla, lampara y libros
    box((.72, -.26, .25), (.5, .42, .5), wood, .012)
    box((.72, -.476, .33), (.44, .01, .2), WHITE, .004)
    cyl((.80, -.24, .50), (.80, -.24, .70), .05, WHITE)
    cyl((.80, -.24, .72), (.80, -.24, .92), .12, emit("shade", (1, .72, .42), 4) if not NIGHT else WHITE, 48)
    box((.58, -.28, .515), (.17, .23, .03), DADO, .003)
    box((.585, -.275, .54), (.15, .21, .022), linen, .003)
    # luna y constelacion
    quad((-.62, -.012, 1.72), X, Z, .62, .62, signmat("luna"))
    pts = [(.02, 1.42), (.24, 1.60), (.46, 1.62), (.70, 1.76), (1.02, 1.66), (1.16, 1.92), (.86, 2.02)]
    for i, (x, z) in enumerate(pts):
        cyl((x, 0, z), (x, -.008, z), .030 if i % 2 else .022, LUM, 40)
    e = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 3)]
    for a, b in e:
        cyl((pts[a][0], -.003, pts[a][1]), (pts[b][0], -.003, pts[b][1]), .003, LUMS, 8)
    random.seed(9)
    for _ in range(16):
        x, z = random.uniform(-1.6, 1.5), random.uniform(1.35, 2.35)
        if abs(x + .62) > .42 or abs(z - 1.72) > .4:
            cyl((x, 0, z), (x, -.006, z), random.uniform(.006, .012), LUM, 20)
    area((-1.4, -2.4, 2.8), (1.8, 1.2), 70, (math.radians(35), 0, math.radians(-20)), (1, .95, .88))
    cam((.35, -3.0, 1.32), (-.02, 0, 1.30), 34)


globals()["sc_" + scene_name]()

w = bpy.data.worlds.new("w")
S.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value = (.10, .22, .26, 1) if NIGHT else (.85, .92, 1, 1)
bg.inputs[1].default_value = .0 if NIGHT else .25
if NIGHT:
    # penumbra minima para que se intuya el espacio
    li = bpy.data.lights.new("m", "AREA")
    li.size = 3
    li.energy = {"pasillo": 4, "escalera": 6, "industria": 45, "mapa": 6, "emergencia": 2.5}.get(scene_name, 4)
    li.color = (.35, .75, .85)
    o = link(bpy.data.objects.new("m", li))
    c = S.camera
    o.location = c.location + Vector((0, 0, .5))
    o.rotation_euler = c.rotation_euler
    o.visible_glossy = False

S.render.engine = "CYCLES"
cy = S.cycles
cy.device = "CPU"
cy.samples = SPP
cy.use_adaptive_sampling = True
cy.adaptive_threshold = .03
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.max_bounces = 6
cy.diffuse_bounces = 4
cy.glossy_bounces = 3
cy.sample_clamp_indirect = 4
cy.caustics_reflective = cy.caustics_refractive = False
S.render.resolution_x, S.render.resolution_y = W, H
S.view_settings.view_transform = "Standard" if NIGHT else "AgX"
if not NIGHT:
    S.view_settings.look = "AgX - Medium High Contrast"
    S.view_settings.exposure = {"pasillo": .0}.get(scene_name, 0)
else:
    S.use_nodes = True
    n, l = S.node_tree.nodes, S.node_tree.links
    rl = next(x for x in n if x.type == "R_LAYERS") if any(x.type == "R_LAYERS" for x in n) else n.new("CompositorNodeRLayers")
    co = next((x for x in n if x.type == "COMPOSITE"), None) or n.new("CompositorNodeComposite")
    g = n.new("CompositorNodeGlare")
    g.glare_type = "FOG_GLOW"
    g.quality = "HIGH"
    g.threshold = .5
    g.size = 8
    g.mix = -.45
    l.new(rl.outputs["Image"], g.inputs["Image"])
    gm = n.new("CompositorNodeGamma")
    gm.inputs["Gamma"].default_value = 1.45
    l.new(g.outputs["Image"], gm.inputs["Image"])
    l.new(gm.outputs["Image"], co.inputs["Image"])

bpy.context.view_layer.update()
for k, v in marks.items():
    p = world_to_camera_view(S, S.camera, Vector(v))
    print("MARK", k, round(p.x * 100, 1), round((1 - p.y) * 100, 1))
S.render.image_settings.file_format = "PNG"
S.render.filepath = f"{HERE}/out/{scene_name}_{mode}{'' if W > 800 else '_lo'}.png"
S.render.threads_mode = "AUTO"
bpy.ops.render.render(write_still=True)
