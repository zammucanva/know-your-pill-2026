# KYP Cardiology: changelog

## 2026-12-02 (T-06, partial)
- Added `/cardiology` (hub: 24 modules in three tiers, 17 disease families, ECG Lab link) and `/cardiology/[module]` (planned topics, disease families, prev/next). Both are `noindex`, labelled "In development", and statically generated; unknown slugs return 404. Not added to the sitemap or main navigation.
- Added `tests/cardiology-routes.test.ts`. Checked in the dev server: both pages render, no console errors, bad slug returns 404.
- Not done: shared subject registry and reuse of the course components; those remain psychiatry-coupled.

## 2026-12-02 (T-04, partial)
- Added `src/lib/kyp/cardiology/references.ts`: 13 candidate sources (8 textbooks, NMC 2024 document, ESC, ACC/AHA, ASE, Indian guidance), all `unverified`, edition and chapter "TO CONFIRM". `referenceVerificationProblems()` blocks marking a record verified while placeholders or dates are missing.
- Added `tests/cardiology-references.test.ts` (4 tests, passing). No citation has been checked against a real source.

## 2026-12-02 (T-03)
- Added `src/lib/kyp/cardiology/validation.ts`: zod schemas for references, claims, disease records, questions, visual assets, competency mappings and review records, plus `validateRegistry()` for cross-record integrity.
- Added `tests/cardiology-validation.test.ts` (11 tests, passing). Validators are not yet applied to any real registry because none exists.

## 2026-12-02
- Added `src/lib/kyp/cardiology/` with schema types, the 24-module catalogue and 17 disease families.
- Added `tests/cardiology-foundation.test.ts` (4 tests, passing; `tsc` reports no errors in cardiology files).
- Added the documentation set in `docs/cardiology/`.
- No routes, UI, database changes, drug entries, disease records, questions or visuals. No content is medically reviewed.

## 2026-12-02: cardiology to medicine links
- Added `src/lib/kyp/cardiology/links.ts`: links derived from the medicine records. A link exists only when a structured field (serious or common side effect, boxed warning, contraindication, monitoring) names a cardiac rhythm or ECG point. The record's own text is kept as evidence. All links are `record` basis and `unreviewed`.
- Rhythm mentions connect to module 14 (Arrhythmias); ECG mentions connect to module 8 (ECG and Electrophysiology).
- Module pages 8 and 14 list the medicines that mention the topic. A medicine page shows "Related in cardiology" only when its own record has such a mention.
- Limits: the wording is "the record mentions", never a claim of risk. Matching is by keyword, so a mention such as tachycardia inside serotonin syndrome also links; the set needs a person's review before the "unreviewed" label is removed. No cardiology lesson text was written.
- `tests/cardiology-links.test.ts` (5 tests).
