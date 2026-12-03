# KYP CARDIOLOGY — Knowledge Base (Text Notes)

**Know Your Pill (KYP) — Cardiology Division**
Original, structured, 24-module cardiovascular medicine curriculum delivered as plain-text (Markdown) files: platform-independent, git-versioned, and import-ready for the KYP Next.js application (`know-your-pill-2026` → `data/academy`, `data/mcq`).

> **Status:** Phase 1 (foundation) COMPLETE · Phase 2 initial milestone (Modules 01, 04, 07, 08, 09, 10) COMPLETE · All 24 module structures established · Full chapter-by-chapter population of Modules 02–03, 05–06, 11–24 PENDING.
> **Clinical review status:** ALL content is DRAFT and requires qualified medical review before any learner-facing use. See `04-COMPLETENESS-TRACKER.md`.

---

## 1. What this is

A single, central cardiology knowledge base — not a collection of disconnected articles. Every topic is written once at its fullest depth, then layered for five learning modes (MBBS, NEET PG, USMLE/International, Postgraduate, Advanced/Specialist). The same facts serve every level; only the depth, terminology and reasoning adapt.

Built to serve: 1st-year MBBS students → clinical MBBS → NEET PG aspirants → USMLE/international exam candidates → interns and junior residents → MD General Medicine → MD/DNB Cardiology → fellows and practising clinicians.

**Curriculum orientation:** India/NMC-first, internationally mapped. The 24-module architecture is fixed and authoritative.

## 2. Architecture

```
KYP
└── Cardiology
    ├── DIVISION I   — Cardiovascular Foundations        (Modules 01–06)
    ├── DIVISION II  — Core Clinical Cardiology          (Modules 07–12)
    ├── DIVISION III — Major Cardiovascular Diseases     (Modules 13–20)
    └── DIVISION IV  — Advanced Cardiology               (Modules 21–24)
         └── Module → Chapter → Lesson → Assessment / Case / Visual
```

| Division | Modules |
|---|---|
| I — Foundations | 01 Anatomy · 02 Embryology · 03 Histology · 04 Physiology · 05 Biochemistry · 06 Pathology |
| II — Core Clinical | 07 Clinical Cardiology · 08 ECG & Electrophysiology · 09 Ischaemic Heart Disease · 10 Heart Failure · 11 Hypertension · 12 Valvular Heart Disease |
| III — Major Diseases | 13 Cardiomyopathies · 14 Arrhythmias · 15 Congenital Heart Disease · 16 Pericardial Disease · 17 Myocardial & Endocardial Disease · 18 Pulmonary Vascular Disease · 19 Aortic & Peripheral Vascular Disease · 20 Cardiovascular Prevention |
| IV — Advanced | 21 Cardiovascular Emergencies · 22 Diagnostics & Imaging · 23 Pharmacology & Therapeutics · 24 Special Populations & Subspecialties |

## 3. Directory map

```
/
├── 00-EXECUTION-AUDIT.md          Phase 0 audit of the KYP ecosystem
├── 01-CURRICULUM-MAP.md           Complete 24-module chapter/topic hierarchy
├── 02-CONTENT-SCHEMA.md           Lesson template, metadata, review workflow
├── 03-SOURCE-REGISTER.md          Honest register of sources and access status
├── 04-COMPLETENESS-TRACKER.md     Non-inflated completion dashboard
├── 05-LEARNING-MODES.md           The five learning layers and how to use them
├── 06-ASSESSMENT-FRAMEWORK.md     Question bank format and quality rules
├── PROGRESS-LOG.md                Dated project log
├── modules/                       24 module folders (map + lessons)
│   ├── module-01-cardiovascular-anatomy/
│   │   ├── README.md              (module map, objectives, status)
│   │   └── lessons/01-...md
│   └── ... (module-02 … module-24)
├── assessments/                   Original MCQ banks (per priority module)
├── cases/                         Original clinical case library
└── ecg-library/                   Text-based ECG pattern reference
```

## 4. The five learning modes

| Mode | Purpose | Emphasis |
|---|---|---|
| 1 — MBBS | Systematic learning | Definitions, foundations, diagrams described in text, clinical correlation, NMC orientation |
| 2 — NEET PG | Exam-oriented mastery | High-yield discriminating facts, vignettes, ECG and image-based reasoning, one-liners |
| 3 — USMLE / International | Mechanism-based mastery | Integrated physiology–pathology–pharmacology, diagnostic reasoning, international terminology |
| 4 — PG / Resident | Clinical decision-making | Differential diagnosis, investigation selection, treatment sequencing, guideline interpretation |
| 5 — Advanced / Specialist | Subspecialist depth | Haemodynamics, complex EP/imaging, interventional decisions, evidence appraisal, controversies |

Within each lesson, layer callouts (`> NEET PG layer:` etc.) carry mode-specific content over a shared factual core.

## 5. Content policy (binding)

1. **100% original synthesis.** No textbook chapter, table, diagram or question bank is reproduced. Textbooks are treated as research references only — and in this build, none were directly accessible (see source register).
2. **No fabricated citations.** No invented page numbers, DOIs, chapter numbers or examination-year claims. Anything not verified is labelled as such.
3. **Guideline-aware, not guideline-quoted.** Management content reflects established consensus practice and names the relevant guideline frameworks for verification; current editions must be consulted before clinical use.
4. **Honest status labels.** `DRAFT` → `SOURCE-VERIFIED` → `CLINICALLY REVIEWED` → `PUBLISHED`. Nothing is marked complete until it genuinely is.
5. **Educational resource only.** Not a substitute for supervised clinical judgement, institutional protocols or current prescribing information.

## 6. How to study with this repository

- New to cardiology: Module 01 → 04 → 07 → 08, reading MBBS mode only.
- NEET PG / USMLE: read the core lesson + `NEET PG layer` / `USMLE layer` callouts, then attempt the module MCQ bank.
- PG/Specialist: read full lessons, then the case library; guideline frameworks are named in each management section.
- Quick revision: every lesson ends with a `Rapid revision` block (10–15 one-liners).

## 7. Roadmap

- **Phase 0** — Audit of KYP ecosystem (this build).
- **Phase 1** — Foundation: curriculum map, schema, source register, tracker, learning modes (COMPLETE).
- **Phase 2** — Core content: Modules 01, 04, 07, 08, 09, 10 (initial milestone COMPLETE; depth expansion ongoing). Remaining modules: structure established, content generation pending.
- **Phase 3** — Full disease knowledge base profiles with cross-links.
- **Phase 4** — Assessments and interactive cases (starter COMPLETE for priority modules).
- **Phase 5** — Visual learning: ECG library (text) COMPLETE; diagrams and imaging assets pending platform integration with `KYP-ECG-SIM`.
- **Phase 6** — Platform integration into `know-your-pill-2026` (`data/academy`, `data/mcq`).
- **Phases 7–8** — Validation, audit, continuous expansion.
