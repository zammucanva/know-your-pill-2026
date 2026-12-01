# Anatomy Dissection Studio: audit and proposed plan (Phase A)

Date: 2026-12-02. Nothing in the product was changed to produce this.

## The short answer

- **The skull can be dissected with what we already have.** All 22 skull bones are separate 3D pieces, with left and right separate. The 6 ear ossicles and the hyoid are there too.
- **Substructures of a single bone mostly do not exist.** There is no separate geometry for sutures, foramina or parts of a bone. Step "expand into substructures" is only possible for a few items (sinuses, ethmoid air cells, teeth).
- **354 of the 631 "skeleton" pieces are not bones.** They are muscle attachment patches, with names ending ".el" / ".er". They need to be separated out before any dissection will look right.
- **There is no hierarchy yet.** No part knows its parent. We have to build it.
- **The 100% explode looks crowded by design:** skeleton, nervous system, connective tissue and body surface do not move; most other systems move 4 to 8 cm as one block; only muscles move piece by piece.

## 1. What is in the model today

Hybrid of Z-Anatomy and BodyParts3D 4.0: 3,101 pieces, 2.71 million triangles (phone version 1.26 million), one adult male.

| System | Pieces | Triangles |
|---|---|---|
| Skeletal (includes 354 patches) | 631 | 429,562 |
| Connective | 550 | 104,903 |
| Muscular | 469 | 518,408 |
| Nervous | 450 | 519,258 |
| Arterial | 428 | 299,175 |
| Venous | 230 | 219,472 |
| Lymphatic | 164 | 19,998 |
| Sensory | 45 | 109,348 |
| Digestive | 44 | 208,853 |
| Respiratory | 39 | 150,000 |
| Cardiac | 18 | 47,049 |
| Reproductive (male) | 14 | 17,979 |
| Endocrine | 8 | 5,018 |
| Urinary | 6 | 5,100 |
| Body surface | 5 | 60,362 |

### Defects found

1. 354 muscle attachment patches filed as skeletal (157,278 triangles, 37% of the skeleton). Cause: the export filter in `scripts/anatomy/export_zanatomy.py` drops `.o` / `.i` markers but not `.el` / `.er`.
2. Both lacrimal bones appear twice (Z-Anatomy under skeletal, BodyParts3D under sensory).
3. The liver is drawn twice: one whole mesh plus its 8 segments on top.
4. The ventricle corrections in `kyp-normalization.ts` use old FMA ids that no longer exist in the model, so they do nothing (harmless).
5. FMA ids were lost for Z-Anatomy parts: ids are made from names (`ZA-frontal-bone`). Only the BodyParts3D parts keep FMA ids.
6. Written knowledge covers 20 entries; 11 resolve to a 3D piece.

## 2. Skull inventory

Real geometry, each one a single mesh:

| Group | Bones |
|---|---|
| Neurocranium (8) | Frontal, parietal L+R, temporal L+R, occipital, sphenoid, ethmoid |
| Viscerocranium (14) | Maxilla L+R, zygomatic L+R, nasal L+R, lacrimal L+R, palatine L+R, inferior nasal concha L+R, vomer, mandible |
| Associated (not counted in the 22) | Malleus, incus, stapes (L+R each), hyoid |
| Related pieces | 28 teeth, frontal sinus, sphenoid sinus, 6 ethmoid air cell groups, nasal cartilages |

Missing: third molars, sutures, foramina and bony landmarks as geometry, and parts of individual bones (for example the wings of the sphenoid or the petrous part of the temporal).

Detail is limited: the 22 bones total 39,772 triangles. A nasal bone has 170 and a lacrimal 308, which will look faceted up close. The skull as built from BodyParts3D 4.0 earlier (visible in git history, commit `6b67659`) was far denser. A higher-detail skull should come from a separate file loaded only when the skull is opened.

## 3. Other organs: what is possible

| Organ | State |
|---|---|
| Vertebral column | Excellent: all vertebrae, sacrum, coccyx, discs |
| Muscles | Good: individual pieces |
| Brain | Good: gyri, thalamus, hippocampus, amygdala, caudate, putamen, globus pallidus, red nucleus. No substantia nigra, VTA or nucleus accumbens. Cerebellum coverage needs its own check |
| Lungs | Good: 5 lobes and the bronchial tree |
| Liver | Good: 8 segments (after fixing the double mesh) |
| Heart | Partial: 4 chambers, aortic and pulmonary leaflets, only 3 atrioventricular leaflets, 5 papillary muscles, no chordae |
| Intestines | Partial: no ileum, caecum or rectum; no gallbladder |
| Kidneys | One mesh each: nothing inside to dissect |
| Stomach | One mesh: nothing inside to dissect |
| Female anatomy | None |

Whether the gaps come from Z-Anatomy itself or from our export filter is **not yet known**; that needs the source files.

## 4. Candidate datasets

| Source | What it adds | Licence | Recommendation |
|---|---|---|---|
| Z-Anatomy FBX (`LluisV/Z-Anatomy`, the one we export) | Higher detail than our simplified copy; possibly group structure | CC BY-SA 4.0. Its inner ear and kidney components are non-commercial and stay excluded | **Use first.** About 41 MB for the skeleton file |
| Z-Anatomy Blender template (`Z-Anatomy/Models-of-human-anatomy`, updated recently) | Possibly newer and more complete, with collections. Not inspected | Check `License.txt` before use | Inspect if the FBX falls short |
| BodyParts3D 4.0, official | Skull, heart valve, ileum, rectum, gallbladder pieces; official PART-OF and IS-A tables; FMA ids. No ear ossicles. Meshes are 99% reduced | CC BY 4.0, page updated 2025-02-27. Credit: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International" | **Use for the hierarchy and to fill gaps** |
| BodyParts3D 4.3, community copy (`olivercase/body_parts_3d_api`) | 3,210 full-resolution meshes; its list names mitral and tricuspid leaflets, ileum, rectum. No ossicles found | The repository states **CC BY-SA 2.1 Japan**. Obtained through undocumented viewer addresses; not an official distribution | **Do not use** until DBCLS confirms the licence |
| Allen Human Reference Atlas | Brain nuclei references. No downloadable human meshes confirmed | Non-commercial; commercial redistribution needs written permission | **Do not bundle** |
| HuBMAP Human Reference Atlas | Female and male "united" 3D sets, brain, pancreas (GLB) | **Not verified in this audit.** Our attribution file records the female v1.5 set as CC BY 4.0 | Revisit for female anatomy |

Not verified: mesh quality, left/right completeness and FMA mapping inside any download, because nothing was downloaded.

FMA relationships need hand curation: in BodyParts3D 4.0 the "viscerocranium" concept also contains the eyeballs, and ethmoid and temporal appear in both cranial and facial groups.

Licensing rule for the registry: every piece records its source and licence. Geometry adapted from Z-Anatomy stays CC BY-SA 4.0.

## 5. Proposed architecture

### Hierarchy catalogue

Generated at build time into its own file, from the atlas plus a small hand-curated overlay. Not specific to the skull.

```
node: id, name, latinName?, parentId, childIds, system, region, side,
      kind: "mesh" | "group" | "concept",
      partIds[], source, sourceId, fmaId?, licence, bounds
```

- `concept` nodes are labelled as having no 3D model and cannot be "exploded".
- Positions are baked in body coordinates, so the original transform is "no offset". Reassembly sets every offset to zero and is exact by construction.
- Latin names: no verified source yet.

### Explode engine

- Generalise what muscles already do (a per-piece offset read by the graphics card) to every system. Draw calls stay at one per system.
- Offsets come from a pure function: (expanded nodes, layout) to offsets. Same input, same picture; testable without a browser.
- The skull gets a hand-designed layout (cranial bones around the cranium, face grouped in front, left and right kept on their sides, ossicles and tiny bones pulled out and spaced). Other groups get an automatic layout until designed.
- Tests: zero offset when assembled; no overlapping boxes when fully open; left stays left.
- Isolate, hide, ghost and multi-select are per-piece flags in the existing state texture.
- Picking: extend the existing displaced raycast to all systems. A faster index (`three-mesh-bvh`) may be needed later; it adds a dependency, which touches `package.json` (shared).
- Guide lines only for the open level or the selected piece.
- Rotation is camera orbit around the isolated piece.

### Interface

Left panel: tree plus the existing search. Viewport: breadcrumb, Explode, Reassemble, Isolate, Hide, Ghost. Right panel: name, side, class, parent, children, notes. Phones use the existing drawers.

## 6. Plan, one pull request each

1. **Clean-up (done on branch `fix/anatomy-model-defects`; the sections above describe the model before it).** Move the 354 patches to their own hidden "muscle attachments" layer (nothing deleted), remove duplicate lacrimals and the double liver. Update the "3,101 structures" text.
2. **Catalogue and skull hierarchy**, with tests. No visible change.
3. **Explode engine and skull layout.**
4. **Dissection controls**: isolate, hide, ghost, reassemble.
5. **Validation**: screenshots (assembled, exploded, single bones, left/right), reassembly proof, desktop/tablet/phone, frame rate and memory.
6. Higher-detail skull; then brain, heart, lungs and the rest.

Not measured yet: frame rate, memory, load time.

## 7. Needed from the owner

- A go-ahead to start step 1.
- Later: permission to download the Z-Anatomy source files, and installing Blender (not on this computer) for step 6 and for finding out why some organs are missing.
- Anatomy review by a qualified person of the skull layout, names and notes.
