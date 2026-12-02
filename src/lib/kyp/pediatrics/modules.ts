import type { ModuleSection, PedModule } from "./types";

type Row = [number, string, string, ModuleSection, string[], string[], string[]];

/**
 * The 24-module master curriculum. Topic lists are a starting outline taken
 * from the project brief. They make no claim of completeness and no claim of
 * NMC competency coverage (no competency codes have been retrieved).
 * Cross-links are plain string IDs into other specialties and are not resolved.
 * IDs ending ".pending" mark a specialty whose registry does not exist yet.
 */
const rows: Row[] = [
  [1, "introduction", "Introduction to Paediatrics", "foundations", ["Scope of paediatrics", "Age classifications", "History-taking", "Physical examination", "Vital signs", "Clinical documentation", "Assessment principles"], [], []],
  [2, "growth-development", "Growth and Development", "foundations", ["Normal growth", "Growth velocity", "Growth charts", "Developmental milestones", "Developmental screening", "Developmental delay", "Regression", "Failure to thrive", "Short stature"], [], ["ped.fam.developmental"]],
  [3, "nutrition", "Paediatric Nutrition", "foundations", ["Breastfeeding", "Complementary feeding", "Nutritional requirements", "Severe acute malnutrition", "Moderate acute malnutrition", "Childhood obesity", "Vitamin and mineral deficiencies", "Nutritional rehabilitation"], [], ["ped.fam.nutritional"]],
  [4, "neonatology", "Neonatology", "foundations", ["Neonatal transition", "Newborn examination", "Newborn resuscitation", "Gestational age assessment", "Prematurity", "Neonatal jaundice", "Neonatal sepsis", "Neonatal respiratory disorders", "Necrotising enterocolitis", "Neonatal seizures and encephalopathy", "Congenital infections", "NICU principles"], [], ["ped.fam.neonatal"]],
  [5, "immunisation-preventive", "Immunisation and Preventive Paediatrics", "foundations", ["Immunological foundations", "Vaccine types and mechanisms", "National Immunisation Schedule", "Universal Immunisation Programme", "IAP recommendations", "Cold chain", "Adverse events following immunisation", "Catch-up immunisation", "Well-child visits"], [], ["ped.fam.infectious"]],
  [6, "respiratory", "Paediatric Respiratory Medicine", "systems", ["Respiratory anatomy and physiology", "Bronchiolitis", "Pneumonia", "Asthma", "Croup", "Pertussis", "Tuberculosis", "Cystic fibrosis", "Respiratory failure", "Foreign body aspiration"], [], ["ped.fam.respiratory"]],
  [7, "cardiology", "Paediatric Cardiology", "systems", ["Fetal and neonatal circulation", "Congenital heart disease", "Heart failure", "Cardiomyopathies", "Arrhythmias", "Rheumatic heart disease", "Kawasaki disease", "Hypertension", "Myocarditis and endocarditis"], ["cardio.m15", "cardio.fam.paediatric"], ["ped.fam.cardiac"]],
  [8, "gastroenterology-hepatology", "Paediatric Gastroenterology and Hepatology", "systems", ["Reflux and vomiting", "Acute gastroenteritis", "Persistent diarrhoea", "Constipation", "Malabsorption and coeliac disease", "Inflammatory bowel disease", "Hirschsprung disease", "Intussusception", "Pyloric stenosis", "Biliary atresia", "Liver failure and chronic liver disease", "Wilson disease", "Pancreatitis"], [], ["ped.fam.gastrointestinal"]],
  [9, "nephrology", "Paediatric Nephrology", "systems", ["Renal physiology", "Urinary tract infection", "Vesicoureteral reflux", "Nephrotic syndrome", "Glomerulonephritis", "Acute kidney injury", "Chronic kidney disease", "CAKUT", "Tubular disorders", "Electrolyte and acid-base disorders", "Haemolytic uraemic syndrome"], [], ["ped.fam.renal"]],
  [10, "neurology", "Paediatric Neurology", "systems", ["Nervous system development", "Neurological examination", "Cerebral palsy", "Epilepsy", "Febrile seizures", "Status epilepticus", "Meningitis and encephalitis", "Hydrocephalus", "Neural tube defects", "Neuromuscular disorders", "Guillain-Barre syndrome", "Headache", "Neurocutaneous syndromes"], [], ["ped.fam.neurological"]],
  [11, "endocrinology", "Paediatric Endocrinology", "systems", ["Growth hormone disorders", "Type 1 diabetes and DKA", "Hypoglycaemia", "Thyroid disorders", "Congenital adrenal hyperplasia", "Puberty disorders", "Disorders of sex development", "Calcium, phosphate and rickets"], [], ["ped.fam.endocrine"]],
  [12, "haematology", "Paediatric Haematology", "systems", ["Haematopoiesis", "Iron deficiency anaemia", "Megaloblastic anaemia", "Haemolytic anaemias", "Sickle cell disease", "Thalassaemia", "Aplastic anaemia", "G6PD deficiency", "Haemophilia and von Willebrand disease", "Immune thrombocytopenia", "Bone marrow failure"], [], ["ped.fam.haematological"]],
  [13, "oncology", "Paediatric Oncology", "systems", ["Childhood cancer epidemiology", "Leukaemias", "Lymphomas", "Neuroblastoma", "Wilms tumour", "Retinoblastoma", "Bone and soft tissue sarcomas", "Brain tumours", "Tumour lysis syndrome", "Oncological emergencies", "Survivorship"], [], ["ped.fam.oncological"]],
  [14, "infectious-diseases", "Paediatric Infectious Diseases", "systems", ["Fever in children", "Neonatal infections", "Sepsis and septic shock", "Tuberculosis", "Malaria", "Dengue", "Typhoid", "Vaccine-preventable diseases", "HIV in children", "TORCH infections", "Antimicrobial principles and resistance"], ["micro.pending"], ["ped.fam.infectious"]],
  [15, "rheumatology-immunology", "Paediatric Rheumatology and Immunology", "systems", ["Juvenile idiopathic arthritis", "Systemic lupus erythematosus", "Juvenile dermatomyositis", "Vasculitis", "Periodic fever and autoinflammatory disorders", "Primary immunodeficiencies", "Immunological investigations"], [], ["ped.fam.rheumatological", "ped.fam.immunological"]],
  [16, "dermatology", "Paediatric Dermatology", "systems", ["Atopic and contact dermatitis", "Impetigo and cellulitis", "Scabies", "Tinea", "Viral exanthems", "Drug eruptions", "Urticaria and angioedema", "Genetic skin disorders", "Vascular birthmarks"], [], ["ped.fam.dermatological"]],
  [17, "ophthalmology", "Paediatric Ophthalmology", "systems", ["Ocular development", "Congenital cataract and glaucoma", "Strabismus and amblyopia", "Retinopathy of prematurity", "Retinoblastoma", "Refractive errors", "Ocular infections and trauma"], [], ["ped.fam.ophthalmological"]],
  [18, "ent-audiology", "Paediatric ENT and Audiology", "systems", ["Congenital hearing disorders", "Hearing screening", "Otitis media and externa", "Tonsillitis and adenoids", "Sinusitis and epistaxis", "Airway obstruction", "Foreign bodies", "Speech and hearing disorders"], [], ["ped.fam.ent"]],
  [19, "developmental-behavioural", "Developmental and Behavioural Paediatrics", "special", ["Autism spectrum disorder", "ADHD", "Intellectual disability", "Learning disorders", "Speech and language disorders", "Behavioural problems", "Sleep and feeding disorders", "Elimination disorders", "Early intervention"], ["psych.pending"], ["ped.fam.developmental", "ped.fam.behavioural"]],
  [20, "adolescent-medicine", "Adolescent Medicine", "special", ["Puberty and adolescent growth", "Menstrual health", "Adolescent mental health", "Substance use", "Eating disorders", "Confidentiality and consent", "Transition to adult care"], [], ["ped.fam.adolescent"]],
  [21, "genetics-metabolic", "Genetics and Metabolic Medicine", "special", ["Inheritance patterns", "Chromosomal abnormalities", "Down, Turner, Klinefelter and fragile X syndromes", "Inborn errors of metabolism", "Newborn screening", "Genetic counselling"], ["biochem.pending"], ["ped.fam.genetic", "ped.fam.metabolic"]],
  [22, "emergency-intensive-care", "Paediatric Emergencies and Intensive Care", "special", ["Emergency assessment", "Basic and advanced life support concepts", "Respiratory failure", "Shock and sepsis", "Status epilepticus", "Anaphylaxis", "Diabetic ketoacidosis", "Severe dehydration", "Poisoning, trauma and burns", "Mechanical ventilation concepts"], [], ["ped.fam.emergency"]],
  [23, "pharmacology", "Paediatric Pharmacology", "special", ["Developmental pharmacology", "Neonatal and paediatric pharmacokinetics", "Weight and body-surface-area dosing", "Maximum dose limits", "Renal and hepatic considerations", "Adverse drug reactions", "Medication errors", "Off-label use", "Emergency and neonatal medications"], ["pharm.pending"], ["ped.fam.drug-induced"]],
  [24, "preventive-social-community", "Preventive, Social and Community Paediatrics", "special", ["Child health indicators", "Indian child health programmes", "School health", "Growth monitoring", "Child abuse and neglect", "Safeguarding", "Child rights", "Social determinants", "Disability and rehabilitation", "Palliative care"], ["community.pending"], ["ped.fam.safeguarding", "ped.fam.nutritional"]],
];

export const PED_MODULES: PedModule[] = rows.map(
  ([number, slug, title, section, topics, crossLinks, diseaseFamilyIds]) => ({
    id: `ped.m${String(number).padStart(2, "0")}`,
    number,
    slug,
    title,
    section,
    topics,
    crossLinks,
    diseaseFamilyIds,
  }),
);
