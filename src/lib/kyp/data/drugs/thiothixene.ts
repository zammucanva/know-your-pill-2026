import type { Drug } from "../types";

/**
 * Thiothixene — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), thiothixene monograph (book p. 121)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const thiothixene: Drug = {
  /* ---- Identity ---- */
  slug: "thiothixene",
  genericName: "Thiothixene",
  brandNames: ["Navane"],
  drugClass: "typical-antipsychotic",
  drugClassLabel: "Typical Antipsychotic",
  drugClassFullName: "Typical (Conventional) Antipsychotic. Thioxanthene",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antipsychotics", "Typical Antipsychotics", "Thiothixene"],
  /* ---- Hero / summary ---- */
  tagline: "A high-potency thioxanthene for psychosis: haloperidol's texture in a different ring system.",
  summary: "Thiothixene is a high-potency thioxanthene antipsychotic for schizophrenia: strong D2 blockade, minimal sedation and anticholinergic burden, and the expected dose-dependent EPS and prolactin elevation. Clinically it behaves like haloperidol with a thioxanthene ring: a solid, superseded workhorse remembered for class completeness.",
  estimatedReadTime: "18 min read",
  yieldRating: "medium",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Thiothixene, from its molecular target (D2 (high-potency antagonist); thioxanthene class) to clinical effect.",
    "List the FDA-approved and off-label uses of Thiothixene.",
    "Predict the common and serious side effects of Thiothixene from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Thiothixene.",
    "Compare Thiothixene with other typical antipsychotics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "High-potency thioxanthene D2 antagonist: the haloperidol-like motor profile with a different scaffold.",
    molecularTarget: "D2 (high-potency antagonist); thioxanthene class",
    effect: "D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways: high potency: small doses, EPS-prone, minimal off-target effects.",
    steps: [
      "Blocks D2 receptors: therapeutic antipsychotic effect at 65–75% occupancy.",
      "EPS emerges as occupancy passes ~80%: high potency: small doses, EPS-prone, minimal off-target effects.",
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
        label: "Thiothixene",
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
    "D2 (high-potency antagonist); thioxanthene class",
  ],
  brainRegionIds: ["nucleus-accumbens", "substantia-nigra", "prefrontal-cortex"],
  pathwayIds: ["mesolimbic", "nigrostriatal", "tuberoinfundibular", "mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Schizophrenia — psychotic manifestations",
      status: "fda-approved",
      description: "Historic first-line typical; 6–30 mg/day.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Thiothixene must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
  patientExplanation: "Thiothixene is an older high-strength antipsychotic that behaves much like haloperidol: effective for psychosis, with stiffness and restlessness as its main side effects.",
  patientEducationPoints: [
    "Report stiffness, shakiness, restlessness, or unusual tongue/mouth movements early: these are treatable.",
    "Stand up slowly during the first week.",
    "Do not stop suddenly: discuss any change with your doctor.",
    "Benefit from Thiothixene builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "Thiothixene = haloperidol pharmacology in a thioxanthene ring: know the class, know the drug.",
    "The thioxanthene shelf: flupenthixol (activating), zuclopenthixol (sedating), thiothixene (neutral-high potency).",
    "Typical antipsychotics all share one mechanism (D2 blockade) so efficacy is similar across the class; the choice is really about potency, sedation, and route.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Thiothixene: High-potency thioxanthene D2 antagonist; the haloperidol-like motor profile with a different scaffold.",
        "Uses of Thiothixene: Schizophrenia; psychotic manifestations",
        "High-potency thioxanthene for schizophrenia (6–30 mg/day).",
        "Motor/prolactin profile as haloperidol; minimal sedation.",
      ],
      practical: [
        "Prescribe Thiothixene for schizophrenia: psychotic manifestations with dose, timing, and duration.",
        "Outline the monitoring plan: Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months)",
      ],
      longAnswer: [
        "Thiothixene: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "High-potency thioxanthene for schizophrenia (6–30 mg/day).",
        "Motor/prolactin profile as haloperidol; minimal sedation.",
      ],
    },
    neetPg: {
      highYield: [
        "High-potency thioxanthene for schizophrenia (6–30 mg/day).",
        "Motor/prolactin profile as haloperidol; minimal sedation.",
        "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
        "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
        "Class-defining risks: EPS, tardive dyskinesia, NMS, hyperprolactinaemia, QT (variable by drug).",
      ],
      pyqConcepts: [
        "Mechanism/target of Thiothixene",
        "Key adverse effect: Neuroleptic malignant syndrome",
        "Dosing and titration of Thiothixene",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Thiothixene develops neuroleptic malignant syndrome: next best step?",
        "When to choose Thiothixene over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: D2 (high-potency antagonist); thioxanthene class",
        "Most common side effects: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "Thiothixene = haloperidol pharmacology in a thioxanthene ring: know the class, know the drug.",
        "The thioxanthene shelf: flupenthixol (activating), zuclopenthixol (sedating), thiothixene (neutral-high potency).",
        "Typical antipsychotics all share one mechanism (D2 blockade) so efficacy is similar across the class; the choice is really about potency, sedation, and route.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "High-potency thioxanthene for schizophrenia (6–30 mg/day).",
    "Motor/prolactin profile as haloperidol; minimal sedation.",
    "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
    "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
    "Class-defining risks: EPS, tardive dyskinesia, NMS, hyperprolactinaemia, QT (variable by drug).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: schizophrenia with psychotic manifestations",
      presentation: "A patient presenting with schizophrenia: psychotic manifestations, started on Thiothixene.",
      history: "A adult patient presents with a schizophrenia: psychotic manifestations picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with schizophrenia: psychotic manifestations; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Schizophrenia: psychotic manifestations. Differentials are considered and excluded clinically.",
      rationale: "Thiothixene is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Typical Antipsychotic) with strong evidence in this condition.",
      management: "Started at 2 mg twice daily, titrated to 6–30 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Thiothixene takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Typical Antipsychotic comparison: choosing within the class",
      primaryDrug: "Thiothixene",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "D2 (high-potency antagonist); thioxanthene class",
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
          primaryValue: "High-potency thioxanthene (class-completeness drug)",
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
      description: "Thiothixene reaches peak plasma concentration and begins acting at its molecular target (D2 (high-potency antagonist); thioxanthene class). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      time: "Weeks 1–4 (Clinical effect of Thiothixene typically builds over 1–4 weeks at the target dose.)",
      title: "Therapeutic effect builds",
      description: "Clinical effect of Thiothixene typically builds over 1–4 weeks at the target dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Thiothixene is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Thiothixene take to work?",
      answer: "Clinical effect of Thiothixene typically builds over 1–4 weeks at the target dose.",
    },
    {
      question: "What are the most common side effects of Thiothixene?",
      answer: "The most frequently reported effects are: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia, Sedation. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Thiothixene suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Thiothixene habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Thiothixene exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Thiothixene during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Thiothixene may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), thiothixene monograph, p. 121",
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
        source: "FDA Prescribing Information for Navane (Thiothixene)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for thiothixene — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Thiothixene",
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
      label: "Thiothixene",
      type: "drug",
      href: "/drugs/thiothixene",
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
      label: "D2 (high-potency antagonist); thioxanthene class",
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
      label: "Patient Guide. Thiothixene",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "A high-potency thioxanthene for psychosis: haloperidol's texture in a different ring system.",
    summary: "Thiothixene is a prescription medicine used to treat schizophrenia: psychotic manifestations. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Thiothixene is an older high-strength antipsychotic that behaves much like haloperidol: effective for psychosis, with stiffness and restlessness as its main side effects.",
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
        name: "Thiothixene",
        slug: "thiothixene",
        relationship: "This guide",
        distinguishing: "High-potency thioxanthene (class-completeness drug)",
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
      question: "Which molecular target does Thiothixene primarily act on?",
      options: [
        "D2 (high-potency antagonist); thioxanthene class",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Thiothixene acts primarily at D2 (high-potency antagonist); thioxanthene class. High-potency thioxanthene D2 antagonist — the haloperidol-like motor profile with a different scaffold.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Thiothixene?",
      options: ["Extrapyramidal symptoms (parkinsonism)", "Akathisia", "Hyperprolactinaemia", "Sedation"],
      correctIndex: 0,
      explanation: "Extrapyramidal symptoms (parkinsonism) — Rigidity, bradykinesia, tremor — dose-dependent D2 signature.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Thiothixene for schizophrenia?",
      options: ["6–30 mg/day", "60 mg/day", "6–30 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For schizophrenia: start 2 mg twice daily, target 6–30 mg/day, maximum 60 mg/day. Titrate by 2–5 mg to 15–30 mg/day",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tap-tix-01",
      question: "Thiothixene's chemical class and mechanism are correctly stated as:",
      options: [
        "A thioxanthene dopamine D2 antagonist — the prototype of that group",
        "An aliphatic phenothiazine with strong anticholinergic activity",
        "A butyrophenone bearing an imipramine-like side chain",
        "A dibenzodiazepine with weak D2 and strong 5-HT2A blockade"
      ],
      correctIndex: 0,
      explanation: "Katzung presents thiothixene as the exemplar of the thioxanthene derivatives, acting as a dopamine-receptor antagonist like the phenothiazines and butyrophenones. Option D is the clozapine-type profile, option B describes chlorpromazine, and option C welds butyrophenone chemistry to a false side-chain claim.",
      afterSectionId: "mechanism",
    },
    {
      id: "tap-tix-02",
      question: "A resident plans to start a young schizophrenic patient on thiothixene and asks what adverse-effect counselling matters most with this high-potency agent. The best answer is:",
      options: [
        "Warn about marked weight gain and diabetes",
        "Warn about severe anticholinergic urinary retention",
        "Warn about extrapyramidal effects — dystonia, parkinsonism and akathisia",
        "Warn about agranulocytosis requiring weekly blood counts"
      ],
      correctIndex: 2,
      explanation: "In Katzung's structure-toxicity table thiothixene has a very high D2/5-HT2A ratio and high extrapyramidal toxicity with only medium sedation and medium hypotension — EPS is the counselling priority. Weight gain and metabolic risk define olanzapine and clozapine, weekly CBC monitoring is clozapine's burden, and thioridazine heads the anticholinergic ranking, not thiothixene.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-tix-03",
      question: "Which pairing of drug to expected EPS severity is correct?",
      options: [
        "Thiothixene — very low EPS; clozapine — high EPS",
        "Thiothixene — high EPS; clozapine — very low EPS",
        "Chlorpromazine — the highest EPS among the typicals",
        "Haloperidol — free of EPS at therapeutic doses"
      ],
      correctIndex: 1,
      explanation: "Katzung's table scores thiothixene high for extrapyramidal toxicity (very high D2/5-HT2A ratio) and clozapine very low — the mirror image of option A. Chlorpromazine sits among the least EPS-prone typicals, and no therapeutic D2 blocker, haloperidol included, is EPS-free.",
      afterSectionId: "knowledge-graph",
    },
    {
      id: "tap-tix-04",
      question: "A 22-year-old man presents with an acute psychotic exacerbation. The team wants a high-potency typical antipsychotic with minimal anticholinergic and orthostatic burden. The most fitting choice is:",
      options: [
        "Chlorpromazine",
        "Thioridazine",
        "Cyamemazine",
        "Thiothixene"
      ],
      correctIndex: 3,
      explanation: "Thiothixene's high-potency profile delivers strong D2 blockade with comparatively little autonomic effect — exactly the requested balance. Chlorpromazine and cyamemazine are low-potency, sedating, alpha-blocking agents, and thioridazine adds the QTc and anticholinergic baggage that has largely removed it from practice.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-tix-05",
      question: "Three days after starting thiothixene, a 19-year-old develops sudden torticollis, trismus and upward eye deviation but is afebrile with normal CPK. The correct diagnosis and management are:",
      options: [
        "Acute dystonic reaction — parenteral anticholinergic or promethazine, with antipsychotic cover while continuing therapy",
        "Neuroleptic malignant syndrome — stop the drug and give dantrolene",
        "Tardive dyskinesia — switch immediately to clozapine",
        "Akathisia — propranolol and reassurance"
      ],
      correctIndex: 0,
      explanation: "Bizarre sustained spasms of linguo-facial and ocular muscles within days of a high-potency antipsychotic define acute dystonia; Tripathi notes intramuscular promethazine or hydroxyzine clears the reaction within minutes. NMS requires fever, rigidity and raised CPK, tardive dyskinesia takes months to years, and akathisia is inner restlessness rather than spasm.",
      afterSectionId: "brain-regions",
    },
    {
      id: "tap-tix-06",
      question: "During rounds a junior asks why thiothixene is dosed in single-digit milligram equivalents while chlorpromazine may need hundreds of milligrams. The correct explanation is:",
      options: [
        "Thiothixene has the longest half-life of the typical antipsychotics",
        "Thiothixene undergoes no first-pass metabolism",
        "High clinical potency reflects high D2 receptor affinity — small doses suffice, though maximal efficacy is no greater",
        "Thiothixene is more sedating, so lower doses become possible"
      ],
      correctIndex: 2,
      explanation: "Clinical potency in Katzung's table means the milligram dose needed for effect: thiothixene is 'very high' potency because of strong D2 binding, but potency is not efficacy — all typicals reach comparable maximal benefit. Half-life, first-pass metabolism and sedation do not determine this potency label.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-tix-07",
      question: "After five years of thiothixene, a 45-year-old develops lip-smacking, tongue-thrusting and choreiform finger movements that persist even after the dose is halved. The best diagnosis and next step are:",
      options: [
        "Drug-induced parkinsonism — add levodopa",
        "Tardive dyskinesia — minimise or stop the typical, and consider switching to an atypical such as clozapine",
        "Acute dystonia — give intramuscular promethazine",
        "Neuroleptic malignant syndrome — dantrolene and bromocriptine"
      ],
      correctIndex: 1,
      explanation: "Late-onset orofacial choreiform movements persisting despite dose reduction are tardive dyskinesia, the dose-limiting legacy of long-term D2 blockade; management is dose minimisation and switching to a low-EPS atypical, with clozapine best documented. Levodopa cannot work while striatal D2 receptors are blocked, and the timing excludes both dystonia and NMS.",
      afterSectionId: "brain-regions",
    },
    {
      id: "tap-tix-08",
      question: "The high-potency thioxanthene marketed in the United States as Navane is:",
      options: [
        "Flupenthixol",
        "Sulpiride",
        "Molindone",
        "Thiothixene"
      ],
      correctIndex: 3,
      explanation: "Katzung's preparation list pairs thiothixene with the brand Navane. Flupenthixol (Fluanxol) is its thioxanthene cousin with a depot ester, molindone was marketed as Moban, and sulpiride — a benzamide — has never been approved in the USA.",
      afterSectionId: "knowledge-graph",
    },
    {
      id: "ds-thiothixene-01",
      question: "Thiothixene belongs to which chemical class of first-generation antipsychotics?",
      options: [
        "Thioxanthene",
        "Butyrophenone",
        "Dihydroindolone",
        "Dibenzoxazepine"
      ],
      correctIndex: 0,
      explanation: "Thiothixene is a thioxanthene, related to flupenthixol and zuclopenthixol, and behaves as a high-potency typical antipsychotic with prominent extrapyramidal effects. Grouping first-generation agents by structure - phenothiazine, thioxanthene, butyrophenone, diphenylbutylpiperidine - is a reliable way to predict potency and side-effect pattern.",
      afterSectionId: "top",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Thiothixene in two sentences.",
      answer: "High-potency thioxanthene D2 antagonist: the haloperidol-like motor profile with a different scaffold. Net effect: D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways; high potency: small doses, EPS-prone, minimal off-target effects.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Thiothixene.",
      answer: "Schizophrenia: psychotic manifestations. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Thiothixene and how you would manage it.",
      answer: "Neuroleptic malignant syndrome: Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness; the class medical emergency. Management: Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Thiothixene require?",
      answer: "Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months); Blood pressure (orthostatic) (Baseline and during titration)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Thiothixene that separates safe prescribers from unsafe ones.",
      answer: "Thiothixene = haloperidol pharmacology in a thioxanthene ring: know the class, know the drug.",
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
      checkpoint: "You now know what Thiothixene is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Thiothixene works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Thiothixene safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Thiothixene.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Thiothixene with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Thiothixene.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Clinical effect of Thiothixene typically builds over 1–4 weeks at the target dose.",
    ],
    ifItWorks: [
      "Continue Thiothixene at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Thiothixene (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Thiothixene follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        starting: "2 mg twice daily",
        titration: "Titrate by 2–5 mg to 15–30 mg/day",
        target: "6–30 mg/day",
        max: "60 mg/day",
      },
    ],
    dosageForms: ["Capsules 1–10 mg"],
    dosingTips: [
      "As with haloperidol: watch the first weeks for dystonia and akathisia.",
    ],
    overdose: [
      "Overdose with Thiothixene is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Thiothixene is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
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
    potentialAdvantages: ["Clean high-potency profile.", "Low cost historically."],
    potentialDisadvantages: ["Full EPS/prolactin burden.", "Superseded; scarce in many markets."],
    primaryTargetSymptoms: ["Positive psychotic symptoms"],
    pearls: [
      "Thiothixene = haloperidol pharmacology in a thioxanthene ring: know the class, know the drug.",
      "The thioxanthene shelf: flupenthixol (activating), zuclopenthixol (sedating), thiothixene (neutral-high potency).",
      "Typical antipsychotics all share one mechanism (D2 blockade) so efficacy is similar across the class; the choice is really about potency, sedation, and route.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
