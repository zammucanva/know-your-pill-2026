import { ACADEMY_SUBJECTS } from "./subjects";
import { CURRICULUM_FRAMEWORKS } from "./frameworks";
import { buildCurriculumRows } from "./curriculum";
import type {
  AcademyProgress,
  ProductionEntry,
  TextbookRecord,
} from "./types";

/**
 * Progress report computed from the registries. Rules (tested):
 *  - planned or outline-only entries never count as courses created;
 *  - "reviewed" and "approved" count only entries whose stage says so, which
 *    requires an independent review record;
 *  - "acquired" and "read" count only records with that status.
 */
export function computeAcademyProgress(
  textbooks: TextbookRecord[],
  production: ProductionEntry[],
  citationsNeedingTriage = 0,
): AcademyProgress {
  const rows = buildCurriculumRows();
  const courses = production.filter((p) => p.kind === "course");
  const withContent = new Set(production.map((p) => p.subjectId));
  const withCourses = new Set(courses.map((p) => p.subjectId));
  const nameOf = (id: string) => ACADEMY_SUBJECTS.find((s) => s.id === id)?.name ?? id;

  const stageCount = (s: ProductionEntry["stage"]) =>
    courses.filter((p) => p.stage === s).length;

  return {
    generatedFrom: ["academy/subjects", "academy/frameworks", "academy/textbooks", "academy/production"],
    subjectsIdentified: ACADEMY_SUBJECTS.length,
    subjectsMappedVerified: rows.filter((r) => r.mappingStatus === "verified").length,
    frameworksIdentified: CURRICULUM_FRAMEWORKS.length,
    frameworksResearched: CURRICULUM_FRAMEWORKS.filter((f) => f.status === "structure-recorded" || f.status === "competencies-verified").length,
    frameworksLandingPageRead: CURRICULUM_FRAMEWORKS.filter((f) => f.status === "landing-page-read").length,
    textbooksIdentified: textbooks.length,
    textbooksAcquired: textbooks.filter((t) => t.acquisition === "acquired" || t.acquisition === "licensed-copy-supplied").length,
    textbooksRead: textbooks.filter((t) => t.reading === "done").length,
    chaptersProcessed: textbooks.filter((t) => t.chapterExtraction === "done").length,
    coursesAuthored: courses.length,
    moduleOutlinesPlanned: production.filter((p) => p.kind === "module-outline").length,
    lessonGroupsAuthored: courses.reduce((n, p) => n + (p.lessonGroups ?? 0), 0),
    assessmentsAuthored: courses.every((p) => p.questionCount !== null)
      ? courses.reduce((n, p) => n + (p.questionCount ?? 0), 0)
      : null,
    lessonsReviewed: stageCount("reviewed") + stageCount("approved") + stageCount("published"),
    lessonsApproved: stageCount("approved") + stageCount("published"),
    subjectsWithNoContent: ACADEMY_SUBJECTS.filter((s) => !withContent.has(s.id)).map((s) => s.name),
    subjectsWithPartialContent: [...withContent].filter((id) => !withCourses.has(id)).map(nameOf),
    subjectsWithAuthoredCourses: [...withCourses].map(nameOf),
    citationsNeedingTriage,
  };
}
