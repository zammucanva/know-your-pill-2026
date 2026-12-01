import type { Drug } from "../types";

/**
 * Molindone — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), molindone monograph (book p. 84)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const molindone: Drug = {
  /* ---- Identity ---- */
  slug: "molindone",
  genericName: "Molindone",
  brandNames: ["Moban"],
  drugClass: "typical-antipsychotic",
  drugClassLabel: "Typical Antipsychotic",
  drugClassFullName: "Typical (Conventional) Antipsychotic. Dihydroindolone",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antipsychotics", "Typical Antipsychotics", "Molindone"],
  /* ---- Hero / summary ---- */
  tagline: "The dihydroindolone oddity: an old typical famous for causing weight LOSS.",
  summary: "Molindone is a dihydroindolone antipsychotic with a standard high-potency D2 profile except for one pharmacological novelty: it is the antipsychotic associated with weight loss rather than gain. Clinically superseded, it survives in exam lore and occasional adolescent use as the 'anti-metabolic typical': a useful counter-example in a class defined by weight gain.",
  estimatedReadTime: "18 min read",
  yieldRating: "medium",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Molindone, from its molecular target (D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)) to clinical effect.",
    "List the FDA-approved and off-label uses of Molindone.",
    "Predict the common and serious side effects of Molindone from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Molindone.",
    "Compare Molindone with other typical antipsychotics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Dihydroindolone D2 antagonist with a distinctive appetite-suppressing (anorectic) effect rather than weight gain.",
    molecularTarget: "D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
    effect: "D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways: moderate-high potency: EPS dose-dependent, with the unique weight-losing tendency.",
    steps: [
      "Blocks D2 receptors: therapeutic antipsychotic effect at 65–75% occupancy.",
      "EPS emerges as occupancy passes ~80%: moderate-high potency: EPS dose-dependent, with the unique weight-losing tendency.",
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
        label: "Molindone",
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
    "D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
  ],
  brainRegionIds: ["nucleus-accumbens", "substantia-nigra", "prefrontal-cortex"],
  pathwayIds: ["mesolimbic", "nigrostriatal", "tuberoinfundibular", "mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Schizophrenia — psychotic manifestations",
      status: "fda-approved",
      description: "Historic second-line; 30–100 mg/day.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Molindone must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
    {
      name: "Weight loss / anorexia",
      frequency: "common",
      severity: "moderate",
      description: "The signature: appetite suppression in a class of weight-gainers; unique among antipsychotics.",
      management: "Monitor weight; usually a non-issue unless cachectic.",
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
  patientExplanation: "Molindone is an older antipsychotic with one unusual feature: instead of the weight gain that similar medicines cause, it tends to reduce appetite. Otherwise it behaves like other strong older antipsychotics, with stiffness and restlessness as its main effects.",
  patientEducationPoints: [
    "Report stiffness, shakiness, restlessness, or unusual tongue/mouth movements early: these are treatable.",
    "Stand up slowly during the first week.",
    "Do not stop suddenly: discuss any change with your doctor.",
    "Benefit from Molindone builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The exam curiosity: an antipsychotic that causes weight LOSS; molindone's entire modern identity.",
    "Structurally unlike any other antipsychotic (dihydroindolone): no family relatives.",
    "Sometimes revived in adolescents where every other option causes weight gain.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Molindone: Dihydroindolone D2 antagonist with a distinctive appetite-suppressing (anorectic) effect rather than weight gain.",
        "Uses of Molindone: Schizophrenia; psychotic manifestations",
        "Dihydroindolone: structurally unique antipsychotic.",
        "Signature: weight LOSS / anorexia (the only antipsychotic with this profile).",
      ],
      practical: [
        "Prescribe Molindone for schizophrenia: psychotic manifestations with dose, timing, and duration.",
        "Outline the monitoring plan: Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months)",
      ],
      longAnswer: [
        "Molindone: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Dihydroindolone: structurally unique antipsychotic.",
        "Signature: weight LOSS / anorexia (the only antipsychotic with this profile).",
      ],
    },
    neetPg: {
      highYield: [
        "Dihydroindolone: structurally unique antipsychotic.",
        "Signature: weight LOSS / anorexia (the only antipsychotic with this profile).",
        "EPS otherwise typical of moderate-high potency.",
        "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
        "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
      ],
      pyqConcepts: [
        "Mechanism/target of Molindone",
        "Key adverse effect: Neuroleptic malignant syndrome",
        "Dosing and titration of Molindone",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Molindone develops neuroleptic malignant syndrome: next best step?",
        "When to choose Molindone over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
        "Most common side effects: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The exam curiosity: an antipsychotic that causes weight LOSS; molindone's entire modern identity.",
        "Structurally unlike any other antipsychotic (dihydroindolone): no family relatives.",
        "Sometimes revived in adolescents where every other option causes weight gain.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Dihydroindolone: structurally unique antipsychotic.",
    "Signature: weight LOSS / anorexia (the only antipsychotic with this profile).",
    "EPS otherwise typical of moderate-high potency.",
    "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
    "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: schizophrenia with psychotic manifestations",
      presentation: "A patient presenting with schizophrenia: psychotic manifestations, started on Molindone.",
      history: "A adult patient presents with a schizophrenia: psychotic manifestations picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with schizophrenia: psychotic manifestations; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Schizophrenia: psychotic manifestations. Differentials are considered and excluded clinically.",
      rationale: "Molindone is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Typical Antipsychotic) with strong evidence in this condition.",
      management: "Started at 5–10 mg twice daily, titrated to 30–100 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Molindone takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Typical Antipsychotic comparison: choosing within the class",
      primaryDrug: "Molindone",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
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
          primaryValue: "The weight-losing antipsychotic counter-example",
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
      description: "Molindone reaches peak plasma concentration and begins acting at its molecular target (D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      time: "Weeks 1–4 (Clinical effect of Molindone typically builds over 1–4 weeks at the target dose.)",
      title: "Therapeutic effect builds",
      description: "Clinical effect of Molindone typically builds over 1–4 weeks at the target dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Molindone is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Molindone take to work?",
      answer: "Clinical effect of Molindone typically builds over 1–4 weeks at the target dose.",
    },
    {
      question: "What are the most common side effects of Molindone?",
      answer: "The most frequently reported effects are: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia, Sedation, Weight loss / anorexia. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Molindone suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Molindone habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Molindone exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Molindone during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Molindone may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), molindone monograph, p. 84",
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
        source: "FDA Prescribing Information for Moban (Molindone)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for molindone — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Molindone",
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
      relationship: "primary",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Molindone",
      type: "drug",
      href: "/drugs/molindone",
      note: "The drug you're reading about",
    },
    {
      label: "Typical Antipsychotic",
      type: "class",
      href: "#mechanism",
      note: "Typical (Conventional) Antipsychotic. Dihydroindolone",
    },
    {
      label: "Central monoaminergic systems (see mechanism)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Schizophrenia: psychotic manifestations",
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
      label: "Patient Guide. Molindone",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The dihydroindolone oddity: an old typical famous for causing weight LOSS.",
    summary: "Molindone is a prescription medicine used to treat schizophrenia: psychotic manifestations. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Molindone is an older antipsychotic with one unusual feature: instead of the weight gain that similar medicines cause, it tends to reduce appetite. Otherwise it behaves like other strong older antipsychotics, with stiffness and restlessness as its main effects.",
    sideEffects: "The most common side effects are: extrapyramidal symptoms (parkinsonism), akathisia, hyperprolactinaemia, sedation, weight loss / anorexia. These usually appear early and many settle with time. Serious effects are uncommon but important to know: Neuroleptic malignant syndrome and Tardive dyskinesia. Contact your doctor urgently if you experience these. Tell your doctor about any effect that persists or worries you: there is almost always a solution.",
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
        name: "Molindone",
        slug: "molindone",
        relationship: "This guide",
        distinguishing: "The weight-losing antipsychotic counter-example",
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
      question: "Which molecular target does Molindone primarily act on?",
      options: [
        "D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear)",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Molindone acts primarily at D2 (moderate-high potency antagonist); dihydroindolone structure; anorectic effect (mechanism unclear). Dihydroindolone D2 antagonist with a distinctive appetite-suppressing (anorectic) effect rather than weight gain.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Molindone?",
      options: ["Extrapyramidal symptoms (parkinsonism)", "Akathisia", "Hyperprolactinaemia", "Sedation"],
      correctIndex: 0,
      explanation: "Extrapyramidal symptoms (parkinsonism) — Rigidity, bradykinesia, tremor — dose-dependent D2 signature.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Molindone for schizophrenia?",
      options: ["30–100 mg/day", "225 mg/day", "30–100 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For schizophrenia: start 5–10 mg twice daily, target 30–100 mg/day, maximum 225 mg/day. Titrate to 50–75 mg/day",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tap-mol-01",
      question: "Molindone's classification and efficacy standing are correctly stated as:",
      options: [
        "A dibenzodiazepine with minimal D2 affinity",
        "A dihydroindolone; a first-generation D2 antagonist with efficacy comparable to other typical antipsychotics",
        "A substituted benzamide selective for D2 and D3",
        "A tetracyclic selective noradrenaline reuptake inhibitor"
      ],
      correctIndex: 1,
      explanation: "Katzung files molindone among the miscellaneous-structure first-generation antipsychotics (a dihydroindolone) and notes there is no significant efficacy difference among the typicals. The dibenzodiazepine is clozapine, the benzamide is sulpiride, and the tetracyclic NRI is maprotiline.",
      afterSectionId: "mechanism",
    },
    {
      id: "tap-mol-02",
      question: "A 19-year-old has gained 8 kg on olanzapine and refuses every switch, insisting all antipsychotics cause weight gain. Which drug is the classic counter-example taught for the least weight gain?",
      options: [
        "Olanzapine",
        "Clozapine",
        "Molindone",
        "Chlorpromazine"
      ],
      correctIndex: 2,
      explanation: "Classic teaching crowns molindone as the antipsychotic historically associated with the least weight gain — its tolerability niche before market discontinuation. Olanzapine and clozapine head the weight-gain league, and chlorpromazine reliably adds kilograms as well.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mol-03",
      question: "A family is relieved to learn molindone is weight-friendly, so they ask whether any counselling is still needed. The correct counselling is:",
      options: [
        "Weight neutrality abolishes the need for all monitoring",
        "Only blood pressure needs attention; movement disorders are impossible",
        "Weight benefit does not protect against EPS — dystonia, akathisia and parkinsonism still occur, so movement effects remain the counselling priority",
        "Weekly CBCs are mandatory as with clozapine"
      ],
      correctIndex: 2,
      explanation: "Molindone's advantage is metabolic, not neurological: as a first-generation D2 antagonist it still causes EPS, so dystonia, akathisia and parkinsonism counselling continues. Agranulocytosis is clozapine-specific, and declaring EPS impossible is simply false.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-mol-04",
      question: "Molindone's clinical standing among first-generation antipsychotics is best summarised as:",
      options: [
        "The most efficacious option for refractory schizophrenia",
        "A specifically approved treatment for Tourette tics",
        "The treatment of choice in acute mania",
        "Comparable efficacy to other typicals, with tolerability — chiefly weight — as its distinguishing appeal"
      ],
      correctIndex: 3,
      explanation: "Katzung states there is no significant efficacy difference among the first-generation agents, so molindone's appeal was tolerability, chiefly the weight story. Refractory schizophrenia is clozapine's territory, the classic tic drugs are pimozide and haloperidol, and no antipsychotic displaces mood stabilisers in mania.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-mol-05",
      question: "A resident cannot find molindone in the hospital pharmacy and asks why. The correct answer is:",
      options: [
        "It was withdrawn worldwide for cardiac arrhythmia deaths",
        "Its US marketing (brand Moban) has been discontinued for supply and commercial reasons, so availability must be checked locally before prescribing",
        "It is available only in fixed combination with lithium",
        "It remains the most widely stocked antipsychotic in US hospitals"
      ],
      correctIndex: 1,
      explanation: "Molindone disappeared from the US market for supply and commercial reasons — not a safety withdrawal — so availability must be verified locally. The arrhythmia-withdrawal story belongs to thioridazine and mesoridazine, and the other two options are fabrications.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-mol-06",
      question: "An obese 20-year-old with first-episode psychosis needs an antipsychotic with minimal metabolic impact. Applying current practice, the best-fitting second-generation option is:",
      options: [
        "Olanzapine — because it improves lipid profiles",
        "Clozapine — for its diabetes-protective effect",
        "Ziprasidone — the second-generation agent with the least weight gain",
        "Quetiapine — the most weight-neutral atypical"
      ],
      correctIndex: 2,
      explanation: "Katzung identifies ziprasidone as the second-generation drug causing the least weight gain — the modern occupant of the weight-friendly niche molindone once held (with aripiprazole and lurasidone as other low-liability choices). Olanzapine and clozapine carry the greatest metabolic risk, and quetiapine is intermediate, not the most weight-neutral.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-mol-07",
      question: "Moban is the US brand name for:",
      options: [
        "Thiothixene",
        "Pimozide",
        "Molindone",
        "Loxapine"
      ],
      correctIndex: 2,
      explanation: "Katzung's preparation list pairs molindone with Moban. The same list pairs thiothixene with Navane, pimozide with Orap, and loxapine — as the inhaled acute-agitation product — with Adasuve, each a real brand of a different drug.",
      afterSectionId: "knowledge-graph",
    },
    {
      id: "tap-mol-08",
      question: "Two weeks after starting an antipsychotic, a 68-year-old shows mask-like facies, shuffling gait and cogwheel rigidity; the family believes dementia is setting in. The correct assessment is:",
      options: [
        "Early Alzheimer's dementia — begin a cholinesterase inhibitor",
        "Neuroleptic malignant syndrome — dantrolene immediately",
        "Worsening psychosis — raise the antipsychotic dose",
        "Drug-induced parkinsonism — reduce the dose or switch; levodopa will not help while D2 receptors are blocked"
      ],
      correctIndex: 3,
      explanation: "Parkinsonism appearing 1-4 weeks into antipsychotic therapy (Tripathi) is dose-related D2 blockade in the nigrostriatal pathway — manage with dose reduction, an anticholinergic or a switch. Levodopa is ineffective while D2 receptors are blocked, raising the dose worsens the picture, and NMS requires fever with a marked CPK rise.",
      afterSectionId: "brain-regions",
    },
    {
      id: "ds-molindone-01",
      question: "Molindone, a dihydroindolone, is often described as weight-neutral. Which adverse effect pattern does it show?",
      options: [
        "Less weight gain and metabolic disturbance, but a relatively high incidence of extrapyramidal effects",
        "Very high weight gain with minimal EPS",
        "No extrapyramidal effects at any dose",
        "Predominantly anticholinergic with sedation"
      ],
      correctIndex: 0,
      explanation: "Molindone is comparatively free of weight gain and metabolic adverse effects, but because it still blocks D2 receptors in the basal ganglia it carries a significant rate of extrapyramidal effects - a dissociation that makes it a useful example of separated antipsychotic side-effect axes.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Molindone in two sentences.",
      answer: "Dihydroindolone D2 antagonist with a distinctive appetite-suppressing (anorectic) effect rather than weight gain. Net effect: D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways; moderate-high potency: EPS dose-dependent, with the unique weight-losing tendency.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Molindone.",
      answer: "Schizophrenia: psychotic manifestations. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Molindone and how you would manage it.",
      answer: "Neuroleptic malignant syndrome: Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness; the class medical emergency. Management: Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Molindone require?",
      answer: "Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months); Blood pressure (orthostatic) (Baseline and during titration)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Molindone that separates safe prescribers from unsafe ones.",
      answer: "The exam curiosity: an antipsychotic that causes weight LOSS; molindone's entire modern identity.",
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
      checkpoint: "You now know what Molindone is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Molindone works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Molindone safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Molindone.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Molindone with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Molindone.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Clinical effect of Molindone typically builds over 1–4 weeks at the target dose.",
    ],
    ifItWorks: [
      "Continue Molindone at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Molindone (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Molindone follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        indication: "Schizophrenia",
        starting: "5–10 mg twice daily",
        titration: "Titrate to 50–75 mg/day",
        target: "30–100 mg/day",
        max: "225 mg/day",
      },
    ],
    dosageForms: ["Tablets 5–25 mg", "Capsule 40 mg"],
    dosingTips: [
      "A consideration when metabolic alternatives all fail: scarcity limits real-world use.",
    ],
    overdose: [
      "Overdose with Molindone is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Molindone is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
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
      "Weight loss instead of gain: unique in class.",
      "No anticholinergic burden.",
    ],
    potentialDisadvantages: [
      "EPS dose-dependent.",
      "Superseded and scarce.",
      "Anorexia a problem in low-weight patients.",
    ],
    primaryTargetSymptoms: ["Positive psychotic symptoms"],
    pearls: [
      "The exam curiosity: an antipsychotic that causes weight LOSS; molindone's entire modern identity.",
      "Structurally unlike any other antipsychotic (dihydroindolone): no family relatives.",
      "Sometimes revived in adolescents where every other option causes weight gain.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
