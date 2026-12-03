import type { CatalogueDefinition, NodeDefinition, Side } from "./types";

/**
 * The skull, as far as the atlas has geometry for it.
 *
 * Every mesh node names an exact atlas part; nothing here invents a mesh. The tree follows the usual
 * textbook split into 8 cranial and 14 facial bones. It deliberately does NOT use the BodyParts3D 4.0
 * FMA groups: there the ethmoid and temporal bones appear in both the cranial and facial groups and the
 * eyeball parts sit under the facial group, which would put structures in the wrong place.
 *
 * Latin names follow Terminologia Anatomica as remembered by the author and have NOT been checked by a
 * qualified reviewer. Every node is marked `reviewed: false`.
 */

const SOURCE = "Z-Anatomy (CC BY-SA 4.0) via the KYP atlas; hierarchy curated by KYP";
const SPLIT =
  "Standard 8 cranial and 14 facial bone division. Not taken from the BodyParts3D FMA groups, which list " +
  "some bones in both groups.";

interface BoneSpec {
  name: string;
  latin: string;
  side?: Side;
}

const bone = (
  spec: BoneSpec,
  parent: string,
  classification: string,
  region: string,
  basis = SPLIT
): NodeDefinition => ({
  partName: spec.name,
  latinName: spec.latin,
  parent,
  classification,
  region,
  side: spec.side,
  basis,
});

const pair = (name: string, latin: string): [BoneSpec, BoneSpec] => [
  { name: `Left ${name}`, latin, side: "left" },
  { name: `Right ${name}`, latin, side: "right" },
];

const CRANIAL = "Cranial bone (neurocranium)";
const FACIAL = "Facial bone (viscerocranium)";

const cranial: NodeDefinition[] = [
  bone({ name: "Frontal bone", latin: "Os frontale", side: "midline" }, "group:neurocranium", CRANIAL, "Skull, anterior vault"),
  ...pair("parietal bone", "Os parietale").map((s) => bone(s, "group:neurocranium", CRANIAL, "Skull, lateral vault")),
  ...pair("temporal bone", "Os temporale").map((s) => bone(s, "group:neurocranium", CRANIAL, "Skull, lateral base")),
  bone({ name: "Occipital bone", latin: "Os occipitale", side: "midline" }, "group:neurocranium", CRANIAL, "Skull, posterior vault and base"),
  bone({ name: "Sphenoid bone", latin: "Os sphenoidale", side: "midline" }, "group:neurocranium", CRANIAL, "Skull base"),
  bone({ name: "Ethmoid bone", latin: "Os ethmoidale", side: "midline" }, "group:neurocranium", CRANIAL, "Skull base, between the orbits"),
];

const facial: NodeDefinition[] = [
  ...pair("maxilla", "Maxilla").map((s) => bone(s, "group:viscerocranium", FACIAL, "Face, upper jaw")),
  bone({ name: "Mandible", latin: "Mandibula", side: "midline" }, "group:viscerocranium", FACIAL, "Face, lower jaw"),
  ...pair("zygomatic bone", "Os zygomaticum").map((s) => bone(s, "group:viscerocranium", FACIAL, "Face, cheek")),
  ...pair("nasal bone", "Os nasale").map((s) => bone(s, "group:viscerocranium", FACIAL, "Face, bridge of the nose")),
  ...pair("lacrimal bone", "Os lacrimale").map((s) => bone(s, "group:viscerocranium", FACIAL, "Face, medial orbit")),
  ...pair("palatine bone", "Os palatinum").map((s) => bone(s, "group:viscerocranium", FACIAL, "Face, hard palate")),
  ...pair("inferior nasal concha bone", "Concha nasalis inferior").map((s) =>
    bone(s, "group:viscerocranium", FACIAL, "Face, lateral wall of the nasal cavity")
  ),
  bone({ name: "Vomer", latin: "Vomer", side: "midline" }, "group:viscerocranium", FACIAL, "Face, nasal septum"),
];

const CAVITY =
  "Air space inside the parent bone, modelled as its own mesh in the atlas. Placement inside the bone is " +
  "standard anatomy (paranasal sinuses and ethmoid air cells).";

const cavities: NodeDefinition[] = [
  { partName: "Sinus of frontal bone", latinName: "Sinus frontalis", parent: "ZA-frontal-bone", relation: "cavity-of", residesIn: "ZA-frontal-bone", side: "midline", region: "Skull, anterior vault", classification: "Paranasal sinus", basis: CAVITY },
  { partName: "Sinus of sphenoid bone", latinName: "Sinus sphenoidalis", parent: "ZA-sphenoid-bone", relation: "cavity-of", residesIn: "ZA-sphenoid-bone", side: "midline", region: "Skull base", classification: "Paranasal sinus", basis: CAVITY },
  ...(["Left", "Right"] as const).flatMap((side) =>
    (["anterior", "middle", "posterior"] as const).map(
      (part): NodeDefinition => ({
        partName: `${side} ${part} cells of ethmoid bone`,
        latinName: `Cellulae ethmoidales ${part === "anterior" ? "anteriores" : part === "middle" ? "mediae" : "posteriores"}`,
        parent: "ZA-ethmoid-bone",
        relation: "cavity-of",
        residesIn: "ZA-ethmoid-bone",
        side: side === "Left" ? "left" : "right",
        region: "Skull base, between the orbits",
        classification: "Ethmoid air cells",
        basis: CAVITY,
      })
    )
  ),
];

const ASSOCIATED =
  "Not one of the 22 skull bones. Listed under the skull for navigation: it sits in or on the skull and " +
  "moves with the bone that holds it when the skull is opened.";

const ossicles: NodeDefinition[] = (["Left", "Right"] as const).flatMap((side) =>
  (
    [
      ["malleus", "Malleus"],
      ["incus", "Incus"],
      ["stapes", "Stapes"],
    ] as const
  ).map(
    ([name, latin]): NodeDefinition => ({
      partName: `${side} ${name}`,
      latinName: latin,
      parent: "group:ossicles",
      relation: "associated-with",
      residesIn: side === "Left" ? "ZA-left-temporal-bone" : "ZA-right-temporal-bone",
      side: side === "Left" ? "left" : "right",
      region: "Middle ear",
      classification: "Auditory ossicle",
      basis: ASSOCIATED + " The middle ear lies in the temporal bone.",
    })
  )
);

const TOOTH_NAMES = [
  "medial incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar tooth", "second molar tooth",
] as const;

const teeth: NodeDefinition[] = (["Left", "Right"] as const).flatMap((side) =>
  (["upper", "lower"] as const).flatMap((jaw) =>
    TOOTH_NAMES.map(
      (t): NodeDefinition => ({
        partName: `${side} ${jaw} ${t}`,
        parent: `group:teeth-${jaw}`,
        relation: "associated-with",
        residesIn: jaw === "lower" ? "ZA-mandible" : side === "Left" ? "ZA-left-maxilla" : "ZA-right-maxilla",
        side: side === "Left" ? "left" : "right",
        region: jaw === "upper" ? "Upper jaw" : "Lower jaw",
        classification: "Tooth",
        basis: ASSOCIATED + " Teeth are set in the alveolar processes of the maxillae and the mandible.",
      })
    )
  )
);

const hyoid: NodeDefinition = {
  partName: "Hyoid bone",
  latinName: "Os hyoideum",
  parent: "group:associated",
  relation: "associated-with",
  side: "midline",
  region: "Neck, below the mandible",
  classification: "Hyoid bone",
  basis: "Not a skull bone and does not articulate with it; listed under the skull for navigation only.",
};

const group = (
  id: string,
  name: string,
  parent: string | null,
  region: string,
  basis: string,
  relation: NodeDefinition["relation"] = "part-of",
  latinName?: string
): NodeDefinition => ({ id, name, parent, region, basis, relation, latinName });

export const SKULL_CATALOGUE: CatalogueDefinition = {
  id: "skull",
  source: SOURCE,
  notModelled: [
    "Cranial sutures",
    "Foramina, canals and fossae as separate structures",
    "Parts of an individual bone (for example the wings of the sphenoid or the petrous part of the temporal)",
    "Third molars (wisdom teeth)",
    "Maxillary sinuses",
    "Inner ear structures (the atlas leaves out the non-commercial inner ear model)",
  ],
  nodes: [
    group("group:skeleton", "Skeletal system", null, "Whole body", "Root of the skeleton catalogue."),
    group("group:skull", "Skull", "group:skeleton", "Head", "The cranium and face; 22 bones in the standard count.", "part-of", "Cranium"),
    group("group:neurocranium", "Neurocranium", "group:skull", "Skull", SPLIT + " 8 bones.", "part-of", "Neurocranium"),
    group("group:viscerocranium", "Viscerocranium", "group:skull", "Skull", SPLIT + " 14 bones.", "part-of", "Viscerocranium"),
    group("group:associated", "Associated structures", "group:skull", "Skull", ASSOCIATED, "associated-with"),
    group("group:ossicles", "Auditory ossicles", "group:associated", "Middle ear", ASSOCIATED, "associated-with", "Ossicula auditus"),
    group("group:teeth", "Teeth", "group:associated", "Jaws", ASSOCIATED, "associated-with", "Dentes"),
    group("group:teeth-upper", "Upper teeth", "group:teeth", "Upper jaw", ASSOCIATED, "associated-with"),
    group("group:teeth-lower", "Lower teeth", "group:teeth", "Lower jaw", ASSOCIATED, "associated-with"),
    ...cranial,
    ...facial,
    ...cavities,
    ...ossicles,
    ...teeth,
    hyoid,
  ],
};
