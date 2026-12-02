# ECG LIBRARY — Pattern Reference (DRAFT)

**How to use:** text-standardised entries for 30 core patterns; each entry gives the systematic findings, mechanism, clinical anchors and look-alike traps. Every ECG interpretation in this repository uses the 8-step protocol from [Module 08 Lesson 8.1](../modules/module-08-ecg-electrophysiology/lessons/01-ecg-fundamentals.md). Entries are designed to become parameters for the `KYP-ECG-SIM` simulator during platform integration.

## Systematic interpretation protocol (the fixed 8 steps)
1. Patient & comparison with previous 2. Rate (300 ÷ big boxes) 3. Rhythm (P–QRS relationship) 4. Axis 5. Intervals (PR, QRS, QT/QTc) 6. Wave morphology (P, QRS, ST, T) 7. Pattern synthesis 8. Clinical correlation.

## Index

| # | Pattern | Family |
|---|---|---|
| 1 | Normal sinus rhythm | Normal |
| 2 | Sinus tachycardia / 3 Sinus bradycardia | Sinus |
| 4 | First-degree AV block | AV block |
| 5 | Mobitz I (Wenckebach) | AV block |
| 6 | Mobitz II | AV block |
| 7 | Complete heart block | AV block |
| 8 | Atrial fibrillation | Atrial |
| 9 | Atrial flutter | Atrial |
| 10 | Multifocal atrial tachycardia | Atrial |
| 11 | AVNRT | SVT |
| 12 | WPW pre-excitation | SVT |
| 13 | RBBB | Conduction |
| 14 | LBBB | Conduction |
| 15 | LAFB | Conduction |
| 16 | LVH | Hypertrophy |
| 17 | RVH / 18 RA abnormality / 19 LA abnormality | Hypertrophy |
| 20 | Anterior STEMI / 21 Inferior STEMI (± RV) | Ischaemia |
| 22 | Posterior MI / 23 NSTEMI pattern | Ischaemia |
| 24 | Wellens / 25 De Winter | Ischaemia (LAD) |
| 26 | Hyperkalaemia / 27 Hypokalaemia | Electrolyte |
| 28 | Long QT / 29 Torsades / 30 VT & VF | Arrhythmia |

---

### 1 — Normal sinus rhythm
P upright I/II, inverted aVR; PR 120–200 ms; QRS < 120 ms; rate 60–100. **Trap:** "normal" needs all 8 steps completed, including comparison.

### 2 — Sinus tachycardia · 3 — Sinus bradycardia
Same sinus criteria, rate > 100 / < 60. Tachycardia: fever, pain, hypovolaemia, PE, sepsis, anxiety, drugs. Bradycardia: athletes, drugs, high vagal tone, inferior MI, hypothyroidism, raised ICP. **Trap:** sinus tachycardia at rest is a diagnosis to explain, not a normal finding.

### 4 — First-degree AV block
PR > 200 ms, every P conducts. Benign in isolation; monitor with AV-nodal drugs. **ASCII:** `P─QRS  P─QRS  P─QRS` (all PR long).

### 5 — Mobitz I (Wenckebach)
Progressive PR prolongation → dropped QRS → reset (shortest PR follows the drop). Nodal, usually transient. **ASCII:** `P──QRS  P───QRS  P────QRS  P────(drop)  P──QRS`
```
Rhythm strip (Mobitz I):          P  PR  QRS
Beat 1  P--|QRS      PR 0.20
Beat 2  P---|QRS     PR 0.28
Beat 3  P----|QRS    PR 0.36
Beat 4  P----X       dropped
Beat 5  P--|QRS      PR 0.20  (reset)
```

### 6 — Mobitz II
Constant PR with sudden dropped QRS; often wide QRS. Infra-nodal → permanent pacing generally indicated even if asymptomatic. **Trap:** 2:1 block cannot be classified I vs II from one strip — examine long strips and QRS width.

### 7 — Complete (third-degree) heart block
Complete P–QRS dissociation; junctional (narrow, 40–60) or ventricular (wide, 20–40) escape. Cannon a waves at the bedside. Pacing (reversible causes: inferior MI, drugs, hyperkalaemia, Lyme). **ASCII:** `P P  P   P  P  (marching independently)  QRS  (wide, slow escape)`.

### 8 — Atrial fibrillation
No P waves, undulating baseline, irregularly irregular QRS. Acute: rate, then cause (valve, ischaemia, thyroid, sepsis, alcohol, PE). Long-term: rate/rhythm/CHA₂DS₂-VASc-anticoagulation.
```
AF (schematic):  ~~~~|QRS  ~~~|QRS  ~~~~~|QRS  ~|QRS   (no P, irregular)
```

### 9 — Atrial flutter
Sawtooth F waves ~300/min (negative in II/III/aVF, positive in V1), usually 2:1 conduction → ventricular rate ~150. **Trap:** any regular narrow tachycardia at exactly ~150 is flutter until proven otherwise. Cavotricuspid-isthmus ablation is curative.

### 10 — Multifocal atrial tachycardia
≥ 3 distinct P morphologies, irregular rate; think COPD/hypoxaemia. Treat the lungs; AV-nodal blockers only carefully.

### 11 — AVNRT
Regular narrow tachycardia 140–220 with P buried in QRS or pseudo-r′ V1/pseudo-S in II. Terminates abruptly. Acute: vagal manoeuvres → adenosine. **ASCII:** `QRS with retrograde P hidden: |RPr| |RPr| |RPr|`.

### 12 — WPW pre-excitation
Short PR (< 120 ms) + **delta wave** (slurred QRS upstroke) + wide QRS. Orthodromic AVRT is a regular narrow tachycardia; **pre-excited AF is irregular and broad — AV-nodal blockers (adenosine, verapamil, digoxin) are contraindicated** (VF risk): use procainamide or cardiovert if unstable. Pathway ablation is curative.

### 13 — RBBB
QRS ≥ 120 ms; **rsR′ ("M") in V1**; broad S in I, V6. Does not mask STEMI. Causes: normal variant, PE (new RBBB is a red flag), ASD, RHD, post-cardiotomy.
```
V1 in RBBB:   rSR'  ("M" pattern)      V6: qRs with wide S
```

### 14 — LBBB
QRS ≥ 120 ms; broad notched R V5/V6/I/aVL, absent septal q, rS/QS V1, discordant ST/T. **Masks infarction** — apply Sgarbossa criteria (concordant ST elevation ≥ 1 mm; concordant ST depression V1–V3; excessively discordant ST elevation ≥ 25% of S depth) with symptoms/troponin. New LBBB with ischaemic symptoms = urgent pathway.

### 15 — Left anterior fascicular block
LAD (−45° to −90°) + small q in I + deep S in III with normal QRS width. Common benign finding; consider LVH/ischaemia. (LPFB: mirror image — RAD, rS I, q III; rare.)

### 16 — LVH
Sokolow (S V1 + R V5/6 ≥ 35 mm) or Cornell (R aVL + S V3 > 28 M / 20 F) — plus strain pattern (ST depression/asymmetric T inversion laterally). Hypertension target-organ damage. **Trap:** young athletes and thin chest walls over-read voltage.

### 17 — RVH
Tall R V1 (R/S > 1) + RAD + deep S V6. Think congenital shunts, pulmonary hypertension, COPD.

### 18 — RA abnormality (P pulmonale)
Peaked P > 2.5 mm in II. Lung disease, pulmonary hypertension, shunts.

### 19 — LA abnormality (P mitrale)
P > 120 ms with notching in II; deep terminal negative P in V1. MS/MR, HFpEF, LV diastolic dysfunction.

### 20 — Anterior STEMI
ST elevation V2–V4 (± V1, V5–V6, I, aVL by extent) = LAD territory. Extensive anterior (V1–V6): proximal LAD. Reperfusion decision (Module 09 Lesson 9.4).

### 21 — Inferior STEMI ± RV involvement
ST elevation II, III (III > II suggests RCA), aVF with reciprocal I/aVL. **Record V4R**: ST elevation there = RV infarct (fluids; no nitrates). Watch for AV block (nodal artery).

### 22 — Posterior MI
ST **depression** V1–V3 with tall R and upright T — the mirror of posterior ST elevation. Confirm with V7–V9 (ST elevation ≥ 0.5 mm). RCA or LCx. Reperfusion logic applies.

### 23 — NSTEMI pattern
Dynamic ST depression or deep new T inversion in territorial groups with rising troponin (Module 09 Lesson 9.3). Diffuse ST depression + aVR elevation = left main/multivessel pattern — urgent.

### 24 — Wellens syndrome
Deeply inverted or biphasic T in V2–V3 **between pain episodes**, preserved R, minimal/no troponin rise — critical proximal LAD. **Do NOT stress-test.** Early angiography.

### 25 — De Winter pattern
Upsloping ST depression at the J point with tall symmetric T waves in V1–V6 (± ST elevation aVR) — proximal LAD occlusion equivalent. Activate reperfusion.

### 26 — Hyperkalaemia (sequence)
Tall peaked narrow-based T → P flattening/widening + PR lengthening → QRS widening → sine wave → VF/asystole. Treat: IV calcium → insulin/dextrose → binders/dialysis.

### 27 — Hypokalaemia
ST depression, flat T, prominent **U waves** (T–U fusion V2–V5), apparent long QT, ectopy. Fix Mg²⁺ too; torsades substrate.

### 28 — Long QT
QTc > ~460 ms (F) / ~450 ms (M); > 500 ms = high torsades risk. Congenital vs drugs (antiarrhythmics, antibiotics, antipsychotics, ondansetron). Hypocalcaemia prolongs the ST segment with normal T width.

### 29 — Torsades de pointes
Polymorphic VT, twisting axis, long-quiet-short onset (pause-dependent). **IV magnesium now**, correct K⁺, stop the drug, overdrive pacing/isoprenaline if pause-dependent.

### 30 — Ventricular tachycardia & ventricular fibrillation
VT: regular broad 100–250; markers — fusion beats, capture beats, AV dissociation, concordance. Treat instability with synchronised cardioversion (amiodarone if stable). VF: chaotic, pulseless — immediate defibrillation + CPR (Module 21).

---

**Cross-links:** All entries map to [Module 08 lessons](../modules/module-08-ecg-electrophysiology/README.md) and to the [MCQ bank](../assessments/module-08-ecg-mcqs.md).
**Status:** DRAFT — original text descriptions; requires clinical review. Simulation parameters for KYP-ECG-SIM to be generated during platform integration.
