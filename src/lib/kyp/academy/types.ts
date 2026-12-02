/**
 * KYP Medical Academy: master registry types.
 *
 * Three registries (textbook, curriculum, content production). Counts and
 * statuses are COMPUTED from real registries wherever possible. Nothing here
 * is a clinical claim, and nothing is "reviewed" or "approved" without a
 * review record (none exist yet for academy content).
 */

/* ---- Shared ---- */

export type VerificationStatus =
  | "unverified" // recorded by someone, not checked against the source
  | "citation-checked"; // a person opened the source and confirmed the fields

/* ---- A. Textbook registry ---- */

export type AcquisitionStatus =
  | "candidate" // named, not yet researched
  | "requires-acquisition" // known not to be freely available; owner must supply or buy
  | "open-access-confirmed" // licence read from the publisher page, URL recorded
  | "licensed-copy-supplied" // owner supplied a copy they hold rights to
  | "acquired"; // downloaded or supplied AND recorded with licence

export type WorkStatus = "not-started" | "in-progress" | "done";

export interface TextbookRecord {
  id: string; // tb.<slug>
  title: string;
  authors: string | null;
  edition: string | null;
  publisher: string | null;
  year: string | null;
  isbn: string | null;
  /** Subject ids from the master subject registry. */
  subjectIds: string[];
  countryRelevance: string[]; // e.g. ["IN", "INTL"] ; empty = unknown
  acquisition: AcquisitionStatus;
  licensing: string; // "unknown" until read from the source
  sourceUrl: string | null;
  dateAccessed: string | null;
  reading: WorkStatus;
  chapterExtraction: WorkStatus;
  contentIntegration: WorkStatus;
  verification: VerificationStatus;
  /** How KYP learned of this book. */
  origin: "kyp-course-provenance" | "kyp-cardiology-references" | "directive";
  /** Cardiology reference id when one exists (single-source drift guard). */
  cardioReferenceId?: string;
  notes?: string;
}

/* ---- B. Curriculum registry ---- */

export type FrameworkStatus =
  | "not-researched"
  | "landing-page-read" // official landing page read and its document links recorded; no document opened
  | "structure-recorded" // phase/subject structure read from the official document
  | "competencies-verified"; // per-competency codes copied verbatim by a person

export interface CurriculumFramework {
  id: string; // fw.<slug>
  country: string; // ISO-ish or "INTL"
  name: string;
  body: string;
  kind: "undergraduate-curriculum" | "standards" | "licensing-exam" | "who-resource";
  sourceUrl: string | null;
  dateAccessed: string | null;
  status: FrameworkStatus;
  notes?: string;
}

/**
 * KYP organisational years (the directive's four-year layout). This is KYP's
 * own grouping, NOT the official NMC phasing, which has not been verified.
 */
export type KypYear = 1 | 2 | 3 | 4;

export interface AcademySubject {
  id: string; // subj.<slug>
  name: string;
  department: string;
  kind: "subject" | "posting" | "cross-cutting" | "specialty";
  kypYears: KypYear[];
  parentSubjectId?: string;
  /** Specialty or sub-areas named in the directive; expandable, not exhaustive. */
  subareas: string[];
}

/** One row of the curriculum registry. NMC fields stay null until verified. */
export interface CurriculumRow {
  frameworkId: string;
  subjectId: string;
  kypYear: KypYear[];
  /** Official phase label, copied from the framework document. null until verified. */
  officialPhase: string | null;
  /** Official competency code. MUST NOT be filled from memory. */
  competencyCode: string | null;
  mappingStatus: "unmapped" | "verified";
}

/* ---- C. Content production registry ---- */

/**
 * "authored": content exists in the repo, written by KYP authors or AI.
 * That is NOT review. "reviewed" and "approved" require a review record.
 */
export type ProductionStage = "planned" | "authored" | "reviewed" | "approved" | "published";

export interface ProductionEntry {
  courseId: string; // e.g. psy.gad, cardio.m09
  subjectId: string;
  title: string;
  /**
   * course: lesson-structured course. module-outline: planned only.
   * monograph-set / interactive-tool: real content that is NOT a course and
   * never counts as one (for example drug monographs, ECG Lab lessons).
   */
  kind: "course" | "module-outline" | "monograph-set" | "interactive-tool";
  /** Number of items for aggregate entries; null for single courses. */
  itemCount?: number | null;
  /** Plain statement of what the content does and does not cover. */
  coverageNote?: string;
  /** Stage derived from evidence, never from an author-declared flag alone. */
  stage: ProductionStage;
  /** What the content's own status field claims (for transparency). */
  declaredStatus: string | null;
  lessonGroups: number | null;
  hasIndianContext: boolean | null;
  hasInternationalContext: boolean | null;
  questionCount: number | null;
  independentReviewRecord: boolean;
  sourceRegistry: string; // where the entry was read from
}

export interface AcademyProgress {
  generatedFrom: string[];
  subjectsIdentified: number;
  subjectsMappedVerified: number;
  frameworksIdentified: number;
  frameworksResearched: number;
  frameworksLandingPageRead: number;
  textbooksIdentified: number;
  textbooksAcquired: number;
  textbooksRead: number;
  chaptersProcessed: number;
  coursesAuthored: number;
  moduleOutlinesPlanned: number;
  lessonGroupsAuthored: number;
  assessmentsAuthored: number | null;
  lessonsReviewed: number;
  lessonsApproved: number;
  /** Subjects with no content record of any kind. */
  subjectsWithNoContent: string[];
  /** Subjects with only non-course content (monographs, tools, outlines). */
  subjectsWithPartialContent: string[];
  /** Subjects that have at least one authored course. */
  subjectsWithAuthoredCourses: string[];
  /** Author-tagged "textbook" citations not resolved to a book. */
  citationsNeedingTriage: number;
}
