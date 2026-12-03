# KYP Cardiology: plan for the external notes package

Date: 2026-12-02. Status: **plan only. Nothing from the package has been imported, published or added to the repo.**

## 1. What the package is
`KYP-CARDIOLOGY-NOTES-TEXT-FILES.zip` (found in the owner's Downloads folder, 212 KB). Counted by hand after extracting it to a scratch folder:
- 25 lesson files across Modules 1, 4, 7, 8, 9 and 10; all 25 carry `status: DRAFT (pending clinical review)` and `sources: [internal-synthesis]`.
- 6 MCQ bank files with 30 questions, 5 case files, one ECG pattern file (the package says 30 patterns; not counted here), 24 module README maps.
- Its own audit, source register and tracker say: no textbook was consulted, nothing is source-verified, nothing is clinically reviewed, and 0 of 24 modules are complete.
- It was produced by another agent from a different brief. Its audit describes the repo as having no cardiology work and as having `data/academy` and `data/mcq` folders; this repo already has the foundation in `src/lib/kyp/cardiology`, and its content is typed TypeScript, not JSON folders.

## 2. Decision: it is source material, not content
Under KYP's rules (`docs/cardiology/KYP_CARDIOLOGY_CONTENT_SCHEMA.md`) a claim needs verified references, and only `published` content is learner visible. The package has none of either, so it enters the repo only as **draft input for review**. It is never rendered, indexed or counted as a course.

## 3. Fit with the existing schema
| Package | KYP schema | Action |
|---|---|---|
| Module numbers 1 to 24 | `cardio.m01` to `cardio.m24` | Same order. Names differ in two places: package "cardiovascular-prevention" vs KYP "preventive-cardiology", package "cardiovascular-pharmacology" vs KYP "cardiac pharmacology and therapeutics". Keep KYP's ids and slugs. |
| Lesson front matter (`module`, `chapter`, `topic`, `learning_modes`, `status`) | `ClaimBlock`, `CardioClaim`, review status | `pg` and `specialist` modes do not exist in KYP (modes are mbbs, neet-pg, usmle, resident, patient). Map `pg` to `resident`; `specialist` has no target (open decision). |
| Prose paragraphs | Claims need `referenceIds` | Each treatment, diagnostic-criterion and emergency statement needs a verified reference before it can be a claim. |
| MCQs with answer, explanation, why-others-wrong | `CardioQuestion` | Closest match; difficulty scale and the free-text `Ref:` lines need mapping. Answers need review. |
| Cases | clinical case type (not yet built) | Wait for the case schema. |
| ECG patterns | ECG Lab review records | Do not feed the simulator; patterns are text only. |

## 4. Specific risks found
- **Dose and threshold statements.** About 10 lines in the lessons state doses or time thresholds (for example fibrinolytic and antiplatelet loading doses, door-to-needle targets). They are unreferenced. They must be checked against current guidelines before use; none may reach Patient mode.
- **Guideline claims.** The text names ESC, ACC/AHA and similar frameworks without citing a document or edition.
- **Indian-context statements** (for example streptokinase availability, PCI access) are plausible but unreferenced.
- **Mode wording** ("NEET PG layer", "USMLE layer") must not imply real exam content.

## 5. Staged plan
1. **Hold the package outside the repo** (it stays in Downloads). Record it here as a candidate source, with its limits.
2. **Verify references first** (cardiology reference library, T-04). Without verified references no lesson can become a source-checked claim.
3. **Pilot one lesson.** Pick Lesson 9.4 (STEMI) or Module 1 anatomy. A person checks every claim against a verified source; only then is it converted to typed claims with `source-checked` status.
4. **Convert with a script, not by hand,** once the pilot passes: parse front matter and sections into `CardioClaim` and `ClaimBlock` records with status `draft`, validated by `validateRegistry()`.
5. **Questions** convert last, only after the lessons they test are source-checked.
6. **Review.** A named clinical reviewer approves each unit. Until then nothing is published.

## 6. Decisions needed from the owner
- Which verified sources will be used to check the lessons (the 13 cardiology references are still unverified).
- Who the clinical reviewer is.
- Whether a "specialist" mode is wanted beyond the four professional lenses and Patient mode.
