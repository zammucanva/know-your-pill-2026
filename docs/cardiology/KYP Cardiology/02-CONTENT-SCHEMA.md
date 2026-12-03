# 02 — CONTENT SCHEMA AND GOVERNANCE

## 1. Lesson file structure

```
modules/module-NN-name/lessons/NN-topic-slug.md
```

### Metadata header (mandatory, first block of every lesson)

```yaml
---
module: 09
module_name: Ischaemic Heart Disease
chapter: 4
topic: STEMI — Recognition and Reperfusion
lesson_type: core        # core | applied | reference
learning_modes: [mbbs, neet-pg, usmle, pg, specialist]
status: DRAFT            # DRAFT | SOURCE-VERIFIED | CLINICALLY-REVIEWED | PUBLISHED
created: 2026-12-02
last_reviewed: null
clinical_review: pending # pending | passed
review_due: 2027-06-02
sources: [internal-synthesis]   # IDs from 03-SOURCE-REGISTER.md
---
```

### Body template (adapted from the directive's 39-section architecture)

Sections are applied intelligently per lesson type; clinically essential sections are never omitted to shorten content.

1. `# Title`
2. `## Learning objectives` (3–7, measurable, tagged to modes)
3. `## Introduction and clinical relevance`
4. `## Definitions and classification`
5. `## Epidemiology` (where meaningful)
6. `## Aetiology and risk factors`
7. `## Relevant anatomy / physiology` (or `Normal structure and function`)
8. `## Pathophysiology`
9. `## Pathology` (gross/microscopic, where relevant)
10. `## Clinical presentation` (symptoms → signs → examination findings)
11. `## Differential diagnosis` (table with discriminators)
12. `## Investigations` (first-line → advanced; ECG, labs, imaging)
13. `## Diagnostic criteria and severity grading`
14. `## Management` (principles → pharmacological → procedural; guideline frameworks named)
15. `## Complications`
16. `## Prognosis and follow-up`
17. `## Prevention`
18. `## Clinical correlations and common mistakes`
19. `## Case link` (to `/cases/`)
20. `## Rapid revision` (10–15 one-liners)
21. `## Cross-links` (related lessons, ECG entries, questions)
22. Footer: status block + disclaimer

Mode layers are inserted as callout blockquotes at the relevant point, not appended at the end.

## 2. Cross-linking conventions

- Lessons: `[Module 09, Lesson 4](../module-09-ischaemic-heart-disease/lessons/04-stemi.md)`
- ECG entries: `[ECG-16 Inferior STEMI](../../ecg-library/ecg-patterns.md#16-inferior-stemi)`
- Questions: `[MCQ bank — IHD](../../assessments/module-09-ihd-mcqs.md)`
- Cases: `[Case 01 — Anterior STEMI](../../cases/case-01-anterior-stemi.md)`
- Topic IDs (for the future platform import): `cardio.m{NN}.c{ch}.{slug}` e.g. `cardio.m09.c4.stemi`

## 3. Question format (see 06-ASSESSMENT-FRAMEWORK.md)

Every question must contain all 10 elements: stem; options; correct answer; explanation; why each alternative is wrong; learning objective; difficulty; module/topic; reference (internal lesson ID — external citations only when genuinely verified); learning mode.

## 4. Clinical case format

Presenting complaint → history → examination → vitals → investigations → structured questions → clinical reasoning walkthrough → diagnosis → management plan → outcome/follow-up scenario → teaching points → references. All patients are fictional and de-identified.

## 5. ECG library entry format

```
### ECG-NN — Name
Findings (systematic): rate/rhythm | P waves | PR | QRS | axis | ST/T
Pattern description (text + ASCII where possible)
Mechanism
Clinical associations
Pitfalls / look-alikes
Cross-links
```

## 6. Review workflow (content governance)

```
DRAFT ──► SOURCE-VERIFIED ──► CLINICALLY-REVIEWED ──► PUBLISHED ──► (review-due) ──► UPDATED
                │                    │                                  
                ▼                    ▼                                  
        (fails: rework)      (fails: flagged, not published)          
                                                        ──► SUPERSEDED / ARCHIVED
```

- **DRAFT:** original content written; not yet verified against any source.
- **SOURCE-VERIFIED:** every significant claim checked against a genuinely accessible, registered source.
- **CLINICALLY-REVIEWED:** reviewed by a qualified clinician (name, qualification, date recorded in the lesson footer).
- **PUBLISHED:** learner-facing.
- **Review-due:** management content ≤ 24 months old at all times; older content is auto-flagged in the tracker.

**No lesson may be marked clinically approved without actual qualified review.** In this initial build every lesson is DRAFT.

## 7. Import path to the KYP platform (Phase 6)

1. Parser reads metadata header + section headings → JSON.
2. Output shapes mirror `know-your-pill-2026/data/academy` (lesson objects) and `data/mcq` (question objects).
3. Topic IDs above become stable primary keys; cross-links become graph edges.
4. ECG entries map to `KYP-ECG-SIM` rhythm parameters.
5. No existing `nmc-structure.json` / `source-log.json` entries are overwritten; cardiology is appended as a new subject subtree.
