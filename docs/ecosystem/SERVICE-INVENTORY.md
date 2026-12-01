# KYP service and module inventory

Audit date: 2026-12-01. Baseline commit: `05121ad` (main). Counts come from `bun scripts/audit/inventory.ts` (`reports/ecosystem/inventory.json`); link results from `reports/ecosystem/link-report.md`. Descriptions come from reading the source; behaviour that was not exercised in a browser during this audit is not claimed as verified.

Production: https://know-your-pill-2026.vercel.app (standalone, with API). Mirror: GitHub Pages static export (no API). The repository is public.

Status words: **Live** = built and routed. **Partial** = built, with a stated content or function gap.

## 1. Platform totals

| Item | Count |
|---|---|
| Page files | 31 |
| API route files / handlers | 14 / 21 |
| Medication records | 145 (32 `drugClass` ids, 40 class labels) |
| Psychiatry courses | 109 |
| Disease records | 1 |
| Substance records | 3 |
| Drug and disease micro-quizzes | 1,650 (content-lock count) |
| Search entries | 340 |
| Database models | 7 (User, Session, PasswordResetToken, LoginAttempt, Progress, Bookmark, SearchHistory) |

The database stores account and activity data only. All medical content is TypeScript under `src/lib/kyp/data`, protected by `scripts/content-lock.ts`.

## 2. Services and modules

### 2.1 Home and entry
- **Purpose:** landing page and cinematic entry.
- **Routes:** `/`, `/enter`.
- **Functions:** hero search form, medication, psychiatry, substance and neuroscience sections, FAQ, emergency section.
- **Data:** generated client summaries, `data/platform.ts`.
- **Related:** every module below. **Internal links:** navbar, footer, section cards. **External:** footer GitHub and e-mail links.
- **Dependencies:** framer-motion, search modal, theme provider.
- **Status:** Live. **Problems:** footer lists a hand-picked set of 16 medicines that must be kept in step by hand. **Improve:** derive from the registry.

### 2.2 Medication Library (the existing drugs and pharmacology destination)
- **Purpose:** authoritative medicine knowledge.
- **Routes:** `/drugs`, `/drugs/[slug]` (145), `/drugs/class/[classId]` (40).
- **Functions:** guided lessons, learner modes (Patient, MBBS, NEET-PG, Resident), mechanism visuals, interactions, monitoring, references, MCQs, knowledge chain, related drugs.
- **Data:** `data/drugs/*.ts`, `knowledge/graph.ts` (derived), `evidence/`.
- **Related:** Compare, Interactions, Practice, Psychiatry, Synapse Studio. **External:** reference URLs (317 of 1,235 reference entries carry one).
- **Dependencies:** drug taxonomy, mechanism canvas, progress store.
- **Status:** Live for psychiatric medicines only.
- **Problems:** no permanent drug ID (the slug is the only identifier); psychotropics only, so no cardiac, paediatric or general pharmacology; `relatedConditions` link to a page in 11 of 472 entries; one brand-name error candidate (section 4).
- **Improve:** canonical ID and alias registry, entity links, suffix explorer. Keep `/drugs` as the single drug destination; do not add a second one.

### 2.3 Psychiatry
- **Purpose:** structured psychiatry curriculum.
- **Routes:** `/psychiatry`, `/psychiatry/library`, `/psychiatry/[slug]` (109 courses), `/psychiatry/self-test`.
- **Data:** `data/psychiatry-courses/*.ts`, `lib/oxford/*`, note corpus in `download/kyp-notes/`.
- **Related:** Medication Library, Substances, Diseases, Practice. **Internal links:** per-course knowledge graph. **External:** none rendered as links found in source.
- **Dependencies:** course view components, learner modes.
- **Status:** Live. Child and adolescent psychiatry (14 courses) is the only paediatric content.
- **Problems:** 162 course strings in 71 courses say KYP has no lesson or page and name a medicine that now has a record. Some may be partly true (the same sentence can name several medicines). They need review, not automatic editing.
- **Improve:** link medicine names; review the "no lesson yet" statements.

### 2.4 Diseases
- **Routes:** `/diseases/[slug]` (1: major depressive disorder).
- **Data:** `data/diseases/`. **Related:** medicines, psychiatry, practice.
- **Status:** Partial. One record; drug data names 345 distinct related conditions that have no disease page. No disease directory page.
- **Improve:** disease identity registry that maps condition names to existing psychiatry courses before any new page is written.

### 2.5 Substances
- **Routes:** `/substances/[slug]` (alcohol, opioids, cannabis); home anchor `/#substances`.
- **Data:** `data/substances/`. **Status:** Partial (3 modules).
- **Problems:** psychiatry has 10 substance-use courses that are a separate surface for the same topics. **Improve:** cross-link both ways.

### 2.6 Patient guides
- **Route:** `/medicine`. **Data:** derived from the drug registry; `lib/kyp/patient/`.
- **Status:** Live; plain-language review coverage is tracked in `reports/medication-audit/`.

### 2.7 Learn and Study Mode
- **Routes:** `/learn`, `/study`, `/study/review`, `/study/mistakes`, `/study/analytics`.
- **Functions:** continue learning, daily plan, retention review, mistake book, topic accuracy.
- **Data:** device storage (`kyp:progress:v1`, `kyp:retention:v1`), `/api/progress` when signed in.
- **Dependencies:** progress store, retention engine. **Status:** Live.
- **Problems:** `/learn` and `/study` overlap in purpose. **Improve:** leave as is until usage shows a reason to merge.

### 2.8 Practice
- **Routes:** `/quiz`, `/quiz/custom`, `/quiz/factory`, `/psychiatry/self-test`.
- **Data:** drug and disease micro-quizzes, Stahl MCQ bank (`stahl-mcqs/`), psychiatry self-test items, question factory.
- **Status:** Live. **Problems:** 13 quiz ids (for example `quiz-mechanism`) are reused across records, so a quiz id alone does not identify a question; no cardiology or paediatrics question sets.

### 2.9 Compare and Interactions
- **Routes:** `/compare`, `/compare/classes`, `/interactions`.
- **Data:** `drug-catalog-generated.ts` then per-drug lazy load; `interactions/engine.ts`; `concerns/`.
- **Status:** Live. Interaction results are limited to what the library's own records state.

### 2.10 Visual tools
- **3D Anatomy** `/anatomy`: three.js atlas, brain mode, links to lessons. Data `lib/anatomy/`, `public/models/`. Live.
- **Synapse Studio** `/synapse-studio`: 2D drug-action animations. Data `lib/kyp/synapse-studio.ts`, `public/synapse-studio/`. Live.
- **ECG Lab** `/ecg-lab`: synthetic ECG simulator, exercises, rhythm challenge, virtual patients. Live. It is the only cardiology-facing surface. Its Medication Center ships with **no** medicine profiles by design (verified sources required), so it does not create a second drug registry.

### 2.11 Universal search
- **Where:** search modal on all pages (Ctrl+K), home hero form.
- **Data:** `search-index-generated.ts` (340 entries); engine `lib/kyp/search.ts` (8 ranking tiers, multi-word AND, display cap).
- **Status:** Live. The defects listed in `reports/universal-search-audit.md` were addressed by the engine now in `search.ts`.
- **Found in the browser (2026-12-01):** the header search bar rendered results invisible, on the live site as well; fixed on the branch. Search entries for brain, pathway, side-effect and some class records point at home sections removed by commit `bd2ba40`.
- **Gaps before this branch:** no typo tolerance; no alias registry beyond per-record keywords; no entries for individual receptors, investigations or questions; the placeholder text "Not marketed in India" is indexed as a brand keyword.

### 2.12 Accounts and dashboard
- **Routes:** `/welcome`, `/dashboard`, `/reset`.
- **API:** `/api/auth/{signup,login,google,session,role,account}`, `/api/auth/password/{change,forgot,reset}`.
- **Data:** PostgreSQL through Prisma; Firebase for Google sign-in; Resend for e-mail.
- **Status:** Live on Vercel; disabled in the static mirror. Settings for Supabase, passwords, row-level security and Firebase are owned by the project owner and are outside this work.

### 2.13 Activity APIs
- `/api/progress`, `/api/bookmarks`, `/api/bookmarks/check`, `/api/search-history`, `/api` (root).
- Records are keyed by `(type, slug)` where type is `drug`, `substance` or `disease`. **Any identifier work must keep slugs unchanged**, or saved user data breaks.

### 2.14 Legal and SEO
- `/legal/terms`, `/legal/privacy`, `/sitemap.xml`, `robots.txt`, JSON-LD (`lib/kyp/structured-data`). Live.

### 2.15 Quality and administration
- No administrative web interface exists. Review state lives in code and reports (`evidence/review-record.ts`, `evidence/review-packet.ts`, `docs/medical-content-governance.md`).
- Checks: content lock, typecheck, lint, dash lint, four-mode audit, OSV audit, `bun test`, build, static export (`.github/workflows/ci.yml`).

## 3. Identifiers and registries

| Entity | Identifier today | Registry | Gap |
|---|---|---|---|
| Medicine | `slug` | `data/drugs/index.ts` | no permanent ID, no curated alias list |
| Brand | free string | `brandNames`, `indianPractice.brands` | 540 strings, 486 distinct; placeholders mixed in |
| Drug class | `drugClass` id and label | `class-id.ts`, `drug-taxonomy.ts`, `classes.ts` | 32 ids but 40 labels |
| Disease | `slug` | `data/diseases/index.ts` | 1 record; condition names elsewhere are free text |
| Psychiatry topic | `slug` | `psychiatry-courses/index.ts` | not connected to disease identity |
| Receptor, transporter, neurotransmitter | id | `knowledge/graph.ts` | derived from the original 12-drug set; no pages |
| Specialty | none | none | psychiatry is implicit in routes |
| Investigation, symptom, procedure | none | none | not modelled |

## 4. Findings that need a person's decision

1. **Possible medication-safety error (not edited).** `data/drugs/mirtazapine.ts` lists "Mazetol (Cipla), 15 mg, 30 mg" as an Indian mirtazapine brand. `data/drugs/carbamazepine.ts` lists Mazetol as a carbamazepine brand, and retailer listings found by web search on 2026-12-01 ([1mg](https://1mg.com/drugs/mazetol-200-tablet-48863), [PharmEasy](https://pharmeasy.in/online-medicine-order/mazetol-200mg-strip-of-10-tablets-201), [Apollo Pharmacy](https://www.apollopharmacy.in/medicine/mazetol-400mg-tablet)) describe carbamazepine. These are retailer listings, not a product label. **Proposed correction:** remove Mazetol from the mirtazapine brand list and its two prose mentions, after confirmation against an official Indian source. Until then the alias registry must not resolve Mazetol to mirtazapine.
2. **Second possible brand error (not edited).** `data/drugs/ziprasidone.ts` lists "Zosert / Ziprasid" as ziprasidone brands. The sertraline record lists Zosert, and retailer listings found by web search on 2026-12-01 ([Apollo Pharmacy](https://www.apollopharmacy.in/otc/zosert-50mg-tablet), [PharmEasy](https://pharmeasy.in/online-medicine-order/zosert-50mg-tablet-25354)) describe sertraline. **Proposed correction:** remove Zosert from the ziprasidone record after confirmation.
3. The other brand names come from the records and have not been checked against an external source. Two errors found by cross-record comparison suggest an external check of the whole list is worthwhile.
4. The "no KYP lesson yet" statements in psychiatry courses (section 2.3).
5. Whether the untracked local question set and suffix study module are to be published. Neither is in Git.
