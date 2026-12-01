import type { CurriculumFramework } from "./types";

/**
 * Curriculum frameworks the directive asks KYP to map. EVERY entry is
 * "not-researched": no official document has been retrieved or read for this
 * registry. URLs and access dates stay null until a person or a fetch reads
 * the real document. Names are the bodies' own, from the directive.
 */
const f = (
  slug: string,
  country: string,
  name: string,
  body: string,
  kind: CurriculumFramework["kind"],
  notes?: string,
): CurriculumFramework => ({
  id: `fw.${slug}`,
  country,
  name,
  body,
  kind,
  sourceUrl: null,
  dateAccessed: null,
  status: "not-researched",
  ...(notes ? { notes } : {}),
});

export const CURRICULUM_FRAMEWORKS: CurriculumFramework[] = [
  f("nmc-cbme", "IN", "Competency Based Medical Education curriculum for the Indian MBBS (revised, 12 September 2024 per the project brief)", "National Medical Commission", "undergraduate-curriculum", "Date comes from the project brief and is unverified. Competency codes must be copied verbatim by a person."),
  f("nmc-gmer", "IN", "Graduate Medical Education Regulations", "National Medical Commission", "standards"),
  f("neet-pg", "IN", "NEET PG postgraduate entrance examination", "National Board of Examinations in Medical Sciences", "licensing-exam"),
  f("wfme-standards", "INTL", "WFME global standards for quality improvement in basic medical education", "World Federation for Medical Education", "standards"),
  f("who-education", "INTL", "WHO educational and clinical resources", "World Health Organization", "who-resource"),
  f("usmle", "US", "USMLE content outline", "NBME and FSMB", "licensing-exam"),
  f("uk-ukmla", "GB", "UK Medical Licensing Assessment and the UK medical education framework (including PLAB pathway)", "General Medical Council", "licensing-exam"),
  f("au-amc", "AU", "AMC examinations", "Australian Medical Council", "licensing-exam"),
  f("ca-mccqe", "CA", "MCCQE", "Medical Council of Canada", "licensing-exam"),
  f("eu-licensing", "EU", "European medical education frameworks and national licensing examinations", "Per country", "licensing-exam", "Country-by-country; no single framework assumed."),
  f("middle-east", "ME", "Middle Eastern medical education frameworks (including Iran)", "Per country", "undergraduate-curriculum", "The directive names Iran as an example audience. Country-by-country; no single framework assumed."),
];
