# KYP Cardiology: content schemas

Implemented as TypeScript types in `src/lib/kyp/cardiology/types.ts` (types only; runtime validators are a Phase 2 task). Illustrative content below describes structure, not clinical facts.

## Shared rules
- Ids: `cardio.*`, lowercase, dot-separated, permanent (`CARDIO_ID_PATTERN`).
- Every record has `status: ReviewStatus` (draft, ai-generated, source-checked, medically-reviewed, approved, published, needs-revision, archived). Only `published` is learner-visible.
- Prose is original KYP wording. No copied textbook passages, proprietary diagrams or question banks.
- Modes: `mbbs | neet-pg | usmle | resident | patient`. A block lists the modes it may appear in; Patient is opt-in per block.

## Topic page
Overview, objectives, definitions, foundations, mechanisms, detailed explanation, clinical relevance, visuals, related topics, applications, summary, references, assessments. Sections are included only when they have content.

## Disease page
`DiseaseRecord`: definition plus optional sections (epidemiology, aetiology, risk factors, pathophysiology, anatomy, clinical features, investigations, diagnostic criteria, differential, severity, management, complications, prognosis, prevention), related diseases, drugs, procedures, assets, cases, questions, references. Pharmacological, non-pharmacological and interventional management are separate claim blocks under `management`.

## Drug page
Reuses the existing drug registry schema (`src/lib/kyp/data/drugs`). Cardiology adds only a link layer (`DrugRef`) and a class taxonomy. Fields required by the brief (mechanism, target, PK/PD, indications, contraindications, adverse effects, interactions, monitoring, renal/hepatic and special populations, guideline links, patient explanation) already exist or are added to the shared registry. **No dosing is written without a cited source.**

## Clinical case
Presentation, history, examination, available investigations, initial differential, reasoning, final diagnosis, management considerations, complications, objectives, questions, explanation. Cases are synthetic or de-identified, flagged `synthetic: true`, and follow the Resident staged-reveal pattern from the four-mode layer.

## Investigation page
Purpose, principles, indications, contraindications, preparation, procedure, normal findings, abnormal findings, interpretation, limitations, clinical relevance, example cases, references.

## Question
`CardioQuestion`: id, type (12 types incl. SBA, vignette, ECG, image, viva, flashcard), stem, options with per-option rationale, correct keys, explanation, difficulty 1 to 5, objective, module, topic, modes, references, status, `origin: "original"`.

## Validation rules to implement
1. id pattern and uniqueness across registries.
2. Every referenced id (family, module, reference, asset, drug) resolves.
3. `treatment` and `emergency` claims have at least one reference.
4. `published` records need a matching approved review record.
5. SBA questions have one correct key present in options.
6. Patient-mode blocks carry no dosing and include a seek-help pointer (reuse the repo's patient-content-safety checks).
