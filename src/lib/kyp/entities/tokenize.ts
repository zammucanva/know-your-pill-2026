/**
 * Find medicine names in running text. Pure and client-safe: it imports only
 * the generated name table, never the records.
 */
import { MEDICINE_NAMES } from "./medicine-names.generated";

export type Segment = string | { text: string; slug: string };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const byLower = new Map(MEDICINE_NAMES.map((entry) => [entry[0].toLowerCase(), entry]));

/** Hyphenated endings that still talk about the medicine itself. */
const SUFFIX = "induced|related|treated|associated|like|based|naive|resistant|responsive";

// Longest first, so a combination or salt name wins over its shorter part. A
// hyphen on either side means a different word (olanzapine-fluoxetine,
// d-amphetamine) unless it is one of the endings above.
const pattern = new RegExp(
  `(?<![\\p{L}\\p{N}\\-])(?:${[...byLower.values()]
    .map(([name]) => name)
    .sort((a, b) => b.length - a.length)
    .map(escape)
    .join("|")})(?![\\p{L}\\p{N}]|-(?!(?:${SUFFIX})\\b)[\\p{L}\\p{N}])`,
  "giu"
);

export interface TokenizeOptions {
  /** The page's own medicine, which is never linked to itself. */
  selfSlug?: string;
}

/**
 * Split `text` into plain strings and medicine references. Only the first
 * mention of each medicine in the string is returned as a reference.
 * Joining the segments' text always reproduces the input exactly.
 */
export function tokenizeMedicineNames(text: string, { selfSlug }: TokenizeOptions = {}): Segment[] {
  const segments: Segment[] = [];
  const seen = new Set<string>(selfSlug ? [selfSlug] : []);
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const found = match[0];
    const entry = byLower.get(found.toLowerCase());
    if (!entry) continue;
    const [name, slug, caseSensitive] = entry;
    // Brand names must be written as brands, so ordinary words stay words.
    if (caseSensitive && found !== name && found !== name.toUpperCase()) continue;
    if (seen.has(slug)) continue;
    seen.add(slug);
    if (match.index > last) segments.push(text.slice(last, match.index));
    segments.push({ text: found, slug });
    last = match.index + found.length;
  }
  if (last < text.length) segments.push(text.slice(last));
  return segments;
}
