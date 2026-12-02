# KYP Pediatrics: age-group framework

Implemented in `age-groups.ts` and `age.ts`; tested in `tests/pediatrics-foundation.test.ts`.

## Bands
Seven bands: preterm neonate, term neonate, infant, toddler, preschool, school-age, adolescent. Working cut-offs (chronological days, lower inclusive, upper exclusive): neonate 0 to 28, infant 29 to 364, toddler 365 to 1095, preschool 1096 to 2190, school-age 2191 to 4382, adolescent 4383 to 6939. Preterm = gestational age at birth under 37 weeks, applied only in the first 28 days.

**Every band is marked `unverified`.** Sources disagree (WHO defines adolescence as 10 to 19 years, overlapping school-age here). A band can be promoted to `source-checked` only with a named source recorded by a person. Records that use a band for ranges, doses or milestones must name their band explicitly; bands are never merged.

## Age calculators (definitions only)
- Corrected age (days) = chronological days minus (40 minus gestational weeks) times 7.
- Postmenstrual age (weeks) = gestational age at birth plus chronological days over 7.
- Guards return typed errors: negative or non-finite age, gestational age outside 22 to 44 weeks, corrected age at 40 weeks or more ("not applicable"). They never return a number for bad input.
- The 22 to 44 week plausibility window is a guard, not a clinical statement.
- The source for the terminology is to be verified by a person.

## Not done
Birth weight, length, head circumference and percentile inputs; weight-based and BSA calculators; age-band-specific reference ranges (no data exists).
