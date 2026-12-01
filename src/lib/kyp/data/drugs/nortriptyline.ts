import type { Drug } from "../types";

/**
 * Nortriptyline — drug page data, generated from Stahl's Prescriber's Guide (6th ed.).
 *
 * Sources consulted (facts paraphrased, not reproduced):
 *   - Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017), nortriptyline monograph (book p. 89)
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - FDA Prescribing Information
 *   - NICE / APA / class-specific treatment guidelines
 *
 * Part of the KYP Phase 3 Stahl integration — 131 medication guides.
 * Last reviewed: 2026-09-21
 */
export const nortriptyline: Drug = {
  /* ---- Identity ---- */
  slug: "nortriptyline",
  genericName: "Nortriptyline",
  brandNames: ["Pamelor", "Aventyl", "Nortriptyline (generic)"],
  drugClass: "tca",
  drugClassLabel: "TCA",
  drugClassFullName: "Tricyclic Antidepressant",
  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "TCAs", "Nortriptyline"],
  /* ---- Hero / summary ---- */
  tagline: "The level-guided TCA: the best therapeutic window and the modern class survivor.",
  summary: "Nortriptyline is amitriptyline's active demethylated metabolite and the modern TCA of choice: NET-selective reuptake inhibition with less sedation and anticholinergic load than its parent, and the best-defined therapeutic window in psychopharmacology (50-150 ng/mL); the only TCA routinely guided by blood levels. Its post-MI depression safety data and neuropathic pain efficacy complete the profile.",
  estimatedReadTime: "14 min read",
  yieldRating: "high",
  primaryAudience: "medical",
  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain the mechanism of action of Nortriptyline, from its molecular target (NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline) to clinical effect.",
    "List the FDA-approved and off-label uses of Nortriptyline.",
    "Predict the common and serious side effects of Nortriptyline from its pharmacology.",
    "Construct an appropriate dosing and monitoring plan for a patient starting Nortriptyline.",
    "Compare Nortriptyline with other tcas and justify when to choose it over alternatives.",
  ],
  /* ---- Mechanism ---- */
  mechanism: {
    summary: "Nortriptyline inhibits norepinephrine reuptake preferentially with a gentler receptor-binding profile than amitriptyline: efficacy with the most manageable adverse-effect set of the TCAs.",
    molecularTarget: "NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline",
    effect: "Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
    steps: [
      "Nortriptyline inhibits norepinephrine reuptake preferentially with a gentler receptor-binding profile than amitriptyline: efficacy with the most manageable adverse-effect set of the TCAs.",
      "Receptor binding (H1, M1, alpha-1) produces the adverse-effect texture; reuptake inhibition produces the efficacy.",
      "Bedtime dosing converts sedation into therapeutic sleep.",
    ],
    pharmacokinetics: "Orally administered; peak plasma concentration within hours of dosing. Half-life 16-90 hours (mean ~26). See mechanism and prescriber sections.",
    halfLife: "16-90 hours (mean ~26).",
    metabolism: "Hepatic CYP2D6 (and others).",
    excretion: "Renal.",
  },
  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      {
        id: "drug",
        label: "Nortriptyline",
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
  neurotransmitters: ["Norepinephrine (NE)", "Serotonin (5-HT)"],
  receptors: ["SERT (inhibited)", "NET (inhibited)", "H1 (antagonised)", "M1 (antagonised)", "Alpha-1 (antagonised)"],
  brainRegionIds: ["raphe-nuclei", "prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [],
  /* ---- Clinical ---- */
  indications: [
    {
      name: "Depression",
      status: "fda-approved",
      description: "The TCA of choice in modern practice; therapeutic window 50-150 ng/mL.",
    },
    {
      name: "Neuropathic pain",
      status: "off-label",
      description: "TCA-class first-line analgesia (with duloxetine/pregabalin).",
    },
    {
      name: "Post-myocardial-infarction depression",
      status: "guideline",
      description: "The ONLY antidepressant with prospective safety data after MI: the cardiac-safe TCA paradox.",
    },
    {
      name: "Smoking cessation (adjunct, historic)",
      status: "off-label",
      description: "Historic use.",
    },
    {
      name: "Migraine prophylaxis",
      status: "off-label",
      description: "TCA-class prevention.",
    },
  ],
  contraindications: [
    {
      name: "Known hypersensitivity to this agent.",
      severity: "absolute",
      rationale: "Nortriptyline must not be used in this situation (see Prescriber's Guide: Do Not Use).",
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
    "Benefit from Nortriptyline builds over weeks. Do not judge it in the first days.",
    "Tell every doctor and pharmacist you see that you take this medicine.",
  ],
  clinicalPearls: [
    "The therapeutic-window legend: 50-150 ng/mL; too little is ineffective and too MUCH loses efficacy (the curvilinear response unique to nortriptyline).",
    "The post-MI paradox: the safest antidepressant after myocardial infarction is a tricyclic; nortriptyline's prospective data remain unmatched by the SSRI era.",
    "Amitriptyline's metabolite, market-ready: less sedation, less anticholinergic, same pain efficacy; the refinement that kept TCAs prescribable.",
    "Level-checking culture: the only TCA where 'check the level' is routine practice, under-dosing and non-response are diagnosable.",
    "10-hydroxynortriptyline is the metabolite that marks the curvilinear window: the pharmacology behind the level discipline.",
  ],
  examLens: {
    mbbs: {
      viva: [
        "Mechanism of Nortriptyline: Nortriptyline inhibits norepinephrine reuptake preferentially with a gentler receptor-binding profile than amitriptyline; efficacy with the most manageable adverse-effect set of the TCAs.",
        "Uses of Nortriptyline: Depression; Neuropathic pain; Post-myocardial-infarction depression; Smoking cessation (adjunct, historic)",
        "Amitriptyline's ACTIVE METABOLITE. NET-preferential, gentler profile.",
        "Therapeutic window 50-150 ng/mL: curvilinear (above 150, efficacy FALLS).",
      ],
      practical: [
        "Prescribe Nortriptyline for depression with dose, timing, and duration.",
        "Outline the monitoring plan: ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent)",
      ],
      longAnswer: [
        "Nortriptyline: mechanism, indications, adverse effects, contraindications, and dosing; structured answer framework.",
        "Amitriptyline's ACTIVE METABOLITE. NET-preferential, gentler profile.",
        "Therapeutic window 50-150 ng/mL: curvilinear (above 150, efficacy FALLS).",
      ],
    },
    neetPg: {
      highYield: [
        "Amitriptyline's ACTIVE METABOLITE. NET-preferential, gentler profile.",
        "Therapeutic window 50-150 ng/mL: curvilinear (above 150, efficacy FALLS).",
        "The only TCA with post-MI depression safety data.",
        "The modern TCA of choice (depression + neuropathic pain).",
        "Less sedation/anticholinergic than amitriptyline.",
        "Dose 75-150 mg/day; level-guided.",
      ],
      pyqConcepts: [
        "Mechanism/target of Nortriptyline",
        "Key adverse effect: Cardiotoxicity in overdose (the TCA catastrophe)",
        "Dosing and titration of Nortriptyline",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A patient on Nortriptyline develops cardiotoxicity in overdose (the tca catastrophe): next best step?",
        "When to choose Nortriptyline over alternatives in its class.",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Primary target: NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline",
        "Most common side effects: Dry mouth, Constipation, Sedation and drowsiness",
        "Key contraindication: known hypersensitivity",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The therapeutic-window legend: 50-150 ng/mL; too little is ineffective and too MUCH loses efficacy (the curvilinear response unique to nortriptyline).",
        "The post-MI paradox: the safest antidepressant after myocardial infarction is a tricyclic; nortriptyline's prospective data remain unmatched by the SSRI era.",
        "Amitriptyline's metabolite, market-ready: less sedation, less anticholinergic, same pain efficacy; the refinement that kept TCAs prescribable.",
        "Level-checking culture: the only TCA where 'check the level' is routine practice, under-dosing and non-response are diagnosable.",
      ],
    },
  },
  memoryTricks: [],
  highYieldSummary: [
    "Amitriptyline's ACTIVE METABOLITE. NET-preferential, gentler profile.",
    "Therapeutic window 50-150 ng/mL: curvilinear (above 150, efficacy FALLS).",
    "The only TCA with post-MI depression safety data.",
    "The modern TCA of choice (depression + neuropathic pain).",
    "Less sedation/anticholinergic than amitriptyline.",
    "Dose 75-150 mg/day; level-guided.",
    "Class cardiotoxicity in overdose still applies.",
  ],
  /* ---- Clinical cases ---- */
  clinicalCases: [
    {
      title: "First presentation: depression",
      presentation: "A patient presenting with depression, started on Nortriptyline.",
      history: "A adult patient presents with a depression picture lasting several weeks, with functional impairment. No prior psychiatric treatment. No significant medical history, no substance use, and no regular medications.",
      examination: "Mental status examination is consistent with depression; physical examination and baseline investigations are unremarkable.",
      diagnosis: "Depression. Differentials are considered and excluded clinically.",
      rationale: "Nortriptyline is appropriate as a first-line option: it directly targets the presenting syndrome, has a well-characterised safety profile, and belongs to a class (TCA) with strong evidence in this condition.",
      management: "Started at 25 mg at bedtime, titrated to 75-150 mg/day with scheduled follow-up in 2 weeks, then 4–6 weeks to assess response, side effects, and safety monitoring.",
      outcome: "At 6-week review, partial response with tolerable side effects. Dose optimised; psychoeducation and supportive therapy continued. Full response expected over the next 4–8 weeks.",
      teachingPoints: [
        "Nortriptyline takes weeks for full effect: early follow-up is about tolerability, not efficacy.",
        "Review adherence and side effects before concluding the drug has failed.",
        "Continue treatment for an adequate duration after response to prevent relapse.",
      ],
    },
  ],
  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "TCA comparison: choosing within the class",
      primaryDrug: "Nortriptyline",
      rows: [
        {
          attribute: "Primary molecular target",
          primaryValue: "NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline",
          comparisons: [
            {
              drug: "Imipramine",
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
          primaryValue: "16-90 hours (mean ~26).",
          comparisons: [
            {
              drug: "Imipramine",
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
              drug: "Imipramine",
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
              drug: "Imipramine",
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
          primaryValue: "The TCA survivor: level-guided, post-MI-safe, pain-effective",
          comparisons: [
            {
              drug: "Imipramine",
              value: "The founding TCA: depression, enuresis, and panic history",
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
      description: "Nortriptyline reaches peak plasma concentration and begins acting at its molecular target (NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline). Initial effects are on sleep, energy, or side effects, not the main symptoms.",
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
      description: "After response, treatment continues for the guideline-recommended duration to prevent relapse. Long-term safety: Long-term safety of Nortriptyline is established for its approved uses; periodic review of dose necessity and adverse effects is standard..",
      phase: "duration",
    },
  ],
  /* ---- FAQ ---- */
  faqs: [
    {
      question: "How long does Nortriptyline take to work?",
      answer: "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.. Like most psychotropic medications, the full benefit builds gradually, some symptoms (sleep, energy, appetite) may improve before the main target symptoms respond. Do not stop early because you don't feel immediate effects.",
    },
    {
      question: "What are the most common side effects of Nortriptyline?",
      answer: "The most frequently reported effects are: Dry mouth, Constipation, Sedation and drowsiness, Blurred vision and urinary hesitation, Orthostatic hypotension. Most of these appear in the first week or two and settle as your body adjusts. Tell your doctor about any side effect that persists or worries you.",
    },
    {
      question: "Can I stop Nortriptyline suddenly?",
      answer: "No. Taper gradually under medical supervision rather than stopping abruptly. Abrupt discontinuation can cause withdrawal-like symptoms and risk symptom relapse. Always discuss the plan with your doctor first.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer: "Take it as soon as you remember unless it is nearly time for your next dose. In that case, skip the missed dose. Never take a double dose to make up for a missed one.",
    },
    {
      question: "Is Nortriptyline habit-forming?",
      answer: "Not considered habit-forming.. However, every patient should take Nortriptyline exactly as prescribed and never change the dose without medical advice.",
    },
    {
      question: "Can I take Nortriptyline during pregnancy or breastfeeding?",
      answer: "Discuss this with your doctor before becoming pregnant if possible. Decisions depend on balancing the risk of untreated illness against medication exposure. Nortriptyline may be continued, switched, or tapered depending on your situation. Never stop abruptly on your own.",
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
        section: "6th ed. (2017), nortriptyline monograph, p. 89",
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
        source: "FDA Prescribing Information for Pamelor (Nortriptyline)",
      },
    ],
    reviews: [
      {
        source: "Stahl SM. The Prescriber's Guide entry for nortriptyline — practical prescribing synthesis.",
      },
    ],
    patientResources: [
      {
        source: "FDA Medication Guide — Nortriptyline",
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
      name: "Neuropathic pain",
      relationship: "off-label",
    },
    {
      name: "Post-myocardial-infarction depression",
      relationship: "alternative",
    },
    {
      name: "Smoking cessation (adjunct, historic)",
      relationship: "off-label",
    },
    {
      name: "Migraine prophylaxis",
      relationship: "off-label",
    },
  ],
  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    {
      label: "Nortriptyline",
      type: "drug",
      href: "/drugs/nortriptyline",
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
      label: "Serotonin (5-HT)",
      type: "neurotransmitter",
      href: "#neurotransmitters",
      note: "Key neurotransmitter involved",
    },
    {
      label: "NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline",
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
      label: "Post-myocardial-infarction depression",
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
      label: "Patient Guide. Nortriptyline",
      type: "patient-guide",
      href: "#patient-education",
      note: "What to expect on this medicine",
    },
  ],
  /* ---- Patient mode ---- */
  patientMode: {
    tagline: "The level-guided TCA: the best therapeutic window and the modern class survivor.",
    summary: "Nortriptyline is a prescription medicine used to treat depression. It belongs to a well-studied class of medicines and works gradually, most people notice the benefit over weeks, not days.",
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
        name: "Nortriptyline generic",
        manufacturer: "limited availability",
        strengths: "10-75 mg",
      },
      {
        name: "Sensaval (legacy)",
        manufacturer: "imported",
        strengths: "10-75 mg",
      },
    ],
    typicalDoses: "25 mg nocte → 75-150 mg.",
    prescribingScenarios: [
      "Neuropathic pain co-management with neurology.",
      "Depression where TCA chosen (level-guided where labs exist).",
    ],
    availability: {
      governmentHospitals: false,
      privatePharmacies: true,
      urban: true,
      rural: false,
    },
    costCategory: "moderate",
    costNote: "Cost varies by manufacturer and region.",
    monitoring: "TCA level at steady state; ECG > 40s.",
    patientCounselling: [
      "Blood-level checks are part of this drug's design.",
      "Less drowsy than amitriptyline but same safety rules.",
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
        name: "Nortriptyline",
        slug: "nortriptyline",
        relationship: "This guide",
        distinguishing: "The TCA survivor: level-guided, post-MI-safe, pain-effective",
      },
      {
        name: "Imipramine",
        slug: "imipramine",
        relationship: "Same class (TCA)",
        distinguishing: "The founding TCA: depression, enuresis, and panic history",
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
      question: "Which molecular target does Nortriptyline primarily act on?",
      options: [
        "NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline",
        "SERT (serotonin transporter)",
        "NET (norepinephrine transporter)",
        "D2 receptor",
      ],
      correctIndex: 0,
      explanation: "Nortriptyline acts primarily at NET (preferential inhibition) + SERT (moderate); reduced H1/M1/alpha-1 vs amitriptyline. Nortriptyline inhibits norepinephrine reuptake preferentially with a gentler receptor-binding profile than amitriptyline — efficacy with the most manageable adverse-effect set of the TCAs.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-side-effects",
      question: "Which of the following is one of the most common side effects of Nortriptyline?",
      options: ["Dry mouth", "Constipation", "Sedation and drowsiness", "Blurred vision and urinary hesitation"],
      correctIndex: 0,
      explanation: "Dry mouth — Muscarinic blockade — the classic tricyclic complaint.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-dosing",
      question: "What is the usual target dose range of Nortriptyline for depression?",
      options: ["75-150 mg/day", "150 mg/day (level-limited)", "75-150 mg/day (twice that)", "There is no established dosing"],
      correctIndex: 0,
      explanation: "For depression: start 25 mg at bedtime, target 75-150 mg/day, maximum 150 mg/day (level-limited). Increase by 25 mg every 3-7 days",
      afterSectionId: "prescriber-guide",
    },
    {
      id: "tca-nor-01",
      question: "Compared with its parent amitriptyline, nortriptyline is best described as:",
      options: [
        "Pharmacologically identical — they are effectively the same molecule",
        "More anticholinergic and more sedating",
        "Stronger at SERT and weaker at NET",
        "A secondary-amine TCA with predominantly NET blockade — less sedation, less anticholinergic load than the parent"
      ],
      correctIndex: 3,
      explanation: "N-demethylation of amitriptyline produces the secondary amine nortriptyline, whose profile shifts toward norepinephrine-transporter blockade with milder muscarinic, alpha-1 and H1 effects — the biochemical basis of its cleaner tolerability. The identical-molecule claim is false, the direction of the receptor shifts is inverted in the other two distractors. This parent-to-metabolite pharmacology shift is the template for the whole class (imipramine to desipramine mirrors it).",
      afterSectionId: "mechanism",
    },
    {
      id: "tca-nor-02",
      question: "Why are nortriptyline plasma levels unusually reliable for guiding dosing?",
      options: [
        "It is not bound to plasma proteins at all",
        "Secondary-amine TCAs like nortriptyline have fairly linear kinetics, no further active metabolites, and serum levels predict both response and toxicity",
        "It undergoes no hepatic metabolism whatsoever",
        "Renal excretion is its sole elimination route, making levels dose-proportional"
      ],
      correctIndex: 1,
      explanation: "Katzung's kinetic point: the secondary amine TCAs (desipramine, nortriptyline) have linear kinetics, no further active metabolites and a wide therapeutic window, so a measured level genuinely predicts clinical state. TCAs are highly protein bound and hepatically metabolised, and only about 5% leaves the body unchanged in urine — the renal claim is backwards. This is the kinetic foundation of nortriptyline's unique level-guided dosing.",
      afterSectionId: "timeline",
    },
    {
      id: "tca-nor-03",
      question: "A 38-year-old has taken nortriptyline 25 mg nightly for 4 weeks for depression: no benefit, no side effects. Plasma level is 38 ng/mL. The most appropriate step is:",
      options: [
        "Declare nortriptyline a failure and stop all treatment",
        "Add fluoxetine to push the level up conveniently",
        "Increase the dose — the level is below the 50-150 ng/mL therapeutic window, so nortriptyline has not yet been truly trialled",
        "Switch to imipramine, which has a much wider therapeutic window"
      ],
      correctIndex: 2,
      explanation: "Nortriptyline is the one antidepressant with a genuinely established therapeutic window of roughly 50-150 ng/mL; a level of 38 ng/mL means the trial was under-dosed, so titrating upward is correct before declaring failure. Using fluoxetine as a 'level booster' is the unpredictable 2D6 hack — dangerous and not a dosing strategy. Pearl: window logic cuts both ways — levels above the window carry toxicity, not extra benefit.",
      afterSectionId: "timeline",
    },
    {
      id: "tca-nor-04",
      question: "A 60-year-old man 6 weeks after an uncomplicated MI develops a moderate depressive episode and has not responded adequately to an SSRI. If a TCA must be used, the best cardiac choice is:",
      options: [
        "Amitriptyline",
        "Dothiepin",
        "Nortriptyline",
        "Doxepin — its H1 blockade protects the myocardium"
      ],
      correctIndex: 2,
      explanation: "Among TCAs, nortriptyline showed the best cardiac tolerability in post-MI cohorts — the least conduction and arrhythmia trouble — making it the default TCA when heart disease constrains the choice (with ECG monitoring still mandatory). Amitriptyline and dothiepin sit at the dangerous end for cardiac and overdose risk, and H1 blockade offers no myocardial protection whatsoever. Pearl: even the 'safest' TCA is still second-line after revascularisation-era SSRIs — avoid TCAs in the acute post-MI phase.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "tca-nor-05",
      question: "Adding paroxetine to a stable nortriptyline regimen will predictably:",
      options: [
        "Lower nortriptyline levels by enzyme induction",
        "Raise nortriptyline levels — paroxetine is a potent CYP2D6 inhibitor",
        "Leave levels unchanged — the two drugs use different enzyme systems",
        "Raise levels only in ultrarapid 2D6 metabolisers"
      ],
      correctIndex: 1,
      explanation: "Paroxetine (with fluoxetine) is the strongest SSRI inhibitor of CYP2D6, the enzyme that clears nortriptyline — levels rise dramatically and sometimes unpredictably, so the combination needs dose cuts, level checks or avoidance. Induction is the wrong direction, 2D6 is exactly the shared system, and the interaction matters across phenotypes, not only in ultrarapid metabolisers. This single pair explains a large share of real-world TCA toxicity reports.",
      afterSectionId: "neural-pathways",
    },
    {
      id: "tca-nor-06",
      question: "A 45-year-old on nortriptyline 100 mg (plasma level 185 ng/mL) reports dry mouth, fine tremor and palpitations. ECG shows QTc 440 ms and QRS 90 ms, rhythm sinus. The best management is:",
      options: [
        "Continue the same dose — the level is acceptable",
        "Double the dose to convert non-response into response",
        "Reduce the dose — the level is above the 50-150 ng/mL window and toxicity signs are present",
        "Give immediate IV sodium bicarbonate"
      ],
      correctIndex: 2,
      explanation: "A level above the therapeutic window plus clinical anticholinergic-adrenergic signs is the textbook indication for dose reduction and a recheck — more drug means more toxicity, not more benefit. Bicarbonate is the overdose antidote for widened conduction; at QRS 90 ms with stable rhythm there is no such indication, and calling the level 'acceptable' ignores both the number and the symptoms. This is the mirror image of the under-dosed level question — window logic in the toxic direction.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-nor-07",
      question: "A 70-year-old woman on amitriptyline 25 mg for chronic pain has daytime sedation, constipation and a near-fall. Her physician wants to retain TCA efficacy with less anticholinergic and orthostatic burden. The best switch is to:",
      options: [
        "Nortriptyline",
        "Trimipramine",
        "Dothiepin",
        "Clomipramine"
      ],
      correctIndex: 0,
      explanation: "Moving from a tertiary amine (amitriptyline) to its secondary-amine metabolite nortriptyline keeps most of the analgesic-antidepressant action while shedding muscarinic, sedative and orthostatic load — Indian texts note postural hypotension is less severe with the desipramine-like (secondary amine) drugs. Trimipramine and dothiepin are more sedating, and clomipramine adds anticholinergic and seizure concerns. This metabolite-switch is the standard geriatric manoeuvre in TCA-based pain management.",
      afterSectionId: "quick-facts",
    },
    {
      id: "tca-nor-08",
      question: "The one antidepressant for which therapeutic plasma-level monitoring is genuinely established in routine practice is:",
      options: [
        "Sertraline",
        "Fluoxetine",
        "Venlafaxine",
        "Nortriptyline (with desipramine the other level-measurable secondary amine)"
      ],
      correctIndex: 3,
      explanation: "Nortriptyline's defined 50-150 ng/mL window plus its linear kinetics make level-guided dosing genuinely useful — the flagship exception to 'antidepressants are never level-monitored'. SSRIs and SNRIs have flat dose-response curves and wide windows, so their levels add nothing actionable. Exam contrast to remember: TCAs are measurable because of their window and kinetics; modern antidepressants are not because of theirs.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-nortriptyline-01",
      question: "Nortriptyline is the TCA with the best-established plasma level monitoring. What is its accepted therapeutic range?",
      options: [
        "5-20 ng/mL",
        "200-400 ng/mL",
        "500-1000 ng/mL",
        "50-150 ng/mL"
      ],
      correctIndex: 3,
      explanation: "Nortriptyline has a comparatively narrow therapeutic window of roughly 50-150 ng/mL, above which adverse effects climb while efficacy does not. Levels above about 500 ng/mL are considered severely toxic; this is why nortriptyline is the classic TCA for therapeutic drug monitoring questions.",
      afterSectionId: "high-yield-summary",
    },
  ],
  activeRecallQuestions: [
    {
      question: "State the mechanism of action of Nortriptyline in two sentences.",
      answer: "Nortriptyline inhibits norepinephrine reuptake preferentially with a gentler receptor-binding profile than amitriptyline: efficacy with the most manageable adverse-effect set of the TCAs. Net effect: Monoamine reuptake inhibition plus receptor binding producing the classic tricyclic profile.",
      topic: "Mechanism",
    },
    {
      question: "List the key uses of Nortriptyline.",
      answer: "Depression, Neuropathic pain, Post-myocardial-infarction depression, Smoking cessation (adjunct, historic). (FDA-approved uses should be distinguished from off-label uses in viva answers.)",
      topic: "Indications",
    },
    {
      question: "Name the most clinically important safety issue of Nortriptyline and how you would manage it.",
      answer: "Cardiotoxicity in overdose (the TCA catastrophe): Wide QRS, arrhythmias, hypotension, seizures; the reason TCAs require safe dispensing; the deadliest of the classic antidepressants in overdose. Management: Small quantities; sodium bicarbonate for QRS widening; ICU care.",
      topic: "Safety",
    },
    {
      question: "What monitoring does a patient on Nortriptyline require?",
      answer: "ECG (Baseline in over-40s and all with cardiac history); Blood pressure (orthostatic) (Baseline and titration); Tricyclic blood level where available (When response is poor or adverse effects prominent); Anticholinergic and falls review (elderly) (Every visit)",
      topic: "Monitoring",
    },
    {
      question: "Share one clinical pearl about Nortriptyline that separates safe prescribers from unsafe ones.",
      answer: "The therapeutic-window legend: 50-150 ng/mL; too little is ineffective and too MUCH loses efficacy (the curvilinear response unique to nortriptyline).",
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
      checkpoint: "You now know what Nortriptyline is, what it treats, and how it connects to the broader neuroscience.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Where does it act?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand how Nortriptyline works, from molecular target to clinical effect timeline.",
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
      checkpoint: "You can prescribe Nortriptyline safely: indications, side effects, contraindications, and monitoring are mapped.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it used in Indian practice?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian availability, cost context, and practical workflow for Nortriptyline.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, cases, and comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam content, worked a case, and compared Nortriptyline with alternatives.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you answered the recall questions unaided, you have exam-level mastery of Nortriptyline.",
    },
  ],
  /* ---- Prescriber's Guide (Stahl layer) ---- */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017)",
    onsetTimeline: [
      "Sedative effects night one; antidepressant response 2-4 weeks at therapeutic dose.",
    ],
    ifItWorks: [
      "Continue Nortriptyline at the lowest effective dose for the guideline-recommended duration for the condition treated.",
      "Review adherence, adverse effects, and function at every visit.",
    ],
    ifItDoesNotWork: [
      "Confirm adherence and allow an adequate trial of Nortriptyline (4–6 weeks at target dose) before judging response.",
      "Re-check the diagnosis and consider comorbidities before switching.",
    ],
    augmentationCombos: [
      "Combine with guideline-appropriate agents for the underlying condition rather than stacking same-mechanism drugs.",
    ],
    testsBeforeStarting: [
      "Baseline weight, blood pressure, and relevant labs per class guidance before starting.",
    ],
    sideEffectLogic: [
      "Adverse effects of Nortriptyline follow directly from its receptor and organ effects: predict them from the mechanism.",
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
        starting: "25 mg at bedtime",
        titration: "Increase by 25 mg every 3-7 days",
        target: "75-150 mg/day",
        max: "150 mg/day (level-limited)",
      },
    ],
    dosageForms: ["Capsules 10, 25, 50, 75 mg", "Oral solution 10 mg/5 mL"],
    dosingTips: [
      "Bedtime-weighted dosing.",
      "ECG before starting in over-40s.",
      "Small safe quantities in suicidal patients.",
    ],
    overdose: [
      "Overdose with Nortriptyline is managed supportively: no specific antidote.",
      "Activated charcoal if early; cardiac and respiratory monitoring as indicated by the class.",
    ],
    longTermUse: "Long-term safety of Nortriptyline is established for its approved uses; periodic review of dose necessity and adverse effects is standard.",
    habitForming: "Not considered habit-forming.",
    howToStop: [
      "Taper gradually under medical supervision rather than stopping abruptly.",
    ],
    pharmacokinetics: [
      "Half-life: 16-90 hours (mean ~26)..",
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
      "The TCA survivor: level-guided, post-MI-safe, pain-effective",
    ],
    potentialDisadvantages: [
      "See adverse effects section: the main disadvantages of Nortriptyline are its key side effects.",
    ],
    primaryTargetSymptoms: ["Major depression", "Anxiety spectrum", "Neuropathic pain (agent-specific)", "Enuresis/ADHD (agent-specific)"],
    pearls: [
      "The therapeutic-window legend: 50-150 ng/mL; too little is ineffective and too MUCH loses efficacy (the curvilinear response unique to nortriptyline).",
      "The post-MI paradox: the safest antidepressant after myocardial infarction is a tricyclic; nortriptyline's prospective data remain unmatched by the SSRI era.",
      "Amitriptyline's metabolite, market-ready: less sedation, less anticholinergic, same pain efficacy; the refinement that kept TCAs prescribable.",
      "Level-checking culture: the only TCA where 'check the level' is routine practice, under-dosing and non-response are diagnosable.",
      "10-hydroxynortriptyline is the metabolite that marks the curvilinear window: the pharmacology behind the level discipline.",
    ],
  },
  /* ---- Metadata ---- */
  lastReviewed: "2026-09-21",
  reviewers: [
    "Content reviewed against Stahl's Essential Psychopharmacology: The Prescriber's Guide, 6th ed. (2017); facts are paraphrased, not reproduced.",
  ],
};
