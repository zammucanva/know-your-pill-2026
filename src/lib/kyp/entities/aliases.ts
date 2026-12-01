/**
 * Hand-maintained decisions about medicine names. Identity only: nothing here
 * states a medical fact beyond "this name refers to that record".
 *
 * Every entry needs a `basis` that a reader can check.
 */

export interface NameDecision {
  name: string;
  slug: string;
  basis: string;
}

/** Brand strings that must NOT resolve to the record that lists them. */
export const DISPUTED_NAMES: NameDecision[] = [
  {
    name: "Mazetol",
    slug: "mirtazapine",
    basis:
      "The carbamazepine record lists Mazetol, and retailer listings checked 2026-12-01 describe carbamazepine. Awaiting owner review of the mirtazapine record.",
  },
  {
    name: "Zosert",
    slug: "ziprasidone",
    basis:
      "The sertraline record lists Zosert, and retailer listings checked 2026-12-01 describe sertraline. Awaiting owner review of the ziprasidone record.",
  },
  {
    name: "Spravato",
    slug: "ketamine",
    basis: "The ketamine record itself calls it esketamine nasal spray, a separate product.",
  },
];

/**
 * Brands the records describe as containing a second active ingredient. They
 * are findable, but are never treated as another name for one ingredient.
 */
export const COMBINATION_BRANDS: NameDecision[] = [
  { name: "Symbyax", slug: "olanzapine", basis: "Record: olanzapine-fluoxetine." },
  { name: "Suboxone", slug: "buprenorphine", basis: "Record: with naloxone." },
  { name: "Bunavail", slug: "buprenorphine", basis: "Buprenorphine-naloxone product listed beside Suboxone." },
  { name: "Zubsolv", slug: "buprenorphine", basis: "Buprenorphine-naloxone product listed beside Suboxone." },
  { name: "Auvelity", slug: "dextromethorphan", basis: "Record: with bupropion." },
  { name: "Nuedexta", slug: "dextromethorphan", basis: "Listed in the record with Auvelity as a combination product." },
  { name: "Robitussin DM", slug: "dextromethorphan", basis: "Record: cough product." },
  { name: "Gabapin NT", slug: "gabapentin", basis: "Record: combinations." },
];

/** Other accepted names, each taken from wording already in the record. */
export const CURATED_SYNONYMS: NameDecision[] = [
  { name: "Dosulepin", slug: "dothiepin", basis: "Record brand list: Dosulepin (UK)." },
  { name: "Liothyronine", slug: "triiodothyronine", basis: "Record brand list: Cytomel-liothyronine." },
  { name: "Triiodothyronine", slug: "triiodothyronine", basis: "Generic name without the (T3) suffix." },
  { name: "Dextroamphetamine", slug: "dexamphetamine", basis: "Record generic name: Dextroamphetamine (d-Amphetamine)." },
  { name: "Valproic acid", slug: "valproate", basis: "Record brand list: Depakene (valproic acid)." },
  { name: "Divalproex", slug: "valproate", basis: "Record brand list: Depakote (divalproex)." },
];
