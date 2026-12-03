"""
Export a dissection's parts at the full detail of the Z-Anatomy source, as a "detail pack" the page loads
only while that dissection is open.

    bun scripts/anatomy/detail-parts.ts skull > parts.json
    blender -b --factory-startup -P scripts/anatomy/export_detail.py -- <SkeletalSystem100.fbx> parts.json skull

Writes public/models/detail-<name>.json and public/models/body-detail-<name>.bin.gz. The geometry layout is
the atlas's (positions f32, normals i16 normalized, indices u32, 4-byte aligned) and the transform is
export_zanatomy.py's, so each part lands exactly where its atlas copy is. Each part is welded like the atlas
export but NOT decimated.

A source mesh is matched to an atlas part by its cleaned name, and must also sit where the atlas part sits
(every bound within 3 mm); a part that does not match is left out, and the page keeps its atlas copy. The
match report is printed and stored in the pack.
"""
import gzip
import hashlib
import json
import os
import re
import struct
import sys

import bpy
import mathutils

argv = sys.argv[sys.argv.index("--") + 1:]
FBX, PARTS, NAME = argv[0], argv[1], argv[2]
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
MODELS = os.path.join(ROOT, "public", "models")
TO_Y_UP = mathutils.Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))
TOLERANCE = 0.003  # metres


def clean_name(raw):
    """The same cleaning as build_atlas.py, so names compare."""
    n = re.sub(r"\.\d{3}$", "", raw)
    side = None
    m = re.match(r"^(.*)\.(l|r)$", n, re.I)
    if m:
        n, side = m.group(1), ("Left" if m.group(2).lower() == "l" else "Right")
    n = n.replace("*", "").replace("_", " ")
    n = re.sub(r"\s+", " ", n).strip(" ,;'")
    if side and not re.match(r"^(left|right)\b", n, re.I):
        n = f"{side} {n[0].lower() + n[1:]}" if n else side
    return n[:1].upper() + n[1:]


def world_bounds(o):
    mw = TO_Y_UP @ o.matrix_world
    pts = [mw @ mathutils.Vector(c) for c in o.bound_box]
    return [[min(p[i] for p in pts) for i in range(3)], [max(p[i] for p in pts) for i in range(3)]]


def bounds_error(a, b):
    return max(abs(a[k][i] - b[k][i]) for k in range(2) for i in range(3))


parts = json.load(open(PARTS, encoding="utf-8"))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=FBX)
bpy.context.view_layer.update()
by_name = {}
for o in bpy.context.scene.objects:
    if o.type == "MESH":
        by_name.setdefault(clean_name(o.name), []).append(o)

blob = bytearray()
out, missing = [], []


def align():
    while len(blob) % 4:
        blob.append(0)


for part in parts:
    candidates = by_name.get(part["name"], [])
    scored = sorted(((bounds_error(world_bounds(o), part["bounds"]), o) for o in candidates), key=lambda t: t[0])
    if not scored or scored[0][0] > TOLERANCE:
        missing.append({"id": part["id"], "name": part["name"], "error": scored[0][0] if scored else None})
        continue
    o = scored[0][1]
    o.modifiers.clear()
    weld = o.modifiers.new("w", "WELD")
    weld.merge_threshold = 1e-5
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
    me.calc_loop_triangles()
    mw = TO_Y_UP @ o.matrix_world
    rot = mw.to_3x3()
    nv = len(me.vertices)
    pos = [mw @ v.co for v in me.vertices]
    nrm = [(rot @ v.normal).normalized() for v in me.vertices]
    idx = [i for t in me.loop_triangles for i in t.vertices]
    align()
    p_off = len(blob)
    blob += struct.pack("<%df" % (nv * 3), *[c for p in pos for c in p])
    align()
    n_off = len(blob)
    blob += struct.pack("<%dh" % (nv * 3), *[max(-32767, min(32767, int(round(c * 32767)))) for n in nrm for c in n])
    align()
    i_off = len(blob)
    blob += struct.pack("<%dI" % len(idx), *idx)
    out.append({"id": part["id"], "vertexCount": nv, "indexCount": len(idx),
                "positions": p_off, "normals": n_off, "indices": i_off})
    bpy.data.meshes.remove(me)
align()

raw = bytes(blob)
gz = gzip.compress(raw, 9, mtime=0)
bin_name = f"body-detail-{NAME}.bin"
with open(os.path.join(MODELS, bin_name + ".gz"), "wb") as f:
    f.write(gz)
manifest = {
    "name": NAME,
    "source": "Z-Anatomy (CC BY-SA 4.0), " + os.path.basename(FBX) + ", welded, not decimated",
    "chunk": {"url": f"/models/{bin_name}", "bytes": len(raw), "gzip": f"/models/{bin_name}.gz",
              "gzipBytes": len(gz), "hash": hashlib.sha1(gz).hexdigest()[:10]},
    "triangles": sum(p["indexCount"] for p in out) // 3,
    "parts": out,
    "notMatched": missing,
}
with open(os.path.join(MODELS, f"detail-{NAME}.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(manifest, f, separators=(",", ":"))
print(f"## detail-{NAME}: {len(out)} parts, {manifest['triangles']:,} tris, {len(gz) / 1e6:.2f} MB gzip; "
      f"not matched: {[m['name'] for m in missing]}")
