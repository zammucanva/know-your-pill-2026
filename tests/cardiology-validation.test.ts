import { describe, expect, test } from "bun:test";
import {
  claimSchema,
  competencyMappingSchema,
  diseaseRecordSchema,
  questionSchema,
  reviewRecordSchema,
  validateRegistry,
  visualAssetSchema,
  type CardioRegistry,
} from "@/lib/kyp/cardiology/validation";

// Structural fixtures only. The text is placeholder, not clinical content.
const block = { text: "Placeholder structural text.", claimIds: [], modes: ["mbbs"] as const };
const disease = {
  id: "cardio.dis.test.alpha",
  name: "Test disease",
  synonyms: [],
  kind: "disease" as const,
  familyId: "cardio.fam.ihd",
  definition: { ...block, modes: ["mbbs"] },
  sections: {},
  relatedDiseaseIds: [],
  relatedDrugs: [],
  relatedProcedureIds: [],
  assetIds: [],
  caseIds: [],
  questionIds: [],
  referenceIds: [],
  status: "draft" as const,
};
const emptyRegistry = (): CardioRegistry => ({
  moduleIds: ["cardio.m09"],
  familyIds: ["cardio.fam.ihd"],
  references: [],
  claims: [],
  diseases: [],
  questions: [],
  assets: [],
  reviews: [],
  knownDrugSlugs: ["propranolol"],
});

describe("schemas", () => {
  test("treatment claim without a reference is rejected; plain fact is allowed", () => {
    const base = { id: "cardio.clm.a", text: "x", referenceIds: [], status: "draft" };
    expect(claimSchema.safeParse({ ...base, kind: "treatment" }).success).toBe(false);
    expect(claimSchema.safeParse({ ...base, kind: "emergency" }).success).toBe(false);
    expect(claimSchema.safeParse({ ...base, kind: "fact" }).success).toBe(true);
    expect(claimSchema.safeParse({ ...base, kind: "treatment", referenceIds: ["cardio.ref.a"] }).success).toBe(true);
  });

  test("ids must follow the permanent pattern", () => {
    expect(diseaseRecordSchema.safeParse({ ...disease, id: "Bad Id" }).success).toBe(false);
    expect(diseaseRecordSchema.safeParse(disease).success).toBe(true);
  });

  test("subtype needs a parent and cannot be its own parent", () => {
    expect(diseaseRecordSchema.safeParse({ ...disease, kind: "subtype" }).success).toBe(false);
    expect(diseaseRecordSchema.safeParse({ ...disease, kind: "subtype", parentId: disease.id }).success).toBe(false);
    expect(diseaseRecordSchema.safeParse({ ...disease, kind: "subtype", parentId: "cardio.dis.test.beta" }).success).toBe(true);
  });

  test("single-answer question needs exactly one correct key that is an option", () => {
    const q = {
      id: "cardio.q.a", type: "sba", stem: "s", explanation: "e", difficulty: 2, objective: "o",
      moduleId: "cardio.m09", topicOrDiseaseId: "cardio.m09", modes: ["mbbs"], referenceIds: [],
      status: "draft", origin: "original",
      options: [{ key: "A", text: "a" }, { key: "B", text: "b" }], correctKeys: ["A"],
    };
    expect(questionSchema.safeParse(q).success).toBe(true);
    expect(questionSchema.safeParse({ ...q, correctKeys: ["A", "B"] }).success).toBe(false);
    expect(questionSchema.safeParse({ ...q, correctKeys: ["Z"] }).success).toBe(false);
    expect(questionSchema.safeParse({ ...q, origin: "copied" }).success).toBe(false);
  });

  test("NMC code cannot be set without a verified document", () => {
    const m = { topicId: "cardio.m09", code: "XX1.1", curriculumSource: "NMC-CBME-2024-09-12", documentVerified: false, beyondUndergraduate: false };
    expect(competencyMappingSchema.safeParse(m).success).toBe(false);
    expect(competencyMappingSchema.safeParse({ ...m, code: null, beyondUndergraduate: true }).success).toBe(true);
  });

  test("synthetic waveform is ECG only; clinical-image stand-ins must say illustrative", () => {
    const a = {
      id: "cardio.vis.a", kind: "ecg", title: "t", explanation: "e", objective: "o", labels: [],
      authenticity: "synthetic-waveform", provenance: "p", license: "l", status: "draft",
    };
    expect(visualAssetSchema.safeParse(a).success).toBe(true);
    expect(visualAssetSchema.safeParse({ ...a, kind: "echo" }).success).toBe(false);
    expect(visualAssetSchema.safeParse({ ...a, kind: "pathology", authenticity: "illustrative", title: "Heart slide" }).success).toBe(false);
    expect(visualAssetSchema.safeParse({ ...a, kind: "pathology", authenticity: "illustrative", title: "Schematic of infarct" }).success).toBe(true);
  });

  test("approval needs reviewer, date and no open follow-up", () => {
    const r = { contentId: "cardio.dis.test.alpha", status: "approved", versionReviewed: "1.0.0", requiredFollowUp: [] };
    expect(reviewRecordSchema.safeParse(r).success).toBe(false);
    expect(reviewRecordSchema.safeParse({ ...r, reviewerName: "A", reviewedAt: "2026-12-02" }).success).toBe(true);
    expect(reviewRecordSchema.safeParse({ ...r, reviewerName: "A", reviewedAt: "2026-12-02", requiredFollowUp: ["x"] }).success).toBe(false);
  });
});

describe("validateRegistry", () => {
  test("empty registry is valid", () => {
    expect(validateRegistry(emptyRegistry())).toEqual([]);
  });

  test("detects duplicate ids, unknown family and unknown references", () => {
    const reg = emptyRegistry();
    reg.diseases = [
      { ...disease, familyId: "cardio.fam.nope", referenceIds: ["cardio.ref.missing"] },
      { ...disease },
    ] as never;
    const errors = validateRegistry(reg);
    expect(errors.some((e) => e.includes("duplicate id"))).toBe(true);
    expect(errors.some((e) => e.includes("unknown family"))).toBe(true);
    expect(errors.some((e) => e.includes("unknown reference"))).toBe(true);
  });

  test("published items need an approved review; unverified citations block publishing", () => {
    const reg = emptyRegistry();
    reg.references = [{
      id: "cardio.ref.a", tier: "textbook", title: "t", authorsOrBody: "a", editionOrDate: "d",
      supports: "s", verification: "unverified",
    }];
    reg.claims = [{
      id: "cardio.clm.a", text: "x", kind: "treatment", referenceIds: ["cardio.ref.a"], status: "published",
    }];
    let errors = validateRegistry(reg);
    expect(errors.some((e) => e.includes("published without an approved review"))).toBe(true);
    expect(errors.some((e) => e.includes("unverified reference"))).toBe(true);

    reg.references[0].verification = "citation-checked";
    reg.reviews = [{
      contentId: "cardio.clm.a", status: "approved", reviewerName: "A", reviewedAt: "2026-12-02",
      versionReviewed: "1.0.0", requiredFollowUp: [],
    }];
    errors = validateRegistry(reg);
    expect(errors).toEqual([]);
  });

  test("drug link must agree with the real drug registry; patient blocks carry no doses", () => {
    const reg = emptyRegistry();
    reg.diseases = [{
      ...disease,
      relatedDrugs: [
        { drugSlug: "propranolol", existsInRegistry: true },
        { drugSlug: "aspirin", existsInRegistry: true },
      ],
      definition: { text: "Take 75 mg daily.", claimIds: [], modes: ["patient"] },
    }] as never;
    const errors = validateRegistry(reg);
    expect(errors.some((e) => e.includes("aspirin") && e.includes("disagrees"))).toBe(true);
    expect(errors.some((e) => e.includes("dose-like"))).toBe(true);
    expect(errors.some((e) => e.includes("propranolol"))).toBe(false);
  });
});
