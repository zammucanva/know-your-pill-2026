/**
 * The NMC structure file and the source log: internal consistency only.
 * These tests do not check the numbers against the NMC document (that needs the
 * PDF); they stop the file contradicting itself and keep the claims honest.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, readdirSync } from "fs";
import { join } from "path";

const read = (name: string) => JSON.parse(readFileSync(join(process.cwd(), "data/academy", name), "utf8"));
const structure = read("nmc-structure.json");
const log = read("source-log.json");

describe("NMC structure file", () => {
  const volumes = structure.subjectTotals.volumes as {
    statedTopics: number;
    statedCompetencies: number;
    subjects: { name: string; code: string; topics: number; competencies: number }[];
  }[];

  test("each volume's stated totals equal the sum of its subjects", () => {
    for (const v of volumes) {
      expect(v.subjects.reduce((n, s) => n + s.topics, 0)).toBe(v.statedTopics);
      expect(v.subjects.reduce((n, s) => n + s.competencies, 0)).toBe(v.statedCompetencies);
    }
  });

  test("19 subjects, 404 topics and 2,781 competencies across the three volumes", () => {
    expect(volumes.flatMap((v) => v.subjects)).toHaveLength(19);
    expect(volumes.reduce((n, v) => n + v.statedTopics, 0)).toBe(404);
    expect(volumes.reduce((n, v) => n + v.statedCompetencies, 0)).toBe(2781);
  });

  test("subject codes are unique and two or three capital letters", () => {
    const codes = volumes.flatMap((v) => v.subjects.map((s) => s.code));
    expect(new Set(codes).size).toBe(codes.length);
    for (const c of codes) expect(c).toMatch(/^[A-Z]{2,3}$/);
  });

  test("phase durations are as printed: 12, 12, 12 months, 1 month of electives, 18 months", () => {
    expect((structure.phases as { id: string; durationMonths: number }[]).map((p) => [p.id, p.durationMonths])).toEqual([
      ["phase-1", 12],
      ["phase-2", 12],
      ["phase-3-part-1", 12],
      ["electives", 1],
      ["phase-3-part-2", 18],
    ]);
  });

  test("the four real phases add up to 54 months; electives sit inside the last one", () => {
    const phases = structure.phases as { id: string; durationMonths: number; countedWithin?: string }[];
    const counted = phases.filter((p) => !p.countedWithin);
    expect(counted.reduce((n, p) => n + p.durationMonths, 0)).toBe(54);
    expect(phases.find((p) => p.id === "electives")?.countedWithin).toBe("phase-3-part-2");
  });

  test("who the curriculum applies to is recorded as unknown, not guessed", () => {
    expect(structure.appliesTo.status).toBe("no-applicability-sentence-found");
  });

  test("the file says no person has reviewed it and does not copy competency text", () => {
    expect(structure.verification.reviewedByAPerson).toBe(false);
    expect(JSON.stringify(structure)).not.toMatch(/Describe and discuss|Enumerate and describe/);
  });
});

describe("source log", () => {
  test("every download has a size, a page count and an honest licence flag", () => {
    for (const d of log.downloads) {
      expect(d.bytes).toBeGreaterThan(0);
      expect(d.pages).toBeGreaterThan(0);
      expect(typeof d.licenceRead).toBe("boolean");
      expect(d.fileUrl).toMatch(/^https:\/\//);
    }
  });

  test("a licence marked as read quotes its wording and the page it came from", () => {
    for (const s of log.lookedAtNotDownloaded)
      if (s.licenceRead) {
        expect(s.licenceWording.length).toBeGreaterThan(8);
        expect(s.pageRead).toMatch(/^https:\/\//);
      }
  });

  test("no downloaded document is stored in the repository's data folder", () => {
    const files = existsSync(join(process.cwd(), "data/academy")) ? readdirSync(join(process.cwd(), "data/academy")) : [];
    expect(files.filter((f) => /\.(pdf|epub|mobi|djvu)$/i.test(f))).toEqual([]);
  });
});
