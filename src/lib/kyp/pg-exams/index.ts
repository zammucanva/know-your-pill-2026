/**
 * PG exams registry. The learner picks an exam; each exam page lists what KYP
 * offers for it today. `availableNow` links point only to routes that exist.
 * Nothing here describes exam format, syllabus weightage or pass marks: those
 * are not recorded in KYP and must come from the conducting body's documents.
 */
export interface PgExamLink {
  href: string;
  label: string;
  description: string;
}

export interface PgExam {
  slug: "neet-pg" | "inicet" | "usmle";
  name: string;
  shortName: string;
  region: string;
  conductedBy: string;
  summary: string;
  /** "in-development": a hub page only, no dedicated exam notes yet. */
  status: "in-development";
  availableNow: PgExamLink[];
  comingNext: string[];
}

const SHARED_NOW: PgExamLink[] = [
  { href: "/quiz", label: "Practice questions", description: "Drug-focused MCQs with explanations." },
  { href: "/drugs", label: "Medication Library", description: "Each drug monograph includes an exam lens." },
  { href: "/study", label: "Study Mode", description: "Daily plan, spaced review and your mistake book." },
];

export const PG_EXAMS: PgExam[] = [
  {
    slug: "neet-pg",
    name: "NEET PG",
    shortName: "NEET PG",
    region: "India",
    conductedBy: "National Board of Examinations in Medical Sciences (NBEMS)",
    summary: "The national postgraduate medical entrance examination for India.",
    status: "in-development",
    availableNow: SHARED_NOW,
    comingNext: ["Subject-wise high-yield notes", "Previous-year-style question sets", "Timed mock tests"],
  },
  {
    slug: "inicet",
    name: "INI-CET",
    shortName: "INI-CET",
    region: "India",
    conductedBy: "All India Institute of Medical Sciences (AIIMS), for the Institutes of National Importance",
    summary: "The combined entrance examination for postgraduate courses at the Institutes of National Importance.",
    status: "in-development",
    availableNow: SHARED_NOW,
    comingNext: ["Subject-wise high-yield notes", "Question sets by subject", "Timed mock tests"],
  },
  {
    slug: "usmle",
    name: "USMLE Step 1",
    shortName: "USMLE",
    region: "United States",
    conductedBy: "National Board of Medical Examiners (NBME) and the Federation of State Medical Boards (FSMB)",
    summary: "The first step of the United States Medical Licensing Examination, built on basic-science foundations.",
    status: "in-development",
    availableNow: SHARED_NOW,
    comingNext: ["Step 1 high-yield notes by subject", "Vignette-style question sets", "Timed mock blocks"],
  },
];

export function getPgExam(slug: string): PgExam | undefined {
  return PG_EXAMS.find((e) => e.slug === slug);
}
