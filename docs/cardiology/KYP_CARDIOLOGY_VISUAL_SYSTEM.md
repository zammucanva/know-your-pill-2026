# KYP Cardiology: visual and interactive system

Plan only. **No cardiology visuals, 3D model, or simulation has been built.** `VisualAsset` type exists.

## Asset record
Title, explanation, labels, objective, kind, `authenticity` (`illustrative`, `synthetic-waveform`, `clinical-recording`), provenance, licence, review status. Generated or drawn images are never labelled as real scans, slides or ECG recordings; `clinical-recording` requires a licensed, consented, sourced original.

## 3D heart
- Reuse: three 0.169, @react-three/fiber 9, drei 10 already installed, plus `components/anatomy` canvas, camera rig, store and explode logic. No new 3D dependency is needed.
- Gap: no cardiac mesh or structure registry. Needs (a) a licensed, anatomically checked heart model (selectable chambers, valves, coronaries, conduction system, great vessels, wall layers), (b) a `heart-registry` modelled on `brain-registry.ts`, (c) lazy loading so the heavy asset never enters the main bundle.
- Decision needed before work: source of the model (commission, open licence, or build). See OPEN_ISSUES O-003.

## ECG laboratory
Already exists (`components/ecg-lab`): engine, rhythm cases, academy, monitor, content schema with review workflow. Cardiology Module 08 links into it. Planned additions go through the existing content registry. Generated waveforms stay labelled synthetic.

## Simulations (10 planned)
Cardiac cycle, pressure-volume loop, preload and afterload, cardiac output, valve stenosis/regurgitation, coronary obstruction, BP regulation, conduction, congenital shunt, heart-failure progression. Each ships with a written model description and a limitations panel, and runs as a lazy client island. Build order follows the roadmap (cardiac cycle and PV loop first).

## Performance and accessibility
Lazy-load every 3D and simulation island; provide text equivalents and keyboard operation; respect reduced motion; follow the repo's contrast-token tests.
