"""
DANDOU Jenovi — portfolio hero render (Blender 4.3, Cycles CPU).

An isometric "lab on a plinth": core server rack, firewall, storage stack,
monitoring relay and two client nodes, linked by routed traces on a
drafting plate.

Usage:
  blender -b -P blender/hero_scene.py -- out.png [size] [samples]
"""
import bpy, math, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if len(argv) > 0 else "/tmp/opencode/renders/hero.png"
SIZE = int(argv[1]) if len(argv) > 1 else 800
SAMPLES = int(argv[2]) if len(argv) > 2 else 24

PAPER = "F2EFE8"
SAND = "E4DED0"
INK = "15191E"
INK2 = "2B3239"
GREY = "9C978C"
ORANGE = "E4491D"
ORANGE_LIGHT = "FF6A3D"


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rgba(hexstr, alpha=1.0):
    h = hexstr.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b), alpha)


def mat(name, hexcol, rough=0.6, emission=0.0, metallic=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba(hexcol)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metallic
    if emission > 0:
        bsdf.inputs["Emission Color"].default_value = rgba(hexcol)
        bsdf.inputs["Emission Strength"].default_value = emission
    return m


# --- scene reset ---
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = False
scene.render.resolution_x = SIZE
scene.render.resolution_y = SIZE
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT

M_PAPER = mat("paper", PAPER, 0.9)
M_SAND = mat("sand", SAND, 0.8)
M_INK = mat("ink", INK, 0.55)
M_INK2 = mat("ink2", INK2, 0.5)
M_GREY = mat("grey", GREY, 0.7)
M_ORANGE = mat("orange", ORANGE, 0.45)
M_GLOW = mat("orange_glow", ORANGE_LIGHT, 0.4, emission=2.4)

# world
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs[0].default_value = rgba(PAPER)
bg.inputs[1].default_value = 0.65

# shadow-catching floor
bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, -0.001))
floor = bpy.context.object
floor.name = "Floor"
floor.data.materials.append(M_PAPER)
floor.is_shadow_catcher = True


def bevel(obj, width=0.05, segments=3):
    b = obj.modifiers.new("Bevel", "BEVEL")
    b.width = width
    b.segments = segments
    b.limit_method = "ANGLE"
    b.angle_limit = math.radians(35)
    obj.modifiers.new("WeightedNormal", "WEIGHTED_NORMAL")
    return obj


def box(name, loc, dims, material, bev=0.045, rot_z=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object
    o.name = name
    o.scale = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.rotation_euler[2] = rot_z
    if bev > 0:
        bevel(o, bev)
    o.data.materials.append(material)
    return o


def cyl(name, loc, radius, depth, material, verts=48, bev=0.02):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc)
    o = bpy.context.object
    o.name = name
    if bev > 0:
        bevel(o, bev)
    o.data.materials.append(material)
    return o


def sphere(name, loc, radius, material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=radius, location=loc)
    o = bpy.context.object
    o.name = name
    bpy.ops.object.shade_smooth()
    o.data.materials.append(material)
    return o


TOP = 0.16          # plinth height
PLATE_T = 0.05
Z = TOP + PLATE_T   # top surface of the plate

# router parameters
T_H = 0.03
T_Z = Z + 0.018     # bottom of trace ribbon
T_C = T_Z + T_H / 2


def trace(name, pts, width, material):
    """Flat routed path on the plate: straight segments + rounded joints."""
    for i in range(len(pts) - 1):
        (x1, y1), (x2, y2) = pts[i], pts[i + 1]
        dx, dy = x2 - x1, y2 - y1
        length = math.hypot(dx, dy)
        if length < 1e-6:
            continue
        ang = math.atan2(dy, dx)
        box(f"{name}_s{i}", ((x1 + x2) / 2, (y1 + y2) / 2, T_C),
            (length + width * 0.6, width, T_H), material, bev=0.011, rot_z=ang)
    for i, (x, y) in enumerate(pts):
        box(f"{name}_j{i}", (x, y, T_C), (width * 1.14, width * 1.14, T_H),
            material, bev=0.018)


def puck(name, x, y, dot_mat=M_ORANGE):
    """Small router puck sitting on the trace."""
    cyl(f"{name}_base", (x, y, Z + 0.055), 0.15, 0.11, M_INK, bev=0.02)
    cyl(f"{name}_dot", (x, y, Z + 0.128), 0.065, 0.048, dot_mat, verts=32, bev=0.012)


# ---------------- plinth & plate ----------------
box("Plinth", (0, 0, TOP / 2), (5.7, 5.7, TOP), M_SAND, bev=0.09)
box("Plate", (0, 0, TOP + PLATE_T / 2), (5.05, 5.05, PLATE_T), M_PAPER, bev=0.035)
for i in range(-2, 3):
    v = i * 0.95
    box(f"gridx{i}", (v, 0, Z + 0.004), (0.012, 4.85, 0.008), M_GREY, bev=0)
    box(f"gridy{i}", (0, v, Z + 0.004), (4.85, 0.012, 0.008), M_GREY, bev=0)

# ---------------- CORE RACK (centre-back) ----------------
cx, cy = -0.05, 0.58
rack_w, rack_d, rack_h = 1.0, 0.78, 1.85
box("CoreRack", (cx, cy, Z + rack_h / 2), (rack_w, rack_d, rack_h), M_INK, bev=0.07)
for i in range(6):
    zz = Z + 0.32 + i * 0.235
    box(f"slot{i}", (cx, cy - rack_d / 2 - 0.006, zz), (0.72, 0.03, 0.085), M_INK2, bev=0.012)
    led_mat = M_GLOW if i in (1, 4) else M_GREY
    box(f"led{i}", (cx + 0.28, cy - rack_d / 2 - 0.024, zz), (0.045, 0.02, 0.035), led_mat, bev=0.006)
for s in (-1, 1):
    for j in range(7):
        box(f"vent{s}{j}", (cx + s * (rack_w / 2 + 0.005), cy + 0.12, Z + 0.45 + j * 0.16),
            (0.02, 0.36, 0.035), M_INK2, bev=0.008)
box("rackStripe", (cx, cy, Z + rack_h - 0.12), (rack_w + 0.02, rack_d + 0.02, 0.055), M_ORANGE, bev=0.02)
box("rackRoof", (cx, cy, Z + rack_h + 0.055), (0.62, 0.48, 0.11), M_INK2, bev=0.03)

# ---------------- FIREWALL (front-left) ----------------
fx, fy = -1.55, -1.3
box("Firewall", (fx, fy, Z + 0.34), (1.25, 0.82, 0.68), M_INK, bev=0.07)
box("fwLid", (fx, fy, Z + 0.71), (0.95, 0.56, 0.07), M_ORANGE, bev=0.025)
for i in range(5):
    px = fx - 0.4 + i * 0.2
    box(f"fwPort{i}", (px, fy - 0.42, Z + 0.42), (0.11, 0.035, 0.09), M_INK2, bev=0.012)
    box(f"fwPortLed{i}", (px, fy - 0.44, Z + 0.33), (0.05, 0.02, 0.02),
        M_GLOW if i == 2 else M_GREY, bev=0.004)
for j in range(3):
    box(f"fwVent{j}", (fx + 0.63, fy + 0.05, Z + 0.28 + j * 0.13), (0.02, 0.42, 0.04), M_INK2, bev=0.008)

# ---------------- STORAGE STACK (back-left) ----------------
sx, sy = -1.62, 0.72
for i in range(3):
    material = [M_SAND, M_ORANGE, M_INK][i]
    cyl(f"store{i}", (sx, sy, Z + 0.13 + i * 0.27), 0.52, 0.23, material, bev=0.035)
sphere("storeDot", (sx, sy, Z + 0.89), 0.07, M_INK)

# ---------------- MONITORING RELAY (back-right) ----------------
mx, my = 1.55, 0.9
cyl("relayBase", (mx, my, Z + 0.11), 0.26, 0.2, M_INK, bev=0.03)
cyl("relayPole", (mx, my, Z + 0.72), 0.055, 1.2, M_INK2, bev=0.01)
bpy.ops.mesh.primitive_torus_add(major_radius=0.36, minor_radius=0.055, major_segments=64,
                                 minor_segments=20, location=(mx, my, Z + 1.38),
                                 rotation=(math.radians(90), 0, 0))
ring = bpy.context.object
ring.name = "relayRing"
ring.data.materials.append(M_ORANGE)
sphere("relayDot", (mx, my, Z + 1.38), 0.11, M_INK)

# ---------------- CLIENT NODES (front-right) ----------------
box("nodeA", (1.42, -1.32, Z + 0.31), (0.55, 0.55, 0.62), M_INK, bev=0.055)
box("nodeAStripe", (1.42, -1.32, Z + 0.635), (0.36, 0.09, 0.035), M_GLOW, bev=0.010)
box("nodeB", (2.05, -0.52, Z + 0.23), (0.42, 0.42, 0.46), M_GREY, bev=0.045)
box("nodeBTile", (2.05, -0.52, Z + 0.475), (0.24, 0.24, 0.035), M_INK2, bev=0.012)

# ---------------- ROUTED TRACES ----------------
RACK_FRONT = cy - rack_d / 2           # 0.19
FW_BACK = fy + 0.41                     # -0.89
FW_RIGHT = fx + 0.625                  # -0.925
FW_LEFT = fx - 0.625                   # -2.175
NODEA_L = 1.42 - 0.275                 # 1.145
NODEA_R = 1.42 + 0.275                 # 1.695
NODEB_L = 2.05 - 0.21                  # 1.84
NODEB_T = -0.52 + 0.21                 # -0.31
STORE_R = sx + 0.52                    # -1.10
RELAY_L = mx - 0.26                    # 1.29
RELAY_R = mx + 0.26                    # 1.81

# 1. core -> firewall (orange): rack front, down, left, into firewall back
trace("t_core_fw", [(cx - 0.26, RACK_FRONT), (cx - 0.26, FW_BACK), (fx, FW_BACK)], 0.11, M_ORANGE)
# 2. core -> storage (ink): rack left side -> storage right edge
trace("t_core_store", [(cx - rack_w / 2, 0.58), (STORE_R, 0.58)], 0.11, M_INK2)
# 3. core -> relay (orange): rack right side -> up to relay base
trace("t_core_relay", [(cx + rack_w / 2, 0.72), (mx, 0.72), (mx, my - 0.26)], 0.11, M_ORANGE)
# 4. core -> nodeA (ink) with bend puck at (cx, -1.32)
trace("t_core_nodeA", [(cx, RACK_FRONT), (cx, -1.32), (NODEA_L, -1.32)], 0.11, M_INK2)
puck("puckA", 0.55, -1.32, M_GLOW)
# 5. branch from puckA -> nodeB (ink)
trace("t_nodeA_nodeB", [(0.55, -1.32), (0.55, -0.52), (NODEB_L, -0.52)], 0.11, M_INK2)
# 6. relay -> nodeB (ink): relay right edge -> down into nodeB top
trace("t_relay_nodeB", [(RELAY_R, my), (2.05, my), (2.05, NODEB_T)], 0.11, M_INK2)

# packets travelling on traces (small cubes sitting on top of the ribbon)
def packet(name, x, y, material=M_ORANGE):
    box(name, (x, y, T_Z + T_H + 0.035), (0.14, 0.14, 0.07), material, bev=0.022)


packet("packet1", -0.92, FW_BACK, M_ORANGE)
packet("packet2", 0.55, -0.85, M_GLOW)
packet("packet3", 2.05, 0.28, M_ORANGE)
packet("packet4", 0.55, 0.72, M_ORANGE)

# ---------------- CAMERA ----------------
cam_data = bpy.data.cameras.new("Camera")
cam_data.type = "ORTHO"
cam_data.ortho_scale = 7.3
cam = bpy.data.objects.new("Camera", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
cam.location = Vector((8.0, -9.6, 9.0))
target = Vector((0.0, -0.02, 0.72))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()

# ---------------- LIGHTS ----------------
def area(name, loc, energy, size, color="#FFFFFF"):
    ld = bpy.data.lights.new(name, "AREA")
    ld.energy = energy
    ld.size = size
    ld.color = rgba(color)[:3]
    o = bpy.data.objects.new(name, ld)
    scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector((0, 0, 0.6)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


area("Key", (-4.5, -5.5, 8.5), 1400, 4.0, "#FFF7EC")
area("Fill", (6.0, -3.0, 5.0), 420, 5.0, "#E8F0FF")
area("Rim", (2.5, 6.0, 6.5), 650, 3.5, "#FFFFFF")

# render
bpy.ops.render.render(write_still=True)
