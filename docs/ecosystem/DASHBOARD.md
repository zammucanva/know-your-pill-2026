# KYP ecosystem dashboard

Last updated: 2026-12-01. Branch: `feat/knowledge-ecosystem` (from `main` at `05121ad`).

Stages: **planned → in progress → implemented → tested → committed → pushed → remotely verified**. "Accepted" means the owner has approved it; nothing here is accepted or merged, so **production is unchanged**.

The commit, push and remote check for each milestone are recorded in the log at the bottom.

## Phases

| Phase | State |
|---|---|
| 0 Baseline and backup | done |
| 1 Audit and link report | implemented, tested |
| 2 Proposal and dashboard | implemented |
| 3 Canonical medicine identity | implemented, tested (disputed names await the owner) |
| 4 Clickable medicine links | in progress: medicines only, main prose fields only |
| 5 Search | in progress: exact name, disputed names, typos done; ambiguity chooser and new result types not started |
| 6 Cross-specialty relationships | planned |
| 7 Suffix explorer and class views | planned |
| 8 Link repairs | in progress |
| 9 Evidence work | planned (no Perplexity Pro access in the working session) |
| 10 Full QA | in progress |
| 11 Deployment | planned |
| 12 Final documentation | planned |

## Metrics

| Measure | Value |
|---|---|
| Page files inventoried | 31 / 31 |
| API route files inventoried | 14 / 14 |
| Built pages scanned for links | 324 / 324 |
| Internal link destinations resolving | 2600 / 2607 (7 remaining: 4 removed home sections, 2 disease knowledge-graph anchors not rendered as links, 1 skip link on /welcome) |
| External URLs requested automatically | 26 / 26 |
| External URLs confirmed in a browser | 5 / 26 (4 dead, 1 working) |
| Broken links repaired | 2 in-page anchors (`#related-drugs` on escitalopram and venlafaxine) |
| Medicine records inventoried | 145 / 145 |
| Records with a permanent ID | 145 / 145 |
| Brand names checked against an external source | 2 / 381 brand-to-record entries (both disputed) |
| Disputed brand names awaiting the owner | 2 (Mazetol on mirtazapine, Zosert on ziprasidone) |
| Duplicate medicine records found | 0 |
| Pages with nested links | 0 / 324 |
| Medicine linking in page areas | psychiatry courses, disease, substances, medicine pages (selected fields) |
| Recognised entity kinds | 1 / 8 (medicines; diseases, symptoms, investigations, receptors, classes, procedures, anatomy not started) |
| Curated cross-specialty relationships | 0 |
| Medical claims researched and verified in this project | 0 |

## 3D Anatomy

Added to the programme on 2026-12-01. Branch `fix/anatomy-smooth-explode` (own pull request).

| Item | State |
|---|---|
| Exploded view moves all systems together, eased | implemented, tested, checked in a browser |
| View widens so the exploded model stays in frame | implemented, checked in a browser at desktop size |
| Reduced-motion preference respected | implemented, not checked in a browser |
| Clicking a muscle while exploded selects the right one | planned: picking still uses the unexploded positions |
| Frame rate on a real phone | not measured |

## Open decisions for the owner

1. Correct the Mazetol (mirtazapine) and Zosert (ziprasidone) brand entries? See `SERVICE-INVENTORY.md` section 4.
2. Home-page anchors `/#categories`, `/#knowledge-graph`, `/#side-effects` and `/#timeline` point at sections removed by commit `bd2ba40`. Search results and the Learn page still link to them. Restore the sections, or point the links somewhere else (for example brain regions to 3D Anatomy)?
3. Replace the dead external references? Which replacements are acceptable needs checking per record.
4. Publish the local question set and suffix module?
5. Who is the clinical reviewer for curated relationships and corrections?

## Session log

### 2026-12-01
- Baseline before changes: typecheck, lint, content lock, dash lint and build clean; tests 2593 / 2596. The three failures: two Windows line-ending cases and one rate-limit timing test.
