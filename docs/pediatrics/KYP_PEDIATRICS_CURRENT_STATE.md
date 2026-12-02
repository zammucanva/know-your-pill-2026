# KYP Pediatrics: current state

Date: 2026-12-02. Worktree `A:\kyp-wt-pediatrics`, branch `feat/pediatrics-foundation`, based on `origin/main` at 75ac938. Uncommitted.

## Phase
Phase 0 done. Phase 1 and the start of Phase 2 in progress.

## Implemented and tested
`src/lib/kyp/pediatrics/` (types, 7 age bands, corrected and postmenstrual age, 24 modules, 26 disease families, fail-closed validators, empty registries) and `tests/pediatrics-foundation.test.ts` (31 pass).

## Checks run in this worktree
- typecheck: clean. lint: 0 errors, 6 warnings. lint:dashes, test:content-lock (165/165) and audit:four-mode: pass.
- Full `bun test tests/`: 1943 pass, 54 fail, 135 files. The failures seen are server, database and CRLF tests (CSP, signup and password policy, migrations, print stylesheet, test-server lifecycle) that need a standalone build and database absent here. Not compared against a clean `origin/main` run, so a regression from this change is unlikely but not proven.

## Docs written
Audit, master plan, architecture, curriculum, age-group framework, drug safety, and this file. Not yet written: disease registry, content schema, reference library, visual system, database design, roadmap, changelog, decisions, open issues, and the three Academy master registries (textbook, curriculum, content production).

## Not done
NMC codes, any reference, dose, growth or immunisation data, disease records, routes, UI, USMLE mode, shared Subject registry, textbook research or downloads. Medical review: none.

## Open decisions
USMLE mode in shared code; shared Subject registry; qualified reviewer; source documents (NMC, IAP, National Immunisation Schedule, WHO growth tables); spelling of "paediatrics" vs "pediatrics" in routes; cardiology work now lives on `content/hide-source-websites`.

## Next
Write the remaining docs and three registries seeded only with verified repo facts and unverified candidate sources, then commit on this branch when asked.
