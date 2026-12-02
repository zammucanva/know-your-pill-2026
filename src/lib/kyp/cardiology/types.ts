/**
 * KYP Cardiology: foundation schema (Phase 1).
 *
 * These are STRUCTURE types only. No clinical claim lives here. Clinical
 * records (diseases, drugs, cases, questions) will be authored later and must
 * satisfy these shapes. See docs/cardiology/KYP_CARDIOLOGY_CONTENT_SCHEMA.md.
 *
 * Reuse notes:
 *  - Review state mirrors the repo's "nothing is approved without a review
 *    record" rule (docs/four-mode-architecture.md).
 *  - Drugs are NOT redefined here; cardiology drugs reference the existing
 *    drug registry by slug (DrugRef).
 */

/** Stable, permanent identifier, e.g. "cardio.m09" or "cardio.dis.ihd.stemi". */
export type CardioId = string;

export const CARDIO_ID_PATTERN = /^cardio(\.[a-z0-9]+(-[a-z0-9]+)*)+$/;

/* ---- Modes ---- */

export const LEARNING_MODES = ["mbbs", "neet-pg", "usmle", "resident", "patient"] as const;
export type LearningMode = (typeof LEARNING_MODES)[number];

/* ---- Review workflow ---- */

export const REVIEW_STATUSES = [
  "draft",
  "ai-generated",
  "source-checked",
  "medically-reviewed",
  "approved",
  "published",
  "needs-revision",
  "archived",
] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

/** Only these statuses may be shown to learners as reviewed content. */
export const LEARNER_VISIBLE_STATUSES: readonly ReviewStatus[] = ["published"];

/* ---- Evidence / references ---- */

export type SourceTier =
  | "guideline" // 1: current applicable clinical guidelines
  | "textbook" // 2: established textbooks
  | "systematic-review" // 3
  | "primary-research" // 4
  | "educational-resource"; // 5

export interface CardioReference {
  id: CardioId;
  tier: SourceTier;
  title: string;
  authorsOrBody: string;
  editionOrDate: string;
  chapterOrSection?: string;
  doiOrUrl?: string;
  /** ISO date the KYP author last opened the source. */
  accessed?: string;
  supports: string;
  /** ISO date of the last review of this record. */
  reviewed?: string;
  /** "unverified" until a person has checked the citation against the source. */
  verification: "unverified" | "citation-checked";
}

/** A claim bound to its sources. Treatment claims MUST have >= 1 reference. */
export interface CardioClaim {
  id: CardioId;
  text: string;
  kind: "fact" | "treatment" | "diagnostic-criterion" | "epidemiology" | "emergency";
  referenceIds: CardioId[];
  status: ReviewStatus;
}

/* ---- Curriculum ---- */

export type ModuleTier = "foundation" | "clinical" | "advanced";

export interface CardioModule {
  id: CardioId;
  /** 1..24, matches the "Module NN" numbering in the master plan. */
  number: number;
  slug: string;
  title: string;
  tier: ModuleTier;
  /** Starting submodule outline; expandable, not exhaustive. */
  submodules: string[];
  /** Disease family ids this module is a primary home for. */
  diseaseFamilyIds: CardioId[];
}

/* ---- Disease registry ---- */

export type ConceptKind =
  | "disease"
  | "subtype"
  | "syndrome"
  | "complication"
  | "symptom"
  | "sign"
  | "procedure";

export interface DiseaseFamily {
  id: CardioId;
  number: number;
  name: string;
  /** Modules that teach this family. */
  moduleIds: CardioId[];
}

export interface DrugRef {
  /** Slug in the EXISTING KYP drug registry; never a second drug record. */
  drugSlug: string;
  /** false when the registry has no such drug yet (recorded as a gap). */
  existsInRegistry: boolean;
}

export interface ClaimBlock {
  /** Original KYP-written prose. */
  text: string;
  claimIds: CardioId[];
  /** Mode lenses this block may appear in; Patient needs explicit opt-in. */
  modes: LearningMode[];
}

export const DISEASE_SECTIONS = [
  "epidemiology",
  "aetiology",
  "riskFactors",
  "pathophysiology",
  "anatomy",
  "clinicalFeatures",
  "investigations",
  "diagnosticCriteria",
  "differential",
  "severity",
  "management",
  "complications",
  "prognosis",
  "prevention",
] as const;
export type DiseaseSection = (typeof DISEASE_SECTIONS)[number];

export interface DiseaseRecord {
  id: CardioId;
  name: string;
  synonyms: string[];
  kind: ConceptKind;
  familyId: CardioId;
  /** Parent record id when kind === "subtype". */
  parentId?: CardioId;
  classification?: string;
  definition: ClaimBlock;
  /** Optional sections; absent sections are omitted, never rendered empty. */
  sections: Partial<Record<DiseaseSection, ClaimBlock[]>>;
  relatedDiseaseIds: CardioId[];
  relatedDrugs: DrugRef[];
  relatedProcedureIds: CardioId[];
  assetIds: CardioId[];
  caseIds: CardioId[];
  questionIds: CardioId[];
  referenceIds: CardioId[];
  status: ReviewStatus;
}

/* ---- Curriculum mapping ---- */

export interface CompetencyMapping {
  topicId: CardioId;
  /**
   * Official NMC competency code, copied from the verified document.
   * MUST NOT be filled from memory. null = not yet verified.
   */
  code: string | null;
  curriculumSource: "NMC-CBME-2024-09-12" | "other";
  documentVerified: boolean;
  domain?: "K" | "S" | "A" | "C";
  proficiency?: "KH" | "K" | "SH" | "S" | "P";
  teachingMethods?: string[];
  assessmentMethods?: string[];
  /** true when the topic is beyond the formal undergraduate curriculum. */
  beyondUndergraduate: boolean;
}

/* ---- Assessment ---- */

export type QuestionType =
  | "sba"
  | "multi-response"
  | "vignette"
  | "image"
  | "ecg"
  | "investigation"
  | "assertion-reason"
  | "viva"
  | "short-answer"
  | "long-answer"
  | "flashcard"
  | "clinical-exam";

export interface CardioQuestion {
  id: CardioId;
  type: QuestionType;
  stem: string;
  options?: { key: string; text: string; whyWrong?: string }[];
  correctKeys?: string[];
  explanation: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  objective: string;
  moduleId: CardioId;
  topicOrDiseaseId: CardioId;
  modes: LearningMode[];
  referenceIds: CardioId[];
  status: ReviewStatus;
  /** Always "original": copied bank content is not allowed. */
  origin: "original";
}

/* ---- Visuals ---- */

export type AssetKind =
  | "illustration"
  | "diagram"
  | "histology"
  | "pathology"
  | "ecg"
  | "echo"
  | "radiology"
  | "model-3d"
  | "simulation"
  | "animation";

export interface VisualAsset {
  id: CardioId;
  kind: AssetKind;
  title: string;
  explanation: string;
  objective: string;
  labels: string[];
  /** "illustrative" for drawn/generated; "clinical-recording" only for real, sourced material. */
  authenticity: "illustrative" | "synthetic-waveform" | "clinical-recording";
  provenance: string;
  license: string;
  status: ReviewStatus;
}
