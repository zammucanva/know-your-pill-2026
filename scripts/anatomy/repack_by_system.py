"""
Regroup an atlas's geometry chunks so each chunk holds the parts of ONE system.

    python scripts/anatomy/repack_by_system.py --lite     # atlas-lite.json + body-lite-N.bin.gz
    python scripts/anatomy/repack_by_system.py            # atlas.json + body-N.bin.gz

The page downloads only the chunks of the systems on screen (src/lib/anatomy/chunk-plan.ts). When a chunk
mixes systems, showing one of them downloads the others too; after this, it downloads only that system.

Only the packing changes. Every part keeps its place in the manifest's part list (that order sets each
part's per-system index in the renderer), and its bytes are copied unchanged; only its `chunk`,
`positions`, `normals` and `indices` fields are rewritten. The script checks every part's bytes against the
old chunks before it writes anything. Run it after build_atlas.py, which packs by size alone.
"""
import gzip
import hashlib
import json
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
MODELS = os.path.join(ROOT, "public", "models")
LITE = "--lite" in sys.argv[1:]
PREFIX = "body-lite" if LITE else "body"
MANIFEST = os.path.join(MODELS, "atlas-lite.json" if LITE else "atlas.json")
CHUNK_BYTES = 4_200_000  # same cap as build_atlas.py; a large system spans several chunks


def part_bytes(buf, p):
    pos = buf[p["positions"]:p["positions"] + p["vertexCount"] * 12]
    nor = buf[p["normals"]:p["normals"] + p["vertexCount"] * 6]
    idx = buf[p["indices"]:p["indices"] + p["indexCount"] * 4]
    return pos, nor, idx


def main():
    with open(MANIFEST, encoding="utf-8") as f:
        atlas = json.load(f)
    old = []
    for c in atlas["chunks"]:
        with gzip.open(os.path.join(MODELS, os.path.basename(c["gzip"])), "rb") as f:
            raw = f.read()
        assert len(raw) == c["bytes"], f"{c['gzip']} is {len(raw)} bytes, manifest says {c['bytes']}"
        old.append(raw)

    blobs = [part_bytes(old[p["chunk"]], p) for p in atlas["parts"]]

    # Systems in the order they first appear; within a system, parts in manifest order.
    order = []
    for p in atlas["parts"]:
        if p["system"] not in order:
            order.append(p["system"])

    chunks, packed, new_buffers = [], {}, []
    for system in order:
        cur = bytearray()

        def flush():
            nonlocal cur
            if cur:
                new_buffers.append(bytes(cur))
                cur = bytearray()

        for i, p in enumerate(atlas["parts"]):
            if p["system"] != system:
                continue
            pos, nor, idx = blobs[i]
            if cur and len(cur) + len(pos) + len(nor) + len(idx) + 16 > CHUNK_BYTES:
                flush()
            while len(cur) % 4:
                cur.append(0)
            entry = {"chunk": len(new_buffers), "positions": len(cur)}
            cur += pos
            entry["normals"] = len(cur)
            cur += nor
            while len(cur) % 4:
                cur.append(0)
            entry["indices"] = len(cur)
            cur += idx
            packed[i] = entry
        flush()

    # Check before writing: every part's bytes, read back from the new layout, match the old ones.
    for i, p in enumerate(atlas["parts"]):
        q = dict(p, **packed[i])
        assert part_bytes(new_buffers[q["chunk"]], q) == blobs[i], f"part {p['id']} changed"
        systems_in_chunk = {atlas["parts"][j]["system"] for j, e in packed.items() if e["chunk"] == q["chunk"]}
        assert systems_in_chunk == {p["system"]}, f"chunk {q['chunk']} mixes {systems_in_chunk}"

    for i, p in enumerate(atlas["parts"]):
        p.update(packed[i])
    for ci, raw in enumerate(new_buffers):
        name = f"{PREFIX}-{ci}.bin"
        gz = gzip.compress(raw, 9, mtime=0)
        with open(os.path.join(MODELS, name + ".gz"), "wb") as f:
            f.write(gz)
        chunks.append({"url": f"/models/{name}", "bytes": len(raw), "gzip": f"/models/{name}.gz",
                       "gzipBytes": len(gz), "hash": hashlib.sha1(gz).hexdigest()[:10]})
    for f in os.listdir(MODELS):
        m = re.match(rf"{PREFIX}-(\d+)\.bin\.gz$", f)
        if m and int(m.group(1)) >= len(chunks):
            os.remove(os.path.join(MODELS, f))
    atlas["chunks"] = chunks
    with open(MANIFEST, "w", encoding="utf-8", newline="\n") as f:
        json.dump(atlas, f, separators=(",", ":"))
    before = len(old)
    print(f"{os.path.basename(MANIFEST)}: {before} mixed chunks -> {len(chunks)} single-system chunks, "
          f"{sum(c['gzipBytes'] for c in chunks) / 1e6:.1f} MB gzip")


main()
