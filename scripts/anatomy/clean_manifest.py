"""
Fix known defects in the hybrid atlas manifests. Only the manifest changes; the geometry chunks are untouched.

    python scripts/anatomy/clean_manifest.py          # cleans atlas.json and atlas-lite.json in place

build_atlas.py calls clean() before writing, so a rebuild keeps the fixes. Running it twice changes nothing.

1. Muscle attachment patches (".el" / ".er" / ".e3l" names) were filed as bones. They move to their own
   "attachments" system. Their side comes from where they sit, because some source suffixes are wrong.
2. Both lacrimal bones appeared twice. The BodyParts3D copies (filed under sensory) are dropped.
3. The liver was drawn twice. The whole-liver mesh is dropped and the "Liver" concept now lists its segments.
"""
import json
import os
import re

MODELS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "models")
PATCH = re.compile(r"^(.*)\.e\d*([lr])$", re.I)
SEGMENT = re.compile(r"segment of liver", re.I)
MIDLINE = 0.006  # metres; closer to the midline than this, the source suffix decides the side


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def patch_name(part, match):
    muscle, suffix = match.group(1).strip(), match.group(2).lower()
    x = (part["bounds"][0][0] + part["bounds"][1][0]) / 2
    side = ("Left" if x > 0 else "Right") if abs(x) > MIDLINE else ("Left" if suffix == "l" else "Right")
    return f"{side} {muscle[0].lower()}{muscle[1:]} attachment"


def clean(manifest):
    parts = manifest["parts"]
    bones = {p["name"].lower() for p in parts if p["system"] == "skeletal"}
    segments = [p["id"] for p in parts if SEGMENT.search(p["name"])]

    dropped = {
        p["id"]
        for p in parts
        if (p["system"] == "sensory" and "lacrimal bone" in p["name"].lower() and p["name"].lower() in bones)
        or (p["system"] == "digestive" and p["name"] == "Liver" and segments)
    }

    renamed = {}  # part id -> (concept id, name)
    for p in parts:
        match = PATCH.match(p["name"])
        if p["system"] == "skeletal" and match:
            name = patch_name(p, match)
            p["system"], p["name"], p["conceptId"] = "attachments", name, "ZA-" + slug(name)
            renamed[p["id"]] = (p["conceptId"], name)

    manifest["parts"] = [p for p in parts if p["id"] not in dropped]

    liver_ids = {p["conceptId"] for p in parts if p["id"] in dropped and p["name"] == "Liver"}
    concepts = []
    for c in manifest["concepts"]:
        if c["id"] in liver_ids:
            c["elements"] = segments
        else:
            c["elements"] = [e for e in c["elements"] if e not in dropped and e not in renamed]
        if c["elements"]:
            concepts.append(c)
    new = {}
    for part_id, (concept_id, name) in renamed.items():
        new.setdefault(concept_id, {"id": concept_id, "name": name, "elements": []})["elements"].append(part_id)
    manifest["concepts"] = concepts + list(new.values())

    if dropped:
        manifest["triangles"] = sum(p["indexCount"] for p in manifest["parts"]) // 3
        bp3d = sum(1 for p in manifest["parts"] if p["id"].startswith("FJ"))
        manifest["optimized"]["bodyParts3dParts"] = bp3d
        manifest["optimized"]["zAnatomyParts"] = len(manifest["parts"]) - bp3d
        manifest["scope"] = re.sub(r"[\d,]+ meshes", f"{len(manifest['parts']):,} meshes", manifest["scope"])
    return manifest


def main():
    for file in ("atlas.json", "atlas-lite.json"):
        path = os.path.join(MODELS, file)
        with open(path, encoding="utf-8") as f:
            manifest = json.load(f)
        clean(manifest)
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            json.dump(manifest, f, separators=(",", ":"))
        print(f"{file}: {len(manifest['parts'])} parts, {len(manifest['concepts'])} concepts")


if __name__ == "__main__":
    main()
