import { z } from "zod";
import { REVIEW_STATES, REVIEWED_STATES, type ReviewState } from "./types";

/**
 * Fail-closed validators for Pediatrics records. Shipping these schemas does
 * NOT ship any dose, growth, schedule or disease data: all registries are empty.
 */

const nonEmpty = z.string().trim().min(1);
const reviewState = z.enum(REVIEW_STATES);
const ageBandId = z.enum(["preterm-neonate", "term-neonate", "infant", "toddler", "preschool", "school-age", "adolescent"]);

/** Bibliographic record. Never filled from memory. */
export const sourceRefSchema = z.object({
  id: nonEmpty,
  title: nonEmpty,
  publisher: nonEmpty,
  versionOrEdition: nonEmpty,
  publishedOn: nonEmpty,
  identifier: z.string().optional(),
  accessedOn: z.string().optional(),
  licence: nonEmpty,
  verifiedBy: nonEmpty.optional(),
});

export const reviewRecordSchema = z.object({
  id: nonEmpty,
  recordId: nonEmpty,
  reviewerRole: nonEmpty,
  reviewerName: nonEmpty,
  reviewedOn: nonEmpty,
  valueHash: nonEmpty,
  decision: z.enum(["medically-reviewed", "approved", "needs-revision"]),
});

const reviewShape = {
  reviewState,
  reviewRecordId: nonEmpty.optional(),
};

/** Any record at a reviewed-or-higher state must name a review record. */
export function requireReviewRecord(
  v: { reviewState: ReviewState; reviewRecordId?: string },
  ctx: z.RefinementCtx,
) {
  if (REVIEWED_STATES.includes(v.reviewState) && !v.reviewRecordId) {
    ctx.addIssue({
      code: "custom",
      path: ["reviewRecordId"],
      message: `reviewState "${v.reviewState}" requires a review record`,
    });
  }
}

/** Units are a closed enum so mg and microgram can never be confused as free text. */
export const DOSE_UNITS = ["mg", "microgram", "g", "mL", "unit", "mmol"] as const;
export const DOSE_BASES = ["per-kg", "per-m2", "fixed"] as const;

export const doseReferenceSchema = z
  .object({
    id: nonEmpty,
    drugSlug: nonEmpty, // canonical KYP drug slug; never a second drug record
    indication: nonEmpty,
    ageBand: ageBandId,
    ageRestriction: nonEmpty,
    weightRangeKg: z.tuple([z.number().positive(), z.number().positive()]).optional(),
    amount: z.number().positive().finite(),
    unit: z.enum(DOSE_UNITS),
    basis: z.enum(DOSE_BASES),
    maxDose: z.object({
      amount: z.number().positive().finite(),
      unit: z.enum(DOSE_UNITS),
      per: z.enum(["dose", "day"]),
    }),
    route: nonEmpty,
    formulation: nonEmpty,
    frequency: nonEmpty,
    renalAdjustment: nonEmpty,
    hepaticAdjustment: nonEmpty,
    contraindications: z.array(nonEmpty),
    sourceId: nonEmpty,
    evidenceStatus: nonEmpty,
    ...reviewShape,
  })
  .superRefine((v, ctx) => {
    requireReviewRecord(v, ctx);
    if (v.maxDose.unit !== v.unit) {
      ctx.addIssue({ code: "custom", path: ["maxDose", "unit"], message: "maxDose unit must match dose unit; convert explicitly" });
    }
    if (v.basis === "fixed" && v.maxDose.per === "dose" && v.maxDose.amount < v.amount) {
      ctx.addIssue({ code: "custom", path: ["maxDose", "amount"], message: "maxDose is below the dose" });
    }
    if (v.weightRangeKg && v.weightRangeKg[0] >= v.weightRangeKg[1]) {
      ctx.addIssue({ code: "custom", path: ["weightRangeKg"], message: "weight range must be ascending" });
    }
  });

export const SCHEDULE_AUTHORITIES = ["NIS", "UIP", "IAP", "WHO", "CDC", "other"] as const;

/** One schedule record belongs to exactly one authority and version. Schedules are never merged. */
export const immunisationRecordSchema = z
  .object({
    id: nonEmpty,
    scheduleAuthority: z.enum(SCHEDULE_AUTHORITIES),
    scheduleVersion: nonEmpty,
    vaccine: nonEmpty,
    recommendedAge: nonEmpty,
    route: nonEmpty,
    site: nonEmpty,
    doseNumber: z.number().int().positive(),
    sourceId: nonEmpty,
    ...reviewShape,
  })
  .strict()
  .superRefine(requireReviewRecord);

/** A growth reference row is meaningless without its dataset and version. */
export const growthReferenceRowSchema = z
  .object({
    datasetId: nonEmpty,
    datasetVersion: nonEmpty,
    indicator: z.enum(["weight-for-age", "length-height-for-age", "weight-for-length-height", "bmi-for-age", "head-circumference-for-age"]),
    sex: z.enum(["female", "male"]),
    ageDays: z.number().int().nonnegative(),
    l: z.number().finite(),
    m: z.number().positive().finite(),
    s: z.number().positive().finite(),
    sourceId: nonEmpty,
    ...reviewShape,
  })
  .superRefine(requireReviewRecord);

export interface PedRegistry {
  sources: z.infer<typeof sourceRefSchema>[];
  reviews: z.infer<typeof reviewRecordSchema>[];
  doses: z.infer<typeof doseReferenceSchema>[];
  immunisations: z.infer<typeof immunisationRecordSchema>[];
  growth: z.infer<typeof growthReferenceRowSchema>[];
}

/** Cross-record integrity: every source and review record a record names must exist. */
export function validateRegistry(r: PedRegistry): string[] {
  const errors: string[] = [];
  const sources = new Set(r.sources.map((s) => s.id));
  const reviews = new Set(r.reviews.map((x) => x.id));
  const check = (kind: string, id: string, sourceId: string, reviewRecordId?: string) => {
    if (!sources.has(sourceId)) errors.push(`${kind} ${id}: unknown source ${sourceId}`);
    if (reviewRecordId && !reviews.has(reviewRecordId)) errors.push(`${kind} ${id}: unknown review record ${reviewRecordId}`);
  };
  for (const d of r.doses) check("dose", d.id, d.sourceId, d.reviewRecordId);
  for (const i of r.immunisations) check("immunisation", i.id, i.sourceId, i.reviewRecordId);
  for (const g of r.growth) check("growth", `${g.datasetId}@${g.ageDays}`, g.sourceId, g.reviewRecordId);
  const seen = new Set<string>();
  for (const d of r.doses) {
    if (seen.has(d.id)) errors.push(`duplicate dose id ${d.id}`);
    seen.add(d.id);
  }
  return errors;
}

/** The registries ship empty. Content is added only with a verified source. */
export const EMPTY_REGISTRY: PedRegistry = { sources: [], reviews: [], doses: [], immunisations: [], growth: [] };
