# blender -b <Char>_Rigged.blend --python bake_web.py -- <out.glb> <size>
# Saves a copy as <Char>_web.blend next to the original first; the original is never saved.
import bpy, os, sys, math

argv = sys.argv[sys.argv.index("--") + 1:]
OUT_GLB, SIZE = argv[0], int(argv[1])
FACING = 0.4   # constant used in place of Layer Weight "Facing" (view-dependent, can't be baked)
FRESNEL = 0.3

src = bpy.data.filepath
char = os.path.basename(src).replace("_Rigged.blend", "")
web = os.path.join(os.path.dirname(src), f"{char}_web.blend")
assert os.path.abspath(web) != os.path.abspath(src)
bpy.ops.wm.save_as_mainfile(filepath=web)  # from here on, every save goes to the copy
print("WEB", web)

# ---- fix broken texture paths (files moved; find by filename) ----
roots = [r"C:\Users\Admin\Documents\卓展2026", r"C:\Users\Admin\Downloads\assets"]
index = {}
for r in roots:
    for d, _, fs in os.walk(r):
        for f in fs:
            index.setdefault(f.lower(), os.path.join(d, f))
for im in bpy.data.images:
    if im.source != 'FILE' or im.packed_file:
        continue
    p = bpy.path.abspath(im.filepath)
    if os.path.exists(p):
        continue
    # prefer a match in the same sub-folder name (e.g. Yudy_can vs Lunny_can)
    base = os.path.basename(p.replace("\\", "/")).lower()
    sub = os.path.basename(os.path.dirname(p.replace("\\", "/")))
    cands = [os.path.join(d, f) for r in roots for d, _, fs in os.walk(r) if os.path.basename(d) == sub for f in fs if f.lower() == base]
    hit = cands[0] if cands else index.get(base)
    if hit:
        im.filepath = hit; im.reload(); print("REMAP", im.name, "->", hit)
    else:
        # shortcut: missing download textures become a flat colour guess by name
        n = base
        col = (0.25, 0.12, 0.05) if "wood" in n else (0.08, 0.08, 0.09) if "tiled_plane" in n else (0.55, 0.56, 0.58) if "steel" in n else (0.5, 0.5, 0.5)
        if not any(k in n for k in ("basecolor", "diffuse")):
            col = (0.5, 0.5, 1.0) if "normal" in n else (0.5, 0.5, 0.5)
        im.source = 'GENERATED'; im.generated_width = im.generated_height = 4; im.generated_color = (*col, 1)
        print("MISSING", im.name, base, "-> flat", col)

# ---- collect visible, rendered, material-bearing objects as posed meshes ----
dg = bpy.context.evaluated_depsgraph_get()
coll = bpy.data.collections.new("WEB_BAKE"); bpy.context.scene.collection.children.link(coll)
prep, metal_src, ramps = {}, {}, {}

def ramp_info(m):
    """Skin-style material: Layer Weight -> Color Ramp -> the shader on the output.
    Returns what the web page needs to redo it live (script.js), or None."""
    nt = m.node_tree if m else None
    if not nt:
        return None
    out = next((n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output), None)
    sh = out.inputs["Surface"].links[0].from_node if out and out.inputs["Surface"].links else None
    if not sh or sh.type not in ('BSDF_PRINCIPLED', 'EMISSION'):
        return None
    for r in nt.nodes:
        if r.type != 'VALTORGB' or not r.inputs[0].links:
            continue
        lw = r.inputs[0].links[0]
        if lw.from_node.type != 'LAYER_WEIGHT':
            continue
        to = {l.to_socket.name for l in r.outputs[0].links if l.to_node == sh}
        if not to:
            continue
        cr = r.color_ramp
        if sh.type == 'EMISSION':
            base, emit = False, sh.inputs["Strength"].default_value
        else:
            base = "Base Color" in to
            emit = sh.inputs["Emission Strength"].default_value if "Emission Color" in to else 0.0
        return {"mode": lw.from_socket.name.lower(), "blend": round(lw.from_node.inputs["Blend"].default_value, 4),
                "interp": cr.interpolation, "base": base, "emit": round(emit, 4),
                "rough": round(sh.inputs["Roughness"].default_value, 3) if "Roughness" in sh.inputs else 1.0,
                "stops": [[round(e.position, 4), *[round(x, 4) for x in e.color[:3]]] for e in cr.elements],
                "mid": list(cr.evaluate(0.5)[:3])}
    return None

def prep_mat(m):
    if m is None:
        return None
    if m.name in prep:
        return prep[m.name]
    c = m.copy(); c.name = m.name + "_bakeprep"; prep[m.name] = c
    info = ramp_info(m)
    if info:
        ramps[c] = info
    nt = c.node_tree
    for n in list(nt.nodes):
        if n.type == 'BSDF_PRINCIPLED':
            s = n.inputs["Metallic"]  # remember the metallic source for the metal bake (first BSDF wins)
            metal_src.setdefault(c, (s.links[0].from_socket if s.links else None, s.default_value))
            for name, v in (("Metallic", 0.0), ("Transmission Weight", 0.0), ("Alpha", 1.0)):
                s = n.inputs.get(name)
                if s:
                    for l in list(s.links): nt.links.remove(l)
                    s.default_value = v
        if n.type == 'LAYER_WEIGHT':
            for out, val in (("Fresnel", FRESNEL), ("Facing", FACING)):
                links = list(n.outputs[out].links)
                if links:
                    v = nt.nodes.new("ShaderNodeValue"); v.outputs[0].default_value = val
                    for to in [l.to_socket for l in links]:
                        nt.links.new(v.outputs[0], to)  # replaces the old link
    return c

parts = []
for o in list(bpy.context.view_layer.objects):
    if o.type not in {'MESH', 'CURVE', 'SURFACE', 'FONT', 'META'} or not o.visible_get() or o.hide_render:
        continue
    if not any(s.material for s in o.material_slots):
        continue  # rig widgets etc.
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    # copy the render UV into a shared name so it survives the join (join merges UV layers by name)
    ar = next((l for l in me.uv_layers if l.active_render), None)
    src = me.uv_layers.new(name="src")
    if ar:
        buf = [0.0] * (2 * len(me.loops))
        ar.uv.foreach_get("vector", buf); src.uv.foreach_set("vector", buf)
    for i, s in enumerate(o.material_slots):
        if i < len(me.materials):
            me.materials[i] = prep_mat(s.material)
    p = bpy.data.objects.new(o.name + "_web", me); p.matrix_world = o.matrix_world.copy()
    coll.objects.link(p); parts.append(p)
print("PARTS", [p.name for p in parts])
assert parts

for o in bpy.context.view_layer.objects:
    o.select_set(False)
for p in parts:
    p.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
if len(parts) > 1:
    bpy.ops.object.join()
obj = bpy.context.view_layer.objects.active
obj.name = char + "_web"
me = obj.data
me.uv_layers["src"].active_render = True
uv = me.uv_layers.new(name="bake"); me.uv_layers.active = uv
# skin (ramp) faces are drawn live on the page, so only the other faces get atlas space
skin_idx = {i for i, s in enumerate(obj.material_slots) if s.material in ramps}
for p in me.polygons:
    p.select = p.material_index not in skin_idx
print("RAMPS", {m.name: i["mode"] for m, i in ramps.items()})
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.004)
bpy.ops.object.mode_set(mode='OBJECT')
# zero-area UVs: the bake writes nothing for these faces (bulk write: per-loop access crashes Blender 5.1)
uv = me.uv_layers["bake"]  # re-fetch: the old reference is stale after leaving edit mode
uvbuf = [0.0] * (2 * len(me.loops)); uv.uv.foreach_get("vector", uvbuf)
for p in me.polygons:
    if p.material_index in skin_idx:
        for li in p.loop_indices:
            uvbuf[2 * li] = uvbuf[2 * li + 1] = 0.0
uv.uv.foreach_set("vector", uvbuf)

# ---- bake ----
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'; sc.cycles.samples = 4
col = bpy.data.images.new(char + "_col", SIZE, SIZE)
emi = bpy.data.images.new(char + "_emi", SIZE, SIZE)
targets = {}
for m in {s.material for s in obj.material_slots if s.material}:
    t = m.node_tree.nodes.new("ShaderNodeTexImage"); targets[m] = t
    for n in m.node_tree.nodes: n.select = False
    t.select = True; m.node_tree.nodes.active = t
def bake(img, **kw):
    for t in targets.values(): t.image = img
    bpy.ops.object.bake(margin=8, use_clear=True, **kw)
bake(col, type='DIFFUSE', pass_filter={'COLOR'})
bake(emi, type='EMIT')
emi_px = emi.pixels[:]
has_emi = max(emi_px[i] for i in range(0, len(emi_px), 4 * 7)) > 0.02

# roughness + metallic -> one glTF metallicRoughness image (G = roughness, B = metallic)
import numpy as np
rgh = bpy.data.images.new(char + "_rgh", SIZE, SIZE); met = bpy.data.images.new(char + "_met", SIZE, SIZE)
for img in (rgh, met):
    img.colorspace_settings.name = 'Non-Color'
bake(rgh, type='ROUGHNESS')
for m, (src_sock, val) in metal_src.items():  # metallic isn't a bake type: route it through emission
    nt = m.node_tree
    out = next((n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output), None)
    if not out:
        continue
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs["Strength"].default_value = 1.0
    if src_sock:
        nt.links.new(src_sock, e.inputs["Color"])
    else:
        e.inputs["Color"].default_value = (val, val, val, 1)
    nt.links.new(e.outputs[0], out.inputs["Surface"])
for m in targets:
    if m not in metal_src:  # no principled BSDF (pure emission eyes etc.): not metal
        out = next((n for n in m.node_tree.nodes if n.type == 'OUTPUT_MATERIAL' and n.is_active_output), None)
        if out:
            for l in list(out.inputs["Surface"].links): m.node_tree.links.remove(l)
bake(met, type='EMIT')
px = lambda im: np.array(im.pixels[:], dtype=np.float32).reshape(-1, 4)
r, mt = px(rgh), px(met)
orm = np.ones_like(r); orm[:, 1] = r[:, 0]; orm[:, 2] = np.clip(mt[:, 0], 0, 1)
has_met = float(orm[:, 2].max()) > 0.05
ormi = bpy.data.images.new(char + "_orm", SIZE, SIZE); ormi.colorspace_settings.name = 'Non-Color'
ormi.pixels.foreach_set(orm.ravel())
for img in (col, emi, ormi):
    img.pack()
for img in (rgh, met):
    bpy.data.images.remove(img)
print("EMISSIVE", has_emi, "METAL", has_met)

# ---- final glTF-friendly material ----
fm = bpy.data.materials.new(char + "_web")
fm.use_nodes = True
nt = fm.node_tree
b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
tc = nt.nodes.new("ShaderNodeTexImage"); tc.image = col
nt.links.new(tc.outputs["Color"], b.inputs["Base Color"])
to = nt.nodes.new("ShaderNodeTexImage"); to.image = ormi
sep = nt.nodes.new("ShaderNodeSeparateColor")
nt.links.new(to.outputs["Color"], sep.inputs[0])
nt.links.new(sep.outputs[1], b.inputs["Roughness"])
nt.links.new(sep.outputs[2], b.inputs["Metallic"])
if has_emi:
    te = nt.nodes.new("ShaderNodeTexImage"); te.image = emi
    nt.links.new(te.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 1.0
import json
rmats = {}
for i, s in enumerate(obj.material_slots):
    m = s.material
    if m in ramps:
        if m not in rmats:  # plain colour for any viewer; script.js reads "tinker_ramp" and redoes the ramp
            info = ramps[m]
            rm = bpy.data.materials.new(m.name.replace("_bakeprep", "") + "_ramp"); rm.use_nodes = True
            rb = next(n for n in rm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
            rb.inputs["Base Color"].default_value = (*info["mid"], 1); rb.inputs["Roughness"].default_value = info["rough"]
            rm["tinker_ramp"] = json.dumps({k: v for k, v in info.items() if k != "mid"})
            rmats[m] = rm
        me.materials[i] = rmats[m]
    else:
        me.materials[i] = fm
for l in [l for l in me.uv_layers if l.name != "bake"]:
    me.uv_layers.remove(l)

bpy.ops.wm.save_mainfile()  # = the _web copy

for o in bpy.context.view_layer.objects:
    o.select_set(o == obj)
bpy.ops.export_scene.gltf(filepath=OUT_GLB, export_format='GLB', use_selection=True,
                          export_image_format='JPEG', export_animations=False, export_skins=False,
                          export_morph=False, export_yup=True, export_extras=True)
print("DONE", OUT_GLB, os.path.getsize(OUT_GLB))
