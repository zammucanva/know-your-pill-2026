# KYP Cardiology: disease registry

Code: `DISEASE_FAMILIES` (17 families) and `DiseaseRecord` in `src/lib/kyp/cardiology`. **No individual disease records exist yet. Coverage is not claimed to be exhaustive.**

## Families
1 Ischaemic heart disease; 2 Heart failure; 3 Valvular disorders; 4 Arrhythmias; 5 Cardiomyopathies; 6 Pericardial disease; 7 Congenital heart disease; 8 Aortic and vascular disease; 9 Hypertensive disorders; 10 Infectious and inflammatory cardiac disease; 11 Cardiac tumours and masses; 12 Pulmonary vascular disorders; 13 Systemic diseases affecting the heart; 14 Pregnancy-associated conditions; 15 Paediatric disorders; 16 Drug-induced conditions; 17 Metabolic and endocrine conditions.

## Record rules
- Permanent id `cardio.dis.<family>.<slug>`; never reused or renamed. Renames add a synonym.
- `kind` separates diseases, subtypes, syndromes, complications, symptoms, signs and procedures. Symptoms, signs and procedures get their own record kinds, not disease pages.
- Sections are optional; absent sections are omitted, not rendered empty.
- Every clinical block carries `claimIds`; treatment and emergency claims need at least one reference.
- Drugs link by slug to the existing drug registry; a missing drug is recorded with `existsInRegistry: false` and listed as a gap.
- Review `status` defaults to `draft`; only `published` is learner-visible.

## Taxonomy verification
The family list comes from the project brief, not from a verified classification. Before claiming coverage, cross-check against an authoritative taxonomy (for example ICD-11 chapter on circulatory diseases and a major textbook's table of contents), recorded in the reference library.

## Gap-analysis process
1. Build the candidate list per family from at least two authoritative sources.
2. Diff against existing records and the module submodule outlines.
3. Write results to `KYP_CARDIOLOGY_OPEN_ISSUES.md` with source, date and a "missing / unsure / out of scope" decision per item.
4. A test asserts every module submodule that names a disease has a matching record or a recorded gap.
5. Repeat each release; the registry's coverage statement quotes the last audit date.
