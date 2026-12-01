/**
 * Which micro-quizzes a medication course actually shows.
 *
 * The drug page renders at most ONE quiz after each of these sections (the
 * first one tagged for it). A course quiz score is only recorded once the
 * reader has answered as many questions as the page counts, so the count
 * must come from this same selection: counting every tagged question made
 * the score unreachable whenever a section had more than one.
 */
import type { MicroQuiz } from "@/lib/kyp/data/types";

export const QUIZ_RENDER_SECTIONS = [
  "mechanism",
  "timeline",
  "side-effects",
  "monitoring",
  "contraindications",
  "evidence-practice",
] as const;

/** Section id → the quiz shown after it. */
export function inCourseQuizzes(quizzes: readonly MicroQuiz[]): Map<string, MicroQuiz> {
  const shown = new Map<string, MicroQuiz>();
  for (const section of QUIZ_RENDER_SECTIONS) {
    const quiz = quizzes.find((q) => q.afterSectionId === section);
    if (quiz) shown.set(section, quiz);
  }
  return shown;
}
