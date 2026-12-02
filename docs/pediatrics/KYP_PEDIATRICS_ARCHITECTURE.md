# KYP Pediatrics: architecture

Findings are in the repository audit. This file records the design. Implemented items are marked.

## Layout
```
src/lib/kyp/pediatrics/   types, age-groups, age, modules, disease-families, validation   [implemented, tested]
  diseases/ drugs/ growth/ immunisation/ cases/ questions/ references/                    [designed, not created]
src/app/pediatrics/       landing, [module], diseases/[slug], explorer routes             [designed]
src/components/pediatrics/ thin shells over shared course and mode components             [designed]
docs/pediatrics/          this set                                                         [implemented]
```
Content is typed data, matching the repo (Prisma holds only users, sessions, progress). Zod validators plus tests enforce ids, links, review state and reference rules.

## Integration rules
- **Drugs:** a `PediatricDoseReference` names a canonical drug slug; it never creates a drug record. Only 145 psychiatric monographs exist today, so most paediatric drugs have no canonical record yet. Adding those drugs is a shared-registry change (OPEN_ISSUES O-004).
- **Modes:** use the existing four modes. USMLE needs a mode-spec extension in shared code (escalation, DECISIONS D-004). Not done.
- **Course shell:** reuse a de-psychiatry-fied course shell. The Subject/Specialty abstraction is shared with Cardiology and is not built here (D-003).
- **Cross-specialty links** are plain string IDs (for example `cardio.m15`). They are not imported or resolved, so this branch does not depend on unmerged Cardiology code.
- **Search:** a generator step is needed; none added yet.
- **Static export:** every route must work with `GITHUB_PAGES=1`; no API dependence for content.
- **Progress:** reuse the localStorage progress store and the `Progress` model with a subject key.

## Review state
Eight states (draft, ai-generated, source-checked, medically-reviewed, approved, published, needs-revision, archived). Any record in medically-reviewed, approved or published must name a review record (enforced in `validation.ts`, tested). No review records exist.
