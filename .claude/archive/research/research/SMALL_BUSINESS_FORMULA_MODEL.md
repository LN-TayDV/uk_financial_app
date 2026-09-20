# Small-Business Microeconomics — Formula Model (Phase 0)

**Status: RESEARCH — NO CODE.** Maps every formula named in the brief to the existing
`FormulaCatalog` (`uk.fn/fn.ctx/func/dom/formula/`), per the shape confirmed in
`SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` §9. All IDs, parameter names, and native
implementations below were read directly from source, not inferred.

## Already registered — reusable as-is

| Formula | Catalog # | Façade method | Native kernel | Params (exact names) |
|---|---|---|---|---|
| Contribution margin (per unit) | **#138** | `AdditionalCorporateFinanceFormulas.contributionMargin` (`core/additional_corporate_finance_formulas.py:110-112`) | `native/additional.py:106-107`: `return float(price - variableCost)` | `price`, `variableCost` |
| Break-even quantity (units) | **#137** | `AdditionalCorporateFinanceFormulas.breakEvenQuantity` (`:106-108`) | `native/additional.py:102-103`: `return float(fixedCost / (price - variableCost))` | `fixedCost`, `price`, `variableCost` |
| Accounting break-even quantity (with depreciation) | **#139** | `:114-123` | `native/additional.py:110-113`: `fixedCost / (price - variableCost - depreciationPerUnit)` | `fixedCost`, `price`, `variableCost`, `depreciationPerUnit` |
| Break-even revenue (ratio form) | **#396** | `CapitalStructureFormulas.breakevenRevenue` (`leverage/capital_structure_formulas.py:55-56`) | `native/leverage.py:45-46`: `fixedCost / (1.0 - variableCostRatio)` | `fixedCost`, `variableCostRatio` (= 1 − CMR) |
| Price elasticity of demand | (int'l band, exact catalog # not confirmed this pass — see below) | `InternationalFinanceFormulas.priceElasticityOfDemand` (`international/international_finance_formulas.py:64-67`) | `native/international.py:49-52`: `percentChangeQuantity / percentChangePrice` | `percentChangeQuantity`, `percentChangePrice` |
| Income elasticity | same band | `InternationalFinanceFormulas.incomeElasticity` (`:70-73`) | `native/international.py:55-58` | `percentChangeQuantity`, `percentChangeIncome` |
| Accounting/financial break-even (EBIT form, capital-structure sense — not directly CVP but same family) | #429/#430/#479 | `AcademicFinanceFormulas`/`CapitalStructureAnalysisFormulas` (`academic/academic_finance_formulas.py:233-249`, `capitalstructure/capital_structure_analysis_formulas.py:187-192`) | `native/academic.py:206-217`, `native/scenario.py:155` | `fixedCosts`, `contributionMarginRatio`, `interestExpense` |

`eval/formula_evaluate_phase2.py:265-276` (read directly) confirms the ID↔param wiring for #137-139
exactly: `case 137: return AdditionalCorporateFinanceFormulas.breakEvenQuantity(p(params,
"fixedCost"), p(params, "price"), p(params, "variableCost"))`, and similarly for #138/#139. This is
the live dispatch path a small-business screen would call through `func/001/a`'s existing evaluate
API (`finance-formula-api.ts`, per architecture doc §6) — **no backend code change is required to
call these three today.**

**Important nuance**: these three formulas already model exactly the brief's `π` unit-economics core
(`CM = P − VC`, `BEP(units) = FC / CM`) but are catalogued under "additional-core" corporate-finance
formulas (band 117-164), authored for general corporate use, not tagged as microeconomics/CVP. This
is a case where the *math is not new* but the *domain framing and UI is entirely new*.

## Named in the brief, NOT found in the catalog — genuinely new

Searched (`grep -i` across all of `uk.fn/fn.ctx/func/dom/formula/**/*.py`) for
`marginalCost|marginalRevenue|marginalProfit|profitMax|costMinimiz` — **zero matches**. None of the
following exist in any form:

| Formula | Definition | Gap |
|---|---|---|
| Fixed Cost, FC | input, not derived | Not a formula — a domain input (see Domain Model doc). No gap. |
| Variable cost function, VC(Q) | `VC(Q) = vc_per_unit × Q` | Not present as a named formula; trivial to add, or may not need a catalog entry at all if it's just `variableCost × quantity` (a one-line VM computed, arguably not worth a catalog ID — see recommendation below). |
| Total cost, TC(Q) | `TC(Q) = FC + VC(Q)` | Not present. Same triviality question as VC(Q). |
| Average fixed cost, AFC(Q) | `FC / Q` | Not present. |
| Average variable cost, AVC(Q) | `VC(Q) / Q` | Not present. |
| Average total cost, ATC(Q) | `TC(Q) / Q` | Not present. |
| Marginal cost, MC | `ΔTC / ΔQ` (or `d(TC)/dQ` for a smooth cost function) | **Not present anywhere in the catalog.** Genuinely new. |
| Total revenue, TR(Q) | `P × Q` | Not present as a catalog formula (trivial). |
| Marginal revenue, MR | `ΔTR / ΔQ` | **Not present.** Genuinely new. |
| Profit, π(Q) | `TR(Q) − TC(Q)` | Not present as a catalog formula (trivial composition of the above). |
| Marginal profit | `MR − MC` | **Not present.** Genuinely new. |
| Contribution margin ratio, CMR | `CM / P` | **Not present as a named formula** — #138 gives `CM` itself; CMR (`CM/P`) is a one-line derivation not currently in the catalog. |
| Profit-maximizing quantity, Q* (where MR=MC) | solve `MR(Q) = MC(Q)` | **Not a "formula" in this catalog's scalar-in/scalar-out sense at all** — it's a root-finding/optimization problem. See `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`. |

## Structural fit assessment

**Fits without structural change** (single scalar output, Decimal-friendly, mirrors the existing
`breakEvenQuantity`/`contributionMargin` shape exactly): `VC(Q)`, `TC(Q)`, `AFC`, `AVC`, `ATC`, `TR(Q)`,
`π(Q)`, `CMR`. Each would be added the same five-step way the architecture doc §9 describes: a
`native/*.py` kernel, a `*Formulas` façade `@staticmethod` using `B.dCall`, a new catalog ID
(recommend a **new band** — e.g. `MICROECONOMICS_START/END` appended after `STATISTICAL_DIAGNOSTICS_END
= 519`, following the exact precedent already set when that band was itself additively appended
without disturbing #1-510, per `formula_catalog.py:13-16`'s own comment), a
`formula_evaluate_phaseN.py` dispatch case, and a `FormulaEvalSpec` entry.

**Fits, but as a genuinely new formula (no analog exists to extend)**: `MC`, `MR`, marginal profit.
These are still scalar-in/scalar-out if computed as **discrete** differences between two adjacent
`Q` points (`MC ≈ (TC(Q+1) − TC(Q)) / 1`), which is the practically correct approach for a
small-business unit-count context (not continuous calculus) — this fits the existing façade/native
shape with no structural change needed. If a *continuous/analytic* marginal cost from a fitted cost
curve were wanted instead, that would need a curve-fitting input (an array, not a scalar), which the
current `FormulaEvalParamSpec` shape (`key/label/defaultValue` strings only, architecture doc §9)
does not cleanly support without extension — recommend the discrete-difference approach for Phase 0/D.

**Would need real structural change**: anything requiring (a) an array/vector output (e.g. "cost
curve" or "profit curve" as a function of Q swept over a range, needed for chart-driven screens per
the table‖chart pattern) — the current façade methods return one `Decimal`, not a series; a chart of
`π(Q)` for `Q = 0..N` would need either N separate calls (works today, just inefficient) or a new
"evaluate over a range" capability; (b) an optimization result (`Q*`, and the resulting `π*`) — this
is not a formula-registry concern at all, see the Optimization doc; (c) **versioning** — confirmed
absent from the catalog entirely (architecture doc §9); if a microeconomics formula's definition
needs revision after screens depend on it, there is currently no mechanism to do that safely (no
version field on `FormulaEvalSpec` or anywhere else touched this pass).

## Recommendation for Phase 0/D scoping (plan only, not executed here)

1. Reuse #137/#138/#139/#396 directly for break-even/contribution-margin screens — zero backend
   change needed, per the confirmed dispatch wiring above.
2. Add a small, explicitly-new band (e.g. #520-535, contiguous after the existing #511-519
   statistical-diagnostics extension) for `VC(Q)`, `TC(Q)`, `AFC`, `AVC`, `ATC`, `TR(Q)`, `π(Q)`,
   `CMR`, `MC` (discrete), `MR` (discrete), marginal profit (discrete) — each a direct, mechanical
   port of the existing façade/native/eval-dispatch/eval-spec pattern.
3. Treat `Q*` (profit-maximizing quantity under MR=MC, or under capacity/material constraints) as an
   **optimization** concern, not a Formula Registry concern — see
   `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`.
