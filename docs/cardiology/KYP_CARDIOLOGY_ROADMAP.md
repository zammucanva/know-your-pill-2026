# KYP Cardiology: roadmap and development tracker

Statuses: Planned, In progress, Blocked, In review, Completed.

## Phases
0 Reconnaissance (done, see ARCHITECTURE). 1 Architecture and specs (in progress). 2 Academic infrastructure. 3 Pilot content. 4 Frontend. 5 Interactive learning. 6 Assessment engine. 7 Content expansion (24 modules). 8 Quality and release.

## Pilot specifications (Phase 3)
| Pilot | Type | Spec |
|---|---|---|
| Cardiac anatomy | Topic | Module 01; chambers, valves, coronaries, conduction; needs heart visual (see VISUAL_SYSTEM) |
| Acute myocardial infarction | Disease | Module 09/21; full disease page, links to troponin, ECG patterns, coronary anatomy, aspirin |
| Aspirin | Drug | New entry in the existing drug registry; antiplatelet use in ACS; **dosing only with cited guideline text** |
| Acute chest pain | Clinical case | Synthetic case, staged reveal, ECG and troponin step, differential including non-cardiac causes |
| ECG interpretation | Topic + lab link | Module 08; reuses ECG Lab content registry |

Each pilot is blocked on: reference entries (T-04), review-record workflow (T-03).

## Tracker
| ID | Task | Priority | Status | Depends | Files | Acceptance |
|---|---|---|---|---|---|---|
| T-01 | Repo audit | High | Completed | none | docs/cardiology/ARCHITECTURE | Findings written from code reads |
| T-02 | Module catalogue and family list as typed data | High | Completed | T-01 | src/lib/kyp/cardiology/*, tests/cardiology-foundation.test.ts | 4 tests pass; tsc clean for these files |
| T-03 | Runtime validators (zod) and review-record linkage | High | Completed | T-02 | cardiology/validation.ts, tests/cardiology-validation.test.ts | 11 tests pass; tsc and eslint clean for these files |
| T-04 | Reference library records and sources verified by a person | High | In progress (13 candidates recorded, 0 verified; person verification pending) | none | cardiology/references.ts, tests/cardiology-references.test.ts | Each record opened and checked, then `citation-checked` with real edition, chapter, URL/DOI and dates |
| T-05 | Obtain NMC 2024 documents and build verified mapping | High | Blocked (needs official docs) | T-04 | cardiology/competencies.ts | Codes copied from document, `documentVerified: true` |
| T-06 | `/cardiology` shell | Medium | Partly done: hub and module pages built; shared subject registry and course-component decoupling NOT done | T-02 | app/cardiology/page.tsx, app/cardiology/[module]/page.tsx, tests/cardiology-routes.test.ts | Hub lists 24 modules; module pages render planned topics; noindex; no psychiatry files changed |
| T-07 | Cardiology landing page and module navigation | Medium | Planned | T-06 | app/cardiology/page.tsx | Renders 24 modules; a11y checks |
| T-08 | USMLE lens in mode specs | Medium | Planned (flagged D-004) | none | lib/kyp/modes | four-mode tests green |
| T-09 | Pilot: aspirin drug entry | Medium | Planned | T-04, T-03 | drugs/aspirin.ts | Passes drug validators, sourced |
| T-10 | Pilot: AMI disease page and chest-pain case | Medium | Planned | T-03, T-04 | cardiology/diseases | Review status `draft` until reviewed |
| T-11 | Heart model sourcing decision | Medium | Blocked (decision O-003) | none | docs | Decision recorded |
| T-12 | Search index generation for cardiology | Low | Planned | T-10 | scripts/ | Search returns linked records |

First implementation-ready tasks: T-03, T-04, T-06.
