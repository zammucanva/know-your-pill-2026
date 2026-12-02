import type { DiseaseFamily } from "./types";

/**
 * The 17 initial disease families from the master plan.
 * This is a FAMILY list, not a disease list: the registry of individual
 * diseases is empty until authored and audited.
 */
export const DISEASE_FAMILIES: DiseaseFamily[] = [
  { id: "cardio.fam.ihd", number: 1, name: "Ischaemic heart disease", moduleIds: ["cardio.m09", "cardio.m21"] },
  { id: "cardio.fam.hf", number: 2, name: "Heart failure", moduleIds: ["cardio.m10"] },
  { id: "cardio.fam.valve", number: 3, name: "Valvular disorders", moduleIds: ["cardio.m12"] },
  { id: "cardio.fam.arrhythmia", number: 4, name: "Arrhythmias", moduleIds: ["cardio.m08", "cardio.m14"] },
  { id: "cardio.fam.cmp", number: 5, name: "Cardiomyopathies", moduleIds: ["cardio.m13"] },
  { id: "cardio.fam.pericardial", number: 6, name: "Pericardial disease", moduleIds: ["cardio.m16"] },
  { id: "cardio.fam.chd", number: 7, name: "Congenital heart disease", moduleIds: ["cardio.m15", "cardio.m02"] },
  { id: "cardio.fam.aortic-vascular", number: 8, name: "Aortic and vascular disease", moduleIds: ["cardio.m19"] },
  { id: "cardio.fam.htn", number: 9, name: "Hypertensive disorders", moduleIds: ["cardio.m11"] },
  { id: "cardio.fam.infl-inf", number: 10, name: "Infectious and inflammatory cardiac disease", moduleIds: ["cardio.m17"] },
  { id: "cardio.fam.tumour", number: 11, name: "Cardiac tumours and masses", moduleIds: ["cardio.m06"] },
  { id: "cardio.fam.pulm-vasc", number: 12, name: "Pulmonary vascular disorders", moduleIds: ["cardio.m18"] },
  { id: "cardio.fam.systemic", number: 13, name: "Systemic diseases affecting the heart", moduleIds: ["cardio.m17", "cardio.m24"] },
  { id: "cardio.fam.pregnancy", number: 14, name: "Pregnancy-associated cardiovascular conditions", moduleIds: ["cardio.m24"] },
  { id: "cardio.fam.paediatric", number: 15, name: "Paediatric cardiovascular disorders", moduleIds: ["cardio.m15", "cardio.m24"] },
  { id: "cardio.fam.drug-induced", number: 16, name: "Drug-induced cardiovascular conditions", moduleIds: ["cardio.m23", "cardio.m24"] },
  { id: "cardio.fam.metabolic-endocrine", number: 17, name: "Metabolic and endocrine cardiovascular conditions", moduleIds: ["cardio.m20", "cardio.m05"] },
];
