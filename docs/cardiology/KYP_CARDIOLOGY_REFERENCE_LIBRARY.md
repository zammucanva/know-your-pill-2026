# KYP Cardiology: reference library

Type: `CardioReference` in `src/lib/kyp/cardiology/types.ts`. Records: `src/lib/kyp/cardiology/references.ts`. **It holds 13 candidate sources, all `unverified`, with edition and chapter marked "TO CONFIRM".** A record becomes `citation-checked` only after a person opens the source, replaces every placeholder, and sets `accessed` and `reviewed`; `referenceVerificationProblems()` lists what is still missing.

## Verification checklist (per record)
1. Open the physical book or live document.
2. Copy edition or publication date, authors or issuing body, and (textbooks) the chapter or section that supports each claim.
3. Add DOI or URL for guidelines and papers.
4. Set `accessed` and `reviewed` to the check date.
5. Flip `verification` to `citation-checked`, run `bun test tests/cardiology-references.test.ts`.
Guideline records should be split into one record per exact guideline and year as claims start citing them.

## Source hierarchy
1. Current applicable clinical guidelines (ESC, ACC/AHA, Indian guidance) for management.
2. Established textbooks for foundations.
3. Systematic reviews and meta-analyses.
4. Primary research for emerging or disputed findings.
5. Reputable educational resources for supplementary explanation.

## Core sources named in the brief (candidates, not yet recorded)
Braunwald's Heart Disease; Harrison's Principles of Internal Medicine; Guyton and Hall Textbook of Medical Physiology; Robbins and Cotran Pathologic Basis of Disease; Katzung's Basic and Clinical Pharmacology; The ECG Made Easy; Otto's Textbook of Clinical Echocardiography; Netter's Atlas of Human Anatomy; NMC curriculum documents; ESC, ACC/AHA and ASE documents. Edition, year, chapter and DOI are to be filled from the actual copies, never from memory.

## Record fields
id, tier, title, authors or issuing body, edition or date, chapter or section, DOI or URL, access date, content supported, review date, verification state.

## Rules
- Respect copyright: original explanations only, no passages or figures copied.
- Guidelines age: each guideline record carries a "check for newer version" date; superseded versions are marked, not deleted.
- Conflicting recommendations (for example ESC versus ACC/AHA) are recorded as a conflict note on the claim.
- A claim is "source-checked" only when a person has compared it with the cited section.
