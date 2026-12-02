import { AGE_BANDS } from "./age-groups";
import type { AgeBandId } from "./types";

/** Definitions only. Source for the terminology is to be verified by a person. */
export type AgeResult<T> = { ok: true; value: T } | { ok: false; error: AgeError };
export type AgeError =
  | "invalid-chronological-age"
  | "invalid-gestational-age"
  | "gestational-age-implausible"
  | "corrected-age-not-applicable";

export const GA_MIN_WEEKS = 22;
export const GA_MAX_WEEKS = 44;
export const TERM_WEEKS = 40;
export const PRETERM_BELOW_WEEKS = 37;

const isNum = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);

/** Corrected age in days = chronological days minus the days short of 40 weeks. */
export function correctedAgeDays(chronologicalDays: number, gaWeeksAtBirth: number): AgeResult<number> {
  if (!isNum(chronologicalDays) || chronologicalDays < 0) return { ok: false, error: "invalid-chronological-age" };
  if (!isNum(gaWeeksAtBirth)) return { ok: false, error: "invalid-gestational-age" };
  if (gaWeeksAtBirth < GA_MIN_WEEKS || gaWeeksAtBirth > GA_MAX_WEEKS) return { ok: false, error: "gestational-age-implausible" };
  if (gaWeeksAtBirth >= TERM_WEEKS) return { ok: false, error: "corrected-age-not-applicable" };
  return { ok: true, value: chronologicalDays - (TERM_WEEKS - gaWeeksAtBirth) * 7 };
}

/** Postmenstrual age in weeks = gestational age at birth plus chronological weeks. */
export function postmenstrualAgeWeeks(chronologicalDays: number, gaWeeksAtBirth: number): AgeResult<number> {
  if (!isNum(chronologicalDays) || chronologicalDays < 0) return { ok: false, error: "invalid-chronological-age" };
  if (!isNum(gaWeeksAtBirth)) return { ok: false, error: "invalid-gestational-age" };
  if (gaWeeksAtBirth < GA_MIN_WEEKS || gaWeeksAtBirth > GA_MAX_WEEKS) return { ok: false, error: "gestational-age-implausible" };
  return { ok: true, value: gaWeeksAtBirth + chronologicalDays / 7 };
}

/**
 * Classify by chronological age (days) and, optionally, gestational age at birth.
 * Gestational age is only consulted in the first 28 days.
 */
export function classifyAgeBand(chronologicalDays: number, gaWeeksAtBirth?: number): AgeResult<AgeBandId> {
  if (!isNum(chronologicalDays) || chronologicalDays < 0) return { ok: false, error: "invalid-chronological-age" };
  if (gaWeeksAtBirth !== undefined) {
    if (!isNum(gaWeeksAtBirth)) return { ok: false, error: "invalid-gestational-age" };
    if (gaWeeksAtBirth < GA_MIN_WEEKS || gaWeeksAtBirth > GA_MAX_WEEKS) return { ok: false, error: "gestational-age-implausible" };
  }
  const d = Math.floor(chronologicalDays);
  if (d <= 28 && gaWeeksAtBirth !== undefined && gaWeeksAtBirth < PRETERM_BELOW_WEEKS) {
    return { ok: true, value: "preterm-neonate" };
  }
  for (const b of AGE_BANDS) {
    if (b.gaWeeksBelow !== undefined || b.id === "preterm-neonate") continue;
    if ((b.lowerDays ?? 0) <= d && (b.upperDays === null || d < b.upperDays)) return { ok: true, value: b.id };
  }
  return { ok: false, error: "invalid-chronological-age" };
}
