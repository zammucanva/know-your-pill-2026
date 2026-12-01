import type { Drug } from "../types";

/**
 * Desipramine — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), desipramine monograph (book p. 31)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const desipramine: Drug = {
  /* ---- Identity ---- */
  slug: "desipramine",
  genericName: "Desipramine",
  brandNames: ["Norpramin", "Pertofrane"],
  drugClass: "tca",
  drugClassLabel: "TCA",
  drugClassFullName: "Tricyclic Antidepressant",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "TCAs", "Desipramine"],
  /* ---- Hero / summary ---- */
  tagline: "The noradrenergic purist: the most NET-selective TCA, least sedating, and a cautionary cardiotoxic tale.",
  summary: "Desipramine is imipramine's demethylated metabolite: the most norepinephrine-selective TCA; minimal sedation and anticholinergic burden, energising rather than calming. Its history carries the class's cardiac caution: the sudden-death reports in children and adolescents that shaped paediatric TCA warnings.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Desipramine, from its molecular target (NET (highly selective inhibition)) to clinical effect.",
    "List the FDA-approved and off-label uses of Desipramine.",
    "Predict the common and serious side effects of Desipramine from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Desipramine.",
    "Compare Desipramine with other tcas and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Desipramine selectively inhibits norepinephrine reuptake: the cleanest noradrenergic TCA, with the least receptor-binding baggage.",
    molecularTarget: "NET (highly selective inhibition)",
    effect: "Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
    steps: [
      "Desipramine selectively inhibits norepinephrine reuptake: the cleanest noradrenergic TCA, with the least receptor-binding baggage.",
      "Receptor binding (H1, M1, alpha-1) produces the adverse-effect texture; reuptake inhibition produces the efficacy.",
      "Bedtime dosing converts sedation into therapeutic sleep.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life 12-54 hours. See mechanism and prescriber sections.",
    halfLife: "12-54 hours.",
    metabolism: "Hepatic CYP2D6 (and others).",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Desipramine",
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
  neurotransmitters: ["Norepinephrine (NE)"],
  receptors: ["SERT (inhibited)", "NET (inhibited)", "H1 (antagonised)", "M1 (antagonised)", "Alpha-1 (antagonised)"],
  brainRegionIds: ["raphe-nuclei", "prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Depression",
      status: "fda-approved",
      description: "The noradrenergic TCA for anergic, retarded depression.",
    },
    {
      name: "Neuropathic pain",
      status: "off-label",
      description: "TCA-class analgesia.",
    },
    {
      name: "ADHD (historic third-line)",
      status: "off-label",
      description: "The noradrenergic lever: now historical.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Desipramine must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
      name: "Insomnia and activation",
      frequency: "common",
      severity: "moderate",
      description: "The energising profile: the least sedating TCA.",
      management: "Morning-weighted dosing.",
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
    "Benefit from Desipramine builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The metabolic family tree: imipramine → desipramine (the NET-pure metabolite); the same chemistry that made nortriptyline from amitriptyline.",
    "The paediatric warning history: sudden-death reports in children on desipramine shaped the ECG-before-TCA discipline in the young.",
    "The energising TCA: for the hypersomnolent, anergic depression where sedation is the enemy.",
    "Least anticholinergic of the class: the geriatric-friendly TCA (with cardiac caution intact).",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Desipramine: Desipramine selectively inhibits norepinephrine reuptake; the cleanest noradrenergic TCA, with the least receptor-binding baggage.",
        "Uses of Desipramine: Depression; Neuropathic pain; ADHD (historic third-line)",
        "Imipramine's ACTIVE METABOLITE, most NET-SELECTIVE TCA.",
        "Least sedating and least anticholinergic of the TCAs.",
      ],
      practical: [
        "Prescribe Desipramine for depression with dose, timing, and duration.",
        "Outline the monitoring plan: ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent)",
      ],
      longAnswer: [
        "Desipramine: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Imipramine's ACTIVE METABOLITE, most NET-SELECTIVE TCA.",
        "Least sedating and least anticholinergic of the TCAs.",
      ],
    },
    neetPg: {
      highYield: [
        "Imipramine's ACTIVE METABOLITE, most NET-SELECTIVE TCA.",
        "Least sedating and least anticholinergic of the TCAs.",
        "The paediatric sudden-death caution. ECG discipline in the young.",
        "Dose 100-200 mg; overdose cardiotoxic as the class.",
        "Historic ADHD third-line (noradrenergic).",
      ],
      pyqConcepts: [
        "Mechanism/target of Desipramine",
        "Key adverse effect: Cardiotoxicity in overdose (the TCA catastrophe)",
        "Dosing and titration of Desipramine",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Desipramine develops cardiotoxicity in overdose (the tca catastrophe): next best step?",
        "When to choose Desipramine over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: NET (highly selective inhibition)",
        "Most common side effects: Dry mouth, Constipation, Sedation and drowsiness",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The metabolic family tree: imipramine → desipramine (the NET-pure metabolite); the same chemistry that made nortriptyline from amitriptyline.",
        "The paediatric warning history: sudden-death reports in children on desipramine shaped the ECG-before-TCA discipline in the young.",
        "The energising TCA: for the hypersomnolent, anergic depression where sedation is the enemy.",
        "Least anticholinergic of the class: the geriatric-friendly TCA (with cardiac caution intact).",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Imipramine's ACTIVE METABOLITE, most NET-SELECTIVE TCA.",
    "Least sedating and least anticholinergic of the TCAs.",
    "The paediatric sudden-death caution. ECG discipline in the young.",
    "Dose 100-200 mg; overdose cardiotoxic as the class.",
    "Historic ADHD third-line (noradrenergic).",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: depression",
      presentation: "A patient presenting with depression, started on Desipramine.",
      history: "A adult patient presents with a depression picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with depression; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Depression. Differentials are considered and excluded clinically.",
      rationale: "Desipramine is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (TCA) with strong evidence in this condition.",
      management: "Started at 25 mg at bedtime or morning, titrated to 100-200 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Desipramine takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "TCA comparison: choosing within the class",
      primaryDrug: "Desipramine",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "NET (highly selective inhibition)",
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
              drug: "Doxepin",
              value: "See full guide",
            },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "12-54 hours.",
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
              drug: "Doxepin",
              value: "Common: exploited by bedtime dosing.",
            },
          ],
        },
        {
          attribute: "Unique niche",
          primaryValue: "The NET-pure TCA: energising, and the paediatric-cardiac caution",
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
      description: "Desipramine reaches peak plasma concentration and begins acting at its molecular target (NET (highly selective inhibition)). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Desipramine is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Desipramine take to work?",
      answer: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.. Like most psychotropic medications, the full benefit builds gradually, some symptoms (sleep, energy, appetite) may improve before the main target symptoms respond. Do not stop early because you don't feel immediate effects.",
    },
    {
      question: "What are the most common side effects of Desipramine?",
      answer: "The most frequently reported effects are: Dry mouth, Constipation, Sedation and drowsiness, Blurred vision and urinary hesitation, Orthostatic hypotension. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Desipramine suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Desipramine habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Desipramine exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Desipramine during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Desipramine may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), desipramine monograph, p. 31",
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
        source: "FDA Prescribing Information for Norpramin (Desipramine)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for desipramine — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Desipramine",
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
      name: "Neuropathic pain",
      relationship: "off-label",
    },
    {
      name: "ADHD (historic third-line)",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Desipramine",
      type: "drug",
      href: "/drugs/desipramine",
      note: "The drug you're reading about",
    },
    {
      label: "TCA",
      type: "class",
      href: "#mechanism",
      note: "Tricyclic Antidepressant",
    },
    {
      label: "Norepinephrine (NE)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "NET (highly selective inhibition)",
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
      label: "Neuropathic pain",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
    },
    {
      label: "ADHD (historic third-line)",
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
      label: "Patient Guide. Desipramine",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The noradrenergic purist: the most NET-selective TCA, least sedating, and a cautionary cardiotoxic tale.",
    summary: "Desipramine is a prescription medicine used to treat depression. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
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
        name: "Desipramine (rare availability)",
        manufacturer: "imported",
        strengths: "25-75 mg",
      },
    ],
    typicalDoses: "25 → 100-200 mg.",
    prescribingScenarios: [
      "Rarely used in India: imipramine covers the niche.",
    ],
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
        name: "Desipramine",
        slug: "desipramine",
        relationship: "This guide",
        distinguishing: "The NET-pure TCA: energising, and the paediatric-cardiac caution",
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
    study: "30 min",
    revision: "6 min",
  },
  /* ---- Educational UX Layer ---- */
  microQuizzes: [
    {
      id: "quiz-mechanism",
      question: "Which molecular target does Desipramine primarily act on?",
      options: ["NET (highly selective inhibition)", "SERT (serotonin transporter)", "NET (norepinephrine transporter)", "D2 receptor"],
      correctIndex: 0,
      explanation: "Desipramine acts primarily at NET (highly selective inhibition). Desipramine selectively inhibits norepinephrine reuptake — the cleanest noradrenergic TCA, with the least receptor-binding baggage.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Desipramine?",
      options: ["Dry mouth", "Constipation", "Sedation and drowsiness", "Blurred vision and urinary hesitation"],
      correctIndex: 0,
      explanation: "Dry mouth — Muscarinic blockade — the classic tricyclic complaint.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Desipramine for depression?",
      options: ["100-200 mg/day", "300 mg/day", "100-200 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For depression: start 25 mg at bedtime or morning, target 100-200 mg/day, maximum 300 mg/day. Increase by 25 mg every 3-7 days",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tca-des-01",
      question: "The most noradrenergic of the classic tricyclic antidepressants is:",
      options: [
        "Clomipramine",
        "Desipramine",
        "Amitriptyline",
        "Doxepin"
      ],
      correctIndex: 1,
      explanation: "Desipramine is the classic TCA maximum for NET blockade — more potent and more selective than its parent imipramine — with minimal muscarinic and H1 activity. Clomipramine is the serotonergic pole, and amitriptyline and doxepin are receptor-blockade-heavy rather than transporter-selective. Its adrenergic fingerprint predicts its clinical fingerprint: alerting effect, adrenergic side effects, and little anticholinergic trouble.",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-des-02",
      question: "Desipramine's origin and kinetic behaviour are best described as:",
      options: [
        "An active metabolite of imipramine that itself forms no further active metabolites and shows fairly linear kinetics",
        "A prodrug that is converted into imipramine",
        "An active metabolite of amitriptyline",
        "A chemically unrelated racemic mixture"
      ],
      correctIndex: 0,
      explanation: "Imipramine is demethylated to desipramine — the two differ by a single methyl group, yet the profiles diverge sharply — and desipramine then goes on to have linear kinetics with no further active metabolites. The prodrug direction is reversed, amitriptyline's metabolite is nortriptyline (the classic swap), and the racemate story belongs to milnacipran. Metabolite-drug lineage questions (fluoxetine to norfluoxetine, amitriptyline to nortriptyline, imipramine to desipramine) are permanent exam fixtures.",
      afterSectionId: "timeline",
    },
    {
      id: "tca-des-03",
      question: "A 35-year-old with withdrawn, retarded depression and hypersomnia was tried on a sedating TCA and complains he feels like a zombie all day. A better TCA fit for his presentation is:",
      options: [
        "Trimipramine",
        "Dothiepin",
        "Desipramine",
        "Doxepin"
      ],
      correctIndex: 2,
      explanation: "Indian texts are explicit: the less sedative or stimulant TCAs are better for withdrawn and retarded patients, and desipramine is the least sedating classic TCA with a net-activating noradrenergic profile. Trimipramine, dothiepin and doxepin are among the most sedating members of the class — all three would deepen his hypersomnia. The teaching couplet: sedating TCAs for anxious-agitated patients, activating TCAs for retarded ones.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-des-04",
      question: "A 42-year-old man two weeks into desipramine reports palpitations, sweating, fine tremor and early-morning waking. TSH is normal, he is afebrile, and there is no caffeine load. The best explanation is:",
      options: [
        "Anticholinergic effects of desipramine",
        "Masked hyperthyroidism — repeat the TSH",
        "SIADH from desipramine",
        "Noradrenergic (NET-mediated) effects — expected, dose-related adrenergic effects; counsel and review the dose if troublesome"
      ],
      correctIndex: 3,
      explanation: "Desipramine's NET dominance predicts exactly this adrenergic cluster — tachycardia, tremor, sweating and insomnia — and some tolerance develops over weeks, so counselling plus dose review is the measured response. Desipramine is among the least anticholinergic TCAs, the thyroid has been excluded, and SIADH presents with hyponatraemia rather than sympathetic overdrive. Knowing a drug's receptor fingerprint lets you predict its complaint list before the patient does.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-des-05",
      question: "A 78-year-old needs a TCA. He has early prostatism, habitual constipation, and glaucoma is suspected on eye review. The physician wants minimal anticholinergic and orthostatic load. The best TCA choice is:",
      options: [
        "Amitriptyline",
        "Doxepin at antidepressant doses",
        "Trimipramine",
        "Desipramine"
      ],
      correctIndex: 3,
      explanation: "Desipramine has the lowest anticholinergic burden among the classic TCAs and produces milder postural drops than the tertiary amines — Indian texts specifically grade postural hypotension as less severe with desipramine-like drugs. Amitriptyline, doxepin and trimipramine are strongly muscarinic and H1-blocking and could precipitate urinary retention, angle-crisis or impaction in this man. Even so, orthostatic checks and an ECG remain mandatory for any TCA in the very elderly.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-des-06",
      question: "One classic TCA has minimal anticholinergic effects yet carries an outsized exam reputation for lethal arrhythmias in overdose. Which is it?",
      options: [
        "Nortriptyline",
        "Clomipramine",
        "Trimipramine",
        "Desipramine"
      ],
      correctIndex: 3,
      explanation: "Desipramine pairs the gentlest receptor-blocking profile with a disproportionate overdose-arrhythmia risk — the potent noradrenergic drive plus TCA sodium-channel blockade make sudden ventricular arrhythmia its signature danger. Nortriptyline is the relatively cardiac-tolerated member, clomipramine's fame is seizures, and trimipramine's is sedation. The paradox is the exam point: a 'clean' side-effect profile never implies a safe overdose profile.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-des-07",
      question: "A hypertensive patient well controlled on clonidine is started on desipramine for depression. Two weeks later his BP has crept up despite an unchanged clonidine dose. The mechanism is:",
      options: [
        "The TCA blocks transporter-mediated uptake into adrenergic neurones, abolishing clonidine's (and guanethidine's) antihypertensive action",
        "The TCA induces hepatic metabolism of clonidine",
        "The TCA increases renal clearance of clonidine",
        "Additive alpha-1 blockade has raised the BP"
      ],
      correctIndex: 0,
      explanation: "TCAs block the uptake-1 transporter that carries clonidine and guanethidine into the adrenergic neurone — Indian texts state plainly that TCAs abolish the antihypertensive action of both drugs. Enzyme induction and renal clearance changes are not the mechanism, and alpha-1 blockade would lower rather than raise pressure. This is one of the oldest and most examinated interaction mechanisms in pharmacology.",
      afterSectionId: "neural-pathways",
    },
    {
      id: "tca-des-08",
      question: "A patient on a routine desipramine dose develops marked toxicity; genotyping reveals CYP2D6 poor-metaboliser status. The correct corollary is:",
      options: [
        "Poor metabolisers need higher desipramine doses to respond",
        "Ultrarapid metabolisers may fail therapy at standard doses — TCA dosing is phenotype-dependent, which is why levels were historically measured",
        "CYP2D6 phenotype matters only for SSRIs, not for TCAs",
        "Desipramine levels are unaffected by 2D6 status because renal clearance dominates"
      ],
      correctIndex: 1,
      explanation: "Constitutional 2D6 variation (about 7% of some populations are poor metabolisers) can produce low or excessive TCA exposure: poor metabolisers accumulate and become toxic, ultrarapid metabolisers clear the drug before it works. Only about 5% of a TCA dose leaves unchanged in urine — hepatic 2D6 dominates — and the phenotype matters most for TCAs of all drug classes. This polymorphism, plus TCAs' narrow margins, is the historical reason plasma levels entered psychiatric practice.",
      afterSectionId: "timeline",
    },
    {
      id: "ds-desipramine-01",
      question: "Which secondary amine TCA is the least anticholinergic and the most noradrenergic, making it the preferred TCA in a patient who cannot tolerate sedation and dry mouth?",
      options: [
        "Amitriptyline",
        "Desipramine",
        "Clomipramine",
        "Trimipramine"
      ],
      correctIndex: 1,
      explanation: "Desipramine is the active metabolite of imipramine and the most noradrenergic, least anticholinergic TCA, so it is comparatively activating and better tolerated cognitively. Amitriptyline, clomipramine and trimipramine are all tertiary amines with heavy anticholinergic and sedative burdens.",
      afterSectionId: "mechanism",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Desipramine in two sentences.",
      answer: "Desipramine selectively inhibits norepinephrine reuptake: the cleanest noradrenergic TCA, with the least receptor-binding baggage. Net effect: Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Desipramine.",
      answer: "Depression, Neuropathic pain, ADHD (historic third-line). (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Desipramine and how you would manage it.",
      answer: "Cardiotoxicity in overdose (the TCA catastrophe): Wide QRS, arrhythmias, hypotension, seizures; the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose. Management: Small quantities; sodium bicarbonate for QRS widening; ICU care.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Desipramine require?",
      answer: "ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent); Anticholinergic and falls review (elderly) (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Desipramine that separates safe prescribers from unsafe ones.",
      answer: "The metabolic family tree: imipramine → desipramine (the NET-pure metabolite); the same chemistry that made nortriptyline from amitriptyline.",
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
      checkpoint: "You now know what Desipramine is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Desipramine works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Desipramine safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Desipramine.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Desipramine with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Desipramine.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.",
    ],
    ifItWorks: [
      "Continue Desipramine at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Desipramine (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Desipramine follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        indication: "Depression",
        starting: "25 mg at bedtime or morning",
        titration: "Increase by 25 mg every 3-7 days",
        target: "100-200 mg/day",
        max: "300 mg/day",
      },
    ],
    dosageForms: ["Tablets 10, 25, 50, 75, 100, 150 mg"],
    dosingTips: [
      "Bedtime-weighted dosing.",
      "ECG before starting in over-40s.",
      "Small safe quantities in suicidal patients.",
    ],
    overdose: [
      "Overdose with Desipramine is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Desipramine is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: 12-54 hours..",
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
      "The NET-pure TCA: energising, and the paediatric-cardiac caution",
    ],
    potentialDisadvantages: [
      "See adverse effects section: the main disadvantages of Desipramine are its key side effects.",
    ],
    primaryTargetSymptoms: ["Major depression", "Anxiety spectrum", "Neuropathic pain (agent-specific)", "Enuresis/ADHD (agent-specific)"],
    pearls: [
      "The metabolic family tree: imipramine → desipramine (the NET-pure metabolite); the same chemistry that made nortriptyline from amitriptyline.",
      "The paediatric warning history: sudden-death reports in children on desipramine shaped the ECG-before-TCA discipline in the young.",
      "The energising TCA: for the hypersomnolent, anergic depression where sedation is the enemy.",
      "Least anticholinergic of the class: the geriatric-friendly TCA (with cardiac caution intact).",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
