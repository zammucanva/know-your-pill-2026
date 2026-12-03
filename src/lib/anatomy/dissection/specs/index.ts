import { buildCatalogue, type CatalogueAtlas } from "../../catalogue/build";
import type { Catalogue } from "../../catalogue/types";
import { planDissection, type DissectionPlan } from "../layout";
import type { DissectionSpec } from "../spec";
import { HEART_SPEC } from "./heart";
import { SKULL_SPEC } from "./skull";
import { BRAIN_SPEC } from "./brain";

/** Every structure that can be dissected, in the order the entry buttons appear. */
export const DISSECTION_SPECS: readonly DissectionSpec[] = [SKULL_SPEC, HEART_SPEC, BRAIN_SPEC];

export interface DissectionEntry {
  spec: DissectionSpec;
  catalogue: Catalogue;
  plan: DissectionPlan;
}

const byAtlas = new WeakMap<object, DissectionEntry[]>();

/** The catalogue and layout of every dissection for an atlas, built once per atlas object. */
export function getDissections(atlas: CatalogueAtlas): DissectionEntry[] {
  let entries = byAtlas.get(atlas);
  if (!entries) {
    entries = DISSECTION_SPECS.map((spec) => {
      const catalogue = buildCatalogue(atlas, spec.catalogue);
      return { spec, catalogue, plan: planDissection(catalogue, spec) };
    });
    byAtlas.set(atlas, entries);
  }
  return entries;
}
