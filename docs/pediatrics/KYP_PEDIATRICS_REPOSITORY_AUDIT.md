# KYP Pediatrics: Phase 0 repository audit

Date: 2026-12-02. Branch `content/hide-source-websites` (HEAD `5d43617`). Method: read-only inspection plus `tsc` and test runs. Nothing was opened in a browser. Findings (F) and proposals (P) are kept apart. Nothing here is medically reviewed.

## F1. Existing architecture
- Next.js 16.4 (App Router, `--webpack`), React 19, TypeScript 5, Tailwind 4, Radix, framer-motion, zustand 5, zod 4, Prisma 6 (PostgreSQL), Firebase, bun 1.3.4 (local bun is 1.4.5).
- Two build targets: `standalone` server and a GitHub Pages static export (`GITHUB_PAGES=1`, `trailingSlash`, API routes excluded). Any Pediatrics route must work in the static export. `vercel.json` only pins region `hnd1`.
- **All medical content is typed TypeScript in the repo.** Prisma holds only User, Session, PasswordResetToken, LoginAttempt, Progress, Bookmark, SearchHistory. Learner progress in the UI is localStorage (`lib/kyp/progress`).
- Routes: `/anatomy`, `/compare`, `/dashboard`, `/diseases/[slug]`, `/drugs`, `/drugs/[slug]`, `/ecg-lab`, `/interactions`, `/learn`, `/medicine`, `/psychiatry` (+library, self-test, `[slug]`), `/quiz`, `/study/*`, `/substances/[slug]`, `/synapse-studio`, auth API routes. No `/cardiology` or `/pediatrics` route exists.

## F2. Specialty structure
- Psychiatry is the only complete specialty: 109 courses (`data/psychiatry-courses`), six-lesson journey, 719 MCQs, evidence map. Its routes, loader (`lib/oxford`) and components (`components/psychiatry`) are psychiatry-coupled (group letters A to R, note slugs).
- Disease registry holds 1 record (major depressive disorder), with a psychiatry-flavoured schema (severity scales such as PHQ-9).
- There is no Subject/Specialty abstraction. Cardiology (untracked, branch-local) is the first attempt at a non-psychiatry specialty: 24 modules, 17 disease families, zod validators and a references module, with 12 docs. Its tests pass (see F9). It has no routes, UI or content.
- Existing paediatric content: two psychiatry courses (`paediatric-mood`, `paediatric-ocd-tics`) and their source notes in `download/kyp-notes/`. No general paediatrics content.

## F3. Four-mode system
- `src/lib/kyp/modes`: Patient, MBBS, NEET PG, Resident. One fact source, derived lenses, verbatim copy validated against the registry, review state locked to `pending-clinical-review`. Enabled per medication via `LENS_ENABLED_SLUGS`; sertraline is the vertical slice.
- **No USMLE mode.** The brief requires five modes. Adding one touches shared infrastructure (`specs.ts`, `contracts.ts`, `validate.ts`) so it is an escalation item (same as cardiology D-004).
- The lens is drug-oriented (block kinds such as prescribing-checks, interactions). Disease and topic lenses do not exist.

## F4. Medication data
- 146 files in `data/drugs`, 145 psychiatric monographs. Only a handful are paediatric-relevant (for example stimulants, antiepileptics, propranolol). About 650 lines mention children, but as free text.
- There is **no structured paediatric dosing, age-band applicability, weight basis, maximum dose or formulation model.** Doses appear as prose. A paediatric dosing layer is new work and must extend canonical slugs, never duplicate drugs.
- Evidence layer (`lib/kyp/evidence`: claims, PIL docs, review-record, review-readiness) is reusable for provenance. `ReviewRecord` is empty, so no fact is "approved" anywhere.

## F5. Patient Mode
- `lib/kyp/patient` plus Patient Guides for 12 medicines; the rest use registry patient wording marked as template or review-required. Tests (`patient-content-safety`, `patient-sections`) guard wording. Caregiver and adolescent audiences are not modelled.

## F6. Search and content infrastructure
- Pure engine `lib/kyp/search.ts` over a **generated** index (`search-index-generated.ts`, `psychiatry-search-records.generated.ts`). New content needs a generator step. Entity registry (`lib/kyp/entities`) and knowledge graph (`lib/kyp/knowledge`) exist but are drug-centred.
- Content lock (`scripts/content-lock.ts`, baseline JSON) protects locked data files, so new content belongs outside `data/` until deliberately locked (same rule cardiology adopted).

## F7. 3D anatomy
- `components/anatomy` + `lib/anatomy` on three 0.169, @react-three/fiber 9, drei 10. Z-Anatomy-derived adult atlas in `public/models` (51 MB, gz chunks, attribution and licence files present). 15 systems including cardiac; brain has a dedicated registry. Explode and structure-search logic exist.
- No neonatal or paediatric model, no cardiac registry. A paediatric 3D asset needs a licensed source; none is assumed. The existing stack suffices technically, so no new 3D dependency is justified yet.

## F8. Other reusable systems
- ECG Lab (`components/ecg-lab`): engine, rhythm cases, review workflow (zod `content/schema.ts`). Adult-oriented; paediatric ECG would need age-band reference ranges.
- Question factory (`lib/kyp/question-factory`), Stahl MCQ bank, study/retention/mistake-book engines, custom tests, progress store.
- Security tests (`security`, `privacy`, `idor`, `no-secrets`, `pentest-regressions`), CSP, rate limiting, input validation.

## F9. Tests, CI, baseline (measured today)
- `bun run typecheck`: exit 0, no errors.
- `bun test tests/cardiology-foundation tests/cardiology-validation tests/cardiology-references tests/four-mode-lens`: 53 pass, 0 fail.
- Full `bun test tests/`: **not a clean baseline.** Two failures were seen in the captured output: `auth ... 34. login responses never include password material` and `platform-hardening ... print stylesheet` (the test expects LF but `globals.css` is CRLF in this checkout). Output was truncated and totals were not captured, and server tests need a standalone build and a database that are absent here. `docs/test-baseline.md` (2026-10-14) documents the same environment and CRLF failure classes. Treat the full-suite count as unmeasured.
- `lint`, `audit:four-mode`, `test:content-lock`, `build` were not run in this audit.
- CI (`ci.yml`): osv, typecheck, lint, content-lock, dash lint, four-mode audit, build, tests with a pinned Postgres, static export. Triggers on `main` and `codex/**` pushes; PRs to `main`.
- Working tree: untracked cardiology work, `kyp-recovery/`, `MCQS - DEEPSEEK/` and a security report. These are not Pediatrics and must stay out of Pediatrics commits.

## F10. Limitations affecting Pediatrics
1. No Subject/Specialty abstraction; course shells and loaders are psychiatry-coupled.
2. No USMLE mode; lenses are drug-shaped.
3. Disease schema is psychiatry-shaped and has one record.
4. No structured age, dosing or reference-range model anywhere.
5. Content is not in the database, so versioning rests on git and content-lock.
6. No qualified reviewer or review-record store; `REVIEW_RECORDS` is empty.
7. Search needs a generator step; static export constrains server features.
8. Cardiology and Pediatrics will both need the same shared pieces, and they are being built in parallel.

## P. Proposed Pediatrics integration strategy (not implemented)
1. **Share, don't fork.** Build the Subject/Specialty registry and de-psychiatrised course shell once (cardiology issue O-006) and let Pediatrics consume it. Pediatrics should not ship its own copy.
2. **Typed data under `src/lib/kyp/pediatrics/`**, outside `data/`, with zod validators and tests, mirroring cardiology: module catalogue (24), disease families, age-group framework, reference library, review-record schema.
3. **Age model first** (pure, tested): the seven age bands, gestational, chronological, corrected and postmenstrual age, with boundary tests. Every reference range, dose and milestone carries an applicable band, source, unit, version and review state.
4. **Dosing as an extension of canonical drug slugs**, a `PediatricDoseReference` record with the full field list from the brief, validators for units (mg vs microgram), weight, maximum dose and age band, and a hard rule: no source, no display. No doses authored until a reference library with person-verified citations exists.
5. **Immunisation as three separate versioned datasets** (National Immunisation Schedule, UIP, IAP), never merged. Data not entered until official documents are retrieved and checked by a person.
6. **Growth** needs WHO and Indian reference tables; the LMS data must come from the official files, not memory.
7. **Reuse** evidence, review-record, question factory, search generator, anatomy canvas and ECG Lab; add a paediatric heart or neonate model only after a licensed source is chosen.
8. **Escalations needing a decision:** USMLE mode in the shared mode layer; the shared Subject abstraction; whether content ever moves to the database; who the qualified reviewer is; source and licence for paediatric 3D assets.

## P. First implementation roadmap
| ID | Task | Depends on |
|---|---|---|
| PED-01 | Docs set and `CURRENT_STATE` (this audit is the first) | none |
| PED-02 | Module catalogue (24 modules), disease families, types, tests | PED-01 |
| PED-03 | Age-group framework and age calculators (gestational, corrected, postmenstrual) with boundary tests | PED-02 |
| PED-04 | Validators: reference, claim, disease, dose reference, immunisation record, question, review record | PED-02 |
| PED-05 | Decision on shared Subject registry and USMLE mode (escalation) | cardiology owner |
| PED-06 | Reference library skeleton, no entries until verified by a person | PED-04 |
| PED-07 | Pilot 1: Normal Growth and Development (needs official growth data) | PED-03, PED-06 |
| PED-08 | Pilots 2 to 5 (neonatal jaundice, iron deficiency anaemia, paediatric pneumonia case, immunisation explorer) | PED-04 to PED-07 |

## Open items for the owner
- Confirm the Pediatrics work goes on its own branch, separate from the cardiology and recovery changes.
- Name a qualified reviewer and a review-record process.
- Provide or approve retrieval of the NMC CBME documents, IAP and National Immunisation Schedule PDFs, and WHO growth tables.
- Decide the USMLE-mode and shared Subject registry changes (escalations).
