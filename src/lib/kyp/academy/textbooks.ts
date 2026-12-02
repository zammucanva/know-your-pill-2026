import type { CardioReference } from "@/lib/kyp/cardiology/types";
import type { ProvenanceRecord } from "@/lib/kyp/data/psychiatry-courses/types";
import type { TextbookRecord } from "./types";

/**
 * Textbook registry (A). Built from sources KYP already records. Nothing is
 * acquired or read: every record is a CANDIDATE and every field recorded by an
 * earlier author is carried as "unverified". Authors, publisher and ISBN stay
 * null unless the existing record states them.
 */

const BASE = {
  countryRelevance: [] as string[],
  licensing: "unknown",
  sourceUrl: null,
  dateAccessed: null,
  reading: "not-started" as const,
  chapterExtraction: "not-started" as const,
  contentIntegration: "not-started" as const,
  verification: "unverified" as const,
  acquisition: "candidate" as const,
  isbn: null,
  publisher: null,
};

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Cardiology textbook candidates. Each keeps its cardio reference id (drift guard). */
export function textbooksFromCardiology(refs: CardioReference[]): TextbookRecord[] {
  return refs
    .filter((r) => r.tier === "textbook")
    .map((r) => ({
      ...BASE,
      id: `tb.${r.id.replace(/^cardio\.ref\./, "")}`,
      title: r.title,
      authors: /confirm/i.test(r.authorsOrBody) ? null : r.authorsOrBody,
      edition: /confirm/i.test(r.editionOrDate) ? null : r.editionOrDate,
      year: null,
      subjectIds: ["subj.cardiology"],
      origin: "kyp-cardiology-references" as const,
      cardioReferenceId: r.id,
    }));
}

/** Provenance text that cannot be told apart as a book, so it is not guessed at. */
export interface UnresolvedCitation {
  citation: string;
  occurrences: number;
}

const EDITION_RE = /,?\s*(\d+(?:st|nd|rd|th)\s+ed\.?|\d+e)\b/i;
/** Short names authors used for the same book. */
const ALIASES: [RegExp, string][] = [[/^NOTP\b/, "New Oxford Textbook of Psychiatry 2e"]];

function normalizeBookTitle(base: string): string {
  for (const [re, title] of ALIASES) if (re.test(base)) return title;
  return base.replace(/,\s*ch\S*\s.*$/i, "").trim();
}

/** A citation is treated as a book only if it names an edition or is a known alias. */
function isBookTitle(base: string): boolean {
  return ALIASES.some(([re]) => re.test(base)) || EDITION_RE.test(base);
}

function baseOf(source: string): string {
  return source.split(" — ")[0].trim();
}

/**
 * Textbooks cited in psychiatry course provenance. The same book is cited with
 * chapter suffixes and short names, so records are grouped by normalised title.
 * Only citations that name an edition or are a known alias become records.
 * Author-first citations ("Beck A", "Nestler EJ, Hyman SE, Malenka RC") are NOT
 * guessed into books; see unresolvedPsychiatryCitations().
 */
export function textbooksFromPsychiatryProvenance(
  provenance: ProvenanceRecord[],
): TextbookRecord[] {
  const groups = new Map<string, { years: Set<string>; count: number }>();
  for (const p of provenance) {
    if (p.sourceType !== "textbook") continue;
    const base = baseOf(p.source);
    if (!base || !isBookTitle(base)) continue;
    const title = normalizeBookTitle(base);
    const g = groups.get(title) ?? { years: new Set(), count: 0 };
    g.years.add(p.year);
    g.count += 1;
    groups.set(title, g);
  }
  return [...groups.entries()]
    .sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]))
    .map(([title, g]) => ({
      ...BASE,
      id: `tb.psy-${slugify(title)}`,
      title,
      authors: null,
      edition: EDITION_RE.exec(title)?.[1] ?? null,
      year: [...g.years].filter((y) => /^\d{4}$/.test(y)).sort().join(" | ") || null,
      subjectIds: ["subj.psychiatry"],
      origin: "kyp-course-provenance" as const,
      notes: `Cited in ${g.count} psychiatry course provenance entries. Title, edition and year are as written by earlier authors and have NOT been checked against the book.`,
    }));
}

/**
 * Citations authors tagged "textbook" that are not clearly a book (author-first
 * references, named canons, tables). They need a person to decide whether each
 * is a book, a chapter or a paper. They are counted, not silently dropped.
 */
export function unresolvedPsychiatryCitations(
  provenance: ProvenanceRecord[],
): UnresolvedCitation[] {
  const counts = new Map<string, number>();
  for (const p of provenance) {
    if (p.sourceType !== "textbook") continue;
    const base = baseOf(p.source);
    if (!base || isBookTitle(base)) continue;
    counts.set(base, (counts.get(base) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([citation, occurrences]) => ({ citation, occurrences }))
    .sort((a, b) => b.occurrences - a.occurrences || a.citation.localeCompare(b.citation));
}
