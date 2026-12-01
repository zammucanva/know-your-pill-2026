# KYP connected medical knowledge ecosystem: proposal

Status: **proposal**. Nothing in sections C to I is implemented unless `DASHBOARD.md` says so. Date: 2026-12-01. Baseline: `05121ad`.

## A. Executive summary

KYP already has strong parts: 145 psychiatric medicine lessons, 109 psychiatry courses, a derived knowledge graph, universal search, practice and study tools, ECG and anatomy tools. They are weakly joined. A medicine named in a course is usually plain text, a medicine has no identifier beyond its page address, and most conditions named in drug records lead nowhere.

The plan is to add one thin identity and relationship layer over the existing content, then use it everywhere: one permanent record per medicine, one component that links entity names, one search that understands names and aliases, and one registry of reviewed relationships. No second app, no new content database, no change to existing page addresses.

Honest scope limit: Cardiology and Pediatrics do not exist as content today. Cardiology is the ECG Lab; Pediatrics is 14 child psychiatry courses. Linking can connect what exists now. New specialty content needs its own research and review and will not appear as empty pages.

## B. Current platform audit

Full detail: `SERVICE-INVENTORY.md`, `reports/ecosystem/inventory.json`, `reports/ecosystem/link-report.md`.

Key facts:
1. 31 page files, 14 API route files, 7 database models (accounts and activity only).
2. Content is TypeScript in `src/lib/kyp/data`, content-locked.
3. Medicine identity is the `slug`. No duplicate slugs or generic names.
4. 540 brand strings, 486 distinct. 24 records carry "Not marketed in India" as a brand. Two conflicting brands (Mazetol, Zosert).
5. 709 related-drug entries, none with a broken slug; 47 name an existing record without linking it; 228 of 702 resolved pairs are one-way.
6. 472 related-condition entries, 345 distinct names, 11 with a link.
7. One disease record. No specialty identifier.
9. The header search showed invisible results on the live site (fixed on the branch).
10. Search results for brain regions, pathways, side effects and drug classes can point at home-page sections that no longer exist.
8. 162 course statements in 71 courses may wrongly say a medicine has no KYP lesson.

## C. Proposed architecture

Keep the current destinations. Do not add top-level navigation until a destination has content.

| Need in the brief | Where it lives |
|---|---|
| Drugs and Pharmacology | existing `/drugs`, extended with class, suffix and mechanism views |
| Psychiatry | existing `/psychiatry` |
| Diseases and Conditions | existing `/diseases/[slug]` plus an index at `/diseases` once there is more than one useful entry; conditions covered by a psychiatry course point to that course |
| Cardiology | ECG Lab now; a specialty page only after verified cardiac content exists |
| Pediatrics | child and adolescent psychiatry group now; same rule |
| Clinical Learning, MCQ practice | existing `/learn`, `/study`, `/quiz` |
| Investigations | entity type in the registry first; pages later |

Layers:

```
content (locked, unchanged)
   -> entity layer      src/lib/kyp/entities   (ids, names, aliases, routes)
   -> relationships     derived from record fields + curated, reviewed edges
   -> consumers         entity links, related panels, search, sitemap, reports
```

## D. Universal drug identity

**Permanent ID.** An append-only map `slug -> kyp-drug-NNNN`, kept outside the content-locked folder. IDs are never reused or renumbered. The slug stays as the URL and as the key in saved user data. A test fails if a record lacks an ID or two share one.

**Canonical record.** The existing `Drug` record stays the single source for class, mechanism, indications, contraindications and adverse effects. The entity layer holds identity only and never copies medical facts.

**Names and aliases.** Each name has a type (generic, brand, spelling variant, abbreviation, synonym), an origin (record field or curated) and a state (accepted, disputed, excluded).
- Brands are read from the records; placeholders are excluded.
- A name that maps to more than one entity is shown as a choice, never opened automatically.
- Disputed names (currently Mazetol under mirtazapine and Zosert under ziprasidone) never resolve to the disputed record.
- Curated aliases (for example "valproic acid", "paracetamol-style" regional spellings, "5-HT") need a recorded basis.

**Combinations and related actives.** Combination products, salts, isomers and metabolites (for example nortriptyline and amitriptyline, dexmethylphenidate and methylphenidate) are separate entities joined by an explicit relationship, not merged.

**Clickable recognition.** One component, `EntityText`, takes plain text and returns text with links:
- whole-word, longest-match first, hyphen-aware;
- first mention in each block of text only;
- never links the page's own entity, and never inside headings, buttons, existing links, or quiz answer options before the answer is shown;
- skips disputed and ambiguous names;
- ordinary words are linked only from an allow-list.

## E. Cross-specialty relationships

An edge is `{ from, relation, to, basis, evidence, review }`.

- `basis: "record"` — taken from a structured field (indication, related condition, related drug, interaction, side effect). Evidence is the field itself. Shown in both directions with the same wording of the relation (for example "listed indication", "off-label use named in the lesson").
- `basis: "curated"` — written by hand. Needs a source and a review entry before it is shown.
- Co-mention of two terms never creates an edge.
- Indication status is preserved: an off-label use must not appear as a plain "treatment".

Priority bridges, all using what exists:
1. Psychiatry courses and medicines.
2. Medicines with QT or cardiac warnings and the ECG Lab (QT content), only where the drug record states the risk.
3. Child and adolescent psychiatry and medicines with age statements in their records.
4. Substance modules and the substance-use courses.

Related panels appear only when they have verified edges.

## F. Search and navigation

Extend the existing engine (`lib/kyp/search.ts`); do not add another.
- Exact generic or accepted alias ranks the canonical record first.
- Typo tolerance (small edit distance) only for longer queries and only after exact and prefix matches.
- Disambiguation row when an alias has several targets.
- Categories already grouped in the modal; add receptor, investigation and question entries when they have real destinations.
- Remove placeholder brand text from the index.
- Keep the client index small and generated, with the current drift test.

Navigation: no new top-level items in this phase. Discovery happens through search, in-text links and related panels.

## G. Research and evidence workflow

Perplexity Pro: **no integration or connector is available in the working session.** It has not been used. Other tools: web search, page fetch, and the repository's existing DailyMed scripts.

For each claim that is new or changed:
1. state the claim;
2. find the primary or authoritative source (regulatory label, guideline, standard textbook the owner holds, systematic review);
3. cross-check with an independent source;
4. check currency;
5. record it in the existing evidence registry (`lib/kyp/evidence`) with date and review state;
6. flag disagreement;
7. publish only after review by the owner or a named clinical reviewer.

Retailer pages can raise a question but cannot settle it. The user states permission exists for the intended source material; provenance records are kept, and nothing restricted goes into this public repository.

## H. Technical architecture

- **Database:** no schema change. Saved progress and bookmarks keep `(type, slug)`.
- **New code:** `src/lib/kyp/entities/` (`ids.ts`, `aliases.ts`, `registry.ts`, `relationships.ts`, `tokenize.ts`), `src/components/kyp/ui/entity-text.tsx`, `related-panel.tsx`.
- **Client size:** pages must not import the 145-record registry into the browser. The client gets a generated name-to-route table, following the pattern already used for search and the drug catalogue.
- **Rendering:** link during server rendering or static export where possible, so links work without JavaScript and the checker can see them.
- **APIs:** none new.
- **Registries:** IDs and aliases are hand-maintained and test-pinned; the link registry is generated.
- **Routing:** no existing route changes.
- **Review workflow:** a file-based queue (disputed aliases, curated edges awaiting review, content conflicts) with a generated report. No admin web interface until there is more than one reviewer.
- **Migration:** additive. Each phase can be removed without touching content.

## I. User experience

Journeys:
1. Search "amitriptyline" or an accepted brand, open the profile, follow a listed condition or class.
2. Read a psychiatry course, tap a medicine name, return with Back to the same place.
3. Read a medicine with a cardiac warning, open the related ECG exercise.

Rules: existing tokens, typography and themes; links styled as quiet underlines, not coloured chips; no neon or metallic gold; keyboard focus visible; touch targets adequate on mobile; related panels collapse on small screens; no hover-only information.

## J. Security and content integrity

- Content lock stays. Any change to locked files needs a reviewed reason and a deliberate baseline update.
- Medical statements are never changed silently; conflicts are recorded first.
- Generated links are built from the registry only, never from user input.
- CSP and authentication are untouched. Database, row-level security, password and Firebase settings stay with the owner.
- The repository is public: no credentials, personal data or restricted source files.
- Git history is the audit log; no force pushes.

## K. Implementation roadmap

| Phase | Deliverable |
|---|---|
| 0 | Baseline checks, backup bundle |
| 1 | Inventory, link checker, link report |
| 2 | This proposal and the dashboard |
| 3 | Permanent IDs, alias registry, entity registry, tests |
| 4 | `EntityText`; medicines first in psychiatry courses, diseases, substances, drug pages; then classes and conditions |
| 5 | Search: aliases, typo tolerance, disambiguation |
| 6 | Relationship registry and related panels |
| 7 | Class, suffix and mechanism views under `/drugs` |
| 8 | Fix confirmed broken links; check in CI |
| 9 | Evidence work and owner review of flagged items |
| 10 | Full QA: tests, build, browser checks at desktop, tablet and mobile, keyboard |
| 11 | Pull request, CI, merge by the owner, production checks |
| 12 | Documentation |

Work goes on `feat/knowledge-ecosystem`. Production changes only when it is merged.

## L. Acceptance criteria

| Phase | Passes when |
|---|---|
| 3 | every record has one unique ID; every accepted alias resolves to exactly one entity or is listed as ambiguous; disputed names do not resolve |
| 4 | linking tests cover word boundaries, hyphenated and combination names, self-links and first-mention rule; unlinked mention counts in the link report fall; no layout or console errors |
| 5 | exact generic and accepted brand rank the canonical record first; one-letter typos of long names still find it; keyboard and mobile checks pass |
| 6 | every displayed edge has a basis; both directions resolve; no edge from co-mention |
| 7 | views are generated from records; suffix statements are reviewed before publishing |
| 8 | zero internal links to missing routes in CI |
| 10 | content lock, typecheck, lint, tests, build, static export all pass |
| 11 | CI green, production pages and search checked |

## M. Risks and dependencies

| Risk | Response |
|---|---|
| Wrong alias sends a reader to the wrong medicine | disputed and ambiguous states, tests, review list |
| Look-alike names | longest match, boundary tests, no fuzzy matching in in-text linking |
| Too many links | first mention per section, allow-list |
| Bundle growth | generated tables, size check in tests |
| Quizzes giving away answers through links | no links in options before answering |
| New specialty content without review | not published |
| Open pull request 129 touches wording and counts | keep identity work in new files; merge main before the pull request |
| No clinical reviewer named | curated edges and corrections stay pending |
| Perplexity Pro not available | stated; other sources used |

## N. Rollback

- Baseline bundle of the full repository saved locally before work started.
- All work is additive on a feature branch; unmerged work cannot affect production.
- After merge: revert the merge commit; Vercel can also restore the previous deployment.
- Entity linking sits behind one component, so it can be switched to plain text in one place.
- No database migration, so no data rollback is needed.
