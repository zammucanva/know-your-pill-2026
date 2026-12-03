/**
 * A medication course's quiz score is recorded only after the reader has
 * answered every question the page counts, so the page must count exactly
 * the questions it shows.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "fs";
import { join } from "path";
import { drugs } from "../src/lib/kyp/data/drugs/index";
import { inCourseQuizzes, QUIZ_RENDER_SECTIONS } from "../src/lib/kyp/in-course-quizzes";

const page = readFileSync(join(process.cwd(), "src/app/drugs/[slug]/page.tsx"), "utf8");

describe("in-course quizzes", () => {
  test("the page renders a quiz slot for exactly the counted sections", () => {
    const slots = [...page.matchAll(/\{quizAfter\("([^"]+)"\) &&/g)].map((m) => m[1]);
    expect(slots.sort()).toEqual([...QUIZ_RENDER_SECTIONS].sort());
    expect(page).toContain("const renderedQuizCount = shownQuizzes.size;");
  });

  test("shows the first quiz per section and counts no others", () => {
    const quiz = (id: string, afterSectionId: string) => ({
      id,
      afterSectionId,
      question: id,
      options: ["a", "b", "c", "d"],
      correctIndex: 0,
      explanation: "",
    });
    const shown = inCourseQuizzes([quiz("a", "timeline"), quiz("b", "timeline"), quiz("c", "top")]);
    expect([...shown.values()].map((q) => q.id)).toEqual(["a"]);
  });

  test("every medication's shown quizzes have distinct ids, so a full pass is reachable", () => {
    for (const drug of drugs) {
      const ids = [...inCourseQuizzes(drug.microQuizzes ?? []).values()].map((q) => q.id);
      expect({ slug: drug.slug, distinct: new Set(ids).size }).toEqual({ slug: drug.slug, distinct: ids.length });
    }
  });
});
