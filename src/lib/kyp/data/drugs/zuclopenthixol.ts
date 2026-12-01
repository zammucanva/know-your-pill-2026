import type { Drug } from "../types";

/**
 * Zuclopenthixol — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), zuclopenthixol monograph (book p. 143)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const zuclopenthixol: Drug = {
  /* ---- Identity ---- */
  slug: "zuclopenthixol",
  genericName: "Zuclopenthixol",
  brandNames: ["Cisordinol", "Clopixol (acetate + decanoate)"],
  drugClass: "typical-antipsychotic",
  drugClassLabel: "Typical Antipsychotic",
  drugClassFullName: "Typical (Conventional) Antipsychotic. Thioxanthene",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antipsychotics", "Typical Antipsychotics", "Zuclopenthixol"],
  /* ---- Hero / summary ---- */
  tagline: "The cis-thioxanthene partner: an acute IM '48-hour' loading option plus 2–4-weekly depot.",
  summary: "Zuclopenthixol is the cis-isomer of the thioxanthene pair, used across Europe and India: moderate-to-high potency for schizophrenia, with a distinctive short-acting IM injection (zuclopenthixol acetate) that provides 24–48 hours of antipsychotic coverage after a single injection (useful for treatment-refusing agitation) and a decanoate for 2–4-weekly maintenance.",
  estimatedReadTime: "18 min read",
  yieldRating: "medium",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Zuclopenthixol, from its molecular target (D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer) to clinical effect.",
    "List the FDA-approved and off-label uses of Zuclopenthixol.",
    "Predict the common and serious side effects of Zuclopenthixol from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Zuclopenthixol.",
    "Compare Zuclopenthixol with other typical antipsychotics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Cis-thioxanthene D2/5-HT2A antagonist: moderate-to-high potency with a sedating acute IM formulation.",
    molecularTarget: "D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
    effect: "D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways (moderate-high potency with sedation in the acute IM form) distinct from the activating cis-partner flupenthixol.",
    steps: [
      "Blocks D2 receptors: therapeutic antipsychotic effect at 65–75% occupancy.",
      "EPS emerges as occupancy passes ~80% (moderate-high potency with sedation in the acute IM form) distinct from the activating cis-partner flupenthixol.",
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
        label: "Zuclopenthixol",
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
    "D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
  ],
  brainRegionIds: ["nucleus-accumbens", "substantia-nigra", "prefrontal-cortex"],
  pathwayIds: ["mesolimbic", "nigrostriatal", "tuberoinfundibular", "mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Schizophrenia — psychotic manifestations",
      status: "guideline",
      description: "Oral 20–50 mg/day; decanoate 200–400 mg every 2–4 weeks.",
    },
    {
      name: "Acute psychosis/agitation refusing oral medication",
      status: "guideline",
      description: "Zuclopenthixol acetate IM: single injection covers 48–72 h, for patients who accept IM but refuse repeated doses.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Zuclopenthixol must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
  ],
  blackBoxWarnings: [
    {
      title: "Increased mortality in elderly patients with dementia-related psychosis",
      text: "Class boxed warning applies.",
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
  renalAdjustment: "Standard caution.",
  hepaticAdjustment: "Standard caution.",
  /* ---- Education ---- */
  patientExplanation: "Zuclopenthixol is a European and Indian antipsychotic available as tablets, a 2-day-long emergency injection, and a several-weekly maintenance injection. The emergency form is for patients who accept one injection but would refuse repeated doses.",
  patientEducationPoints: [
    "Report stiffness, shakiness, restlessness, or unusual tongue/mouth movements early: these are treatable.",
    "Stand up slowly during the first week.",
    "Do not stop suddenly: discuss any change with your doctor.",
    "Benefit from Zuclopenthixol builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "Zuclopenthixol acetate's 'one injection covers 2 days' niche: the treatment-refusing patient who accepts a single IM dose.",
    "The thioxanthene pair: flupenthixol activates, zuclopenthixol (cis) sedates; isomer pharmacology with clinical texture.",
    "Depot 200–400 mg every 2–4 weeks is the European/India maintenance pattern.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Zuclopenthixol: Cis-thioxanthene D2/5-HT2A antagonist; moderate-to-high potency with a sedating acute IM formulation.",
        "Uses of Zuclopenthixol: Schizophrenia; psychotic manifestations; Acute psychosis/agitation refusing oral medication",
        "Cis-thioxanthene (flupenthixol is the trans-partner).",
        "Three formulations: oral, acute IM acetate (24–48 h cover), decanoate (2–4 weeks).",
      ],
      practical: [
        "Prescribe Zuclopenthixol for schizophrenia: psychotic manifestations with dose, timing, and duration.",
        "Outline the monitoring plan: Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months)",
      ],
      longAnswer: [
        "Zuclopenthixol: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Cis-thioxanthene (flupenthixol is the trans-partner).",
        "Three formulations: oral, acute IM acetate (24–48 h cover), decanoate (2–4 weeks).",
      ],
    },
    neetPg: {
      highYield: [
        "Cis-thioxanthene (flupenthixol is the trans-partner).",
        "Three formulations: oral, acute IM acetate (24–48 h cover), decanoate (2–4 weeks).",
        "Acute IM: 50–150 mg, for refusal of oral medication, not simple agitation (onset slower than haloperidol).",
        "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
        "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
      ],
      pyqConcepts: [
        "Mechanism/target of Zuclopenthixol",
        "Key adverse effect: Neuroleptic malignant syndrome",
        "Dosing and titration of Zuclopenthixol",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Zuclopenthixol develops neuroleptic malignant syndrome: next best step?",
        "When to choose Zuclopenthixol over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
        "Most common side effects: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "Zuclopenthixol acetate's 'one injection covers 2 days' niche: the treatment-refusing patient who accepts a single IM dose.",
        "The thioxanthene pair: flupenthixol activates, zuclopenthixol (cis) sedates; isomer pharmacology with clinical texture.",
        "Depot 200–400 mg every 2–4 weeks is the European/India maintenance pattern.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Cis-thioxanthene (flupenthixol is the trans-partner).",
    "Three formulations: oral, acute IM acetate (24–48 h cover), decanoate (2–4 weeks).",
    "Acute IM: 50–150 mg, for refusal of oral medication, not simple agitation (onset slower than haloperidol).",
    "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
    "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: schizophrenia with psychotic manifestations",
      presentation: "A patient presenting with schizophrenia: psychotic manifestations, started on Zuclopenthixol.",
      history: "A adult patient presents with a schizophrenia: psychotic manifestations picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with schizophrenia: psychotic manifestations; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Schizophrenia: psychotic manifestations. Differentials are considered and excluded clinically.",
      rationale: "Zuclopenthixol is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Typical Antipsychotic) with strong evidence in this condition.",
      management: "Started at 20 mg/day divided, titrated to 20–50 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Zuclopenthixol takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Typical Antipsychotic comparison: choosing within the class",
      primaryDrug: "Zuclopenthixol",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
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
          primaryValue: "The 24–48 h acute IM + 2–4-weekly depot thioxanthene",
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
      description: "Zuclopenthixol reaches peak plasma concentration and begins acting at its molecular target (D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      time: "Weeks 1–4 (Clinical effect of Zuclopenthixol typically builds over 1–4 weeks at the target dose.)",
      title: "Therapeutic effect builds",
      description: "Clinical effect of Zuclopenthixol typically builds over 1–4 weeks at the target dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Zuclopenthixol is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Zuclopenthixol take to work?",
      answer: "Clinical effect of Zuclopenthixol typically builds over 1–4 weeks at the target dose.",
    },
    {
      question: "What are the most common side effects of Zuclopenthixol?",
      answer: "The most frequently reported effects are: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia, Sedation. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Zuclopenthixol suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Zuclopenthixol habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Zuclopenthixol exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Zuclopenthixol during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Zuclopenthixol may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), zuclopenthixol monograph, p. 143",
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
        source: "FDA Prescribing Information for Cisordinol (Zuclopenthixol)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for zuclopenthixol — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Zuclopenthixol",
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
      name: "Schizophrenia — psychotic manifestations",
      relationship: "alternative",
    },
    {
      name: "Acute psychosis/agitation refusing oral medication",
      relationship: "alternative",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Zuclopenthixol",
      type: "drug",
      href: "/drugs/zuclopenthixol",
      note: "The drug you're reading about",
    },
    {
      label: "Typical Antipsychotic",
      type: "class",
      href: "#mechanism",
      note: "Typical (Conventional) Antipsychotic. Thioxanthene",
    },
    {
      label: "Central monoaminergic systems (see mechanism)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Schizophrenia: psychotic manifestations",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
    },
    {
      label: "Acute psychosis/agitation refusing oral medication",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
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
      label: "Patient Guide. Zuclopenthixol",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The cis-thioxanthene partner: an acute IM '48-hour' loading option plus 2–4-weekly depot.",
    summary: "Zuclopenthixol is a prescription medicine used to treat schizophrenia: psychotic manifestations. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Zuclopenthixol is a European and Indian antipsychotic available as tablets, a 2-day-long emergency injection, and a several-weekly maintenance injection. The emergency form is for patients who accept one injection but would refuse repeated doses.",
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
        name: "Zuclopenthixol",
        slug: "zuclopenthixol",
        relationship: "This guide",
        distinguishing: "The 24–48 h acute IM + 2–4-weekly depot thioxanthene",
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
      question: "Which molecular target does Zuclopenthixol primarily act on?",
      options: [
        "D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Zuclopenthixol acts primarily at D2 (moderate-high potency antagonist); 5-HT2A; thioxanthene cis-isomer. Cis-thioxanthene D2/5-HT2A antagonist — moderate-to-high potency with a sedating acute IM formulation.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Zuclopenthixol?",
      options: ["Extrapyramidal symptoms (parkinsonism)", "Akathisia", "Hyperprolactinaemia", "Sedation"],
      correctIndex: 0,
      explanation: "Extrapyramidal symptoms (parkinsonism) — Rigidity, bradykinesia, tremor — dose-dependent D2 signature.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Zuclopenthixol for psychosis (oral)?",
      options: ["20–50 mg/day", "100 mg/day", "20–50 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For psychosis (oral): start 20 mg/day divided, target 20–50 mg/day, maximum 100 mg/day. Titrate to 30–50 mg",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tap-zuc-01",
      question: "Zuclopenthixol's class and typical sedation profile are correctly described as:",
      options: [
        "A thioxanthene D2 antagonist that is moderately sedating",
        "A thioxanthene that is activating and never sedating",
        "A low-potency phenothiazine with almost no EPS",
        "A high-potency butyrophenone with profound weight loss"
      ],
      correctIndex: 0,
      explanation: "Zuclopenthixol is a thioxanthene relative of flupenthixol with moderate sedation — the sedating thioxanthene of this batch. Option B describes low-dose flupenthixol's activating reputation, option C is the chlorpromazine-type profile, and option D welds butyrophenone identity to a false metabolic claim.",
      afterSectionId: "mechanism",
    },
    {
      id: "tap-zuc-02",
      question: "A 28-year-old man with an acute psychotic episode is violently agitated in the emergency room and needs short-acting intramuscular cover while longer-term plans are made. The best-fitted drug is:",
      options: [
        "Zuclopenthixol decanoate, for its immediate depot release",
        "Pimozide, for its long half-life",
        "Zuclopenthixol acetate, a short-acting IM ester acting over roughly 24-72 hours",
        "Oral sulpiride, for its anxiolytic profile"
      ],
      correctIndex: 2,
      explanation: "Zuclopenthixol acetate (Acuphase) is the purpose-built short-acting ester for acute agitation, acting over about 24-72 hours while decisions about maintenance are made. The decanoate is a weeks-long maintenance depot with no emergency role, pimozide is explicitly unsuitable when psychomotor agitation is prominent, and oral sulpiride is neither acute nor parenteral.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-zuc-03",
      question: "The twin-ester pharmacokinetics of zuclopenthixol are correctly summarised as:",
      options: [
        "Acetate ester acting 24-72 hours for acute episodes; decanoate ester given every 2-4 weeks for maintenance",
        "Acetate ester given every 2-4 weeks; decanoate ester acting 24-72 hours",
        "Both esters act for 24-72 hours and differ only in price",
        "Acetate ester acting 3-6 months; decanoate ester acting 7-10 days"
      ],
      correctIndex: 0,
      explanation: "The exam distinction: the acetate (Acuphase) is the short-acting acute-agitation ester covering 24-72 hours, while the decanoate is the 2-4 weekly maintenance depot. Option B swaps the durations, option C denies the pharmacokinetic difference, and option D inverts both time scales.",
      afterSectionId: "timeline",
    },
    {
      id: "tap-zuc-04",
      question: "A patient started on zuclopenthixol returns to clinic complaining that he falls asleep at his desk and dozes off on the bus home. The most likely cause and correct counselling are:",
      options: [
        "Hypertensive crisis — measure tyramine intake",
        "Drug sedation — zuclopenthixol is moderately sedating; advise no driving or machinery and consider night-time dosing",
        "Bronchospasm — stop the drug immediately",
        "Agranulocytosis — order a weekly CBC"
      ],
      correctIndex: 1,
      explanation: "Zuclopenthixol is the moderately sedating thioxanthene, so daytime drowsiness is expected drug effect — counsel against driving and machinery and shift the dose to night. Tyramine crises belong to the MAOIs, bronchospasm to inhaled loxapine, and CBC monitoring to clozapine.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-zuc-05",
      question: "During a violent episode a patient received two zuclopenthixol acetate injections over four days; he is now calm, insight has returned, and maintenance is planned. The best long-term strategy is:",
      options: [
        "Acetate injections twice weekly for life",
        "Stop all antipsychotics and observe for relapse",
        "Switch to pimozide, whose long half-life suits agitation",
        "Convert to zuclopenthixol decanoate every 2-4 weeks, with overlap cover while the depot loads"
      ],
      correctIndex: 3,
      explanation: "The acetate ester is a bridge for acute episodes only; maintenance belongs to the 2-4 weekly decanoate, which needs days to weeks to reach steady state — hence overlap cover during the switch. Twice-weekly acetate for life is not its design, stopping invites relapse, and pimozide is wrong for an agitation-prone patient.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-zuc-06",
      question: "Why does zuclopenthixol offer both an acetate and a decanoate ester?",
      options: [
        "The two esters cancel each other's EPS liability when mixed",
        "The short-acting acetate covers the first days of illness while the weeks-long decanoate slowly reaches steady state",
        "Decanoate is absorbed within minutes; acetate takes weeks",
        "Both esters must be given daily to prevent withdrawal"
      ],
      correctIndex: 1,
      explanation: "The twin-ester system matches ester pharmacokinetics to clinical phases: acetate for the 24-72 hour acute window, decanoate for 2-4 weekly maintenance — a template question in depot pharmacokinetics. The esters do not interact pharmacodynamically, and depot release is slow rather than instantaneous.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-zuc-07",
      question: "A patient on zuclopenthixol admits to heavy weekend beer intake. The most important interaction to explain to him is:",
      options: [
        "Additive CNS depression — alcohol magnifies the sedation",
        "A tyramine (cheese) hypertensive reaction, as MAOIs cause",
        "Complete blockade of zuclopenthixol's antipsychotic action",
        "Immediate serotonin syndrome risk requiring cyproheptadine"
      ],
      correctIndex: 0,
      explanation: "Neuroleptics potentiate all CNS depressants — alcohol, benzodiazepines, opioids and antihistamines (Tripathi) — so alcohol magnifies sedation and impairs judgement. There is no tyramine reaction (that is MAOI pharmacology), no mutual annihilation of effect, and serotonin syndrome requires serotonergic agents, which zuclopenthixol is not.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-zuc-08",
      question: "The thioxanthene marketed with an acetate preparation called Acuphase and a decanoate for maintenance is:",
      options: [
        "Flupenthixol (Fluanxol)",
        "Thiothixene (Navane)",
        "Sulpiride (Sulpitac)",
        "Zuclopenthixol (Clopixol)"
      ],
      correctIndex: 3,
      explanation: "Zuclopenthixol is Clopixol, supplied as short-acting acetate (Acuphase) and long-acting decanoate formulations — the twin-ester thioxanthene. Fluanxol is flupenthixol's brand, Navane is thiothixene in the USA, and Sulpitac is an Indian sulpiride brand.",
      afterSectionId: "knowledge-graph",
    },
    {
      id: "ds-zuclopenthixol-01",
      question: "Zuclopenthixol is available as both an acetate and a decanoate ester. What is the clinical rationale for the two forms?",
      options: [
        "The acetate is the oral form and the decanoate is intravenous",
        "Both are depots differing only in dose",
        "The acetate gives rapid, short-lasting sedation for acute agitation, while the decanoate is a long-acting depot for maintenance",
        "The acetate is a prodrug requiring hepatic activation"
      ],
      correctIndex: 2,
      explanation: "Zuclopenthixol acetate (Acuphase) acts within hours and wears off over 2-3 days, making it useful for acute behavioural disturbance, while zuclopenthixol decanoate releases over weeks for maintenance treatment. Having two esters of the same molecule for acute and maintenance use is the key distinguishing fact.",
      afterSectionId: "timeline",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Zuclopenthixol in two sentences.",
      answer: "Cis-thioxanthene D2/5-HT2A antagonist: moderate-to-high potency with a sedating acute IM formulation. Net effect: D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways (moderate-high potency with sedation in the acute IM form) distinct from the activating cis-partner flupenthixol.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Zuclopenthixol.",
      answer: "Schizophrenia: psychotic manifestations, Acute psychosis/agitation refusing oral medication. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Zuclopenthixol and how you would manage it.",
      answer: "Neuroleptic malignant syndrome: Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness; the class medical emergency. Management: Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Zuclopenthixol require?",
      answer: "Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months); Blood pressure (orthostatic) (Baseline and during titration)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Zuclopenthixol that separates safe prescribers from unsafe ones.",
      answer: "Zuclopenthixol acetate's 'one injection covers 2 days' niche: the treatment-refusing patient who accepts a single IM dose.",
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
      checkpoint: "You now know what Zuclopenthixol is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Zuclopenthixol works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Zuclopenthixol safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Zuclopenthixol.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Zuclopenthixol with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Zuclopenthixol.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Clinical effect of Zuclopenthixol typically builds over 1–4 weeks at the target dose.",
    ],
    ifItWorks: [
      "Continue Zuclopenthixol at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Zuclopenthixol (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Zuclopenthixol follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        indication: "Psychosis (oral)",
        starting: "20 mg/day divided",
        titration: "Titrate to 30–50 mg",
        target: "20–50 mg/day",
        max: "100 mg/day",
      },
      {
        indication: "Acute IM (acetate)",
        starting: "50–150 mg IM single dose",
        titration: "Repeat only after ≥ 24 h if needed",
        target: "50–150 mg per episode",
        max: "400 mg/course",
      },
      {
        indication: "Depot (decanoate)",
        starting: "100–200 mg IM",
        titration: "200–400 mg every 2–4 weeks",
        target: "200–400 mg/2–4 wks",
        max: "600 mg",
      },
    ],
    dosageForms: ["Tablets 2–25 mg", "Acetate IM 50 mg/mL", "Decanoate IM 200, 500 mg/mL"],
    dosingTips: [
      "Acute IM is NOT for rapid tranquillisation (too slow). Its niche is duration, not speed.",
      "Observe 2–3 hours post-acute-IM for hypotension/sedation.",
    ],
    overdose: [
      "Overdose with Zuclopenthixol is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Zuclopenthixol is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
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
    potentialAdvantages: ["Unique 48-hour acute IM option.", "2–4-weekly depot.", "Low cost in its markets."],
    potentialDisadvantages: [
      "Slower onset than haloperidol for acute agitation.",
      "EPS/sedation dose-dependent.",
      "Not available in the USA.",
    ],
    primaryTargetSymptoms: ["Positive psychotic symptoms", "Maintenance via depot"],
    pearls: [
      "Zuclopenthixol acetate's 'one injection covers 2 days' niche: the treatment-refusing patient who accepts a single IM dose.",
      "The thioxanthene pair: flupenthixol activates, zuclopenthixol (cis) sedates; isomer pharmacology with clinical texture.",
      "Depot 200–400 mg every 2–4 weeks is the European/India maintenance pattern.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
