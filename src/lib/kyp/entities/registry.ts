/**
 * Canonical medicine identity, derived from the medicine records.
 *
 * SERVER / BUILD / TEST ONLY: it takes the records as an argument, and callers
 * that pass the full registry must not ship it to the browser. Client code uses
 * medicine-names.generated.ts.
 */
import type { Drug } from "../data/types";
import { DRUG_IDS } from "./ids";
import { COMBINATION_BRANDS, CURATED_SYNONYMS, DISPUTED_NAMES } from "./aliases";

export type NameKind = "generic" | "synonym" | "brand" | "combination-brand";
export type NameState = "accepted" | "disputed" | "excluded";

export interface MedicineName {
  name: string;
  key: string;
  kind: NameKind;
  slug: string;
  state: NameState;
  reason?: string;
}

export interface MedicineEntity {
  id: string;
  slug: string;
  name: string;
  /** Generic name without a trailing "(d,l)" or "(T3)" qualifier. */
  baseName: string;
  href: string;
}

/** Lower-case, punctuation-insensitive lookup key. */
export function nameKey(name: string): string {
  return name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export const baseName = (generic: string) => generic.replace(/\s*\([^)]*\)\s*$/, "").trim();

/** Words that mark a brand-list entry as a description rather than a name. */
const DESCRIPTION = /\b(generics?|not marketed|availability|rare|where|combinations?|syrups|containing|preparations|supplements|product|adjacent|type|legacy|jan aushadhi)\b/i;

/**
 * Split one brand-list string such as "Rivotril / Clonotril (India)" into the
 * names it carries, and say why any part of it is not a name.
 */
export function splitBrandString(raw: string): { name: string; excluded?: string }[] {
  const stripped = raw.replace(/\([^()]*\)/g, " ").replace(/\([^()]*$/, " ").replace(/\)/g, " ");
  return stripped
    .split(/\/|,|\+/)
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((name) => {
      if (DESCRIPTION.test(name)) return { name, excluded: "description, not a brand name" };
      if (name.length < 3) return { name, excluded: "too short" };
      return { name };
    });
}

export function buildEntities(drugs: Drug[]): MedicineEntity[] {
  return drugs.map((d) => ({
    id: DRUG_IDS[d.slug],
    slug: d.slug,
    name: d.genericName,
    baseName: baseName(d.genericName),
    href: `/drugs/${d.slug}`,
  }));
}

export function buildNames(drugs: Drug[]): MedicineName[] {
  const out = new Map<string, MedicineName>();
  const rank: Record<NameKind, number> = { generic: 0, synonym: 1, "combination-brand": 2, brand: 3 };
  const add = (name: string, kind: NameKind, slug: string, state: NameState = "accepted", reason?: string) => {
    const key = nameKey(name);
    if (!key) return;
    const id = `${key}|${slug}`;
    const existing = out.get(id);
    if (existing && rank[existing.kind] <= rank[kind]) return;
    out.set(id, { name, key, kind, slug, state, ...(reason ? { reason } : {}) });
  };

  const generics = new Map<string, string>();
  for (const d of drugs) {
    for (const g of [d.genericName, baseName(d.genericName), d.slug]) generics.set(nameKey(g), d.slug);
    add(d.genericName, "generic", d.slug);
    add(baseName(d.genericName), "generic", d.slug);
  }
  for (const s of CURATED_SYNONYMS) {
    generics.set(nameKey(s.name), s.slug);
    add(s.name, "synonym", s.slug);
  }

  const disputed = new Map(DISPUTED_NAMES.map((n) => [`${nameKey(n.name)}|${n.slug}`, n.basis]));
  const combos = new Set(COMBINATION_BRANDS.map((n) => `${nameKey(n.name)}|${n.slug}`));

  for (const d of drugs) {
    const strings = [...d.brandNames, ...(d.indianPractice?.brands?.map((b) => b.name) ?? [])];
    for (const raw of strings) {
      for (const part of splitBrandString(raw)) {
        const key = nameKey(part.name);
        const id = `${key}|${d.slug}`;
        const generic = generics.get(key);
        if (generic) {
          // An ingredient name inside a brand list is not a brand.
          if (generic !== d.slug) add(part.name, "brand", d.slug, "excluded", "names another medicine");
          continue;
        }
        if (disputed.has(id)) add(part.name, "brand", d.slug, "disputed", disputed.get(id));
        else if (part.excluded) add(part.name, "brand", d.slug, "excluded", part.excluded);
        else add(part.name, combos.has(id) ? "combination-brand" : "brand", d.slug);
      }
    }
  }
  return [...out.values()].sort((a, b) => a.key.localeCompare(b.key) || a.slug.localeCompare(b.slug));
}

export type Resolution =
  | { status: "resolved"; slug: string; match: MedicineName }
  | { status: "ambiguous"; slugs: string[]; matches: MedicineName[] }
  | { status: "none" };

/** Resolve a typed or written name. Disputed and excluded names never resolve. */
export function resolveName(names: MedicineName[], query: string): Resolution {
  const key = nameKey(query);
  const matches = names.filter((n) => n.state === "accepted" && n.key === key);
  const slugs = [...new Set(matches.map((m) => m.slug))];
  if (slugs.length === 1) return { status: "resolved", slug: slugs[0], match: matches[0] };
  if (slugs.length > 1) return { status: "ambiguous", slugs, matches };
  return { status: "none" };
}

/**
 * The names safe to link inside running text: accepted, pointing to exactly one
 * record, and naming one ingredient. Returns [text, slug] pairs.
 */
export function linkableNames(names: MedicineName[]): [string, string][] {
  const owners = new Map<string, Set<string>>();
  for (const n of names) {
    if (n.state !== "accepted") continue;
    (owners.get(n.key) ?? owners.set(n.key, new Set()).get(n.key)!).add(n.slug);
  }
  const disputedKeys = new Set(names.filter((n) => n.state === "disputed").map((n) => n.key));
  const pairs = new Map<string, string>();
  for (const n of names) {
    if (n.state !== "accepted" || n.kind === "combination-brand") continue;
    // A disputed spelling is left unlinked everywhere until it is settled.
    if (owners.get(n.key)!.size !== 1 || disputedKeys.has(n.key)) continue;
    if (n.kind === "brand" && n.name.length < 4) continue;
    pairs.set(n.name, n.slug);
  }
  return [...pairs].sort((a, b) => a[0].localeCompare(b[0]));
}
