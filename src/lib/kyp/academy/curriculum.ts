import { ACADEMY_SUBJECTS } from "./subjects";
import { CURRICULUM_FRAMEWORKS } from "./frameworks";
import type { CurriculumRow } from "./types";

/**
 * Curriculum registry (B): one row per (framework, subject) pair that has been
 * identified. Every row starts "unmapped" with null official phase and null
 * competency code. Only the Indian CBME framework is expanded for now, because
 * it is the stated primary reference; other frameworks wait for research.
 */
export function buildCurriculumRows(): CurriculumRow[] {
  return ACADEMY_SUBJECTS.map((s) => ({
    frameworkId: "fw.nmc-cbme",
    subjectId: s.id,
    kypYear: s.kypYears,
    officialPhase: null,
    competencyCode: null,
    mappingStatus: "unmapped" as const,
  }));
}

export const FRAMEWORK_COUNT = CURRICULUM_FRAMEWORKS.length;
