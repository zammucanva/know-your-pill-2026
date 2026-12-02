import type { AcademySubject, KypYear } from "./types";

type Row = [string, string, string, AcademySubject["kind"], KypYear[], string[], string?];

/**
 * Master subject registry, taken from the project directive. The year layout
 * is KYP's organisational framework, NOT the official NMC phasing. Subarea
 * lists are the directive's starting lists, to be expanded by research.
 */
const rows: Row[] = [
  ["anatomy", "Anatomy", "Anatomy", "subject", [1], ["Gross anatomy", "Regional anatomy", "Systemic anatomy", "Neuroanatomy", "Embryology", "Histology", "Surface anatomy", "Radiological anatomy", "Clinical anatomy", "Applied anatomy", "Surgical anatomy"]],
  ["physiology", "Physiology", "Physiology", "subject", [1], ["General physiology", "Cardiovascular physiology", "Respiratory physiology", "Renal physiology", "Endocrine physiology", "Neurophysiology"]],
  ["biochemistry", "Biochemistry", "Biochemistry", "subject", [1], ["Molecular biology", "Cell biology", "Enzymology", "Carbohydrate metabolism", "Protein metabolism", "Lipid metabolism", "Vitamins", "Minerals", "Clinical enzymology", "Hormonal biochemistry", "Molecular genetics", "Inborn errors of metabolism", "Clinical laboratory interpretation", "Nutrition"]],
  ["community-medicine", "Community Medicine", "Community Medicine", "subject", [1, 2, 3], ["Introduction to community medicine", "Epidemiology", "Biostatistics", "Preventive medicine", "National health programmes"]],
  ["foundation-course", "Foundation Course", "Foundation", "cross-cutting", [1], []],
  ["early-clinical-exposure", "Early Clinical Exposure", "Foundation", "cross-cutting", [1], []],
  ["aetcom", "AETCOM", "Foundation", "cross-cutting", [1, 2, 3, 4], []],
  ["basic-clinical-skills", "Basic clinical skills", "Foundation", "cross-cutting", [1], []],
  ["pathology", "Pathology", "Pathology", "subject", [2], ["General pathology", "Systemic pathology", "Hematopathology", "Histopathology", "Clinical pathology", "Immunopathology"]],
  ["pharmacology", "Pharmacology", "Pharmacology", "subject", [2], ["General pharmacology", "Autonomic pharmacology", "Cardiovascular pharmacology", "CNS pharmacology", "Endocrine pharmacology", "Antimicrobial agents", "Chemotherapy", "Toxicology", "Clinical pharmacology", "Pharmacokinetics", "Pharmacodynamics", "Drug interactions", "Rational prescribing", "Essential medicines", "Indian and international drug nomenclature"]],
  ["microbiology", "Microbiology", "Microbiology", "subject", [2], ["Bacteriology", "Virology", "Mycology", "Parasitology", "Immunology"]],
  ["forensic-medicine-toxicology", "Forensic Medicine and Toxicology", "Forensic Medicine", "subject", [2, 3], ["Medicolegal medicine", "Toxicology"]],
  ["general-medicine", "General Medicine", "Medicine", "subject", [3, 4], []],
  ["cardiology", "Cardiology", "Medicine", "specialty", [3, 4], ["Cardiovascular anatomy", "Cardiovascular physiology", "Cardiovascular pathology", "Cardiovascular pharmacology", "ECG interpretation", "Echocardiography", "Heart failure", "Ischemic heart disease", "Acute coronary syndromes", "Arrhythmias", "Valvular heart diseases", "Congenital heart diseases", "Cardiomyopathies", "Hypertension", "Pericardial diseases", "Vascular diseases", "Cardiac emergencies", "Cardiac investigations", "Cardiac medications", "Cardiac procedures"], "general-medicine"],
  ["general-surgery", "General Surgery", "Surgery", "subject", [3, 4], []],
  ["paediatrics", "Paediatrics", "Paediatrics", "subject", [3, 4], ["Growth and development", "Neonatology", "Pediatric nutrition", "Pediatric infectious diseases", "Pediatric cardiology", "Pediatric neurology", "Pediatric respiratory medicine", "Pediatric gastroenterology", "Pediatric nephrology", "Pediatric endocrinology", "Pediatric hematology", "Pediatric oncology", "Pediatric emergencies", "Immunization", "Developmental disorders", "Congenital conditions"]],
  ["obstetrics-gynaecology", "Obstetrics and Gynaecology", "Obstetrics and Gynaecology", "subject", [3, 4], []],
  ["ent", "ENT", "ENT", "subject", [3], []],
  ["ophthalmology", "Ophthalmology", "Ophthalmology", "subject", [3], []],
  ["clinical-postings", "Clinical postings", "Clinical", "posting", [3, 4], []],
  ["clinical-electives", "Clinical electives", "Clinical", "posting", [3], []],
  ["psychiatry", "Psychiatry", "Psychiatry", "subject", [4], []],
  ["dermatology-venereology-leprosy", "Dermatology, Venereology and Leprosy", "Dermatology", "subject", [4], []],
  ["orthopaedics", "Orthopaedics", "Orthopaedics", "subject", [4], []],
  ["anaesthesiology", "Anaesthesiology", "Anaesthesiology", "subject", [4], []],
  ["radiodiagnosis", "Radiodiagnosis", "Radiology", "subject", [4], []],
];

export const ACADEMY_SUBJECTS: AcademySubject[] = rows.map(
  ([slug, name, department, kind, kypYears, subareas, parent]) => ({
    id: `subj.${slug}`,
    name,
    department,
    kind,
    kypYears,
    subareas,
    ...(parent ? { parentSubjectId: `subj.${parent}` } : {}),
  }),
);
