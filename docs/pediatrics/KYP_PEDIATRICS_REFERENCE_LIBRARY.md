# KYP Pediatrics: reference library

Register: `src/lib/kyp/pediatrics/references.ts` (10 candidate textbooks), tested in `tests/pediatrics-references.test.ts`. Searched 2026-12-02.

## Status in one line
Ten books identified from publisher and retailer listings. **None acquired, none read, no chapter mapping, nothing verified beyond a listing.** No page numbers, quotations or textbook content are recorded anywhere.

## What the brief asked and what was done
| Ask | State |
|---|---|
| Title, editor, edition, publisher, ISBN, year | Done from listings. All ten ISBN-13 check digits validate (tested). Years conflict between listings for several books, so they are noted, not asserted. |
| Use "linked publisher pages" | No links were included in the message. Editions were found by web search of publisher shops (Elsevier, McGraw Hill) and, for Ghai and Clinical Paediatrics, retailers only. |
| Map chapters to the 24 modules | **Not done.** Tables of contents were not obtained and chapter titles are not recorded from memory. Needs a licensed copy or publisher TOC. |
| Diseases, cases, investigations, diagrams per book | Not done, same reason. The register holds only each book's intended use from the owner's brief and the module numbers it is meant to support. |
| Chapter-level attribution | Schema is ready (sourceRefSchema plus a section field to add); no entries. |
| Original explanations linked to references | No content written yet. |
| Flag outdated recommendations, verify against current guidance | Edition flags below. Clinical verification against official guidance has not started. |

## The ten books (listing facts only)
| # | Title | Edition | Publisher | ISBN-13 (print) | Flag |
|---|---|---|---|---|---|
| 1 | Nelson Textbook of Pediatrics | 22nd | Elsevier | 9780323883054 | Listing dates conflict (2024 vs 2025) |
| 2 | Ghai Essential Pediatrics | 10th | CBS Publishers | 9789354665073 | Retailer-only; years 2023 to 2025 across sellers |
| 3 | Illustrated Textbook of Paediatrics | 6th | Elsevier | 9780702081804 | **A 7th edition is listed for 2026** |
| 4 | Rudolph's Pediatrics | 24th | McGraw Hill | 9781264277582 | Dates vary |
| 5 | Avery's Diseases of the Newborn | 11th | Elsevier | 9780323828239 | None |
| 6 | CURRENT Diagnosis & Treatment: Pediatrics | 27th | McGraw Hill | 9781265739898 | Editor list unverified |
| 7 | Clinical Paediatrics: History Taking and Case Discussion | unverified | unverified | 9789351296522 | **Single retailer source; do not use fields until confirmed** |
| 8 | Guyton and Hall Textbook of Medical Physiology | 15th | Elsevier | 9780443111013 | None |
| 9 | Netter Atlas of Human Anatomy | 9th | Elsevier | 9780443118685 | Several 9th-edition versions and ISBNs; adult anatomy |
| 10 | The Harriet Lane Handbook | 24th | Elsevier | 9780443287510 | **Dosing source: use only from a verified copy with dose records and qualified review** |

## Access and licensing
Nothing was purchased or downloaded. Digital access routes seen in listings: Elsevier eBooks on VitalSource, McGraw Hill eBook and ClinicalKey-type library access. Whether the project or its institution holds any licence is unknown; the owner must say. Textbook text and figures must not be reproduced; KYP content is original and cites the source.

## Currency rule
A publication date is not evidence that a recommendation is current. Every clinical statement drawn from a book needs a check against the current official source (NMC, MoHFW, IAP, WHO, CDC, AAP as relevant) before review. Immunisation schedules and doses are never taken from a textbook alone.

## Next steps
1. Owner confirms which editions the project can legitimately access (and whether the 7th edition of the Lissauer text should replace the 6th).
2. For each accessible book, record chapter and section titles from its own contents page, never from memory.
3. Map sections to modules; create source records (`sourceRefSchema`) per cited section.
4. Official guidance sources (NMC, IAP, National Immunisation Schedule, WHO growth) need their own register entries, retrieved by a person.
