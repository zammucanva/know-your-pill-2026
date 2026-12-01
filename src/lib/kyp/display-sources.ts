/**
 * What visitors see about sources: no outside links and no names of websites.
 * Textbooks, guidelines, trials and regulatory documents are still named.
 * The records keep the full provenance; only the display changes.
 */

/** Wording used for sources and their notes, with website names taken out. */
const REPLACEMENTS: [RegExp, string][] = [
  [/:\s*MedlinePlus Drug Information/g, ""],
  [/MedlinePlus drug-information page/g, "US patient drug-information page"],
  [/MedlinePlus patient-information page/g, "US patient-information page"],
  [/\(MedlinePlus, US National Library of Medicine\)/g, "(US National Library of Medicine)"],
  [/MedlinePlus, US National Library of Medicine/g, "US National Library of Medicine"],
  [/\s*\(MedlinePlus\)/g, ""],
  [/MedlinePlus/g, "US patient-information"],
  [/Drugs@FDA/g, "FDA"],
  [/DailyMed set id/g, "US label reference"],
  [/DailyMed search/g, "US label search"],
  [/US DailyMed labels?/g, "US product labels"],
  [/DailyMed/g, "US label collection"],
  [/UK NHS medicines listings/g, "UK medicine listings"],
  [/\s*https?:\/\/[^\s)]+/g, ""],
];

export const withoutWebsiteNames = (text: string): string =>
  REPLACEMENTS.reduce((out, [pattern, replacement]) => out.replace(pattern, replacement), text);

/** A reference-list entry that is a website rather than a book, guideline or document. */
export function isWebsiteReference(category: string, source: string): boolean {
  // Helplines are a way to get help, not a place the text came from.
  if (/helpline|tele-?manas|\b14416\b/i.test(source)) return false;
  return category === "patientResources" || /www\.|https?:|\.(?:com|org|gov)\b|\bwebsite\b/i.test(source);
}
