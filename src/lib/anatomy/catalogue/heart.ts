import type { CatalogueDefinition, NodeDefinition } from "./types";

/**
 * The heart, as far as the atlas has geometry for it.
 *
 * "Left" and "Right" in heart names are the heart's own sides, not the body's: the right ventricle lies
 * toward the body's left. So no heart node has a body side (`side: null`).
 *
 * The four valve groups follow BodyParts3D 4.0, which lists the aortic (FMA7236), pulmonary (FMA7246),
 * tricuspid (FMA7234) and mitral (FMA7235) valves as groups of cusps. The atlas holds only some of their
 * cusps (see `notModelled`), and its cusp names differ from BodyParts3D's, so groups are matched by
 * standard anatomy, not by name. Latin names are Terminologia Anatomica as remembered by the author and
 * have NOT been checked by a qualified reviewer.
 */

const SOURCE = "Z-Anatomy (CC BY-SA 4.0) via the KYP atlas; hierarchy curated by KYP";
const SIDES =
  "Heart-relative: the right ventricle lies toward the body's left, so heart parts carry no body side.";
const HOLDS = "Moves with the chamber that holds it when the heart is opened.";

const chamber = (partName: string, latin: string, region: string): NodeDefinition => ({
  partName,
  latinName: latin,
  parent: "group:heart",
  side: null,
  region,
  classification: "Heart chamber",
  basis: "A chamber of the heart. " + SIDES,
});

const leaflet = (
  partName: string, parent: string, holder: string, latin: string | undefined, region: string
): NodeDefinition => ({
  partName,
  latinName: latin,
  parent,
  side: null,
  residesIn: holder,
  region,
  classification: "Valve leaflet",
  basis: "A cusp of the valve it is listed under (standard anatomy). " + HOLDS,
});

const group = (
  id: string, name: string, parent: string | null, region: string, basis: string, latin?: string
): NodeDefinition => ({ id, name, parent, region, basis, latinName: latin, side: null });

export const HEART_CATALOGUE: CatalogueDefinition = {
  id: "heart",
  source: SOURCE,
  notModelled: [
    "Chordae tendineae",
    "Anterior leaflet of the mitral valve",
    "Anterior leaflet of the tricuspid valve",
    "Most papillary muscles of the left ventricle (the atlas has one)",
    "Great vessels, coronary arteries and veins (they belong to the arterial and venous systems here)",
    "Chamber walls and cavities as separate structures",
    "Conduction system",
  ],
  nodes: [
    group("group:heart", "Heart", null, "Thorax, middle mediastinum", "Root of the heart catalogue.", "Cor"),
    chamber("Right atrium", "Atrium dextrum", "Heart, right border"),
    chamber("Right ventricle", "Ventriculus dexter", "Heart, anterior surface"),
    chamber("Left atrium", "Atrium sinistrum", "Heart, posterior surface"),
    chamber("Left ventricle", "Ventriculus sinister", "Heart, apex and left border"),
    {
      partName: "Coronary sinus",
      latinName: "Sinus coronarius",
      parent: "group:heart",
      side: null,
      region: "Heart, posterior groove",
      classification: "Venous sinus of the heart",
      basis: "Venous channel draining the heart wall into the right atrium; the atlas files it with the heart.",
    },
    group("group:valves", "Heart valves", "group:heart", "Heart", "Grouping of the four valves.", "Valvae cordis"),
    group("group:aortic-valve", "Aortic valve", "group:valves", "Left ventricular outflow", "BodyParts3D 4.0 FMA7236 lists three cusps; standard anatomy.", "Valva aortae"),
    group("group:pulmonary-valve", "Pulmonary valve", "group:valves", "Right ventricular outflow", "BodyParts3D 4.0 FMA7246 lists three cusps; standard anatomy.", "Valva trunci pulmonalis"),
    group("group:tricuspid-valve", "Tricuspid valve (right atrioventricular valve)", "group:valves", "Right atrioventricular orifice", "BodyParts3D 4.0 FMA7234 lists three leaflets; the atlas has two of them.", "Valva atrioventricularis dextra"),
    group("group:mitral-valve", "Mitral valve (left atrioventricular valve)", "group:valves", "Left atrioventricular orifice", "BodyParts3D 4.0 FMA7235 lists the mitral leaflets; the atlas has the posterior one.", "Valva atrioventricularis sinistra"),
    leaflet("Left coronary leaflet", "group:aortic-valve", "ZA-left-ventricle", undefined, "Aortic root"),
    leaflet("Right coronary leaflet", "group:aortic-valve", "ZA-left-ventricle", undefined, "Aortic root"),
    leaflet("Non-coronary leaflet", "group:aortic-valve", "ZA-left-ventricle", undefined, "Aortic root"),
    leaflet("Anterior semilunar leaflet of pulmonary valve", "group:pulmonary-valve", "ZA-right-ventricle", undefined, "Pulmonary root"),
    leaflet("Left semilunar leaflet of pulmonary valve", "group:pulmonary-valve", "ZA-right-ventricle", undefined, "Pulmonary root"),
    leaflet("Right semilunar leaflet of pulmonary valve", "group:pulmonary-valve", "ZA-right-ventricle", undefined, "Pulmonary root"),
    leaflet("Inferior leaflet of right atrioventricular valve", "group:tricuspid-valve", "ZA-right-ventricle", undefined, "Right atrioventricular orifice"),
    leaflet("Septal leaflet of right atrioventricular valve", "group:tricuspid-valve", "ZA-right-ventricle", undefined, "Right atrioventricular orifice"),
    leaflet("Posterior leaflet of left atrioventricular valve", "group:mitral-valve", "ZA-left-ventricle", undefined, "Left atrioventricular orifice"),
    group("group:papillary", "Papillary muscles", "group:heart", "Ventricles", "Muscular projections of the ventricular wall; listed as a group because the atlas models them as separate meshes.", "Musculi papillares"),
    ...(
      [
        ["Anterior papillary muscle of right ventricle", "ZA-right-ventricle"],
        ["Inferior papillary muscle of right ventricle", "ZA-right-ventricle"],
        ["Septal papillary muscle of right ventricle", "ZA-right-ventricle"],
        ["Inferior papillary muscle of left ventricle", "ZA-left-ventricle"],
      ] as const
    ).map(
      ([partName, holder]): NodeDefinition => ({
        partName,
        parent: "group:papillary",
        side: null,
        residesIn: holder,
        region: "Ventricle",
        classification: "Papillary muscle",
        basis: "Projects from the wall of the ventricle named in the part's name. " + HOLDS,
      })
    ),
  ],
};
