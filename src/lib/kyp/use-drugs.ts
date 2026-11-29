"use client";

/**
 * Load full medication monographs on demand, one small chunk per drug.
 *
 * Importing the registry (data/drugs/index) from a client page ships all
 * monographs to every visitor (several megabytes). Pages that only need the
 * few medicines the reader picks use this instead: the picker is built from
 * the generated catalog, and each chosen drug's file is fetched when chosen.
 * Every drug file is named `<slug>.ts` and imports only types (pinned by
 * tests/lazy-drug-loading.test.ts).
 */
import * as React from "react";
import type { Drug } from "@/lib/kyp/data/types";
import { DRUG_SLUGS } from "@/lib/kyp/data/drug-catalog-generated";

const KNOWN = new Set<string>(DRUG_SLUGS);

export function isKnownDrugSlug(slug: string): boolean {
  return KNOWN.has(slug);
}

export async function loadDrug(slug: string): Promise<Drug> {
  // Only catalog slugs may reach the dynamic import path.
  if (!KNOWN.has(slug)) throw new Error("Unknown medication");
  const mod: Record<string, unknown> = await import(
    /* webpackExclude: /index\.ts$/ */
    `./data/drugs/${slug}`
  );
  const drug = Object.values(mod).find(
    (v): v is Drug => typeof v === "object" && v !== null && (v as Drug).slug === slug
  );
  if (!drug) throw new Error("Medication record not found");
  return drug;
}

export interface SelectedDrugs {
  /**
   * Records for the selection, in selection order. EMPTY until every selected
   * medication has loaded: a safety view must never be computed from part of
   * the reader's selection (it could read as "no interaction found").
   */
  drugs: Drug[];
  loading: boolean;
  failed: boolean;
  retry: () => void;
}

export function useDrugs(slugs: readonly string[]): SelectedDrugs {
  const [cache, setCache] = React.useState<Record<string, Drug>>({});
  const [failures, setFailures] = React.useState<Record<string, true>>({});

  React.useEffect(() => {
    for (const slug of slugs) {
      if (cache[slug] || failures[slug]) continue;
      loadDrug(slug).then(
        (drug) => setCache((prev) => (prev[slug] ? prev : { ...prev, [slug]: drug })),
        () => setFailures((prev) => ({ ...prev, [slug]: true }))
      );
    }
  }, [slugs, cache, failures]);

  const failed = slugs.some((s) => failures[s]);
  const ready = slugs.every((s) => cache[s]);
  const drugs = React.useMemo(
    () => (slugs.every((s) => cache[s]) ? slugs.map((s) => cache[s]) : []),
    [slugs, cache]
  );
  const retry = React.useCallback(() => setFailures({}), []);

  return { drugs, loading: !ready && !failed, failed, retry };
}
