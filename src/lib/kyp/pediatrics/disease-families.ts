import type { DiseaseFamily } from "./types";

/**
 * Registry families only. No disease records exist yet. The list is a
 * starting taxonomy, not cross-checked against an authoritative classification.
 */
const rows: [string, string][] = [
  ["neonatal", "Neonatal diseases"],
  ["congenital", "Congenital disorders"],
  ["genetic", "Genetic diseases"],
  ["metabolic", "Metabolic disorders"],
  ["infectious", "Infectious diseases"],
  ["respiratory", "Respiratory disorders"],
  ["cardiac", "Cardiac disorders"],
  ["gastrointestinal", "Gastrointestinal and hepatic disorders"],
  ["renal", "Renal and urinary disorders"],
  ["neurological", "Neurological conditions"],
  ["endocrine", "Endocrine disorders"],
  ["haematological", "Haematological diseases"],
  ["oncological", "Childhood cancers"],
  ["immunological", "Immunological disorders"],
  ["rheumatological", "Rheumatological conditions"],
  ["dermatological", "Dermatological disorders"],
  ["ophthalmological", "Ophthalmological conditions"],
  ["ent", "ENT and hearing conditions"],
  ["developmental", "Developmental disorders"],
  ["behavioural", "Behavioural conditions"],
  ["adolescent", "Adolescent health conditions"],
  ["nutritional", "Nutritional disorders"],
  ["emergency", "Paediatric emergencies"],
  ["rare", "Rare diseases"],
  ["drug-induced", "Drug-induced disorders"],
  ["safeguarding", "Child protection and safeguarding"],
];

export const DISEASE_FAMILIES: DiseaseFamily[] = rows.map(([slug, title]) => ({
  id: `ped.fam.${slug}`,
  title,
}));
