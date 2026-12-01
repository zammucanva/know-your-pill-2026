import type { Drug } from "../types";

/**
 * Dexmethylphenidate — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), dexmethylphenidate monograph (book p. 76)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const dexmethylphenidate: Drug = {
  /* ---- Identity ---- */
  slug: "dexmethylphenidate",
  genericName: "Dexmethylphenidate",
  brandNames: ["Focalin", "Focalin XR"],
  drugClass: "stimulant",
  drugClassLabel: "Stimulant",
  drugClassFullName: "CNS Stimulant (Dopamine-Norepinephrine Reuptake Inhibitor)",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "ADHD Medications", "Stimulants", "Dexmethylphenidate"],
  /* ---- Hero / summary ---- */
  tagline: "Methylphenidate's active half: the d-isomer at half the milligrams.",
  summary: "Dexmethylphenidate is the d-threo enantiomer of methylphenidate: the isomer carrying essentially all the activity. Clinically it is racemic methylphenidate at half the milligram number: same DAT/NET blockade, same onset, same adverse-effect profile.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Dexmethylphenidate (from its molecular target (DAT and NET (blockade)) d-threo enantiomer) to clinical effect.",
    "List the FDA-approved and off-label uses of Dexmethylphenidate.",
    "Predict the common and serious side effects of Dexmethylphenidate from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Dexmethylphenidate.",
    "Compare Dexmethylphenidate with other stimulants and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "The active d-isomer of methylphenidate. DAT/NET blockade at half the racemic dose.",
    molecularTarget: "DAT and NET (blockade): d-threo enantiomer",
    effect: "Catecholamine and wake-system enhancement with the agent's characteristic profile.",
    steps: [
      "The active d-isomer of methylphenidate. DAT/NET blockade at half the racemic dose.",
      "Prefrontal catecholamine enhancement sharpens attention and impulse control.",
      "The agent's formulation and half-life determine practical coverage.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life ~2-4.5 hours. See mechanism and prescriber sections.",
    halfLife: "~2-4.5 hours.",
    metabolism: "Hepatic.",
    excretion: "Renal metabolites.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Dexmethylphenidate",
        sublabel: "CNS stimulant",
        variant: "process",
      },
      {
        id: "da",
        label: "Dopamine",
        sublabel: "Synaptic levels rise",
        variant: "output",
      },
      {
        id: "ne",
        label: "Norepinephrine",
        sublabel: "Synaptic levels rise",
        variant: "output",
      },
      {
        id: "pfc",
        label: "Prefrontal cortex",
        sublabel: "Attention & impulse control improve",
        variant: "output",
      },
    ],
    edges: [
      {
        from: "drug",
        to: "da",
        label: "increases",
        type: "stimulate",
      },
      {
        from: "drug",
        to: "ne",
        label: "increases",
        type: "stimulate",
      },
      {
        from: "da",
        to: "pfc",
        label: "sharpens signal",
      },
      {
        from: "ne",
        to: "pfc",
        label: "boosts alertness",
      },
    ],
    caption: "Catecholamine enhancement in the prefrontal cortex (the brain's attention control centre) corrects the signal-to-noise deficit that defines ADHD.",
  },
  /* ---- Neuroscience mapping ---- */
  neurotransmitters: [
    "Central monoaminergic systems (see mechanism)",
  ],
  receptors: [
    "DAT and NET (blockade): d-threo enantiomer",
  ],
  brainRegionIds: ["prefrontal-cortex", "nucleus-accumbens"],
  pathwayIds: ["mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "ADHD — ages 6 and above",
      status: "fda-approved",
      description: "2.5-20 mg/day equivalents (half the racemic dosing).",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Dexmethylphenidate must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
    {
      name: "MAOIs",
      severity: "absolute",
      rationale: "Hypertensive crisis.",
    },
  ],
  blackBoxWarnings: [
    {
      title: "Abuse, dependence, and serious cardiovascular events",
      text: "High potential for abuse and dependence (controlled substance). Assess abuse risk and monitor for misuse. Serious cardiovascular events reported: screen cardiac and family sudden-death history before starting.",
    },
  ],
  /* ---- Side effects ---- */
  commonSideEffects: [
    {
      name: "Appetite suppression",
      frequency: "very-common",
      severity: "moderate",
      description: "Class effect.",
      management: "Breakfast first; evening calories.",
    },
    {
      name: "Insomnia if late-dosed",
      frequency: "common",
      severity: "moderate",
      description: "Class effect.",
      management: "Morning dosing.",
    },
    {
      name: "Headache, stomach ache",
      frequency: "common",
      severity: "mild",
      description: "Class effects.",
      management: "With food; transient.",
    },
    {
      name: "Rebound at wear-off",
      frequency: "common",
      severity: "moderate",
      description: "Class effect.",
      management: "Formulation smoothing.",
    },
  ],
  seriousSideEffects: [
    {
      name: "Cardiovascular events",
      frequency: "rare",
      severity: "life-threatening",
      description: "Class risk.",
      management: "Cardiac screening.",
    },
    {
      name: "Psychosis/mania induction",
      frequency: "rare",
      severity: "severe",
      description: "Class risk.",
      management: "Stop; reassess.",
    },
    {
      name: "Growth suppression",
      frequency: "uncommon",
      severity: "moderate",
      description: "Class risk.",
      management: "6-monthly height.",
    },
  ],
  /* ---- Safety / monitoring ---- */
  monitoring: [
    {
      parameter: "Heart rate and blood pressure",
      frequency: "Baseline, then every visit",
      rationale: "Sympathomimetic cardiovascular effects.",
    },
    {
      parameter: "Height, weight, appetite",
      frequency: "Baseline, then every 6 months (children)",
      rationale: "Growth and appetite surveillance.",
    },
    {
      parameter: "Sleep review",
      frequency: "Every visit",
      rationale: "Late-dose insomnia.",
    },
  ],
  interactions: [
    {
      drug: "MAOIs",
      severity: "contraindicated",
      mechanism: "Hypertensive crisis.",
      action: "14-day washout.",
    },
    {
      drug: "OTC decongestants and sympathomimetics",
      severity: "major",
      mechanism: "Additive cardiovascular stimulation.",
      action: "Counsel; check combination products.",
    },
  ],
  pregnancy: {
    summary: "Data in human pregnancy are limited. The decision to continue or stop balances the risk of untreated illness against possible drug exposure, for serious psychiatric illness, relapse prevention usually outweighs fetal risk. Involve obstetrics early and never stop abruptly without a plan.",
    lactation: "Small amounts may pass into breast milk. Decisions are individualised. Monitor the infant for sedation and poor feeding, and discuss with your doctor.",
  },
  renalAdjustment: "No specific renal dose adjustment established for this agent; use standard caution in significant renal impairment.",
  hepaticAdjustment: "Use cautiously in hepatic impairment given hepatic metabolism; standard monitoring applies.",
  /* ---- Education ---- */
  patientExplanation: "Dexmethylphenidate is the active half of the standard ADHD medicine methylphenidate: the same effect at half the milligrams, with the same safeguards (appetite, sleep, growth, heart).",
  patientEducationPoints: [
    "Take it in the morning: later doses disrupt sleep.",
    "Appetite can fall: eat breakfast before the dose, and track weight.",
    "Tell your doctor about any chest pain, fainting, or palpitations.",
    "This is a controlled medicine: store it safely and never share it.",
    "Benefit from Dexmethylphenidate builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The chemistry lesson: racemic methylphenidate is half active isomer; dexmethylphenidate is that half marketed alone (dose = half).",
    "No clinical advantage documented over optimally-dosed racemate: a precision-packaging story.",
    "XR form extends the same pharmacology across the school day: formulation, not pharmacology, is the product.",
    "Know it as the isomer-chemistry teaching point: enantiomers with clinical meaning (like citalopram/escitalopram).",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Dexmethylphenidate: The active d-isomer of methylphenidate. DAT/NET blockade at half the racemic dose.",
        "Uses of Dexmethylphenidate: ADHD; ages 6 and above",
        "d-threo enantiomer of methylphenidate: the active half.",
        "Dose = HALF the racemic equivalent (2.5 mg dex ≈ 5 mg MPH).",
      ],
      practical: [
        "Prescribe Dexmethylphenidate for adhd: ages 6 and above with dose, timing, and duration.",
        "Outline the monitoring plan: Heart rate and blood pressure (Baseline, then every visit); Height, weight, appetite (Baseline, then every 6 months (children)); Sleep review (Every visit)",
      ],
      longAnswer: [
        "Dexmethylphenidate: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "d-threo enantiomer of methylphenidate: the active half.",
        "Dose = HALF the racemic equivalent (2.5 mg dex ≈ 5 mg MPH).",
      ],
    },
    neetPg: {
      highYield: [
        "d-threo enantiomer of methylphenidate: the active half.",
        "Dose = HALF the racemic equivalent (2.5 mg dex ≈ 5 mg MPH).",
        "Same DAT/NET mechanism, onset, and adverse-effect profile.",
        "IR + XR forms; ages 6+.",
        "Mechanism: catecholamine (dopamine/norepinephrine) enhancement in prefrontal circuits.",
      ],
      pyqConcepts: [
        "Mechanism/target of Dexmethylphenidate",
        "Key adverse effect: Cardiovascular events",
        "Dosing and titration of Dexmethylphenidate",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Dexmethylphenidate develops cardiovascular events: next best step?",
        "When to choose Dexmethylphenidate over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: DAT and NET (blockade); d-threo enantiomer",
        "Most common side effects: Appetite suppression, Insomnia if late-dosed, Headache, stomach ache",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The chemistry lesson: racemic methylphenidate is half active isomer; dexmethylphenidate is that half marketed alone (dose = half).",
        "No clinical advantage documented over optimally-dosed racemate: a precision-packaging story.",
        "XR form extends the same pharmacology across the school day: formulation, not pharmacology, is the product.",
        "Know it as the isomer-chemistry teaching point: enantiomers with clinical meaning (like citalopram/escitalopram).",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "d-threo enantiomer of methylphenidate: the active half.",
    "Dose = HALF the racemic equivalent (2.5 mg dex ≈ 5 mg MPH).",
    "Same DAT/NET mechanism, onset, and adverse-effect profile.",
    "IR + XR forms; ages 6+.",
    "Mechanism: catecholamine (dopamine/norepinephrine) enhancement in prefrontal circuits.",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: adhd; ages 6 and above",
      presentation: "A patient presenting with adhd: ages 6 and above, started on Dexmethylphenidate.",
      history: "A adult patient presents with a adhd: ages 6 and above picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with adhd: ages 6 and above; physical examination and baseline investigations are unremarkable.",
      diagnosis: "ADHD: ages 6 and above. Differentials are considered and excluded clinically.",
      rationale: "Dexmethylphenidate is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Stimulant) with strong evidence in this condition.",
      management: "Started at 2.5 mg twice daily, titrated to 10-20 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Dexmethylphenidate takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Stimulant comparison: choosing within the class",
      primaryDrug: "Dexmethylphenidate",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "DAT and NET (blockade): d-threo enantiomer",
          comparisons: [
            {
              drug: "Lisdexamfetamine",
              value: "See full guide",
            },
            {
              drug: "Methylphenidate (d,l)",
              value: "See full guide",
            },
            {
              drug: "Dextroamphetamine (d-Amphetamine)",
              value: "See full guide",
            },
            {
              drug: "Amphetamine (d,l)",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "~2-4.5 hours.",
          comparisons: [
            {
              drug: "Lisdexamfetamine",
              value: "—",
            },
            {
              drug: "Methylphenidate (d,l)",
              value: "—",
            },
            {
              drug: "Dextroamphetamine (d-Amphetamine)",
              value: "—",
            },
            {
              drug: "Amphetamine (d,l)",
              value: "—",
            },
          ],
        },
        {
          attribute: "Weight gain",
          primaryValue: "Weight neutral to reducing: appetite effects common.",
          comparisons: [
            {
              drug: "Lisdexamfetamine",
              value: "Weight neutral to reducing: appetite effects common.",
            },
            {
              drug: "Methylphenidate (d,l)",
              value: "—",
            },
            {
              drug: "Dextroamphetamine (d-Amphetamine)",
              value: "Weight neutral to reducing: appetite effects common.",
            },
            {
              drug: "Amphetamine (d,l)",
              value: "Weight neutral to reducing: appetite effects common.",
            },
          ],
        },
        {
          attribute: "Sedation",
          primaryValue: "Not sedating.",
          comparisons: [
            {
              drug: "Lisdexamfetamine",
              value: "Not sedating.",
            },
            {
              drug: "Methylphenidate (d,l)",
              value: "Not sedating: the opposite; rebound fatigue occurs at wear-off.",
            },
            {
              drug: "Dextroamphetamine (d-Amphetamine)",
              value: "Not sedating.",
            },
            {
              drug: "Amphetamine (d,l)",
              value: "Not sedating.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "The active isomer: methylphenidate distilled",
          comparisons: [
            {
              drug: "Lisdexamfetamine",
              value: "The misuse-resistant long-acting prodrug stimulant",
            },
            {
              drug: "Methylphenidate (d,l)",
              value: "The default stimulant: 60 years of ADHD first-line",
            },
            {
              drug: "Dextroamphetamine (d-Amphetamine)",
              value: "The pure d-isomer: stronger central, softer peripheral",
            },
            {
              drug: "Amphetamine (d,l)",
              value: "The Adderall mixture: d for focus, l for wake",
            },
          ],
        },
      ],
      takeaway: "All stimulants share a core mechanism, but they differ in half-life, weight gain, sedation, and drug interactions. Choice within the class is driven by patient profile: comorbidity, age, other medications, and which side effects the patient can least afford.",
    },
  ],
  /* ---- Timeline ---- */
  timeline: [
    {
      id: "t1",
      time: "Hours",
      title: "Drug reaches the brain",
      description: "Dexmethylphenidate reaches peak plasma concentration and begins acting at its molecular target (DAT and NET (blockade), d-threo enantiomer). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
      phase: "onset",
    },
    {
      id: "t2",
      time: "Days 1–7",
      title: "Early adaptation",
      description: "Side effects are usually most noticeable in the first week (appetite suppression, insomnia if late-dosed, headache, stomach ache). Many settle as the body adapts.",
      phase: "onset",
    },
    {
      id: "t3",
      time: "Weeks 1–4 (30-45 minutes.)",
      title: "Therapeutic effect builds",
      description: "30-45 minutes. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
      phase: "peak",
    },
    {
      id: "t4",
      time: "Weeks 4–12",
      title: "Full response",
      description: "Continue at the effective dose. Response should be judged on symptom scores and function, not just impression. Non-response at adequate dose and duration prompts a treatment decision.",
      phase: "peak",
    },
    {
      id: "t5",
      time: "Maintenance",
      title: "Continuation",
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Dexmethylphenidate is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Dexmethylphenidate take to work?",
      answer: "30-45 minutes.",
    },
    {
      question: "What are the most common side effects of Dexmethylphenidate?",
      answer: "The most frequently reported effects are: Appetite suppression, Insomnia if late-dosed, Headache, stomach ache, Rebound at wear-off. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Dexmethylphenidate suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Dexmethylphenidate habit-forming?",
      answer: "Dependence or misuse potential exists; see the warnings in this guide.. However, every patient should take Dexmethylphenidate exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Dexmethylphenidate during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Dexmethylphenidate may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
    },
  ],
  /* ---- References & related ---- */
  references: {
    guidelines: [
      {
        source: "NICE NG87 (ADHD); AAP ADHD Clinical Practice Guideline",
      },
    ],
    textbooks: [
      {
        source: "Stahl's Essential Psychopharmacology: The Prescriber's Guide",
        section: "6th ed. (2017), dexmethylphenidate monograph, p. 76",
      },
      {
        source: "Katzung Basic & Clinical Pharmacology",
        section: "16th ed. — autonomic, CNS, and psychiatric drug chapters",
      },
      {
        source: "KD Tripathi Essentials of Medical Pharmacology",
        section: "8th ed. — drugs acting on CNS",
      },
    ],
    trials: [
      {
        source: "FDA Prescribing Information for Focalin (Dexmethylphenidate)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for dexmethylphenidate — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Dexmethylphenidate",
        url: "https://www.fda.gov/drugs/drug-safety-and-availability/medication-guides",
      },
      {
        source: "NIMH — Mental Health Medications",
        url: "https://www.nimh.nih.gov/health/topics/mental-health-medications",
      },
    ],
  },
  relatedDrugs: [
    {
      name: "Lisdexamfetamine",
      slug: "lisdexamfetamine",
      drugClass: "Stimulant",
      relationship: "Same class (Stimulant)",
    },
    {
      name: "Methylphenidate (d,l)",
      slug: "methylphenidate",
      drugClass: "Stimulant",
      relationship: "Same class (Stimulant)",
    },
    {
      name: "Dextroamphetamine (d-Amphetamine)",
      slug: "dexamphetamine",
      drugClass: "Stimulant",
      relationship: "Same class (Stimulant)",
    },
    {
      name: "Amphetamine (d,l)",
      slug: "amphetamine",
      drugClass: "Stimulant",
      relationship: "Same class (Stimulant)",
    },
    {
      name: "Methylphenidate (d,l)",
      slug: "methylphenidate",
      drugClass: "Stimulant",
      relationship: "Class reference compound",
    },
    {
      name: "Pemoline",
      slug: "pemoline",
      drugClass: "Stimulant",
      relationship: "Same class (Stimulant)",
    },
  ],
  relatedConditions: [
    {
      name: "ADHD — ages 6 and above",
      relationship: "primary",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Dexmethylphenidate",
      type: "drug",
      href: "/drugs/dexmethylphenidate",
      note: "The drug you're reading about",
    },
    {
      label: "Stimulant",
      type: "class",
      href: "#mechanism",
      note: "CNS Stimulant (Dopamine-Norepinephrine Reuptake Inhibitor)",
    },
    {
      label: "Central monoaminergic systems (see mechanism)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "DAT and NET (blockade): d-threo enantiomer",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "ADHD: ages 6 and above",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Cardiovascular events",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Psychosis/mania induction",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Appetite suppression",
      type: "side-effect",
      href: "#side-effects",
      note: "Most common side effect",
    },
    {
      label: "Patient Guide. Dexmethylphenidate",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "Methylphenidate's active half: the d-isomer at half the milligrams.",
    summary: "Dexmethylphenidate is a prescription medicine used to treat adhd: ages 6 and above. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Dexmethylphenidate is the active half of the standard ADHD medicine methylphenidate: the same effect at half the milligrams, with the same safeguards (appetite, sleep, growth, heart).",
    sideEffects: "The most common side effects are: appetite suppression, insomnia if late-dosed, headache, stomach ache, rebound at wear-off. These usually appear early and many settle with time. Serious effects are uncommon but important to know: Cardiovascular events and Psychosis/mania induction. Contact your doctor urgently if you experience these. Tell your doctor about any effect that persists or worries you: there is almost always a solution.",
    monitoring: "Your doctor will monitor: heart rate and blood pressure (baseline, then every visit); height, weight, appetite (baseline, then every 6 months (children)); sleep review (every visit). Keep every appointment: these checks are how the treatment stays safe.",
    contraindications: "Do not take this medicine if: you have a known allergy to it. Always share your full medical history and medicine list with your doctor.",
    interactions: "Tell your doctor and pharmacist about everything you take, including over-the-counter and herbal products. Common interacting agents include: MAOIs, OTC decongestants and sympathomimetics. Avoid alcohol unless your doctor says it is safe.",
  },
  /* ---- India-first extensions ---- */
  indianPractice: {
    prescriptionStatus: "Schedule X",
    brands: [
      {
        name: "Atx / dexmethylphenidate (limited)",
        manufacturer: "various",
        strengths: "2.5-10 mg",
      },
    ],
    typicalDoses: "5-20 mg/day.",
    prescribingScenarios: ["Fine-titration niche."],
    availability: {
      governmentHospitals: true,
      privatePharmacies: true,
      urban: true,
      rural: true,
    },
    costCategory: "moderate",
    costNote: "Cost varies by manufacturer and region.",
    monitoring: "As per international guidance; see the Monitoring section.",
    patientCounselling: ["Take exactly as prescribed.", "Do not stop suddenly.", "Report persistent side effects."],
  },
  sectionDifficulty: {
    mechanism: "mbbs",
    timeline: "mbbs",
    "clinical-uses": "mbbs",
    "side-effects": "mbbs",
    monitoring: "mbbs",
    faq: "mbbs",
    "neural-pathways": "pg",
    "prescriber-guide": "pg",
    interactions: "pg",
    "clinical-case": "pg",
    "learning-module": "pg",
    "high-yield-summary": "pg",
    contraindications: "mbbs",
    "patient-education": "mbbs",
    "indian-clinical": "pg",
    "decision-path": "resident",
    references: "resident",
  },
  janAushadhi: {
    available: false,
  },
  /* ---- Final Architecture Pass ---- */
  highYieldLevel: "high",
  drugFamilyNav: {
    familyName: "Stimulants",
    members: [
      {
        name: "Dexmethylphenidate",
        slug: "dexmethylphenidate",
        relationship: "This guide",
        distinguishing: "The active isomer: methylphenidate distilled",
      },
      {
        name: "Lisdexamfetamine",
        slug: "lisdexamfetamine",
        relationship: "Same class (Stimulant)",
        distinguishing: "The misuse-resistant long-acting prodrug stimulant",
      },
      {
        name: "Methylphenidate (d,l)",
        slug: "methylphenidate",
        relationship: "Same class (Stimulant)",
        distinguishing: "The default stimulant: 60 years of ADHD first-line",
      },
      {
        name: "Dextroamphetamine (d-Amphetamine)",
        slug: "dexamphetamine",
        relationship: "Same class (Stimulant)",
        distinguishing: "The pure d-isomer: stronger central, softer peripheral",
      },
      {
        name: "Amphetamine (d,l)",
        slug: "amphetamine",
        relationship: "Same class (Stimulant)",
        distinguishing: "The Adderall mixture: d for focus, l for wake",
      },
      {
        name: "Pemoline",
        slug: "pemoline",
        relationship: "Same class (Stimulant)",
        distinguishing: "The hepatotoxic last-resort: withdrawn from major markets",
      },
    ],
  },
  learningTimeBreakdown: {
    read: "14 min",
    study: "30 min",
    revision: "6 min",
  },
  /* ---- Educational UX Layer ---- */
  microQuizzes: [
    {
      id: "quiz-mechanism",
      question: "Which molecular target does Dexmethylphenidate primarily act on?",
      options: [
        "DAT and NET (blockade) — d-threo enantiomer",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Dexmethylphenidate acts primarily at DAT and NET (blockade) — d-threo enantiomer. The active d-isomer of methylphenidate — DAT/NET blockade at half the racemic dose.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Dexmethylphenidate?",
      options: ["Appetite suppression", "Insomnia if late-dosed", "Headache, stomach ache", "Rebound at wear-off"],
      correctIndex: 0,
      explanation: "Appetite suppression — Class effect.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Dexmethylphenidate for adhd (ir)?",
      options: ["10-20 mg/day", "20 mg/day", "10-20 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For adhd (ir): start 2.5 mg twice daily, target 10-20 mg/day, maximum 20 mg/day. Increase weekly",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "stm-dmp-01",
      question: "Dexmethylphenidate is defined as:",
      options: [
        "The d-threo enantiomer — the pharmacologically active half of racemic methylphenidate, marketed alone",
        "A long-acting ester prodrug of methylphenidate",
        "A threo-isomer of amphetamine",
        "The l-threo enantiomer of methylphenidate"
      ],
      correctIndex: 0,
      explanation: "Dexmethylphenidate (Focalin) isolates the d-threo isomer that carries essentially all of racemic methylphenidate's activity — the same single-active-enantiomer logic as escitalopram. Option D picks the near-inactive mirror, option B invents a prodrug (the prodrug in this batch is lisdexamfetamine), and the threo label belongs to the phenidate family, not amphetamine.",
      afterSectionId: "mechanism",
    },
    {
      id: "stm-dmp-02",
      question: "A patient stable on racemic methylphenidate IR 20 mg daily (10 mg twice daily) switches to dexmethylphenidate. The appropriate total daily starting dose is:",
      options: [
        "100 mg daily, weight-based",
        "10 mg daily (5 mg twice daily) — half the racemate's milligram dose",
        "20 mg daily, identical to the racemate",
        "40 mg daily, double the racemate"
      ],
      correctIndex: 1,
      explanation: "Because the d-threo enantiomer supplies the activity, dexmethylphenidate is dosed at roughly half the racemic milligram dose — 10 mg total in this patient. Option C ignores enantiomer potency, option A doubles an already-doubled error, and 100 mg is far outside any methylphenidate dosing range.",
      afterSectionId: "quick-facts",
    },
    {
      id: "stm-dmp-03",
      question: "A pharmacy student asks why the dexmethylphenidate dose is described as half rather than given a brand-new dose scale. The best teaching answer is:",
      options: [
        "Enantiomers always require identical milligram doses",
        "Dexmethylphenidate doubles the half-life, so the dose halves",
        "Racemic methylphenidate already delivers its effect through the d-threo isomer, so isolating that enantiomer simply halves the milligrams needed for the same pharmacology",
        "The l-threo isomer contributes half of the therapeutic effect"
      ],
      correctIndex: 2,
      explanation: "The active-enantiomer principle: the racemate's activity is essentially the d-threo isomer's activity, so the single-isomer product needs about half the milligrams — the mirror of option D's inverted claim. Option A is a false blanket rule that escitalopram and levomilnacipran disprove, and option B confuses dose equivalence with pharmacokinetics.",
      afterSectionId: "timeline",
    },
    {
      id: "stm-dmp-04",
      question: "Which enantiomer-pattern pairing is CORRECT?",
      options: [
        "Escitalopram is the R-enantiomer of citalopram and levomilnacipran is the levo-isomer of venlafaxine",
        "Dexmethylphenidate is the active half of atomoxetine",
        "Eszopiclone is the active enantiomer of zaleplon",
        "Escitalopram is the active S-enantiomer of citalopram, levomilnacipran is the active isomer of milnacipran, and dexmethylphenidate is the active d-threo half of methylphenidate"
      ],
      correctIndex: 3,
      explanation: "The enantiomer pearl lines up three single-isomer success stories — S-citalopram, the active milnacipran isomer and d-threo methylphenidate — exactly the pattern KYP highlights. Option A misassigns both the citalopram stereochemistry and levomilnacipran's parent drug, option B attaches the pattern to the wrong noradrenaline-reuptake inhibitor, and eszopiclone is the S-isomer of zopiclone, not zaleplon.",
      afterSectionId: "mechanism",
    },
    {
      id: "stm-dmp-05",
      question: "A patient on dexmethylphenidate 10 mg asks whether half the dose also means half the side effects. The correct response is:",
      options: [
        "Not automatically — the AE profile is the same methylphenidate-class signature (appetite loss, insomnia, BP/HR rise) at any equipotent dose; tolerability is individualized, not geometric",
        "Yes — all adverse effects scale exactly and only with the milligram dose",
        "Dexmethylphenidate has no stimulant adverse effects at all",
        "Side effects appear only above 60 mg daily"
      ],
      correctIndex: 0,
      explanation: "Halving the dose achieves equivalence of EFFECT with the racemate, not a guaranteed halving of harm: the same sympathomimetic AE signature (anorexia, insomnia, raised BP/HR) applies and needs the same monitoring. Option B states a tidy but false rule, option D denies the class pharmacology, and option A invents a threshold.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "stm-dmp-06",
      question: "Dexmethylphenidate's indication and identity are:",
      options: [
        "Alzheimer's disease, marketed as Namenda",
        "ADHD, marketed as Focalin/Focalin XR — the single d-threo isomer of methylphenidate",
        "ADHD, marketed as Strattera",
        "Narcolepsy, marketed as Provigil"
      ],
      correctIndex: 1,
      explanation: "Focalin is the branded dexmethylphenidate with an ADHD label (including an extended-release XR form) — it is the single d-threo isomer of methylphenidate marketed alone. Provigil is modafinil, Namenda is memantine, and Strattera is atomoxetine — three identity swaps that make these classic distractors.",
      afterSectionId: "quick-facts",
    },
    {
      id: "stm-dmp-07",
      question: "A community pharmacist receives a call asking whether OROS methylphenidate can be substituted milligram-for-milligram with dexmethylphenidate. The best answer is:",
      options: [
        "Yes — all methylphenidate products are interchangeable mg-for-mg",
        "Yes, provided the capsules are crushed to replicate the OROS release",
        "No — dexmethylphenidate is dosed at about half the racemate's milligrams, and OROS is extended-release; any switch needs prescriber-led retitration, not 1:1 substitution",
        "No — dexmethylphenidate must be given intranasally instead"
      ],
      correctIndex: 2,
      explanation: "Two traps combine: enantiomer dose equivalence (half the racemate's milligrams) and formulation equivalence (OROS osmotic release cannot be replicated, and crushing dumps the load). Option A ignores both, crushing defeats extended-release design and risks dose-dumping, and the intranasal route belongs to misuse discussions, not pharmacy practice.",
      afterSectionId: "timeline",
    },
    {
      id: "stm-dmp-08",
      question: "The examination rationale for teaching dexmethylphenidate is best summarised as:",
      options: [
        "It is the only stimulant exempt from pregnancy warnings",
        "It is a prodrug designed to prevent all misuse",
        "It blocks both DAT and VMAT2 irreversibly",
        "It is the methylphenidate-family member of the single-active-enantiomer franchise — d-threo isomer, half the racemate's milligram dose, same ADHD label — tested against the escitalopram/levomilnacipran pattern"
      ],
      correctIndex: 3,
      explanation: "The teachable core is the enantiomer franchise: d-threo isolation, half-dose equivalence and unchanged indication — the same reasoning template as escitalopram and levomilnacipran. Pregnancy categorisation of stimulants is not the pearl here, the anti-misuse prodrug story is lisdexamfetamine's, and irreversible transporter/VMAT2 blockade describes no clinical drug in this class.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-dexmethylphenidate-01",
      question: "Dexmethylphenidate is used at about half the dose of racemic methylphenidate. Why?",
      options: [
        "It is a different drug class entirely",
        "It has much lower potency but better absorption",
        "It is a prodrug",
        "It is the d-threo enantiomer, which is the pharmacologically active form; the l-isomer contributes little"
      ],
      correctIndex: 3,
      explanation: "Methylphenidate is a racemate of threo enantiomers, and essentially all the dopamine transporter blocking activity resides in the d-threo enantiomer - marketed as dexmethylphenidate. Because the inactive l-isomer is removed, a roughly half-sized dose gives equivalent effect with a similar adverse-effect profile.",
      afterSectionId: "quick-facts",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Dexmethylphenidate in two sentences.",
      answer: "The active d-isomer of methylphenidate. DAT/NET blockade at half the racemic dose. Net effect: Catecholamine and wake-system enhancement with the agent's characteristic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Dexmethylphenidate.",
      answer: "ADHD: ages 6 and above. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Dexmethylphenidate and how you would manage it.",
      answer: "Cardiovascular events: Class risk. Management: Cardiac screening.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Dexmethylphenidate require?",
      answer: "Heart rate and blood pressure (Baseline, then every visit); Height, weight, appetite (Baseline, then every 6 months (children)); Sleep review (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Dexmethylphenidate that separates safe prescribers from unsafe ones.",
      answer: "The chemistry lesson: racemic methylphenidate is half active isomer; dexmethylphenidate is that half marketed alone (dose = half).",
      topic: "Clinical Pearls",
    },
  ],
  learningPaths: [
    {
      mode: "patient",
      label: "Patient",
      estimatedTime: "6 min",
      description: "Plain language. What you need to know to take your medicine safely.",
      visibleSections: ["top", "quick-facts", "patient-education", "faq"],
    },
    {
      mode: "mbbs",
      label: "MBBS Student",
      estimatedTime: "20 min",
      description: "Foundations, mechanism, clinical uses, side effects, and MBBS exam content.",
      visibleSections: [
        "top",
        "quick-facts",
        "learning-objectives",
        "knowledge-graph",
        "mechanism",
        "brain-regions",
        "neurotransmitters",
        "timeline",
        "clinical-uses",
        "side-effects",
        "monitoring",
        "contraindications",
        "prescriber-guide",
        "interactions",
        "patient-education",
        "learning-module",
        "high-yield-summary",
        "faq",
      ],
    },
    {
      mode: "neetPg",
      label: "NEET PG / INICET",
      estimatedTime: "35 min",
      description: "Full clinical detail with exam-specific content, comparisons, and the Stahl prescriber layer.",
      visibleSections: [
        "top",
        "quick-facts",
        "learning-objectives",
        "knowledge-graph",
        "mechanism",
        "brain-regions",
        "neurotransmitters",
        "neural-pathways",
        "timeline",
        "clinical-uses",
        "side-effects",
        "monitoring",
        "contraindications",
        "prescriber-guide",
        "evidence-practice",
        "interactions",
        "patient-education",
        "indian-clinical",
        "decision-path",
        "common-mistakes",
        "learning-module",
        "clinical-case",
        "drug-navigation",
        "high-yield-summary",
        "faq",
        "active-recall",
      ],
    },
    {
      mode: "resident",
      label: "Resident / Clinician",
      estimatedTime: "45 min",
      description: "Everything: advanced reasoning, full prescriber guide, evidence, and references.",
      visibleSections: [
        "top",
        "quick-facts",
        "learning-objectives",
        "knowledge-graph",
        "mechanism",
        "brain-regions",
        "neurotransmitters",
        "neural-pathways",
        "timeline",
        "clinical-uses",
        "side-effects",
        "monitoring",
        "contraindications",
        "prescriber-guide",
        "evidence-practice",
        "interactions",
        "patient-education",
        "indian-clinical",
        "decision-path",
        "common-mistakes",
        "learning-module",
        "clinical-case",
        "drug-navigation",
        "high-yield-summary",
        "faq",
        "active-recall",
        "references",
      ],
    },
  ],
  lessonGroups: [
    {
      number: 1,
      title: "Foundations",
      description: "What is this drug? Why does it matter?",
      sectionIds: ["top", "quick-facts", "learning-objectives", "knowledge-graph"],
      checkpoint: "You now know what Dexmethylphenidate is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Dexmethylphenidate works, from molecular target to clinical effect timeline.",
    },
    {
      number: 3,
      title: "Clinical Practice",
      description: "When do you use it? What goes wrong?",
      sectionIds: [
        "clinical-uses",
        "side-effects",
        "monitoring",
        "contraindications",
        "prescriber-guide",
        "evidence-practice",
        "interactions",
        "patient-education",
      ],
      checkpoint: "You can prescribe Dexmethylphenidate safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Dexmethylphenidate.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Dexmethylphenidate with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Dexmethylphenidate.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: ["30-45 minutes."],
    ifItWorks: [
      "Continue Dexmethylphenidate at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Dexmethylphenidate (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Dexmethylphenidate follow directly from its receptor and organ effects: predict them from the mechanism.",
    ],
    sideEffectManagement: [
      "Wait (many effects settle in 1–2 weeks).",
      "Reduce the dose.",
      "Switch if dose adjustment fails.",
    ],
    sideEffectRescue: [
      "Dose reduction or timing change before discontinuation.",
    ],
    weightGain: "Weight neutral to reducing: appetite effects common.",
    sedation: "Not sedating.",
    dosing: [
      {
        indication: "ADHD (IR)",
        starting: "2.5 mg twice daily",
        titration: "Increase weekly",
        target: "10-20 mg/day",
        max: "20 mg/day",
      },
      {
        indication: "ADHD (XR)",
        starting: "5-10 mg morning",
        titration: "Increase weekly",
        target: "10-20 mg/day",
        max: "20 mg/day",
      },
    ],
    dosageForms: ["IR tablets 2.5, 5, 10 mg", "XR capsules 5-30 mg"],
    dosingTips: ["Convert from racemate at half the dose."],
    overdose: [
      "Overdose with Dexmethylphenidate is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Dexmethylphenidate is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Dependence or misuse potential exists; see the warnings in this guide.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: ["Half-life: ~2-4.5 hours..", "Metabolism: Hepatic.."],
    doNotUse: ["Known hypersensitivity to this agent."],
    specialPopulations: [
      {
        population: "Elderly",
        guidance: [
          "Start at the lower end of the dosing range; review falls, sedation, and anticholinergic burden.",
        ],
      },
      {
        population: "Children and adolescents",
        guidance: [
          "Use only where established for this agent; paediatric dosing differs from adult dosing.",
        ],
      },
      {
        population: "Pregnancy and breastfeeding",
        guidance: [
          "Individualised risk-benefit discussion; involve obstetrics early; never stop abruptly without a plan.",
        ],
      },
    ],
    potentialAdvantages: [
      "Same-day dose flexibility at half the milligrams.",
    ],
    potentialDisadvantages: [
      "No documented advantage over optimally dosed racemate.",
    ],
    primaryTargetSymptoms: ["Inattention", "Hyperactivity/impulsivity"],
    pearls: [
      "The chemistry lesson: racemic methylphenidate is half active isomer; dexmethylphenidate is that half marketed alone (dose = half).",
      "No clinical advantage documented over optimally-dosed racemate: a precision-packaging story.",
      "XR form extends the same pharmacology across the school day: formulation, not pharmacology, is the product.",
      "Know it as the isomer-chemistry teaching point: enantiomers with clinical meaning (like citalopram/escitalopram).",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
