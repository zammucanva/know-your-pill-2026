import { z } from "zod";
import {
  CARDIO_ID_PATTERN,
  DISEASE_SECTIONS,
  LEARNING_MODES,
  REVIEW_STATUSES,
} from "./types";

/**
 * Runtime validators for KYP Cardiology records (task T-03).
 *
 * Two layers:
 *  1. zod schemas: shape of one record.
 *  2. validateRegistry(): referential integrity across records, plus the
 *     rules the brief makes non-negotiable (treatment claims need sources,
 *     published records need an approved review, no unverified NMC codes).
 */

const shortText = z.string().trim().min(1).max(500);
const longText = z.string().trim().min(1).max(20_000);

export const cardioIdSchema = z
  .string()
  .regex(CARDIO_ID_PATTERN, "Ids must look like cardio.m09 or cardio.dis.ihd.stemi");

export const reviewStatusSchema = z.enum(REVIEW_STATUSES);
export const learningModeSchema = z.enum(LEARNING_MODES);

export const referenceSchema = z.strictObject({
  id: cardioIdSchema,
  tier: z.enum([
    "guideline",
    "textbook",
    "systematic-review",
    "primary-research",
    "educational-resource",
  ]),
  title: shortText,
  authorsOrBody: shortText,
  editionOrDate: shortText,
  chapterOrSection: shortText.optional(),
  doiOrUrl: shortText.optional(),
  accessed: z.iso.date().optional(),
  supports: shortText,
  reviewed: z.iso.date().optional(),
  verification: z.enum(["unverified", "citation-checked"]),
});

export const claimSchema = z
  .strictObject({
    id: cardioIdSchema,
    text: longText,
    kind: z.enum(["fact", "treatment", "diagnostic-criterion", "epidemiology", "emergency"]),
    referenceIds: z.array(cardioIdSchema).max(50),
    status: reviewStatusSchema,
  })
  .superRefine((claim, ctx) => {
    const needsSource = claim.kind !== "fact";
    if (needsSource && claim.referenceIds.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["referenceIds"],
        message: `A ${claim.kind} claim needs at least one reference.`,
      });
    }
    if (new Set(claim.referenceIds).size !== claim.referenceIds.length) {
      ctx.addIssue({ code: "custom", path: ["referenceIds"], message: "Duplicate reference ids." });
    }
  });

const claimBlockSchema = z.strictObject({
  text: longText,
  claimIds: z.array(cardioIdSchema).max(100),
  modes: z.array(learningModeSchema).min(1),
});

const drugRefSchema = z.strictObject({
  drugSlug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  existsInRegistry: z.boolean(),
});

export const diseaseRecordSchema = z
  .strictObject({
    id: cardioIdSchema,
    name: shortText,
    synonyms: z.array(shortText).max(50),
    kind: z.enum(["disease", "subtype", "syndrome", "complication", "symptom", "sign", "procedure"]),
    familyId: cardioIdSchema,
    parentId: cardioIdSchema.optional(),
    classification: shortText.optional(),
    definition: claimBlockSchema,
    sections: z.partialRecord(z.enum(DISEASE_SECTIONS), z.array(claimBlockSchema).min(1)),
    relatedDiseaseIds: z.array(cardioIdSchema),
    relatedDrugs: z.array(drugRefSchema),
    relatedProcedureIds: z.array(cardioIdSchema),
    assetIds: z.array(cardioIdSchema),
    caseIds: z.array(cardioIdSchema),
    questionIds: z.array(cardioIdSchema),
    referenceIds: z.array(cardioIdSchema),
    status: reviewStatusSchema,
  })
  .superRefine((d, ctx) => {
    if (d.kind === "subtype" && !d.parentId) {
      ctx.addIssue({ code: "custom", path: ["parentId"], message: "A subtype needs a parentId." });
    }
    if (d.parentId === d.id) {
      ctx.addIssue({ code: "custom", path: ["parentId"], message: "A record cannot be its own parent." });
    }
  });

export const questionSchema = z
  .strictObject({
    id: cardioIdSchema,
    type: z.enum([
      "sba", "multi-response", "vignette", "image", "ecg", "investigation",
      "assertion-reason", "viva", "short-answer", "long-answer", "flashcard", "clinical-exam",
    ]),
    stem: longText,
    options: z
      .array(z.strictObject({ key: shortText, text: shortText, whyWrong: shortText.optional() }))
      .optional(),
    correctKeys: z.array(shortText).optional(),
    explanation: longText,
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
    objective: shortText,
    moduleId: cardioIdSchema,
    topicOrDiseaseId: cardioIdSchema,
    modes: z.array(learningModeSchema).min(1),
    referenceIds: z.array(cardioIdSchema),
    status: reviewStatusSchema,
    origin: z.literal("original"),
  })
  .superRefine((q, ctx) => {
    const choice = q.type === "sba" || q.type === "vignette" || q.type === "multi-response" ||
      q.type === "image" || q.type === "ecg" || q.type === "investigation";
    if (!choice) return;
    const keys = (q.options ?? []).map((o) => o.key);
    if (keys.length < 2) {
      ctx.addIssue({ code: "custom", path: ["options"], message: "Choice questions need at least 2 options." });
    }
    if (new Set(keys).size !== keys.length) {
      ctx.addIssue({ code: "custom", path: ["options"], message: "Option keys must be unique." });
    }
    const correct = q.correctKeys ?? [];
    if (correct.length === 0) {
      ctx.addIssue({ code: "custom", path: ["correctKeys"], message: "A correct key is required." });
    }
    if (q.type !== "multi-response" && correct.length !== 1) {
      ctx.addIssue({ code: "custom", path: ["correctKeys"], message: "Single-answer questions need exactly one correct key." });
    }
    for (const k of correct) {
      if (!keys.includes(k)) {
        ctx.addIssue({ code: "custom", path: ["correctKeys"], message: `Correct key "${k}" is not an option.` });
      }
    }
  });

export const visualAssetSchema = z
  .strictObject({
    id: cardioIdSchema,
    kind: z.enum([
      "illustration", "diagram", "histology", "pathology", "ecg", "echo",
      "radiology", "model-3d", "simulation", "animation",
    ]),
    title: shortText,
    explanation: longText,
    objective: shortText,
    labels: z.array(shortText),
    authenticity: z.enum(["illustrative", "synthetic-waveform", "clinical-recording"]),
    provenance: shortText,
    license: shortText,
    status: reviewStatusSchema,
  })
  .superRefine((a, ctx) => {
    if (a.authenticity === "synthetic-waveform" && a.kind !== "ecg") {
      ctx.addIssue({ code: "custom", path: ["authenticity"], message: "Only ECG assets can be synthetic waveforms." });
    }
    if (["histology", "pathology", "echo", "radiology"].includes(a.kind) &&
        a.authenticity === "illustrative" && !/illustrat|schematic|drawing/i.test(a.title)) {
      ctx.addIssue({
        code: "custom",
        path: ["title"],
        message: "An illustrative stand-in for a clinical image kind must say so in its title.",
      });
    }
  });

export const competencyMappingSchema = z
  .strictObject({
    topicId: cardioIdSchema,
    code: shortText.nullable(),
    curriculumSource: z.enum(["NMC-CBME-2024-09-12", "other"]),
    documentVerified: z.boolean(),
    domain: z.enum(["K", "S", "A", "C"]).optional(),
    proficiency: z.enum(["KH", "K", "SH", "S", "P"]).optional(),
    teachingMethods: z.array(shortText).optional(),
    assessmentMethods: z.array(shortText).optional(),
    beyondUndergraduate: z.boolean(),
  })
  .superRefine((m, ctx) => {
    if (m.code !== null && !m.documentVerified) {
      ctx.addIssue({
        code: "custom",
        path: ["code"],
        message: "A competency code may only be set once the official document is verified.",
      });
    }
    if (m.code !== null && m.beyondUndergraduate) {
      ctx.addIssue({
        code: "custom",
        path: ["beyondUndergraduate"],
        message: "A topic with an NMC code is not beyond the undergraduate curriculum.",
      });
    }
  });

export const reviewRecordSchema = z
  .strictObject({
    contentId: cardioIdSchema,
    status: z.enum(["pending", "approved", "rejected", "changes-requested"]),
    reviewerName: shortText.optional(),
    reviewerQualification: shortText.optional(),
    reviewedAt: z.iso.date().optional(),
    versionReviewed: z.string().regex(/^\d+\.\d+\.\d+$/),
    requiredFollowUp: z.array(shortText),
  })
  .superRefine((r, ctx) => {
    if (r.status === "approved") {
      if (!r.reviewerName || !r.reviewedAt) {
        ctx.addIssue({ code: "custom", path: ["reviewerName"], message: "An approval names a reviewer and a date." });
      }
      if (r.requiredFollowUp.length > 0) {
        ctx.addIssue({ code: "custom", path: ["requiredFollowUp"], message: "An approval cannot have open follow-up." });
      }
    }
  });

/* ---- Registry integrity ---- */

export interface CardioRegistry {
  moduleIds: string[];
  familyIds: string[];
  references: z.infer<typeof referenceSchema>[];
  claims: z.infer<typeof claimSchema>[];
  diseases: z.infer<typeof diseaseRecordSchema>[];
  questions: z.infer<typeof questionSchema>[];
  assets: z.infer<typeof visualAssetSchema>[];
  reviews: z.infer<typeof reviewRecordSchema>[];
  /** Slugs present in the existing KYP drug registry. */
  knownDrugSlugs: string[];
}

export function validateRegistry(reg: CardioRegistry): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(m);

  const dupes = (label: string, ids: string[]) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) err(`${label}: duplicate id ${id}`);
      seen.add(id);
    }
  };
  dupes("reference", reg.references.map((r) => r.id));
  dupes("claim", reg.claims.map((c) => c.id));
  dupes("disease", reg.diseases.map((d) => d.id));
  dupes("question", reg.questions.map((q) => q.id));
  dupes("asset", reg.assets.map((a) => a.id));

  const modules = new Set(reg.moduleIds);
  const families = new Set(reg.familyIds);
  const refs = new Set(reg.references.map((r) => r.id));
  const claims = new Set(reg.claims.map((c) => c.id));
  const diseases = new Set(reg.diseases.map((d) => d.id));
  const assets = new Set(reg.assets.map((a) => a.id));
  const questions = new Set(reg.questions.map((q) => q.id));
  const drugs = new Set(reg.knownDrugSlugs);
  const approved = new Set(
    reg.reviews.filter((r) => r.status === "approved").map((r) => r.contentId),
  );

  const need = (owner: string, kind: string, ids: string[], pool: Set<string>) => {
    for (const id of ids) if (!pool.has(id)) err(`${owner}: unknown ${kind} ${id}`);
  };

  for (const c of reg.claims) need(c.id, "reference", c.referenceIds, refs);

  for (const d of reg.diseases) {
    if (!families.has(d.familyId)) err(`${d.id}: unknown family ${d.familyId}`);
    if (d.parentId && !diseases.has(d.parentId)) err(`${d.id}: unknown parent ${d.parentId}`);
    need(d.id, "disease", d.relatedDiseaseIds, diseases);
    need(d.id, "asset", d.assetIds, assets);
    need(d.id, "question", d.questionIds, questions);
    need(d.id, "reference", d.referenceIds, refs);
    const blocks = [d.definition, ...Object.values(d.sections).flat()];
    for (const b of blocks) need(d.id, "claim", b.claimIds, claims);
    for (const drug of d.relatedDrugs) {
      if (drug.existsInRegistry !== drugs.has(drug.drugSlug)) {
        err(`${d.id}: drug ${drug.drugSlug} existsInRegistry=${drug.existsInRegistry} disagrees with the drug registry`);
      }
    }
    // Patient mode must not carry treatment or emergency claims without being deliberate: flag dosing words.
    for (const b of blocks) {
      if (b.modes.includes("patient") && /\b\d+(\.\d+)?\s?(mg|mcg|µg|g|ml|units?)\b/i.test(b.text)) {
        err(`${d.id}: patient-mode block contains a dose-like quantity`);
      }
    }
  }

  for (const q of reg.questions) {
    if (!modules.has(q.moduleId)) err(`${q.id}: unknown module ${q.moduleId}`);
    if (!diseases.has(q.topicOrDiseaseId) && !modules.has(q.topicOrDiseaseId)) {
      err(`${q.id}: unknown topic ${q.topicOrDiseaseId}`);
    }
    need(q.id, "reference", q.referenceIds, refs);
  }

  const publishable: { id: string; status: string }[] = [
    ...reg.diseases, ...reg.claims, ...reg.questions, ...reg.assets,
  ];
  for (const item of publishable) {
    if (item.status === "published" && !approved.has(item.id)) {
      err(`${item.id}: published without an approved review record`);
    }
  }

  for (const claim of reg.claims) {
    if (claim.status === "published") {
      for (const rid of claim.referenceIds) {
        const ref = reg.references.find((r) => r.id === rid);
        if (ref && ref.verification !== "citation-checked") {
          err(`${claim.id}: published claim cites unverified reference ${rid}`);
        }
      }
    }
  }

  return errors;
}
