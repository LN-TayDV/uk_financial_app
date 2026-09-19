# Excel Model Forensics

**Status: RESEARCH — NO CODE.** Model-level analysis, distinct from `EXCEL_FORMULA_FORENSICS.md`'s
formula-level tagging, per the task's rule #5: a model is a calculation *flow* with assumptions
(3-statement, DCF, working-capital), not a single formula. This document identifies every genuine
model in the workbook, states its assumption set, its internal validity (does it self-check), and
compares it against the app's existing model-level tooling (`cfo/003/a`'s DCF workbench,
`cbm/001/a`'s DAG engine) — cross-referencing `08_BUSINESS_LOGIC_MAP.md` and `09_DEPENDENCY_GRAPH.md`
rather than re-deriving their sheet-level findings.

## Model 1 — Integrated 3-Statement Model (P&L → Cash Flow → Balance Sheet)

**Assumption set:** every headcount/pricing/cost assumption from capabilities 1-9 in
`EXCEL_BUSINESS_DOMAIN_REVERSE_ENGINEERING.md`, cascaded through no independent modeling logic of its
own — the model *is* the cascade (`FIN-P&L_CWS` → `FIN-CASHFLOW_CWS` → `FIN-BALANCE_CWS`, plus a
deliberate financing-scenario branch documented in `09_DEPENDENCY_GRAPH.md`'s "Structural cycles"
section).

**Internal validity — the model's one genuine self-check gap:** `03_FORMULA_REGISTRY.md`'s
`FIN-BALANCE_CWS` section already confirms **no explicit `Assets = Liabilities + Equity` check
formula exists anywhere in the 1,100 formula cells scanned** — the identity holds only because both
sides are constructed from the same underlying cash-flow/roll-forward source cells, never verified.
This is a genuine model-level gap (not a formula gap — no single formula is "wrong," the *model*
simply never asserts its own invariant).

**App comparison:** `cbm/001/a`'s live DAG engine (`cbm-pilot-engine.ts`) is the closest existing
analog — a genuine recompute engine mirroring this exact 3-statement cascade, with a `parityReport()`
self-check against the Excel's own cached values (per `13_DOMAIN_ARCHITECTURE.md`). That parity check
validates "does our engine match Excel," not "does the model balance" — **the app's own live engine
inherits the source workbook's missing balance-identity check**, a gap this document surfaces for the
first time (not previously named as a *model*-level, as opposed to formula-level, finding). If
`cbm/001/a`'s Wave 13 (multi-department STAFF, multi-year CF/BS — already known "planned" per
`12_GAP_ANALYSIS.md` #10) is ever implemented, adding an explicit balance check is the correct
opportunity to fix this rather than propagate it further.

## Model 2 — Build-Up-Method Cost of Capital → DCF Valuation → Cap-Table Dilution Waterfall

This is really **three chained models**, not one, and conflating them (as the original brief's phrase
"build-up cost-of-capital" risks doing) obscures where the real gaps are:

**2a. Build-up discount-rate model** (`FIN-VALUE_DB`) — a scoring model: 2 base rates (Rf, size
premium) + 15 named risk factors across 3 categories (Technology, Manufacturing, Market), summed.
Every input is a **hand-scored judgment call by the model's author** (`08_BUSINESS_LOGIC_MAP.md`) —
there is no algorithmic derivation, no market data, no statistical basis. This is structurally closer
to a qualitative risk-scoring rubric than to CAPM/WACC (which the app's `cfo/101/a` already implements
with real market-data-shaped inputs, β/Rf/Rm). **The app has no equivalent scoring-rubric model
anywhere** — not a formula gap (already noted in `EXCEL_FORMULA_FORENSICS.md`), but a genuinely
different *modeling paradigm* (assumption-heavy qualitative scoring vs. the app's market-data-driven
quantitative models) that a future implementation would need to decide whether to import as-is or
translate into the app's own house style.

**2b. DCF valuation model** (`FIN-VALUE_CWS`, NPV portion) — single-formula NPV (`=NPV(rate/12,
cashflows)`) applied to the 3-statement model's projected monthly cash-flow stream, discounted at
2a's output. **App comparison, verified against `SYSTEM_SCREEN_AUDIT.md`:** `cfo/003/a` already
implements NPV/IRR/MIRR/PI/discounted payback, Monte Carlo VaR95/CVaR95, 3-type break-even, and
2-stage real-option valuation — a strict superset of this workbook's single-point NPV. This is a
**model-richness gap in the workbook, not the app** (already the conclusion of
`16_EXCEL_INTEGRATION_MASTER_PLAN.md` §2, re-confirmed here at the model rather than formula level).

**2c. Cap-table dilution waterfall model** (`FIN-VALUE_CWS`, dilution portion) — the workbook's most
structurally distinctive model: round size is *derived* (from the no-investment scenario's projected
cash shortfall, per `08_BUSINESS_LOGIC_MAP.md`) rather than user-set, ownership dilutes
proportionally each round via an algebraic solve (`EX-VAL-10`), and the model terminates in a
per-party exit-return-multiple calculation. **No equivalent model exists anywhere in the app** — this
is the one place the workbook's modeling approach (derive-the-raise-from-burn, not
assume-the-raise-and-check-runway) is genuinely different from anything in `cfo/003/a`'s or
`cfo/011/a`'s existing scope, and is the closest thing to a true "new model concept" this audit found
— though as `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` will show, its natural home is still an existing
screen (`cfo/011/a`), not a new one, because it is fundamentally a cap-table extension of that
screen's already-declared domain.

**The deliberate loop (already documented, restated for model-level context):** 2b/2c write back into
Model 1's cash flow (`FIN-VALUE_CWS!C13` → `FIN-CASHFLOW_CWS!C53`), per `09_DEPENDENCY_GRAPH.md`'s
"Structural cycles" section — this is intentional two-track scenario design, not a circular-reference
bug, and any live re-implementation must preserve the same two-track (no-investment sizing branch vs.
funded application branch) structure rather than collapsing it into a single pass.

## Model 3 — Working-Capital Roll-Forward (implicit, cross-cutting)

**Assumption set:** none of its own — AR (`REV-AR_CWS`), Inventory/AP (`COGS-INVENTORY_CWS`) each
roll forward mechanically from revenue/COGS (capabilities 4-6 in the domain doc), feeding both Cash
Flow (as deltas) and Balance Sheet (as period-end balances). This is a genuine *model* (working
capital's definition — a linked roll-forward across 2 statements — not a single formula), but it has
**zero independent assumptions or analysis** (no DSO/DIO/DPO target-days input anywhere, confirmed by
`05_ASSUMPTION_REGISTRY.md`; the ratios are only computed downstream in `FIN-STMT-ANALYSIS_DB`, never
fed back as a driver). **App comparison:** the app's own `apar/001-003_A` (DSO/DIO/DPO + CCC) and
`data/004/a` (open-item ledger) already implement a working-capital analysis layer that is
*structurally richer* in one specific way the workbook lacks entirely — target-days-driven roll-
forward planning is a capability neither the workbook nor (per `TIME_SERIES_CAPABILITY_MATRIX.md`)
the app currently has in a data-eligible state either; this is a shared gap, not something to import.

## Model 4 — Ratio-Analysis Dashboard (borderline model-vs-analysis)

`FIN-STMT-ANALYSIS_DB` is classified here as **Analysis**, not Model, despite initially looking like
a "model" — it computes 6 independent ratios from already-final statement totals with no iterative or
multi-step assumption-driven flow of its own (each ratio is a single formula per
`EXCEL_FORMULA_FORENSICS.md`). Listed here only to state explicitly why it is *not* counted as a 5th
model: per the task's own definitions, analysis consumes a model's output; it does not add new
calculation flow. This sheet does the former only.

## Summary — models found vs. app's existing model-level tooling

| Model | App's equivalent tooling | Richness comparison |
|---|---|---|
| 1. 3-statement linkage | `cbm/001/a` DAG engine (partial live) | App's version is a live, partially-recomputing mirror of the *same* model — not richer or poorer, just incomplete (Wave 13) |
| 2a. Build-up discount rate | None (app has CAPM/WACC in `cfo/101/a`, a different paradigm) | Genuinely absent, different modeling style — see `EXCEL_TO_UK_MIGRATION_PLAN.md` for the import decision |
| 2b. DCF/NPV | `cfo/003/a` full capital-budgeting workbench | App is strictly richer (Monte Carlo, break-even, real options vs. single-point NPV) |
| 2c. Cap-table dilution waterfall | `cfo/011/a` (dilution chart, ROI(x) already listed per `SYSTEM_SCREEN_AUDIT.md`) — **and, per direct source verification, `cfo/011/a` already hardcodes these exact numbers, see `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` §C.3** | Same model, already present as a third independent copy — a duplication problem, not a gap |
| 3. Working-capital roll-forward | `apar/001-003_A`, `data/004/a` | Neither side has target-days-driven planning; a shared, not one-sided, gap |
| 4. Ratio dashboard (analysis, not model) | `func/001/a` Formula Registry (all 6 ratios canonical) | App is at parity or richer (`#30` DuPont) |

**Bottom line:** of 3 genuine models plus 1 borderline case, **zero require new model-level
infrastructure in the app** — Model 1 already has a live-engine home (needs completion, not
invention), Model 2b/2c already have richer or duplicate homes, and Model 3 is a shared, not
workbook-specific, gap. The only genuinely new *model paradigm* (2a's qualitative risk-scoring
build-up method) is scoped as a single new Formula Registry entry plus a UI consumer wiring decision
in `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`, not a new model-execution surface.
