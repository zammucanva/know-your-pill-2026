# KYP Pediatrics: decisions and open issues

## Decisions
- D-001 Spelling: ids and docs use "paediatrics" / `ped.` (matches existing `paediatric-*` slugs); brand label "Pediatrics". Route spelling still open.
- D-002 Content as typed data under `src/lib/kyp/pediatrics/`, outside content-locked `data/`.
- D-003 No import from Cardiology (unmerged elsewhere); cross-links are plain string ids. Duplicated validator pattern to be unified by the shared Subject decision.
- D-004 USMLE mode and Subject registry change shared code: escalated, not done.
- D-005 Age bands are conventions marked unverified; mechanics are tested, cut-offs are not asserted as clinical fact.
- D-006 Registries ship empty; schemas fail closed.
- D-007 Pediatrics developed in its own worktree from `origin/main`, because local `main` was stale and the shared checkout is used by other sessions.

## Open issues
- O-001 NMC CBME (12 Sept 2024) document not retrieved; no competency codes.
- O-002 Reference library empty; no edition or guideline verified.
- O-003 No paediatric 3D asset or licence.
- O-004 Paediatric drugs absent from the canonical drug registry (145 psychiatric only).
- O-005 No qualified reviewer or review-record store.
- O-006 Course components are psychiatry-coupled.
- O-007 Full-suite baseline has environment failures (no build or database).
- O-008 Textbook acquisition: nothing downloaded; legal availability unchecked.
