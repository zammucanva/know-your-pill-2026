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
  {
    ...f("nmc-cbme", "IN", "Competency Based Medical Education curriculum for the Indian MBBS", "National Medical Commission", "undergraduate-curriculum", "Landing page and the Rules and Regulations listing were read online on 2026-12-02; no PDF was opened or downloaded, so phases, subjects and competencies are still unrecorded. The listing shows 'CBME Curriculum 2024 dated 12.09.2024' (document 33) and a clarification dated 10.10.2024 (document 34). The old URL www.nmc.org.in/information-desk/for-colleges/ug-curriculum/ now returns 404. The landing page notice says the competency based curriculum is implemented from August 2019 and lists UG Curriculum Volumes I to III, AETCOM, Foundation Course, Early Clinical Exposure, assessment, skill, logbook and electives modules. Competency codes must be copied verbatim by a person."),
    sourceUrl: "https://nmc.org.in/page/information-desk-for-colleges-ug-curriculum",
    dateAccessed: "2026-12-02",
    status: "landing-page-read" as const,
  },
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
