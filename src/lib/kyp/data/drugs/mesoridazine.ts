import type { Drug } from "../types";

/**
 * Mesoridazine — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), mesoridazine monograph (book p. 74)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const mesoridazine: Drug = {
  /* ---- Identity ---- */
  slug: "mesoridazine",
  genericName: "Mesoridazine",
  brandNames: ["Serentil"],
  drugClass: "typical-antipsychotic",
  drugClassLabel: "Typical Antipsychotic",
  drugClassFullName: "Typical (Conventional) Antipsychotic. Phenothiazine",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antipsychotics", "Typical Antipsychotics", "Mesoridazine"],
  /* ---- Hero / summary ---- */
  tagline: "Thioridazine's active metabolite: inherited the QT restriction, lost the market.",
  summary: "Mesoridazine is the active metabolite of thioridazine, once marketed as a better-tolerated low-potency phenothiazine for schizophrenia. Like its parent, it carries significant QT prolongation and now exists only in Stahl's expert-only appendix: a historical footnote that teaches CYP2D6 pharmacology (thioridazine → mesoridazine → sulforidazine) and class toxicity inheritance.",
  estimatedReadTime: "18 min read",
  yieldRating: "medium",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Mesoridazine, from its molecular target (D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)) to clinical effect.",
    "List the FDA-approved and off-label uses of Mesoridazine.",
    "Predict the common and serious side effects of Mesoridazine from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Mesoridazine.",
    "Compare Mesoridazine with other typical antipsychotics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Thioridazine's active metabolite: low-mid potency D2 blockade with inherited cardiac ion-channel effects.",
    molecularTarget: "D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
    effect: "D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways: low-mid potency with anticholinergic texture and the parent drug's QT liability.",
    steps: [
      "Blocks D2 receptors: therapeutic antipsychotic effect at 65–75% occupancy.",
      "EPS emerges as occupancy passes ~80%: low-mid potency with anticholinergic texture and the parent drug's QT liability.",
      "Tuberoinfundibular blockade raises prolactin; nigrostriatal blockade produces parkinsonism and dystonia.",
      "Class-typical receptor binding determines the drug's adverse-effect texture.",
    ],
    pharmacokinetics: "See dosing and half-life; hepatic metabolism with renal excretion of metabolites.",
    halfLife: "Approximately 10–30 hours (agent-specific).",
    metabolism: "Hepatic CYP metabolism.",
    excretion: "Renal and biliary metabolites.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Mesoridazine",
        sublabel: "Typical antipsychotic",
        variant: "inhibit",
      },
      {
        id: "d2",
        label: "D2 receptor",
        sublabel: "Strongly blocked (65–80% occupancy)",
        variant: "target",
      },
      {
        id: "meso",
        label: "Mesolimbic pathway",
        sublabel: "Positive symptoms improve",
        variant: "output",
      },
      {
        id: "nigro",
        label: "Nigrostriatal pathway",
        sublabel: "EPS emerges",
        variant: "process",
      },
      {
        id: "tuber",
        label: "Tuberoinfundibular pathway",
        sublabel: "Prolactin rises",
        variant: "process",
      },
    ],
    edges: [
      {
        from: "drug",
        to: "d2",
        label: "blocks",
        type: "inhibit",
      },
      {
        from: "d2",
        to: "meso",
        label: "treats psychosis",
      },
      {
        from: "d2",
        to: "nigro",
        label: "EPS / dystonia",
      },
      {
        from: "d2",
        to: "tuber",
        label: "hyperprolactinaemia",
      },
    ],
    caption: "Potent D2 blockade treats positive symptoms but the same mechanism in motor and pituitary pathways drives EPS and hyperprolactinaemia: efficacy and motor risk are two sides of one coin.",
  },
  /* ---- Neuroscience mapping ---- */
  neurotransmitters: [
    "Central monoaminergic systems (see mechanism)",
  ],
  receptors: [
    "D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
  ],
  brainRegionIds: ["nucleus-accumbens", "substantia-nigra", "prefrontal-cortex"],
  pathwayIds: ["mesolimbic", "nigrostriatal", "tuberoinfundibular", "mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Schizophrenia (historical)",
      status: "fda-approved",
      description: "Formerly second-line for patients intolerant of other typicals.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Mesoridazine must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
  ],
  blackBoxWarnings: [
    {
      title: "QT prolongation and torsades de pointes",
      text: "As with thioridazine: dose-dependent QT prolongation with fatal arrhythmia risk; the reason for market withdrawal.",
    },
  ],
  /* ---- Side effects ---- */
  commonSideEffects: [
    {
      name: "Extrapyramidal symptoms (parkinsonism)",
      frequency: "very-common",
      severity: "moderate",
      description: "Rigidity, bradykinesia, tremor: dose-dependent D2 signature.",
      management: "Reduce dose; anticholinergic.",
    },
    {
      name: "Akathisia",
      frequency: "common",
      severity: "moderate",
      description: "Restlessness: frequently mistaken for worsening psychosis.",
      management: "Reduce dose; propranolol.",
    },
    {
      name: "Hyperprolactinaemia",
      frequency: "common",
      severity: "moderate",
      description: "Amenorrhoea, galactorrhoea, sexual dysfunction.",
      management: "Ask directly; consider switch.",
    },
    {
      name: "Sedation",
      frequency: "common",
      severity: "mild",
      description: "Dose-related; more prominent with low-potency agents.",
      management: "Dose timing.",
    },
  ],
  seriousSideEffects: [
    {
      name: "Neuroleptic malignant syndrome",
      frequency: "rare",
      severity: "life-threatening",
      description: "Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness: the class medical emergency.",
      management: "Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
    },
    {
      name: "Tardive dyskinesia",
      frequency: "uncommon",
      severity: "severe",
      description: "Potentially irreversible involuntary movements; risk rises with age, duration, and female sex: a defining risk of chronic typical antipsychotics.",
      management: "Lowest effective dose; AIMS surveillance; reduce or switch on detection; VMAT2 inhibitors for severe cases.",
    },
  ],
  /* ---- Safety / monitoring ---- */
  monitoring: [
    {
      parameter: "Weight and BMI",
      frequency: "Baseline, then periodically",
      rationale: "Class metabolic risk (lower than atypicals for most).",
    },
    {
      parameter: "AIMS examination",
      frequency: "Baseline, then every 6 months",
      rationale: "Higher tardive dyskinesia risk than atypicals.",
    },
    {
      parameter: "EPS screen (parkinsonism, akathisia, dystonia)",
      frequency: "Every review in the first 2 months",
      rationale: "Typicals carry the highest EPS risk.",
    },
    {
      parameter: "Blood pressure (orthostatic)",
      frequency: "Baseline and during titration",
      rationale: "Alpha-1 blockade.",
    },
    {
      parameter: "ECG where indicated",
      frequency: "Baseline if cardiac risk factors or concurrent QT drugs",
      rationale: "Several typicals prolong QT.",
    },
  ],
  interactions: [
    {
      drug: "QT-prolonging drugs (including other antipsychotics)",
      severity: "major",
      mechanism: "Additive QT prolongation: torsades risk.",
      action: "Avoid combinations; ECG monitoring if unavoidable.",
    },
    {
      drug: "Anticholinergic drugs",
      severity: "moderate",
      mechanism: "Additive anticholinergic burden: cognition, ileus, tachycardia.",
      action: "Minimise total anticholinergic load.",
    },
    {
      drug: "CNS depressants and alcohol",
      severity: "moderate",
      mechanism: "Additive sedation.",
      action: "Counsel; adjust doses.",
    },
  ],
  pregnancy: {
    legacyCategory: "C",
    summary: "Available data have not shown a major malformation signal for low-potency phenothiazines or butyrophenones, but third-trimester exposure can cause neonatal EPS and withdrawal. Relapse prevention in serious psychosis usually outweighs fetal risk: continue at the lowest effective dose with obstetric co-management.",
    lactation: "Small amounts pass into milk; infant sedation and EPS-like effects are monitored. Generally considered acceptable with infant monitoring.",
  },
  renalAdjustment: "Historical standard caution.",
  hepaticAdjustment: "Hepatic metabolism (2D6 chain).",
  /* ---- Education ---- */
  patientExplanation: "Mesoridazine is a discontinued relative of thioridazine: of mainly historical interest; it affected heart rhythm like its parent and was withdrawn.",
  patientEducationPoints: [
    "Report stiffness, shakiness, restlessness, or unusual tongue/mouth movements early: these are treatable.",
    "Stand up slowly during the first week.",
    "Do not stop suddenly: discuss any change with your doctor.",
    "Benefit from Mesoridazine builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "Mesoridazine exists today mainly as a pharmacology lesson: thioridazine's 2D6-generated active metabolite.",
    "It inherited the QT restriction but not the market: discontinued in most countries.",
    "Stahl's 'expert only' list pairs it with clozapine, thioridazine, and MAOIs: drugs whose danger demands mastery.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Mesoridazine: Thioridazine's active metabolite; low-mid potency D2 blockade with inherited cardiac ion-channel effects.",
        "Uses of Mesoridazine: Schizophrenia (historical)",
        "Active metabolite of thioridazine (CYP2D6: thioridazine → mesoridazine → sulforidazine).",
        "Inherited QT prolongation: discontinued in most markets.",
      ],
      practical: [
        "Prescribe Mesoridazine for schizophrenia (historical) with dose, timing, and duration.",
        "Outline the monitoring plan: Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months)",
      ],
      longAnswer: [
        "Mesoridazine: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Active metabolite of thioridazine (CYP2D6: thioridazine → mesoridazine → sulforidazine).",
        "Inherited QT prolongation: discontinued in most markets.",
      ],
    },
    neetPg: {
      highYield: [
        "Active metabolite of thioridazine (CYP2D6: thioridazine → mesoridazine → sulforidazine).",
        "Inherited QT prolongation: discontinued in most markets.",
        "Low potency: sedation and anticholinergic effects dominate over EPS.",
        "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
        "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
      ],
      pyqConcepts: [
        "Mechanism/target of Mesoridazine",
        "Key adverse effect: Neuroleptic malignant syndrome",
        "Dosing and titration of Mesoridazine",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Mesoridazine develops neuroleptic malignant syndrome: next best step?",
        "When to choose Mesoridazine over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
        "Most common side effects: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "Mesoridazine exists today mainly as a pharmacology lesson: thioridazine's 2D6-generated active metabolite.",
        "It inherited the QT restriction but not the market: discontinued in most countries.",
        "Stahl's 'expert only' list pairs it with clozapine, thioridazine, and MAOIs: drugs whose danger demands mastery.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Active metabolite of thioridazine (CYP2D6: thioridazine → mesoridazine → sulforidazine).",
    "Inherited QT prolongation: discontinued in most markets.",
    "Low potency: sedation and anticholinergic effects dominate over EPS.",
    "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
    "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: schizophrenia (historical)",
      presentation: "A patient presenting with schizophrenia (historical), started on Mesoridazine.",
      history: "A adult patient presents with a schizophrenia (historical) picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with schizophrenia (historical); physical examination and baseline investigations are unremarkable.",
      diagnosis: "Schizophrenia (historical). Differentials are considered and excluded clinically.",
      rationale: "Mesoridazine is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Typical Antipsychotic) with strong evidence in this condition.",
      management: "Started at 25–50 mg twice daily, titrated to 100–400 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Mesoridazine takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Typical Antipsychotic comparison: choosing within the class",
      primaryDrug: "Mesoridazine",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
          comparisons: [
            {
              drug: "Chlorpromazine",
              value: "See full guide",
            },
            {
              drug: "Haloperidol",
              value: "See full guide",
            },
            {
              drug: "Fluphenazine",
              value: "See full guide",
            },
            {
              drug: "Perphenazine",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "Approximately 10–30 hours (agent-specific).",
          comparisons: [
            {
              drug: "Chlorpromazine",
              value: "—",
            },
            {
              drug: "Haloperidol",
              value: "—",
            },
            {
              drug: "Fluphenazine",
              value: "—",
            },
            {
              drug: "Perphenazine",
              value: "—",
            },
          ],
        },
        {
          attribute: "Weight gain",
          primaryValue: "Low: weight gain not expected.",
          comparisons: [
            {
              drug: "Chlorpromazine",
              value: "Low: weight gain not expected.",
            },
            {
              drug: "Haloperidol",
              value: "See product information and class comparison.",
            },
            {
              drug: "Fluphenazine",
              value: "Low: weight gain not expected.",
            },
            {
              drug: "Perphenazine",
              value: "Low: weight gain not expected.",
            },
          ],
        },
        {
          attribute: "Sedation",
          primaryValue: "Mild.",
          comparisons: [
            {
              drug: "Chlorpromazine",
              value: "Mild.",
            },
            {
              drug: "Haloperidol",
              value: "Mild, among the least sedating antipsychotics; alerting more than calming at low doses.",
            },
            {
              drug: "Fluphenazine",
              value: "Mild.",
            },
            {
              drug: "Perphenazine",
              value: "Mild.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "Historical: the metabolite that inherited the QT restriction",
          comparisons: [
            {
              drug: "Chlorpromazine",
              value: "Historic prototype + heavy sedation for agitation; anti-hiccup oddity",
            },
            {
              drug: "Haloperidol",
              value: "Highest-potency D2 blockade with minimal sedation/hypotension: the agitation and delirium tool",
            },
            {
              drug: "Fluphenazine",
              value: "The historic 2–5-weekly decanoate depot for maintenance",
            },
            {
              drug: "Perphenazine",
              value: "The CATIE-proven mid-potency typical",
            },
          ],
        },
      ],
      takeaway: "All typical antipsychotics share a core mechanism, but they differ in half-life, weight gain, sedation, and drug interactions. Choice within the class is driven by patient profile: comorbidity, age, other medications, and which side effects the patient can least afford.",
    },
  ],
  /* ---- Timeline ---- */
  timeline: [
    {
      id: "t1",
      time: "Hours",
      title: "Drug reaches the brain",
      description: "Mesoridazine reaches peak plasma concentration and begins acting at its molecular target (D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
      phase: "onset",
    },
    {
      id: "t2",
      time: "Days 1–7",
      title: "Early adaptation",
      description: "Side effects are usually most noticeable in the first week (extrapyramidal symptoms (parkinsonism), akathisia, hyperprolactinaemia). Many settle as the body adapts.",
      phase: "onset",
    },
    {
      id: "t3",
      time: "Weeks 1–4 (Clinical effect of Mesoridazine typically builds over 1–4 weeks at the target dose.)",
      title: "Therapeutic effect builds",
      description: "Clinical effect of Mesoridazine typically builds over 1–4 weeks at the target dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Mesoridazine is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Mesoridazine take to work?",
      answer: "Clinical effect of Mesoridazine typically builds over 1–4 weeks at the target dose.",
    },
    {
      question: "What are the most common side effects of Mesoridazine?",
      answer: "The most frequently reported effects are: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia, Sedation. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Mesoridazine suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Mesoridazine habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Mesoridazine exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Mesoridazine during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Mesoridazine may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
    },
  ],
  /* ---- References & related ---- */
  references: {
    guidelines: [
      {
        source: "APA Practice Guideline for Schizophrenia (2020)",
      },
    ],
    textbooks: [
      {
        source: "Stahl's Essential Psychopharmacology: The Prescriber's Guide",
        section: "6th ed. (2017), mesoridazine monograph, p. 74",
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
        source: "FDA Prescribing Information for Serentil (Mesoridazine)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for mesoridazine — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Mesoridazine",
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
      name: "Chlorpromazine",
      slug: "chlorpromazine",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
    {
      name: "Haloperidol",
      slug: "haloperidol",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
    {
      name: "Fluphenazine",
      slug: "fluphenazine",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
    {
      name: "Perphenazine",
      slug: "perphenazine",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
    {
      name: "Pimozide",
      slug: "pimozide",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
    {
      name: "Thioridazine",
      slug: "thioridazine",
      drugClass: "Typical Antipsychotic",
      relationship: "Same class (Typical Antipsychotic)",
    },
  ],
  relatedConditions: [
    {
      name: "Schizophrenia (historical)",
      relationship: "primary",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Mesoridazine",
      type: "drug",
      href: "/drugs/mesoridazine",
      note: "The drug you're reading about",
    },
    {
      label: "Typical Antipsychotic",
      type: "class",
      href: "#mechanism",
      note: "Typical (Conventional) Antipsychotic. Phenothiazine",
    },
    {
      label: "Central monoaminergic systems (see mechanism)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Schizophrenia (historical)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Neuroleptic malignant syndrome",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Tardive dyskinesia",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Extrapyramidal symptoms (parkinsonism)",
      type: "side-effect",
      href: "#side-effects",
      note: "Most common side effect",
    },
    {
      label: "Patient Guide. Mesoridazine",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "Thioridazine's active metabolite: inherited the QT restriction, lost the market.",
    summary: "Mesoridazine is a prescription medicine used to treat schizophrenia (historical). It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Mesoridazine is a discontinued relative of thioridazine: of mainly historical interest; it affected heart rhythm like its parent and was withdrawn.",
    sideEffects: "The most common side effects are: extrapyramidal symptoms (parkinsonism), akathisia, hyperprolactinaemia, sedation. These usually appear early and many settle with time. Serious effects are uncommon but important to know: Neuroleptic malignant syndrome and Tardive dyskinesia. Contact your doctor urgently if you experience these. Tell your doctor about any effect that persists or worries you: there is almost always a solution.",
    monitoring: "Your doctor will monitor: weight and bmi (baseline, then periodically); aims examination (baseline, then every 6 months); eps screen (parkinsonism, akathisia, dystonia) (every review in the first 2 months). Keep every appointment: these checks are how the treatment stays safe.",
    contraindications: "Do not take this medicine if: you have a known allergy to it. Always share your full medical history and medicine list with your doctor.",
    interactions: "Tell your doctor and pharmacist about everything you take, including over-the-counter and herbal products. Common interacting agents include: QT-prolonging drugs (including other antipsychotics), Anticholinergic drugs, CNS depressants and alcohol. Avoid alcohol unless your doctor says it is safe.",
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
  /* ---- Final Architecture Pass ---- */
  highYieldLevel: "moderate",
  drugFamilyNav: {
    familyName: "Typical Antipsychotics",
    members: [
      {
        name: "Mesoridazine",
        slug: "mesoridazine",
        relationship: "This guide",
        distinguishing: "Historical: the metabolite that inherited the QT restriction",
      },
      {
        name: "Chlorpromazine",
        slug: "chlorpromazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "Historic prototype + heavy sedation for agitation; anti-hiccup oddity",
      },
      {
        name: "Haloperidol",
        slug: "haloperidol",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "Highest-potency D2 blockade with minimal sedation/hypotension: the agitation and delirium tool",
      },
      {
        name: "Fluphenazine",
        slug: "fluphenazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "The historic 2–5-weekly decanoate depot for maintenance",
      },
      {
        name: "Perphenazine",
        slug: "perphenazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "The CATIE-proven mid-potency typical",
      },
      {
        name: "Pimozide",
        slug: "pimozide",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "Tourette's + delusional parasitosis specialist (ECG mandatory)",
      },
      {
        name: "Thioridazine",
        slug: "thioridazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "The restricted QT-retinopathy phenothiazine: last-line",
      },
      {
        name: "Trifluoperazine",
        slug: "trifluoperazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "Indian formulary staple high-potency typical",
      },
      {
        name: "Cyamemazine",
        slug: "cyamemazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "French-market anxiolytic phenothiazine curiosity",
      },
    ],
  },
  learningTimeBreakdown: {
    read: "14 min",
    study: "20 min",
    revision: "6 min",
  },
  /* ---- Educational UX Layer ---- */
  microQuizzes: [
    {
      id: "quiz-mechanism",
      question: "Which molecular target does Mesoridazine primarily act on?",
      options: [
        "D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited)",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Mesoridazine acts primarily at D2 (low-mid potency antagonist); M1; alpha-1; cardiac potassium channel (inherited). Thioridazine's active metabolite — low-mid potency D2 blockade with inherited cardiac ion-channel effects.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Mesoridazine?",
      options: ["Extrapyramidal symptoms (parkinsonism)", "Akathisia", "Hyperprolactinaemia", "Sedation"],
      correctIndex: 0,
      explanation: "Extrapyramidal symptoms (parkinsonism) — Rigidity, bradykinesia, tremor — dose-dependent D2 signature.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Mesoridazine for schizophrenia (historical)?",
      options: ["100–400 mg/day", "400 mg/day", "100–400 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For schizophrenia (historical): start 25–50 mg twice daily, target 100–400 mg/day, maximum 400 mg/day. Titrate to 100–400 mg/day with ECG",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tap-mes-01",
      question: "Mesoridazine's place in antipsychotic chemistry is correctly described as:",
      options: [
        "A thioxanthene prodrug of flupenthixol",
        "A piperidine phenothiazine formed in the body from thioridazine",
        "A benzamide metabolite of sulpiride",
        "A diphenylbutylpiperidine prodrug of pimozide"
      ],
      correctIndex: 1,
      explanation: "Mesoridazine is the piperidine phenothiazine derived from thioridazine by side-chain oxidation — Katzung's table lists it among the other piperidine phenothiazines. The prodrug claims in options A and D reverse known chemistry, and the benzamide family belongs to sulpiride.",
      afterSectionId: "mechanism",
    },
    {
      id: "tap-mes-02",
      question: "While auditing an old prescription file, a resident asks why mesoridazine vanished from practice. The historically correct reason is:",
      options: [
        "Pronounced QTc prolongation with torsades risk led to its withdrawal from most markets",
        "Extrapyramidal rigidity made it intolerable",
        "It caused severe weight loss",
        "It triggered tyramine (cheese) hypertensive crises"
      ],
      correctIndex: 0,
      explanation: "Mesoridazine shares thioridazine's repolarisation liability — pronounced QTc prolongation and ventricular arrhythmia risk — which drove its withdrawal from most markets. As a piperidine phenothiazine its EPS is comparatively low, and tyramine reactions are MAOI pharmacology, not phenothiazine.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mes-03",
      question: "A 54-year-old stable on old-stock mesoridazine presents with palpitations; the ECG shows a QTc of 540 ms with brief runs of polymorphic ventricular tachycardia. The correct response is:",
      options: [
        "Diagnose STEMI and arrange primary angioplasty",
        "Diagnose sinus bradycardia and give atropine",
        "Recognise mesoridazine-induced QTc prolongation with torsades — stop the drug, monitor on telemetry, and correct potassium and magnesium",
        "Diagnose complete heart block and insert a pacemaker"
      ],
      correctIndex: 2,
      explanation: "A QTc of 540 ms with polymorphic VT on a QT-prolonging antipsychotic is drug-induced torsades: stop the offender, monitor, and normalise electrolytes — the thioridazine and mesoridazine signature that made them the lethal exceptions among antipsychotic overdoses (Katzung). Nothing in the story suggests infarction, bradycardia or AV block.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mes-04",
      question: "A chart lists both thioridazine and mesoridazine for the same patient, and the intern assumes one is a typo. The true relationship is:",
      options: [
        "They are unrelated drugs from different chemical families",
        "Mesoridazine is an active metabolite formed from thioridazine in the body",
        "Thioridazine is the active metabolite of mesoridazine",
        "Both are inactive until converted by liver esterases"
      ],
      correctIndex: 1,
      explanation: "Mesoridazine is generated from thioridazine and is itself pharmacologically active — a parent-to-metabolite pairing, not a typo. Option C reverses the direction, the esterase story describes ester prodrugs such as the depot preparations, and both drugs share the same phenothiazine family.",
      afterSectionId: "timeline",
    },
    {
      id: "tap-mes-05",
      question: "A patient on old-stock mesoridazine is started by cardiology on a rhythm drug; the pharmacist flags the combination as dangerous. Which co-prescription matches the flag?",
      options: [
        "Amoxicillin for dental prophylaxis",
        "Metformin for prediabetes",
        "Loratadine for allergic rhinitis",
        "Quinidine, amiodarone, or sotalol — additive repolarisation delay and torsades risk"
      ],
      correctIndex: 3,
      explanation: "Class IA and III antiarrhythmics prolong ventricular repolarisation, so stacking them on a QT-prolonging phenothiazine multiplies torsades risk — the same logic that keeps thioridazine and pimozide away from other QT-extending drugs (Katzung). Amoxicillin, metformin and loratadine are QT-neutral, and second-generation antihistamines were developed precisely to escape terfenadine's QT problem.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mes-06",
      question: "Mesoridazine's current clinical role is best stated as:",
      options: [
        "Historically used in schizophrenia; now essentially obsolete because of cardiac risk",
        "First-line therapy for first-episode psychosis",
        "The modern drug of choice for Tourette syndrome",
        "Standard maintenance treatment for bipolar I disorder"
      ],
      correctIndex: 0,
      explanation: "Mesoridazine had a historical place in schizophrenia treatment, but its pronounced QTc liability removed it from most markets — today it is a pharmacology exhibit rather than a prescription. Tic disorders belong to pimozide and haloperidol, and neither first-episode psychosis nor bipolar maintenance has any mesoridazine role.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-mes-07",
      question: "An elderly patient on old-stock mesoridazine reports giddiness on standing and one recent fall at night. The most likely mechanism and counselling are:",
      options: [
        "Alpha-1 mediated orthostatic hypotension — rise slowly, hydrate, and review the need for the drug",
        "Alpha-1 mediated hypertension — reduce dietary salt",
        "Bronchospasm — avoid cold air",
        "Hypoglycaemia — eat more sugar"
      ],
      correctIndex: 0,
      explanation: "Katzung lists orthostatic hypotension as a common complication with chlorpromazine or mesoridazine — alpha-adrenergic blockade plus central sympatholysis — a major fall risk in the elderly. The opposite haemodynamic claim, bronchospasm and hypoglycaemia are all foreign to this drug's profile.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mes-08",
      question: "Among antipsychotic overdoses, the ones Katzung singles out as potentially fatal — demanding management similar to tricyclic antidepressant poisoning — involve:",
      options: [
        "Haloperidol and trifluoperazine, via respiratory depression",
        "Clozapine and olanzapine, via fulminant hepatic failure",
        "Sulpiride and molindone, via status epilepticus",
        "Mesoridazine and thioridazine, via ventricular tachyarrhythmias"
      ],
      correctIndex: 3,
      explanation: "Antipsychotic poisonings are rarely fatal, with the exception of mesoridazine and thioridazine, whose lethal effects are ventricular tachyarrhythmias — managed like TCA overdose (Katzung). Fulminant hepatic failure is the nefazodone story, and the other pairs misattribute toxicities.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-mesoridazine-01",
      question: "Mesoridazine was withdrawn from the US market in 2004. Why?",
      options: [
        "Cardiotoxicity - dose-related QTc prolongation and serious ventricular arrhythmias",
        "Hepatotoxicity",
        "Agranulocytosis",
        "Severe aplastic anaemia"
      ],
      correctIndex: 0,
      explanation: "Mesoridazine - actually the active metabolite of thioridazine - was withdrawn because of dose-dependent QTc prolongation and reports of serious ventricular arrhythmias. Its withdrawal is a landmark example of drug safety action taken for cardiac rather than hepatic or haematological reasons.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Mesoridazine in two sentences.",
      answer: "Thioridazine's active metabolite: low-mid potency D2 blockade with inherited cardiac ion-channel effects. Net effect: D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways; low-mid potency with anticholinergic texture and the parent drug's QT liability.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Mesoridazine.",
      answer: "Schizophrenia (historical). (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Mesoridazine and how you would manage it.",
      answer: "Neuroleptic malignant syndrome: Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness; the class medical emergency. Management: Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Mesoridazine require?",
      answer: "Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months); Blood pressure (orthostatic) (Baseline and during titration)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Mesoridazine that separates safe prescribers from unsafe ones.",
      answer: "Mesoridazine exists today mainly as a pharmacology lesson: thioridazine's 2D6-generated active metabolite.",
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
      checkpoint: "You now know what Mesoridazine is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Mesoridazine works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Mesoridazine safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Mesoridazine.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Mesoridazine with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Mesoridazine.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Clinical effect of Mesoridazine typically builds over 1–4 weeks at the target dose.",
    ],
    ifItWorks: [
      "Continue Mesoridazine at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Mesoridazine (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Mesoridazine follow directly from its receptor and organ effects: predict them from the mechanism.",
    ],
    sideEffectManagement: [
      "Wait (many effects settle in 1–2 weeks).",
      "Reduce the dose.",
      "Switch if dose adjustment fails.",
    ],
    sideEffectRescue: [
      "Dose reduction or timing change before discontinuation.",
    ],
    weightGain: "Low: weight gain not expected.",
    sedation: "Mild.",
    dosing: [
      {
        indication: "Schizophrenia (historical)",
        starting: "25–50 mg twice daily",
        titration: "Titrate to 100–400 mg/day with ECG",
        target: "100–400 mg/day",
        max: "400 mg/day",
      },
    ],
    dosageForms: ["Tablets 10–100 mg (historic)"],
    dosingTips: [
      "Not prescribable in most markets: know it for pharmacology, not practice.",
    ],
    overdose: [
      "Overdose with Mesoridazine is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Mesoridazine is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: Approximately 10–30 hours (agent-specific)..",
      "Metabolism: Hepatic CYP metabolism..",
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
      "Better tolerated than thioridazine in its day (the reason it existed).",
    ],
    potentialDisadvantages: [
      "Discontinued; QT inheritance; expert-only status.",
    ],
    primaryTargetSymptoms: ["Psychosis (historical)"],
    pearls: [
      "Mesoridazine exists today mainly as a pharmacology lesson: thioridazine's 2D6-generated active metabolite.",
      "It inherited the QT restriction but not the market: discontinued in most countries.",
      "Stahl's 'expert only' list pairs it with clozapine, thioridazine, and MAOIs: drugs whose danger demands mastery.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
