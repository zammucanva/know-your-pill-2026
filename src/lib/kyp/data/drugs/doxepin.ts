import type { Drug } from "../types";

/**
 * Doxepin — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), doxepin monograph (book p. 39)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const doxepin: Drug = {
  /* ---- Identity ---- */
  slug: "doxepin",
  genericName: "Doxepin",
  brandNames: ["Sinequan", "Silenor (3/6 mg low-dose)", "Doxepin (generic)"],
  drugClass: "tca",
  drugClassLabel: "TCA",
  drugClassFullName: "Tricyclic Antidepressant",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "TCAs", "Doxepin"],
  /* ---- Hero / summary ---- */
  tagline: "The three-dose-band TCA: 3 mg for itch, 6 mg for sleep, 300 mg for depression.",
  summary: "Doxepin is the TCA with a triple-dose-band career: micro-doses (3-6 mg) as a selective H1-antihistamine for insomnia and pruritus (FDA-approved at 3 and 6 mg), mid-doses for anxiety-insomnia, and full doses (150-300 mg) as a classic tricyclic antidepressant; the dose-band principle again, with the H1 receptor as the gear lever.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Doxepin (from its molecular target (H1 (potent antagonism) dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1) to clinical effect.",
    "List the FDA-approved and off-label uses of Doxepin.",
    "Predict the common and serious side effects of Doxepin from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Doxepin.",
    "Compare Doxepin with other tcas and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Doxepin's receptor profile is dose-band dependent: at 3-6 mg it is a selective H1 antagonist (sleep/itch); at antidepressant doses it adds full SERT/NET inhibition.",
    molecularTarget: "H1 (potent antagonism, dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1",
    effect: "Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
    steps: [
      "Doxepin's receptor profile is dose-band dependent: at 3-6 mg it is a selective H1 antagonist (sleep/itch); at antidepressant doses it adds full SERT/NET inhibition.",
      "Receptor binding (H1, M1, alpha-1) produces the adverse-effect texture; reuptake inhibition produces the efficacy.",
      "Bedtime dosing converts sedation into therapeutic sleep.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life 10-30 hours (parent); long for the micro-dose purpose. See mechanism and prescriber sections.",
    halfLife: "10-30 hours (parent); long for the micro-dose purpose.",
    metabolism: "Hepatic CYP2D6 (and others).",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Doxepin",
        sublabel: "Tricyclic antidepressant",
        variant: "inhibit",
      },
      {
        id: "sert",
        label: "SERT",
        sublabel: "Serotonin reuptake",
        variant: "target",
      },
      {
        id: "net",
        label: "NET",
        sublabel: "Norepinephrine reuptake",
        variant: "target",
      },
      {
        id: "m1",
        label: "Muscarinic / H1 / α1",
        sublabel: "Off-target receptor binding",
        variant: "process",
      },
      {
        id: "effect",
        label: "Monamine boost + side effects",
        sublabel: "Efficacy and toxicity from the same molecule",
        variant: "output",
      },
    ],
    edges: [
      {
        from: "drug",
        to: "sert",
        label: "blocks",
        type: "inhibit",
      },
      {
        from: "drug",
        to: "net",
        label: "blocks",
        type: "inhibit",
      },
      {
        from: "drug",
        to: "m1",
        label: "also binds",
        type: "inhibit",
      },
      {
        from: "m1",
        to: "effect",
        label: "dry mouth, sedation, orthostasis",
      },
      {
        from: "sert",
        to: "effect",
        label: "antidepressant effect",
      },
      {
        from: "net",
        to: "effect",
        label: "antidepressant effect",
      },
    ],
    caption: "One molecule, two jobs: reuptake inhibition delivers the antidepressant effect, while off-target receptor binding produces the classic tricyclic side-effect profile.",
  },
  /* ---- Neuroscience mapping ---- */
  neurotransmitters: ["Histamine", "Serotonin (5-HT)", "Norepinephrine (NE)"],
  receptors: ["SERT (inhibited)", "NET (inhibited)", "H1 (antagonised)", "M1 (antagonised)", "Alpha-1 (antagonised)"],
  brainRegionIds: ["raphe-nuclei", "prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Insomnia (sleep maintenance — 3-6 mg)",
      status: "fda-approved",
      description: "The micro-dose identity: selective H1 blockade without the TCA apparatus.",
    },
    {
      name: "Pruritus (itching) — urticaria, atopic dermatitis",
      status: "fda-approved",
      description: "The H1 antihistamine career: 3-6 mg as a non-sedating-antihistamine-resistant itch option.",
    },
    {
      name: "Depression / anxiety with depression (full dose)",
      status: "fda-approved",
      description: "The classic TCA career: 150-300 mg.",
    },
    {
      name: "Neuropathic pain",
      status: "off-label",
      description: "TCA-class analgesia.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Doxepin must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
    {
      name: "MAOIs",
      severity: "absolute",
      rationale: "Hypertensive crisis and serotonin syndrome: the classic combination prohibition.",
    },
  ],
  blackBoxWarnings: [
    {
      title: "Suicidal thoughts and behaviours in children, adolescents, and young adults",
      text: "Antidepressants increased the risk of suicidal thinking and behaviour in short-term studies in children, adolescents, and young adults. All patients should be monitored closely, especially early in treatment.",
    },
  ],
  /* ---- Side effects ---- */
  commonSideEffects: [
    {
      name: "Dry mouth",
      frequency: "very-common",
      severity: "moderate",
      description: "Muscarinic blockade: the classic tricyclic complaint.",
      management: "Sips; sugar-free gum; dose timing.",
    },
    {
      name: "Constipation",
      frequency: "very-common",
      severity: "moderate",
      description: "Anticholinergic bowel slowing.",
      management: "Bowel regimen; fluids; fibre.",
    },
    {
      name: "Sedation and drowsiness",
      frequency: "very-common",
      severity: "moderate",
      description: "H1 blockade: often therapeutic in depressed insomniacs.",
      management: "Bedtime-weighted dosing.",
    },
    {
      name: "Blurred vision and urinary hesitation",
      frequency: "common",
      severity: "moderate",
      description: "Anticholinergic ocular and bladder effects: urinary retention in older men.",
      management: "Ocular review; caution with prostatism.",
    },
    {
      name: "Orthostatic hypotension",
      frequency: "common",
      severity: "severe",
      description: "Alpha-1 blockade: falls in the elderly, the practical dose-limit.",
      management: "Rise slowly; BP checks; elderly caution.",
    },
    {
      name: "Weight gain and increased appetite",
      frequency: "common",
      severity: "moderate",
      description: "H1/5-HT2C-mediated: the tricyclic metabolic story.",
      management: "Lifestyle structure from the start.",
    },
    {
      name: "Sexual dysfunction",
      frequency: "common",
      severity: "moderate",
      description: "Serotonergic and anticholinergic combined.",
      management: "Counsel; dose review.",
    },
    {
      name: "Sedation at all doses",
      frequency: "common",
      severity: "moderate",
      description: "Even at 3-6 mg: the intended hypnotic effect with hangover in some.",
      management: "Timing; dose review.",
    },
  ],
  seriousSideEffects: [
    {
      name: "Cardiotoxicity in overdose (the TCA catastrophe)",
      frequency: "rare",
      severity: "life-threatening",
      description: "Wide QRS, arrhythmias, hypotension, seizures: the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose.",
      management: "Small quantities; sodium bicarbonate for QRS widening; ICU care.",
    },
    {
      name: "Lethal arrhythmia in cardiac disease",
      frequency: "uncommon",
      severity: "life-threatening",
      description: "Conduction slowing (quinidine-like). TCAs are dangerous in ischaemic heart disease and conduction disease.",
      management: "ECG before starting in over-40s; avoid in post-MI and heart block.",
    },
    {
      name: "Seizures",
      frequency: "uncommon",
      severity: "severe",
      description: "Dose-related threshold lowering.",
      management: "Dose ceilings; caution in epilepsy.",
    },
    {
      name: "Anticholinergic delirium (elderly)",
      frequency: "uncommon",
      severity: "severe",
      description: "Confusion from antimuscarinic load.",
      management: "Avoid in the elderly cognitively impaired.",
    },
  ],
  /* ---- Safety / monitoring ---- */
  monitoring: [
    {
      parameter: "ECG",
      frequency: "Baseline in over-40s and all with cardiac history",
      rationale: "Conduction-safety gate before starting.",
    },
    {
      parameter: "Blood pressure (orthostatic)",
      frequency: "Baseline and titration",
      rationale: "Alpha-1 falls.",
    },
    {
      parameter: "Tricyclic blood level where available",
      frequency: "When response is poor or adverse effects prominent",
      rationale: "Nortriptyline has the best-documented therapeutic window (50-150 ng/mL).",
    },
    {
      parameter: "Anticholinergic and falls review (elderly)",
      frequency: "Every visit",
      rationale: "The geriatric toll.",
    },
  ],
  interactions: [
    {
      drug: "MAOIs",
      severity: "contraindicated",
      mechanism: "Hypertensive crisis and serotonin syndrome: the classic combination prohibition.",
      action: "14-day washout both directions.",
    },
    {
      drug: "Clonidine and guanethidine",
      severity: "major",
      mechanism: "TCAs block their antihypertensive effect.",
      action: "Avoid.",
    },
    {
      drug: "Antiarrhythmics and QT drugs",
      severity: "major",
      mechanism: "Additive conduction effects.",
      action: "ECG; avoid.",
    },
    {
      drug: "SSRIs (CYP2D6 inhibitors)",
      severity: "major",
      mechanism: "Raise TCA levels: the modern interaction minefield.",
      action: "Dose awareness; levels.",
    },
    {
      drug: "Adrenaline/epinephrine (local anaesthetic with vasoconstrictor)",
      severity: "major",
      mechanism: "TCA-potentiated pressor response: the dental warning.",
      action: "Warn dentists; plain local anaesthetic.",
    },
  ],
  pregnancy: {
    legacyCategory: "C (variable by drug)",
    summary: "Tricyclic human experience is long; no consistent major-malformation signal, but neonatal anticholinergic/withdrawal effects near term. Decisions individualised with obstetrics.",
    lactation: "Excreted in milk in small amounts: infant sedation/anticholinergic monitoring.",
  },
  renalAdjustment: "Standard caution in significant renal impairment.",
  hepaticAdjustment: "Hepatic 2D6 metabolism: reduce dose in significant hepatic impairment.",
  /* ---- Education ---- */
  patientExplanation: "This is a tricyclic antidepressant, one of the oldest and most studied families. It raises two brain chemicals (serotonin and noradrenaline) by slowing their recycling, and also acts on other receptors that cause its well-known effects: dry mouth, constipation, drowsiness, and dizziness on standing. The dose is built up slowly, taken mostly at bedtime, and these medicines must be kept safely away from children because an overdose is dangerous to the heart.",
  patientEducationPoints: [
    "Take it exactly as prescribed, at the same time each day.",
    "Do not stop suddenly; discuss any change with your doctor first.",
    "Report persistent or worrying side effects early.",
    "Benefit from Doxepin builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The dose-band masterpiece: 3 mg = pure H1 sleep/itch drug; 300 mg = full tricyclic: the same molecule wearing three costumes.",
    "The micro-dose logic: below 6 mg, doxepin binds ONLY H1 (no SERT/NET engagement); a selective antihistamine in TCA clothing.",
    "The itch niche: dermatology's tricyclic; the antihistamine that works when fexofenadine-class fails.",
    "Sleep-maintenance (not onset) is the micro-dose's target, matching half-life to the 3 am waking pattern.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Doxepin: Doxepin's receptor profile is dose-band dependent: at 3-6 mg it is a selective H1 antagonist (sleep/itch); at antidepressant doses it adds full SERT/NET inhibition.",
        "Uses of Doxepin: Insomnia (sleep maintenance, 3-6 mg); Pruritus (itching): urticaria, atopic dermatitis; Depression / anxiety with depression (full dose); Neuropathic pain",
        "Triple dose-bands: 3 mg (insomnia), 3-6 mg (pruritus), 150-300 mg (depression); the dose-band principle incarnate.",
        "Micro-dose = selective H1 antagonism (no reuptake inhibition at 3-6 mg).",
      ],
      practical: [
        "Prescribe Doxepin for insomnia (sleep maintenance, 3-6 mg) with dose, timing, and duration.",
        "Outline the monitoring plan: ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent)",
      ],
      longAnswer: [
        "Doxepin: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Triple dose-bands: 3 mg (insomnia), 3-6 mg (pruritus), 150-300 mg (depression); the dose-band principle incarnate.",
        "Micro-dose = selective H1 antagonism (no reuptake inhibition at 3-6 mg).",
      ],
    },
    neetPg: {
      highYield: [
        "Triple dose-bands: 3 mg (insomnia), 3-6 mg (pruritus), 150-300 mg (depression); the dose-band principle incarnate.",
        "Micro-dose = selective H1 antagonism (no reuptake inhibition at 3-6 mg).",
        "FDA-approved for insomnia (3-6 mg) AND depression (full dose).",
        "The dermatologist's TCA (itch).",
        "Class overdose cardiotoxicity at FULL doses only (micro-dose-safe).",
      ],
      pyqConcepts: [
        "Mechanism/target of Doxepin",
        "Key adverse effect: Cardiotoxicity in overdose (the TCA catastrophe)",
        "Dosing and titration of Doxepin",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Doxepin develops cardiotoxicity in overdose (the tca catastrophe): next best step?",
        "When to choose Doxepin over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: H1 (potent antagonism, dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1",
        "Most common side effects: Dry mouth, Constipation, Sedation and drowsiness",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The dose-band masterpiece: 3 mg = pure H1 sleep/itch drug; 300 mg = full tricyclic: the same molecule wearing three costumes.",
        "The micro-dose logic: below 6 mg, doxepin binds ONLY H1 (no SERT/NET engagement); a selective antihistamine in TCA clothing.",
        "The itch niche: dermatology's tricyclic; the antihistamine that works when fexofenadine-class fails.",
        "Sleep-maintenance (not onset) is the micro-dose's target, matching half-life to the 3 am waking pattern.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Triple dose-bands: 3 mg (insomnia), 3-6 mg (pruritus), 150-300 mg (depression); the dose-band principle incarnate.",
    "Micro-dose = selective H1 antagonism (no reuptake inhibition at 3-6 mg).",
    "FDA-approved for insomnia (3-6 mg) AND depression (full dose).",
    "The dermatologist's TCA (itch).",
    "Class overdose cardiotoxicity at FULL doses only (micro-dose-safe).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: insomnia (sleep maintenance, 3-6 mg)",
      presentation: "A patient presenting with insomnia (sleep maintenance, 3-6 mg), started on Doxepin.",
      history: "A adult patient presents with a insomnia (sleep maintenance, 3-6 mg) picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with insomnia (sleep maintenance, 3-6 mg); physical examination and baseline investigations are unremarkable.",
      diagnosis: "Insomnia (sleep maintenance, 3-6 mg). Differentials are considered and excluded clinically.",
      rationale: "Doxepin is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (TCA) with strong evidence in this condition.",
      management: "Started at 3 mg 30 min before bed, titrated to 3-6 mg with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Doxepin takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "TCA comparison: choosing within the class",
      primaryDrug: "Doxepin",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "H1 (potent antagonism, dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1",
          comparisons: [
            {
              drug: "Imipramine",
              value: "See full guide",
            },
            {
              drug: "Nortriptyline",
              value: "See full guide",
            },
            {
              drug: "Amoxapine",
              value: "See full guide",
            },
            {
              drug: "Desipramine",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "10-30 hours (parent); long for the micro-dose purpose.",
          comparisons: [
            {
              drug: "Imipramine",
              value: "—",
            },
            {
              drug: "Nortriptyline",
              value: "—",
            },
            {
              drug: "Amoxapine",
              value: "—",
            },
            {
              drug: "Desipramine",
              value: "—",
            },
          ],
        },
        {
          attribute: "Weight gain",
          primaryValue: "Weight gain common: the tricyclic story.",
          comparisons: [
            {
              drug: "Imipramine",
              value: "Weight gain common: the tricyclic story.",
            },
            {
              drug: "Nortriptyline",
              value: "Weight gain common: the tricyclic story.",
            },
            {
              drug: "Amoxapine",
              value: "Weight gain common: the tricyclic story.",
            },
            {
              drug: "Desipramine",
              value: "Weight gain common: the tricyclic story.",
            },
          ],
        },
        {
          attribute: "Sedation",
          primaryValue: "Common: exploited by bedtime dosing.",
          comparisons: [
            {
              drug: "Imipramine",
              value: "Common: exploited by bedtime dosing.",
            },
            {
              drug: "Nortriptyline",
              value: "Common: exploited by bedtime dosing.",
            },
            {
              drug: "Amoxapine",
              value: "Common: exploited by bedtime dosing.",
            },
            {
              drug: "Desipramine",
              value: "Common: exploited by bedtime dosing.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "The H1-pure micro-dose to the full TCA: three drugs in one",
          comparisons: [
            {
              drug: "Imipramine",
              value: "The founding TCA: depression, enuresis, and panic history",
            },
            {
              drug: "Nortriptyline",
              value: "The TCA survivor: level-guided, post-MI-safe, pain-effective",
            },
            {
              drug: "Amoxapine",
              value: "The TCA-neuroleptic hybrid. EPS warnings included",
            },
            {
              drug: "Desipramine",
              value: "The NET-pure TCA: energising, and the paediatric-cardiac caution",
            },
          ],
        },
      ],
      takeaway: "All tcas share a core mechanism, but they differ in half-life, weight gain, sedation, and drug interactions. Choice within the class is driven by patient profile: comorbidity, age, other medications, and which side effects the patient can least afford.",
    },
  ],
  /* ---- Timeline ---- */
  timeline: [
    {
      id: "t1",
      time: "Hours",
      title: "Drug reaches the brain",
      description: "Doxepin reaches peak plasma concentration and begins acting at its molecular target (H1 (potent antagonism, dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
      phase: "onset",
    },
    {
      id: "t2",
      time: "Days 1–7",
      title: "Early adaptation",
      description: "Side effects are usually most noticeable in the first week (dry mouth, constipation, sedation and drowsiness). Many settle as the body adapts.",
      phase: "onset",
    },
    {
      id: "t3",
      time: "Weeks 1–4 (Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.)",
      title: "Therapeutic effect builds",
      description: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Doxepin is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Doxepin take to work?",
      answer: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.. Like most psychotropic medications, the full benefit builds gradually, some symptoms (sleep, energy, appetite) may improve before the main target symptoms respond. Do not stop early because you don't feel immediate effects.",
    },
    {
      question: "What are the most common side effects of Doxepin?",
      answer: "The most frequently reported effects are: Dry mouth, Constipation, Sedation and drowsiness, Blurred vision and urinary hesitation, Orthostatic hypotension. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Doxepin suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Doxepin habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Doxepin exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Doxepin during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Doxepin may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
    },
  ],
  /* ---- References & related ---- */
  references: {
    guidelines: [
      {
        source: "APA Practice Guideline for MDD; NICE CG91",
      },
    ],
    textbooks: [
      {
        source: "Stahl's Essential Psychopharmacology: The Prescriber's Guide",
        section: "6th ed. (2017), doxepin monograph, p. 39",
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
        source: "FDA Prescribing Information for Sinequan (Doxepin)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for doxepin — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Doxepin",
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
      name: "Imipramine",
      slug: "imipramine",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Nortriptyline",
      slug: "nortriptyline",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Amoxapine",
      slug: "amoxapine",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Desipramine",
      slug: "desipramine",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Dothiepin",
      slug: "dothiepin",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Lofepramine",
      slug: "lofepramine",
      drugClass: "TCA",
      relationship: "Same class (TCA)",
    },
    {
      name: "Amitriptyline",
      slug: "amitriptyline",
      drugClass: "Established agent",
      relationship: "Class reference compound",
    },
  ],
  relatedConditions: [
    {
      name: "Insomnia (sleep maintenance — 3-6 mg)",
      relationship: "primary",
    },
    {
      name: "Pruritus (itching) — urticaria, atopic dermatitis",
      relationship: "primary",
    },
    {
      name: "Depression / anxiety with depression (full dose)",
      relationship: "primary",
    },
    {
      name: "Neuropathic pain",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Doxepin",
      type: "drug",
      href: "/drugs/doxepin",
      note: "The drug you're reading about",
    },
    {
      label: "TCA",
      type: "class",
      href: "#mechanism",
      note: "Tricyclic Antidepressant",
    },
    {
      label: "Histamine",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "Serotonin (5-HT)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "H1 (potent antagonism, dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Insomnia (sleep maintenance, 3-6 mg)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Pruritus (itching): urticaria, atopic dermatitis",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Depression / anxiety with depression (full dose)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Cardiotoxicity in overdose (the TCA catastrophe)",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Lethal arrhythmia in cardiac disease",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Dry mouth",
      type: "side-effect",
      href: "#side-effects",
      note: "Most common side effect",
    },
    {
      label: "Patient Guide. Doxepin",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The three-dose-band TCA: 3 mg for itch, 6 mg for sleep, 300 mg for depression.",
    summary: "Doxepin is a prescription medicine used to treat insomnia (sleep maintenance, 3-6 mg). It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "This is a tricyclic antidepressant, one of the oldest and most studied families. It raises two brain chemicals (serotonin and noradrenaline) by slowing their recycling, and also acts on other receptors that cause its well-known effects: dry mouth, constipation, drowsiness, and dizziness on standing. The dose is built up slowly, taken mostly at bedtime, and these medicines must be kept safely away from children because an overdose is dangerous to the heart.",
    sideEffects: "The most common side effects are: dry mouth, constipation, sedation and drowsiness, blurred vision and urinary hesitation, orthostatic hypotension, weight gain and increased appetite. These usually appear early and many settle with time. Serious effects are uncommon but important to know: Cardiotoxicity in overdose (the TCA catastrophe) and Lethal arrhythmia in cardiac disease. Contact your doctor urgently if you experience these. Tell your doctor about any effect that persists or worries you: there is almost always a solution.",
    monitoring: "Your doctor will monitor: ecg (baseline in over-40s and all with cardiac history); blood pressure (orthostatic) (baseline and titration); tricyclic blood level where available (when response is poor or adverse effects prominent). Keep every appointment: these checks are how the treatment stays safe.",
    contraindications: "Do not take this medicine if: you have a known allergy to it. Always share your full medical history and medicine list with your doctor.",
    interactions: "Tell your doctor and pharmacist about everything you take, including over-the-counter and herbal products. Common interacting agents include: MAOIs, Clonidine and guanethidine, Antiarrhythmics and QT drugs, SSRIs (CYP2D6 inhibitors). Avoid alcohol unless your doctor says it is safe.",
  },
  /* ---- India-first extensions ---- */
  indianPractice: {
    prescriptionStatus: "Schedule H",
    brands: [
      {
        name: "Doxepin (limited availability)",
        manufacturer: "imported",
        strengths: "10-75 mg caps; 3/6 mg rarely",
      },
    ],
    typicalDoses: "Sleep 3-6 mg; depression 150-300 mg.",
    prescribingScenarios: ["Itch-insomnia in dermatology liaison.", "Classic TCA where cheapest needed."],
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
    familyName: "TCAs",
    members: [
      {
        name: "Doxepin",
        slug: "doxepin",
        relationship: "This guide",
        distinguishing: "The H1-pure micro-dose to the full TCA: three drugs in one",
      },
      {
        name: "Imipramine",
        slug: "imipramine",
        relationship: "Same class (TCA)",
        distinguishing: "The founding TCA: depression, enuresis, and panic history",
      },
      {
        name: "Nortriptyline",
        slug: "nortriptyline",
        relationship: "Same class (TCA)",
        distinguishing: "The TCA survivor: level-guided, post-MI-safe, pain-effective",
      },
      {
        name: "Amoxapine",
        slug: "amoxapine",
        relationship: "Same class (TCA)",
        distinguishing: "The TCA-neuroleptic hybrid. EPS warnings included",
      },
      {
        name: "Desipramine",
        slug: "desipramine",
        relationship: "Same class (TCA)",
        distinguishing: "The NET-pure TCA: energising, and the paediatric-cardiac caution",
      },
      {
        name: "Dothiepin",
        slug: "dothiepin",
        relationship: "Same class (TCA)",
        distinguishing: "The retired UK sedative TCA: overdose-toxicity caution",
      },
      {
        name: "Lofepramine",
        slug: "lofepramine",
        relationship: "Same class (TCA)",
        distinguishing: "The UK kinder TCA: imipramine's safer cousin",
      },
      {
        name: "Maprotiline",
        slug: "maprotiline",
        relationship: "Same class (TCA)",
        distinguishing: "The tetracyclic. NET potency with the seizure ceiling",
      },
      {
        name: "Mianserin",
        slug: "mianserin",
        relationship: "Same class (TCA)",
        distinguishing: "Mirtazapine's precursor, with the FBC monitoring",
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
      question: "Which molecular target does Doxepin primarily act on?",
      options: [
        "H1 (potent antagonism — dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Doxepin acts primarily at H1 (potent antagonism — dominant at micro-dose) + SERT/NET (at full dose); M1, alpha-1. Doxepin's receptor profile is dose-band dependent: at 3-6 mg it is a selective H1 antagonist (sleep/itch); at antidepressant doses it adds full SERT/NET inhibition.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Doxepin?",
      options: ["Dry mouth", "Constipation", "Sedation and drowsiness", "Blurred vision and urinary hesitation"],
      correctIndex: 0,
      explanation: "Dry mouth — Muscarinic blockade — the classic tricyclic complaint.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Doxepin for insomnia (sleep maintenance)?",
      options: ["3-6 mg", "6 mg", "3-6 mg (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For insomnia (sleep maintenance): start 3 mg 30 min before bed, target 3-6 mg, maximum 6 mg. May increase to 6 mg",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tca-dox-01",
      question: "Doxepin stands out among the tricyclic antidepressants for:",
      options: [
        "The strongest dopamine-transporter blockade",
        "The strongest SERT blockade",
        "The strongest H1 blockade — the basis of its sedation and its low-dose hypnotic role",
        "The strongest MAO-B inhibition"
      ],
      correctIndex: 2,
      explanation: "Doxepin carries the highest H1 affinity of any TCA — the class-leading histamine blockade that produces its deep sedation, weight gain and, at tiny doses, a clean hypnotic effect. SERT supremacy belongs to clomipramine, and meaningful DAT or MAO-B action is not part of any TCA's profile. Receptor-rank recall ('doxepin = H1, clomipramine = SERT, desipramine = NET') answers a disproportionate share of TCA comparisons.",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-dox-02",
      question: "Low-dose doxepin (3-6 mg) is marketed as a hypnotic. At that dose its pharmacological action is:",
      options: [
        "SERT blockade sufficient for an antidepressant effect",
        "NET blockade sufficient for pain relief",
        "D2 blockade sufficient for sedation",
        "Selective H1 antagonism — hypnotic effect without meaningful reuptake blockade"
      ],
      correctIndex: 3,
      explanation: "At 3-6 mg, doxepin achieves H1 occupancy — the hypnotic mechanism — while SERT/NET blockade requires much higher, antidepressant-range exposure, so the low-dose product is functionally a selective antihistamine. D2 blockade is antipsychotic pharmacology (amoxapine being the lone antidepressant exception) and has no hypnotic label here. This dose-selectivity question is the standard way examiners test receptor-affinity logic.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-dox-03",
      question: "A 71-year-old widow with chronic insomnia had two night-time falls on zolpidem and refuses benzodiazepines. She is not depressed and wants 'something gentler'. A reasonable option is:",
      options: [
        "Amitriptyline 75 mg at bedtime",
        "Low-dose doxepin 3-6 mg at bedtime",
        "Doxepin 100 mg at bedtime",
        "Clomipramine 25 mg at bedtime"
      ],
      correctIndex: 1,
      explanation: "Low-dose doxepin gives H1-mediated sleep onset and maintenance without benzodiazepine-receptor effects, and at 3-6 mg it avoids most of the anticholinergic-cardiac burden that full TCA doses would impose on a 71-year-old. The 75-100 mg TCA options are antidepressant doses with real fall, conduction and anticholinergic risk and no extra hypnotic benefit for a non-depressed patient, and clomipramine adds seizure and cardiac concerns for zero sleep advantage. Same molecule, tenfold different risk — dose makes the drug.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-dox-04",
      question: "A 40-year-old with refractory pruritus of atopic dermatitis finds oral antihistamines too sedating for work hours. Which option from the TCA family is appropriate?",
      options: [
        "Oral doxepin 75 mg during the day",
        "Topical doxepin 5% cream",
        "Topical imipramine gel",
        "Oral clomipramine 10 mg three times daily"
      ],
      correctIndex: 1,
      explanation: "Topical doxepin relieves itching in atopic dermatitis and lichen simplex by local H1 blockade (Indian formularies list a 5% cream), delivering antipruritic effect with minimal systemic sedation when used on limited areas. There is no such thing as topical imipramine, daytime oral doxepin 75 mg is an antidepressant dose that guarantees sedation, and clomipramine has no antipruritic niche. Counsel patients that applying it to large body surfaces can still produce drowsiness from absorption.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-dox-05",
      question: "A 55-year-old on doxepin 50 mg at night for depression with insomnia complains of heavy morning grogginess and slowed reaction time while driving to work. The best explanation and step is:",
      options: [
        "Paradoxical stimulation — switch to a morning dose",
        "Accumulation of an active metabolite with a 3-day half-life — stop the drug immediately",
        "Tolerance to the hypnotic effect — double the bedtime dose",
        "Long half-life (about 16-24 hours) with residual H1 sedation carried into the next day — reduce the dose and counsel about driving"
      ],
      correctIndex: 3,
      explanation: "Doxepin's half-life sits in the 16-24 hour band shared with amitriptyline and imipramine, so an antidepressant-dose night dose leaves H1 sedation on board the next morning — the classic hangover effect, worst in older patients and drivers. Doubling deepens the carryover, there is no 3-day metabolite, and morning dosing simply relocates the sedation into the working day. Dose reduction, earlier dosing or a shorter-half-life alternative is the practical fix.",
      afterSectionId: "timeline",
    },
    {
      id: "tca-dox-06",
      question: "A 66-year-old man with treated BPH starts doxepin 75 mg for depression. On day 4 he cannot pass urine and the bladder is palpably distended. The best explanation is:",
      options: [
        "Antimuscarinic effects aggravating prostatic outflow obstruction",
        "Alpha-1 blockade relaxing the bladder neck — expected and benign, wait for tolerance",
        "SIADH with overflow incontinence",
        "H1 blockade paralysing the detrusor"
      ],
      correctIndex: 0,
      explanation: "Doxepin is a strongly muscarinic TCA, and its anticholinergic action deters detrusor contraction while aggravating prostatic obstruction — producing the classic painful retention that Indian texts flag especially in males with enlarged prostates. Alpha-1 blockade would relax outflow (it is the BPH-treatment mechanism), SIADH has nothing to do with voiding mechanics, and H1 receptors are not the detrusor's control. Stop the drug, catheterise if needed, and count a TCA as a permanent BPH caution.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-dox-07",
      question: "A man on doxepin 75 mg self-starts over-the-counter cimetidine for dyspepsia. A week later his family reports marked sedation and confusion. The best explanation is:",
      options: [
        "Cimetidine induces hepatic metabolism and lowers doxepin levels",
        "Cimetidine inhibits hepatic drug metabolism, raising doxepin levels and producing sedative toxicity",
        "Antacid chelation has increased doxepin absorption",
        "Doxepin inhibits cimetidine, causing acid hypersecretion"
      ],
      correctIndex: 1,
      explanation: "Cimetidine is the textbook broad CYP inhibitor; by slowing hepatic clearance it raises TCA levels — doxepin included — and the clinical result is disproportionate sedation and confusion. Induction is the opposite of cimetidine's action, chelation would reduce rather than boost absorption, and the fourth option is pharmacologically backwards. Switching to a non-inhibiting antisecretory agent (or antacid timing separation) resolves the interaction.",
      afterSectionId: "neural-pathways",
    },
    {
      id: "tca-dox-08",
      question: "The pharmacological basis of doxepin's 'two personalities' — hypnotic at 3-6 mg, antidepressant at reuptake-blocking doses — is:",
      options: [
        "H1 receptors are occupied at very low concentrations, while meaningful SERT/NET blockade requires much higher drug exposure",
        "Low doses are converted overnight into a special hypnotic metabolite",
        "The blood-brain barrier admits only low doses at night",
        "CYP2D6 activity varies circadianly, changing the active fraction"
      ],
      correctIndex: 0,
      explanation: "It is pure receptor-affinity logic: doxepin's H1 affinity is its strongest binding property, so hypnotic H1 occupancy happens at a fraction of the concentration needed to inhibit the monoamine transporters — hence the 3-6 mg hypnotic versus antidepressant doses an order of magnitude higher. Doxepin does have an active demethylated metabolite, but it is not a bedtime-specific 'hypnotic switch'; the barrier and circadian claims are inventions. This question pattern — affinity versus exposure — recurs for every low-dose repurposing story.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-doxepin-01",
      question: "At a dose of 3-6 mg at bedtime, doxepin has a specific FDA-approved indication. What is it?",
      options: [
        "Fibromyalgia",
        "Panic disorder",
        "Insomnia, particularly sleep maintenance",
        "Neuropathic pain"
      ],
      correctIndex: 2,
      explanation: "Very low dose doxepin (3 mg and 6 mg) is FDA-approved for insomnia characterised by difficulty staying asleep - at these doses antihistamine H1 blockade dominates without meaningful reuptake inhibition. The same structure at antidepressant doses (75-300 mg) causes substantial anticholinergic and cardiac effects.",
      afterSectionId: "top",
    },
    {
      id: "ds-doxepin-02",
      question: "Among the TCAs, doxepin is distinguished by which receptor property?",
      options: [
        "Strong dopamine D2 antagonism",
        "Selective noradrenaline reuptake inhibition with no sedation",
        "Irreversible monoamine oxidase inhibition",
        "The highest histamine H1 receptor affinity, explaining its marked sedation and weight gain"
      ],
      correctIndex: 3,
      explanation: "Doxepin has the highest H1 affinity among the TCAs, which is exactly why it produces prominent sedation and weight gain - and why it could be repurposed at micro-doses for insomnia. That strong H1 binding is a pharmacodynamic hallmark worth remembering for exam questions on sedating antidepressants.",
      afterSectionId: "mechanism",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Doxepin in two sentences.",
      answer: "Doxepin's receptor profile is dose-band dependent: at 3-6 mg it is a selective H1 antagonist (sleep/itch); at antidepressant doses it adds full SERT/NET inhibition. Net effect: Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Doxepin.",
      answer: "Insomnia (sleep maintenance, 3-6 mg), Pruritus (itching): urticaria, atopic dermatitis, Depression / anxiety with depression (full dose), Neuropathic pain. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Doxepin and how you would manage it.",
      answer: "Cardiotoxicity in overdose (the TCA catastrophe): Wide QRS, arrhythmias, hypotension, seizures; the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose. Management: Small quantities; sodium bicarbonate for QRS widening; ICU care.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Doxepin require?",
      answer: "ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent); Anticholinergic and falls review (elderly) (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Doxepin that separates safe prescribers from unsafe ones.",
      answer: "The dose-band masterpiece: 3 mg = pure H1 sleep/itch drug; 300 mg = full tricyclic: the same molecule wearing three costumes.",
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
      checkpoint: "You now know what Doxepin is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Doxepin works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Doxepin safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Doxepin.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Doxepin with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Doxepin.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.",
    ],
    ifItWorks: [
      "Continue Doxepin at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Doxepin (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Doxepin follow directly from its receptor and organ effects: predict them from the mechanism.",
    ],
    sideEffectManagement: [
      "Wait (many effects settle in 1–2 weeks).",
      "Reduce the dose.",
      "Switch if dose adjustment fails.",
    ],
    sideEffectRescue: [
      "Dose reduction or timing change before discontinuation.",
    ],
    weightGain: "Weight gain common: the tricyclic story.",
    sedation: "Common: exploited by bedtime dosing.",
    dosing: [
      {
        indication: "Insomnia (sleep maintenance)",
        starting: "3 mg 30 min before bed",
        titration: "May increase to 6 mg",
        target: "3-6 mg",
        max: "6 mg",
      },
      {
        indication: "Pruritus",
        starting: "3 mg at bedtime",
        titration: "3-6 mg",
        target: "3-6 mg",
        max: "6 mg",
      },
      {
        indication: "Depression",
        starting: "25-50 mg at bedtime",
        titration: "Increase to 150-300 mg over weeks",
        target: "150-300 mg/day",
        max: "300 mg/day",
      },
    ],
    dosageForms: ["Capsules 10-100 mg (classic)", "Tablets 3, 6 mg (Silenor)", "Oral concentrate"],
    dosingTips: [
      "Bedtime-weighted dosing.",
      "ECG before starting in over-40s.",
      "Small safe quantities in suicidal patients.",
    ],
    overdose: [
      "Overdose with Doxepin is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Doxepin is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: 10-30 hours (parent); long for the micro-dose purpose..",
      "Metabolism: Hepatic CYP2D6 (and others)..",
    ],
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
      "The H1-pure micro-dose to the full TCA: three drugs in one",
    ],
    potentialDisadvantages: [
      "See adverse effects section: the main disadvantages of Doxepin are its key side effects.",
    ],
    primaryTargetSymptoms: ["Major depression", "Anxiety spectrum", "Neuropathic pain (agent-specific)", "Enuresis/ADHD (agent-specific)"],
    pearls: [
      "The dose-band masterpiece: 3 mg = pure H1 sleep/itch drug; 300 mg = full tricyclic: the same molecule wearing three costumes.",
      "The micro-dose logic: below 6 mg, doxepin binds ONLY H1 (no SERT/NET engagement); a selective antihistamine in TCA clothing.",
      "The itch niche: dermatology's tricyclic; the antihistamine that works when fexofenadine-class fails.",
      "Sleep-maintenance (not onset) is the micro-dose's target, matching half-life to the 3 am waking pattern.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
