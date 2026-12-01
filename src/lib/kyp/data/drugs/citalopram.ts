import type { Drug } from "../types";

/**
 * Citalopram — canonical drug page data.
 *
 * Structured to mirror the sertraline / escitalopram template exactly so every
 * section of /app/drugs/[slug]/page.tsx renders without modification.
 *
 * Citalopram is the racemic parent of escitalopram. It is pharmacologically
 * distinct from its S-enantiomer in one critical way: roughly half the dose
 * (the R-enantiomer) is essentially inactive at SERT yet contributes
 * disproportionately to hERG channel blockade and QTc prolongation. The 2011
 * FDA Drug Safety Communication — which capped dosing at 40 mg/day (20 mg/day
 * in elderly, hepatic impairment, and CYP2C19 poor metabolisers) — is the
 * single highest-yield exam fact about this drug.
 *
 * Sources consulted:
 *   - Katzung Basic & Clinical Pharmacology, 16th edition
 *   - Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th edition
 *   - FDA Prescribing Information for CELEXA (citalopram hydrobromide)
 *   - FDA Drug Safety Communication (2011): abnormal heart rhythms associated
 *     with high doses of citalopram — dose cap and QTc warning
 *   - NICE Clinical Guideline CG91 (Depression in adults)
 *   - APA Practice Guideline for the Treatment of Patients with Major Depressive Disorder
 *
 * Last reviewed: 2026-07-13
 */
export const citalopram: Drug = {
  /* ---- Identity ---- */
  slug: "citalopram",
  genericName: "Citalopram",
  brandNames: ["Celexa", "Cipramil", "Celapram"],
  drugClass: "ssri",
  drugClassLabel: "SSRI",
  drugClassFullName: "Selective Serotonin Reuptake Inhibitor",

  /* ---- Learning path (breadcrumb) ---- */
  learningPath: ["Psychiatry", "Antidepressants", "SSRIs", "Citalopram"],

  /* ---- Hero / summary ---- */
  tagline:
    "The racemic parent of escitalopram: an effective SSRI whose dose is capped by dose-dependent QTc prolongation driven by the inactive R-enantiomer.",
  summary:
    "Citalopram is a racemic mixture of two enantiomers: S-citalopram (the pharmacologically active serotonin transporter blocker) and R-citalopram (essentially inactive at SERT but a meaningful blocker of the hERG potassium channel). The S-enantiomer does the antidepressant work; the R-enantiomer does most of the QTc damage. This stereochemistry is the entire reason escitalopram (the isolated S-enantiomer) was developed. In 2011, the FDA capped citalopram at 40 mg/day (down from 60 mg) and at 20 mg/day in patients older than 60, those with hepatic impairment, CYP2C19 poor metabolisers, and patients taking CYP2C19 inhibitors, after post-marketing data linked higher doses to QTc prolongation and torsades de pointes. Citalopram is FDA-approved only for major depressive disorder in adults. It is NOT approved for paediatric depression (unlike fluoxetine and escitalopram). It is metabolised primarily by CYP2C19, has a half-life of ~35 hours, and is generally well tolerated at appropriately capped doses.",
  estimatedReadTime: "16 min read",
  yieldRating: "high",
  primaryAudience: "medical",

  /* ---- Learning objectives ---- */
  learningObjectives: [
    "Explain why citalopram is a racemic mixture, identify which enantiomer is responsible for SERT blockade (S) versus hERG blockade (R), and articulate why escitalopram was developed as the S-only successor.",
    "Describe the mechanism of action (from acute SERT blockade to chronic 5-HT1A autoreceptor desensitisation) and why the clinical antidepressant effect is delayed 4–6 weeks despite rapid pharmacological action.",
    "Apply the FDA dose-capping rules: 40 mg/day maximum in adults; 20 mg/day maximum in patients >60 years, hepatic impairment, CYP2C19 poor metabolisers, and patients taking CYP2C19 inhibitors (e.g. omeprazole, fluvoxamine).",
    "Design an ECG and electrolyte monitoring plan for patients on citalopram, particularly at doses >20 mg, in the elderly, and in those on other QTc-prolonging drugs.",
    "Compare citalopram with escitalopram, sertraline, fluoxetine, and paroxetine, and articulate when the cheaper racemic drug is acceptable versus when the S-enantiomer is preferred.",
    "Recognise and manage the serious SSRI adverse effects: serotonin syndrome, SIADH, suicidality in patients under 25, abnormal bleeding, activation of mania, and discontinuation syndrome.",
  ],

  /* ---- Mechanism ---- */
  mechanism: {
    summary:
      "Citalopram is a racemic SSRI. The S-enantiomer selectively blocks the serotonin transporter (SERT); the R-enantiomer is essentially inactive at SERT but blocks the hERG potassium channel, producing dose-dependent QTc prolongation.",
    molecularTarget: "SERT (SLC6A4 (serotonin transporter)) via the S-enantiomer; hERG (KCNH2) potassium channel, via the R-enantiomer",
    effect:
      "Acute (S-enantiomer): increased synaptic serotonin. Chronic (2–6 weeks): desensitisation of 5-HT1A somatodendritic autoreceptors in the raphe nuclei, increased serotonergic throughput to the prefrontal cortex, and upregulation of BDNF in the hippocampus. Parallel off-target (R-enantiomer): hERG blockade → delayed ventricular repolarisation → QTc prolongation, dose-dependently.",
    steps: [
      "Citalopram is administered as a racemate: a 1:1 mixture of S-citalopram and R-citalopram. Only the S-enantiomer has clinically meaningful affinity for SERT; the R-enantiomer is essentially inactive at the transporter.",
      "S-citalopram binds the serotonin transporter (SERT) on the presynaptic neuron, blocking reuptake of serotonin from the synaptic cleft. Acute blockade raises synaptic serotonin concentration within hours.",
      "Somatodendritic 5-HT1A autoreceptors in the raphe nuclei detect the rise in serotonin and initially inhibit further serotonin release, which is why acute pharmacology does not immediately translate into mood benefit.",
      "Over 7–14 days, 5-HT1A autoreceptors gradually desensitise: removing the brake on serotonin firing.",
      "Serotonergic throughput from the raphe nuclei to the prefrontal cortex, amygdala, and hippocampus increases. Downstream neuroadaptive changes occur over 2–6 weeks: increased BDNF expression, hippocampal neurogenesis, and postsynaptic receptor downregulation; these delayed adaptations correlate with clinical antidepressant and anxiolytic effects.",
      "In parallel, the R-enantiomer (present in equal amount to the S-enantiomer in the racemate) blocks the hERG (KCNH2) potassium channel responsible for the rapid delayed-rectifier current (IKr) in cardiac ventricular myocytes. Blocking IKr delays phase 3 repolarisation, prolonging the QT interval on the surface ECG in a dose-dependent fashion. At supratherapeutic or high therapeutic doses this can precipitate torsades de pointes.",
      "Because half of every citalopram dose (the R-enantiomer) is essentially 'wasted' therapeutically but contributes fully to cardiac risk, the racemate is intrinsically less efficient than its isolated S-enantiomer (escitalopram). This is the pharmacological rationale for the existence of escitalopram.",
    ],
    pharmacokinetics:
      "Well absorbed orally (bioavailability ~80%). Peak plasma at 4 hours. Food does not significantly affect absorption. Protein binding ~80%. Volume of distribution ~12 L/kg. Steady state reached in ~7–10 days. The racemate reaches equivalent peak concentrations of both enantiomers, but R-citalopram accumulates slightly more than S-citalopram at steady state, which may contribute to the QTc signal at higher doses.",
    halfLife: "Approximately 35 hours (range 30–40 hours) for the parent racemate: longer than escitalopram's 27–32 hours.",
    activeMetabolite:
      "N-desmethylcitalopram (DCT) and N-didemethylcitalopram (DDCT), both weakly active at SERT and present at much lower concentrations than the parent. DDCT has notable hERG channel affinity and was historically implicated in cardiotoxicity at supratherapeutic doses; the FDA label change in 2011 was in part driven by this signal. Both metabolites contribute negligibly to clinical efficacy.",
    metabolism:
      "Hepatic CYP2C19 (primary), CYP3A4 and CYP2D6 (minor). CYP2C19 poor metabolisers achieve ~2-fold higher plasma concentrations of citalopram; hence the 20 mg/day dose cap in this population. Less CYP inhibition than fluoxetine or paroxetine, but more than escitalopram.",
    excretion: "Roughly 10% renal as unchanged drug; metabolites excreted predominantly in urine (~80%) with a smaller faecal component.",
  },

  /* ---- Mechanism visual flow ---- */
  mechanismFlow: {
    nodes: [
      { id: "presynaptic", label: "Presynaptic neuron", sublabel: "Raphe nuclei: synthesises serotonin", variant: "input" },
      { id: "serotonin", label: "Serotonin (5-HT)", sublabel: "Released into synaptic cleft", variant: "process" },
      { id: "sert", label: "SERT transporter", sublabel: "Normally reuptakes serotonin", variant: "target" },
      { id: "racemate", label: "Citalopram (racemic)", sublabel: "1:1 mixture of S- and R-enantiomers", variant: "input" },
      { id: "s_enantiomer", label: "S-enantiomer", sublabel: "Active at SERT", variant: "inhibit" },
      { id: "r_enantiomer", label: "R-enantiomer", sublabel: "Inactive at SERT", variant: "process" },
      { id: "cleft", label: "↑ Synaptic 5-HT", sublabel: "More serotonin available", variant: "output" },
      { id: "autoreceptor", label: "5-HT1A autoreceptor", sublabel: "Initially brakes firing", variant: "process" },
      { id: "desensitised", label: "Autoreceptors desensitise", sublabel: "Days 7–14: brake removed", variant: "output" },
      { id: "bdnf", label: "↑ BDNF + neurogenesis", sublabel: "Weeks 2–6: antidepressant effect", variant: "output" },
      { id: "herg", label: "hERG (KCNH2) channel", sublabel: "Cardiac IKr current", variant: "target" },
      { id: "qtc", label: "QTc prolongation", sublabel: "Dose-dependent: risk of torsades", variant: "output" },
    ],
    edges: [
      { from: "presynaptic", to: "serotonin", label: "releases" },
      { from: "serotonin", to: "sert", label: "reuptake" },
      { from: "racemate", to: "s_enantiomer", label: "50% of dose" },
      { from: "racemate", to: "r_enantiomer", label: "50% of dose" },
      { from: "s_enantiomer", to: "sert", type: "inhibit", label: "blocks (therapeutic)" },
      { from: "serotonin", to: "cleft", label: "accumulates" },
      { from: "cleft", to: "autoreceptor", label: "detects" },
      { from: "autoreceptor", to: "desensitised", label: "over 7–14 days" },
      { from: "desensitised", to: "bdnf", label: "weeks 2–6" },
      { from: "r_enantiomer", to: "herg", type: "inhibit", label: "blocks hERG (off-target)" },
      { from: "herg", to: "qtc", label: "delayed repolarisation" },
    ],
    caption:
      "Citalopram is a racemate. The S-enantiomer drives SERT blockade (therapeutic); the R-enantiomer drives hERG blockade (QTc). This is why escitalopram (S-only) was developed, to separate the therapeutic enantiomer from the cardiotoxic one. The 2011 FDA label change (60 mg → 40 mg max) followed directly from this QTc signal.",
  },

  /* ---- Neuroscience mapping ---- */
  neurotransmitters: ["Serotonin (5-HT)"],
  receptors: ["SERT (serotonin transporter). S-enantiomer", "hERG / KCNH2 potassium channel. R-enantiomer", "5-HT1A (autoreceptor, desensitises)", "5-HT2C", "5-HT7"],
  brainRegionIds: ["raphe-nuclei", "prefrontal-cortex", "amygdala", "hippocampus"],
  pathwayIds: [], // SSRIs act on the diffuse serotonergic projection system, not the 4 named dopamine pathways

  /* ---- Clinical ---- */
  indications: [
    {
      name: "Major Depressive Disorder (MDD)",
      status: "fda-approved",
      description: "FDA-approved for adults only. NOT approved for paediatric depression (unlike fluoxetine ≥8 yrs and escitalopram ≥12 yrs). Start at 20 mg/day; may increase to 40 mg/day after ≥1 week if needed. 20 mg/day is the maximum in patients >60 years, with hepatic impairment, who are CYP2C19 poor metabolisers, or who are taking a CYP2C19 inhibitor.",
      ageGroup: "Adults only",
    },
    {
      name: "Generalised Anxiety Disorder (GAD)",
      status: "off-label",
      description: "Widely used off-label; SSRIs are first-line for GAD per NICE guidance, though citalopram lacks a specific FDA indication. Onset of anxiolytic benefit typically 4–6 weeks.",
    },
    {
      name: "Panic Disorder",
      status: "off-label",
      description: "Effective off-label; reduces frequency and intensity of panic attacks. Start at 10 mg/day (lower than for depression) to avoid early activation, titrate to 20–40 mg/day.",
    },
    {
      name: "Obsessive-Compulsive Disorder (OCD)",
      status: "off-label",
      description: "Used off-label, particularly when escitalopram, sertraline, or fluvoxamine are not suitable. Higher doses (up to the 40 mg cap) are typically required, limiting its utility in OCD where higher SSRI doses are often needed.",
    },
    {
      name: "Premenstrual Dysphoric Disorder (PMDD)",
      status: "off-label",
      description: "Effective off-label, either continuously or intermittently (luteal phase only). As with other SSRIs, intermittent dosing works because onset of serotonergic effect on PMDD symptoms is rapid (days).",
    },
    {
      name: "Social Anxiety Disorder & PTSD",
      status: "off-label",
      description: "Used off-label for social anxiety disorder and post-traumatic stress disorder. Sertraline and paroxetine are FDA-approved alternatives for these indications.",
    },
  ],

  contraindications: [
    {
      name: "MAOI coadministration",
      severity: "absolute",
      rationale:
        "Combining with MAOIs (including phenelzine, tranylcypromine, selegiline >10 mg/day, linezolid, methylene blue) causes potentially fatal serotonin syndrome. At least 14 days must elapse between discontinuation of an MAOI and initiation of citalopram, and vice versa.",
    },
    {
      name: "Pimozide",
      severity: "absolute",
      rationale:
        "Contraindicated due to combined QTc prolongation (both pimozide and citalopram prolong QTc) and risk of torsades de pointes. Citalopram also inhibits CYP2C19, raising pimozide levels.",
    },
    {
      name: "Congenital long-QT syndrome",
      severity: "absolute",
      rationale:
        "Patients with congenital long-QT syndrome are at baseline risk of torsades de pointes. Any additional QTc-prolonging drug is contraindicated.",
    },
    {
      name: "Other QTc-prolonging drugs (class IA/III antiarrhythmics, antipsychotics, macrolides, fluoroquinolones)",
      severity: "relative",
      rationale:
        "Additive QTc prolongation significantly increases torsades de pointes risk. Avoid combination where possible; if unavoidable, monitor ECG and electrolytes closely and use the lowest effective citalopram dose.",
    },
    {
      name: "Known hypersensitivity to citalopram or escitalopram",
      severity: "absolute",
      rationale: "Anaphylaxis and angioedema have been reported. Cross-reactivity with escitalopram is expected given shared structure.",
    },
    {
      name: "Significant hypokalaemia or hypomagnesaemia (uncorrected)",
      severity: "relative",
      rationale:
        "Hypokalaemia and hypomagnesaemia both independently prolong QTc and potentiate the torsades risk of citalopram. Correct electrolytes before initiation.",
    },
  ],

  blackBoxWarnings: [
    {
      title: "Suicidal Thoughts and Behaviours — Children, Adolescents, and Young Adults",
      text:
        "Antidepressants increased the risk of suicidal thinking and behaviour (suicidality) in short-term studies in children, adolescents, and young adults with Major Depressive Disorder (MDD) and other psychiatric disorders. Citalopram is NOT approved for paediatric depression. Anyone considering the use of citalopram in a child, adolescent, or young adult must balance this risk with the clinical need. Patients of all ages should be monitored closely for clinical worsening, suicidality, or unusual changes in behaviour, especially during the first 1–2 months of therapy and during dose changes. A second boxed warning addresses dose-dependent QTc prolongation and torsades de pointes (see Contraindications and Monitoring).",
    },
  ],

  /* ---- Side effects ---- */
  commonSideEffects: [
    {
      name: "Nausea & GI upset",
      frequency: "very-common",
      severity: "mild",
      description: "Dose-dependent, typically resolves after 1–2 weeks. Taking with food reduces severity.",
      management: "Take with food. Split dosing. Consider temporary dose reduction.",
    },
    {
      name: "Sexual dysfunction",
      frequency: "very-common",
      severity: "moderate",
      description: "Decreased libido, delayed orgasm/anorgasmia, erectile dysfunction. Often unreported by patients and undertreated. Class effect of all SSRIs.",
      management: "Dose reduction if possible. Add bupropion XL 150 mg/day. Consider switch to bupropion or mirtazapine. Sildenafil for erectile component.",
      sideEffectId: "sexual-dysfunction",
    },
    {
      name: "Insomnia or somnolence",
      frequency: "common",
      severity: "mild",
      description: "Either can occur; citalopram is generally mildly activating. Morning dosing preferred if activating.",
      management: "If activating → take in morning. If sedating → take at night. If severe, consider switch to escitalopram.",
    },
    {
      name: "Headache",
      frequency: "common",
      severity: "mild",
      description: "Usually transient in the first 1–2 weeks. Differentiate from serotonin syndrome (which includes hyperreflexia and clonus).",
      management: "Paracetamol is safe. Avoid NSAIDs (bleeding risk).",
    },
    {
      name: "Dry mouth",
      frequency: "common",
      severity: "mild",
      description: "Mild effect. Sip water, sugar-free gum.",
    },
    {
      name: "Sweating",
      frequency: "common",
      severity: "mild",
      description: "Particularly nocturnal. Likely serotonergic effect on hypothalamic thermoregulation. Distressing but benign.",
    },
    {
      name: "Diarrhoea",
      frequency: "common",
      severity: "mild",
      description: "Serotonin acts on 5-HT3 receptors in the gut. Usually transient.",
    },
    {
      name: "Dizziness",
      frequency: "common",
      severity: "mild",
      description: "Usually mild and transient. If persistent or severe, evaluate for hyponatraemia or QTc-related arrhythmia.",
    },
    {
      name: "Upper respiratory tract infection",
      frequency: "common",
      severity: "mild",
      description: "Reported in clinical trials at slightly higher rates than placebo: clinical significance unclear.",
    },
  ],

  seriousSideEffects: [
    {
      name: "QTc Prolongation (signature risk)",
      frequency: "uncommon",
      severity: "severe",
      description:
        "Dose-dependent prolongation of the QT interval on surface ECG, driven primarily by the R-enantiomer's blockade of the hERG (KCNH2) potassium channel. Mean QTc prolongation at 20 mg is ~8 ms, at 40 mg ~12 ms, and at 60 mg ~18 ms (versus placebo). Above 40 mg/day the torsades risk becomes clinically meaningful. This is the rationale for the 2011 FDA label change capping the dose at 40 mg/day (20 mg/day in elderly, hepatic impairment, CYP2C19 poor metabolisers, or patients on CYP2C19 inhibitors).",
      management:
        "Cap dose at 40 mg/day (20 mg/day in elderly, hepatic impairment, CYP2C19 PM, or with CYP2C19 inhibitors). Check baseline ECG in patients with risk factors and a follow-up ECG after dose escalation above 20 mg. Correct hypokalaemia and hypomagnesaemia. Avoid other QTc-prolonging drugs. Discontinue if QTc >500 ms or increases >60 ms from baseline.",
      sideEffectId: "qtc-prolongation",
    },
    {
      name: "Torsades de pointes",
      frequency: "rare",
      severity: "life-threatening",
      description:
        "Polymorphic ventricular tachycardia that can degenerate into ventricular fibrillation and sudden cardiac death. Risk is highest at supratherapeutic doses (>40 mg/day), in patients with hypokalaemia/hypomagnesaemia, congenital long-QT syndrome, or those on other QTc-prolonging drugs. Female sex and bradycardia are additional risk factors.",
      management:
        "Stop citalopram immediately. IV magnesium sulfate (2 g bolus) is first-line. Correct electrolytes. Cardiology consult; may need overdrive pacing or isoproterenol if bradycardia-dependent. ICU admission.",
    },
    {
      name: "Serotonin Syndrome",
      frequency: "rare",
      severity: "life-threatening",
      description:
        "Triad of mental status change (agitation, confusion), autonomic instability (hyperthermia, tachycardia, hypertension, diaphoresis), and neuromuscular excitation (clonus, hyperreflexia, rigidity). Onset usually within 24 hours of initiating, increasing, or combining serotonergic agents.",
      management:
        "Discontinue citalopram immediately. Supportive care: cooling, benzodiazepines for agitation. Cyproheptadine (5-HT2A antagonist) in severe cases. ICU admission for hyperthermia >41°C.",
      sideEffectId: "serotonin-syndrome",
    },
    {
      name: "SIADH / Hyponatraemia",
      frequency: "uncommon",
      severity: "severe",
      description:
        "Syndrome of inappropriate antidiuretic hormone. Risk highest in elderly, females, and during first 2 weeks. Presents as headache, nausea, confusion, seizures.",
      management:
        "Check serum sodium at baseline and within 2 weeks for high-risk patients. Fluid restrict. Hypertonic saline if seizures or Na <120 mmol/L.",
    },
    {
      name: "Increased suicidality (under 25)",
      frequency: "uncommon",
      severity: "severe",
      description:
        "Black-box warning. Risk highest in first 1–2 months and during dose changes. Patients under 25 are at greatest risk. Citalopram is NOT approved for paediatric depression.",
      management:
        "Weekly contact during first month. Warn patient and family to watch for agitation, irritability, or new suicidal thoughts. Document informed consent.",
    },
    {
      name: "Abnormal bleeding",
      frequency: "uncommon",
      severity: "moderate",
      description:
        "Serotonin is stored in platelets and is essential for aggregation. SSRIs deplete platelet serotonin within 2 weeks, impairing clotting. Risk multiplied when combined with NSAIDs, aspirin, or warfarin.",
      management: "Caution in patients with coagulopathy or on anticoagulants. Consider GI protection if combined with NSAIDs.",
    },
    {
      name: "Activation of mania / hypomania",
      frequency: "uncommon",
      severity: "severe",
      description:
        "In patients with undiagnosed bipolar disorder, SSRIs can trigger a manic episode. Screen for personal and family history of bipolar disorder before initiating.",
      management:
        "Discontinue if mania emerges. Screen for bipolar disorder before initiating any antidepressant. Use mood stabiliser first in bipolar depression.",
    },
    {
      name: "Discontinuation syndrome",
      frequency: "common",
      severity: "moderate",
      description:
        "Occurs if stopped abruptly after ≥4 weeks of use. Symptoms: dizziness, 'brain zaps' (paresthesia), nausea, headache, irritability, insomnia. Severity is intermediate among SSRIs: worse than fluoxetine, similar to sertraline, milder than paroxetine/venlafaxine.",
      management:
        "Taper over at least 4 weeks. If symptoms emerge, return to previous dose and taper more slowly. Fluoxetine self-taper (long half-life) can be substituted for shorter half-life SSRIs near end of taper.",
    },
  ],

  /* ---- Safety / monitoring ---- */
  monitoring: [
    {
      parameter: "ECG (QTc)",
      frequency: "Baseline in patients with risk factors (age >60, cardiac disease, electrolyte abnormalities, family history of sudden death, concurrent QTc-prolonging drugs). Repeat ECG after dose escalation above 20 mg and at steady state. Consider serial ECGs in high-risk patients.",
      rationale:
        "Citalopram produces dose-dependent QTc prolongation via R-enantiomer hERG blockade. The 2011 FDA label change reduced the maximum daily dose from 60 mg to 40 mg (and to 20 mg in elderly, hepatic impairment, CYP2C19 poor metabolisers, and those on CYP2C19 inhibitors). Baseline and follow-up ECGs are the cornerstone of risk mitigation.",
    },
    {
      parameter: "Serum potassium and magnesium",
      frequency: "Baseline and periodically in high-risk patients (especially elderly, on diuretics, or with cardiac disease).",
      rationale:
        "Hypokalaemia and hypomagnesaemia independently prolong QTc and dramatically potentiate torsades risk. Correct before initiation and during therapy.",
    },
    {
      parameter: "Mood & suicidality",
      frequency: "Weekly during first month, then every 2–4 weeks until stable.",
      rationale:
        "Black-box warning for suicidality in patients <25. Monitor for clinical worsening, agitation, irritability, or new suicidal thoughts, especially during dose changes.",
    },
    {
      parameter: "Serum sodium",
      frequency: "Baseline in elderly; recheck within 2 weeks if symptomatic.",
      rationale: "SSRIs cause SIADH in ~0.5–1% of patients. Highest risk in elderly females.",
    },
    {
      parameter: "CYP2C19 genotype (if available)",
      frequency: "Once, before initiation or at any time if clinically indicated.",
      rationale:
        "CYP2C19 poor metabolisers achieve ~2-fold higher citalopram plasma concentrations and must have their dose capped at 20 mg/day. Pharmacogenomic testing is increasingly available and is recommended by CPIC guidelines when accessible.",
    },
    {
      parameter: "Response assessment (PHQ-9 / GAD-7)",
      frequency: "Baseline, week 4, week 8, then every 3 months.",
      rationale: "Quantifies response. ≥50% reduction in PHQ-9 = response. PHQ-9 <5 = remission.",
    },
    {
      parameter: "Weight & BMI",
      frequency: "Baseline, 3 months, then every 6 months.",
      rationale: "Mild weight gain may occur long-term. Less than mirtazapine or paroxetine.",
    },
  ],

  interactions: [
    {
      drug: "Other QTc-prolonging drugs: class IA/III antiarrhythmics (quinidine, procainamide, amiodarone, sotalol), antipsychotics (haloperidol, droperidol, ziprasidone, thioridazine), macrolides (erythromycin, clarithromycin), fluoroquinolones (moxifloxacin), antimalarials",
      severity: "major",
      mechanism: "Additive QTc prolongation via independent hERG blockade. Citalopram contributes its own dose-dependent QTc effect: combinations substantially raise torsades de pointes risk.",
      action:
        "Avoid combination wherever possible. If unavoidable, use the lowest effective citalopram dose (≤20 mg if risk factors present), correct electrolytes, and obtain baseline + follow-up ECGs. Consider azithromycin instead of erythromycin/clarithromycin (azithromycin has minimal QTc effect).",
    },
    {
      drug: "MAOIs (phenelzine, tranylcypromine, selegiline, linezolid, methylene blue)",
      severity: "contraindicated",
      mechanism: "MAOIs inhibit serotonin breakdown. Combining with SERT blockade causes massive serotonergic excess → serotonin syndrome.",
      action:
        "Absolute contraindication. Wait 14 days after stopping MAOI before starting citalopram; 14 days after stopping citalopram before starting MAOI.",
    },
    {
      drug: "Pimozide",
      severity: "contraindicated",
      mechanism: "Combined QTc prolongation + CYP2C19-mediated pimozide level elevation → torsades de pointes.",
      action: "Never combine.",
    },
    {
      drug: "CYP2C19 inhibitors: omeprazole, esomeprazole, fluvoxamine, fluoxetine, moclobemide, ticlopidine",
      severity: "moderate",
      mechanism:
        "CYP2C19 is the primary metabolic pathway for citalopram. Inhibition raises citalopram plasma levels ~2-fold, equivalent to being a CYP2C19 poor metaboliser. Higher levels → more QTc prolongation.",
      action:
        "Reduce citalopram maximum dose to 20 mg/day when co-prescribed. Consider pantoprazole (less CYP2C19 inhibition) instead of omeprazole. Monitor for QTc and serotonin toxicity.",
    },
    {
      drug: "Tramadol",
      severity: "major",
      mechanism:
        "Tramadol is a weak serotonin–norepinephrine reuptake inhibitor and inhibits serotonin reuptake. Combined with SSRIs, raises serotonin syndrome risk. Also lowers seizure threshold.",
      action: "Avoid if possible. If unavoidable, use lowest tramadol dose, monitor for serotonin syndrome and seizures.",
    },
    {
      drug: "Triptans (sumatriptan, rizatriptan)",
      severity: "major",
      mechanism: "Triptans are 5-HT1B/1D agonists: additive serotonergic effect.",
      action: "Use cautiously. Monitor for serotonin syndrome, especially in first month of SSRI therapy.",
    },
    {
      drug: "NSAIDs & aspirin",
      severity: "moderate",
      mechanism:
        "SSRIs deplete platelet serotonin → impaired aggregation. NSAIDs cause GI mucosal damage. Combined → ~6× increased risk of upper GI bleeding.",
      action: "Co-prescribe gastroprotection (PPI) in elderly or those with prior GI bleed. Consider paracetamol instead.",
    },
    {
      drug: "Warfarin / DOACs",
      severity: "moderate",
      mechanism: "Additive bleeding risk (platelet effect + anticoagulation).",
      action:
        "Monitor INR closely during SSRI initiation/discontinuation if on warfarin. No specific monitoring needed for DOACs but counsel patient.",
    },
    {
      drug: "St John's Wort",
      severity: "major",
      mechanism: "Herbal SSRI. Additive serotonergic effect.",
      action: "Avoid combination: serotonin syndrome risk.",
    },
    {
      drug: "Drugs that lower seizure threshold (bupropion, tramadol, antipsychotics)",
      severity: "moderate",
      mechanism: "Citalopram lowers seizure threshold at high doses; combinations can precipitate seizures.",
      action: "Use cautiously in patients with epilepsy. Avoid high-dose combinations.",
    },
  ],

  pregnancy: {
    legacyCategory: "C (former FDA category)",
    summary:
      "Citalopram is generally considered acceptable in pregnancy when pharmacotherapy is necessary, but it is NOT the SSRI of choice: sertraline is preferred due to a larger reproductive safety database and the lowest milk/plasma ratio in lactation. Citalopram has not been associated with a specific teratogenic signal (unlike paroxetine, which carries a 1st-trimester cardiac defect signal). Third-trimester use is associated with neonatal adaptation syndrome (jitteriness, respiratory distress, poor feeding) in ~30% of exposed neonates: usually self-limited. Persistent pulmonary hypertension of the newborn (PPHN) has been weakly associated with third-trimester SSRI exposure (absolute risk ~1 in 200). Untreated maternal depression carries significant risks (preterm birth, low birth weight, poor bonding, suicidality). The decision to treat must weigh these against medication risks. The QTc precaution is theoretically relevant in the neonatal period; observe exposed neonates for arrhythmia.",
    lactation:
      "Citalopram is excreted into breast milk in higher concentrations than sertraline or paroxetine (milk/plasma ratio ~3; relative infant dose ~3–5%). Infant serum levels are detectable, and isolated case reports describe infant irritability, sedation, and poor weight gain. Sertraline or paroxetine are preferred SSRIs in breastfeeding. If citalopram is required, monitor the infant for sedation, feeding, and weight gain.",
  },

  renalAdjustment: "No dose adjustment required in mild–moderate renal impairment (CrCl 20–50 mL/min). Limited data in severe renal impairment (CrCl <20 mL/min): use cautiously and at the lower end of the dose range.",

  hepaticAdjustment:
    "Maximum dose 20 mg/day in hepatic impairment (Child-Pugh A and B). The 20 mg cap is mandatory, not optional: hepatic impairment raises citalopram plasma levels and QTc risk. Avoid in severe hepatic impairment (Child-Pugh C) if possible.",

  /* ---- Education ---- */
  patientExplanation:
    "Citalopram is a medicine that helps the brain keep more of a chemical called serotonin available for longer. Serotonin is one of the chemicals your brain uses to regulate mood, anxiety, sleep, and appetite. By keeping more of it active between nerve cells, citalopram helps your brain's mood-regulation system work better, but this doesn't happen immediately. Most people feel some side effects in the first week or two (often nausea, sleep changes, or feeling a bit wired) before the mood benefit builds up over 4–6 weeks. Citalopram is part of a class of medicines called SSRIs. One thing that is special about citalopram is that the maximum dose is capped, for most adults it is 40 mg a day, and for people over 60 or with certain other conditions it is 20 mg a day. This is because higher doses can affect the electrical rhythm of the heart (the QT interval on an ECG). Always tell every doctor, pharmacist, and dentist that you take citalopram so they can check it against any new medicine they prescribe.",

  patientEducationPoints: [
    "Some early changes can happen within 1–2 weeks, but clearer mood benefit often takes 4–6 weeks or longer. Don't stop early just because you don't feel better yet.",
    "Nausea, headache, sleep change, or restlessness may appear before mood benefit. These usually settle within 1–2 weeks. Persistent or severe effects should be discussed with your clinician.",
    "The maximum dose of citalopram is capped for safety. For most adults this is 40 mg a day. If you are over 60, have liver problems, or take certain other medicines (including the common stomach medicine omeprazole), the maximum is 20 mg a day. Never increase your dose beyond what your doctor prescribed.",
    "Citalopram can affect the electrical rhythm of the heart (the QT interval). Tell your doctor about ALL your medicines, especially antibiotics (macrolides like erythromycin/clarithromycin, and fluoroquinolones like ciprofloxacin/moxifloxacin), antipsychotics, heart rhythm medicines, and over-the-counter medicines. Some combinations can be dangerous.",
    "Tell your doctor if you have ever had a heart problem, an irregular heartbeat, fainting spells, or a family member who died suddenly at a young age. They may want to do an ECG (heart tracing) before and during treatment.",
    "Tell your doctor about low potassium or magnesium levels, vomiting, diarrhoea, or taking water pills (diuretics): these can affect heart rhythm and may need a blood test.",
    "Citalopram is not considered addictive in the way alcohol, opioids, or benzodiazepines can be, but stopping suddenly can still cause uncomfortable discontinuation symptoms ('brain zaps', dizziness, irritability). Always come off slowly with your doctor's guidance.",
    "Seek emergency help for signs of serotonin syndrome: high fever, confusion, sweating, agitation, tremor, muscle rigidity or twitching, fast heartbeat, especially after a dose increase or starting a new interacting medicine.",
    "Watch for warning signs in the first month: new or worsening agitation, irritability, anxiety, or suicidal thoughts, particularly if you're under 25. Contact your clinician immediately.",
    "If you miss a dose, take it when you remember unless it is within 8 hours of your next dose. In that case, skip the missed dose. Do not double up. Avoid alcohol: it can worsen sleepiness, mood symptoms, and tolerability.",
  ],

  clinicalPearls: [
    "Citalopram is the racemic parent of escitalopram. The S-enantiomer does the SERT blockade (the antidepressant work); the R-enantiomer is essentially inactive at SERT but blocks hERG and drives QTc prolongation. This stereochemistry is the entire reason escitalopram exists.",
    "The 2011 FDA Drug Safety Communication capped citalopram at 40 mg/day (down from 60 mg) after post-marketing QTc / torsades data. The same communication capped escitalopram at 20 mg/day. This label change is a high-yield exam fact.",
    "20 mg of citalopram is approximately equivalent to 10 mg of escitalopram in SERT blockade, but at equivalent antidepressant doses, escitalopram carries less QTc risk because the R-enantiomer is absent.",
    "Use the 20 mg/day cap in: age >60 years, hepatic impairment (Child-Pugh A/B), CYP2C19 poor metabolisers, and patients taking CYP2C19 inhibitors (omeprazole, esomeprazole, fluvoxamine, fluoxetine, moclobemide). This list is essentially mandatory knowledge for prescribing.",
    "Citalopram is NOT approved for paediatric depression: fluoxetine (≥8 years) and escitalopram (≥12 years) are. The black-box suicidality warning applies particularly strongly in this population.",
    "CYP2C19 is the primary metabolic enzyme (not CYP2D6, as with paroxetine and fluoxetine). CYP2C19 poor metabolisers have ~2× higher plasma levels. Pharmacogenomic testing is increasingly available and is recommended by CPIC when accessible.",
    "Common stomach medicines omeprazole and esomeprazole are CYP2C19 inhibitors and effectively halve the maximum citalopram dose. Use pantoprazole (minimal CYP2C19 inhibition) when a PPI is needed in a patient on citalopram.",
    "Citalopram is generally the cheapest SSRI (generic, off-patent) and remains a reasonable first-line SSRI for adult depression in resource-limited settings or when escitalopram is unavailable: provided the dose-capping rules and QTc precautions are respected.",
    "Sexual dysfunction affects 30–50% of patients on citalopram and is the #1 reason patients stop. Always ask directly: patients rarely volunteer it. Add bupropion XL 150 mg/day or switch to bupropion/mirtazapine if problematic.",
    "ECG monitoring is recommended at baseline and after dose escalation above 20 mg in patients >60, with cardiac disease, electrolyte abnormalities, or on other QTc-prolonging drugs. A QTc >500 ms or an increase >60 ms from baseline warrants dose reduction or discontinuation.",
  ],

  examPearls: [
    "Citalopram = RACEMIC mixture. Escitalopram = S-enantiomer (the active one). The R-enantiomer is essentially inactive at SERT but blocks hERG → QTc prolongation. This single fact underpins the entire clinical distinction.",
    "QTc prolongation is dose-dependent and is the #1 exam fact about citalopram. Mean QTc increase: ~8 ms at 20 mg, ~12 ms at 40 mg, ~18 ms at 60 mg. Above 40 mg/day the torsades risk becomes clinically meaningful.",
    "Maximum dose: 40 mg/day in adults; 20 mg/day in elderly (>60 yrs), hepatic impairment, CYP2C19 poor metabolisers, and patients taking CYP2C19 inhibitors. Memorise this list: it appears on virtually every prescribing exam.",
    "FDA 2011 Drug Safety Communication: maximum daily dose reduced from 60 mg to 40 mg because of QTc / torsades de pointes risk. The same communication capped escitalopram at 20 mg/day. High-yield historical fact.",
    "R-enantiomer → hERG (KCNH2) blockade → delayed ventricular repolarisation → QTc prolongation. S-enantiomer → SERT blockade → antidepressant effect. The two enantiomers have completely different clinically relevant targets.",
    "Metabolism: CYP2C19 (primary), CYP3A4 and CYP2D6 (minor). NOT primarily CYP2D6 (that is paroxetine/fluoxetine). CYP2C19 poor metabolisers have ~2× higher levels.",
    "Citalopram is NOT FDA-approved for paediatric depression (unlike fluoxetine ≥8 yrs and escitalopram ≥12 yrs). The black-box suicidality warning applies.",
    "Avoid combining with other QTc-prolonging drugs: class IA/III antiarrhythmics (amiodarone, sotalol, quinidine), antipsychotics (haloperidol, ziprasidone, thioridazine), macrolides (erythromycin, clarithromycin, consider azithromycin), fluoroquinolones (moxifloxacin).",
    "Common CYP2C19 inhibitors that mandate the 20 mg/day cap: omeprazole, esomeprazole, fluvoxamine, fluoxetine, moclobemide, ticlopidine. Use pantoprazole if a PPI is required.",
    "Half-life: ~35 hours; longer than escitalopram (27–32 h) and paroxetine (21 h), shorter than fluoxetine (1–4 days with norfluoxetine).",
    "Dose equivalence: 20 mg citalopram ≈ 10 mg escitalopram. But at equivalent antidepressant doses, escitalopram has less QTc risk because the R-enantiomer is absent.",
    "Black box warning: suicidality in <25. Citalopram is not approved in paediatric depression, never first-line in a child or adolescent with depression.",
    "Contraindications: MAOIs (14-day washout), pimozide (QTc), congenital long-QT syndrome, known hypersensitivity. Relative: other QTc-prolonging drugs, uncorrected hypokalaemia/hypomagnesaemia.",
  ],

  /* ---- Memory tricks (mnemonics) ---- */
  memoryTricks: [
    {
      title: "CIT. Citalopram signature",
      trick: "Citalopram = Check QTc · Isomers Two (R + S) · Twenty mg in elderly",
      remembers:
        "The three highest-yield citalopram facts: (1) QTc monitoring is essential, (2) it is a racemic mixture of R- and S-enantiomers, (3) the maximum dose in elderly (and other at-risk groups) is 20 mg/day.",
    },
    {
      title: "S does the Serotonin; R Ruins the Rhythm",
      trick: "S-enantiomer = Serotonin (SERT) blockade = antidepressant effect. R-enantiomer = Rhythm (hERG) blockade = QTc prolongation.",
      remembers:
        "Which enantiomer does what. The S-enantiomer is the active antidepressant (and is what escitalopram IS). The R-enantiomer is inactive at SERT but causes the cardiac QT problem, and is what escitalopram deliberately LEFT OUT.",
    },
    {
      title: "40 → 20 → 2011",
      trick: "40 mg max in adults. 20 mg max in Elderly / hepatic / 2C19 poor metabolisers / 2C19 Inhibitors. 2011 = FDA label change (60 → 40).",
      remembers:
        "The full dose-capping rule. Most adults 40 mg/day; four specific groups cap at 20 mg/day; the rule was born in 2011 when the FDA cut the maximum from 60 to 40 mg due to QTc/torsades risk.",
    },
    {
      title: "2C19. Not 2D6",
      trick: "Citalopram is metabolised by 2C19, not 2D6. '2C19 = Citalopram'.",
      remembers:
        "The CYP enzyme. Paroxetine and fluoxetine are the famous CYP2D6 inhibitors; citalopram's primary enzyme is CYP2C19, which is why CYP2C19 inhibitors (omeprazole!) and CYP2C19 poor metaboliser status mandate a 20 mg/day dose cap.",
    },
    {
      title: "OMEPRAZOLE halves the cap",
      trick: "Omeprazole is a CYP2C19 inhibitor → 20 mg/day citalopram cap when co-prescribed. Swap to Pantoprazole to avoid the interaction.",
      remembers:
        "The single most common real-world citalopram interaction. Patients on long-term omeprazole for reflux or GI protection often end up on citalopram, and many prescribers forget to halve the dose cap. Switching to pantoprazole (minimal CYP2C19 inhibition) avoids the issue.",
    },
    {
      title: "Racemic → R-escitalopram problem",
      trick: "Racemic citalopram has the R-enantiomer. Escitalopram is 'escape'-italopram: escape from the R-enantiomer.",
      remembers:
        "Why escitalopram was developed. By isolating the active S-enantiomer, escitalopram delivers the antidepressant effect without the R-enantiomer's hERG/QTc liability: a textbook example of stereochemistry solving a clinical problem.",
    },
  ],

  /* ---- High-yield summary (one-page revision) ---- */
  highYieldSummary: [
    "Class: SSRI; racemic mixture of S-citalopram (active at SERT) and R-citalopram (inactive at SERT, blocks hERG).",
    "Mechanism: S-enantiomer blocks SERT → ↑ synaptic 5-HT → 5-HT1A autoreceptor desensitisation (1–2 weeks) → ↑ BDNF + neurogenesis (4–6 weeks). Parallel: R-enantiomer blocks hERG → QTc prolongation (dose-dependent).",
    "FDA indication: Major Depressive Disorder in ADULTS ONLY (not paediatric). Off-label: GAD, panic, OCD, PMDD, social anxiety, PTSD.",
    "Signature risk: dose-dependent QTc prolongation → torsades de pointes. The defining safety issue of this drug.",
    "Dose caps: 40 mg/day in adults; 20 mg/day in patients >60 yrs, hepatic impairment, CYP2C19 poor metabolisers, or on CYP2C19 inhibitors (omeprazole, esomeprazole, fluvoxamine, fluoxetine, moclobemide).",
    "FDA 2011 label change: 60 mg → 40 mg maximum due to QTc/torsades signal. High-yield historical fact.",
    "Common side effects: nausea, sexual dysfunction (30–50%), insomnia, headache, sweating, diarrhoea.",
    "Serious: QTc prolongation + torsades de pointes (signature), serotonin syndrome, SIADH (elderly females), suicidality <25 (black box), bleeding (platelet), activation of mania, discontinuation syndrome.",
    "Contraindications: MAOIs (14-day washout), pimozide (QTc), congenital long-QT syndrome, hypersensitivity. Relative: other QTc-prolonging drugs, uncorrected hypokalaemia/hypomagnesaemia.",
    "Interactions: QTc-prolonging drugs (amiodarone, sotalol, haloperidol, ziprasidone, macrolides, fluoroquinolones), MAOIs, pimozide, CYP2C19 inhibitors (omeprazole!), tramadol, triptans, NSAIDs/warfarin (bleeding), St John's Wort.",
    "Pharmacokinetics: half-life ~35 h (longer than escitalopram). Metabolised by CYP2C19 (primary), CYP3A4, CYP2D6 (minor). CYP2C19 PMs have ~2× higher levels.",
    "Pregnancy: acceptable but NOT the SSRI of choice (sertraline preferred). Former Category C. Lactation: detectable in infant serum; sertraline/paroxetine preferred in breastfeeding.",
    "Vs escitalopram: 20 mg citalopram ≈ 10 mg escitalopram in SERT blockade, but escitalopram has less QTc risk at equivalent doses (no R-enantiomer).",
    "Monitoring: ECG at baseline + after dose escalation in high-risk patients; K+ and Mg2+; serum Na in elderly; mood/suicidality weekly × 1 month; CYP2C19 genotyping if available; PHQ-9 at baseline/4/8 weeks.",
  ],

  /* ---- Clinical cases (plural — supports multiple cases per drug) ---- */
  clinicalCases: [
    {
      title: "Late-life depression in a 68-year-old man with reflux: why the 20 mg cap and ECG matter",
      presentation:
        "A 68-year-old man presents with 3 months of low mood, anhedonia, early-morning waking, and weight loss. He takes omeprazole 20 mg daily for gastro-oesophageal reflux and has well-controlled hypertension on amlodipine.",
      history:
        "Mr K, a 68-year-old retired teacher, presents to his GP with 3 months of persistent low mood, loss of interest in his grandchildren and gardening, early-morning waking at 4 AM, and 5 kg unintentional weight loss. He feels 'a burden to my wife' and admits to passive death wishes but no active plan. No prior psychiatric history. Past medical history: hypertension (well controlled on amlodipine 5 mg daily), gastro-oesophageal reflux disease (on omeprazole 20 mg daily for 4 years), and a remote appendectomy. No known cardiac disease, no syncope, no family history of sudden cardiac death. He drinks 2–3 units of alcohol per week, does not smoke, no recreational drugs. Lives with his wife of 45 years. PHQ-9 score 18 (moderately severe). GAD-7 score 8 (mild).",
      examination:
        "Alert, oriented, cooperative. Speech slow but normal in content. Mood '3/10', affect congruent. No hallucinations, no delusions, no thought disorder. MoCA 26/30 (mildly reduced, stable from a prior test 2 years ago). Cardiovascular exam: regular rhythm, HR 64, BP 138/82, no murmurs. BMI 24. TSH normal. Basic metabolic panel: Na 138, K 4.1, Mg 0.85 (normal), renal function normal. LFTs normal. Baseline ECG: sinus rhythm, QTc 440 ms (within normal limits for a male).",
      diagnosis:
        "Major Depressive Disorder, single episode, moderate-severe, without psychotic features (ICD-10 F32.2). Differential: vascular depression (given age and hypertension, likely contributor); hypothyroidism-induced depression (TSH normal, excluded); bipolar depression (screen with MDQ, negative). The omeprazole is clinically critical: it is a CYP2C19 inhibitor and therefore caps citalopram at 20 mg/day in this patient.",
      rationale:
        "An SSRI is first-line. Citalopram is acceptable because: (1) the patient is an adult with MDD; (2) generic citalopram is inexpensive and formulary-preferred; (3) the patient's baseline QTc is normal (440 ms), giving a safe margin; (4) the patient is on amlodipine (no QTc liability, unlike some antihypertensives). Crucial constraints: (i) age >60 → 20 mg/day cap; (ii) omeprazole (CYP2C19 inhibitor) → 20 mg/day cap, both independently mandate the same 20 mg ceiling, so the cap is non-negotiable; (iii) baseline and follow-up ECG required because the dose may need titration toward the cap. Sertraline would be a reasonable alternative (less QTc liability, no CYP2C19 cap) but slightly more CYP2D6 interaction; escitalopram would also be reasonable (10 mg cap in this patient) but more expensive. The shared decision was to use citalopram with strict 20 mg/day ceiling and ECG follow-up.",
      management:
        "Started citalopram 10 mg every morning with food (lower than the cap, to assess tolerability). Plan: review at 1 week (tolerability + suicidality + ECG), 2 weeks (serum Na, elderly), 4 weeks (early response, ECG, dose escalation to 20 mg if tolerated and PHQ-9 reduction <30%), 8 weeks (full response assessment, ECG). Counseled: (1) expect side effects before benefit; (2) DO NOT exceed 20 mg/day: explained the QTc rationale and the omeprazole interaction in plain language; (3) tell every clinician he sees that he is on citalopram, especially before any new antibiotic or heart medicine; (4) seek emergency care for palpitations, syncope, or near-syncope; (5) avoid alcohol. Concurrent referral for CBT (NICE recommends combining medication + psychotherapy). Safety plan with crisis contacts documented. Advised to continue omeprazole but consider pantoprazole if a future dose increase is contemplated (avoids the CYP2C19 interaction).",
      outcome:
        "Week 1: mild nausea and sleep disturbance (tolerable, no suicidality, no palpitations). Repeat ECG at week 1: QTc 448 ms (within normal limits, +8 ms from baseline, within the expected effect size at 10 mg/day). Week 2: serum sodium 137 mmol/L (normal). Week 4: nausea settled, sleep improved, PHQ-9 14 (22% reduction, suboptimal). Dose increased to 20 mg/day (the cap for this patient). ECG at week 5 (after 1 week at 20 mg): QTc 458 ms (+18 ms from baseline), still within normal limits but monitored. Week 8: mood 6/10, PHQ-9 7 (61% reduction, treatment response). ECG at week 8: QTc 460 ms (stable from week 5). No palpitations, no syncope. Returned to gardening, playing with grandchildren. CBT ongoing. Plan: continue citalopram 20 mg/day for 9 more months (12 months total from remission), then taper over 6–8 weeks. ECG every 6 months while on therapy, and after any new medication is added.",
      teachingPoints: [
        "Two independent factors (age >60 years AND concurrent omeprazole) both mandated the 20 mg/day cap in this patient. Recognising CYP2C19 inhibitors (omeprazole!) is essential. They are the most commonly missed citalopram interaction in primary care.",
        "Baseline ECG before starting and a follow-up ECG after each dose escalation is the standard of care in elderly patients on citalopram. A QTc increase of 8–18 ms at therapeutic doses is expected; >60 ms or an absolute QTc >500 ms warrants action.",
        "The observed QTc effect (~18 ms at 20 mg) was consistent with published dose-response data. This is precisely the magnitude of effect that led the FDA to cap dosing, and it illustrates why exceeding the cap is dangerous.",
        "Starting at 10 mg rather than 20 mg in an elderly patient reduces early activation and GI side effects, and provides a QTc baseline at the lower dose before titration to the cap.",
        "Switching omeprazole to pantoprazole (minimal CYP2C19 inhibition) is a useful clinical manoeuvre if a patient genuinely needs a higher citalopram dose, though in this elderly patient the 20 mg cap from age alone would still apply.",
      ],
    },
  ],

  /* ---- Comparison tables ---- */
  comparisonTables: [
    {
      title: "Citalopram vs Escitalopram vs Sertraline vs Fluoxetine",
      primaryDrug: "Citalopram",
      rows: [
        {
          attribute: "Stereochemistry",
          primaryValue: "Racemic (R + S enantiomers)",
          comparisons: [
            { drug: "Escitalopram", value: "S-enantiomer only (no R)" },
            { drug: "Sertraline", value: "Single enantiomer (not a racemate)" },
            { drug: "Fluoxetine", value: "Racemic (R + S enantiomers)" },
          ],
        },
        {
          attribute: "QTc prolongation risk",
          primaryValue: "SIGNATURE: dose-dependent (R-enantiomer hERG blockade)",
          comparisons: [
            { drug: "Escitalopram", value: "Lower (no R-enantiomer) but dose still capped" },
            { drug: "Sertraline", value: "Minimal QTc effect at therapeutic doses" },
            { drug: "Fluoxetine", value: "Low but possible in overdose" },
          ],
        },
        {
          attribute: "Maximum daily dose",
          primaryValue: "40 mg/day (20 mg in elderly/hepatic/2C19 PM/2C19 inhibitor co-admin)",
          comparisons: [
            { drug: "Escitalopram", value: "20 mg/day (10 mg in same at-risk groups)" },
            { drug: "Sertraline", value: "200 mg/day (no formal cap)" },
            { drug: "Fluoxetine", value: "80 mg/day (no formal cap)" },
          ],
        },
        {
          attribute: "Primary CYP enzyme",
          primaryValue: "CYP2C19",
          comparisons: [
            { drug: "Escitalopram", value: "CYP2C19 (lowest interaction profile overall)" },
            { drug: "Sertraline", value: "CYP2B6 (primary), 2C19/2D6/3A4 (minor)" },
            { drug: "Fluoxetine", value: "CYP2D6 (potent inhibitor)" },
          ],
        },
        {
          attribute: "Half-life",
          primaryValue: "~35 hours",
          comparisons: [
            { drug: "Escitalopram", value: "27–32 hours" },
            { drug: "Sertraline", value: "26 hours" },
            { drug: "Fluoxetine", value: "1–4 days (with norfluoxetine)" },
          ],
        },
        {
          attribute: "FDA indications",
          primaryValue: "MDD (adults only. NOT paediatric)",
          comparisons: [
            { drug: "Escitalopram", value: "MDD (≥12 yrs), GAD (adults)" },
            { drug: "Sertraline", value: "MDD, OCD, Panic, PTSD, Social Anxiety, PMDD (6 indications)" },
            { drug: "Fluoxetine", value: "MDD (≥8 yrs), OCD (≥8 yrs), Bulimia, Panic, PMDD" },
          ],
        },
        {
          attribute: "Pregnancy / lactation preference",
          primaryValue: "Acceptable but not first-choice (sertraline preferred)",
          comparisons: [
            { drug: "Escitalopram", value: "Acceptable; not first-choice" },
            { drug: "Sertraline", value: "SSRI of choice in pregnancy and lactation" },
            { drug: "Fluoxetine", value: "Safe (longest reproductive safety database)" },
          ],
        },
        {
          attribute: "Sexual dysfunction",
          primaryValue: "Common (30–40%)",
          comparisons: [
            { drug: "Escitalopram", value: "Common (30–40%)" },
            { drug: "Sertraline", value: "Common (30–40%)" },
            { drug: "Fluoxetine", value: "Common (30–40%)" },
          ],
        },
        {
          attribute: "Discontinuation syndrome",
          primaryValue: "Moderate (half-life intermediate)",
          comparisons: [
            { drug: "Escitalopram", value: "Mild–moderate" },
            { drug: "Sertraline", value: "Mild–moderate" },
            { drug: "Fluoxetine", value: "Mildest (long half-life self-tapers)" },
          ],
        },
        {
          attribute: "When to choose this drug",
          primaryValue: "Adult MDD when cost matters and QTc risk factors are absent",
          comparisons: [
            { drug: "Escitalopram", value: "When lowest CYP interaction profile and lower QTc risk are needed (elderly, complex regimens)" },
            { drug: "Sertraline", value: "Best all-rounder; SSRI of choice in pregnancy, PTSD, anxiety spectrum" },
            { drug: "Fluoxetine", value: "Lethargic depression, paediatric MDD/OCD, bulimia; when self-taper helps" },
          ],
        },
      ],
      takeaway:
        "Citalopram = the racemic, cheaper parent of escitalopram: effective for adult depression but dose-capped by QTc risk driven by the R-enantiomer. Escitalopram delivers the same antidepressant S-enantiomer without the cardiotoxic R-enantiomer, at the cost of a higher price. Sertraline is the best all-rounder (pregnancy, PTSD, anxiety). Fluoxetine is best when long half-life is an asset (paediatric depression, adherence, self-taper). When QTc risk factors (elderly, cardiac disease, electrolyte abnormalities, other QTc-prolonging drugs, CYP2C19 inhibitors like omeprazole) are present, prefer escitalopram or sertraline over citalopram, or strictly respect the 20 mg/day cap if citalopram must be used.",
    },
  ],

  /* ---- Timeline ---- */
  timeline: [
    {
      id: "t1",
      time: "Hours 1–24",
      title: "Acute SERT blockade (S-enantiomer) + onset of hERG blockade (R-enantiomer)",
      description:
        "S-citalopram blocks SERT within hours: synaptic serotonin rises. R-citalopram begins to block hERG; QTc effect is small at therapeutic doses but measurable. Side effects (nausea, headache, activation) often appear here. Patients frequently feel worse before they feel better. QTc monitoring begins at baseline before the first dose in at-risk patients.",
      phase: "onset",
    },
    {
      id: "t2",
      time: "Days 2–7",
      title: "5-HT1A autoreceptor desensitisation begins",
      description:
        "Somatodendritic 5-HT1A autoreceptors in the raphe nuclei begin to desensitise. Serotonin release toward the prefrontal cortex gradually increases. Sleep, appetite, and energy often improve first, before mood. QTc remains stable at low doses; check ECG if patient develops syncope or palpitations.",
      phase: "onset",
    },
    {
      id: "t3",
      time: "Weeks 2–4",
      title: "Neuroadaptive changes",
      description:
        "BDNF expression rises in the hippocampus. Postsynaptic receptor downregulation occurs. Early mood improvement becomes noticeable in many patients. Sexual side effects typically emerge here. In elderly or patients on CYP2C19 inhibitors, this is when dose escalation toward the 20 mg cap is typically considered, with a follow-up ECG.",
      phase: "peak",
    },
    {
      id: "t4",
      time: "Weeks 4–6",
      title: "Full therapeutic effect (depression)",
      description:
        "Steady-state serotonin levels and full downstream adaptations achieved. Mood, anxiety, and energy typically reach maximum improvement for depression. Side effects usually stabilise. QTc effect at steady state is the clinically relevant one: recheck ECG at this visit if dose was escalated.",
      phase: "peak",
    },
    {
      id: "t5",
      time: "Weeks 8–12",
      title: "Full therapeutic effect (anxiety, OCD)",
      description:
        "Anxiety disorders and OCD often take 8–12 weeks for full response: slower than depression. Counsel patients accordingly. If still partial response at week 8, consider dose escalation within the cap, augmentation (bupropion, mirtazapine), or switch.",
      phase: "duration",
    },
    {
      id: "t6",
      time: "Months 3–6",
      title: "Maintenance & relapse prevention",
      description:
        "Continued neuroplastic changes. Continue treatment for 6–12 months after the first depressive episode, longer (often indefinite) for recurrent episodes, OCD, or chronic anxiety disorders. ECG every 6 months in at-risk patients. Recheck electrolytes if clinically indicated.",
      phase: "duration",
    },
    {
      id: "t7",
      time: "Discontinuation",
      title: "Tapered withdrawal",
      description:
        "Sudden cessation causes discontinuation syndrome (dizziness, 'brain zaps', nausea, irritability). Taper over at least 4 weeks. Severity is intermediate among SSRIs: worse than fluoxetine (self-tapers) and similar to sertraline, milder than paroxetine/venlafaxine. After the last dose, the QTc effect resolves over ~1 week.",
      phase: "recovery",
    },
  ],

  /* ---- FAQ ---- */
  faqs: [
    {
      question: "Why is the maximum dose of citalopram only 40 mg a day (and 20 mg in some people)?",
      answer:
        "In 2011, the FDA reduced the maximum daily dose of citalopram from 60 mg to 40 mg after post-marketing data showed dose-dependent QTc prolongation on the ECG: a lengthening of the heart's electrical recovery time that can trigger a dangerous arrhythmia called torsades de pointes. The QTc effect is driven mainly by the R-enantiomer of citalopram. People over 60, with liver impairment, who are CYP2C19 poor metabolisers, or who take CYP2C19 inhibitors (including omeprazole) must cap at 20 mg/day because they accumulate higher drug levels.",
    },
    {
      question: "What is the difference between citalopram and escitalopram?",
      answer:
        "Citalopram is a racemic mixture. It contains two mirror-image molecules, the S-enantiomer and the R-enantiomer, in equal amounts. Only the S-enantiomer blocks the serotonin transporter and produces the antidepressant effect; the R-enantiomer is essentially inactive at SERT but blocks the hERG potassium channel and contributes to QTc prolongation. Escitalopram is the isolated S-enantiomer: same antidepressant effect, less QTc liability because the R-enantiomer has been removed. Roughly, 20 mg citalopram ≈ 10 mg escitalopram in antidepressant effect.",
    },
    {
      question: "Does citalopram affect the heart?",
      answer:
        "Yes: citalopram can prolong the QT interval on the ECG, which in rare cases can lead to a serious arrhythmia called torsades de pointes. The risk is dose-dependent and is highest in people over 60, those with low potassium or magnesium, those with pre-existing heart disease or congenital long-QT syndrome, and those taking other QTc-prolonging drugs (some antibiotics, antipsychotics, and heart rhythm medicines). Your doctor may do an ECG before and during treatment, especially if any of these risk factors apply to you.",
    },
    {
      question: "Can I take citalopram with omeprazole (or other acid-suppressing medicines)?",
      answer:
        "Omeprazole and esomeprazole inhibit the CYP2C19 enzyme that breaks down citalopram, raising citalopram levels in the blood. This means the maximum dose of citalopram must be reduced to 20 mg/day (rather than 40 mg/day) when these medicines are taken together. If you need a strong acid-suppressing medicine long-term, your doctor may switch you to pantoprazole, which has minimal CYP2C19 inhibition. Always tell every clinician that you take citalopram before any new medicine is prescribed.",
    },
    {
      question: "How long does citalopram take to work?",
      answer:
        "Some early changes (sleep, appetite, energy) can happen within 1–2 weeks, but clearer mood benefit typically takes 4–6 weeks or longer for depression. For anxiety disorders and OCD, full effect may take 8–12 weeks. Don't stop early just because you don't feel better yet.",
    },
    {
      question: "Is citalopram safe in pregnancy and breastfeeding?",
      answer:
        "Citalopram is generally considered acceptable in pregnancy when pharmacotherapy is necessary, but it is NOT the SSRI of choice: sertraline is preferred because it has a larger reproductive safety database and the lowest transfer into breast milk. Citalopram has not been linked to a specific birth defect signal (unlike paroxetine, which is avoided in the 1st trimester). In breastfeeding, citalopram is detectable in infant blood and has been linked to isolated reports of infant irritability and poor weight gain: sertraline or paroxetine are preferred. Do not stop citalopram suddenly if you become pregnant. Discuss with your obstetrician and psychiatrist.",
    },
    {
      question: "Can I drink alcohol while taking citalopram?",
      answer:
        "Alcohol can worsen sleepiness, mood symptoms, judgment, and medication tolerability. While not strictly contraindicated, it is best minimised or avoided, particularly during the first month while your body is adapting to the medication. Alcohol does not directly affect citalopram levels, but the combination can make you feel more unwell.",
    },
    {
      question: "What should I do if I miss a dose?",
      answer:
        "Take the missed dose as soon as you remember, unless it is within 8 hours of your next scheduled dose, in that case, skip the missed dose and continue normally. Do not double up to make up for a missed dose. If you have missed several doses, you may notice mild discontinuation symptoms (dizziness, 'brain zaps'): these usually settle as you resume the medication.",
    },
  ],

  /* ---- References & related ---- */
  references: {
    guidelines: [
      {
        source: "FDA Drug Safety Communication (2011): Abnormal heart rhythms associated with high doses of citalopram — Celexa (citalopram hydrobromide) dose limit changed to 40 mg/day",
        section: "Safety announcement, August 2011 (updated February 2012)",
        url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fda-drug-safety-communication-abnormal-heart-rhythms-associated-high-doses-celexa-citalopram",
      },
      {
        source: "NICE Clinical Guideline CG91 — Depression in adults: recognition and management",
      },
      {
        source: "APA Practice Guideline for the Treatment of Patients with Major Depressive Disorder, 3rd edition",
      },
    ],
    textbooks: [
      {
        source: "Katzung Basic & Clinical Pharmacology, 16th edition",
        section: "Chapter 30 — Antidepressant Agents (citalopram stereochemistry and QTc section)",
      },
      {
        source: "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th edition",
        section: "Section V — Pharmacotherapy of Mood Disorders",
      },
      {
        source: "Kaplan & Sadock's Synopsis of Psychiatry, 12th edition",
        section: "Chapter 36 — Psychopharmacology",
      },
    ],
    trials: [
      {
        source: "Cipriani A et al. Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: a systematic review and network meta-analysis. Lancet 2018;391:1357-1366.",
        section: "The definitive SSRI head-to-head meta-analysis",
      },
      {
        source: "Vieweg WV et al. Citalopram, QTc prolongation, and torsades de pointes: how much is too much? CNS Spectrums 2012;17(4):187-193.",
        section: "Review of the dose-QTc relationship that drove the 2011 FDA label change",
      },
    ],
    reviews: [
      {
        source: "FDA Prescribing Information — CELEXA (citalopram hydrobromide) tablets",
        section: "Highlights of Prescribing Information (revised post-2011 dose-cap)",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020822s052lbl.pdf",
      },
      {
        source: "CPIC Guideline for CYP2C19 and CYP2D6 and Selective Serotonin Reuptake Inhibitors",
        section: "Dosing recommendations for CYP2C19 poor metabolisers on citalopram/escitalopram",
      },
      {
        source: "MIMS India — Citalopram",
        section: "India-specific prescribing information",
      },
    ],
    patientResources: [
      {
        source: "Royal College of Psychiatrists — Patient information on SSRIs",
        url: "https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/antidepressants",
      },
      {
        source: "Tele-MANAS (National Mental Health Helpline, India) — 14416",
        url: "tel:14416",
      },
      {
        source: "NIMH (National Institute of Mental Health) — Depression brochure",
        url: "https://www.nimh.nih.gov/health/publications/depression",
      },
    ],
  },

  relatedDrugs: [
    {
      name: "Escitalopram",
      slug: "escitalopram",
      drugClass: "SSRI",
      relationship: "Same drug, isolated S-enantiomer. Escitalopram was developed specifically to solve citalopram's QTc problem: by removing the inactive R-enantiomer (which causes hERG blockade). 20 mg citalopram ≈ 10 mg escitalopram in antidepressant effect, but escitalopram has less QTc risk at equivalent doses.",
    },
    {
      name: "Sertraline",
      slug: "sertraline",
      drugClass: "SSRI",
      relationship: "Same class. Best all-rounder. SSRI of choice in pregnancy and lactation, only SSRI FDA-approved for PTSD. Minimal QTc effect at therapeutic doses. Useful alternative when citalopram is contraindicated by QTc risk factors.",
    },
    {
      name: "Fluoxetine",
      slug: "fluoxetine",
      drugClass: "SSRI",
      relationship: "Same class. Longest half-life (1–4 days with norfluoxetine) → mildest discontinuation syndrome. Only SSRI approved for paediatric depression (≥8 yrs): citalopram is NOT. More activating: better for lethargic depression.",
    },
    {
      name: "Paroxetine",
      slug: "paroxetine",
      drugClass: "SSRI",
      relationship: "Same class. Shortest half-life (21h) → worst discontinuation syndrome. Most sedating. Strongest CYP2D6 inhibition. Most anticholinergic. Highest risk of weight gain. Avoid in 1st trimester (cardiac defects).",
    },
    {
      name: "Fluvoxamine",
      drugClass: "SSRI",
      relationship: "Same class. Preferred for paediatric OCD. Strong CYP1A2 inhibition: interacts with caffeine, theophylline, clozapine. Also a CYP2C19 inhibitor: would cap citalopram dose if combined.",
    },
    {
      name: "Venlafaxine",
      drugClass: "SNRI",
      relationship: "Alternative class. Serotonin-norepinephrine reuptake inhibitor. May work when SSRI fails. Dose-dependent: <150 mg/day mostly serotonergic; >150 mg/day adds noradrenergic effect. Watch BP: can cause hypertension. Also prolongs QTc in overdose.",
    },
    {
      name: "Bupropion",
      drugClass: "NDRI",
      relationship: "Augmentation partner. Norepinephrine-dopamine reuptake inhibitor. Adding 150 mg XL to an SSRI is first-line augmentation for partial response and reverses SSRI-induced sexual dysfunction. Avoid in seizure disorder and eating disorders.",
    },
    {
      name: "Mirtazapine",
      drugClass: "NaSSA",
      relationship: "Augmentation partner. Noradrenergic and specific serotonergic antidepressant. Adding 15–30 mg at night improves sleep and appetite and may reverse SSRI-induced sexual dysfunction. Sedating: give at night. No QTc liability of note.",
    },
  ],

  relatedConditions: [
    { name: "Major Depressive Disorder", relationship: "primary" },
    { name: "Generalised Anxiety Disorder", relationship: "off-label" },
    { name: "Panic Disorder", relationship: "off-label" },
    { name: "Obsessive-Compulsive Disorder", relationship: "off-label" },
    { name: "Social Anxiety Disorder", relationship: "off-label" },
    { name: "Post-Traumatic Stress Disorder", relationship: "off-label" },
    { name: "Premenstrual Dysphoric Disorder", relationship: "off-label" },
    { name: "Torsades de Pointes (iatrogenic risk)", relationship: "off-label" },
  ],

  /* ---- Knowledge graph ---- */
  knowledgeGraph: [
    { label: "Citalopram", type: "drug", href: "/drugs/citalopram", note: "The racemic SSRI you're reading about" },
    { label: "Escitalopram (S-enantiomer)", type: "drug", href: "/drugs/escitalopram", note: "The isolated active enantiomer: developed to solve citalopram's QTc problem" },
    { label: "SSRI", type: "class", href: "#mechanism", note: "Selective Serotonin Reuptake Inhibitor" },
    { label: "Serotonin (5-HT)", type: "neurotransmitter", href: "#mechanism", note: "The neurotransmitter being modulated by S-citalopram" },
    { label: "S-enantiomer", type: "neurotransmitter", href: "#mechanism", note: "Active at SERT: the antidepressant half of the racemate" },
    { label: "R-enantiomer", type: "neurotransmitter", href: "#mechanism", note: "Inactive at SERT, blocks hERG → QTc prolongation" },
    { label: "hERG (KCNH2) channel", type: "neurotransmitter", href: "#mechanism", note: "Cardiac potassium channel blocked by R-citalopram: the molecular basis of QTc risk" },
    { label: "SERT (serotonin transporter)", type: "neurotransmitter", href: "#mechanism", note: "Molecular target of the S-enantiomer" },
    { label: "Raphe Nuclei", type: "brain-region", href: "#brain-regions", note: "Where serotonin is synthesised" },
    { label: "Prefrontal Cortex", type: "brain-region", href: "#brain-regions", note: "Target of mood regulation" },
    { label: "Hippocampus", type: "brain-region", href: "#brain-regions", note: "Memory & neurogenesis" },
    { label: "Major Depressive Disorder", type: "condition", href: "#clinical-uses", note: "Only FDA-approved indication (adults only)" },
    { label: "QTc Prolongation", type: "side-effect", href: "#side-effects", note: "Signature risk: dose-dependent, R-enantiomer driven, FDA capped dosing in 2011" },
    { label: "Torsades de Pointes", type: "side-effect", href: "#side-effects", note: "Life-threatening polymorphic VT: consequence of QTc prolongation" },
    { label: "Serotonin Syndrome", type: "side-effect", href: "#side-effects", note: "Class SSRI risk with serotonergic combinations" },
    { label: "Patient Guide. Starting Citalopram Safely", type: "patient-guide", href: "#patient-education", note: "Dose caps, ECG monitoring, and what to tell every clinician" },
  ],

  /* ---- Patient mode content ---- */
  patientMode: {
    tagline:
      "An antidepressant that works by keeping more of a mood-regulating chemical (serotonin) available in your brain, with a maximum dose cap to protect your heart rhythm.",
    summary:
      "Citalopram is a common antidepressant that belongs to a class called SSRIs. It doesn't make you happy. It helps your brain's natural mood-regulation system work better by keeping more serotonin available between nerve cells. Most people feel some side effects in the first week or two before the mood benefit builds up over 4–6 weeks. One thing that is special about citalopram is that the dose is capped, for most adults it is 40 mg a day, and for people over 60 or with certain other conditions it is 20 mg a day. This is because higher doses can affect the electrical rhythm of the heart. Always tell every doctor and pharmacist that you take citalopram so they can check it against any new medicine.",
    mechanism:
      "Your brain uses a chemical called serotonin to regulate mood, anxiety, sleep, and appetite. Normally, after serotonin is released between nerve cells, it gets quickly taken back up (recycled). Citalopram blocks this recycling, so more serotonin stays available for longer. Over 4–6 weeks this helps your brain's mood-regulation system work better, but it doesn't happen immediately. Citalopram is made of two mirror-image halves (called enantiomers): one half (the S-enantiomer) does the mood work, the other half (the R-enantiomer) doesn't help mood but can affect the heart's electrical rhythm at higher doses. This is why the dose is capped.",
    sideEffects:
      "Most people get some side effects in the first 1–2 weeks: usually nausea, headache, sleep changes, or feeling a bit wired. These usually settle as your body adapts. Sexual side effects (lower interest or difficulty reaching orgasm) are common and can persist: talk to your doctor if this bothers you, as there are solutions. The most important safety issue with citalopram is its effect on the heart's electrical rhythm (the QT interval on an ECG). At higher doses (or in people over 60, with liver problems, low potassium or magnesium, or on certain other medicines) this can cause a dangerous irregular heartbeat called torsades de pointes. That is why the dose is capped. Seek emergency help for palpitations, fainting, or near-fainting while on citalopram. Also seek emergency help for signs of serotonin syndrome: high fever, confusion, sweating, agitation, tremor, muscle rigidity or twitching, fast heartbeat.",
    monitoring:
      "Your doctor may want to do an ECG (heart tracing) before and during treatment, especially if you are over 60, have heart problems, or take certain other medicines. They will check your mood, sleep, and side effects at 2, 4, and 8 weeks. They may check your blood sodium (especially in the first 2 weeks if you are over 65) and may check potassium and magnesium levels. You may be asked to fill in a short questionnaire (PHQ-9) so your progress can be tracked.",
    contraindications:
      "Do not take citalopram if you have taken an MAOI antidepressant in the last 14 days (dangerous combination), if you have a congenital heart condition called long-QT syndrome, or if you are allergic to it. Tell your doctor about all other medicines you take, especially antibiotics (erythromycin, clarithromycin, moxifloxacin, ciprofloxacin), antipsychotics, heart rhythm medicines, and over-the-counter products including St John's Wort. The combination with certain stomach medicines (omeprazole, esomeprazole) means your citalopram dose must not exceed 20 mg a day: make sure your doctor and pharmacist know about all your medicines.",
    interactions:
      "The single most important thing to know: tell EVERY doctor, pharmacist, and dentist that you take citalopram. Many common medicines can interact with it. The most dangerous combinations are with other medicines that affect the heart's electrical rhythm (some antibiotics, antipsychotics, and heart medicines) and with other medicines that affect serotonin (tramadol, triptans for migraine, St John's Wort, certain cough syrups with dextromethorphan). Common stomach medicines like omeprazole raise citalopram levels and require the dose to be capped at 20 mg a day. Avoid alcohol or keep it to a minimum. It can make you more drowsy and worsen mood symptoms.",
  },

  /* ---- India-first extensions ---- */

  /* Indian clinical practice */
  indianPractice: {
    prescriptionStatus: "Schedule H",
    brands: [
      { name: "Cilift", manufacturer: "Cipla", strengths: "10mg, 20mg, 40mg", note: "Among the most commonly prescribed citalopram brands in India" },
      { name: "Citopam", manufacturer: "Sun Pharma", strengths: "10mg, 20mg, 40mg" },
      { name: "Cital", manufacturer: "Intas", strengths: "10mg, 20mg, 40mg" },
      { name: "Recital", manufacturer: "Lupin", strengths: "10mg, 20mg, 40mg" },
    ],
    typicalDoses:
      "Depression: start 20mg OD, titrate to 20–40mg OD. Maximum 40mg/day in adults; 20mg/day in elderly (>60), hepatic impairment, CYP2C19 poor metabolisers, or with strong CYP2C19 inhibitors (omeprazole, fluconazole). In Indian government hospitals, 10mg OD is often the starting dose in anxious/elderly patients to minimise early side effects, with titration to 20mg after 1–2 weeks. Never exceed 40mg/day: the 2011 FDA label change made this non-negotiable. Not for use in paediatric depression in India.",
    prescribingScenarios: [
      "Second-line SSRI in Indian primary care when sertraline or escitalopram is unavailable or poorly tolerated: chosen because of low cost and wide availability.",
      "Occasionally used in government hospital psychiatry OPDs under DMHP where escitalopram (the preferred S-enantiomer) is not stocked but citalopram is.",
      "Avoided in elderly Indian patients wherever possible: escitalopram is preferred because citalopram's 20mg cap in elderly limits efficacy and the QTc risk is harder to monitor in resource-limited settings.",
      "Used cautiously in patients on long-term omeprazole or esomeprazole (extremely common in Indian patients with dyspepsia): dose must not exceed 20mg/day.",
      "Increasingly AVOIDED in Indian private psychiatry practice in favour of escitalopram: citalopram is now mostly prescribed by non-psychiatrists who are less aware of the QTc issue, which itself is a safety concern.",
    ],
    availability: {
      governmentHospitals: true,
      privatePharmacies: true,
      urban: true,
      rural: true,
      note: "Widely available across India but progressively being replaced by escitalopram in formularies. Included in the essential medicines list of some state governments. Available through District Mental Health Programme (DMHP) centres in many states. Generic citalopram is commonly stocked in Jan Aushadhi Kendras.",
    },
    costCategory: "low",
    costNote: "Generic citalopram is inexpensive in India (approximately ₹2–4 per 20mg tablet). Branded versions (Cilift, Citopam, Cital, Recital) cost ₹3–7 per tablet. Slightly cheaper than escitalopram, which is one reason it is still prescribed in cost-sensitive settings. Jan Aushadhi generic versions are the most affordable.",
    monitoring:
      "In Indian government hospitals, monitoring is primarily clinical (symptom-based) due to resource constraints. PHQ-9 is used in tertiary centres and DMHP clinics. Serum sodium monitoring in elderly is recommended but practice varies. ECG for baseline QTc is STRONGLY recommended before starting citalopram, especially in elderly, cardiac patients, or those on other QTc-prolonging drugs, but is often skipped in busy government OPDs, which is itself a safety concern. In patients on omeprazole/esomeprazole or known CYP2C19 poor metabolisers, dose must not exceed 20mg/day. Follow-up schedule: 2 weeks (tolerability + ECG if symptomatic), 4 weeks (early response), 6 weeks (dose escalation decision, but capped at 40mg/20mg), 12 weeks (full response assessment). In private practice, monitoring aligns more closely with international guidelines, with baseline and serial ECGs more common.",
    patientCounselling: [
      "Take once daily, morning or evening: your doctor will tell you which. Take with food to reduce nausea.",
      "It may take 4–6 weeks to feel the full benefit. Don't stop early just because you don't feel better yet.",
      "Do NOT stop suddenly: your doctor will help you reduce the dose gradually over several weeks.",
      "Generic versions (Cilift, Citopam, Cital, Recital) are equally effective. Jan Aushadhi generic citalopram is a good affordable option.",
      "There is a STRICT dose cap: 40mg for most adults, 20mg if you are over 60, have liver problems, or take stomach medicines like omeprazole. Never take more than prescribed.",
      "Tell EVERY doctor, dentist, and pharmacist that you take citalopram, many common medicines (some antibiotics, antipsychotics, heart medicines) can interact with it and affect your heart rhythm.",
      "Seek emergency help if you feel palpitations, fainting, or near-fainting: these could indicate a heart rhythm problem. An ECG may be needed.",
      "If you feel worse, more agitated, or have new suicidal thoughts in the first month, contact your doctor immediately or call Tele-MANAS at 14416.",
      "Common side effects in the first 1–2 weeks (nausea, headache, sleep changes) usually settle. If they persist or are severe, tell your doctor.",
      "Sexual side effects (reduced interest, difficulty reaching orgasm) are common: your doctor can help. Don't stop the medicine without discussing alternatives.",
    ],
  },

  /* NMC CBME competency mapping */
  cbmeMapping: {
    subject: "Pharmacology",
    mbbsYear: "Second Professional",
    topic: "Drugs acting on Central Nervous System. Antidepressants (SSRIs)",
    competencyCodes: ["PH7.3", "PH7.4", "PY3.2"],
    competencyDescriptions: [
      "PH7.3: Describe the mechanism of action, pharmacological actions, adverse effects, contraindications, and therapeutic uses of antidepressant drugs with emphasis on SSRIs and the dose-dependent QTc risk of citalopram.",
      "PH7.4: Explain the rationale for drug selection, dose individualisation (including the 40mg/20mg cap), and monitoring of citalopram therapy, with emphasis on ECG monitoring and CYP2C19 interactions.",
      "PY3.2 (Psychiatry, Final Professional): Describe the pharmacological management of mood disorders, including the relative place of citalopram vs escitalopram, the 2011 FDA label change, and QTc-driven dose capping.",
    ],
    integrationSubjects: ["Psychiatry", "General Medicine", "Cardiology", "Community Medicine"],
  },

  /* Exam Lens — structured by Indian examination */
  examLens: {
    mbbs: {
      viva: [
        "What is the relationship between citalopram and escitalopram? (Citalopram is the racemic mixture; escitalopram is the S-enantiomer: the active half. The R-enantiomer in citalopram is essentially inactive at SERT but contributes disproportionately to hERG blockade and QTc prolongation.)",
        "Why is citalopram dosing capped? (Dose-dependent QTc prolongation → risk of torsades de pointes. 2011 FDA Drug Safety Communication capped the dose at 40mg/day in adults and 20mg/day in elderly, hepatic impairment, CYP2C19 poor metabolisers, and patients on CYP2C19 inhibitors.)",
        "What is the maximum dose of citalopram in an 80-year-old patient? (20mg/day. Same for hepatic impairment, CYP2C19 poor metabolisers, and patients on strong CYP2C19 inhibitors like omeprazole.)",
        "Which CYP enzyme metabolises citalopram? (CYP2C19 primarily, CYP3A4 and CYP2D6 minor. This is why omeprazole and fluconazole (CYP2C19 inhibitors) raise citalopram levels and require the 20mg/day cap.)",
        "Which SSRI is preferred in elderly: citalopram or escitalopram? Why? (Escitalopram, the S-enantiomer alone, without the QTc-prolonging R-enantiomer. Citalopram's 20mg cap in elderly limits efficacy, and QTc monitoring is harder in resource-limited settings.)",
        "What is the black box warning for citalopram? (Increased suicidality in patients <25 years, monitor weekly in the first month. Same as all antidepressants.)",
      ],
      practical: [
        "Write a prescription for citalopram for a 40-year-old with first-episode moderate depression (dose: 20mg OD, morning, with food, never exceed 40mg/day).",
        "Counsel a 70-year-old patient being started on citalopram: address the 20mg dose cap, baseline ECG, and CYP2C19 interactions with omeprazole.",
        "Identify the contraindications of citalopram from a given clinical scenario (long-QT syndrome, MAOI within 14 days, concurrent pimozide or other QTc-prolonging drugs).",
        "Explain the monitoring schedule for a patient on citalopram (2/4/6/12 weeks, PHQ-9, baseline ECG, sodium in elderly, ECG if dose increased or symptomatic).",
      ],
      longAnswer: [
        "Classify antidepressants. Describe the mechanism of action, pharmacokinetics, adverse effects, and therapeutic uses of SSRIs with special reference to citalopram. Discuss the 2011 FDA Drug Safety Communication on dose-dependent QTc prolongation, the 40mg/20mg dose cap, and the rationale for preferring escitalopram in elderly and CYP2C19-inhibited patients.",
        "A 65-year-old woman with depression, on long-term omeprazole for reflux, is prescribed citalopram 40mg/day by a general practitioner. Critically evaluate the prescription. What are the safety concerns, what monitoring is required, and what would you change? (Address the 20mg/day cap with CYP2C19 inhibitors, baseline ECG for QTc, sodium monitoring in elderly, and the case for switching to escitalopram.)",
      ],
    },
    neetPg: {
      highYield: [
        "Citalopram = racemic mixture of R- and S-enantiomers. Escitalopram = S-enantiomer alone (the active half). The R-enantiomer in citalopram contributes disproportionately to hERG blockade and QTc prolongation.",
        "2011 FDA Drug Safety Communication: citalopram dose-dependent QTc prolongation → torsades de pointes. Dose cap: 40mg/day in adults, 20mg/day in elderly (>60), hepatic impairment, CYP2C19 poor metabolisers, and patients on strong CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole).",
        "Citalopram is primarily metabolised by CYP2C19. Strong CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole, fluvoxamine, moclobemide) raise citalopram levels → must cap at 20mg/day.",
        "Long-QT syndrome and concurrent QTc-prolonging drugs (pimozide, thioridazine, ziprasidone, moxifloxacin, erythromycin, ondansetron) are contraindications.",
        "Why escitalopram over citalopram in elderly: same antidepressant efficacy at half the dose, no R-enantiomer hERG blockade, no 20mg cap limiting efficacy, lower QTc risk.",
        "Black box: suicidality <25 years. Weekly monitoring in first month. Same as all antidepressants.",
        "Discontinuation syndrome: FINISH (Flu-like, Insomnia, Nausea, Imbalance, Sensory/brain zaps, Hyperarousal). Moderate with citalopram (half-life ~35h): worse than fluoxetine, milder than paroxetine.",
        "Serotonin syndrome triad: Mental + Autonomic + Neuromuscular (clonus, hyperreflexia). NMS = rigidity + bradyreflexia. SS = clonus + hyperreflexia.",
        "Half-life: ~35 hours. No active metabolite of clinical significance (N-desmethylcitalopram is weak).",
        "Citalopram has NO FDA-approved paediatric indication. Escitalopram is approved for ≥12 years (MDD). Fluoxetine is approved ≥8 years (MDD and OCD).",
      ],
      pyqConcepts: [
        "NEET PG 2022: Which SSRI has a dose cap due to QTc prolongation, and what is the cap? (Answer: Citalopram, 40mg/day adults, 20mg/day elderly and CYP2C19-inhibited patients. FDA 2011.)",
        "NEET PG 2021: A patient on long-term omeprazole requires an SSRI for depression. Which SSRI should be AVOIDED or dose-capped, and at what maximum dose? (Answer: Citalopram. CYP2C19 inhibition by omeprazole raises citalopram levels; cap at 20mg/day. Better to use escitalopram.)",
        "NEET PG 2020: A patient on citalopram 60mg/day presents with syncope and a QTc of 520ms. What is the diagnosis and management? (Answer: Torsades de pointes risk from dose-dependent QTc prolongation. Stop citalopram, IV magnesium, correct electrolytes, switch to escitalopram.)",
        "NEET PG 2019: Which enantiomer of citalopram is responsible for QTc prolongation? (Answer: The R-enantiomer, it is essentially inactive at SERT but blocks hERG channels. This is why escitalopram (S-enantiomer alone) is safer.)",
        "INICET 2021: A 70-year-old on citalopram 40mg/day presents with confusion and QTc 500ms. What is wrong with the prescription? (Answer: 20mg/day cap in elderly was exceeded. Stop, switch to escitalopram, monitor ECG.)",
      ],
    },
    inicet: {
      clinicalReasoning: [
        "A 72-year-old man with depression, on long-term omeprazole 20mg for reflux, is prescribed citalopram 40mg OD by his GP. He presents 2 weeks later with a near-syncope and ECG shows QTc 510ms. Critically evaluate the prescription. (Answer: three errors: (1) 20mg/day cap in elderly not followed; (2) 20mg/day cap with concurrent CYP2C19 inhibitor (omeprazole) not followed; (3) no baseline ECG done. Management: stop citalopram, IV magnesium if torsades, correct K+/Mg2+, switch to escitalopram 10mg OD, repeat ECG, counsel GP.)",
        "A 30-year-old woman with first-episode moderate depression, no comorbidities, is being started on an SSRI. The choice is between citalopram 20mg OD and escitalopram 10mg OD. Which do you choose and why? (Answer: Escitalopram, same S-enantiomer antidepressant efficacy at half the dose, no R-enantiomer hERG blockade, no QTc concerns, simpler dosing. Citalopram has no clinical advantage over escitalopram in this patient and a worse safety profile. In Indian practice, escitalopram is now the preferred SSRI where cost is similar.)",
        "A 45-year-old woman on citalopram 30mg OD for 6 months reports partial response (PHQ-9 from 18 to 12) and asks for dose escalation. How do you manage? (Answer: Cannot escalate beyond 40mg/day (adult cap). Options: (1) escalate to 40mg OD and reassess at 12 weeks; (2) augment with bupropion XL 150mg or mirtazapine 15mg; (3) switch to escitalopram (10–20mg) which has a wider therapeutic range. Address adherence and sleep. Add CBT.)",
        "A 28-year-old woman on citalopram 20mg OD for 4 weeks reports new-onset palpitations, dizziness on standing, and a feeling of 'skipped beats'. ECG shows QTc 470ms (baseline was 410ms). What is the diagnosis and management? (Answer: Citalopram-induced QTc prolongation. Risk factors to screen: electrolytes (K+, Mg2+, Ca2+), concurrent QTc-prolonging drugs (antibiotics, antipsychotics, ondansetron), CYP2C19 inhibitors. Management: stop citalopram, switch to escitalopram or sertraline (lower QTc risk), correct electrolytes, repeat ECG in 1 week.)",
      ],
    },
    fmge: {
      frequentlyTested: [
        "Citalopram mechanism: SERT blockade → ↑ serotonin in synaptic cleft. Same as all SSRIs.",
        "Dose cap (2011 FDA): 40mg adults, 20mg elderly/hepatic/CYP2C19-inhibited. Single most tested citalopram fact.",
        "QTc prolongation → torsades de pointes. R-enantiomer causes hERG blockade.",
        "Escitalopram = S-enantiomer of citalopram (the active half).",
        "CYP2C19 substrate: omeprazole, esomeprazole, fluconazole raise citalopram levels → cap at 20mg/day.",
        "Black box warning: suicidal thoughts in patients under 25.",
        "Contraindication: MAOIs (14-day washout), long-QT syndrome, pimozide, thioridazine.",
        "Onset of action: 4–6 weeks.",
        "Serotonin syndrome: clonus + hyperreflexia + fever + agitation.",
        "Most common side effect: sexual dysfunction (30–50%).",
      ],
    },
    psychiatryResidency: {
      advancedPearls: [
        "The 2011 FDA Drug Safety Communication was triggered by post-marketing QTc data showing dose-dependent QTc prolongation with citalopram (placebo ~8ms, 20mg ~13ms, 60mg ~34ms). The 40mg cap was a regulatory compromise. The QTc effect is small in absolute terms but torsades risk is non-linear and unpredictable in individual patients.",
        "Citalopram has essentially NO clinical advantage over escitalopram: escitalopram is the S-enantiomer alone (the active half), at half the dose, without the R-enantiomer's hERG blockade. The Lancet 2018 network meta-analysis (Cipriani et al.) found escitalopram (not citalopram) to be among the most efficacious and best-tolerated antidepressants. In modern practice, escitalopram should be the default choice whenever citalopram is being considered.",
        "CYP2C19 polymorphism matters more for citalopram than for other SSRIs. Poor metabolisers (15–20% of South Asians) have ~2× higher citalopram exposure. Indian patients on long-term omeprazole or fluconazole are functionally 'poor metabolisers' and must be capped at 20mg/day. This is a routine clinical pitfall in Indian gastroenterology referrals where the patient is on both drugs without recognising the interaction.",
        "When switching from citalopram to escitalopram: stop citalopram, wait 24–48h, start escitalopram at 10mg OD (equivalent to citalopram 20mg). No washout needed (same active moiety).",
        "QTc-prolonging drug combinations to actively screen for: antibiotics (moxifloxacin, erythromycin, clarithromycin, fluconazole), antipsychotics (pimozide, thioridazine, ziprasidone, haloperidol IV), antiarrhythmics (amiodarone, sotalol, quinidine), ondansetron (especially IV), methadone. Combined with citalopram, each adds QTc burden.",
        "PHQ-9 monitoring: ≥50% reduction = response. <5 = remission. If <30% at 6 weeks and dose is already at the 40mg cap, DO NOT exceed 40mg: augment or switch instead. This is the key clinical difference vs sertraline (where dose escalation to 200mg is possible).",
        "In bipolar depression, citalopram (and any antidepressant) can trigger a manic switch. Always screen for bipolar disorder (MDQ questionnaire) before initiating. If bipolar confirmed, use mood stabiliser first; antidepressant only if mood stabiliser alone is insufficient.",
      ],
    },
  },

  /* International vs Indian guideline comparisons */
  guidelineComparisons: [
    {
      topic: "Dose cap and QTc monitoring",
      internationalSource: "FDA 2011 Drug Safety Communication",
      internationalRecommendation: "Citalopram dose capped at 40mg/day in adults, 20mg/day in patients >60, hepatic impairment, CYP2C19 poor metabolisers, and patients on CYP2C19 inhibitors. Baseline ECG recommended in patients with cardiac risk factors. Avoid in congenital long-QT syndrome.",
      indianSource: "Indian Psychiatric Society (IPS)",
      indianRecommendation: "IPS concurs with the FDA dose cap. In Indian practice, ECG availability in government OPDs is limited and baseline ECG is often skipped. This is a recognised safety gap. IPS prefers escitalopram over citalopram wherever possible, particularly in elderly and cardiac patients.",
    },
    {
      topic: "First-line SSRI selection in depression",
      internationalSource: "NICE CG91 / APA / Cipriani 2018 Lancet network meta-analysis",
      internationalRecommendation: "SSRIs are first-line. Cipriani 2018 ranked escitalopram (not citalopram) among the most efficacious and best-tolerated antidepressants. Citalopram has no specific advantage over escitalopram and carries QTc risk.",
      indianSource: "Indian Psychiatric Society (IPS)",
      indianRecommendation: "IPS recommends SSRIs as first-line. In Indian practice, escitalopram, sertraline, and fluoxetine are preferred over citalopram. Citalopram is mostly prescribed by non-psychiatrists (GPs, physicians): psychiatrists increasingly avoid it in favour of escitalopram.",
    },
    {
      topic: "Use in elderly (>60 years)",
      internationalSource: "FDA / APA",
      internationalRecommendation: "Maximum dose 20mg/day in elderly due to QTc risk, age-related decline in CYP2C19 activity, and comorbid cardiac disease. Use with caution; prefer escitalopram.",
      indianSource: "Indian Psychiatric Society (IPS)",
      indianRecommendation: "IPS concurs: 20mg/day cap in elderly. In Indian practice, where baseline ECG access is variable and elderly patients often have multiple comorbidities, the case for preferring escitalopram over citalopram in elderly is even stronger than in Western guidelines.",
    },
    {
      topic: "Interaction with CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole)",
      internationalSource: "FDA / Clinical Pharmacology reviews",
      internationalRecommendation: "Concurrent use with strong CYP2C19 inhibitors raises citalopram exposure ~2-fold. Maximum dose must be reduced to 20mg/day. Consider switching to an SSRI not affected by CYP2C19 (sertraline, fluvoxamine).",
      indianSource: "Indian Psychiatric Society (IPS)",
      indianRecommendation: "This interaction is HIGHLY relevant in Indian practice because omeprazole and esomeprazole are extremely commonly prescribed (often long-term, over-the-counter) for dyspepsia. Many Indian patients on citalopram are also on a PPI without the prescriber recognising the interaction. IPS recommends actively screening for PPI use before prescribing citalopram and switching to escitalopram or sertraline if a PPI is needed.",
    },
    {
      topic: "Use in pregnancy and lactation",
      internationalSource: "FDA / APA",
      internationalRecommendation: "Citalopram is not the SSRI of choice in pregnancy: sertraline is preferred (lowest placental transfer, lowest milk/plasma ratio). Citalopram is acceptable if already established and stable. Former FDA Category C. Third-trimester neonatal adaptation syndrome risk.",
      indianSource: "Indian Psychiatric Society (IPS)",
      indianRecommendation: "IPS concurs: sertraline is preferred in pregnancy. Citalopram should not be the first choice if pregnancy is possible. In Indian practice, the additional QTc burden on the foetus (theoretical) and the complexity of monitoring favour sertraline or escitalopram.",
    },
  ],

  /* Indian reference sources */
  indianReferences: [
    {
      source: "KD Tripathi — Essentials of Medical Pharmacology, 8th edition",
      type: "textbook",
      section: "Chapter 33 — Antidepressant Drugs",
    },
    {
      source: "Indian Psychiatric Society — Clinical Practice Guidelines for Management of Depression",
      type: "guideline",
      section: "Section on pharmacotherapy — SSRIs",
    },
    {
      source: "NMC CBME Curriculum — Pharmacology (Second Professional)",
      type: "curriculum",
      section: "Topic: Drugs acting on CNS — Antidepressants",
    },
    {
      source: "NMC CBME Curriculum — Psychiatry (Final Professional)",
      type: "curriculum",
      section: "Topic: Psychopharmacology — Mood disorders",
    },
    {
      source: "National Mental Health Programme (NMHP) / District Mental Health Programme (DMHP)",
      type: "regulatory",
      section: "Essential medicines for mental health — SSRIs included",
    },
    {
      source: "Tele-MANAS (National Tele-Mental Health Helpline) — 14416",
      type: "regulatory",
      section: "Mental health support resource for patients on antidepressants",
      url: "tel:14416",
    },
    {
      source: "CDSCO — Central Drugs Standard Control Organisation",
      type: "regulatory",
      section: "Citalopram — Schedule H prescription status",
    },
  ],

  /* Section difficulty mapping */
  sectionDifficulty: {
    "top": "mbbs",
    "quick-facts": "mbbs",
    "learning-objectives": "mbbs",
    "knowledge-graph": "pg",
    "mechanism": "mbbs",
    "brain-regions": "pg",
    "neurotransmitters": "pg",
    "neural-pathways": "resident",
    "timeline": "mbbs",
    "clinical-uses": "mbbs",
    "side-effects": "mbbs",
    "monitoring": "pg",
    "contraindications": "mbbs",
    "interactions": "pg",
    "patient-education": "mbbs",
    "clinical-pearls": "pg",
    "exam-lens": "mbbs",
    "memory-tricks": "mbbs",
    "clinical-case": "pg",
    "comparison": "pg",
    "indian-practice": "mbbs",
    "guideline-comparison": "resident",
    "related-drugs": "pg",
    "high-yield-summary": "mbbs",
    "faq": "mbbs",
    "references": "resident",
  },

  /* ---- India Layer extensions (platform-wide) ---- */

  /* Evidence hierarchy: International → Indian Guidelines → Indian Clinical Practice */
  evidenceHierarchy: {
    international: [
      { source: "FDA 2011 Drug Safety Communication", recommendation: "Citalopram dose-dependent QTc prolongation → torsades de pointes risk. Dose cap: 40mg/day adults, 20mg/day elderly/hepatic/CYP2C19-inhibited." },
      { source: "Cipriani A et al. Lancet 2018", recommendation: "Network meta-analysis of 21 antidepressants ranked escitalopram (not citalopram) among the most efficacious and best-tolerated." },
      { source: "NICE CG91 / APA Practice Guideline", recommendation: "SSRIs are first-line for moderate-severe depression. Citalopram has no specific advantage over escitalopram and carries QTc risk." },
      { source: "WHO mhGAP", recommendation: "SSRIs recommended as first-line antidepressants in the Mental Health Gap Action Programme." },
    ],
    indian: [
      { source: "Indian Psychiatric Society (IPS)", recommendation: "IPS concurs with the FDA dose cap. Escitalopram preferred over citalopram wherever possible, particularly in elderly and cardiac patients." },
      { source: "Indian Psychiatric Society (IPS)", recommendation: "IPS recommends actively screening for PPI (omeprazole, esomeprazole) use before prescribing citalopram: extremely common in Indian patients with dyspepsia." },
      { source: null, recommendation: "No dedicated IPS guideline on citalopram ECG monitoring frequency. Current section reflects accepted clinical practice and the FDA 2011 communication." },
    ],
    indianClinicalPractice:
      "In Indian practice, citalopram is progressively being replaced by escitalopram in psychiatry OPDs, but is still widely prescribed by non-psychiatrists (GPs, physicians) who may be less aware of the 2011 FDA dose cap and the CYP2C19-omeprazole interaction. The 40mg/20mg cap is often not followed in primary care. Baseline ECG for QTc is recommended but frequently skipped in busy government OPDs. Two Indian practice pitfalls stand out: (1) elderly patients on long-term omeprazole are routinely co-prescribed citalopram at 40mg/day by GPs; (2) citalopram is sometimes preferred over escitalopram purely on cost grounds, ignoring the QTc trade-off. PHQ-9 is used in tertiary centres. Family involvement in monitoring is emphasised given the joint family system.",
  },

  /* Indian encounter context — where you'll see this drug */
  indianEncounterContext: {
    governmentHospitals:
      "Second-line SSRI in government hospital psychiatry OPDs when escitalopram is not stocked. Available through DMHP. Starting dose 10–20mg OD, never exceeding 40mg/day (20mg/day in elderly). ECG availability is variable, when not available, prefer escitalopram or sertraline.",
    privateHospitals:
      "Progressively being replaced by escitalopram in private psychiatry practice. Still prescribed by GPs and physicians. When used, baseline ECG for QTc is more common, and concurrent omeprazole/esomeprazole is actively screened and dose-capped to 20mg/day. PHQ-9 monitoring at 2/4/6/12 weeks.",
    medicalColleges:
      "Teaching drug for SSRI pharmacology and the 2011 FDA Drug Safety Communication on QTc. Used in pharmacology practicals (prescription writing, ECG interpretation, patient counselling). High-yield topic for NEET PG and INICET: the dose cap, R-enantiomer hERG blockade, and omeprazole interaction are routine questions.",
    primaryCare:
      "Still prescribed by GPs and family physicians for mild-moderate depression, often without baseline ECG. Common pitfall: co-prescription with omeprazole at 40mg/day. Tele-MANAS (14416) for crisis support. Referral to psychiatrist if no response at 6–8 weeks, QTc concerns, or elderly with comorbidities.",
    psychiatryOPD:
      "Largely AVOIDED in modern Indian psychiatry OPD in favour of escitalopram. When used, it is for cost-sensitive patients or those stable on long-term citalopram where switching is undesirable. Active screening for QTc-prolonging drugs, PPI use, and electrolyte status. Dose capped at 40mg/20mg.",
  },

  /* Indian prescription workflow */
  prescriptionWorkflow: {
    beforePrescribing: [
      "Screen for bipolar disorder (MDQ questionnaire). SSRIs can trigger manic switch.",
      "Assess suicidal ideation, if present, involve family for monitoring and provide Tele-MANAS (14416) number.",
      "Check for MAOI use in last 14 days: absolute contraindication.",
      "Review concurrent medications. ESPECIALLY omeprazole, esomeprazole, fluconazole (CYP2C19 inhibitors requiring 20mg/day cap) and QTc-prolonging drugs (pimozide, thioridazine, moxifloxacin, erythromycin, ondansetron).",
      "Baseline ECG for QTc. MANDATORY in elderly (>60), cardiac patients, and those on QTc-prolonging drugs. STRONGLY recommended in all patients where feasible.",
      "Baseline serum sodium in elderly (SIADH risk), and check K+/Mg2+ if cardiac history.",
      "Baseline PHQ-9 score for response monitoring.",
      "Consider escitalopram instead: same active moiety at half the dose, no R-enantiomer hERG blockade, no 20mg cap limiting efficacy. Citalopram has essentially no clinical advantage over escitalopram.",
    ],
    duringTreatment: [
      "Week 1–2: assess tolerability (nausea, insomnia, agitation) and suicidality (especially <25 years). Repeat ECG if symptomatic (palpitations, syncope, near-syncope).",
      "Week 2–4: review early response; sleep, appetite, energy often improve before mood. Recheck sodium in elderly if symptomatic.",
      "Week 4–6: assess response with PHQ-9. If <30% reduction, increase dose IF under cap. NEVER exceed 40mg/day (20mg/day in elderly/CYP2C19-inhibited).",
      "Week 6–12: full response assessment. If <50% reduction at 12 weeks, AUGMENT (bupropion, mirtazapine) or SWITCH (escitalopram, sertraline): do NOT exceed dose cap.",
      "Monitor for sexual dysfunction: ask directly; patients rarely volunteer it.",
      "Watch for hyponatraemia in elderly (confusion, headache, seizures).",
      "Watch for serotonin syndrome if serotonergic drugs are added (tramadol, triptans, linezolid).",
    ],
    followUp: [
      "First follow-up at 2 weeks (tolerability, suicidality, ECG if symptomatic).",
      "Second follow-up at 4 weeks (early response).",
      "Third follow-up at 6 weeks (dose escalation decision, but capped at 40mg/20mg).",
      "Fourth follow-up at 12 weeks (full response assessment).",
      "If remission achieved (PHQ-9 <5): continue for 6–12 months for first episode, longer for recurrent.",
      "Before discontinuation: taper over 4+ weeks. Consider substituting fluoxetine for last 2 weeks of taper (self-tapers).",
      "In government hospitals: follow-up may be every 4–8 weeks due to travel barriers. Counsel family to watch for red flags (palpitations, syncope, agitation, new suicidal thoughts).",
    ],
    whenToRefer: [
      "Refer to psychiatrist if no response at the maximum capped dose (40mg adults, 20mg elderly) at 12 weeks: augmentation or switch needed.",
      "Refer urgently if QTc >450ms (men) / >470ms (women) or increases >30ms from baseline, or if torsades symptoms (syncope, palpitations) occur.",
      "Refer urgently if suicidal ideation emerges or worsens.",
      "Refer if bipolar disorder is suspected (manic switch risk).",
      "Refer if serotonin syndrome develops (emergency, call 112).",
      "Refer to physician if severe hyponatraemia (Na <120 mmol/L) or seizures.",
      "Refer for ECG and cardiology opinion in any patient developing new cardiac symptoms on citalopram.",
    ],
  },

  /* Exam frequency — star ratings */
  examFrequency: {
    neetPg: 4,
    inicet: 4,
    mbbsViva: 3,
    fmge: 4,
  },

  /* PYQ metadata — concept-level, no copyrighted content */
  pyqMetadata: [
    { exam: "NEET PG", year: 2022, concept: "Citalopram dose cap (40mg/20mg) due to QTc", topic: "SSRI safety" },
    { exam: "NEET PG", year: 2021, concept: "Citalopram + omeprazole interaction (CYP2C19) requiring 20mg cap", topic: "Antidepressant drug interactions" },
    { exam: "NEET PG", year: 2020, concept: "R-enantiomer causes QTc prolongation (vs escitalopram S-enantiomer)", topic: "Stereochemistry of SSRIs" },
    { exam: "NEET PG", year: 2019, concept: "Citalopram vs escitalopram: relationship and clinical implications", topic: "SSRI pharmacology" },
    { exam: "INICET", year: 2021, concept: "Citalopram overdose causing torsades de pointes", topic: "Antidepressant toxicity" },
    { exam: "INICET", year: 2023, concept: "FDA 2011 Drug Safety Communication on citalopram", topic: "Regulatory pharmacology" },
    { exam: "FMGE", year: 2022, concept: "Maximum dose of citalopram in elderly (20mg)", topic: "Antidepressant dosing" },
    { exam: "FMGE", year: 2021, concept: "Citalopram CYP2C19 metabolism and PPI interaction", topic: "Drug interactions" },
  ],

  /* Indian comparison contexts */
  indianComparisonContexts: [
    {
      scenario: "Government hospital setup",
      recommendation: "Citalopram is a second-line SSRI: escitalopram and sertraline are preferred. Citalopram is used when escitalopram is not stocked, but the 20mg cap in elderly and the QTc risk make it less suitable for resource-limited settings without reliable ECG.",
      alternative: "Escitalopram (preferred) or sertraline (also low cost, available in Jan Aushadhi).",
    },
    {
      scenario: "Private psychiatry practice",
      recommendation: "Largely AVOIDED in modern Indian private psychiatry in favour of escitalopram. Citalopram has no clinical advantage over escitalopram and carries QTc risk. Still prescribed by GPs and physicians.",
      alternative: "Escitalopram (preferred, same active moiety at half dose without QTc risk).",
    },
    {
      scenario: "Patient on long-term omeprazole or esomeprazole (very common in Indian patients with dyspepsia)",
      recommendation: "AVOID citalopram: the CYP2C19 inhibition by PPIs raises citalopram levels ~2-fold and forces a 20mg/day cap that limits efficacy. Use sertraline or escitalopram (less affected).",
      alternative: "Sertraline (preferred, not significantly affected by CYP2C19) or escitalopram (less affected).",
    },
    {
      scenario: "Elderly patient (>60 years) with depression",
      recommendation: "AVOID citalopram: 20mg/day cap limits efficacy, baseline ECG access is variable in India, elderly have multiple comorbidities. Escitalopram or sertraline are preferred.",
      alternative: "Escitalopram 10mg OD (preferred, wider therapeutic range, lower QTc risk) or sertraline 25–50mg OD.",
    },
    {
      scenario: "Patient with cardiac history or baseline long-QT",
      recommendation: "Citalopram is CONTRAINDICATED in congenital long-QT syndrome. Use with caution and only with serial ECGs in any cardiac patient. Strongly prefer sertraline (lowest QTc burden among SSRIs).",
      alternative: "Sertraline (preferred, lowest QTc risk among SSRIs, mild CYP2D6 inhibition only).",
    },
    {
      scenario: "Cost-sensitive setting",
      recommendation: "Citalopram is slightly cheaper than escitalopram (₹2–4 vs ₹4–8 per tablet), but the cost difference is small and the safety trade-off is significant. Jan Aushadhi generic citalopram IS available.",
      alternative: "If cost is the only concern and the patient has no QTc risk factors, Jan Aushadhi citalopram is acceptable. Otherwise, Jan Aushadhi sertraline is a safer and equally cheap option.",
    },
  ],

  /* Jan Aushadhi availability */
  janAushadhi: {
    available: true,
    note: "Available at Jan Aushadhi Kendras across India in 10mg, 20mg, and 40mg tablet strengths. Among the most affordable antidepressant options in India. Generic name: Citalopram Hydrobromide Tablets IP. However, escitalopram (slightly higher cost but better safety) is increasingly preferred in Jan Aushadhi formularies.",
  },

  /* Restructured evidence sources — International vs Indian */
  evidenceSources: {
    international: [
      { source: "Katzung Basic & Clinical Pharmacology, 16th edition", section: "Chapter 30 — Antidepressant Agents" },
      { source: "Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th edition", section: "Section V — Pharmacotherapy of Mood Disorders" },
      { source: "Stahl's Essential Psychopharmacology, 5th edition", section: "Chapter 7 — Antidepressants" },
      { source: "Maudsley Prescribing Guidelines, 14th edition", section: "Chapter on depression and QTc-prolonging drugs" },
      { source: "FDA Prescribing Information — CELEXA (citalopram hydrobromide)", section: "Highlights of Prescribing Information", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/020822s054lbl.pdf" },
      { source: "FDA Drug Safety Communication (2011) — Abnormal heart rhythms associated with high doses of citalopram", section: "Dose cap and QTc warning" },
      { source: "NICE Clinical Guideline CG91 — Depression in adults", section: "Pharmacological treatment" },
      { source: "Cipriani A et al. Lancet 2018 — Comparative efficacy of 21 antidepressants", section: "Network meta-analysis (escitalopram, not citalopram, ranked highest among SSRIs)" },
    ],
    indian: [
      { source: "KD Tripathi — Essentials of Medical Pharmacology, 8th edition", type: "textbook", section: "Chapter 33 — Antidepressant Drugs" },
      { source: "Indian Psychiatric Society — Clinical Practice Guidelines for Management of Depression", type: "guideline", section: "Section on pharmacotherapy — SSRIs" },
      { source: "NMC CBME Curriculum — Pharmacology (Second Professional)", type: "curriculum", section: "Topic: Drugs acting on CNS — Antidepressants" },
      { source: "NMC CBME Curriculum — Psychiatry (Final Professional)", type: "curriculum", section: "Topic: Psychopharmacology — Mood disorders" },
      { source: "National Mental Health Programme (NMHP) / District Mental Health Programme (DMHP)", type: "regulatory", section: "Essential medicines for mental health — SSRIs" },
      { source: "Tele-MANAS (National Tele-Mental Health Helpline) — 14416", type: "regulatory", section: "Mental health support resource", url: "tel:14416" },
      { source: "CDSCO — Central Drugs Standard Control Organisation", type: "regulatory", section: "Citalopram — Schedule H prescription status" },
    ],
  },

  /* ---- Final Architecture Pass — canonical template v2.0 ---- */

  /* Clinical decision path — algorithm-style decision tree */
  clinicalDecisionPath: {
    title: "When to choose Citalopram for depression",
    startNodeId: "start",
    nodes: [
      {
        id: "start",
        question: "Patient presents with depression and citalopram is being considered",
        branches: [
          { label: "Adult, no risk factors", next: "adult-no-risk" },
          { label: "Elderly (>60) or cardiac or on PPI", next: "high-risk" },
          { label: "Long-QT syndrome or torsades history", next: "contraindicated" },
        ],
      },
      {
        id: "adult-no-risk",
        question: "Adult patient, no QTc risk factors, no CYP2C19 inhibitors",
        recommendation: "Consider citalopram 20mg OD (max 40mg) ONLY if escitalopram is unavailable or cost-prohibitive. Baseline ECG recommended. Strongly prefer escitalopram 10mg OD as default.",
        reasoning: "Citalopram has no clinical advantage over escitalopram. The 2011 FDA dose cap (40mg) limits dose escalation options. Escitalopram is the S-enantiomer alone at half the dose, without the R-enantiomer's hERG blockade.",
      },
      {
        id: "high-risk",
        question: "Elderly (>60), hepatic impairment, cardiac history, or on CYP2C19 inhibitor (omeprazole, esomeprazole, fluconazole)",
        recommendation: "AVOID citalopram: use escitalopram or sertraline. If citalopram is unavoidable, cap at 20mg/day and obtain baseline + serial ECGs.",
        reasoning: "The 20mg/day cap in these patients limits efficacy, and QTc monitoring is harder in Indian practice. CYP2C19 inhibitors (especially omeprazole, extremely common in India) raise citalopram levels ~2-fold and force a 20mg/day cap.",
        branches: [
          { label: "On long-term omeprazole", next: "ppi-interaction" },
          { label: "Elderly with cardiac comorbidity", next: "elderly-cardiac" },
        ],
      },
      {
        id: "ppi-interaction",
        question: "Patient on long-term omeprazole or esomeprazole (very common in India)",
        recommendation: "AVOID citalopram. Use sertraline (not affected by CYP2C19) or escitalopram (less affected). If citalopram must be used, cap at 20mg/day.",
        reasoning: "PPIs are CYP2C19 inhibitors. Concurrent use raises citalopram levels ~2-fold and forces a 20mg/day cap that limits antidepressant efficacy. This is one of the most common Indian prescribing pitfalls.",
      },
      {
        id: "elderly-cardiac",
        question: "Elderly patient with cardiac comorbidity",
        recommendation: "AVOID citalopram: use sertraline (lowest QTc burden among SSRIs) or escitalopram. If citalopram must be used, cap at 20mg/day and obtain baseline + serial ECGs.",
        reasoning: "Elderly have age-related CYP2C19 decline, comorbid cardiac disease, and polypharmacy with QTc-prolonging drugs. The 20mg cap and QTc monitoring difficulty make citalopram a poor choice.",
      },
      {
        id: "contraindicated",
        question: "Congenital long-QT syndrome, history of torsades, concurrent pimozide/thioridazine, or MAOI within 14 days",
        recommendation: "CONTRAINDICATED. Do NOT prescribe citalopram. Use sertraline or escitalopram (with caution and ECG monitoring). For MAOI: wait 14 days.",
        reasoning: "Citalopram's R-enantiomer blocks hERG → QTc prolongation → torsades. Combining with other QTc-prolonging drugs or congenital long-QT is dangerous. MAOI + SSRI = fatal serotonin syndrome.",
      },
      {
        id: "partial-response",
        question: "Patient on citalopram 40mg for 6 weeks has partial response (PHQ-9 18 → 12)",
        recommendation: "Cannot exceed 40mg cap. Options: (1) augment with bupropion XL 150mg or mirtazapine 15mg; (2) switch to escitalopram 10–20mg (wider therapeutic range); (3) add CBT. Reassess at 12 weeks.",
        reasoning: "Citalopram's dose cap is the key clinical difference vs sertraline (200mg max) or escitalopram (20mg max but with safer profile). When the cap is reached without remission, augmentation or switching is the only option. NOT dose escalation.",
      },
      {
        id: "switch-to-escitalopram",
        question: "When should you switch from citalopram to escitalopram?",
        recommendation: "Switch in: (1) any elderly or cardiac patient; (2) any patient on a PPI; (3) any patient with QTc >450ms (men) / >470ms (women) or QTc increase >30ms; (4) any patient reaching 40mg cap without remission. Switch protocol: stop citalopram, wait 24–48h, start escitalopram 10mg OD.",
        reasoning: "Escitalopram is the S-enantiomer alone (the active half) at half the dose, without the R-enantiomer's hERG blockade. Citalopram has essentially no clinical advantage over escitalopram. Switching is straightforward (no washout needed, same active moiety).",
      },
    ],
  },

  /* Educational prescription template (India) */
  educationalPrescription: {
    scenario: "Typical Indian OPD initiation for first-episode moderate depression in an adult (no QTc risk factors)",
    lines: [
      "Rx",
      "Tab Citalopram 10 mg",
      "1 tab OD morning after food × 5 days",
      "",
      "Then increase to:",
      "Tab Citalopram 20 mg",
      "1 tab OD morning after food",
      "",
      "Maximum: 40 mg/day (20 mg/day if elderly >60, hepatic impairment, or on omeprazole/esomeprazole/fluconazole)",
      "",
      "Advice: Take in morning with food. Do not stop suddenly.",
      "Tell every doctor and pharmacist you take citalopram.",
      "Avoid omeprazole, erythromycin, and other interacting drugs: discuss alternatives.",
      "Seek emergency help for palpitations, fainting, or near-fainting.",
      "Report if feeling worse or new suicidal thoughts. Tele-MANAS 14416 for crisis.",
    ],
    followUp: [
      "Review after 2 weeks: tolerability, suicidality, side effects. ECG if symptomatic.",
      "Review after 4 weeks: early response (sleep, appetite, energy).",
      "Review after 6 weeks. PHQ-9; if <30% reduction and under 40mg cap, increase to 40mg.",
      "Review after 12 weeks: full response assessment.",
      "If remission (PHQ-9 <5): continue 6–12 months, then taper over 4+ weeks.",
      "If QTc >450ms (men) / >470ms (women) at any point: stop citalopram, switch to escitalopram or sertraline.",
    ],
    disclaimer: "Educational example only. Not a substitute for clinical judgment. Always verify dosing against current prescribing information, obtain a baseline ECG, and individualise for each patient. In most Indian clinical scenarios, escitalopram is now preferred over citalopram.",
  },

  /* Common mistakes */
  commonMistakes: [
    {
      mistake: "Prescribing citalopram 40mg/day to a patient on long-term omeprazole",
      why: "Omeprazole is a strong CYP2C19 inhibitor that raises citalopram levels ~2-fold. The FDA mandates a 20mg/day cap in this combination. This is one of the most common Indian prescribing pitfalls because omeprazole is so widely used.",
      correction: "Always ASK about PPI use before prescribing citalopram. If the patient is on omeprazole or esomeprazole, either cap citalopram at 20mg/day or (preferably) switch to sertraline or escitalopram (less affected by CYP2C19).",
    },
    {
      mistake: "Exceeding 40mg/day in adults (or 20mg/day in elderly)",
      why: "The 2011 FDA Drug Safety Communication made the 40mg/20mg cap non-negotiable due to dose-dependent QTc prolongation and torsades de pointes risk. Higher doses provide minimal additional antidepressant benefit but substantially raise QTc.",
      correction: "Maximum 40mg/day in adults; 20mg/day in elderly (>60), hepatic impairment, CYP2C19 poor metabolisers, and patients on CYP2C19 inhibitors. If response is inadequate at the cap, AUGMENT or SWITCH. Do NOT exceed the cap.",
    },
    {
      mistake: "Not obtaining a baseline ECG, especially in elderly or cardiac patients",
      why: "QTc monitoring is essential because citalopram's QTc effect is unpredictable in individual patients. In Indian government OPDs, ECG access is variable and baseline ECG is often skipped. This is a recognised safety gap.",
      correction: "Baseline ECG is MANDATORY in elderly (>60), cardiac patients, and those on QTc-prolonging drugs. STRONGLY recommended in all patients where feasible. Repeat ECG if symptomatic (palpitations, syncope) or if dose increased.",
    },
    {
      mistake: "Choosing citalopram over escitalopram without a clear reason",
      why: "Citalopram has essentially NO clinical advantage over escitalopram: escitalopram is the S-enantiomer alone at half the dose, without the R-enantiomer's hERG blockade. The Lancet 2018 network meta-analysis ranked escitalopram (not citalopram) among the best.",
      correction: "Default to escitalopram 10mg OD when citalopram is being considered. Reserve citalopram for cost-sensitive patients (the cost difference is small) or those already stable on long-term citalopram.",
    },
    {
      mistake: "Not screening for concurrent QTc-prolonging drugs",
      why: "Citalopram's QTc effect is additive with other QTc-prolonging drugs. Common Indian offenders: moxifloxacin, erythromycin, clarithromycin, ondansetron (IV), haloperidol (IV), pimozide, thioridazine, amiodarone, sotalol, methadone.",
      correction: "Always review the patient's full medication list before prescribing citalopram. If QTc-prolonging drugs are needed, switch to sertraline (lowest QTc burden) or use citalopram only with serial ECGs and at the lowest effective dose.",
    },
    {
      mistake: "Forgetting to check sodium in elderly within the first 2 weeks",
      why: "SSRIs cause SIADH in ~0.5–1% of patients. Risk is highest in elderly females in the first 2 weeks. Can cause confusion, seizures, or falls: often misattributed to dementia or 'old age' in Indian geriatric practice.",
      correction: "Check serum sodium at baseline in elderly. Recheck within 2 weeks if symptomatic (confusion, headache, lethargy, falls). Counsel family to watch for these signs.",
    },
    {
      mistake: "Combining with MAOIs or not waiting the 14-day washout",
      why: "MAOI + SSRI = potentially fatal serotonin syndrome. The 14-day washout is non-negotiable.",
      correction: "Always ask about MAOI use before starting. Wait at least 14 days after stopping an MAOI before starting citalopram, and vice versa.",
    },
    {
      mistake: "Not asking about sexual dysfunction",
      why: "Sexual dysfunction affects 30–50% of patients on SSRIs and is the #1 reason for non-adherence. Patients rarely volunteer it, especially in Indian cultural contexts where sexual health is stigmatised.",
      correction: "Ask directly at every follow-up: 'Any changes in sexual interest or function?' If present, consider dose reduction, adding bupropion, or switching to bupropion/mirtazapine.",
    },
  ],

  /* When NOT to use — red card */
  whenNotToUse: [
    {
      scenario: "Congenital long-QT syndrome or history of torsades de pointes",
      reason: "Citalopram's R-enantiomer blocks hERG channels → QTc prolongation → torsades. Adding to a patient with baseline long-QT is dangerous.",
      alternative: "Sertraline (lowest QTc burden among SSRIs) or escitalopram (less QTc effect than citalopram). Avoid ALL QTc-prolonging drugs.",
    },
    {
      scenario: "Concurrent pimozide, thioridazine, or ziprasidone",
      reason: "Additive QTc prolongation → torsades de pointes. Pimozide + citalopram is explicitly contraindicated in the FDA label.",
      alternative: "Switch antipsychotic to one with lower QTc burden (aripiprazole, lurasidone) OR switch SSRI to sertraline. Do not combine citalopram with these antipsychotics.",
    },
    {
      scenario: "Concurrent strong CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole, fluvoxamine) at doses above 20mg/day",
      reason: "CYP2C19 inhibition raises citalopram levels ~2-fold, increasing QTc risk. FDA mandates 20mg/day cap with these combinations, which limits antidepressant efficacy.",
      alternative: "Switch to sertraline (not significantly affected by CYP2C19) or escitalopram (less affected). If the CYP2C19 inhibitor is essential and citalopram must be continued, cap at 20mg/day and monitor ECG.",
    },
    {
      scenario: "Elderly patients (>60 years) with comorbid cardiac disease",
      reason: "20mg/day cap limits efficacy, age-related CYP2C19 decline increases exposure, comorbid cardiac disease raises QTc risk, and polypharmacy with QTc-prolonging drugs is common.",
      alternative: "Escitalopram 10mg OD (preferred, wider therapeutic range, lower QTc risk) or sertraline 25–50mg OD (lowest QTc burden).",
    },
    {
      scenario: "Active MAOI use (within 14 days)",
      reason: "Fatal serotonin syndrome. The 14-day washout is absolute.",
      alternative: "Wait 14 days after stopping MAOI before starting citalopram.",
    },
    {
      scenario: "Bipolar depression without mood stabiliser",
      reason: "SSRI monotherapy can trigger a manic switch: potentially dangerous. Same risk as all antidepressants.",
      alternative: "Mood stabiliser first (lithium, valproate, lamotrigine). SSRI only if mood stabiliser alone is insufficient, and prefer sertraline or fluoxetine (better bipolar depression data).",
    },
  ],

  /* Indian ward pearls */
  wardPearls: {
    professorMayAsk: [
      "What is the relationship between citalopram and escitalopram, and why does it matter clinically? (Citalopram = racemic; escitalopram = S-enantiomer alone. The R-enantiomer in citalopram is essentially inactive at SERT but contributes disproportionately to hERG blockade and QTc prolongation.)",
      "What is the 2011 FDA Drug Safety Communication on citalopram, and what are the dose caps? (Dose-dependent QTc prolongation → torsades risk. Cap: 40mg/day adults, 20mg/day elderly/hepatic/CYP2C19-inhibited.)",
      "Why is citalopram rarely the right choice over escitalopram? (Same active moiety at half the dose with escitalopram, no R-enantiomer hERG blockade, no 20mg cap limiting efficacy, lower QTc risk. The Lancet 2018 NMA ranked escitalopram higher.)",
      "A patient on long-term omeprazole is prescribed citalopram 40mg/day by a GP. What is wrong, and what would you do? (CYP2C19 inhibition by omeprazole raises citalopram levels ~2-fold. FDA mandates 20mg/day cap. Switch to sertraline or escitalopram, or cap citalopram at 20mg/day.)",
      "Which CYP enzyme metabolises citalopram, and which common Indian drugs inhibit it? (CYP2C19. Omeprazole, esomeprazole, fluconazole, fluvoxamine, moclobemide: extremely common in Indian practice.)",
      "What is the black box warning for citalopram? (Increased suicidality in patients <25 years, same as all antidepressants.)",
    ],
    residentExpects: [
      "Know the dose caps cold: 40mg adults, 20mg elderly/hepatic/CYP2C19-inhibited. Never exceed.",
      "Know the CYP2C19 inhibitors that force the 20mg/day cap: omeprazole, esomeprazole, fluconazole, fluvoxamine.",
      "Know when to switch citalopram to escitalopram: any elderly or cardiac patient, any patient on a PPI, any patient with QTc >450ms (men)/470ms (women) or >30ms increase.",
      "Know the switch protocol: stop citalopram, wait 24–48h, start escitalopram 10mg OD. No washout needed (same active moiety).",
      "Know augmentation options when the 40mg cap is reached without remission: bupropion XL 150mg, mirtazapine 15mg.",
      "Know when to refer to psychiatry: no response at capped dose at 12 weeks, QTc concerns, suicidal ideation, bipolar suspicion.",
    ],
    consultantsDo: [
      "Obtain baseline ECG in ALL patients starting citalopram, not just elderly. QTc monitoring is a citalopram-specific safety requirement.",
      "Default to escitalopram over citalopram in nearly every case: citalopram has no clinical advantage and worse safety.",
      "Actively screen for concurrent omeprazole, esomeprazole, fluconazole, and QTc-prolonging drugs before prescribing citalopram.",
      "Use PHQ-9 at every visit for objective monitoring.",
      "Screen for bipolar disorder (MDQ) before starting any antidepressant.",
      "Continue treatment for 6–12 months after remission for first episode; longer for recurrent.",
      "Consider cost. Jan Aushadhi generic citalopram is ₹2–4/tablet, but Jan Aushadhi escitalopram (₹4–8) is a better value proposition given the safety profile.",
    ],
    internsMiss: [
      "Forgetting to ask about omeprazole/esomeprazole use before prescribing citalopram: extremely common in Indian patients.",
      "Prescribing citalopram 40mg/day to an elderly patient (cap is 20mg/day).",
      "Not obtaining a baseline ECG in elderly or cardiac patients.",
      "Not counselling about the QTc risk and what to do if palpitations or syncope occur.",
      "Not asking about sexual dysfunction: patient stops silently.",
      "Not checking sodium in elderly: presents with confusion 2 weeks later.",
      "Not screening for bipolar disorder: patient has manic switch.",
      "Not involving family in monitoring (critical in Indian joint family system).",
      "Stopping abruptly when patient feels better: discontinuation syndrome.",
      "Not providing Tele-MANAS number (14416) for crisis support.",
    ],
  },

  /* Refined high-yield level */
  highYieldLevel: "high",

  /* Drug family navigation */
  drugFamilyNav: {
    familyName: "SSRIs (Selective Serotonin Reuptake Inhibitors)",
    members: [
      { name: "Sertraline", slug: "sertraline", relationship: "Same class (SSRI)", distinguishing: "SSRI of choice in pregnancy; σ1 agonism; 6 FDA indications" },
      { name: "Fluoxetine", slug: "fluoxetine", relationship: "Same class (SSRI)", distinguishing: "Longest half-life; only SSRI for bulimia; paediatric ≥8yr" },
      { name: "Escitalopram", slug: "escitalopram", relationship: "S-enantiomer of citalopram (preferred)", distinguishing: "S-enantiomer of citalopram; lowest CYP interactions; QTc watch (but safer than citalopram)" },
      { name: "Paroxetine", slug: "paroxetine", relationship: "Same class (SSRI)", distinguishing: "Shortest half-life (worst discontinuation); Category D; tamoxifen interaction" },
      { name: "Citalopram", slug: "citalopram", relationship: "Current drug", distinguishing: "Racemic parent of escitalopram; R-enantiomer hERG blockade; dose-dependent QTc; 40mg cap (20mg elderly); 2011 FDA label change" },
      { name: "Fluvoxamine", slug: "fluvoxamine", relationship: "Same class (SSRI)", distinguishing: "OCD-only FDA indication; CYP1A2 inhibitor; tizanidine contraindicated" },
    ],
  },

  /* Learning time breakdown */
  learningTimeBreakdown: {
    read: "16 min",
    study: "40 min",
    revision: "7 min",
  },

  /* ---- Educational UX Layer ---- */

  /* Inline micro-quizzes — one after each major learning milestone */
  microQuizzes: [
    {
      id: "quiz-mechanism",
      question: "Which enantiomer of citalopram is responsible for QTc prolongation?",
      options: ["The S-enantiomer (escitalopram)", "The R-enantiomer (essentially inactive at SERT but blocks hERG)", "Both enantiomers equally", "Neither — QTc prolongation is unrelated to stereochemistry"],
      correctIndex: 1,
      explanation: "The R-enantiomer is essentially inactive at SERT (so it doesn't contribute to antidepressant effect) but blocks hERG potassium channels, causing QTc prolongation. This is why escitalopram (S-enantiomer alone) is safer — same antidepressant benefit, no R-enantiomer hERG blockade.",
      afterSectionId: "mechanism",
    },
    {
      id: "quiz-dose-cap",
      question: "What is the maximum daily dose of citalopram in a healthy 40-year-old adult?",
      options: ["20 mg/day", "40 mg/day", "60 mg/day", "80 mg/day"],
      correctIndex: 1,
      explanation: "40 mg/day in adults. The 2011 FDA Drug Safety Communication capped the dose due to dose-dependent QTc prolongation and torsades de pointes risk. Higher doses provide minimal additional antidepressant benefit but substantially raise QTc. NEVER exceed 40 mg/day in adults.",
      afterSectionId: "timeline",
    },
    {
      id: "quiz-elderly-cap",
      question: "What is the maximum daily dose of citalopram in a 75-year-old patient?",
      options: ["10 mg/day", "20 mg/day", "30 mg/day", "40 mg/day"],
      correctIndex: 1,
      explanation: "20 mg/day in patients >60 years. The same 20 mg/day cap applies to hepatic impairment, CYP2C19 poor metabolisers, and patients on strong CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole). The 2011 FDA label change made this non-negotiable.",
      afterSectionId: "side-effects",
    },
    {
      id: "quiz-ppi-interaction",
      question: "A patient on long-term omeprazole 20mg/day is prescribed citalopram. What is the maximum safe dose of citalopram?",
      options: ["10 mg/day", "20 mg/day", "40 mg/day", "60 mg/day"],
      correctIndex: 1,
      explanation: "20 mg/day. Omeprazole is a strong CYP2C19 inhibitor that raises citalopram levels ~2-fold. FDA mandates a 20 mg/day cap with concurrent CYP2C19 inhibitors. This is one of the most common Indian prescribing pitfalls because omeprazole is so widely used for dyspepsia. Prefer switching to sertraline or escitalopram.",
      afterSectionId: "monitoring",
    },
    {
      id: "quiz-contraindications",
      question: "Which of the following is an ABSOLUTE contraindication to citalopram?",
      options: ["Asthma", "Congenital long-QT syndrome", "Type 2 diabetes", "Hypothyroidism"],
      correctIndex: 1,
      explanation: "Congenital long-QT syndrome is an absolute contraindication — citalopram's R-enantiomer blocks hERG channels → QTc prolongation → torsades de pointes. Other absolute contraindications: concurrent pimozide, MAOI within 14 days. Use sertraline (lowest QTc burden) or escitalopram (less QTc effect) instead.",
      afterSectionId: "contraindications",
    },
    {
      id: "quiz-vs-escitalopram",
      question: "Why is escitalopram preferred over citalopram in modern practice?",
      options: [
        "Escitalopram has a longer half-life",
        "Escitalopram is the S-enantiomer alone — same antidepressant effect at half the dose, without the R-enantiomer's hERG blockade",
        "Escitalopram is cheaper",
        "Escitalopram has more FDA indications",
      ],
      correctIndex: 1,
      explanation: "Escitalopram is the S-enantiomer alone (the active half of citalopram's racemic mixture). At half the dose (10mg vs 20mg), it provides the same antidepressant effect WITHOUT the R-enantiomer's hERG channel blockade. It also has a wider therapeutic range (up to 20mg vs citalopram's 40mg cap with no 20mg elderly cap). The Lancet 2018 NMA ranked escitalopram (not citalopram) among the best.",
      afterSectionId: "evidence-practice",
    },
    {
      id: "ssri-cit-01",
      question: "Among the six SSRIs, which agent does the Know Your Pill monograph single out as the most SERT-selective member of the class?",
      options: [
        "Fluoxetine — its loose receptor profile (NET, 5-HT2C) is precisely why it is the least selective",
        "Sertraline — its fingerprint is the broadest FDA label in the class",
        "Paroxetine — the highest affinity for muscarinic receptors of the group",
        "Citalopram — the class benchmark for clean SERT selectivity"
      ],
      correctIndex: 3,
      explanation: "KYP tags citalopram as the most SERT-selective SSRI — its identity is serotonin-transporter purity. Fluoxetine is the loosest of the class (NET and 5-HT2C effects), sertraline's claim to fame is its broad label plus a mild DAT effect, and paroxetine's receptor profile is actually dirtied by muscarinic (anticholinergic) affinity. In exam one-liners, 'cleanest SERT selectivity' points to the citalopram family.",
      afterSectionId: "mechanism",
    },
    {
      id: "ssri-cit-02",
      question: "A resident is listing SSRI half-lives from memory. Citalopram's is best stated as:",
      options: [
        "About 5 hours for the parent, with an active O-desmethyl metabolite",
        "About 18 hours with an active metabolite extending the effect",
        "About 33 hours with no active metabolite — comfortably once-daily",
        "Roughly 4-6 days, long enough to support a weekly formulation"
      ],
      correctIndex: 2,
      explanation: "Citalopram's half-life is about 33 hours (Tripathi 7e) with no active metabolite, so once-daily dosing is easy and it is not the class's discontinuation offender. The 5-hour/O-desmethyl profile is venlafaxine; 18 hours describes fluvoxamine (which also lacks an active metabolite — option B fails twice); and the 4-6 day half-life with a weekly formulation is fluoxetine's, thanks to long-lived norfluoxetine. Half-lives are the classic SSRI fingerprint distractor set.",
      afterSectionId: "timeline",
    },
    {
      id: "ssri-cit-03",
      question: "A 72-year-old woman started citalopram 40 mg daily elsewhere for depression now reports dizziness; ECG shows QTc 488 ms. The most appropriate action:",
      options: [
        "Switch to fluoxetine 60 mg — a more cardiac-forgiving SSRI at that dose",
        "Reassure — a QTc of 488 ms needs no action on any SSRI",
        "Cut citalopram to the age-adjusted ceiling of 20 mg/day and reassess the QTc",
        "Start propranolol to blunt catecholamine-triggered arrhythmia and keep the 40 mg dose"
      ],
      correctIndex: 2,
      explanation: "Citalopram prolongs the QTc in a dose-dependent manner — the basis of the FDA 2011 warning capping it at 40 mg/day, and at 20 mg/day for patients over 60 years. This 72-year-old is double over her age-adjusted ceiling, so the correct move is dose reduction (with electrolyte and concomitant QT-drug review) and ECG follow-up. Fluoxetine 60 mg is a bulimia dose with no cardiac-free pass, propranolol does not shorten drug-induced QT stretch, and 'no action on any SSRI' is false — sertraline or escitalopram would be the cardiac-friendlier swaps.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ssri-cit-04",
      question: "A 45-year-old on citalopram 40 mg for MDD is genotyped as a CYP2C19 poor metaboliser; his cardiac history is clean. The correct dose ceiling is:",
      options: [
        "No ceiling applies — genotype does not alter citalopram dosing",
        "80 mg/day — poor metabolisers need more drug for the same SERT effect",
        "20 mg/day — the FDA cap for CYP2C19 poor metabolisers",
        "30 mg/day with weekly ECGs — the standard poor-metaboliser schedule"
      ],
      correctIndex: 2,
      explanation: "Citalopram is cleared notably via CYP2C19, so poor metabolisers run higher exposures — FDA labelling caps them at 20 mg/day, the same ceiling as for patients over 60, precisely to limit dose-dependent QTc risk. Doubling to 80 mg doubles the arrhythmia hazard, 30 mg with weekly ECGs is an invented schedule, and genotype absolutely does change this drug's dosing. Strong 2C19 inhibitors (e.g., omeprazole) call for the same 20 mg cap.",
      afterSectionId: "timeline",
    },
    {
      id: "ssri-cit-05",
      question: "A resident proposes citalopram for a patient with MDD and comorbid panic disorder, describing it as having 'one of the broadest FDA labels in the class'. Best correction:",
      options: [
        "Citalopram's FDA label is major depressive disorder — the panic-disorder use is off-label",
        "Citalopram carries FDA labels for MDD, panic disorder and OCD",
        "Panic disorder is labelled for citalopram but not for sertraline",
        "Citalopram's label covers bulimia nervosa instead of panic disorder"
      ],
      correctIndex: 0,
      explanation: "Citalopram's indication anchor is MDD — panic and most other uses are off-label (KYP: 'MDD + off-label panic, etc.'). The broad-label credit belongs to sertraline, panic labels sit with sertraline/paroxetine/fluoxetine, and bulimia nervosa is fluoxetine's exclusive label. Label-precision traps like this are NEET-PG and USMLE staples.",
      afterSectionId: "quick-facts",
    },
    {
      id: "ssri-cit-06",
      question: "Which statement about the citalopram–escitalopram relationship is correct?",
      options: [
        "Escitalopram is the R-enantiomer of citalopram and is pharmacologically inert",
        "Escitalopram is the S-enantiomer of citalopram; the R-enantiomer antagonises its allosteric SERT effect",
        "Citalopram is a prodrug converted to escitalopram by CYP2D6",
        "Racemic citalopram contains two active diastereomers in a 1:1 ratio"
      ],
      correctIndex: 1,
      explanation: "Citalopram is a racemate; escitalopram is its pure S-enantiomer, effective at about half the dose with milder effects (Tripathi). The R-enantiomer is not simply inert ballast — it counteracts the S-enantiomer's allosteric binding to SERT, the pharmacological basis for escitalopram's cleaner, lower-dose profile. The metabolite-conversion story is backwards (that pattern is venlafaxine→desvenlafaxine), and a racemate mixes enantiomers, not diastereomers.",
      afterSectionId: "mechanism",
    },
    {
      id: "ssri-cit-07",
      question: "Two weeks into citalopram 20 mg, a 34-year-old reports queasiness, daytime sleepiness and drenching sweats, and wants to stop everything. Best advice:",
      options: [
        "Stop now — this triad signals a hypersensitivity reaction",
        "Reassure: nausea, somnolence and sweating are citalopram's commonest early effects and usually settle; simple dosing adjustments can help",
        "Switch to paroxetine the same day for smoother tolerability",
        "Add long-term ondansetron to cover the serotonergic nausea"
      ],
      correctIndex: 1,
      explanation: "Nausea, somnolence and sweating are exactly the common adverse effects KYP lists for citalopram; they typically attenuate within 1-2 weeks, so reassurance plus practical measures (food, dose timing) beats abandonment — abrupt stopping risks discontinuation symptoms. Paroxetine trades these for a heavier anticholinergic and discontinuation burden, and chronic ondansetron is no strategy — it, too, prolongs the QTc.",
      afterSectionId: "timeline",
    },
    {
      id: "ssri-cit-08",
      question: "NEET-PG style one-liner: in SSRI overdose, which agent is most linked to dose-dependent QTc prolongation and torsades — the reason Tripathi advises avoiding it in patients at high suicide risk?",
      options: [
        "Sertraline — the class's best-documented cardiac-safety profile",
        "Escitalopram — at therapeutic doses it is the QT-safest option",
        "Fluoxetine — notorious for lethal arrhythmias in overdose",
        "Citalopram — recorded overdose deaths from QT stretch"
      ],
      correctIndex: 3,
      explanation: "Citalopram is the overdose outlier among SSRIs: dose-related QTc prolongation with a few recorded fatalities is why Tripathi flags it for patients likely to attempt suicide, and why the FDA imposed the 40 mg/20 mg caps in 2011. Sertraline — not citalopram — actually holds the best cardiac-safety data, and fluoxetine is among the safest in overdose; the SSRIs' overdose safety is what displaced TCAs. Escitalopram's QT signal is smaller than its parent's, though it shares the mechanism.",
      afterSectionId: "high-yield-summary",
    },
    {
      id: "ds-citalopram-02",
      question: "A patient is known to be a CYP2C19 poor metaboliser. What is the appropriate maximum citalopram dose?",
      options: [
        "80 mg/day",
        "20 mg/day",
        "60 mg/day",
        "40 mg/day"
      ],
      correctIndex: 1,
      explanation: "CYP2C19 poor metabolisers clear citalopram slowly, so levels - and QTc risk - rise disproportionately; the maximum is therefore halved to 20 mg/day. The same 20 mg cap applies in adults over 60, in hepatic impairment, and with cimetidine.",
      afterSectionId: "high-yield-summary",
    },
  ],

  /* End-of-page active recall questions */
  activeRecallQuestions: [
    {
      question: "What is the relationship between citalopram and escitalopram? Which enantiomer is responsible for QTc prolongation, and why?",
      answer: "Citalopram is the racemic mixture of R- and S-enantiomers. Escitalopram is the S-enantiomer alone (the active half). The R-enantiomer is essentially inactive at SERT but blocks hERG potassium channels → QTc prolongation → torsades de pointes. This is why escitalopram is preferred: same antidepressant effect at half the dose, without the R-enantiomer's cardiac risk.",
      topic: "Mechanism",
    },
    {
      question: "State the 2011 FDA Drug Safety Communication dose caps for citalopram. In which patient groups is the cap reduced to 20mg/day?",
      answer: "Maximum 40mg/day in adults. Reduced to 20mg/day in: (1) elderly >60 years, (2) hepatic impairment, (3) CYP2C19 poor metabolisers, and (4) patients on strong CYP2C19 inhibitors (omeprazole, esomeprazole, fluconazole, fluvoxamine, moclobemide). The cap is non-negotiable due to dose-dependent QTc prolongation and torsades de pointes risk.",
      topic: "Safety",
    },
    {
      question: "A 70-year-old woman on long-term omeprazole 20mg for reflux is prescribed citalopram 40mg/day by her GP. Critically evaluate the prescription.",
      answer: "Two errors: (1) the 20mg/day cap in elderly was exceeded (she's 70, >60 years); (2) the 20mg/day cap with concurrent CYP2C19 inhibitor (omeprazole) was exceeded. Management: stop citalopram, switch to escitalopram 10mg OD or sertraline 25–50mg OD, obtain baseline ECG and electrolytes, repeat ECG in 1 week, counsel the GP. If torsades symptoms occur (syncope, palpitations), emergency care and IV magnesium.",
      topic: "Drug Interactions",
    },
    {
      question: "Why is citalopram rarely the right choice over escitalopram in modern practice? When might citalopram still be acceptable?",
      answer: "Escitalopram is the S-enantiomer alone at half the dose, without the R-enantiomer's hERG blockade, with a wider therapeutic range (up to 20mg vs citalopram's 40mg cap), and lower QTc risk. The Lancet 2018 NMA ranked escitalopram (not citalopram) among the best. Citalopram has essentially no clinical advantage. It might still be acceptable in: (1) cost-sensitive patients (slightly cheaper than escitalopram); (2) patients stable on long-term citalopram where switching is undesirable; (3) when escitalopram is unavailable.",
      topic: "Drug Selection",
    },
    {
      question: "List the Indian brands of citalopram and the Schedule H status. Is Jan Aushadhi generic citalopram available?",
      answer: "Indian brands: Cilift (Cipla), Citopam (Sun Pharma), Cital (Intas), Recital (Lupin). Schedule H (prescription-only). Jan Aushadhi generic citalopram IS available in 10mg, 20mg, and 40mg tablets, among the most affordable antidepressant options in India (₹2–4 per tablet). However, Jan Aushadhi escitalopram (slightly higher cost but better safety) is increasingly preferred.",
      topic: "Indian Context",
    },
    {
      question: "A patient on citalopram 40mg/day for 6 weeks has partial response (PHQ-9 18 → 12). What are the next steps? Why is dose escalation beyond 40mg NOT an option?",
      answer: "Cannot exceed 40mg/day (adult cap) due to dose-dependent QTc prolongation. Options: (1) augment with bupropion XL 150mg or mirtazapine 15mg; (2) switch to escitalopram 10–20mg (wider therapeutic range, lower QTc risk); (3) add CBT. Reassess at 12 weeks. This is the key clinical difference vs sertraline (200mg max): citalopram's dose cap forces earlier augmentation or switching.",
      topic: "Clinical Management",
    },
  ],

  /* Guided learning paths — each mode shows a curated subset of sections */
  learningPaths: [
    {
      mode: "patient",
      label: "Patient",
      estimatedTime: "5 min",
      description: "Plain language. What you need to know to take your medicine safely.",
      visibleSections: ["top", "quick-facts", "patient-education", "faq", "emergency"],
    },
    {
      mode: "mbbs",
      label: "MBBS Student",
      estimatedTime: "18 min",
      description: "Foundations, mechanism, clinical uses, side effects (esp. QTc), and MBBS exam content.",
      visibleSections: ["top", "quick-facts", "learning-objectives", "knowledge-graph", "mechanism", "brain-regions", "neurotransmitters", "timeline", "clinical-uses", "side-effects", "monitoring", "contraindications", "prescriber-guide", "interactions", "patient-education", "learning-module", "high-yield-summary", "faq"],
    },
    {
      mode: "neetPg",
      label: "NEET PG / INICET",
      estimatedTime: "32 min",
      description: "Full clinical detail with exam-specific content, PYQs, and drug comparisons (esp. citalopram vs escitalopram).",
      visibleSections: ["top", "quick-facts", "learning-objectives", "knowledge-graph", "mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline", "clinical-uses", "side-effects", "monitoring", "contraindications", "prescriber-guide", "evidence-practice", "interactions", "patient-education", "indian-clinical", "decision-path", "common-mistakes", "learning-module", "clinical-case", "drug-navigation", "high-yield-summary", "faq", "active-recall"],
    },
    {
      mode: "resident",
      label: "Resident / Clinician",
      estimatedTime: "38 min",
      description: "Everything: advanced reasoning, ward pearls, guideline comparison, full evidence.",
      visibleSections: ["top", "quick-facts", "learning-objectives", "knowledge-graph", "mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline", "clinical-uses", "side-effects", "monitoring", "contraindications", "prescriber-guide", "evidence-practice", "interactions", "patient-education", "indian-clinical", "decision-path", "common-mistakes", "learning-module", "clinical-case", "drug-navigation", "high-yield-summary", "faq", "active-recall", "references"],
    },
  ],

  /* Lesson grouping — sections organised into learning units */
  lessonGroups: [
    {
      number: 1,
      title: "Foundations",
      description: "What is this drug? Why does it matter?",
      sectionIds: ["top", "quick-facts", "learning-objectives", "knowledge-graph"],
      checkpoint: "You now know what Citalopram is, its racemic relationship to escitalopram, and the central role of the 2011 FDA Drug Safety Communication.",
    },
    {
      number: 2,
      title: "Mechanism & Neuroscience",
      description: "How does it work? Why does the R-enantiomer matter?",
      sectionIds: ["mechanism", "brain-regions", "neurotransmitters", "neural-pathways", "timeline"],
      checkpoint: "You understand the mechanism. S-enantiomer blocks SERT (antidepressant effect), R-enantiomer blocks hERG (QTc risk). This stereochemistry is THE central concept.",
    },
    {
      number: 3,
      title: "Clinical Practice",
      description: "When do you use it? What goes wrong, especially with QTc and CYP2C19?",
      sectionIds: ["clinical-uses", "side-effects", "monitoring", "contraindications", "evidence-practice", "interactions", "patient-education"],
      checkpoint: "You can now prescribe citalopram safely: you know the 40mg/20mg cap, the omeprazole interaction, the QTc monitoring requirement, and the contraindications.",
    },
    {
      number: 4,
      title: "Indian Context",
      description: "How is it actually used in Indian hospitals, and why is it being replaced by escitalopram?",
      sectionIds: ["indian-clinical", "decision-path", "common-mistakes"],
      checkpoint: "You know the Indian brands (Cilift, Citopam, Cital, Recital), the omeprazole prescribing pitfall, the common mistakes interns make, and when NOT to choose citalopram.",
    },
    {
      number: 5,
      title: "Exam Revision",
      description: "High-yield facts, clinical cases, and drug comparisons.",
      sectionIds: ["learning-module", "clinical-case", "drug-navigation", "high-yield-summary"],
      checkpoint: "You've reviewed the exam-specific content (dose cap, R-enantiomer, omeprazole interaction), worked through a clinical case, compared citalopram with alternatives, and have a one-page revision summary.",
    },
    {
      number: 6,
      title: "Active Recall",
      description: "Can you answer these without looking?",
      sectionIds: ["active-recall", "faq", "references"],
      checkpoint: "If you could answer all the active recall questions, you have exam-level mastery of Citalopram, including its relationship to escitalopram and the 2011 FDA dose cap.",
    },
  ],

  /* ---- Prescriber's Guide (Stahl layer) ---- */
  /** Educational paraphrase of Stahl's Essential Psychopharmacology:
   *  The Prescriber's Guide, 1st ed. (2005). Facts restated, not reproduced. */
  prescriberGuide: {
    sourceEdition: "Stahl's Essential Psychopharmacology: The Prescriber's Guide, 1st ed. (2005)",

    onsetTimeline: [
      "Therapeutic onset usually delayed 2–4 weeks",
      "No benefit by 6–8 weeks → dose increase or switch",
      "May continue working for years to prevent relapse",
    ],
    ifItWorks: [
      "Goal: complete remission plus prevention of future relapses",
      "Most often reduces or eliminates symptoms but is not a cure: symptoms can recur after stopping",
      "Continue until symptoms are gone (remission) or clearly reduced (e.g., OCD, PTSD)",
      "First depressive episode: continue 1 year once well; later episodes and anxiety disorders may need indefinite treatment",
    ],
    ifItDoesNotWork: [
      "Partial response is common: residual insomnia, fatigue, poor concentration",
      "Some patients are non-responders (treatment-resistant / refractory); some early responders 'poop-out'",
      "Options: raise dose, switch, or add an augmenting agent",
      "Consider psychotherapy and re-evaluation for another diagnosis or comorbid condition (medical illness, substance use)",
      "Apparent non-response from activation of latent bipolar disorder → stop the antidepressant and switch to a mood stabilizer",
    ],
    augmentationCombos: [
      "Trazodone, especially for insomnia",
      "Bupropion, mirtazapine, reboxetine, or cautious low-dose atomoxetine (citalopram can raise atomoxetine levels)",
      "Modafinil for fatigue, sleepiness, and poor concentration",
      "Mood stabilizers or atypical antipsychotics for bipolar depression, psychotic depression, treatment-resistant depression or anxiety",
      "Benzodiazepines; if all else fails for anxiety, gabapentin or tiagabine",
      "Hypnotics for insomnia; classically lithium, buspirone, or thyroid hormone",
    ],
    testsBeforeStarting: [
      "None required for healthy individuals",
    ],

    sideEffectLogic: [
      "Serotonin increases at receptors outside the therapeutic circuits: sleep centers (insomnia), gut (diarrhea)",
      "Rising serotonin can dampen dopamine release → emotional flattening, cognitive slowing, apathy",
      "Side effects are immediate and often fade; therapeutic effects are delayed and build over time",
      "Citalopram's unique mild antihistamine activity may add to sedation and fatigue in some patients",
    ],
    sideEffectManagement: [
      "Wait, most early effects fade",
      "Wait again",
      "Wait once more",
      "Take in the morning if nighttime insomnia; take at night if daytime sedation",
      "After a few weeks: switch to another agent or add other drugs",
    ],
    sideEffectRescue: [
      "Often better to try another SSRI or antidepressant monotherapy first",
      "Trazodone or a hypnotic for insomnia",
      "Bupropion, sildenafil, vardenafil, or tadalafil for sexual dysfunction",
      "Bupropion for emotional flattening, cognitive slowing, or apathy",
      "Mirtazapine for insomnia, agitation, and gastrointestinal effects",
      "Benzodiazepines for jitteriness and anxiety at initiation, especially in anxious patients",
    ],
    weightGain: "Reported but not expected: associated with both gain and loss in studies; relatively weight-neutral overall",
    sedation: "Occurs in a significant minority",

    dosing: [
      {
        indication: "Depression & anxiety disorders (adults)",
        starting: "20 mg/day",
        titration: "Increase by 20 mg/day after 1 or more weeks until desired efficacy",
        target: "20–60 mg/day",
        max: "60 mg/day",
        notes: [
          "Tablets are scored. Give 10 mg as half of a 20 mg tablet or 20 mg as half of a 40 mg tablet to save cost (tablets cost about the same in many markets)",
          "Many patients respond better to 40 mg than to 20 mg",
          "Once daily, any time of day the patient best tolerates",
        ],
      },
    ],
    dosageForms: ["Tablets 10 mg", "Tablets 20 mg (scored)", "Tablets 40 mg (scored)"],
    dosingTips: [
      "Dose at the lower end of the range in patients needing maximal tolerability",
      "Intolerable anxiety, insomnia, agitation, akathisia or activation on starting or stopping → consider activated bipolar disorder; switch to a mood stabilizer or atypical antipsychotic",
      "Many side effects are dose- and time-dependent. They spike with each increase, then fade",
    ],
    overdose: [
      "Rare fatalities reported, both alone and in combination with other drugs",
      "Vomiting, sedation, heart rhythm disturbances, dizziness, sweating, nausea, tremor",
      "Rarely amnesia, confusion, coma, convulsions",
    ],
    longTermUse: "Safe",
    habitForming: "No",
    howToStop: [
      "Taper not usually necessary, but is generally prudent to avoid potential withdrawal reactions",
      "Many patients tolerate: 50% reduction for 3 days → another 50% for 3 days → stop",
      "If withdrawal symptoms emerge, raise the dose to abort, then withdraw much more slowly",
    ],
    pharmacokinetics: [
      "Parent half-life 23–45 hours",
      "Weak CYP2D6 inhibitor",
      "Can raise TCA levels; may displace highly protein-bound drugs (e.g., warfarin)",
      "Fatal serotonin syndrome with MAOIs: do not combine; wait 14 days after stopping an MAOI, and 2 weeks after stopping citalopram before starting an MAOI",
      "Tramadol raises seizure risk; sumatriptan (and possibly other triptans) can rarely cause weakness, hyperreflexia, incoordination",
      "Via 2D6: may blunt codeine analgesia and raise levels of some beta blockers, atomoxetine, and thioridazine (dangerous arrhythmias)",
    ],
    doNotUse: [
      "If the patient is taking an MAO inhibitor",
      "If the patient is taking thioridazine",
      "Proven allergy to citalopram or escitalopram",
    ],

    specialPopulations: [
      {
        population: "Renal impairment",
        guidance: [
          "No dose adjustment for mild to moderate impairment",
          "Use cautiously in severe impairment",
        ],
      },
      {
        population: "Hepatic impairment",
        guidance: [
          "Recommended dose 20 mg/day; can raise to 40 mg/day for non-responders",
          "Dose cautiously at the lower end of the range for maximal tolerability",
        ],
      },
      {
        population: "Cardiac impairment",
        guidance: [
          "Clinical experience suggests citalopram is safe in cardiac patients",
          "SSRI treatment of depression after MI or in acute angina may reduce cardiac events and improve survival as well as mood",
        ],
      },
      {
        population: "Elderly",
        guidance: [
          "20 mg/day; 40 mg/day for non-responders: dose at the lower end when tolerability is an issue",
          "May be an especially well-tolerated SSRI in the elderly",
        ],
      },
      {
        population: "Children & adolescents",
        guidance: [
          "Not specifically approved, but preliminary data suggest safety and efficacy in children/adolescents with OCD and depression",
          "Observe for activation of bipolar disorder and suicidal ideation; counsel parents/guardians",
        ],
      },
      {
        population: "Pregnancy",
        guidance: [
          "Risk Category C, not generally recommended, especially first trimester; continuous treatment may nonetheless be necessary and has not been proven harmful",
          "At delivery: possible increased maternal bleeding and transient newborn irritability or sedation",
          "Late third-trimester exposure: neonatal complications reported (respiratory distress, cyanosis, apnea, seizures, feeding difficulty, hypoglycemia, jitteriness); consistent with toxicity or a discontinuation syndrome",
          "Weigh treatment risk against relapse risk, for many, continuing is the better choice",
        ],
      },
      {
        population: "Breast feeding",
        guidance: [
          "Some drug is found in breast milk; trace amounts in nursing infants",
          "If the infant becomes irritable or sedated, breastfeeding or the drug may need to be stopped",
          "Postpartum is high-risk for relapse: may need reinstitution late in the third trimester or shortly after delivery",
        ],
      },
    ],

    potentialAdvantages: [
      "Elderly patients",
      "Patients excessively activated or sedated by other SSRIs",
    ],
    potentialDisadvantages: [
      "May require dosage titration for optimal efficacy",
      "Can be sedating in some patients",
    ],
    primaryTargetSymptoms: [
      "Depressed mood",
      "Anxiety",
      "Panic attacks",
      "Avoidant behavior",
      "Re-experiencing",
      "Hyperarousal",
      "Sleep disturbance (insomnia and hypersomnia)",
    ],
    pearls: [
      "May be more tolerable than some other antidepressants",
      "May cause less sexual dysfunction than some other SSRIs",
      "Especially well tolerated in the elderly",
      "May be less well tolerated than escitalopram: its inactive R-enantiomer may interfere with the active S-enantiomer at the serotonin transporter",
      "Evidence in anxiety disorders is less comprehensive than for escitalopram and other SSRIs",
      "Can cause cognitive and affective 'flattening'",
      "Luteal-phase-only dosing may be more effective than continuous dosing for PMDD",
      "SSRIs may be less effective in women over 50 not taking estrogen",
      "SSRIs may help hot flushes in perimenopausal women",
      "Non-response in the elderly: consider mild cognitive impairment or Alzheimer disease",
    ],
  },

  /* ---- Metadata ---- */
  lastReviewed: "2026-07-13",
  reviewers: ["Compiled from Katzung 16e, Goodman & Gilman 14e, FDA Celexa label, FDA 2011 Drug Safety Communication, KD Tripathi 8e, IPS Depression Guidelines, NMC CBME Curriculum"],
};
