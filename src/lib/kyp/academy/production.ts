import type { PsychiatryCourse } from "@/lib/kyp/data/psychiatry-courses/types";
import type { CardioModule } from "@/lib/kyp/cardiology/types";
import type { ProductionEntry } from "./types";

/**
 * Content production registry (C), COMPUTED from the real registries.
 *
 * Stage rule: content that exists in the repo is "authored". A course's own
 * `status: "PUBLISHED"` field is an author declaration, not a review, so it is
 * recorded as `declaredStatus` but never promotes the stage. "reviewed" and
 * "approved" need an independent review record, passed in explicitly; none
 * exist for academy content today.
 */
export interface ReviewRecordRef {
  contentId: string;
  status: "pending" | "approved" | "rejected" | "changes-requested";
}

export function productionFromPsychiatry(
  courses: PsychiatryCourse[],
  reviews: ReviewRecordRef[] = [],
): ProductionEntry[] {
  return courses.map((c) => {
    const id = `psy.${c.slug}`;
    const approved = reviews.some((r) => r.contentId === id && r.status === "approved");
    return {
      courseId: id,
      subjectId: "subj.psychiatry",
      title: c.title,
      kind: "course" as const,
      stage: approved ? ("approved" as const) : ("authored" as const),
      declaredStatus: c.status,
      lessonGroups: c.lessonGroups.length,
      hasIndianContext: Boolean(c.indianPractice?.systemContext),
      hasInternationalContext: null, // not tracked in the course schema
      questionCount: c.microQuizzes.length + c.activeRecallQuestions.length,
      independentReviewRecord: approved,
      sourceRegistry: "psychiatry-courses",
    };
  });
}

export interface AggregateCounts {
  drugMonographs: number;
  substancePages: number;
  diseaseRecords: number;
  ecgLabLessons: number;
  anatomyStructures: number;
}

/**
 * Real content that is not a course. Counts are read from the registries by
 * the caller. These entries make "partial coverage" visible; they never count
 * as courses and are never promoted above "authored".
 */
export function productionFromAggregates(c: AggregateCounts): ProductionEntry[] {
  const base = {
    stage: "authored" as const,
    declaredStatus: null,
    lessonGroups: null,
    hasIndianContext: null,
    hasInternationalContext: null,
    questionCount: null,
    independentReviewRecord: false,
  };
  return [
    {
      ...base,
      courseId: "agg.drug-monographs",
      subjectId: "subj.pharmacology",
      title: "Drug monographs",
      kind: "monograph-set",
      itemCount: c.drugMonographs,
      coverageNote: "Psychiatric drugs plus propranolol. Not general MBBS pharmacology (no autonomic, antimicrobial, chemotherapy, endocrine or most cardiovascular drugs).",
      sourceRegistry: "drugs",
    },
    {
      ...base,
      courseId: "agg.substance-pages",
      subjectId: "subj.forensic-medicine-toxicology",
      title: "Substance pages",
      kind: "monograph-set",
      itemCount: c.substancePages,
      coverageNote: "Alcohol, opioids and cannabis only; written for psychiatry, not a toxicology course.",
      sourceRegistry: "substances",
    },
    {
      ...base,
      courseId: "agg.disease-records",
      subjectId: "subj.psychiatry",
      title: "Disease records",
      kind: "monograph-set",
      itemCount: c.diseaseRecords,
      coverageNote: "One disease hub (major depressive disorder).",
      sourceRegistry: "diseases",
    },
    {
      ...base,
      courseId: "agg.ecg-lab-lessons",
      subjectId: "subj.cardiology",
      title: "ECG Lab introductory lessons",
      kind: "interactive-tool",
      itemCount: c.ecgLabLessons,
      coverageNote: "Synthetic-signal ECG teaching inside the ECG Lab; not a cardiology course.",
      sourceRegistry: "ecg-lab/content/learn",
    },
    {
      ...base,
      courseId: "agg.anatomy-3d",
      subjectId: "subj.anatomy",
      title: "3D anatomy structure registry",
      kind: "interactive-tool",
      itemCount: c.anatomyStructures,
      coverageNote: "Interactive 3D structure browser; no lesson text, histology or embryology course.",
      sourceRegistry: "anatomy/structures",
    },
  ];
}

export function productionFromCardiology(modules: CardioModule[]): ProductionEntry[] {
  return modules.map((m) => ({
    courseId: m.id,
    subjectId: "subj.cardiology",
    title: m.title,
    kind: "module-outline" as const,
    stage: "planned" as const,
    declaredStatus: null,
    lessonGroups: null,
    hasIndianContext: null,
    hasInternationalContext: null,
    questionCount: null,
    independentReviewRecord: false,
    sourceRegistry: "cardiology-modules",
  }));
}
