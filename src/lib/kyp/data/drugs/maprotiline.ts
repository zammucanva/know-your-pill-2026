import type { Drug } from "../types";

/**
 * Maprotiline — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), maprotiline monograph (book p. 72)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const maprotiline: Drug = {
  /* ---- Identity ---- */
  slug: "maprotiline",
  genericName: "Maprotiline",
  brandNames: ["Ludiomil"],
  drugClass: "tca",
  drugClassLabel: "TCA",
  drugClassFullName: "Tricyclic Antidepressant",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "TCAs", "Maprotiline"],
  /* ---- Hero / summary ---- */
  tagline: "The tetracyclic: potent NET blockade with a seizure warning attached.",
  summary: "Maprotiline is the tetracyclic antidepressant (no direct ring-relative in the TCA line): potent norepinephrine reuptake inhibition with strong antihistamine sedation, and the class's most prominent seizure risk at higher doses, the dose-ceiling that defined its decline.",
  estimatedReadTime: "18 min read",
  yieldRating: "medium",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Maprotiline, from its molecular target (NET (potent inhibition); H1 (strong); minimal SERT) to clinical effect.",
    "List the FDA-approved and off-label uses of Maprotiline.",
    "Predict the common and serious side effects of Maprotiline from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Maprotiline.",
    "Compare Maprotiline with other tcas and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Maprotiline inhibits norepinephrine reuptake potently with strong H1 binding, sedating, anxiolytic, and seizure-dose-limited.",
    molecularTarget: "NET (potent inhibition); H1 (strong); minimal SERT",
    effect: "Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
    steps: [
      "Maprotiline inhibits norepinephrine reuptake potently with strong H1 binding, sedating, anxiolytic, and seizure-dose-limited.",
      "Receptor binding (H1, M1, alpha-1) produces the adverse-effect texture; reuptake inhibition produces the efficacy.",
      "Bedtime dosing converts sedation into therapeutic sleep.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life 27-58 hours (long). See mechanism and prescriber sections.",
    halfLife: "27-58 hours (long).",
    metabolism: "Hepatic CYP2D6 (and others).",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Maprotiline",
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
  brainRegionIds: ["prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Depression, including anxious and involutional (historic)",
      status: "fda-approved",
      description: "The tetracyclic option; sedation-anxiolysis prominent.",
    },
    {
      name: "Anxiety with depression",
      status: "guideline",
      description: "The calming profile's niche.",
    },
    {
      name: "Neuropathic pain (adjunct)",
      status: "off-label",
      description: "TCA-class analgesia.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Maprotiline must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
      name: "Seizures (dose-related — the class's highest risk)",
      frequency: "uncommon",
      severity: "life-threatening",
      description: "Dose-related seizure risk that defined the drug's dose ceilings and decline.",
      management: "Hard dose ceilings; avoid in epilepsy.",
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
    "Benefit from Maprotiline builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The tetracyclic that behaved like a TCA with a shorter fuse: seizure risk at the upper doses capped its clinical life.",
    "Sedation-anxiolysis was its clinical texture: the bedtime drug for anxious insomniac depression.",
    "The seizure map: risk rises sharply above 150 mg; the dose-ceiling drug in the class.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Maprotiline: Maprotiline inhibits norepinephrine reuptake potently with strong H1 binding, sedating, anxiolytic, and seizure-dose-limited.",
        "Uses of Maprotiline: Depression, including anxious and involutional (historic); Anxiety with depression; Neuropathic pain (adjunct)",
        "Tetracyclic (not a true TCA). NET-potent, H1-strong.",
        "The class's most prominent dose-related SEIZURE risk (ceilings 150 mg outpatient).",
      ],
      practical: [
        "Prescribe Maprotiline for depression, including anxious and involutional (historic) with dose, timing, and duration.",
        "Outline the monitoring plan: ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent)",
      ],
      longAnswer: [
        "Maprotiline: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Tetracyclic (not a true TCA). NET-potent, H1-strong.",
        "The class's most prominent dose-related SEIZURE risk (ceilings 150 mg outpatient).",
      ],
    },
    neetPg: {
      highYield: [
        "Tetracyclic (not a true TCA). NET-potent, H1-strong.",
        "The class's most prominent dose-related SEIZURE risk (ceilings 150 mg outpatient).",
        "Sedating-anxiolytic antidepressant profile.",
        "Dose 75-150 mg/day with hard ceilings.",
        "Long half-life (27-58 h): accumulation discipline.",
        "Ludiomil is the brand name to recognise.",
      ],
      pyqConcepts: [
        "Mechanism/target of Maprotiline",
        "Key adverse effect: Cardiotoxicity in overdose (the TCA catastrophe)",
        "Dosing and titration of Maprotiline",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Maprotiline develops cardiotoxicity in overdose (the tca catastrophe): next best step?",
        "When to choose Maprotiline over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: NET (potent inhibition); H1 (strong); minimal SERT",
        "Most common side effects: Dry mouth, Constipation, Sedation and drowsiness",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The tetracyclic that behaved like a TCA with a shorter fuse: seizure risk at the upper doses capped its clinical life.",
        "Sedation-anxiolysis was its clinical texture: the bedtime drug for anxious insomniac depression.",
        "The seizure map: risk rises sharply above 150 mg; the dose-ceiling drug in the class.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Tetracyclic (not a true TCA). NET-potent, H1-strong.",
    "The class's most prominent dose-related SEIZURE risk (ceilings 150 mg outpatient).",
    "Sedating-anxiolytic antidepressant profile.",
    "Dose 75-150 mg/day with hard ceilings.",
    "Long half-life (27-58 h): accumulation discipline.",
    "Ludiomil is the brand name to recognise.",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: depression, including anxious and involutional (historic)",
      presentation: "A patient presenting with depression, including anxious and involutional (historic), started on Maprotiline.",
      history: "A adult patient presents with a depression, including anxious and involutional (historic) picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with depression, including anxious and involutional (historic); physical examination and baseline investigations are unremarkable.",
      diagnosis: "Depression, including anxious and involutional (historic). Differentials are considered and excluded clinically.",
      rationale: "Maprotiline is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (TCA) with strong evidence in this condition.",
      management: "Started at 25 mg at bedtime, titrated to 75-150 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Maprotiline takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "TCA comparison: choosing within the class",
      primaryDrug: "Maprotiline",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "NET (potent inhibition); H1 (strong); minimal SERT",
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
          primaryValue: "27-58 hours (long).",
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
          primaryValue: "The tetracyclic. NET potency with the seizure ceiling",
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
      description: "Maprotiline reaches peak plasma concentration and begins acting at its molecular target (NET (potent inhibition); H1 (strong); minimal SERT). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Maprotiline is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Maprotiline take to work?",
      answer: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.. Like most psychotropic medications, the full benefit builds gradually, some symptoms (sleep, energy, appetite) may improve before the main target symptoms respond. Do not stop early because you don't feel immediate effects.",
    },
    {
      question: "What are the most common side effects of Maprotiline?",
      answer: "The most frequently reported effects are: Dry mouth, Constipation, Sedation and drowsiness, Blurred vision and urinary hesitation, Orthostatic hypotension. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Maprotiline suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Maprotiline habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Maprotiline exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Maprotiline during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Maprotiline may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), maprotiline monograph, p. 72",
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
        source: "FDA Prescribing Information for Ludiomil (Maprotiline)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for maprotiline — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Maprotiline",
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
      name: "Amitriptyline",
      slug: "amitriptyline",
      drugClass: "Established agent",
      relationship: "Class reference compound",
    },
  ],
  relatedConditions: [
    {
      name: "Depression, including anxious and involutional (historic)",
      relationship: "primary",
    },
    {
      name: "Anxiety with depression",
      relationship: "alternative",
    },
    {
      name: "Neuropathic pain (adjunct)",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Maprotiline",
      type: "drug",
      href: "/drugs/maprotiline",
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
      label: "NET (potent inhibition); H1 (strong); minimal SERT",
      type: "neurotransmitter",
      href: "#mechanism",
      note: "Primary molecular target",
    },
    {
      label: "Depression, including anxious and involutional (historic)",
      type: "condition",
      href: "#clinical-uses",
      note: "Key indication",
    },
    {
      label: "Anxiety with depression",
      type: "condition",
      href: "#clinical-uses",
      note: "Used clinically",
    },
    {
      label: "Neuropathic pain (adjunct)",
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
      label: "Patient Guide. Maprotiline",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The tetracyclic: potent NET blockade with a seizure warning attached.",
    summary: "Maprotiline is a prescription medicine used to treat depression, including anxious and involutional (historic). It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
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
        name: "Maprotiline (rare availability)",
        manufacturer: "imported",
        strengths: "25-75 mg",
      },
    ],
    typicalDoses: "25 → 75-150 mg.",
    prescribingScenarios: ["Historic use only."],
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
  highYieldLevel: "moderate",
  drugFamilyNav: {
    familyName: "TCAs",
    members: [
      {
        name: "Maprotiline",
        slug: "maprotiline",
        relationship: "This guide",
        distinguishing: "The tetracyclic. NET potency with the seizure ceiling",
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
        name: "Mianserin",
        slug: "mianserin",
        relationship: "Same class (TCA)",
        distinguishing: "Mirtazapine's precursor, with the FBC monitoring",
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
      question: "Which molecular target does Maprotiline primarily act on?",
      options: [
        "NET (potent inhibition); H1 (strong); minimal SERT",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Maprotiline acts primarily at NET (potent inhibition); H1 (strong); minimal SERT. Maprotiline inhibits norepinephrine reuptake potently with strong H1 binding — sedating, anxiolytic, and seizure-dose-limited.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Maprotiline?",
      options: ["Dry mouth", "Constipation", "Sedation and drowsiness", "Blurred vision and urinary hesitation"],
      correctIndex: 0,
      explanation: "Dry mouth — Muscarinic blockade — the classic tricyclic complaint.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Maprotiline for depression (outpatient)?",
      options: ["75-150 mg/day", "150 mg/day (outpatient ceiling)", "75-150 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For depression (outpatient): start 25 mg at bedtime, target 75-150 mg/day, maximum 150 mg/day (outpatient ceiling). Increase slowly to 75-150 mg",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tca-map-01",
      question: "Maprotiline differs from the classic TCAs structurally and pharmacologically as:",
      options: [
        "A tetracyclic (four-ring) compound with selective noradrenaline reuptake inhibition and negligible serotonergic action",
        "A tricyclic with strong SERT blockade",
        "A tetracyclic that acts as a D2 antagonist",
        "A unicyclic amphetamine-like stimulant"
      ],
      correctIndex: 0,
      explanation: "Maprotiline is the tetracyclic, NET-selective member of the older antidepressants — four rings, strong norepinephrine-transporter blockade, essentially no 5-HT action. The D2-blocking tetracyclic is amoxapine (loxapine heritage), and the unicyclic stimulant-family member is bupropion's structural cousin story — both decoys here. Ring counts and receptor selectivity must be memorised separately, because the exam swaps them freely.",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-map-02",
      question: "The antidepressant with the classic (exam) reputation for the highest dose-related seizure incidence is:",
      options: [
        "Sertraline",
        "Escitalopram",
        "Nortriptyline",
        "Maprotiline"
      ],
      correctIndex: 3,
      explanation: "Maprotiline is the textbook answer for antidepressant seizure liability — dose-related fits that rise steeply with titration — the one-word association ('maprotiline = seizures') every Indian exam candidate is expected to carry. SSRIs and nortriptyline are comparatively safe in this regard. Know the supporting cast too: bupropion, clomipramine and amoxapine form the rest of the higher-risk set, with desipramine among the safer options.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-map-03",
      question: "A 26-year-old starts maprotiline 75 mg for depression; the dose is escalated to 150 mg by week 3. She then has a first-ever generalised seizure. CT head is normal, sodium 138 mEq/L, no fever, no other drugs. The most appropriate conclusion is:",
      options: [
        "New-onset epilepsy — start lifelong antiepileptics",
        "Panic-related pseudoseizure — continue the drug unchanged",
        "Dose-related seizure liability of maprotiline — reduce or stop the drug and switch class",
        "Caffeine withdrawal — no change in treatment needed"
      ],
      correctIndex: 2,
      explanation: "Maprotiline's seizure risk climbs with dose and speed of titration, so a first seizure on an escalating dose is the drug's signature adverse effect until proven otherwise — the correct response is to remove the cause and move to a safer class such as an SSRI. Branding it epilepsy after one seizure during a proconvulsant titration over-treats, and the normal sodium, imaging and absence of fever close the other doors. This vignette is the direct clinical application of the maprotiline-seizures association.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-map-04",
      question: "A resident adds fluoxetine to maprotiline, hoping to boost the 'serotonergic component'. The most important hazard of this combination is:",
      options: [
        "Additive weight gain",
        "CYP2D6 inhibition by fluoxetine raises maprotiline levels, compounding seizure and cardiac risk",
        "Fluoxetine reliably reverses maprotiline-induced sedation",
        "The combination is a standard approved therapy for OCD"
      ],
      correctIndex: 1,
      explanation: "Fluoxetine's potent 2D6 inhibition raises TCA levels dramatically, and stacking that on maprotiline's own seizure liability produces a genuinely dangerous combination — kinetic interaction plus pharmacodynamic amplification at once. Weight gain is trivial next to seizures, maprotiline's sedation is mild anyway, and no such combination carries an OCD label (OCD wants serotonergic monotherapy escalation). SSRIs and TCAs can be combined only deliberately, at low doses, with levels and ECG — never casually.",
      afterSectionId: "neural-pathways",
    },
    {
      id: "tca-map-05",
      question: "A resident proposes maprotiline for a patient with OCD, reasoning that 'tetracyclic drugs block serotonin more strongly'. The correct rebuttal is:",
      options: [
        "Agreed — maprotiline is the most serotonergic antidepressant available",
        "Agreed — the four-ring structure enhances SERT affinity",
        "Disagreed — tetracyclics only block D2 receptors",
        "Disagreed — maprotiline is a selective norepinephrine reuptake inhibitor; OCD needs strong serotonergic drugs such as clomipramine or SSRIs"
      ],
      correctIndex: 3,
      explanation: "Structure does not confer function: the four-ring maprotiline is serotonergically silent and NET-selective, so it has no place in OCD, whose treatment hinges on serotonergic enhancement. The first two options accept a false premise, and the D2 claim confuses maprotiline with amoxapine. This is the batch's recurring lesson — memorise each drug's receptor selectivity, never infer it from chemistry.",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-map-06",
      question: "Which set correctly lists the HIGHER seizure-risk members of the antidepressant family?",
      options: [
        "Nortriptyline, sertraline, escitalopram",
        "Desipramine, citalopram, vortioxetine",
        "Maprotiline, bupropion, clomipramine, amoxapine",
        "Doxepin, trimipramine, lofepramine"
      ],
      correctIndex: 2,
      explanation: "The higher-risk set is maprotiline (the classic maximum), bupropion, clomipramine and amoxapine — Indian texts name bupropion, clomipramine and amoxapine as having greater seizure propensity, and maprotiline completes the exam set. Desipramine is explicitly cited as safer, and the SSRIs across all three wrong rows are the low-risk reference group. Sorting a drug list into risky-versus-safe columns is how this fact is actually examined.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-map-07",
      question: "A patient on maprotiline 100 mg reports dry mouth, constipation and light-headedness on standing. He objects: 'I was told this drug is different from the TCAs.' The correct response is:",
      options: [
        "He is right — tetracyclics have no autonomic effects",
        "Tetracyclic does not mean safe — maprotiline produces TCA-like anticholinergic and orthostatic effects and is monitored the same way",
        "These symptoms are allergic — the drug must be stopped permanently",
        "These symptoms indicate overdose — call poison control"
      ],
      correctIndex: 1,
      explanation: "Katzung notes explicitly that maprotiline may cause TCA-like adverse effects despite its different ring structure — muscarinic, H1 and alpha-1 blockade produce the same dry mouth, constipation and postural drops, with the same monitoring. There is nothing allergic about anticholinergic symptoms, and therapeutic-dose effects are not an overdose signal. The batch theme repeats: ring chemistry changes the name, receptor blockade writes the symptom list.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-map-08",
      question: "A 24-year-old with well-controlled epilepsy needs a TCA for depression. The relatively safer choice — and the classic avoid — are:",
      options: [
        "Desipramine relatively safer; avoid maprotiline and clomipramine",
        "Maprotiline relatively safer; avoid desipramine",
        "Clomipramine relatively safer; avoid imipramine",
        "Bupropion relatively safer; avoid nortriptyline"
      ],
      correctIndex: 0,
      explanation: "Indian texts grade desipramine (with the SSRIs and SNRIs) as safer for seizure threshold, while maprotiline, clomipramine and bupropion form the classic avoid-set — an epilepsy history amplifies every one of those risks. Each distractor simply inverts the safe and risky columns. Pairing 'who is safe' with 'who is not' in one answer is the standard two-sided way this table is examined.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-maprotiline-01",
      question: "Maprotiline, a tetracyclic, is a selective noradrenaline reuptake inhibitor. Which adverse effect is characteristically associated with it at higher doses?",
      options: [
        "Seizures",
        "Priapism",
        "Agranulocytosis",
        "Pulmonary hypertension"
      ],
      correctIndex: 0,
      explanation: "Maprotiline lowers the seizure threshold, and generalised seizures are a well-recognised dose-dependent risk - a fact repeatedly examined for this drug. Its structure is tetracyclic rather than tricyclic, but the clinically important teaching point is the seizure risk.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Maprotiline in two sentences.",
      answer: "Maprotiline inhibits norepinephrine reuptake potently with strong H1 binding, sedating, anxiolytic, and seizure-dose-limited. Net effect: Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Maprotiline.",
      answer: "Depression, including anxious and involutional (historic), Anxiety with depression, Neuropathic pain (adjunct). (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Maprotiline and how you would manage it.",
      answer: "Cardiotoxicity in overdose (the TCA catastrophe): Wide QRS, arrhythmias, hypotension, seizures; the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose. Management: Small quantities; sodium bicarbonate for QRS widening; ICU care.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Maprotiline require?",
      answer: "ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent); Anticholinergic and falls review (elderly) (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Maprotiline that separates safe prescribers from unsafe ones.",
      answer: "The tetracyclic that behaved like a TCA with a shorter fuse: seizure risk at the upper doses capped its clinical life.",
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
      checkpoint: "You now know what Maprotiline is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Maprotiline works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Maprotiline safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Maprotiline.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Maprotiline with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Maprotiline.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.",
    ],
    ifItWorks: [
      "Continue Maprotiline at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Maprotiline (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Maprotiline follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        titration: "Increase slowly to 75-150 mg",
        target: "75-150 mg/day",
        max: "150 mg/day (outpatient ceiling)",
      },
    ],
    dosageForms: ["Tablets 25, 50, 75 mg"],
    dosingTips: [
      "Bedtime-weighted dosing.",
      "ECG before starting in over-40s.",
      "Small safe quantities in suicidal patients.",
    ],
    overdose: [
      "Overdose with Maprotiline is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Maprotiline is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: 27-58 hours (long)..",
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
      "The tetracyclic. NET potency with the seizure ceiling",
    ],
    potentialDisadvantages: [
      "See adverse effects section: the main disadvantages of Maprotiline are its key side effects.",
    ],
    primaryTargetSymptoms: ["Major depression", "Anxiety spectrum", "Neuropathic pain (agent-specific)", "Enuresis/ADHD (agent-specific)"],
    pearls: [
      "The tetracyclic that behaved like a TCA with a shorter fuse: seizure risk at the upper doses capped its clinical life.",
      "Sedation-anxiolysis was its clinical texture: the bedtime drug for anxious insomniac depression.",
      "The seizure map: risk rises sharply above 150 mg; the dose-ceiling drug in the class.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
