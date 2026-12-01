import type { Drug } from "../types";

/**
 * Benztropine — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), benztropine monograph (book p. 13)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const benztropine: Drug = {
  /* ---- Identity ---- */
  slug: "benztropine",
  genericName: "Benztropine",
  brandNames: ["Cogentin", "Benztrop (India)"],
  drugClass: "anticholinergic",
  drugClassLabel: "Anticholinergic",
  drugClassFullName: "Anticholinergic Antiparkinsonian Agent",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Specialised Agents", "Anticholinergics", "Benztropine"],
  /* ---- Hero / summary ---- */
  tagline: "The EPS antidote: anticholinergic blockade of the striatum to undo dopamine-blockade side effects.",
  summary: "Benztropine is the anticholinergic (antimuscarinic) antiparkinsonian agent that treats antipsychotic-induced extrapyramidal symptoms: it restores the striatal dopamine-acetylcholine balance that D2 blockade disturbs, relieving dystonia, parkinsonism, and (partially) akathisia. Its own adverse-effect currency is the anticholinergic burden (dry mouth, blurred vision, constipation, urinary retention, memory effects) which is why it is dosed low, tapered early, and avoided in the elderly.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Benztropine, from its molecular target (Striatal muscarinic (M1) receptors (antagonist)) to clinical effect.",
    "List the FDA-approved and off-label uses of Benztropine.",
    "Predict the common and serious side effects of Benztropine from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Benztropine.",
    "Compare Benztropine with other anticholinergics and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Benztropine blocks striatal muscarinic receptors, releasing the cholinergic overdrive that D2 blockade creates, restoring the dopamine-acetylcholine equilibrium of the basal ganglia.",
    molecularTarget: "Striatal muscarinic (M1) receptors (antagonist)",
    effect: "Target engagement producing the described clinical effect.",
    steps: [
      "Benztropine blocks striatal muscarinic receptors, releasing the cholinergic overdrive that D2 blockade creates, restoring the dopamine-acetylcholine equilibrium of the basal ganglia.",
      "The target engagement translates into the clinical effect.",
      "Practical use follows the half-life and formulation.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life About 4-8 hours (sometimes dosed bd). See mechanism and prescriber sections.",
    halfLife: "About 4-8 hours (sometimes dosed bd).",
    metabolism: "Hepatic.",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Benztropine",
        sublabel: "Anticholinergic",
        variant: "inhibit",
      },
      {
        id: "m1",
        label: "Muscarinic (M1) receptors",
        sublabel: "Striatal ACh–DA balance",
        variant: "target",
      },
      {
        id: "balance",
        label: "ACh–DA balance restored",
        sublabel: "Dopamine inhibition of striatum released",
        variant: "process",
      },
      {
        id: "effect",
        label: "EPS / dystonia relieved",
        sublabel: "Motor control restored",
        variant: "output",
      },
    ],
    edges: [
      {
        from: "drug",
        to: "m1",
        label: "blocks",
        type: "inhibit",
      },
      {
        from: "m1",
        to: "balance",
        label: "rebalances",
      },
      {
        from: "balance",
        to: "effect",
        label: "relieves",
      },
    ],
    caption: "Antipsychotics block dopamine; anticholinergics block the cholinergic counterbalance, restoring the striatal equilibrium that drug-induced parkinsonism disturbs.",
  },
  /* ---- Neuroscience mapping ---- */
  neurotransmitters: ["Acetylcholine (ACh)", "Dopamine (DA)"],
  receptors: [
    "Striatal muscarinic M1 receptors (antagonist)",
  ],
  brainRegionIds: ["substantia-nigra", "prefrontal-cortex"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Drug-induced extrapyramidal symptoms (parkinsonism, dystonia)",
      status: "fda-approved",
      description: "The classic indication: acute and subacute EPS from antipsychotics.",
    },
    {
      name: "Acute dystonic reactions (adjunct to/alternative to diphenhydramine)",
      status: "guideline",
      description: "IM/IV benztropine reverses dystonia in minutes.",
    },
    {
      name: "Parkinson's disease (adjunct, historic)",
      status: "fda-approved",
      description: "Superseded by modern antiparkinsonian therapy.",
    },
    {
      name: "Akathisia (partial benefit)",
      status: "off-label",
      description: "Less effective than for parkinsonism/dystonia; beta-blockers preferred.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Benztropine must not be used in this situation (see Prescriber's Guide: Do Not Use).",
    },
  ],
  blackBoxWarnings: [],
  /* ---- Side effects ---- */
  commonSideEffects: [
    {
      name: "Dry mouth and blurred vision",
      frequency: "very-common",
      severity: "mild",
      description: "Anticholinergic effects.",
      management: "Sips; ocular review in glaucoma-susceptible.",
    },
    {
      name: "Constipation",
      frequency: "very-common",
      severity: "moderate",
      description: "Anticholinergic bowel slowing: additive with antipsychotics.",
      management: "Bowel regimen; hydration.",
    },
    {
      name: "Urinary retention (men with prostatism)",
      frequency: "common",
      severity: "moderate",
      description: "Anticholinergic bladder effect.",
      management: "Caution in prostatic hypertrophy.",
    },
    {
      name: "Sedation and memory difficulty",
      frequency: "common",
      severity: "moderate",
      description: "Central anticholinergic effects.",
      management: "Dose minimisation; avoid in elderly.",
    },
    {
      name: "Tachycardia",
      frequency: "common",
      severity: "mild",
      description: "Anticholinergic cardiac effect.",
      management: "Pulse awareness.",
    },
  ],
  seriousSideEffects: [
    {
      name: "Anticholinergic delirium (elderly, high dose)",
      frequency: "uncommon",
      severity: "severe",
      description: "Confusion, agitation: the classic antipsychotic-plus-anticholinergic geriatric trap.",
      management: "Avoid in elderly; taper early.",
    },
    {
      name: "Ileus (with other anticholinergics)",
      frequency: "rare",
      severity: "life-threatening",
      description: "Cumulative anticholinergic bowel paralysis.",
      management: "Bowel monitoring; minimise total burden.",
    },
    {
      name: "Angle-closure glaucoma precipitation",
      frequency: "rare",
      severity: "severe",
      description: "Pupil dilation closes narrow angles.",
      management: "Avoid in narrow-angle glaucoma; ophthalmic history.",
    },
    {
      name: "Tardive dyskinesia masking",
      frequency: "uncommon",
      severity: "moderate",
      description: "Anticholinergics can mask emerging TD: the AIMS argument for early taper.",
      management: "AIMS before and during; taper when EPS settles.",
    },
    {
      name: "Worsening of psychosis (high dose)",
      frequency: "uncommon",
      severity: "moderate",
      description: "Anticholinergic dopaminergic compensation can aggravate psychosis.",
      management: "Dose review.",
    },
  ],
  /* ---- Safety / monitoring ---- */
  monitoring: [
    {
      parameter: "AIMS before and during",
      frequency: "Baseline and periodically",
      rationale: "The TD-masking argument for taper windows.",
    },
    {
      parameter: "Bowel and bladder function",
      frequency: "At review",
      rationale: "Anticholinergic surveillance.",
    },
    {
      parameter: "Cognition (elderly)",
      frequency: "At review",
      rationale: "The delirium trade-off.",
    },
  ],
  interactions: [
    {
      drug: "Other anticholinergics (bladder drugs, TCAs, diphenhydramine, some antihistamines)",
      severity: "major",
      mechanism: "Cumulative anticholinergic burden: delirium, ileus.",
      action: "Audit; minimise total.",
    },
    {
      drug: "Haloperidol and high-potency antipsychotics",
      severity: "moderate",
      mechanism: "The therapeutic pairing, but additive memory/bowel burden.",
      action: "Lowest effective dose; taper plan.",
    },
    {
      drug: "Alcohol and CNS depressants",
      severity: "moderate",
      mechanism: "Additive sedation.",
      action: "Counsel.",
    },
  ],
  pregnancy: {
    legacyCategory: "C",
    summary: "Limited data; use only for clear EPS need at the lowest dose.",
    lactation: "Excreted in milk: infant anticholinergic effects possible; caution.",
  },
  renalAdjustment: "Standard caution; some retention of metabolites in renal impairment.",
  hepaticAdjustment: "Standard caution.",
  /* ---- Education ---- */
  patientExplanation: "Benztropine treats the stiffness, tremor, and muscle spasms that antipsychotic medicines can cause: it rebalances two brain chemicals (dopamine and acetylcholine) whose equilibrium those medicines disturb. Its own effects are dry mouth, constipation, and blurred vision, so it is used at the lowest effective dose and tapered once the stiffness settles.",
  patientEducationPoints: [
    "Take it exactly as prescribed, at the same time each day.",
    "Do not stop suddenly; discuss any change with your doctor first.",
    "Report persistent or worrying side effects early.",
    "Benefit from Benztropine builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The balance logic: antipsychotics block dopamine; benztropine blocks acetylcholine, restoring the seesaw the basal ganglia sit on.",
    "Prescribe with an exit plan: EPS usually settles as tolerance develops; taper benztropine within weeks-months, not never.",
    "The reflexive pairing mistake: routine benztropine with every antipsychotic prescription adds anticholinergic burden without benefit for patients without EPS.",
    "The TD masking argument: chronic anticholinergics can hide emerging tardive dyskinesia; taper to see the true motor picture.",
    "The elderly receive the worst trade: EPS relief at the price of delirium and urinary retention; avoid where possible.",
    "IV/IM benztropine (with diphenhydramine as the alternative) ends an acute dystonia in minutes: the emergency pairing of record.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Benztropine: Benztropine blocks striatal muscarinic receptors, releasing the cholinergic overdrive that D2 blockade creates, restoring the dopamine-acetylcholine equilibrium of the basal ganglia.",
        "Uses of Benztropine: Drug-induced extrapyramidal symptoms (parkinsonism, dystonia); Acute dystonic reactions (adjunct to/alternative to diphenhydramine); Parkinson's disease (adjunct, historic); Akathisia (partial benefit)",
        "Mechanism: striatal MUSCARINIC antagonist; restores the dopamine-acetylcholine balance D2 blockade disturbs.",
        "Indication: antipsychotic-induced EPS (parkinsonism, dystonia); IV/IM for acute dystonia.",
      ],
      practical: [
        "Prescribe Benztropine for drug-induced extrapyramidal symptoms (parkinsonism, dystonia) with dose, timing, and duration.",
        "Outline the monitoring plan: AIMS before and during (Baseline and periodically); Bowel and bladder function (At review); Cognition (elderly) (At review)",
      ],
      longAnswer: [
        "Benztropine: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Mechanism: striatal MUSCARINIC antagonist; restores the dopamine-acetylcholine balance D2 blockade disturbs.",
        "Indication: antipsychotic-induced EPS (parkinsonism, dystonia); IV/IM for acute dystonia.",
      ],
    },
    neetPg: {
      highYield: [
        "Mechanism: striatal MUSCARINIC antagonist; restores the dopamine-acetylcholine balance D2 blockade disturbs.",
        "Indication: antipsychotic-induced EPS (parkinsonism, dystonia); IV/IM for acute dystonia.",
        "Anticholinergic burden: dry mouth, constipation, urinary retention, memory effects, delirium in elderly.",
        "Taper early: chronic use masks tardive dyskinesia and adds burden.",
        "Contraindicated in narrow-angle glaucoma; caution with prostatism.",
        "The classic Indian pairing: trifluoperazine/trihexyphenidyl; benztropine's cousin as the routine partner.",
      ],
      pyqConcepts: [
        "Mechanism/target of Benztropine",
        "Key adverse effect: Anticholinergic delirium (elderly, high dose)",
        "Dosing and titration of Benztropine",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Benztropine develops anticholinergic delirium (elderly, high dose): next best step?",
        "When to choose Benztropine over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: Striatal muscarinic (M1) receptors (antagonist)",
        "Most common side effects: Dry mouth and blurred vision, Constipation, Urinary retention (men with prostatism)",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The balance logic: antipsychotics block dopamine; benztropine blocks acetylcholine, restoring the seesaw the basal ganglia sit on.",
        "Prescribe with an exit plan: EPS usually settles as tolerance develops; taper benztropine within weeks-months, not never.",
        "The reflexive pairing mistake: routine benztropine with every antipsychotic prescription adds anticholinergic burden without benefit for patients without EPS.",
        "The TD masking argument: chronic anticholinergics can hide emerging tardive dyskinesia; taper to see the true motor picture.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Mechanism: striatal MUSCARINIC antagonist; restores the dopamine-acetylcholine balance D2 blockade disturbs.",
    "Indication: antipsychotic-induced EPS (parkinsonism, dystonia); IV/IM for acute dystonia.",
    "Anticholinergic burden: dry mouth, constipation, urinary retention, memory effects, delirium in elderly.",
    "Taper early: chronic use masks tardive dyskinesia and adds burden.",
    "Contraindicated in narrow-angle glaucoma; caution with prostatism.",
    "The classic Indian pairing: trifluoperazine/trihexyphenidyl; benztropine's cousin as the routine partner.",
    "Akathisia responds less well: propranolol preferred.",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: drug-induced extrapyramidal symptoms (parkinsonism, dystonia)",
      presentation: "A patient presenting with drug-induced extrapyramidal symptoms (parkinsonism, dystonia), started on Benztropine.",
      history: "A adult patient presents with a drug-induced extrapyramidal symptoms (parkinsonism, dystonia) picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with drug-induced extrapyramidal symptoms (parkinsonism, dystonia); physical examination and baseline investigations are unremarkable.",
      diagnosis: "Drug-induced extrapyramidal symptoms (parkinsonism, dystonia). Differentials are considered and excluded clinically.",
      rationale: "Benztropine is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (Anticholinergic) with strong evidence in this condition.",
      management: "Started at 0.5-1 mg twice daily, titrated to 1-2 mg bd (2-4 mg/day) with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Benztropine takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Anticholinergic comparison: choosing within the class",
      primaryDrug: "Benztropine",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "Striatal muscarinic (M1) receptors (antagonist)",
          comparisons: [
            {
              drug: "Trihexyphenidyl",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "About 4-8 hours (sometimes dosed bd).",
          comparisons: [
            {
              drug: "Trihexyphenidyl",
              value: "—",
            },
          ],
        },
        {
          attribute: "Weight gain",
          primaryValue: "Weight neutral.",
          comparisons: [
            {
              drug: "Trihexyphenidyl",
              value: "Weight neutral.",
            },
          ],
        },
        {
          attribute: "Sedation",
          primaryValue: "Agent-specific.",
          comparisons: [
            {
              drug: "Trihexyphenidyl",
              value: "Agent-specific.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "The EPS antidote: anticholinergic striatal rebalancing",
          comparisons: [
            {
              drug: "Trihexyphenidyl",
              value: "The Indian classic: anticholinergic EPS cover for typical antipsychotics",
            },
          ],
        },
      ],
      takeaway: "All anticholinergics share a core mechanism, but they differ in half-life, weight gain, sedation, and drug interactions. Choice within the class is driven by patient profile: comorbidity, age, other medications, and which side effects the patient can least afford.",
    },
  ],
  /* ---- Timeline ---- */
  timeline: [
    {
      id: "t1",
      time: "Hours",
      title: "Drug reaches the brain",
      description: "Benztropine reaches peak plasma concentration and begins acting at its molecular target (Striatal muscarinic (M1) receptors (antagonist)). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
      phase: "onset",
    },
    {
      id: "t2",
      time: "Days 1–7",
      title: "Early adaptation",
      description: "Side effects are usually most noticeable in the first week (dry mouth and blurred vision, constipation, urinary retention (men with prostatism)). Many settle as the body adapts.",
      phase: "onset",
    },
    {
      id: "t3",
      time: "Weeks 1–4 (EPS relief within hours (oral); minutes (IV/IM dystonia).)",
      title: "Therapeutic effect builds",
      description: "EPS relief within hours (oral); minutes (IV/IM dystonia). is the typical window for the main therapeutic effect to become apparent. Review at 2 and 4 weeks to assess response and tolerability.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Benztropine is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Benztropine take to work?",
      answer: "EPS relief within hours (oral); minutes (IV/IM dystonia).",
    },
    {
      question: "What are the most common side effects of Benztropine?",
      answer: "The most frequently reported effects are: Dry mouth and blurred vision, Constipation, Urinary retention (men with prostatism), Sedation and memory difficulty, Tachycardia. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Benztropine suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Benztropine habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Benztropine exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Benztropine during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Benztropine may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
    },
  ],
  /* ---- References & related ---- */
  references: {
    guidelines: [
      {
        source: "AAN Antipsychotic-Induced EPS Guidance",
      },
    ],
    textbooks: [
      {
        source: "Stahl's Essential Psychopharmacology: The Prescriber's Guide",
        section: "6th ed. (2017), benztropine monograph, p. 13",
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
        source: "FDA Prescribing Information for Cogentin (Benztropine)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for benztropine — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Benztropine",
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
      name: "Trihexyphenidyl",
      slug: "trihexyphenidyl",
      drugClass: "Anticholinergic",
      relationship: "Same class (Anticholinergic)",
    },
  ],
  relatedConditions: [
    {
      name: "Drug-induced extrapyramidal symptoms (parkinsonism, dystonia)",
      relationship: "primary",
    },
    {
      name: "Acute dystonic reactions (adjunct to/alternative to diphenhydramine)",
      relationship: "alternative",
    },
    {
      name: "Parkinson's disease (adjunct, historic)",
      relationship: "primary",
    },
    {
      name: "Akathisia (partial benefit)",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Benztropine",
      type: "drug",
      href: "/drugs/benztropine",
      note: "The drug you're reading about",
    },
    {
      label: "Anticholinergic",
      type: "class",
      href: "#mechanism",
      note: "Anticholinergic Antiparkinsonian Agent",
    },
    {
      label: "Acetylcholine (ACh)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "Dopamine (DA)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "Striatal muscarinic (M1) receptors (antagonist)",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Drug-induced extrapyramidal symptoms (parkinsonism, dystonia)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Acute dystonic reactions (adjunct to/alternative to diphenhydramine)",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
    },
    {
      label: "Parkinson's disease (adjunct, historic)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Anticholinergic delirium (elderly, high dose)",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Ileus (with other anticholinergics)",
      type: "side-effect",
      href: "#side-effects",
      note: "Important safety issue",
    },
    {
      label: "Dry mouth and blurred vision",
      type: "side-effect",
      href: "#side-effects",
      note: "Most common side effect",
    },
    {
      label: "Patient Guide. Benztropine",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The EPS antidote: anticholinergic blockade of the striatum to undo dopamine-blockade side effects.",
    summary: "Benztropine is a prescription medicine used to treat drug-induced extrapyramidal symptoms (parkinsonism, dystonia). It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
    mechanism: "Benztropine treats the stiffness, tremor, and muscle spasms that antipsychotic medicines can cause: it rebalances two brain chemicals (dopamine and acetylcholine) whose equilibrium those medicines disturb. Its own effects are dry mouth, constipation, and blurred vision, so it is used at the lowest effective dose and tapered once the stiffness settles.",
    sideEffects: "The most common side effects are: dry mouth and blurred vision, constipation, urinary retention (men with prostatism), sedation and memory difficulty, tachycardia. These usually appear early and many settle with time. Serious effects are uncommon but important to know: Anticholinergic delirium (elderly, high dose) and Ileus (with other anticholinergics). Contact your doctor urgently if you experience these. Tell your doctor about any effect that persists or worries you: there is almost always a solution.",
    monitoring: "Your doctor will monitor: aims before and during (baseline and periodically); bowel and bladder function (at review); cognition (elderly) (at review). Keep every appointment: these checks are how the treatment stays safe.",
    contraindications: "Do not take this medicine if: you have a known allergy to it. Always share your full medical history and medicine list with your doctor.",
    interactions: "Tell your doctor and pharmacist about everything you take, including over-the-counter and herbal products. Common interacting agents include: Other anticholinergics (bladder drugs, TCAs, diphenhydramine, some antihistamines), Haloperidol and high-potency antipsychotics, Alcohol and CNS depressants. Avoid alcohol unless your doctor says it is safe.",
  },
  /* ---- India-first extensions ---- */
  indianPractice: {
    prescriptionStatus: "Schedule H",
    brands: [
      {
        name: "Benztrop / Pacitane-adjacent",
        manufacturer: "various",
        strengths: "1, 2 mg",
      },
      {
        name: "Benztropine generic",
        manufacturer: "limited",
        strengths: "1, 2 mg",
      },
    ],
    typicalDoses: "1 mg bd (EPS); 1-2 mg IM/IV (dystonia).",
    prescribingScenarios: [
      "Emergency dystonia reversal nationwide.",
      "EPS management with high-potency typicals: the classic pairing.",
    ],
    availability: {
      governmentHospitals: true,
      privatePharmacies: true,
      urban: true,
      rural: true,
    },
    costCategory: "low",
    costNote: "Cost varies by manufacturer and region.",
    monitoring: "AIMS baseline; bowel/bladder review.",
    patientCounselling: [
      "Dry mouth and constipation expected: manage, don't endure.",
      "The dose comes down once stiffness settles.",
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
  highYieldLevel: "high",
  drugFamilyNav: {
    familyName: "Anticholinergics",
    members: [
      {
        name: "Benztropine",
        slug: "benztropine",
        relationship: "This guide",
        distinguishing: "The EPS antidote: anticholinergic striatal rebalancing",
      },
      {
        name: "Trihexyphenidyl",
        slug: "trihexyphenidyl",
        relationship: "Same class (Anticholinergic)",
        distinguishing: "The Indian classic: anticholinergic EPS cover for typical antipsychotics",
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
      question: "Which molecular target does Benztropine primarily act on?",
      options: [
        "Striatal muscarinic (M1) receptors (antagonist)",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Benztropine acts primarily at Striatal muscarinic (M1) receptors (antagonist). Benztropine blocks striatal muscarinic receptors, releasing the cholinergic overdrive that D2 blockade creates — restoring the dopamine-acetylcholine equilibrium of the basal ganglia.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Benztropine?",
      options: ["Dry mouth and blurred vision", "Constipation", "Urinary retention (men with prostatism)", "Sedation and memory difficulty"],
      correctIndex: 0,
      explanation: "Dry mouth and blurred vision — Anticholinergic effects.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Benztropine for drug-induced parkinsonism?",
      options: ["1-2 mg bd (2-4 mg/day)", "6 mg/day", "1-2 mg bd (2-4 mg/day) (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For drug-induced parkinsonism: start 0.5-1 mg twice daily, target 1-2 mg bd (2-4 mg/day), maximum 6 mg/day. Titrate to effect; taper and attempt withdrawal once EPS settles",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "adj-bnz-01",
      question: "Benztropine improves antipsychotic-induced extrapyramidal symptoms by:",
      options: [
        "Central muscarinic receptor blockade in the striatum, partially restoring the dopamine-acetylcholine balance that D2 blockade disrupted",
        "Direct dopamine D2 receptor stimulation in the nigrostriatal pathway",
        "Irreversible inhibition of monoamine oxidase-B, raising striatal dopamine",
        "Blockade of 5-HT2A receptors, which is itself the main antipsychotic action sought"
      ],
      correctIndex: 0,
      explanation: "Antipsychotic D2 blockade tips the striatum toward cholinergic dominance; benztropine, a centrally acting antimuscarinic, rebalances it — Katzung lists it among the antimuscarinic antiparkinsonism drugs (2 mg IV in acute dystonia; 1-6 mg/day usual range). D2 stimulation would counter the antipsychotic itself, MAO-B inhibition is selegiline's pharmacology, and 5-HT2A blockade is the antipsychotic mechanism, not the EPS remedy.",
      afterSectionId: "mechanism",
    },
    {
      id: "adj-bnz-02",
      question: "Five days after starting haloperidol, a 22-year-old man develops sustained torticollis and upward eye deviation (oculogyric crisis) that frightens him. The fastest correct treatment is:",
      options: [
        "Extra haloperidol to deepen D2 blockade and stop the dystonia",
        "Parenteral benztropine (or promethazine/diphenhydramine) — IM or IV antimuscarinic, typically relieving the dystonia within minutes",
        "Oral trihexyphenidyl 10 mg with review after a week",
        "IV flumazenil 1 mg to reset GABAergic tone"
      ],
      correctIndex: 1,
      explanation: "Katzung's teaching for acute dystonic reactions after the first few antipsychotic doses is a parenteral antimuscarinic — benztropine 2 mg IV, diphenhydramine 50 mg IV or biperiden IM — with relief in minutes. Slow oral dosing is too weak for the emergency, flumazenil is irrelevant, and more D2 blockade worsens the dystonia; afterwards, oral anticholinergic cover with dose review prevents recurrence.",
      afterSectionId: "quick-facts",
    },
    {
      id: "adj-bnz-03",
      question: "A 60-year-old woman on long-term trifluoperazine has orofacial choreiform movements (lip smacking, tongue rolling) present for months — tardive dyskinesia. A junior increases her benztropine to treat the movements. Why is this wrong?",
      options: [
        "Tardive dyskinesia is an acute dystonia variant, so parenteral benztropine is ideal",
        "Anticholinergics cure tardive dyskinesia by restoring a cholinergic deficit",
        "Anticholinergics do not treat tardive dyskinesia and can worsen it; the direction is VMAT2 inhibition (valbenazine, deutetrabenazine), antipsychotic dose reduction or atypical switch",
        "Benztropine is correct, but the dose must exceed 10 mg per day for tardive movements"
      ],
      correctIndex: 2,
      explanation: "This is the classic trap: the anticholinergic that rescues acute dystonia does not help tardive dyskinesia and can aggravate it (Katzung frames TD as a relative cholinergic deficiency with dopamine supersensitivity), so the direction is VMAT2 inhibition or antipsychotic adjustment. The parenteral-benztropine remedy is for EARLY EPS such as dystonia, not the late choreoathetosis — a favourite distractor pairing in NEET-PG and USMLE alike.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "adj-bnz-04",
      question: "A 74-year-old man on benztropine 4 mg per day for drug-induced parkinsonism develops confusion, a distended bladder and dry flushed skin; he also has early cataract with a shallow anterior chamber. The unifying diagnosis is:",
      options: [
        "Neuroleptic malignant syndrome, proven by the urinary retention",
        "Normal-pressure hydrocephalus, unrelated to the new drug",
        "A hyperthyroid crisis triggered by antipsychotic dose changes",
        "Central and peripheral anticholinergic toxicity from benztropine — confusion, urinary retention, dry skin and the risk of precipitating angle-closure glaucoma; reduce or stop and consider alternatives"
      ],
      correctIndex: 3,
      explanation: "Benztropine's central anticholinergic burden causes confusion and memory impairment in the elderly, and its peripheral muscarinic blockade produces urinary retention, dry skin and the danger of precipitating angle-closure glaucoma in predisposed eyes (KYP anchor). NMS presents with rigidity, fever and autonomic instability rather than this purely anticholinergic picture, and the other diagnoses ignore the temporal drug link.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "adj-bnz-05",
      question: "Which extrapyramidal situations are appropriate for benztropine?",
      options: [
        "Acute dystonic reactions (parenterally) and antipsychotic-induced parkinsonism (orally), including prophylaxis when a high-EPS antipsychotic is unavoidable; not tardive dyskinesia",
        "Tardive dyskinesia and akathisia, where it is the modern first-line agent",
        "Only neuroleptic malignant syndrome, as a muscle-relaxant substitute for dantrolene",
        "Only idiopathic Parkinson's disease, never the drug-induced forms"
      ],
      correctIndex: 0,
      explanation: "The EPS-treatment map places benztropine at acute dystonia (IM/IV) and drug-induced parkinsonism (oral, Katzung's 1-6 mg/day range), with prophylactic cover when high-EPS antipsychotics cannot be avoided; tardive dyskinesia needs VMAT2 inhibition and akathisia responds better to propranolol-type measures. NMS belongs to dantrolene-bromocriptine care, and excluding drug-induced parkinsonism inverts its main psychiatric use.",
      afterSectionId: "quick-facts",
    },
    {
      id: "adj-bnz-06",
      question: "In overdose, and in combination with tricyclic antidepressants, benztropine's main contribution is:",
      options: [
        "Direct hepatotoxicity with fulminant hepatic failure",
        "Additive anticholinergic toxicity — delirium, mydriasis, tachycardia, urinary retention and hyperthermia; Katzung explicitly lists benztropine among agents whose anticholinergic effects add to TCAs",
        "Additive QT prolongation culminating in torsades de pointes",
        "Selective serotonin toxicity through SERT inhibition"
      ],
      correctIndex: 1,
      explanation: "Katzung notes TCAs combined with agents sharing anticholinergic properties — benztropine, diphenhydramine — produce additive anticholinergic effects, and the antimuscarinic toxidrome (hot, dry, flushed, delirious, tachycardic, blocked bladder) defines the overdose picture. Torsades is thioridazine and ziprasidone territory, serotonin toxicity needs serotonergic activity benztropine lacks, and fulminant hepatic failure is not its signature.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "adj-bnz-07",
      question: "A patient's haloperidol has been replaced with an atypical and his drug-induced parkinsonism has fully resolved on benztropine 2 mg per day. The senior's advice is:",
      options: [
        "Double the benztropine dose for another year, then stop abruptly without review",
        "Switch to lifelong levodopa-carbidopa as the standard maintenance for drug-induced parkinsonism",
        "Attempt withdrawal of the antiparkinsonism drug every 3-4 months, since drug-induced parkinsonism is often self-limiting — rather than continuing anticholinergic cover indefinitely",
        "Continue benztropine for life, since drug-induced parkinsonism always becomes permanent"
      ],
      correctIndex: 2,
      explanation: "Katzung states parkinsonism may be self-limiting and recommends an attempt to withdraw antiparkinsonism drugs every 3-4 months — the antidote to indefinite anticholinergic burden in the elderly. Permanence is not the rule, escalate-then-abruptly-stop invites both toxicity and relapse, and levodopa should never be used in these patients because the blocked D2 receptor leaves it nothing to act on.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "adj-bnz-08",
      question: "In an Indian district hospital, IV benztropine is out of stock when a young man on trifluoperazine presents with acute torticollis. Which Tripathi-listed alternative is appropriate?",
      options: [
        "Metoclopramide, which treats dystonia through dopamine agonism",
        "Oral diazepam 10 mg as the first-line remedy for every dystonia",
        "Ondansetron, which blocks 5-HT3 receptors and relaxes neck muscles",
        "Promethazine — the phenothiazine with central anticholinergic action listed among the antiparkinsonism alternatives (25-75 mg per day; PHENERGAN), effective IM for acute dystonia"
      ],
      correctIndex: 3,
      explanation: "Tripathi lists promethazine (PHENERGAN 10 and 25 mg tablets, 25-75 mg/day) among the central-anticholinergic-type drugs for drug-induced EPS, and Katzung's acute-dystonia paragraph allows parenteral antihistamines like diphenhydramine alongside benztropine. Metoclopramide is a dopamine BLOCKER that causes dystonia, diazepam is only an occasional secondary IV option, and ondansetron has no antidystonic role.",
      afterSectionId: "quick-facts",
    },
    {
      id: "ds-benztropine-01",
      question: "A patient develops a sustained neck spasm with jaw deviation 2 days after starting haloperidol. What is the best immediate treatment?",
      options: [
        "Increase the haloperidol dose",
        "Switch to clozapine immediately",
        "Intramuscular benztropine (or promethazine), an anticholinergic that corrects the dopaminergic-cholinergic imbalance",
        "Add a benzodiazepine for sedation only"
      ],
      correctIndex: 2,
      explanation: "Acute dystonia reflects striatal dopamine blockade with unopposed cholinergic activity, so anticholinergics such as benztropine or promethazine given intramuscularly or intravenously relieve it quickly. Benztropine combines anticholinergic and antihistaminic actions, which is why it is preferred over levodopa-like agents for acute dystonia.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Benztropine in two sentences.",
      answer: "Benztropine blocks striatal muscarinic receptors, releasing the cholinergic overdrive that D2 blockade creates, restoring the dopamine-acetylcholine equilibrium of the basal ganglia. Net effect: Target engagement producing the described clinical effect.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Benztropine.",
      answer: "Drug-induced extrapyramidal symptoms (parkinsonism, dystonia), Acute dystonic reactions (adjunct to/alternative to diphenhydramine), Parkinson's disease (adjunct, historic), Akathisia (partial benefit). (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Benztropine and how you would manage it.",
      answer: "Anticholinergic delirium (elderly, high dose): Confusion, agitation; the classic antipsychotic-plus-anticholinergic geriatric trap. Management: Avoid in elderly; taper early.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Benztropine require?",
      answer: "AIMS before and during (Baseline and periodically); Bowel and bladder function (At review); Cognition (elderly) (At review)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Benztropine that separates safe prescribers from unsafe ones.",
      answer: "The balance logic: antipsychotics block dopamine; benztropine blocks acetylcholine, restoring the seesaw the basal ganglia sit on.",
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
      checkpoint: "You now know what Benztropine is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Benztropine works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Benztropine safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Benztropine.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Benztropine with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Benztropine.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "EPS relief within hours (oral); minutes (IV/IM dystonia).",
    ],
    ifItWorks: [
      "Continue Benztropine at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Benztropine (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Benztropine follow directly from its receptor and organ effects: predict them from the mechanism.",
    ],
    sideEffectManagement: [
      "Wait (many effects settle in 1–2 weeks).",
      "Reduce the dose.",
      "Switch if dose adjustment fails.",
    ],
    sideEffectRescue: [
      "Dose reduction or timing change before discontinuation.",
    ],
    weightGain: "Weight neutral.",
    sedation: "Agent-specific.",
    dosing: [
      {
        indication: "Drug-induced parkinsonism",
        starting: "0.5-1 mg twice daily",
        titration: "Titrate to effect; taper and attempt withdrawal once EPS settles",
        target: "1-2 mg bd (2-4 mg/day)",
        max: "6 mg/day",
      },
      {
        indication: "Acute dystonia (IM/IV)",
        starting: "1-2 mg IM/IV",
        titration: "Repeat after 15-30 min if needed",
        target: "1-2 mg per episode",
        max: "4-6 mg/day injectable",
      },
    ],
    dosageForms: ["Tablets 0.5, 1, 2 mg", "Injection 1 mg/mL"],
    dosingTips: [
      "Pair with an exit plan: taper once EPS settles.",
      "Avoid routine prophylactic pairing with every antipsychotic.",
      "AIMS baseline: don't let it mask TD.",
      "Elderly: avoid where possible.",
    ],
    overdose: [
      "Overdose with Benztropine is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Benztropine is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: About 4-8 hours (sometimes dosed bd)..",
      "Metabolism: Hepatic..",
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
      "The EPS antidote of record for 50 years.",
      "IV/IM acute-dystonia rescue.",
      "Cheap generics.",
    ],
    potentialDisadvantages: ["Full anticholinergic burden.", "TD masking with chronic use.", "Elderly delirium risk.", "Poor for akathisia."],
    primaryTargetSymptoms: ["Antipsychotic-induced parkinsonism", "Acute dystonia", "Drug-induced tremor"],
    pearls: [
      "The balance logic: antipsychotics block dopamine; benztropine blocks acetylcholine, restoring the seesaw the basal ganglia sit on.",
      "Prescribe with an exit plan: EPS usually settles as tolerance develops; taper benztropine within weeks-months, not never.",
      "The reflexive pairing mistake: routine benztropine with every antipsychotic prescription adds anticholinergic burden without benefit for patients without EPS.",
      "The TD masking argument: chronic anticholinergics can hide emerging tardive dyskinesia; taper to see the true motor picture.",
      "The elderly receive the worst trade: EPS relief at the price of delirium and urinary retention; avoid where possible.",
      "IV/IM benztropine (with diphenhydramine as the alternative) ends an acute dystonia in minutes: the emergency pairing of record.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
