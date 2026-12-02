# KYP Pediatrics: master plan

Status: foundation (Phase 0 done, Phase 1 and the start of Phase 2). Nothing here is medically reviewed. Spelling: code and docs use "paediatrics"/`ped.` ids; the brand label is "Pediatrics" (see DECISIONS D-001).

## Purpose
A long-term paediatric learning module in KYP: 24 modules, a disease registry, age-aware reference data, dosing and immunisation safety records, cases, questions and visuals, presented in five modes (MBBS, NEET PG, USMLE, Resident, Patient).

## Document map
| File | Holds |
|---|---|
| KYP_PEDIATRICS_REPOSITORY_AUDIT.md | Phase 0 findings (read-only) |
| KYP_PEDIATRICS_CURRENT_STATE.md | Where the project stands now |
| KYP_PEDIATRICS_ARCHITECTURE.md | Structure, reuse map, integration |
| KYP_PEDIATRICS_CURRICULUM.md | The 24 modules, NMC mapping status |
| KYP_PEDIATRICS_DISEASE_REGISTRY.md | Families, record schema, gaps |
| KYP_PEDIATRICS_CONTENT_SCHEMA.md | Topic, disease, drug, case, investigation, question |
| KYP_PEDIATRICS_REFERENCE_LIBRARY.md | Candidate sources, none verified |
| KYP_PEDIATRICS_AGE_GROUP_FRAMEWORK.md | Age bands and age calculators |
| KYP_PEDIATRICS_DRUG_SAFETY.md | Dose reference schema and safeguards |
| KYP_PEDIATRICS_VISUAL_SYSTEM.md | Static, 3D, simulations |
| KYP_PEDIATRICS_DATABASE_DESIGN.md | Storage options |
| KYP_PEDIATRICS_ROADMAP.md | Phases and task tracker |
| KYP_PEDIATRICS_CHANGELOG.md, DECISIONS.md, OPEN_ISSUES.md | History, rationale, unresolved |

## Principles
1. Inspect before building; reuse before adding.
2. One fact source per claim; modes are projections, never copies.
3. No clinical claim is "reviewed" without a review record. AI generation is not verification.
4. Doses, ranges, schedules, codes and citations are never filled from memory. The registries ship empty.
5. Neonatal and older-child values are never merged without a justification record.
6. National schedules and professional-society schedules are separate, versioned records.
7. Report designed, implemented, tested and reviewed work separately.

## Where the code lives
`src/lib/kyp/pediatrics/` (types, age bands, age calculators, 24 modules, 26 disease families, validators) and `tests/pediatrics-foundation.test.ts`. Outside `src/lib/kyp/data/` so the content-lock baseline is not disturbed.
