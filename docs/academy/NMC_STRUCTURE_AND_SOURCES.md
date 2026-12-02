# NMC curriculum structure and source log

Date: 2026-12-02. Data: `data/academy/nmc-structure.json`, `data/academy/source-log.json`. Checks: `tests/academy-nmc-structure.test.ts`.

This is research data for the academy registries. It is **not** wired into any page or registry code yet, and it has **not** been reviewed by a person.

## What was read

The National Medical Commission (NMC) publishes its curriculum documents on its Rules and Regulations page. Three were downloaded (about 6.1 MB in total); one was read in depth.

| Document | Size | Pages | Read |
|---|---|---|---|
| Competency Based Medical Education (CBME) Curriculum 2024, dated 12.09.2024 | 4.1 MB | 467 | phase table, subject totals |
| Additional clarification on CBME Guideline 2024, dated 10.10.2024 | 0.25 MB | 4 | covering letter and opening only |
| Graduate Medical Education Regulations, 2023, dated 02.06.2023 | 1.7 MB | 9 | heading only |

The downloaded files are kept outside the repository and are not committed.

## What the CBME 2024 document says (checked)

**Phases** (Annexure 3, printed page 51, PDF page 53, checked by viewing the page): Phase 1, 12 months; Phase 2, 12 months; Phase 3 Part I, 12 months; Phase 3 Part II, 18 months including 1 month of electives (two blocks of 15 days). That is 54 months in all; the electives are not added again.

**Subjects:** 19 subjects across three volumes, **404 topics and 2,781 competencies** as the document states them (tables on printed pages 17 to 19, PDF pages 91 to 93; every figure read off the page images). Each volume's total equals the sum of its subjects (1,139 plus 1,132 plus 510).

| Volume | Subjects (competencies) |
|---|---|
| I | Anatomy 413, Physiology 136, Biochemistry 84, Pharmacology 92, Pathology 182, Microbiology 74, Forensic Medicine 158 |
| II | Community Medicine 136, General Medicine 525, Paediatrics 406, Psychiatry 17, Dermatology Venereology & Leprosy 48 |
| III | General Surgery 133, Ophthalmology 60, ENT 63, Obstetrics & Gynaecology 141, Orthopaedics 40, Anaesthesiology 52, Radiodiagnosis 21 |

## What is not verified

- A pattern search for competency codes found counts that match the stated numbers for most subjects but not all (Paediatrics: 253 found, 406 stated). The stated numbers are used; the difference needs a person.
- No competency code or wording has been copied into the project.
- Nothing here has been reviewed by a clinician or an academic.
- **Who it applies to is unknown.** The document shows an academic calendar for the 2024-2025 admission batch and a generic one from 2025-2026, but no applicability statement was read. Earlier batches follow an earlier curriculum.
- The NMC rules page lists later amendments to the 2023 regulations. They were not read, so the phase structure may have changed since this document.

## Licences

| Source | Licence as read on its own page |
|---|---|
| OpenStax Anatomy and Physiology 2e, and Microbiology | **CC BY-NC-SA 4.0**: non-commercial use, attribution, same licence for derivatives. A search summary had said CC BY; the books' own pages say otherwise |
| WHO publications | CC BY-NC-SA 3.0 IGO (per WHO's copyright page; individual documents may differ) |
| NMC documents | Official Government of India publications. Reuse terms were **not** read: the terms page was not found |
| NCBI Bookshelf / StatPearls | Not read: the page showed a reCAPTCHA check, which was not bypassed |

**Owner decision (2026-12-02):** asked whether KYP counts as "non-commercial", the owner answered "No, or unsure". So KYP is treated as not non-commercial: nothing from CC BY-NC-SA material (the two OpenStax books, WHO publications under CC BY-NC-SA 3.0 IGO) is reused. Those sources may still be read for orientation. Only openly licensed material that allows commercial use, or material used under a written permission, can be reused. This stands until the owner says otherwise.

## Next

1. Read the NMC terms of use and the corrigendum in the 2024 clarification.
2. Have a person check the Paediatrics code count and the phase table.
3. Download the NMC's AETCOM book, Foundation Course and assessment module (listed on its UG Curriculum page).
4. Identify the primary textbook for each subject from the NMC document's own reference lists.
