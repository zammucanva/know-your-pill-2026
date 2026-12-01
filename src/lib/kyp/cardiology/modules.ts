import type { CardioModule, ModuleTier } from "./types";

type Row = [number, string, string, ModuleTier, string[], string[]];

/**
 * The 24-module master curriculum. Submodule lists are a starting outline
 * taken from the master plan; they are expandable and make no claim of
 * completeness or of NMC competency coverage.
 */
const rows: Row[] = [
  [1, "anatomy", "Cardiovascular Anatomy", "foundation", ["External anatomy of the heart", "Four chambers", "Cardiac walls and septa", "Cardiac valves", "Coronary circulation", "Great vessels", "Pericardium", "Cardiac conduction anatomy", "Cardiac innervation", "Mediastinal relations", "Venous drainage", "Lymphatic drainage"], []],
  [2, "embryology", "Cardiovascular Embryology", "foundation", ["Primitive heart tube", "Cardiac looping", "Atrial septation", "Ventricular septation", "Outflow tract development", "Aortic arch development", "Fetal circulation", "Transition at birth", "Congenital malformations"], ["cardio.fam.chd"]],
  [3, "histology", "Cardiovascular Histology", "foundation", ["Myocardium", "Endocardium", "Epicardium", "Cardiac muscle cells", "Intercalated discs", "Conduction tissue", "Arteries and veins", "Capillaries", "Vascular wall structure"], []],
  [4, "physiology", "Cardiovascular Physiology", "foundation", ["Cardiac cycle", "Cardiac output", "Stroke volume", "Heart rate", "Preload", "Afterload", "Contractility", "Pressure-volume loops", "Frank-Starling mechanism", "Blood pressure regulation", "Vascular resistance", "Venous return", "Microcirculation", "Autonomic control", "Exercise physiology"], []],
  [5, "biochemistry", "Cardiovascular Biochemistry", "foundation", ["Myocardial energy metabolism", "Fatty acid oxidation", "Glucose metabolism", "Lipoproteins", "Cholesterol metabolism", "Cardiac biomarkers", "Electrolytes", "Oxidative stress", "Myocardial ischaemia biochemistry"], ["cardio.fam.metabolic-endocrine"]],
  [6, "pathology", "Cardiovascular Pathology", "foundation", ["Atherosclerosis", "Thrombosis", "Myocardial infarction", "Myocardial remodelling", "Myocarditis", "Cardiomyopathies", "Valvular pathology", "Vascular pathology", "Endocarditis", "Cardiac tumours"], ["cardio.fam.tumour"]],
  [7, "clinical-cardiology", "Clinical Cardiology", "clinical", ["Cardiovascular history", "Chest pain", "Dyspnoea", "Palpitations", "Syncope", "Oedema", "Cyanosis", "Peripheral pulses", "Jugular venous pressure", "Precordial examination", "Cardiac auscultation", "Heart sounds and murmurs"], []],
  [8, "ecg-electrophysiology", "ECG and Electrophysiology", "clinical", ["ECG fundamentals", "Lead systems", "Waves and intervals", "Axis determination", "Rhythm analysis", "Arrhythmias", "Conduction abnormalities", "Ischaemic changes", "ECG in electrolyte disorders", "Advanced ECG interpretation"], []],
  [9, "ischaemic-heart-disease", "Ischaemic Heart Disease", "clinical", ["Coronary artery disease", "Stable angina", "Unstable angina", "Vasospastic angina", "Microvascular angina", "Acute coronary syndrome", "STEMI", "NSTEMI", "Silent ischaemia", "MINOCA", "Coronary anomalies", "Spontaneous coronary artery dissection"], ["cardio.fam.ihd"]],
  [10, "heart-failure", "Heart Failure", "clinical", ["Acute heart failure", "Chronic heart failure", "HFrEF", "HFmrEF", "HFpEF", "Right-sided heart failure", "Left-sided heart failure", "Biventricular failure", "High-output failure", "Pulmonary oedema", "Cardiogenic shock", "Cardiorenal syndrome"], ["cardio.fam.hf"]],
  [11, "hypertension", "Hypertension", "clinical", ["Essential hypertension", "Secondary hypertension", "Resistant hypertension", "Hypertensive emergencies", "Hypertensive heart disease", "Renovascular hypertension", "Primary aldosteronism", "Pheochromocytoma-related hypertension", "Other secondary causes"], ["cardio.fam.htn"]],
  [12, "valvular-heart-disease", "Valvular Heart Disease", "clinical", ["Aortic stenosis", "Aortic regurgitation", "Mitral stenosis", "Mitral regurgitation", "Mitral valve prolapse", "Tricuspid disorders", "Pulmonary valve disorders", "Bicuspid aortic valve", "Rheumatic valve disease", "Prosthetic valve disorders"], ["cardio.fam.valve"]],
  [13, "cardiomyopathies", "Cardiomyopathies", "clinical", ["Dilated cardiomyopathy", "Hypertrophic cardiomyopathy", "Restrictive cardiomyopathy", "Arrhythmogenic cardiomyopathy", "Takotsubo syndrome", "Peripartum cardiomyopathy", "Infiltrative cardiomyopathies", "Genetic cardiomyopathies", "Metabolic and toxic cardiomyopathies"], ["cardio.fam.cmp"]],
  [14, "arrhythmias", "Arrhythmias", "clinical", ["Sinus node disorders", "Atrial fibrillation", "Atrial flutter", "Supraventricular tachycardia", "AV nodal re-entry", "AV re-entry", "Wolff-Parkinson-White syndrome", "Ventricular tachycardia", "Ventricular fibrillation", "Torsades de pointes", "Long QT syndrome", "Brugada syndrome", "Heart blocks", "Bundle branch blocks", "Sudden cardiac death"], ["cardio.fam.arrhythmia"]],
  [15, "congenital-heart-disease", "Congenital Heart Disease", "clinical", ["ASD", "VSD", "PDA", "Tetralogy of Fallot", "Transposition of great arteries", "Truncus arteriosus", "TAPVC", "Coarctation of aorta", "Pulmonary atresia", "Tricuspid atresia", "Ebstein anomaly", "Hypoplastic left heart syndrome", "AV septal defects", "Double outlet right ventricle", "Eisenmenger syndrome", "Other congenital conditions"], ["cardio.fam.chd", "cardio.fam.paediatric"]],
  [16, "pericardial-disease", "Pericardial Disease", "clinical", ["Acute pericarditis", "Recurrent pericarditis", "Chronic pericarditis", "Pericardial effusion", "Cardiac tamponade", "Constrictive pericarditis", "Effusive-constrictive pericarditis", "Pericardial tumours and cysts"], ["cardio.fam.pericardial"]],
  [17, "myocardial-endocardial-disease", "Myocardial and Endocardial Disease", "clinical", ["Myocarditis", "Infective endocarditis", "Rheumatic fever", "Rheumatic heart disease", "Non-infectious endocardial disorders", "Autoimmune cardiac disease", "Systemic inflammatory cardiac disease"], ["cardio.fam.infl-inf", "cardio.fam.systemic"]],
  [18, "pulmonary-vascular-disease", "Pulmonary Vascular Disease", "clinical", ["Pulmonary hypertension", "Pulmonary arterial hypertension", "Pulmonary embolism", "Chronic thromboembolic pulmonary hypertension", "Cor pulmonale", "Pulmonary vascular remodelling"], ["cardio.fam.pulm-vasc"]],
  [19, "aortic-peripheral-vascular", "Aortic and Peripheral Vascular Disease", "clinical", ["Aortic aneurysms", "Aortic dissection", "Intramural haematoma", "Penetrating aortic ulcer", "Peripheral arterial disease", "Acute limb ischaemia", "Chronic limb-threatening ischaemia", "Raynaud phenomenon", "Thromboangiitis obliterans", "Takayasu arteritis", "Giant cell arteritis", "Fibromuscular dysplasia", "Venous thromboembolism"], ["cardio.fam.aortic-vascular"]],
  [20, "preventive-cardiology", "Preventive Cardiology", "clinical", ["Dyslipidaemia", "Familial hypercholesterolaemia", "Cardiovascular risk assessment", "Smoking-related cardiovascular disease", "Diabetes-related cardiovascular disease", "Obesity and cardiovascular disease", "Lifestyle interventions", "Primary and secondary prevention"], ["cardio.fam.metabolic-endocrine"]],
  [21, "cardiovascular-emergencies", "Cardiovascular Emergencies", "advanced", ["Cardiac arrest", "Acute coronary syndrome", "Cardiogenic shock", "Acute pulmonary oedema", "Hypertensive emergencies", "Aortic emergencies", "Life-threatening arrhythmias", "Cardiac tamponade", "Acute heart failure"], []],
  [22, "diagnostics-imaging", "Cardiac Diagnostics and Imaging", "advanced", ["ECG", "Echocardiography", "Doppler", "Stress testing", "Holter monitoring", "Ambulatory blood pressure monitoring", "Coronary angiography", "Cardiac CT", "Cardiac MRI", "Nuclear cardiac imaging", "Haemodynamic studies", "Cardiac biomarkers"], []],
  [23, "pharmacology-therapeutics", "Cardiac Pharmacology and Therapeutics", "advanced", ["Antihypertensives", "ACE inhibitors", "ARBs", "ARNI", "Beta-blockers", "Calcium channel blockers", "Diuretics", "Antianginals", "Antiplatelets", "Anticoagulants", "Thrombolytics", "Antiarrhythmics", "Statins", "Other lipid-lowering drugs", "Heart failure drugs", "Pulmonary hypertension drugs", "Drugs used in emergencies"], ["cardio.fam.drug-induced"]],
  [24, "special-populations", "Special Populations and Subspecialties", "advanced", ["Paediatric cardiology", "Geriatric cardiology", "Pregnancy and cardiovascular disease", "Cardio-oncology", "Sports cardiology", "Perioperative cardiovascular medicine", "Cardiac rehabilitation", "Cardiac transplantation", "Mechanical circulatory support", "Advanced heart failure", "Preventive and precision cardiology"], ["cardio.fam.pregnancy", "cardio.fam.paediatric", "cardio.fam.systemic"]],
];

export const CARDIO_MODULES: CardioModule[] = rows.map(
  ([number, slug, title, tier, submodules, diseaseFamilyIds]) => ({
    id: `cardio.m${String(number).padStart(2, "0")}`,
    number,
    slug,
    title,
    tier,
    submodules,
    diseaseFamilyIds,
  }),
);

export function getCardioModule(idOrSlug: string): CardioModule | undefined {
  return CARDIO_MODULES.find((m) => m.id === idOrSlug || m.slug === idOrSlug);
}
