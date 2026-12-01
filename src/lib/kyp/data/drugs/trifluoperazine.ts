import type { Drug } from "../types";

/**
 * Trifluoperazine — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), trifluoperazine monograph (book p. 128)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const trifluoperazine: Drug = {
  /* ---- Identity ---- */
  slug: "trifluoperazine",
  genericName: "Trifluoperazine",
  brandNames: ["Stelazine", "Trinicalm (India)", "Trifluoperazine (generic)"],
  drugClass: "typical-antipsychotic",
  drugClassLabel: "Typical Antipsychotic",
  drugClassFullName: "Typical (Conventional) Antipsychotic. Phenothiazine",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antipsychotics", "Typical Antipsychotics", "Trifluoperazine"],
  /* ---- Hero / summary ---- */
  tagline: "A high-potency piperazine phenothiazine: haloperidol-class motor discipline in an Indian formulary staple.",
  summary: "Trifluoperazine is a high-potency piperazine phenothiazine widely used in South Asia: strong D2 blockade with little sedation, effective for schizophrenia at 5–20 mg/day, and historically for anxiety at 1–4 mg. Its motor and prolactin profile mirrors haloperidol; its ubiquity in Indian psychiatry makes it a practical examination and formulary companion.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Trifluoperazine, from its molecular target (D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1) to clinical effect.",
    "List the FDA-approved and off-label uses of Trifluoperazine.",
    "Predict the common and serious side effects of Trifluoperazine from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Trifluoperazine.",
    "Compare Trifluoperazine with other typical antipsychotics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "High-potency piperazine phenothiazine: selective D2 antagonism with minimal off-target binding.",
    molecularTarget: "D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
    effect: "D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways: high potency: small doses, EPS-prone, minimal sedation/hypotension.",
    steps: [
      "Blocks D2 receptors: therapeutic antipsychotic effect at 65–75% occupancy.",
      "EPS emerges as occupancy passes ~80%: high potency: small doses, EPS-prone, minimal sedation/hypotension.",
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
        label: "Trifluoperazine",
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
    "D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
  ],
  brainRegionIds: ["nucleus-accumbens", "substantia-nigra", "prefrontal-cortex"],
  pathwayIds: ["mesolimbic", "nigrostriatal", "tuberoinfundibular", "mesocortical"],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Schizophrenia — psychotic manifestations",
      status: "fda-approved",
      description: "5–20 mg/day; a common low-cost option in South Asia.",
    },
    {
      name: "Generalised anxiety (non-psychotic) — short-term",
      status: "fda-approved",
      description: "Historic low-dose (1–4 mg) indication; rarely appropriate now given risks.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Trifluoperazine must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
  ],
  blackBoxWarnings: [
    {
      title: "Increased mortality in elderly patients with dementia-related psychosis",
      text: "Class boxed warning applies.",
    },
    {
      title: "Tardive dyskinesia",
      text: "Class warning.",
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
  hepaticAdjustment: "Standard caution in hepatic impairment.",
  /* ---- Education ---- */
  patientExplanation: "Trifluoperazine is a strong older antipsychotic similar to haloperidol. It is widely used in India because it is effective and very inexpensive. Stiffness or restlessness are its main side effects, and doctors often pair it with a second medicine that prevents those effects.",
  patientEducationPoints: [
    "Report stiffness, shakiness, restlessness, or unusual tongue/mouth movements early: these are treatable.",
    "Stand up slowly during the first week.",
    "Do not stop suddenly: discuss any change with your doctor.",
    "Benefit from Trifluoperazine builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "In Indian practice, trifluoperazine + trihexyphenidyl is the classic budget antipsychotic pair. Treat the EPS you expect.",
    "Haloperidol-class motor profile; anticholinergic co-prescription is near-reflexive at > 10 mg.",
    "The historic low-dose anxiety indication survives in labels but not in guidelines.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Trifluoperazine: High-potency piperazine phenothiazine; selective D2 antagonism with minimal off-target binding.",
        "Uses of Trifluoperazine: Schizophrenia; psychotic manifestations; Generalised anxiety (non-psychotic): short-term",
        "High-potency piperazine phenothiazine: same family as fluphenazine.",
        "Dosing: psychosis 10–20 mg/day; motor profile mirrors haloperidol.",
      ],
      practical: [
        "Prescribe Trifluoperazine for schizophrenia: psychotic manifestations with dose, timing, and duration.",
        "Outline the monitoring plan: Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months)",
      ],
      longAnswer: [
        "Trifluoperazine: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "High-potency piperazine phenothiazine: same family as fluphenazine.",
        "Dosing: psychosis 10–20 mg/day; motor profile mirrors haloperidol.",
      ],
    },
    neetPg: {
      highYield: [
        "High-potency piperazine phenothiazine: same family as fluphenazine.",
        "Dosing: psychosis 10–20 mg/day; motor profile mirrors haloperidol.",
        "Common Indian combination: trifluoperazine + trihexyphenidyl (benztropine-equivalent).",
        "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
        "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
      ],
      pyqConcepts: [
        "Mechanism/target of Trifluoperazine",
        "Key adverse effect: Neuroleptic malignant syndrome",
        "Dosing and titration of Trifluoperazine",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Trifluoperazine develops neuroleptic malignant syndrome: next best step?",
        "When to choose Trifluoperazine over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
        "Most common side effects: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "In Indian practice, trifluoperazine + trihexyphenidyl is the classic budget antipsychotic pair. Treat the EPS you expect.",
        "Haloperidol-class motor profile; anticholinergic co-prescription is near-reflexive at > 10 mg.",
        "The historic low-dose anxiety indication survives in labels but not in guidelines.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "High-potency piperazine phenothiazine: same family as fluphenazine.",
    "Dosing: psychosis 10–20 mg/day; motor profile mirrors haloperidol.",
    "Common Indian combination: trifluoperazine + trihexyphenidyl (benztropine-equivalent).",
    "Class mechanism: D2 receptor blockade; efficacy equivalent across typicals; adverse effects differ by potency.",
    "Potency spectrum: chlorpromazine (low; sedation/hypotension) → haloperidol (high; EPS/prolactin).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: schizophrenia with psychotic manifestations",
      presentation: "A patient presenting with schizophrenia: psychotic manifestations, started on Trifluoperazine.",
      history: "A adult patient presents with a schizophrenia: psychotic manifestations picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with schizophrenia: psychotic manifestations; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Schizophrenia: psychotic manifestations. Differentials are considered and excluded clinically.",
      rationale: "Trifluoperazine is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Typical Antipsychotic) with strong evidence in this condition.",
      management: "Started at 2–5 mg twice daily, titrated to 10–20 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Trifluoperazine takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Typical Antipsychotic comparison: choosing within the class",
      primaryDrug: "Trifluoperazine",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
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
          primaryValue: "Indian formulary staple high-potency typical",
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
      description: "Trifluoperazine reaches peak plasma concentration and begins acting at its molecular target (D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      time: "Weeks 1–4 (Clinical effect of Trifluoperazine typically builds over 1–4 weeks at the target dose.)",
      title: "Therapeutic effect builds",
      description: "Clinical effect of Trifluoperazine typically builds over 1–4 weeks at the target dose. is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Trifluoperazine is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Trifluoperazine take to work?",
      answer: "Clinical effect of Trifluoperazine typically builds over 1–4 weeks at the target dose.",
    },
    {
      question: "What are the most common side effects of Trifluoperazine?",
      answer: "The most frequently reported effects are: Extrapyramidal symptoms (parkinsonism), Akathisia, Hyperprolactinaemia, Sedation. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Trifluoperazine suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Trifluoperazine habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Trifluoperazine exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Trifluoperazine during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Trifluoperazine may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), trifluoperazine monograph, p. 128",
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
        source: "FDA Prescribing Information for Stelazine (Trifluoperazine)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for trifluoperazine — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Trifluoperazine",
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
    {
      name: "Generalised anxiety (non-psychotic) — short-term",
      relationship: "primary",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Trifluoperazine",
      type: "drug",
      href: "/drugs/trifluoperazine",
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
      label: "D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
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
      label: "Generalised anxiety (non-psychotic): short-term",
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
      label: "Patient Guide. Trifluoperazine",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "A high-potency piperazine phenothiazine: haloperidol-class motor discipline in an Indian formulary staple.",
    summary: "Trifluoperazine is a prescription medicine used to treat schizophrenia: psychotic manifestations. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Trifluoperazine is a strong older antipsychotic similar to haloperidol. It is widely used in India because it is effective and very inexpensive. Stiffness or restlessness are its main side effects, and doctors often pair it with a second medicine that prevents those effects.",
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
  highYieldLevel: "high",
  drugFamilyNav: {
    familyName: "Typical Antipsychotics",
    members: [
      {
        name: "Trifluoperazine",
        slug: "trifluoperazine",
        relationship: "This guide",
        distinguishing: "Indian formulary staple high-potency typical",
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
        name: "Cyamemazine",
        slug: "cyamemazine",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "French-market anxiolytic phenothiazine curiosity",
      },
      {
        name: "Flupenthixol",
        slug: "flupenthixol",
        relationship: "Same class (Typical Antipsychotic)",
        distinguishing: "The activating thioxanthene with 2–4-weekly depot (Europe/India)",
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
      question: "Which molecular target does Trifluoperazine primarily act on?",
      options: [
        "D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Trifluoperazine acts primarily at D2 (high-potency antagonist); moderate 5-HT2A; minimal H1/M1/alpha-1. High-potency piperazine phenothiazine — selective D2 antagonism with minimal off-target binding.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Trifluoperazine?",
      options: ["Extrapyramidal symptoms (parkinsonism)", "Akathisia", "Hyperprolactinaemia", "Sedation"],
      correctIndex: 0,
      explanation: "Extrapyramidal symptoms (parkinsonism) — Rigidity, bradykinesia, tremor — dose-dependent D2 signature.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Trifluoperazine for psychosis?",
      options: ["10–20 mg/day", "40 mg/day", "10–20 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For psychosis: start 2–5 mg twice daily, target 10–20 mg/day, maximum 40 mg/day. Titrate by 5 mg every few days",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tap-tri-01",
      question: "Tripathi grades alpha-adrenergic blockade of neuroleptics as: CPZ = triflupromazine = thioridazine > clozapine > fluphenazine > haloperidol > trifluoperazine > pimozide. The practical reading of this grading is:",
      options: [
        "Higher-potency compounds produce less alpha blockade and therefore less orthostatic hypotension",
        "Higher-potency compounds produce more orthostatic hypotension",
        "All neuroleptics produce identical hypotension",
        "Alpha blockade strength parallels antipsychotic efficacy"
      ],
      correctIndex: 0,
      explanation: "The grading runs from low-potency agents (strong alpha blockade, prominent postural hypotension and inhibited ejaculation) down to high-potency trifluoperazine and pimozide (least alpha blockade) - more potent compounds have lesser alpha-blocking activity. Alpha blockade is a side-effect axis, not the antipsychotic mechanism, which is mesolimbic D2 blockade; so option D is the classic wrong inference.",
      afterSectionId: "mechanism",
    },
    {
      id: "tap-tri-02",
      question: "A 60-year-old man with schizophrenia on trifluoperazine develops bradykinesia, rigidity and a pill-rolling tremor. His neurologist proposes levodopa-carbidopa. Why is this proposal wrong?",
      options: [
        "Neuroleptic parkinsonism is irreversible, so no drug can help",
        "Levodopa cannot act because D2 receptors are blocked - antimuscarinics (benztropine/trihexyphenidyl) or dose reduction are the answer",
        "Levodopa is correct but must be given parenterally",
        "The dose of trifluoperazine should be doubled to override the parkinsonism"
      ],
      correctIndex: 1,
      explanation: "Antipsychotic parkinsonism is iatrogenic D2 blockade in the striatum, so levodopa's dopamine simply cannot express its effect - Katzung states levodopa should never be used in these patients. Treatment is dose reduction, switching, or antimuscarinic antiparkinsonism drugs (rarely amantadine), with a trial of withdrawing the antiparkinsonism drug every 3-4 months. Neuroleptic parkinsonism is often self-limiting, so option A is also false.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-tri-03",
      question: "A 34-year-old man with schizophrenia is socially withdrawn, apathetic and blunted, with little agitation or aggression. Following Tripathi's symptom-guided selection, the fitting typical antipsychotics are:",
      options: [
        "Chlorpromazine",
        "Thioridazine",
        "Trifluoperazine or fluphenazine",
        "Triflupromazine"
      ],
      correctIndex: 2,
      explanation: "Tripathi's target-symptom list: withdrawn and apathetic patients point to the high-potency piperazine phenothiazines trifluoperazine and fluphenazine, whereas agitated, combative or violent patients suit the sedating low-potency agents chlorpromazine and thioridazine. This target-symptom-to-drug matching is a standard NEET PG/INI-CET framing of the older antipsychotics.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-tri-04",
      question: "Some Indian PPI combination brands (e.g., STELABID, GASTABID) pair omeprazole with a 1 mg dose of which typical antipsychotic, exploiting its antianxiety action in functional GI complaints?",
      options: [
        "Haloperidol",
        "Fluphenazine",
        "Thioridazine",
        "Trifluoperazine"
      ],
      correctIndex: 3,
      explanation: "Tripathi's omeprazole section lists Indian fixed-dose combinations containing 1 mg trifluoperazine - a trace dose reflecting the piperazine phenothiazine's anxiolytic action (its full antipsychotic range is 5-60 mg/day). None of the other typicals named appear in such gastro-oesophageal combinations.",
      afterSectionId: "top",
    },
    {
      id: "tap-tri-05",
      question: "A 45-year-old man becomes slow, quiet and 'depressed-looking' two weeks after his trifluoperazine dose was increased; he denies low mood and his psychotic symptoms are unchanged. The best explanation is:",
      options: [
        "A true depressive episode needing an antidepressant",
        "Drug-induced akinesia (pseudodepression) that responds to cautious antiparkinsonism treatment or dose reduction",
        "Tardive dyskinesia manifesting as depression",
        "Cholestatic jaundice from the phenothiazine"
      ],
      correctIndex: 1,
      explanation: "Katzung: a pseudodepression due to drug-induced akinesia usually responds to cautious treatment with antiparkinsonism drugs, and other pseudodepressions reflect more dose than a partially remitted patient needs - so decrease the dose. Tardive dyskinesia is a movement disorder with no depressive picture, and jaundice presents with hepatic symptoms, not psychomotor slowing.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-tri-06",
      question: "A 50-year-old on trifluoperazine (plus an SSRI) presents with fever 39.8 degrees C, lead-pipe rigidity, hyporeflexia and CK 1800 U/L. A second patient on the SSRI alone shows clonus, hyperreflexia and myoclonus. The discriminator between the two syndromes is:",
      options: [
        "Fever, because serotonin syndrome never causes fever",
        "Mydriasis, because only NMS dilates the pupils",
        "Neuromuscular pattern: lead-pipe rigidity with hyporeflexia and CK rise = NMS; clonus with hyperreflexia and myoclonus = serotonin syndrome",
        "The two syndromes cannot be separated clinically"
      ],
      correctIndex: 2,
      explanation: "NMS is a severe extrapyramidal syndrome of D2 blockade: lead-pipe rigidity, hyporeflexia, hyperthermia and elevated muscle-type CK; serotonin syndrome is serotonergic excess with clonus, hyperreflexia, myoclonus and GI symptoms. Fever occurs in BOTH syndromes, so it cannot discriminate (option A is the classic trap), and the syndromes are reliably separable at the bedside by the neuromuscular examination.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tap-tri-07",
      question: "Among the following phenothiazines, which has the LOWEST propensity to lower the seizure threshold?",
      options: [
        "Chlorpromazine",
        "Triflupromazine",
        "Thioridazine",
        "Trifluoperazine"
      ],
      correctIndex: 3,
      explanation: "Tripathi: chlorpromazine lowers the seizure threshold and can precipitate fits in untreated epileptics, whereas the piperazine side-chain compounds (trifluoperazine, fluphenazine) have a much lower propensity - part of their minimal autonomic and CNS-depressant profile. Chlorpromazine and triflupromazine are aliphatic and thioridazine is piperidine, so all three distractors are low-potency, seizure-threshold-lowering agents.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tap-tri-08",
      question: "Tripathi's anticholinergic grading of neuroleptics runs: thioridazine > CPZ > triflupromazine > trifluoperazine = haloperidol. A patient with prostatic enlargement prone to urinary retention should therefore avoid:",
      options: [
        "Thioridazine",
        "Trifluoperazine",
        "Haloperidol",
        "Pimozide"
      ],
      correctIndex: 0,
      explanation: "Thioridazine tops the anticholinergic list with marked central anticholinergic action (its EPS incidence is correspondingly the lowest), making it the worst choice in urinary retention, glaucoma, constipation or dementia-related delirium. Trifluoperazine and haloperidol sit at the weak-anticholinergic end, and pimozide has little alpha or cholinergic blockade at all.",
      afterSectionId: "mechanism",
    },
    {
      id: "ds-trifluoperazine-01",
      question: "Trifluoperazine is a high-potency piperazine phenothiazine. Which profile fits it best?",
      options: [
        "Potent antipsychotic with prominent extrapyramidal effects and comparatively little sedation",
        "Heavily sedating with marked weight gain",
        "Low extrapyramidal risk but strong anticholinergic effects",
        "Selective D2 partial agonist"
      ],
      correctIndex: 0,
      explanation: "As a high-potency piperazine phenothiazine, trifluoperazine is effective at low milligram doses and produces frequent extrapyramidal effects, while sedation, anticholinergic burden and weight gain are relatively modest. The piperazine side-chain is the structural feature associated with high D2 potency and heavy EPS.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Trifluoperazine in two sentences.",
      answer: "High-potency piperazine phenothiazine: selective D2 antagonism with minimal off-target binding. Net effect: D2 antagonism across mesolimbic (antipsychotic), nigrostriatal (EPS), and tuberoinfundibular (prolactin) pathways; high potency: small doses, EPS-prone, minimal sedation/hypotension.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Trifluoperazine.",
      answer: "Schizophrenia (psychotic manifestations, Generalised anxiety (non-psychotic)) short-term. (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Trifluoperazine and how you would manage it.",
      answer: "Neuroleptic malignant syndrome: Rigidity, hyperthermia, autonomic instability, raised creatine kinase, altered consciousness; the class medical emergency. Management: Stop immediately; ICU supportive care; dantrolene or bromocriptine.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Trifluoperazine require?",
      answer: "Weight and BMI (Baseline, then periodically); AIMS examination (Baseline, then every 6 months); EPS screen (parkinsonism, akathisia, dystonia) (Every review in the first 2 months); Blood pressure (orthostatic) (Baseline and during titration)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Trifluoperazine that separates safe prescribers from unsafe ones.",
      answer: "In Indian practice, trifluoperazine + trihexyphenidyl is the classic budget antipsychotic pair. Treat the EPS you expect.",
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
      checkpoint: "You now know what Trifluoperazine is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Trifluoperazine works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Trifluoperazine safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Trifluoperazine.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Trifluoperazine with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Trifluoperazine.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Clinical effect of Trifluoperazine typically builds over 1–4 weeks at the target dose.",
    ],
    ifItWorks: [
      "Continue Trifluoperazine at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Trifluoperazine (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Trifluoperazine follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        indication: "Psychosis",
        starting: "2–5 mg twice daily",
        titration: "Titrate by 5 mg every few days",
        target: "10–20 mg/day",
        max: "40 mg/day",
      },
      {
        indication: "Anxiety (historical/short-term)",
        starting: "1 mg twice daily",
        titration: "1–2 mg increments",
        target: "1–4 mg/day",
        max: "6 mg/day",
      },
    ],
    dosageForms: ["Tablets 1, 2, 5, 10 mg", "Syrup", "Injection 2 mg/mL (India)"],
    dosingTips: [
      "Pair with anticholinergic prophylaxis above 10 mg/day.",
      "Reassess the need for the anticholinergic at every visit.",
    ],
    overdose: [
      "Overdose with Trifluoperazine is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Trifluoperazine is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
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
      "Very low cost; wide Indian availability.",
      "No weight gain; no hypotension.",
      "Effective at modest doses.",
    ],
    potentialDisadvantages: [
      "Haloperidol-class EPS/prolactin burden.",
      "Depot unavailable in many markets.",
      "Anticholinergic co-prescription often reflexive.",
    ],
    primaryTargetSymptoms: ["Positive psychotic symptoms"],
    pearls: [
      "In Indian practice, trifluoperazine + trihexyphenidyl is the classic budget antipsychotic pair. Treat the EPS you expect.",
      "Haloperidol-class motor profile; anticholinergic co-prescription is near-reflexive at > 10 mg.",
      "The historic low-dose anxiety indication survives in labels but not in guidelines.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
