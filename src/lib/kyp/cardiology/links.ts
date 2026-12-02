import type { Drug } from "@/lib/kyp/data/types";

/**
 * Cardiology to medicine links, DERIVED from the medicine records.
 *
 * Rules (tested):
 *  - A link exists only when a structured field of the drug record names a
 *    cardiac rhythm or ECG point. The exact source text is kept as `evidence`.
 *  - Co-mention elsewhere never creates a link.
 *  - Wording is "the record mentions", never "causes" or "is safe": the link
 *    tells a learner where to read, and does not restate or judge the fact.
 *  - Every link is `unreviewed` until a person reviews the set. Nothing here
 *    moves cardiology content past "draft".
 */

export type CardiacLinkField =
  | "serious-side-effect"
  | "common-side-effect"
  | "boxed-warning"
  | "contraindication"
  | "monitoring";

export const CARDIAC_LINK_FIELD_LABELS: Record<CardiacLinkField, string> = {
  "serious-side-effect": "Serious side effect",
  "common-side-effect": "Common side effect",
  "boxed-warning": "Boxed warning",
  contraindication: "Contraindication",
  monitoring: "Monitoring",
};

/** The two modules a rhythm or ECG mention connects to. */
export const ECG_MODULE_ID = "cardio.m08";
export const ARRHYTHMIA_MODULE_ID = "cardio.m14";

const RHYTHM = /\bQTc?\b|torsades?|arrhythmi|cardiac arrest|heart block|ventricular (?:tachycardia|fibrillation|arrhythmi)|bradycardia|tachycardia|conduction (?:defect|abnormalit|delay)/i;
const ECG = /\bECG\b|\bEKG\b|electrocardiogra/i;

export interface CardiacDrugLink {
  /** Stable: drug slug, module, field and entry label. */
  id: string;
  drugSlug: string;
  moduleId: string;
  field: CardiacLinkField;
  /** Name of the record entry the link came from. */
  entryLabel: string;
  /** The record's own text, verbatim. */
  evidence: string;
  basis: "record";
  review: "unreviewed";
}

type DrugLike = Pick<
  Drug,
  | "slug"
  | "seriousSideEffects"
  | "commonSideEffects"
  | "blackBoxWarnings"
  | "contraindications"
  | "monitoring"
>;

interface Entry {
  field: CardiacLinkField;
  label: string;
  text: string;
}

function entriesOf(d: DrugLike): Entry[] {
  return [
    ...d.seriousSideEffects.map((s) => ({ field: "serious-side-effect" as const, label: s.name, text: `${s.name}: ${s.description}` })),
    ...d.commonSideEffects.map((s) => ({ field: "common-side-effect" as const, label: s.name, text: `${s.name}: ${s.description}` })),
    ...d.blackBoxWarnings.map((w) => ({ field: "boxed-warning" as const, label: w.title, text: `${w.title}: ${w.text}` })),
    ...d.contraindications.map((c) => ({ field: "contraindication" as const, label: c.name, text: `${c.name}: ${c.rationale}` })),
    ...d.monitoring.map((m) => ({ field: "monitoring" as const, label: m.parameter, text: `${m.parameter}: ${m.rationale}` })),
  ];
}

export function deriveCardiacDrugLinks(drugs: DrugLike[]): CardiacDrugLink[] {
  const out: CardiacDrugLink[] = [];
  const seen = new Set<string>();
  for (const d of drugs) {
    for (const e of entriesOf(d)) {
      const targets: string[] = [];
      if (RHYTHM.test(e.text)) targets.push(ARRHYTHMIA_MODULE_ID);
      if (ECG.test(e.text)) targets.push(ECG_MODULE_ID);
      for (const moduleId of targets) {
        const id = `${d.slug}|${moduleId}|${e.field}|${e.label}`;
        if (seen.has(id)) continue;
        seen.add(id);
        out.push({
          id,
          drugSlug: d.slug,
          moduleId,
          field: e.field,
          entryLabel: e.label,
          evidence: e.text,
          basis: "record",
          review: "unreviewed",
        });
      }
    }
  }
  return out;
}

export interface DrugCardiacSummary {
  drugSlug: string;
  fields: CardiacLinkField[];
}

/** One row per drug for a module: which record fields mention the topic. */
export function drugsForModule(links: CardiacDrugLink[], moduleId: string): DrugCardiacSummary[] {
  const by = new Map<string, Set<CardiacLinkField>>();
  for (const l of links) {
    if (l.moduleId !== moduleId) continue;
    if (!by.has(l.drugSlug)) by.set(l.drugSlug, new Set());
    by.get(l.drugSlug)!.add(l.field);
  }
  return [...by.entries()]
    .map(([drugSlug, f]) => ({ drugSlug, fields: [...f] }))
    .sort((a, b) => a.drugSlug.localeCompare(b.drugSlug));
}

/** Modules a drug connects to, for the drug page. */
export function modulesForDrug(links: CardiacDrugLink[], drugSlug: string): string[] {
  return [...new Set(links.filter((l) => l.drugSlug === drugSlug).map((l) => l.moduleId))].sort();
}
