import type { CardioReference } from "./types";

/**
 * KYP Cardiology reference library (T-04): CANDIDATE sources only.
 *
 * Every record is `verification: "unverified"`. Edition, year, chapter, DOI and
 * URL are deliberately "TO CONFIRM": they must be copied from the physical
 * book or the live document by a person, then `verification` flipped to
 * "citation-checked" with `accessed` and `reviewed` dates. Nothing here may
 * back a published claim until that happens (enforced by validateRegistry).
 */
const TBC = "TO CONFIRM";

const book = (
  slug: string,
  title: string,
  authorsOrBody: string,
  supports: string,
): CardioReference => ({
  id: `cardio.ref.${slug}`,
  tier: "textbook",
  title,
  authorsOrBody,
  editionOrDate: TBC,
  supports,
  verification: "unverified",
});

const body = (
  slug: string,
  title: string,
  authorsOrBody: string,
  supports: string,
  tier: CardioReference["tier"] = "guideline",
): CardioReference => ({
  id: `cardio.ref.${slug}`,
  tier,
  title,
  authorsOrBody,
  editionOrDate: TBC,
  supports,
  verification: "unverified",
});

export const CARDIO_REFERENCES: CardioReference[] = [
  book("braunwald", "Braunwald's Heart Disease", "Editors to confirm (Elsevier)", "Clinical cardiology across all modules"),
  book("harrison", "Harrison's Principles of Internal Medicine", "Editors to confirm (McGraw Hill)", "Internal medicine context for cardiovascular disease"),
  book("guyton-hall", "Guyton and Hall Textbook of Medical Physiology", "John E. Hall (with co-author per edition)", "Modules 04 and 05 physiology"),
  book("robbins-cotran", "Robbins and Cotran Pathologic Basis of Disease", "Kumar, Abbas, Aster (per edition)", "Module 06 pathology"),
  book("katzung", "Katzung's Basic and Clinical Pharmacology", "Katzung and co-authors (per edition)", "Module 23 pharmacology"),
  book("ecg-made-easy", "The ECG Made Easy", "John R. Hampton (per edition)", "Module 08 ECG fundamentals"),
  book("otto-echo", "Textbook of Clinical Echocardiography", "Catherine M. Otto (per edition)", "Module 22 echocardiography"),
  book("netter-atlas", "Atlas of Human Anatomy", "Frank H. Netter (per edition)", "Module 01 anatomy"),
  body("nmc-cbme-2024", "NMC Competency Based Medical Education curriculum, revised, dated 12 September 2024", "National Medical Commission, India", "Undergraduate competency mapping; official document not yet retrieved", "guideline"),
  body("esc-guidelines", "European Society of Cardiology clinical practice guidelines (specific guideline and year per claim)", "European Society of Cardiology", "Management recommendations; cite the exact guideline per claim"),
  body("acc-aha-guidelines", "ACC/AHA clinical practice guidelines (specific guideline and year per claim)", "American College of Cardiology and American Heart Association", "Management recommendations; cite the exact guideline per claim"),
  body("ase-recommendations", "American Society of Echocardiography recommendations (specific document per claim)", "American Society of Echocardiography", "Module 22 imaging standards"),
  body("indian-guidance", "Indian cardiovascular clinical practice guidance (specific document per claim)", "Issuing Indian body to confirm", "Indian-context management and epidemiology"),
];

/** Records a person has finished checking against the real source. */
export function verifiedReferences(): CardioReference[] {
  return CARDIO_REFERENCES.filter((r) => r.verification === "citation-checked");
}

/**
 * A record may be marked citation-checked only when every field a reader needs
 * to find the source is real (not "TO CONFIRM") and the dates are set.
 */
export function referenceVerificationProblems(ref: CardioReference): string[] {
  if (ref.verification !== "citation-checked") return [];
  const problems: string[] = [];
  for (const [k, v] of Object.entries(ref)) {
    if (typeof v === "string" && /TO CONFIRM|editors to confirm|to confirm/i.test(v)) {
      problems.push(`${ref.id}: field ${k} still contains a placeholder`);
    }
  }
  if (!ref.accessed) problems.push(`${ref.id}: missing accessed date`);
  if (!ref.reviewed) problems.push(`${ref.id}: missing reviewed date`);
  if (ref.tier !== "textbook" && !ref.doiOrUrl) problems.push(`${ref.id}: missing URL or DOI`);
  if (ref.tier === "textbook" && !ref.chapterOrSection) {
    problems.push(`${ref.id}: textbook citation needs a chapter or section`);
  }
  return problems;
}
