/**
 * KYP Pediatrics: shared types.
 * Nothing here is clinical content. Records built from these types start
 * unreviewed and carry no claim of medical approval.
 */

export const REVIEW_STATES = [
  "draft",
  "ai-generated",
  "source-checked",
  "medically-reviewed",
  "approved",
  "published",
  "needs-revision",
  "archived",
] as const;
export type ReviewState = (typeof REVIEW_STATES)[number];

/** States that assert a qualified person reviewed the record. */
export const REVIEWED_STATES: readonly ReviewState[] = ["medically-reviewed", "approved", "published"];

export type ModuleSection = "foundations" | "systems" | "special";

export interface PedModule {
  id: string; // ped.m01 ... ped.m24
  number: number;
  slug: string;
  title: string;
  section: ModuleSection;
  /** Starting outline only. No claim of completeness or NMC coverage. */
  topics: string[];
  /** Plain-string IDs of related modules or families in other specialties. Not resolved here. */
  crossLinks: string[];
  /** Families in this specialty's disease registry. */
  diseaseFamilyIds: string[];
}

export interface DiseaseFamily {
  id: string; // ped.fam.*
  title: string;
}

export type AgeBandId =
  | "preterm-neonate"
  | "term-neonate"
  | "infant"
  | "toddler"
  | "preschool"
  | "school-age"
  | "adolescent";

/** Where a band's cut-offs come from. All are "unverified" until a person checks a named source. */
export type SourceStatus = "unverified" | "source-checked";

export interface AgeBand {
  id: AgeBandId;
  label: string;
  /** Chronological age bounds in days. lower inclusive, upper exclusive. null = no bound. */
  lowerDays: number | null;
  upperDays: number | null;
  /** Bands defined by gestational age at birth rather than chronological age. */
  gaWeeksBelow?: number;
  sourceStatus: SourceStatus;
  note: string;
}
