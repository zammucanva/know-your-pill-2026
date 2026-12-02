/**
 * KYP Pediatrics: candidate textbook register.
 *
 * Bibliographic facts below come from publisher and retailer listings found by
 * web search on 2026-12-02. They are NOT verified against a physical or licensed
 * copy. Dates in listings conflict (see dateNote), so `publishedOn` is left out
 * rather than guessed. No page numbers, quotations, chapter titles or textbook
 * content are recorded. Chapter-level mapping needs a table of contents from a
 * licensed copy and has not been done.
 *
 * Acquisition: nothing has been purchased, downloaded or read.
 */

export type TextbookRole =
  | "comprehensive-reference"
  | "mbbs-core"
  | "undergraduate-visual"
  | "neonatal-reference"
  | "clinical-quick-reference"
  | "clinical-skills"
  | "basic-science-physiology"
  | "basic-science-anatomy"
  | "drug-and-dosing-handbook";

export interface TextbookRecord {
  id: string; // ped.ref.tb.NN
  title: string;
  edition: string;
  authorsOrEditors: string; // as listed; incomplete lists are marked
  publisher: string;
  /** Print ISBN-13 from listings; eBook ISBNs are separate and not recorded here. */
  isbn13: string;
  /** Copyright or publication year range seen across listings. Null when conflicting. */
  yearNote: string;
  role: TextbookRole;
  /** Intended use, from the project owner's brief (not from reading the book). */
  intendedUse: string;
  /** Primary module numbers this book is intended to support (owner brief, not chapter mapping). */
  intendedModules: number[] | "all";
  acquisition: "not-acquired";
  readingStatus: "not-read";
  chapterMapping: "not-done";
  verification: "listing-only";
  /** Currency or edition concerns found in listings. */
  currencyFlag?: string;
  listingConfidence: "publisher-listing" | "retailer-only";
}

export const TEXTBOOKS: TextbookRecord[] = [
  {
    id: "ped.ref.tb.01", title: "Nelson Textbook of Pediatrics, 2-Volume Set", edition: "22nd",
    authorsOrEditors: "Robert M. Kliegman, Joseph W. St. Geme III (editors; full list unverified)",
    publisher: "Elsevier", isbn13: "9780323883054",
    yearNote: "Listings give 2024 (publication) and 2025 (copyright); conflicting",
    role: "comprehensive-reference", intendedUse: "General paediatrics, mechanisms, diagnosis, management, subspecialties", intendedModules: "all",
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.02", title: "Ghai Essential Pediatrics", edition: "10th",
    authorsOrEditors: "Vinod K. Paul, Arvind Bagga (as listed by sellers)",
    publisher: "CBS Publishers & Distributors", isbn13: "9789354665073",
    yearNote: "Most listings 2023; some sellers show 2024 or 2025",
    role: "mbbs-core", intendedUse: "Indian MBBS curriculum, neonatology, growth and development, clinical examination, Indian context", intendedModules: "all",
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "retailer-only",
  },
  {
    id: "ped.ref.tb.03", title: "Illustrated Textbook of Paediatrics", edition: "6th",
    authorsOrEditors: "Tom Lissauer, Will Carroll (editors)",
    publisher: "Elsevier", isbn13: "9780702081804",
    yearNote: "Published September 2021, copyright 2022",
    role: "undergraduate-visual", intendedUse: "Visual explanations, undergraduate concepts, clinical presentation", intendedModules: "all",
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    currencyFlag: "A 7th edition is listed by Elsevier with a 2026 date. Confirm which edition the project can access before relying on the 6th.",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.04", title: "Rudolph's Pediatrics", edition: "24th",
    authorsOrEditors: "Mark W. Kline, Jordan S. Orange, Angelo P. Giardino, Mahesh M. Rathore, Z. Leah Harris, Antonio Cabrera (as listed)",
    publisher: "McGraw Hill", isbn13: "9781264277582",
    yearNote: "Listings range from late 2025 to spring 2026",
    role: "comprehensive-reference", intendedUse: "Additional comprehensive paediatric reference", intendedModules: "all",
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.05", title: "Avery's Diseases of the Newborn", edition: "11th",
    authorsOrEditors: "Taylor Sawyer, Christine A. Gleason (editors)",
    publisher: "Elsevier", isbn13: "9780323828239",
    yearNote: "Published May 2023, copyright 2024",
    role: "neonatal-reference", intendedUse: "Neonatal medicine, prematurity, neonatal complications and physiology", intendedModules: [4, 6, 7, 14, 21],
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.06", title: "CURRENT Diagnosis & Treatment: Pediatrics", edition: "27th",
    authorsOrEditors: "Maya Bunik and others (full list unverified)",
    publisher: "McGraw Hill", isbn13: "9781265739898",
    yearNote: "Published April 2025",
    role: "clinical-quick-reference", intendedUse: "Structured clinical reference, undergraduate-to-clinical learning", intendedModules: "all",
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.07", title: "Clinical Paediatrics: History Taking and Case Discussion", edition: "unverified (one seller says 4th)",
    authorsOrEditors: "Aruchamy Lakshmanaswamy (per one seller; unconfirmed)",
    publisher: "unverified (one seller says Wolters Kluwer)", isbn13: "9789351296522",
    yearNote: "One seller says 2017; unconfirmed",
    role: "clinical-skills", intendedUse: "History taking and case discussion for clinical postings", intendedModules: [1, 2, 4],
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    currencyFlag: "Single retailer source only. Do not use any field here until confirmed against the publisher.",
    listingConfidence: "retailer-only",
  },
  {
    id: "ped.ref.tb.08", title: "Guyton and Hall Textbook of Medical Physiology", edition: "15th",
    authorsOrEditors: "John E. Hall (second author unverified)",
    publisher: "Elsevier", isbn13: "9780443111013",
    yearNote: "Listed as July 2025",
    role: "basic-science-physiology", intendedUse: "Physiology foundations for neonatal and paediatric systems", intendedModules: [2, 4, 6, 7, 9, 11],
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.09", title: "Netter Atlas of Human Anatomy: Classic Regional Approach", edition: "9th",
    authorsOrEditors: "Frank H. Netter (original illustrator; current editors unverified)",
    publisher: "Elsevier", isbn13: "9780443118685",
    yearNote: "Elsevier pages give 2026 publication and 2027 copyright; dates conflict across pages",
    role: "basic-science-anatomy", intendedUse: "Anatomy reference (adult atlas; not paediatric-specific)", intendedModules: [4, 6, 7, 8, 9, 10],
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    currencyFlag: "Several 9th-edition versions exist with different ISBNs (regional, systems approach, professional). Confirm the version. Atlas images are adult anatomy.",
    listingConfidence: "publisher-listing",
  },
  {
    id: "ped.ref.tb.10", title: "The Harriet Lane Handbook", edition: "24th",
    authorsOrEditors: "The Johns Hopkins Hospital (editors unverified)",
    publisher: "Elsevier", isbn13: "9780443287510",
    yearNote: "Listed as April or May 2026; copyright 2027",
    role: "drug-and-dosing-handbook", intendedUse: "Paediatric drug and dosing reference, emergency and resident reference", intendedModules: [22, 23],
    acquisition: "not-acquired", readingStatus: "not-read", chapterMapping: "not-done", verification: "listing-only",
    currencyFlag: "Dosing source. Doses may be used only from a verified current copy, with a dose reference record and qualified review. A listing proves nothing about content.",
    listingConfidence: "publisher-listing",
  },
];

/** ISBN-13 check digit test. A listing typo would fail here. */
export function isValidIsbn13(isbn: string): boolean {
  if (!/^\d{13}$/.test(isbn)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
  return (10 - (sum % 10)) % 10 === Number(isbn[12]);
}
