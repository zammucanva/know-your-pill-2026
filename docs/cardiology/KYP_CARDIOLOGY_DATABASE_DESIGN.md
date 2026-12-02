# KYP Cardiology: data model and storage

## Finding
Medical content in KYP lives as typed TypeScript in git; Prisma/PostgreSQL stores users, sessions, progress, bookmarks and search history only. Cardiology follows that convention. **No schema or migration has been created.**

## Logical entities
subjects/specialties, modules, chapters, topics, diseases (+ subtypes), drugs (link layer to existing registry), investigations, procedures, clinical cases, questions (+ options), visual and 3D assets, simulations, references, guidelines, competencies and mappings, topic relationships, learning objectives, user progress, content reviews, content versions.

## Phase A: typed registries (now)
Each entity is a typed array in `src/lib/kyp/cardiology/*`, with stable ids and tests for referential integrity (a validator walks all id fields). Version history and audit trail come from git plus review records. Indexing is by id maps built at load time.

## Phase B: database additions (only if needed, flagged)
- User progress: extend existing `Progress` with a subject and module key rather than a parallel table (check the model first; migration needs sign-off, D-005).
- Content versioning and review workflow tables are deferred; adopting them means moving content out of git and out of content-lock, a major decision.

## Search
Generate cardiology records into the existing search index step (same pattern as `generate-psychiatry-search-records.ts`). A query such as "myocardial infarction" should return the disease, coronary anatomy, pathophysiology, ECG patterns, troponin, drugs, cases and questions through `relatedIds`.

## Migration safety
Any Prisma migration goes through `db:migrate` with the repo's `db-migrations` and `test-db-guard` tests; no migration is run against a shared database without explicit approval.
