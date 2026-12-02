import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { PG_EXAMS, getPgExam } from "@/lib/kyp/pg-exams";

describe("PG exams registry", () => {
  test("offers exactly NEET PG, INI-CET and USMLE with unique URL-safe slugs", () => {
    expect(PG_EXAMS.map((e) => e.slug)).toEqual(["neet-pg", "inicet", "usmle"]);
    for (const e of PG_EXAMS) expect(e.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(getPgExam("nope")).toBeUndefined();
  });

  test("every 'available now' link points to an existing route", () => {
    for (const e of PG_EXAMS)
      for (const l of e.availableNow) expect(existsSync(`src/app${l.href}/page.tsx`)).toBe(true);
  });
});
