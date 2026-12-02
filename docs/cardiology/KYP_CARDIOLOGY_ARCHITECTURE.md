# KYP Cardiology: architecture and repo audit

Audit date: 2026-12-02, branch `content/verified-drug-sources`. Findings are from reading the repository; nothing was run in a browser.

## 1. Existing platform (observed)
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, Radix, framer-motion, zustand, zod 4, Prisma 6 (PostgreSQL), Firebase, bun (test runner `bun test tests/`).
- **Routes (`src/app`):** anatomy, compare, dashboard, diseases/[slug], drugs, ecg-lab, interactions, learn, medicine, psychiatry (+ library, self-test, [slug]), quiz, study, substances, synapse-studio.
- **Database:** Prisma schema holds only users, sessions, password reset, login attempts, progress, bookmarks, search history. **All medical content is TypeScript data in the repo**, not in the database.
- **Content registries:** `src/lib/kyp/data` (drugs: 146 files, diseases: 1 record, substances, psychiatry-courses: ~100 courses, search index generated). `content-registry.ts` resolves `drug | substance | disease`.
- **Four-mode system:** `src/lib/kyp/modes` (Patient, MBBS, NEET PG, Resident), validated, review state defaults to `pending-clinical-review`; enabled per drug via `LENS_ENABLED_SLUGS`. There is **no USMLE mode** today.
- **Course system:** `PsychiatryCourse` schema (six lessons, provenance, evidence grades) rendered by `components/psychiatry/course`. Routes and curriculum loader are psychiatry-specific (`lib/oxford`).
- **ECG Lab:** `components/ecg-lab` with an engine (signal, calibration, measurements), rhythm cases, academy patients, and a zod content schema with a review workflow (`content/schema.ts`, `review-intake.ts`).
- **3D anatomy:** `components/anatomy` + `lib/anatomy` on three 0.169 and @react-three/fiber/drei, with a structure registry, systems list (includes "Heart" description) and explode logic. Brain has a dedicated registry; no cardiac registry observed.
- **Governance:** `docs/medical-content-governance.md`, content-lock (`scripts/content-lock*`), evidence layer (`lib/kyp/evidence`), question factory (`lib/kyp/question-factory`), search (`lib/kyp/search.ts`, generated index), tests (about 130 files).

## 2. Reusable for Cardiology
| Need | Reuse |
|---|---|
| Review states, approval records | ECG Lab `reviewRecordSchema`; four-mode `ReviewRecord` |
| Provenance and evidence grading | `PsychiatryCourse` provenance and `GradedFact` pattern; `lib/kyp/evidence` |
| Course rendering | `components/psychiatry/course` (needs de-psychiatry-fication) |
| ECG teaching | Whole ECG Lab; Module 08 links into it rather than rebuilding |
| 3D heart | Anatomy canvas/store/explode infrastructure |
| Questions | question-factory pipeline and MCQ conventions |
| Drugs | Existing drug registry by slug; only propranolol is cardiovascular today |
| Search | `search.ts` pure engine and generated index |
| Mode switching UI | `GuidedLearningToggle` / modes layer |

## 3. Limitations and conflicts
1. Course components and routes are psychiatry-coupled (`/psychiatry/[slug]`, `getNoteBySlug`, group letters A to R).
2. No USMLE mode in the four-mode layer.
3. Disease registry is nearly empty (one record) and its schema is psychiatry-flavoured (DSM/ICD, PHQ-9 scales).
4. Content is not in the database, so versioning and audit trails rely on git and content-lock rather than tables.
5. No cardiac structure registry for the 3D system; no cardiac model asset verified.
6. Cardiology drug coverage is essentially absent (146 drugs, 1 cardiovascular).
7. Search index is generated; adding cardiology needs a generator step.

## 4. Proposed architecture
```
src/lib/kyp/cardiology/          types, modules, families (done); registries to follow
  diseases/ drugs-links/ cases/ investigations/ questions/ assets/ references/
src/app/cardiology/              landing, [module], diseases/[slug], cases, question bank
src/components/cardiology/       thin shells over shared course/mode components
docs/cardiology/                 this documentation set
```
- **Phase A, content as typed data** (matches repo convention). Zod validators plus tests enforce ids, links, review status and reference rules.
- **Phase B, optional DB** only for user progress (existing `Progress` model with a `subject` discriminator) and, later, content versioning if the team wants it. A content migration to tables is a flagged decision, not assumed.
- **Subject-agnostic layer:** introduce a `Subject`/`Specialty` registry so Cardiology, Psychiatry and future subjects share routing and course shells without rebuilding. Psychiatry is not moved or changed.
- **Modes:** Cardiology uses the existing four modes plus a USMLE lens added as a mode-spec extension. That touches shared infrastructure, so it is a flagged decision (D-004).
- **Drugs:** cardiology drug pages are new entries in the existing drug registry (same schema), never a second drug store.
