# KYP Pediatrics: drug and dosing safety

Schema implemented in `validation.ts` (`doseReferenceSchema`); tested. **No dose records exist and none may be authored from memory.**

## Rules
1. Never invent a dose. Never extrapolate an adult dose.
2. A dose without a source, indication, age band, maximum dose, route, formulation, frequency, and renal and hepatic statements is rejected.
3. Units are a closed enum (`mg`, `microgram`, `g`, `mL`, `unit`, `mmol`); free text such as "milligrams" is rejected. `microgram` is spelled out, never "mcg" or "ug".
4. The maximum dose must use the same unit as the dose, so mg and microgram can never be compared silently. A fixed per-dose maximum below the dose is rejected.
5. Dose basis is `per-kg`, `per-m2` or `fixed`; weight ranges must ascend.
6. Reviewed states require a review record. Dosing needs qualified paediatric review before publication.
7. A dose references a canonical drug slug. No second drug record.
8. Any calculator is labelled educational and is not a prescribing system.

## Designed, not built
Weight and decimal-point entry guards, duplicate-dose and concentration checks, interaction hooks, neonatal-specific records, caregiver education text, and display components that refuse to render an unsourced dose.
