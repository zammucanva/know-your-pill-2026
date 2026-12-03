import { brainStructureGroups } from "../brain-registry";
import type { CatalogueDefinition, NodeDefinition, Side } from "./types";

/**
 * The brain, as far as the atlas has geometry for it.
 *
 * The brain registry (Brain Mode) is used ONLY as a list of concept ids. It calls itself a navigation
 * grouping, and some of its groups are not anatomical (its thalamus group holds the hypothalamus; its
 * cerebellum group holds the superior parietal lobules, which are parietal cortex, as their position
 * shows). The tree below is curated from standard neuroanatomy instead, and each placement is justified
 * in a `basis` note. Where the registry and anatomy disagree, anatomy wins and the node says so.
 *
 * Body sides: "Left" and "Right" in brain names are the body's, and x is positive on the body's left, so
 * the usual side rules apply (unlike the heart).
 *
 * Latin names are not given for the brain: they have not been checked and none is claimed.
 */

const SOURCE = "Z-Anatomy (CC BY-SA 4.0) via the KYP atlas; hierarchy curated by KYP";
const registry = (groupId: string): string[] =>
  brainStructureGroups.find((g) => g.id === groupId)?.conceptIds ?? [];
const sideOf = (conceptId: string): Side =>
  conceptId.startsWith("ZA-left-") ? "left" : conceptId.startsWith("ZA-right-") ? "right" : "midline";
const onSide = (ids: string[], side: Side) => ids.filter((id) => sideOf(id) === side);

const group = (
  id: string, name: string, parent: string | null, region: string, basis: string, side?: Side
): NodeDefinition => ({ id, name, parent, region, basis, side: side ?? null });

const mesh = (
  conceptId: string, parent: string, classification: string, region: string, basis: string, shell = false
): NodeDefinition => ({ conceptId, parent, side: sideOf(conceptId), classification, region, basis, shell });

const CORTEX_BASIS = "A gyrus or cortical area named for its lobe (standard neuroanatomy); the atlas lists it in the registry's cortex groups.";
const SIDES = ["left", "right"] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

// Cortex by lobe. A concept goes to the lobe its registry group names, except where position and anatomy
// say otherwise (the superior parietal lobules).
const lobeOf = (id: string): string | null => {
  if (/superior-parietal-lobule/.test(id)) return "parietal";
  if (/insula/.test(id)) return "insula";
  if (/cingulate/.test(id)) return "cingulate";
  if (registry("frontal-cortex").includes(id)) return "frontal";
  if (registry("parietal-cortex").includes(id)) return "parietal";
  if (registry("temporal-cortex").includes(id)) return "temporal";
  if (registry("occipital-cortex").includes(id)) return "occipital";
  return null;
};
const LOBES = ["frontal", "parietal", "temporal", "occipital", "insula", "cingulate"] as const;
const cortexIds = [
  ...registry("frontal-cortex"), ...registry("parietal-cortex"), ...registry("temporal-cortex"),
  ...registry("occipital-cortex"), ...registry("other-cortex"), ...registry("cerebellum"),
].filter((id) => lobeOf(id));

const hemispheres: NodeDefinition[] = SIDES.flatMap((side) => [
  group(`group:hemisphere-${side}`, `${cap(side)} cerebral hemisphere`, "group:cerebrum", "Cerebrum", "One half of the cerebrum (standard neuroanatomy). Moves as one block, then its gyri slide out.", side),
  ...LOBES.map((lobe) =>
    group(`group:${lobe}-${side}`, lobe === "insula" ? "Insula" : lobe === "cingulate" ? "Cingulate gyrus" : `${cap(lobe)} lobe`, `group:hemisphere-${side}`, "Cerebral cortex", "Lobe of the cerebral cortex (standard neuroanatomy).", side)
  ),
  ...onSide(cortexIds, side).map((id) => mesh(id, `group:${lobeOf(id)}-${side}`, "Cortical gyrus or area", "Cerebral cortex", CORTEX_BASIS)),
  ...onSide(registry("white-matter"), side).map((id) =>
    mesh(id, `group:hemisphere-${side}`, "White matter", "Cerebral hemisphere", "The white matter core of the hemisphere. It fills the space the cortex wraps around, so it is treated as a shell: it moves with the hemisphere and never slides out.", true)
  ),
]);

const BASAL = "Deep grey matter of the cerebrum (basal nuclei). Combined nuclei that repeat their parts are treated as shells.";
const LIMBIC = "Limbic structure of the temporal region. The registry lists the parahippocampal gyrus here too.";
const deepBySide: NodeDefinition[] = SIDES.flatMap((side) => [
  group(`group:basal-${side}`, `${cap(side)} basal nuclei`, "group:cerebrum", "Deep cerebrum", BASAL, side),
  ...[...onSide(registry("basal-ganglia"), side), `ZA-${side}-caudate-nucleus`].map((id) =>
    mesh(id, `group:basal-${side}`, "Basal nucleus", "Deep cerebrum",
      /lentiform/.test(id)
        ? "The lentiform nucleus is the putamen and the globus pallidus together, so its mesh repeats theirs. Treated as a shell."
        : id.includes("caudate")
          ? "Basal nucleus. The atlas has it, though the Brain Mode registry does not list it."
          : BASAL,
      /lentiform/.test(id))
  ),
  group(`group:limbic-${side}`, `${cap(side)} limbic structures`, "group:cerebrum", "Medial temporal region", LIMBIC, side),
  ...onSide(registry("limbic-system"), side).map((id) => mesh(id, `group:limbic-${side}`, "Limbic structure", "Medial temporal region", LIMBIC)),
]);

const MIDLINE = "Midline fibre system or septum of the forebrain.";
const commissures: NodeDefinition[] = [
  group("group:commissures", "Commissures and septum", "group:cerebrum", "Midline forebrain", MIDLINE, "midline"),
  ...["ZA-corpus-callosum", "ZA-anterior-commissure", "ZA-hippocampal-commissure", "ZA-septum-pellucidum", "ZA-septal-nuclei"].map((id) =>
    mesh(id, "group:commissures", "Midline fibre tract or septum", "Midline forebrain", MIDLINE)
  ),
];

const diencephalon: NodeDefinition[] = [
  group("group:diencephalon", "Diencephalon", "group:brain", "Between the cerebrum and brainstem", "The part of the forebrain around the third ventricle (standard neuroanatomy). It is the anchor the other blocks open around.", "midline"),
  ...[
    ...onSide(registry("thalamus"), "left"), ...onSide(registry("thalamus"), "right"),
  ]
    .filter((id) => !/hypothalamus/.test(id))
    .map((id) => mesh(id, "group:diencephalon", "Thalamic structure", "Diencephalon", "Thalamus and its geniculate bodies (standard neuroanatomy).")),
  ...onSide(registry("hypothalamus"), "left").concat(onSide(registry("hypothalamus"), "right")).map((id) =>
    mesh(id, "group:diencephalon", "Hypothalamic structure", "Diencephalon", "Mamillary body, part of the hypothalamus (standard neuroanatomy).")
  ),
  mesh("ZA-habenula", "group:diencephalon", "Epithalamic structure", "Diencephalon", "The habenula belongs to the epithalamus (standard neuroanatomy); the registry lists it under limbic."),
];

const STEM = "Part of the brainstem (standard neuroanatomy).";
const brainstem: NodeDefinition[] = [
  group("group:brainstem", "Brainstem", "group:brain", "Brainstem", STEM, "midline"),
  group("group:midbrain", "Midbrain", "group:brainstem", "Brainstem", STEM, "midline"),
  ...registry("midbrain").map((id) => mesh(id, "group:midbrain", "Midbrain structure", "Midbrain", STEM)),
  group("group:pons", "Pons", "group:brainstem", "Brainstem", STEM, "midline"),
  ...registry("brainstem").filter((id) => /-pons$/.test(id)).map((id) => mesh(id, "group:pons", "Pons", "Pons", STEM)),
  group("group:medulla", "Medulla oblongata", "group:brainstem", "Brainstem", STEM, "midline"),
  ...registry("brainstem")
    .filter((id) => /medulla-oblongata$|pyramid|olive/.test(id))
    .map((id) => mesh(id, "group:medulla", "Medulla structure", "Medulla oblongata", STEM)),
];

const cerebellum: NodeDefinition[] = [
  group("group:cerebellum", "Cerebellum", "group:brain", "Posterior fossa", "The cerebellum (standard neuroanatomy). Its lobules, vermis parts and peduncles move as one block.", "midline"),
  ...registry("cerebellum")
    .filter((id) => !/superior-parietal-lobule/.test(id))
    .map((id) => mesh(id, "group:cerebellum", "Cerebellar lobule, vermis part or peduncle", "Cerebellum", "Named for the cerebellum in the atlas. The registry's cerebellum group also holds the superior parietal lobules, which are cortex and are placed in the parietal lobe.")),
];

const ventricles: NodeDefinition[] = [
  group("group:ventricles", "Ventricular system", "group:brain", "Inside the brain", "The cerebrospinal fluid spaces and the choroid plexus (standard neuroanatomy).", "midline"),
  ...registry("ventricular-system").map((id) => mesh(id, "group:ventricles", "Ventricle or choroid plexus", "Inside the brain", "Part of the ventricular system (standard neuroanatomy).")),
];

export const BRAIN_CATALOGUE: CatalogueDefinition = {
  id: "brain",
  source: SOURCE,
  notModelled: [
    "Hypothalamus as one structure: its mesh in the atlas is 47 cm tall (a defect in the source model), so it is left out; only the mamillary bodies are shown",
    "Cranial nerves and their nuclei, and the other brainstem nuclei (vestibular, cochlear, salivatory and so on): in the atlas but not part of this dissection yet",
    "Substantia nigra, ventral tegmental area and nucleus accumbens (no mesh in the atlas)",
    "Pituitary and pineal glands (in the atlas under the endocrine system)",
    "Meninges, vessels and cortical layers",
  ],
  nodes: [
    group("group:brain", "Brain", null, "Head, cranial cavity", "Root of the brain catalogue.", "midline"),
    group("group:cerebrum", "Cerebrum", "group:brain", "Cerebrum", "The two hemispheres and the deep structures of the forebrain (standard neuroanatomy).", "midline"),
    ...hemispheres,
    ...deepBySide,
    ...commissures,
    ...diencephalon,
    ...brainstem,
    ...cerebellum,
    ...ventricles,
  ],
};
