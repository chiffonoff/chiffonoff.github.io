"""THE TINKER のキャラ .blend をベイクして Web 用の glb に書き出す。

使い方（元の .blend は開くだけで、上書きしない）:
  blender -b 元のキャラ.blend --python tools/bake_export.py -- --out models/yudy.glb [--size 2048]

やること:
  1. 開いた直後に「元の名前_web.blend」として別名保存し、以降はそのコピーだけを触る
  2. 表示されているメッシュ全部に、まとめて1枚分の新しい UV（BakeUV）を作る（元の UV は残す）
  3. 各マテリアルの「色の元」（Principled の Base Color など）を一時的に放射につなぎ、
     Cycles の EMIT ベイクで 1 枚の画像に焼く（ライティングなしの純粋な色）
  4. 新しい Principled BSDF + 新しいマテリアル出力を作ってそちらを有効にする。
     元のノードは消さずにマテリアル内に残す（つながっていないだけ）
  5. _web.blend を保存し、glb を書き出す（スキン付き、アニメなし、テクスチャは JPEG）
"""
import os
import sys

import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def arg(name, default=None):
    return argv[argv.index(name) + 1] if name in argv else default


OUT = arg("--out")
SIZE = int(arg("--size", "2048"))
if not OUT:
    sys.exit("--out models/xxx.glb を指定してください")
OUT = os.path.abspath(OUT)

# ---- 1. 別名コピーに切り替え（元ファイルは絶対に保存しない） ----
src = bpy.data.filepath
if not src:
    sys.exit("元の .blend を開いた状態で実行してください")
base, ext = os.path.splitext(src)
if base.endswith("_web"):
    sys.exit("_web.blend ではなく元の .blend を指定してください")
web_path = base + "_web" + ext
assert os.path.abspath(web_path) != os.path.abspath(src)
bpy.ops.wm.save_as_mainfile(filepath=web_path)
print("作業用コピー:", web_path)

scene = bpy.context.scene
view_layer = bpy.context.view_layer

# ---- 2. 対象メッシュと BakeUV ----
if bpy.context.object and bpy.context.object.mode != "OBJECT":
    bpy.ops.object.mode_set(mode="OBJECT")

meshes = [o for o in scene.objects
          if o.type == "MESH" and not o.hide_render and o.visible_get(view_layer=view_layer)]
if not meshes:
    sys.exit("表示中のメッシュがありません")

# 同じメッシュデータを共有するオブジェクトは1回だけ扱う
seen, uniq = set(), []
for o in meshes:
    if o.data.name not in seen:
        seen.add(o.data.name)
        uniq.append(o)

for o in meshes:
    o.hide_set(False)
    o.hide_select = False
bpy.ops.object.select_all(action="DESELECT")

for o in uniq:
    uvs = o.data.uv_layers
    keep_render = next((u.name for u in uvs if u.active_render), None)
    uv = uvs.get("BakeUV") or uvs.new(name="BakeUV")
    uvs.active = uv  # ベイクの書き込み先
    if keep_render:  # 元のノードが UV を使っていても見た目が変わらないように
        uvs[keep_render].active_render = True
    o.select_set(True)

view_layer.objects.active = uniq[0]
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.reveal()
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.004, scale_to_bounds=False)
bpy.ops.uv.pack_islands(margin=0.004)
bpy.ops.object.mode_set(mode="OBJECT")

# ---- 3. マテリアルを用意して色を EMIT で焼く ----
img = bpy.data.images.new(os.path.splitext(os.path.basename(OUT))[0] + "_bake", SIZE, SIZE, alpha=False)
img.colorspace_settings.name = "sRGB"

for o in uniq:
    if not o.material_slots:
        m = bpy.data.materials.new(o.name + "_mat")
        o.data.materials.append(m)

mats = {s.material for o in uniq for s in o.material_slots if s.material}
warn = []


def active_output(nt):
    outs = [n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"]
    return next((n for n in outs if n.is_active_output), outs[0] if outs else None)


COLOR_INPUT = {"BSDF_PRINCIPLED": "Base Color", "BSDF_DIFFUSE": "Color", "BSDF_TOON": "Color",
               "EMISSION": "Color", "BSDF_GLOSSY": "Color", "SUBSURFACE_SCATTERING": "Color",
               "BSDF_SHEEN": "Color", "PRINCIPLED_VOLUME": "Color"}


def color_source(node, depth=0):
    """シェーダーをたどって「色」のソケットを探す。見つからなければ None"""
    if node is None or depth > 12:
        return None
    if node.type in COLOR_INPUT and COLOR_INPUT[node.type] in node.inputs:
        return node.inputs[COLOR_INPUT[node.type]]
    if node.type in ("MIX_SHADER", "ADD_SHADER"):
        ins = [i for i in node.inputs if i.type == "SHADER"]
        if node.type == "MIX_SHADER" and not node.inputs[0].is_linked and node.inputs[0].default_value > 0.5:
            ins = ins[::-1]  # 割合が大きいほうを優先
        for i in ins:
            if i.is_linked:
                r = color_source(i.links[0].from_node, depth + 1)
                if r:
                    return r
        return None
    if node.type == "SHADERTORGB":
        i = node.inputs[0]
        return color_source(i.links[0].from_node, depth + 1) if i.is_linked else None
    return None


saved = {}  # material -> (bake用の一時ノード群, 元の出力)
for m in mats:
    if bpy.app.version < (5, 0, 0) and not m.use_nodes:
        m.use_nodes = True
    nt = m.node_tree
    out = active_output(nt)
    surf = out.inputs["Surface"].links[0].from_node if out and out.inputs["Surface"].is_linked else None
    sock = color_source(surf)

    emit = nt.nodes.new("ShaderNodeEmission")
    emit.inputs["Strength"].default_value = 1.0
    if sock is None:
        warn.append(f"{m.name}: 色の元が見つからず、ビューポート表示色を使用")
        emit.inputs["Color"].default_value = tuple(m.diffuse_color)
    elif sock.is_linked:
        nt.links.new(sock.links[0].from_socket, emit.inputs["Color"])
    else:
        dv = sock.default_value
        emit.inputs["Color"].default_value = (dv[0], dv[1], dv[2], 1.0)

    tmp_out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(emit.outputs[0], tmp_out.inputs["Surface"])
    tmp_out.is_active_output = True

    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    uvn = nt.nodes.new("ShaderNodeUVMap")
    uvn.uv_map = "BakeUV"
    nt.links.new(uvn.outputs[0], tex.inputs["Vector"])
    for n in nt.nodes:
        n.select = False
    tex.select = True
    nt.nodes.active = tex  # ベイク先
    rough = surf.inputs["Roughness"].default_value if surf and "Roughness" in surf.inputs and not surf.inputs["Roughness"].is_linked else 0.5
    metal = surf.inputs["Metallic"].default_value if surf and "Metallic" in surf.inputs and not surf.inputs["Metallic"].is_linked else 0.0
    saved[m] = (emit, tmp_out, tex, uvn, rough, metal)

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 8
scene.render.bake.margin = 8
bpy.ops.object.select_all(action="DESELECT")
for o in uniq:
    o.select_set(True)
view_layer.objects.active = uniq[0]
print(f"ベイク中… {len(uniq)} オブジェクト / {len(mats)} マテリアル / {SIZE}px")
bpy.ops.object.bake(type="EMIT", margin=8)

# 画像を _web.blend の隣に保存して、パックもしておく
tex_path = base + "_web_bake.png"
img.filepath_raw = tex_path
img.file_format = "PNG"
img.save()
img.pack()

# ---- 4. Web 用の素直なマテリアルにつなぎ替え（元ノードは残す） ----
for m, (emit, tmp_out, tex, uvn, rough, metal) in saved.items():
    nt = m.node_tree
    nt.nodes.remove(tmp_out)
    nt.nodes.remove(emit)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    web_out = nt.nodes.new("ShaderNodeOutputMaterial")
    web_out.label = "WEB (baked)"
    nt.links.new(bsdf.outputs[0], web_out.inputs["Surface"])
    web_out.is_active_output = True
    x = max(n.location.x for n in nt.nodes) + 300
    for i, n in enumerate((uvn, tex, bsdf, web_out)):
        n.location = (x + i * 300, -600)

bpy.ops.wm.save_as_mainfile(filepath=web_path)

# ---- 5. glb 書き出し ----
# サイトの three.js (r128) は2番目以降の UV を使えないので、書き出す直前に BakeUV だけにする。
# _web.blend は上で保存済みなので、元の UV はそちらに残る（ここから先は保存しない）。
for o in uniq:
    uvs = o.data.uv_layers
    for u in [u for u in uvs if u.name != "BakeUV"]:
        uvs.remove(u)
for m, (emit, tmp_out, tex, uvn, rough, metal) in saved.items():
    uvn.uv_map = "BakeUV"

os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    o.select_set(True)
for o in scene.objects:
    if o.type == "ARMATURE" and any(c.select_get() for c in o.children_recursive):
        o.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=OUT, export_format="GLB", use_selection=True,
    export_apply=True, export_skins=True, export_animations=False,
    export_image_format="JPEG", export_jpeg_quality=88,
    export_texcoords=True, export_normals=True, export_cameras=False, export_lights=False,
)
print("書き出し:", OUT, f"{os.path.getsize(OUT) / 1e6:.1f} MB")
for w in warn:
    print("注意:", w)
