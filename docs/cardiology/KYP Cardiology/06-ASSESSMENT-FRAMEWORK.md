# 06 — ASSESSMENT AND QUESTION-BANK FRAMEWORK

## 1. Ten mandatory elements (every question)

1. **Question** (single-best-answer stem; clinical vignette wherever possible)
2. **Options** (A–E, one unambiguously best)
3. **Correct answer**
4. **Detailed explanation** (why the answer is right)
5. **Why each alternative is wrong** (specific, not "incorrect")
6. **Learning objective** tested
7. **Difficulty**: 1 foundational · 2 MBBS · 3 NEET PG/USMLE · 4 PG · 5 specialist
8. **Module/topic** (e.g., `cardio.m09.c4.stemi`)
9. **Reference**: internal lesson ID; external references only when genuinely verified (never fabricated)
10. **Learning mode(s)**: MBBS / NEET PG / USMLE / PG / Specialist

## 2. Question-format library

Implemented now: single-best-answer MCQs with clinical, ECG-description and investigation-interpretation stems.
Planned as the bank grows: multiple-select, matching, sequential case decisions, short-answer, image-based (once visuals land on the platform).

## 3. Quality rules (binding)

- Questions must derive from written lesson content — no testing of unwritten material.
- No "all of the above"/"none of the above"; no negatively-worded stems unless flagged with NOT in capitals.
- Each distractor must be plausible and specifically addressable in the explanation.
- Clinically accurate, unambiguous, independently answerable without the options.
- No invented examination-year claims ("asked in NEET PG 2019" is prohibited).
- ECG questions describe the finding fully in text so they are answerable without an image.
- Drug doses appear only when the dose itself is the tested objective and the dose is standard, widely taught loading/maintenance practice; otherwise doses live in lessons, not stems.

## 4. Bank structure

```
assessments/
├── README.md
├── module-01-anatomy-mcqs.md
├── module-04-physiology-mcqs.md
├── module-07-clinical-mcqs.md
├── module-08-ecg-mcqs.md
├── module-09-ihd-mcqs.md
└── module-10-heart-failure-mcqs.md
```

Answer + full explanation follow immediately after each question (notes repository; quiz-mode hiding happens in the platform import).

## 5. Difficulty calibration

| Level | Expected performance |
|---|---|
| 1 | First-year student after reading the lesson once |
| 2 | MBBS student after systematic study |
| 3 | Exam-competent: pattern recognition under time pressure |
| 4 | Resident: investigation sequencing, management choice with comorbidity |
| 5 | Specialist: multi-constraint judgement, evidence interpretation |
