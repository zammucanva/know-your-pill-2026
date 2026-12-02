import { describe, expect, test } from "bun:test";
import {
  ACADEMY_SUBJECTS,
  CURRICULUM_FRAMEWORKS,
  buildCurriculumRows,
  computeAcademyProgress,
  productionFromAggregates,
  productionFromCardiology,
  productionFromPsychiatry,
  textbooksFromCardiology,
  textbooksFromPsychiatryProvenance,
  unresolvedPsychiatryCitations,
  type ProductionEntry,
} from "@/lib/kyp/academy";
import { CARDIO_MODULES, CARDIO_REFERENCES } from "@/lib/kyp/cardiology";
import { psychiatryCourses } from "@/lib/kyp/data/psychiatry-courses";
import { drugs } from "@/lib/kyp/data/drugs/index";
import { substancePages } from "@/lib/kyp/data/substances";
import { diseases } from "@/lib/kyp/data/diseases";
import { introductoryLearnDrafts } from "@/components/ecg-lab/content/learn/records";
import { structures } from "@/lib/anatomy/structures";

const provenance = psychiatryCourses.flatMap((c) => c.provenance);
const unresolved = unresolvedPsychiatryCitations(provenance);

const textbooks = [
  ...textbooksFromCardiology(CARDIO_REFERENCES),
  ...textbooksFromPsychiatryProvenance(provenance),
];
const production = [
  ...productionFromPsychiatry(psychiatryCourses),
  ...productionFromCardiology(CARDIO_MODULES),
  ...productionFromAggregates({
    drugMonographs: drugs.length,
    substancePages: substancePages.length,
    diseaseRecords: diseases.length,
    ecgLabLessons: introductoryLearnDrafts.length,
    anatomyStructures: structures.length,
  }),
];

describe("subject and framework registries", () => {
  test("subject ids are unique and parents exist", () => {
    const ids = new Set(ACADEMY_SUBJECTS.map((s) => s.id));
    expect(ids.size).toBe(ACADEMY_SUBJECTS.length);
    for (const s of ACADEMY_SUBJECTS) {
      if (s.parentSubjectId) expect(ids.has(s.parentSubjectId)).toBe(true);
      expect(s.kypYears.length).toBeGreaterThan(0);
    }
  });

  test("every directive subject is present", () => {
    const names = ACADEMY_SUBJECTS.map((s) => s.name);
    for (const n of [
      "Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology", "Microbiology",
      "Forensic Medicine and Toxicology", "Community Medicine", "General Medicine", "General Surgery",
      "Paediatrics", "Obstetrics and Gynaecology", "ENT", "Ophthalmology", "Psychiatry",
      "Dermatology, Venereology and Leprosy", "Orthopaedics", "Anaesthesiology", "Radiodiagnosis", "AETCOM",
    ]) expect(names).toContain(n);
  });

  test("only the NMC CBME landing page has been read; its structure is not recorded", () => {
    for (const f of CURRICULUM_FRAMEWORKS) {
      if (f.id === "fw.nmc-cbme") {
        expect(f.status).toBe("landing-page-read");
        expect(f.sourceUrl).toMatch(/^https:\/\/nmc\.org\.in\//);
        expect(f.dateAccessed).toBe("2026-12-02");
      } else {
        expect(f.status).toBe("not-researched");
        expect(f.sourceUrl).toBeNull();
        expect(f.dateAccessed).toBeNull();
      }
    }
  });

  test("curriculum rows have no official phase or competency code", () => {
    const rows = buildCurriculumRows();
    expect(rows).toHaveLength(ACADEMY_SUBJECTS.length);
    for (const r of rows) {
      expect(r.competencyCode).toBeNull();
      expect(r.officialPhase).toBeNull();
      expect(r.mappingStatus).toBe("unmapped");
    }
  });
});

describe("textbook registry", () => {
  test("every record is an unverified, unacquired, unread candidate", () => {
    expect(textbooks.length).toBeGreaterThan(8);
    for (const t of textbooks) {
      expect(t.acquisition).toBe("candidate");
      expect(t.verification).toBe("unverified");
      expect(t.reading).toBe("not-started");
      expect(t.licensing).toBe("unknown");
      expect(t.sourceUrl).toBeNull();
    }
  });

  test("ids are unique", () => {
    expect(new Set(textbooks.map((t) => t.id)).size).toBe(textbooks.length);
  });

  test("every cardiology textbook reference has a registry record (no drift)", () => {
    const linked = new Set(textbooks.map((t) => t.cardioReferenceId).filter(Boolean));
    for (const r of CARDIO_REFERENCES.filter((x) => x.tier === "textbook")) {
      expect(linked.has(r.id)).toBe(true);
    }
  });

  test("placeholder editions are not carried over as real editions", () => {
    for (const t of textbooksFromCardiology(CARDIO_REFERENCES)) expect(t.edition).toBeNull();
  });

  test("psychiatry books are grouped by normalised title, with aliases and editions merged", () => {
    const psy = textbooksFromPsychiatryProvenance(provenance);
    const titles = psy.map((t) => t.title);
    expect(titles).toContain("New Oxford Textbook of Psychiatry 2e");
    expect(titles.filter((t) => /Oxford/i.test(t))).toHaveLength(1); // "NOTP 2e" merged in
    expect(titles.filter((t) => /Kaplan/i.test(t))).toHaveLength(1);
    expect(titles.filter((t) => /Stahl/i.test(t))).toHaveLength(1);
    expect(psy.find((t) => /Stahl/i.test(t.title))?.edition).toMatch(/5th/);
    expect(psy.every((t) => t.subjectIds[0] === "subj.psychiatry")).toBe(true);
  });

  test("author-first citations are never turned into book titles", () => {
    const psy = textbooksFromPsychiatryProvenance(provenance);
    for (const t of psy) {
      expect(t.title).not.toMatch(/^[A-Z][\w'’-]+ [A-Z]{1,3}(,|\s|$)/); // "Beck A", "Nestler EJ, ..."
    }
    const cites = unresolved.map((u) => u.citation);
    expect(cites.some((c) => /^Nestler EJ/.test(c))).toBe(true);
    expect(cites.some((c) => /^Beck A/.test(c))).toBe(true);
    expect(unresolved.length).toBeGreaterThan(0);
  });
});

describe("production registry and progress", () => {
  test("psychiatry courses are authored, not reviewed, even when declared PUBLISHED", () => {
    const psy = production.filter((p) => p.courseId.startsWith("psy."));
    expect(psy.length).toBe(psychiatryCourses.length);
    for (const p of psy) {
      expect(p.stage).toBe("authored");
      expect(p.independentReviewRecord).toBe(false);
    }
  });

  test("cardiology modules are planned outlines, never courses", () => {
    const c = production.filter((p) => p.courseId.startsWith("cardio."));
    expect(c).toHaveLength(24);
    for (const p of c) {
      expect(p.kind).toBe("module-outline");
      expect(p.stage).toBe("planned");
    }
  });

  test("progress report counts nothing as acquired, read, reviewed or approved", () => {
    const p = computeAcademyProgress(textbooks, production, unresolved.length);
    expect(p.textbooksAcquired).toBe(0);
    expect(p.textbooksRead).toBe(0);
    expect(p.chaptersProcessed).toBe(0);
    expect(p.lessonsReviewed).toBe(0);
    expect(p.lessonsApproved).toBe(0);
    expect(p.subjectsMappedVerified).toBe(0);
    expect(p.frameworksResearched).toBe(0);
    expect(p.frameworksLandingPageRead).toBe(1);
    expect(p.coursesAuthored).toBe(psychiatryCourses.length);
    expect(p.moduleOutlinesPlanned).toBe(24);
    expect(p.subjectsWithNoContent).toContain("Pathology");
    expect(p.subjectsWithNoContent).not.toContain("Anatomy");
    expect(p.subjectsWithNoContent).not.toContain("Pharmacology");
    expect(p.subjectsWithPartialContent).toEqual(
      expect.arrayContaining(["Anatomy", "Pharmacology", "Cardiology"]),
    );
    expect(p.subjectsWithAuthoredCourses).toEqual(["Psychiatry"]);
    expect(p.citationsNeedingTriage).toBe(unresolved.length);
    // Printed so the audit numbers appear in the test log.
    console.log("ACADEMY PROGRESS", JSON.stringify(p, null, 1));
  });

  test("aggregate content is never counted as a course", () => {
    const agg = production.filter((p) => p.courseId.startsWith("agg."));
    expect(agg).toHaveLength(5);
    for (const a of agg) {
      expect(a.kind === "monograph-set" || a.kind === "interactive-tool").toBe(true);
      expect(a.stage).toBe("authored");
      expect(a.itemCount).toBeGreaterThan(0);
    }
    expect(computeAcademyProgress(textbooks, production).coursesAuthored).toBe(psychiatryCourses.length);
  });

  test("an approval needs a matching review record; a rejection does not promote", () => {
    const course = psychiatryCourses[0];
    const id = `psy.${course.slug}`;
    const approved = productionFromPsychiatry([course], [{ contentId: id, status: "approved" }])[0];
    const rejected = productionFromPsychiatry([course], [{ contentId: id, status: "rejected" }])[0];
    expect(approved.stage).toBe("approved");
    expect(rejected.stage).toBe("authored");
    const entries: ProductionEntry[] = [approved];
    expect(computeAcademyProgress(textbooks, entries).lessonsApproved).toBe(1);
  });
});
