# KYP Cardiology: curriculum

Source of truth in code: `src/lib/kyp/cardiology/modules.ts` (tested: 24 modules, 6 foundation, 14 clinical, 4 advanced).

| # | Module | Tier |
|---|---|---|
| 01 | Cardiovascular Anatomy | Foundation |
| 02 | Cardiovascular Embryology | Foundation |
| 03 | Cardiovascular Histology | Foundation |
| 04 | Cardiovascular Physiology | Foundation |
| 05 | Cardiovascular Biochemistry | Foundation |
| 06 | Cardiovascular Pathology | Foundation |
| 07 | Clinical Cardiology | Clinical |
| 08 | ECG and Electrophysiology | Clinical |
| 09 | Ischaemic Heart Disease | Clinical |
| 10 | Heart Failure | Clinical |
| 11 | Hypertension | Clinical |
| 12 | Valvular Heart Disease | Clinical |
| 13 | Cardiomyopathies | Clinical |
| 14 | Arrhythmias | Clinical |
| 15 | Congenital Heart Disease | Clinical |
| 16 | Pericardial Disease | Clinical |
| 17 | Myocardial and Endocardial Disease | Clinical |
| 18 | Pulmonary Vascular Disease | Clinical |
| 19 | Aortic and Peripheral Vascular Disease | Clinical |
| 20 | Preventive Cardiology | Clinical |
| 21 | Cardiovascular Emergencies | Advanced |
| 22 | Cardiac Diagnostics and Imaging | Advanced |
| 23 | Cardiac Pharmacology and Therapeutics | Advanced |
| 24 | Special Populations and Subspecialties | Advanced |

Submodule outlines come from the master plan and are expandable. Modules 08, 21 and 22 deliberately overlap (ECG, emergencies, diagnostics); the overlap is resolved by cross-links, not duplicated text.

## NMC mapping strategy
Principal reference named by the project: NMC revised CBME curriculum dated 12 September 2024.

**Status: not yet verified.** The official document has not been retrieved in this work, so **no competency code is recorded anywhere**. The `CompetencyMapping` type requires `code: string | null` and `documentVerified: boolean`; `null` means unverified.

Process:
1. Obtain the official NMC document(s) and record the URL, date and retrieval date in the reference library.
2. Extract competency code, description, domain (K/S/A/C), proficiency level, teaching and assessment methods by reading the document, never from memory.
3. Map each topic to zero or more competencies. Topics with none are marked `beyondUndergraduate: true`; advanced material is never presented as an NMC requirement.
4. Add international mappings (USMLE content outline, ESC/ACC curricula) as separate `curriculumSource` values after their documents are verified.
5. A validator fails any mapping with `documentVerified: false` and a non-null code.
