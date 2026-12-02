# KYP Cardiology: decisions

| ID | Decision | Rationale | Flag |
|---|---|---|---|
| D-001 | Cardiology reuses the course schema and gets its own `/cardiology` route (user-approved) | Keeps Psychiatry untouched | Confirmed by user |
| D-002 | Content is typed data in git, outside `src/lib/kyp/data/` for now | Matches repo convention; avoids content-lock churn on drafts | Reversible |
| D-003 | Ids are `cardio.*`, permanent | Stable cross-links and search | |
| D-004 | Add a USMLE lens to the shared modes layer | Brief requires five modes; repo has four | **Touches shared infrastructure; needs sign-off before work** |
| D-005 | No DB migration yet; progress extension to be designed against existing `Progress` | Avoid risky migrations | **Needs sign-off** |
| D-006 | NMC codes and citations only from verified documents | Brief forbids fabrication | Safety |
| D-007 | Cardiology drugs go into the existing drug registry | Brief forbids duplicate drug records | |
| D-008 | Only `published` status is learner-visible | Review integrity | Safety |
