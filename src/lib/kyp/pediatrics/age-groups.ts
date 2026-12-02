import type { AgeBand } from "./types";

/**
 * KYP working age bands. The cut-offs are conventions, NOT verified against a
 * named source: sources differ (for example WHO defines adolescence as 10 to 19
 * years, which overlaps the school-age band here). Each band records
 * sourceStatus "unverified" so nothing downstream can present them as settled.
 *
 * Bands partition chronological age for children born at term. Preterm status
 * is a separate axis (gestational age at birth) and is applied only in the
 * neonatal period. Reference ranges, doses and milestones must NOT be shared
 * across bands without an explicit justification record.
 */
export const AGE_BANDS: AgeBand[] = [
  { id: "preterm-neonate", label: "Preterm neonate", lowerDays: 0, upperDays: 28, gaWeeksBelow: 37, sourceStatus: "unverified", note: "Gestational age at birth below 37 weeks, first 28 days. Use corrected and postmenstrual age beyond that." },
  { id: "term-neonate", label: "Term neonate", lowerDays: 0, upperDays: 29, sourceStatus: "unverified", note: "Day 0 to day 28 inclusive, born at 37 weeks or more." },
  { id: "infant", label: "Infant", lowerDays: 29, upperDays: 365, sourceStatus: "unverified", note: "Day 29 up to but not including 1 year." },
  { id: "toddler", label: "Toddler", lowerDays: 365, upperDays: 1096, sourceStatus: "unverified", note: "1 year up to but not including 3 years (365 days to 1095 days)." },
  { id: "preschool", label: "Preschool child", lowerDays: 1096, upperDays: 2191, sourceStatus: "unverified", note: "3 years up to but not including 6 years." },
  { id: "school-age", label: "School-age child", lowerDays: 2191, upperDays: 4383, sourceStatus: "unverified", note: "6 years up to but not including 12 years." },
  { id: "adolescent", label: "Adolescent", lowerDays: 4383, upperDays: 6940, sourceStatus: "unverified", note: "12 years up to but not including 19 years. WHO uses 10 to 19; reconcile before use." },
];
