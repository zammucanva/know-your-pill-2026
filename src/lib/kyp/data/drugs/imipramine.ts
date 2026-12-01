import type { Drug } from "../types";

/**
 * Imipramine — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), imipramine monograph (book p. 58)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const imipramine: Drug = {
  /* ---- Identity ---- */
  slug: "imipramine",
  genericName: "Imipramine",
  brandNames: ["Tofranil", "Tofranil PM", "Antidep / Imipramine (India)"],
  drugClass: "tca",
  drugClassLabel: "TCA",
  drugClassFullName: "Tricyclic Antidepressant",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "TCAs", "Imipramine"],
  /* ---- Hero / summary ---- */
  tagline: "The original tricyclic: 1950s antidepressant, enuresis drug, and the prototype of the whole class.",
  summary: "Imipramine is the founding tricyclic antidepressant (the 1957 chlorpromazine-derivative that opened antidepressant pharmacology): balanced SERT and NET inhibition with the classic antihistamine-anticholinergic-alpha1 adverse-effect triad. FDA-approved for depression and childhood enuresis (its second famous life), and historically the first-line treatment of panic disorder: a three-career drug.",
  estimatedReadTime: "14 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Imipramine, from its molecular target (SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)) to clinical effect.",
    "List the FDA-approved and off-label uses of Imipramine.",
    "Predict the common and serious side effects of Imipramine from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Imipramine.",
    "Compare Imipramine with other tcas and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Imipramine inhibits serotonin and norepinephrine reuptake with balanced potency plus the classic tricyclic receptor-binding profile.",
    molecularTarget: "SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)",
    effect: "Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
    steps: [
      "Imipramine inhibits serotonin and norepinephrine reuptake with balanced potency plus the classic tricyclic receptor-binding profile.",
      "Receptor binding (H1, M1, alpha-1) produces the adverse-effect texture; reuptake inhibition produces the efficacy.",
      "Bedtime dosing converts sedation into therapeutic sleep.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life 4-18 hours (wide; active metabolite desipramine longer). See mechanism and prescriber sections.",
    halfLife: "4-18 hours (wide; active metabolite desipramine longer).",
    metabolism: "Hepatic CYP2D6 (and others).",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Imipramine",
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
  neurotransmitters: ["Serotonin (5-HT)", "Norepinephrine (NE)"],
  receptors: ["SERT (inhibited)", "NET (inhibited)", "H1 (antagonised)", "M1 (antagonised)", "Alpha-1 (antagonised)"],
  brainRegionIds: ["raphe-nuclei", "prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Depression",
      status: "fda-approved",
      description: "The original indication; bedtime-weighted dosing.",
    },
    {
      name: "Childhood enuresis (≥ 6 years)",
      status: "fda-approved",
      description: "Its famous second indication: the noradrenergic bladder effect.",
    },
    {
      name: "Panic disorder (historical first-line)",
      status: "off-label",
      description: "The original anti-panic drug: now third-line behind SSRIs.",
    },
    {
      name: "Adjunct in neuropathic pain",
      status: "off-label",
      description: "TCA-class analgesia.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Imipramine must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
    "Benefit from Imipramine builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The 1957 story: a chlorpromazine analogue tested as an antipsychotic that made psychiatric patients happier; imipramine opened antidepressant pharmacology.",
    "The enuresis mechanism: noradrenergic facilitation of bladder storage; the bed-wetting career of a classic antidepressant.",
    "Panic history: imipramine was the first drug shown to block panic attacks; the founder of anti-panic pharmacotherapy.",
    "Desipramine is imipramine's ACTIVE METABOLITE (NET-selective): the family tree continues.",
    "The dose-build patience: therapeutic effect needs 150-200 mg; patients abandoned at 75 mg were never treated.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Imipramine: Imipramine inhibits serotonin and norepinephrine reuptake with balanced potency plus the classic tricyclic receptor-binding profile.",
        "Uses of Imipramine: Depression; Childhood enuresis (≥ 6 years); Panic disorder (historical first-line); Adjunct in neuropathic pain",
        "The FIRST tricyclic antidepressant (1957): the class prototype.",
        "Balanced SERT/NET inhibition + H1/M1/alpha-1 binding (the classic TCA profile).",
      ],
      practical: [
        "Prescribe Imipramine for depression with dose, timing, and duration.",
        "Outline the monitoring plan: ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent)",
      ],
      longAnswer: [
        "Imipramine: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "The FIRST tricyclic antidepressant (1957): the class prototype.",
        "Balanced SERT/NET inhibition + H1/M1/alpha-1 binding (the classic TCA profile).",
      ],
    },
    neetPg: {
      highYield: [
        "The FIRST tricyclic antidepressant (1957): the class prototype.",
        "Balanced SERT/NET inhibition + H1/M1/alpha-1 binding (the classic TCA profile).",
        "Unique approval: childhood ENURESIS (≥ 6 years).",
        "Original anti-panic drug (now historical).",
        "Metabolised to desipramine (active, NET-selective metabolite).",
        "Dose 150-200 mg therapeutic; cardiotoxic in overdose (the class danger).",
      ],
      pyqConcepts: [
        "Mechanism/target of Imipramine",
        "Key adverse effect: Cardiotoxicity in overdose (the TCA catastrophe)",
        "Dosing and titration of Imipramine",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Imipramine develops cardiotoxicity in overdose (the tca catastrophe): next best step?",
        "When to choose Imipramine over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)",
        "Most common side effects: Dry mouth, Constipation, Sedation and drowsiness",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The 1957 story: a chlorpromazine analogue tested as an antipsychotic that made psychiatric patients happier; imipramine opened antidepressant pharmacology.",
        "The enuresis mechanism: noradrenergic facilitation of bladder storage; the bed-wetting career of a classic antidepressant.",
        "Panic history: imipramine was the first drug shown to block panic attacks; the founder of anti-panic pharmacotherapy.",
        "Desipramine is imipramine's ACTIVE METABOLITE (NET-selective): the family tree continues.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "The FIRST tricyclic antidepressant (1957): the class prototype.",
    "Balanced SERT/NET inhibition + H1/M1/alpha-1 binding (the classic TCA profile).",
    "Unique approval: childhood ENURESIS (≥ 6 years).",
    "Original anti-panic drug (now historical).",
    "Metabolised to desipramine (active, NET-selective metabolite).",
    "Dose 150-200 mg therapeutic; cardiotoxic in overdose (the class danger).",
    "Bedtime-weighted dosing; ECG in over-40s.",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: depression",
      presentation: "A patient presenting with depression, started on Imipramine.",
      history: "A adult patient presents with a depression picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with depression; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Depression. Differentials are considered and excluded clinically.",
      rationale: "Imipramine is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (TCA) with strong evidence in this condition.",
      management: "Started at 25 mg at bedtime, titrated to 150-200 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Imipramine takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "TCA comparison: choosing within the class",
      primaryDrug: "Imipramine",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)",
          comparisons: [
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
            {
              drug: "Doxepin",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "4-18 hours (wide; active metabolite desipramine longer).",
          comparisons: [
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
            {
              drug: "Doxepin",
              value: "—",
            },
          ],
        },
        {
          attribute: "Weight gain",
          primaryValue: "Weight gain common: the tricyclic story.",
          comparisons: [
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
            {
              drug: "Doxepin",
              value: "Weight gain common: the tricyclic story.",
            },
          ],
        },
        {
          attribute: "Sedation",
          primaryValue: "Common: exploited by bedtime dosing.",
          comparisons: [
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
            {
              drug: "Doxepin",
              value: "Common: exploited by bedtime dosing.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "The founding TCA: depression, enuresis, and panic history",
          comparisons: [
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
            {
              drug: "Doxepin",
              value: "The H1-pure micro-dose to the full TCA: three drugs in one",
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
      description: "Imipramine reaches peak plasma concentration and begins acting at its molecular target (SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Imipramine is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Imipramine take to work?",
      answer: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.. Like most psychotropic medications, the full benefit builds gradually, some symptoms (sleep, energy, appetite) may improve before the main target symptoms respond. Do not stop early because you don't feel immediate effects.",
    },
    {
      question: "What are the most common side effects of Imipramine?",
      answer: "The most frequently reported effects are: Dry mouth, Constipation, Sedation and drowsiness, Blurred vision and urinary hesitation, Orthostatic hypotension. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Imipramine suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Imipramine habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Imipramine exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Imipramine during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Imipramine may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), imipramine monograph, p. 58",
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
        source: "FDA Prescribing Information for Tofranil (Imipramine)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for imipramine — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Imipramine",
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
      name: "Doxepin",
      slug: "doxepin",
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
      name: "Depression",
      relationship: "primary",
    },
    {
      name: "Childhood enuresis (≥ 6 years)",
      relationship: "primary",
    },
    {
      name: "Panic disorder (historical first-line)",
      relationship: "off-label",
    },
    {
      name: "Adjunct in neuropathic pain",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Imipramine",
      type: "drug",
      href: "/drugs/imipramine",
      note: "The drug you're reading about",
    },
    {
      label: "TCA",
      type: "class",
      href: "#mechanism",
      note: "Tricyclic Antidepressant",
    },
    {
      label: "Serotonin (5-HT)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "Norepinephrine (NE)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Depression",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Childhood enuresis (≥ 6 years)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Panic disorder (historical first-line)",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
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
      label: "Patient Guide. Imipramine",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The original tricyclic: 1950s antidepressant, enuresis drug, and the prototype of the whole class.",
    summary: "Imipramine is a prescription medicine used to treat depression. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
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
        name: "Antidep",
        manufacturer: "Nicholas/legacy",
        strengths: "25, 75 mg",
      },
      {
        name: "Depsol / Imipramine generic",
        manufacturer: "various",
        strengths: "10-75 mg",
      },
    ],
    typicalDoses: "Depression 25 mg nocte → 150-200 mg; enuresis 25-50 mg nocte.",
    prescribingScenarios: [
      "Historic formulary backbone in Indian psychiatry.",
      "Paediatric enuresis clinics.",
    ],
    availability: {
      governmentHospitals: true,
      privatePharmacies: true,
      urban: true,
      rural: true,
    },
    costCategory: "low",
    costNote: "Cost varies by manufacturer and region.",
    monitoring: "ECG > 40s; orthostatic BP.",
    patientCounselling: [
      "Bedtime dose; dry mouth and constipation expected.",
      "Keep tablets away from children.",
    ],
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
  highYieldLevel: "extreme",
  drugFamilyNav: {
    familyName: "TCAs",
    members: [
      {
        name: "Imipramine",
        slug: "imipramine",
        relationship: "This guide",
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
        name: "Doxepin",
        slug: "doxepin",
        relationship: "Same class (TCA)",
        distinguishing: "The H1-pure micro-dose to the full TCA: three drugs in one",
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
    study: "40 min",
    revision: "6 min",
  },
  /* ---- Educational UX Layer ---- */
  microQuizzes: [
    {
      id: "quiz-mechanism",
      question: "Which molecular target does Imipramine primarily act on?",
      options: [
        "SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism)",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Imipramine acts primarily at SERT and NET (balanced inhibition); H1, M1, alpha-1 (antagonism). Imipramine inhibits serotonin and norepinephrine reuptake with balanced potency plus the classic tricyclic receptor-binding profile.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Imipramine?",
      options: ["Dry mouth", "Constipation", "Sedation and drowsiness", "Blurred vision and urinary hesitation"],
      correctIndex: 0,
      explanation: "Dry mouth — Muscarinic blockade — the classic tricyclic complaint.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Imipramine for depression (outpatient)?",
      options: ["150-200 mg/day", "300 mg/day (inpatient)", "150-200 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For depression (outpatient): start 25 mg at bedtime, target 150-200 mg/day, maximum 300 mg/day (inpatient). Increase by 25 mg every 3-7 days; bedtime-weighted",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tca-imi-01",
      question: "Imipramine, the prototype tricyclic antidepressant, produces its antidepressant effect chiefly by:",
      options: [
        "Increasing GABA release in the amygdala",
        "Blocking the norepinephrine and serotonin transporters (NET and SERT), potentiating NA and 5-HT signalling",
        "Blocking D2 receptors in the mesolimbic pathway",
        "Acting as a full agonist at presynaptic 5-HT1A autoreceptors"
      ],
      correctIndex: 1,
      explanation: "Imipramine inhibits NET and SERT — the defining uptake blockade of TCAs — while its additional muscarinic, alpha-1 and H1 receptor blockade generates side effects, not benefit. D2 blockade is antipsychotic territory (amoxapine being the lone antidepressant exception), 5-HT1A agonism is buspirone/vilazodone pharmacology, and the GABA claim belongs to benzodiazepines. Classic pearl: uptake blockade starts within hours, yet the antidepressant effect needs 2-3 weeks of downstream adaptation.",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-imi-02",
      question: "Imipramine's principal metabolite and its pharmacological character are best described as:",
      options: [
        "An inactive glucuronide that terminates the antidepressant effect",
        "Hydroxyimipramine — equally serotonergic with a longer half-life",
        "Nortriptyline, produced by aromatic hydroxylation",
        "Desipramine — an active metabolite that predominantly blocks norepinephrine reuptake"
      ],
      correctIndex: 3,
      explanation: "Demethylation of imipramine produces desipramine, which is more potent and more selective at NET than the parent; its half-life is longer than imipramine's, so the metabolite carries much of the clinical effect. Nortriptyline comes from amitriptyline, not imipramine — the classic swap trap. The metabolites of TCAs are excreted in urine over 1-2 weeks, which is why abrupt stops behave unpredictably.",
      afterSectionId: "timeline",
    },
    {
      id: "tca-imi-03",
      question: "A 7-year-old boy wets the bed 4-5 nights a week despite an enuresis alarm, fluid restriction and a normal urinalysis. The family requests drug therapy. The classic pharmacological choice is:",
      options: [
        "Desmopressin — the only drug ever proven effective for enuresis",
        "Sertraline — SSRIs are now first-line for paediatric enuresis",
        "Imipramine 25 mg at bedtime",
        "Amitriptyline 75 mg at bedtime"
      ],
      correctIndex: 2,
      explanation: "Imipramine 25 mg at bedtime is the exam-classic drug for enuresis in children above 5 years (Indian formularies list DEPSONIL/ANTIDEP for this), though bedwetting tends to return when the drug is stopped. Desmopressin is a real alternative but claiming it is the only proven drug is false, SSRIs have no enuresis role, and 75 mg of a strongly anticholinergic TCA is an inappropriate paediatric dose. Non-drug alarm therapy remains the first-line approach before any tablet.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-imi-04",
      question: "A 68-year-old woman started imipramine 75 mg at night for depression. On day 5 she reports giddiness on standing; lying BP is 132/84 and standing BP is 100/62. The best explanation and step is:",
      options: [
        "Anticholinergic tachycardia — add propranolol",
        "Alpha-1 adrenergic blockade causing postural hypotension — advise slow position change and review the dose",
        "H1-mediated sedation — switch the dose to morning",
        "SIADH — check serum sodium and add fluid restriction"
      ],
      correctIndex: 1,
      explanation: "TCAs block vascular alpha-1 receptors and dampen cardiovascular reflexes, producing the classic orthostatic drop — elderly patients are the most susceptible, and tolerance develops over weeks. Propranolol does not correct an alpha-1-mediated pressure fall, sedation is not the mechanism here, and the lying-to-standing gradient points at posture rather than SIADH. TCAs plus old age is the classic falls combination examiners test.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-imi-05",
      question: "A 32-year-old man has recurrent unexpected panic attacks with a superimposed depressive episode. He refuses SSRIs after a cousin developed sexual dysfunction on one. Cardiac examination is normal. A reasonable classic alternative is:",
      options: [
        "Protriptyline — the best TCA for panic disorder",
        "Maprotiline — licensed for panic disorder",
        "Imipramine — has proven efficacy in panic disorder and depression",
        "Trimipramine — antipanic effect via H1 blockade"
      ],
      correctIndex: 2,
      explanation: "Imipramine is the historically first and still classic antipanic TCA — Indian texts list TCAs as highly effective in panic (clomipramine reduces panic attacks in over 75% of patients), and imipramine covers his depression simultaneously. Protriptyline is an activating agent with no antipanic pedigree, maprotiline has no panic license and adds seizure risk, and H1 blockade has nothing to do with panic circuitry. Counsel that TCAs can also cause sexual dysfunction — the class, not just SSRIs.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-imi-06",
      question: "A 40-year-old stable on imipramine 150 mg is started on fluoxetine 20 mg by a different prescriber. Ten days later he reports dry mouth, constipation, tremor and palpitations. The best explanation is:",
      options: [
        "Additive serotonin toxicity — this is full serotonin syndrome",
        "Fluoxetine potently inhibits CYP2D6, raising imipramine and desipramine concentrations and producing anticholinergic-cardiac toxicity",
        "Fluoxetine induces CYP3A4, accelerating imipramine clearance and causing withdrawal effects",
        "Imipramine displaces fluoxetine from plasma proteins, raising SSRI levels"
      ],
      correctIndex: 1,
      explanation: "Fluoxetine (and paroxetine) are potent CYP2D6 inhibitors, and 2D6 is the main handle on TCA levels — co-prescription can raise tricyclic concentrations dramatically and unpredictably, giving anticholinergic and cardiac toxicity within 1-2 weeks. The presentation here is anticholinergic-adrenergic, not the neuromuscular hyperactivity of serotonin syndrome; fluoxetine inhibits rather than induces; and protein displacement is trivial for drugs with volumes of distribution around 20 L/kg. Stop or cut the TCA and get an ECG.",
      afterSectionId: "neural-pathways",
    },
    {
      id: "tca-imi-07",
      question: "A 17-year-old girl is brought to casualty 2 hours after swallowing her grandmother's imipramine tablets. She is drowsy, has had two generalised seizures, BP is 86/58, and the ECG shows sinus tachycardia with QRS 128 ms. The single most important drug to give now is:",
      options: [
        "IV flumazenil to reverse sedation",
        "IV propranolol for the tachycardia",
        "IV phenytoin loading for the seizures",
        "IV sodium bicarbonate — it displaces the TCA from cardiac sodium channels"
      ],
      correctIndex: 3,
      explanation: "The overdose triad of coma, convulsions and cardiac conduction failure is on display, and QRS widening beyond 100 ms is the trigger for IV sodium bicarbonate — alkalinisation displaces the tricyclic from myocardial sodium channels and is the definitive antidote. Flumazenil can precipitate seizures, beta-blockade does not fix sodium-channel blockade, and class IA/IC antiarrhythmics or phenytoin-style agents that also block sodium channels can worsen conduction. Remember that roughly 1500 mg of imipramine or amitriptyline (under a week's supply) can be lethal in an adult.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-imi-08",
      question: "Imipramine blocks monoamine transporters within hours, yet antidepressant benefit takes 2-3 weeks. The best-supported explanation is:",
      options: [
        "Time-dependent desensitisation of presynaptic alpha-2 and 5-HT1A autoreceptors with downstream receptor adaptations",
        "Slow accumulation of drug in brain tissue over several weeks",
        "Gradual conversion of imipramine into a more potent metabolite only after 2 weeks",
        "Delayed induction of the hepatic enzymes that synthesise monoamines"
      ],
      correctIndex: 0,
      explanation: "Uptake blockade is immediate, but the surge of synaptic monoamine initially fires presynaptic alpha-2 and 5-HT1A autoreceptors that suppress neurone firing; only after these desensitise — and receptors remodel — does mood lift, typically after 2-3 weeks. Brain levels stabilise within days, desipramine forms within hours-to-days, and hepatic enzyme induction is irrelevant to amine synthesis. This lag is also why relapse prevention continues at about 100 mg imipramine/day equivalent for months, with withdrawal considered only after 6-12 months of remission.",
      afterSectionId: "timeline",
    },
    {
      id: "ds-imipramine-01",
      question: "Imipramine is the prototype TCA and is also specifically indicated in children for which condition?",
      options: [
        "Nocturnal enuresis",
        "Attention deficit hyperactivity disorder",
        "Obsessive-compulsive disorder",
        "Separation anxiety disorder"
      ],
      correctIndex: 0,
      explanation: "Imipramine carries an approved indication for nocturnal enuresis in children aged 6 years and older, alongside its use in depression. Its mechanism here relates to reduced bladder contractility and altered sleep arousal rather than to mood effects.",
      afterSectionId: "top",
    },
    {
      id: "ds-imipramine-02",
      question: "Which combination of receptor actions best describes amitriptyline and imipramine at therapeutic concentrations?",
      options: [
        "Selective SERT inhibition only",
        "MAO-A inhibition plus D2 blockade",
        "Pure NET inhibition with no anticholinergic effect",
        "SERT and NET blockade plus muscarinic, H1 and alpha-1 blockade"
      ],
      correctIndex: 3,
      explanation: "The tertiary amine TCAs block both serotonin and noradrenaline reuptake and, crucially, also block muscarinic, histamine H1 and alpha-1 adrenergic receptors. Those off-target actions produce the dry mouth, constipation, sedation, orthostatic hypotension and confusion that make TCAs poorly tolerated in older patients.",
      afterSectionId: "mechanism",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Imipramine in two sentences.",
      answer: "Imipramine inhibits serotonin and norepinephrine reuptake with balanced potency plus the classic tricyclic receptor-binding profile. Net effect: Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Imipramine.",
      answer: "Depression, Childhood enuresis (≥ 6 years), Panic disorder (historical first-line), Adjunct in neuropathic pain. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Imipramine and how you would manage it.",
      answer: "Cardiotoxicity in overdose (the TCA catastrophe): Wide QRS, arrhythmias, hypotension, seizures; the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose. Management: Small quantities; sodium bicarbonate for QRS widening; ICU care.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Imipramine require?",
      answer: "ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent); Anticholinergic and falls review (elderly) (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Imipramine that separates safe prescribers from unsafe ones.",
      answer: "The 1957 story: a chlorpromazine analogue tested as an antipsychotic that made psychiatric patients happier; imipramine opened antidepressant pharmacology.",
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
      checkpoint: "You now know what Imipramine is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Imipramine works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Imipramine safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Imipramine.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Imipramine with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Imipramine.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.",
    ],
    ifItWorks: [
      "Continue Imipramine at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Imipramine (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Imipramine follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        indication: "Depression (outpatient)",
        starting: "25 mg at bedtime",
        titration: "Increase by 25 mg every 3-7 days; bedtime-weighted",
        target: "150-200 mg/day",
        max: "300 mg/day (inpatient)",
      },
      {
        indication: "Enuresis (children ≥ 6)",
        starting: "10-25 mg at bedtime",
        titration: "Increase after 1-2 weeks",
        target: "25-50 mg at bedtime",
        max: "2.5 mg/kg/day",
      },
    ],
    dosageForms: ["Tablets 10, 25, 50 mg", "Capsules 75, 100, 125, 150 mg"],
    dosingTips: [
      "Bedtime-weighted dosing.",
      "ECG before starting in over-40s.",
      "Small safe quantities in suicidal patients.",
    ],
    overdose: [
      "Overdose with Imipramine is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Imipramine is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: 4-18 hours (wide; active metabolite desipramine longer)..",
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
      "The founding TCA: depression, enuresis, and panic history",
    ],
    potentialDisadvantages: [
      "See adverse effects section: the main disadvantages of Imipramine are its key side effects.",
    ],
    primaryTargetSymptoms: ["Major depression", "Anxiety spectrum", "Neuropathic pain (agent-specific)", "Enuresis/ADHD (agent-specific)"],
    pearls: [
      "The 1957 story: a chlorpromazine analogue tested as an antipsychotic that made psychiatric patients happier; imipramine opened antidepressant pharmacology.",
      "The enuresis mechanism: noradrenergic facilitation of bladder storage; the bed-wetting career of a classic antidepressant.",
      "Panic history: imipramine was the first drug shown to block panic attacks; the founder of anti-panic pharmacotherapy.",
      "Desipramine is imipramine's ACTIVE METABOLITE (NET-selective): the family tree continues.",
      "The dose-build patience: therapeutic effect needs 150-200 mg; patients abandoned at 75 mg were never treated.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
