# KYP Cardiology: master plan

Status: foundation (Phase 0 and Phase 1 started). Nothing here is medically reviewed.

## Purpose
A long-term cardiovascular learning module inside KYP: foundation sciences, 24 clinical modules, a disease registry, drug integration, ECG and 3D labs, a question bank and an evidence library, presented at five levels (MBBS, NEET PG, USMLE, Resident, Patient).

## Document map
| File | Holds |
|---|---|
| KYP_CARDIOLOGY_ARCHITECTURE.md | Repo audit, reuse map, proposed architecture |
| KYP_CARDIOLOGY_CURRICULUM.md | The 24 modules and the NMC mapping strategy |
| KYP_CARDIOLOGY_DISEASE_REGISTRY.md | Families, record schema, gap analysis |
| KYP_CARDIOLOGY_CONTENT_SCHEMA.md | Topic, disease, drug, case, investigation, question schemas |
| KYP_CARDIOLOGY_REFERENCE_LIBRARY.md | Source hierarchy and citation record |
| KYP_CARDIOLOGY_VISUAL_SYSTEM.md | Static, 3D, ECG and simulation plan |
| KYP_CARDIOLOGY_DATABASE_DESIGN.md | Storage options and logical model |
| KYP_CARDIOLOGY_ROADMAP.md | Phases, pilot specs and first tasks (tracker) |
| KYP_CARDIOLOGY_CHANGELOG.md | What actually changed |
| KYP_CARDIOLOGY_DECISIONS.md | Decisions and rationale |
| KYP_CARDIOLOGY_OPEN_ISSUES.md | Unresolved items and unverified claims |

## Principles
1. Inspect before building; reuse before adding.
2. One fact source per claim; modes are projections, never copies.
3. No clinical claim is "reviewed" without a review record. AI generation is not verification.
4. Official codes (NMC) and citations are never filled from memory.
5. Illustrative visuals and synthetic waveforms are always labelled as such.
6. Report implemented, tested and reviewed work separately from planned work.

## Where the code lives
`src/lib/kyp/cardiology/` (types, 24 modules, 17 disease families), test `tests/cardiology-foundation.test.ts`. Content goes outside `src/lib/kyp/data/` so the content-lock baseline is not disturbed until content is intentionally locked.
