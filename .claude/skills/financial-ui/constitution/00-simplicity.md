# 00 — Kinjirou Simplicity (P0)

> **Annex to** `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md` (design authority for `/fn-ui`).  
> **Philosophy reference only** — task clarity & progressive disclosure like Kinjirou.  
> **Do NOT** clone Kinjirou colors, chrome, branding, or screens.

## Priority stack (P0)

```text
USER TASK CLARITY
  > INFORMATION COMPLETENESS
  > VISUAL BEAUTY
  > SCREEN COUNT REDUCTION
```

Default when choosing overloaded vs split: **several focused screens** (burden of proof on the complex screen).

## SIMP-001 — One screen · one primary job (P0)

**WHEN** classifying or designing a screen  
**MUST** name exactly one primary job in one sentence  
**MUST NOT** simultaneously be dashboard + report + search + simulation + config + entry  
**IF** multiple independent jobs → **SPLIT** (screen / child / detail / workflow / drill / panel)  
**VALIDATION** purpose line maps to one job; else C4 → redesign IA  

## SIMP-002 — Smallest viable set (P0)

**MUST** start from: primary task + required input + required output + primary action  
**MUST NOT** start from “comprehensive” / museum / all available metrics  
**MAY** add blocks only via SIMP-003  

## SIMP-003 — Information addition (P0)

Before adding section / KPI / chart / table / filter / tab / card, answer **WHY on this screen?**  
Must hit ≥1: required for task · understand result · decision · primary action · prevent meaningful error  
**ELSE** do not put on screen (move / collapse / drill / remove)  

## SIMP-004 — Removal pass (P0)

**MUST** strip non-essentials, then verify task still understandable  
If yes → keep removed · If no → restore **only** what is necessary  

## SIMP-005 — Primary viewport (P0)

Initial view answers: Where am I? · What am I doing? · What info do I need? · What next?  
**MUST NOT** mean “everything in the system”  

## SIMP-006 — Above-the-fold ≠ everything (P0)

Above fold = primary task + primary context + primary action  
**MUST NOT** force all content above fold  
Supporting L4/L5 **MAY** scroll / tab / drill  

## SIMP-007 — Drill-down over dump (P1)

Parent→child (summary→category→txn) → progressive disclosure, not simultaneous dump  

## SIMP-008 — Split triggers (P0)

Consider split when any: >1 independent primary task · different mental models · constant context switch · minority-user section dominates · supporting > primary · scroll to find primary · unrelated multi-tables/charts · tabs hide unrelated jobs · cannot describe in one sentence  

## SIMP-009 — Navigation over super-dashboard (P1)

Important-but-not-simultaneous → separate nav destinations  
**MUST NOT** merge domains only to reduce screen count  

## SIMP-010 — Simplicity ≠ empty (P0)

Target: essential info + clear hierarchy + direct action + progressive detail  
**MUST NOT** remove required functionality for aesthetics  

## COMPLEXITY-001 (P0)

Classify: **C1** Simple · **C2** Moderate · **C3** Complex (needs justification) · **C4** Excessively complex → **redesign IA, do not polish**  

C4 signals: multi independent tasks + unrelated groups + high switching + high density + weak hierarchy  

## FINAL-SIMP-TEST (P0 gate)

Before PASS: one sentence · one job · primary obvious · next action clear · unrelated separated · can remove more? · detail via drill · no needless cards/charts/tabs · not dashboard+report+table+workflow at once · feels focused tool not PPT · would split help? · would −20–30% info improve comprehension?  
If last YES → **NOT READY — simplify**  

## Justification model (no universal max)

For each major block record: purpose · question answered · decision supported · level · why visible  
Weak → MOVE / COLLAPSE / DRILL / REMOVE  
