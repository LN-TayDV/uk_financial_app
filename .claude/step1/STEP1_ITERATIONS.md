# STEP 1 — ITERATION HISTORY
## I-6, I-7, I-8 Consolidated

**Created:** 2026-10-06
**Consolidated from:** `ITERATION_6_REVIEW.md`, `ITERATION_7_REVIEW.md`, `ITERATION_8_REVIEW.md`

---

# ITERATION 6 — Label-Aware Extraction v2

**Date:** 2026-10-05
**Goal:** Resolve cell-reference-only formulas → semantic labels

## What was done

Re-ran extraction with label-aware approach:
- Damodaran `fn-formula.md` → canonical label vocabulary
- Source: 37 workbooks, 223 sheets, 8,235 formulas
- Result: 7,185 semantic (87.3%), 1,050 unresolved (pure refs/numeric)

## Key findings

### Label → FormulaCatalog mapping
Two patterns identified:

**Pattern A — Damodaran = implementation source (WACC):**
```
  Damodaran labels → fn-formula.md formulas
  β_L, D/E, T → #136 hamadaLeverBeta
  Rf, β, ERP  → #81 capmExpectedReturn
  Rf, spread, CRP → #126 costOfDebtFromRating
  ICR → rating table → spread → Kd
```

**Pattern B — Damodaran = calculation source (Synthetic Rating):**
```
  Damodaran labels → syntheticRatingLookup()
  ICR + firm type → rating band → spread
  Spread + Rf + CRP → Kd
```

### Semantic domain distribution

| Domain | % | Formulas |
|---|---|---|
| D-07 Risk & Return | 32.7% | 2,346 |
| D-03 FCFE Valuation | 16.7% | 1,198 |
| D-02 EVA Valuation | 10.1% | 724 |
| D-02 FCFF Valuation | 10.0% | 715 |
| D-04 LBO | 7.4% | 533 |
| D-05 Capital Structure | 7.2% | 518 |
| D-01 WACC | 4.5% | 323 |
| D-08 Dividends | 4.5% | 320 |
| D-06 Capital Budgeting | 3.0% | 213 |
| D-02 DDM | 2.3% | 164 |

### P0 gaps identified

**GAP-06:** Synthetic Rating → formulaCatalog gap
**GAP-07:** Lease→WACC → formulaCatalog gap

---

# ITERATION 7 — P0 Gap Implementation

**Date:** 2026-10-06
**Goal:** Implement GAP-06 (Synthetic Rating) and GAP-07 (Lease→WACC)

## GAP-06: RESOLVED ✅

**Problem:** Synthetic rating lookup existed in Damodaran but no Python implementation.

**Solution implemented:**
- `syntheticRatingLookup(rating_type: int, icr: float) → str` in `native/leverage.py`
- `costOfDebtFromRating(rating: str, rating_type: int, rf: float, crp: float) → float` in `native/leverage.py`
- Rating tables embedded as code constants (4 types × ~15 bands = 60 rows)
- Country CRP embedded (154 countries in `reference_data_damodaran.json`)

**Artifacts created:**
- `reference_data_damodaran.md` — human-readable tables
- `reference_data_damodaran.json` — machine-readable (154 countries, 4 rating tables)
- `native/leverage.py` — production implementation

**Decision:** Option A (embed as code constants) — avoids runtime data loading, version-locked.

## GAP-07: RECLASSIFIED ✅

**Problem:** Was labeled "formula gap" — actually not a formula gap.

**Reclassification:** IFRS16 PV of lease commitments exists. The gap is *architectural* — connecting lease PV to WACC calculation. Not a formula problem, a pipeline problem.

**Resolution path:**
- Approach A: Add PV(lease) to MV_Debt in wacccalc
- Approach B: Add PV(lease) to total capital denominator (standard textbook)
- → Requires decision at WACC domain design (Step-2)

## GAP-11: RECLASSIFIED ✅

**Problem:** LBO debt schedule was labeled "formula gap."

**Reclassification:** Not a formula gap — LBO debt schedule is a *model gap*. The formula exists (`pvOfLeaseCommitment()`). The issue is that LBO modeling requires a full debt amortization schedule, which is beyond formula scope.

---

# ITERATION 8 — IFRS16 Lease→WACC Bridge

**Date:** 2026-10-06
**Goal:** Implement the lease-adjusted WACC bridge (Approach B)

## Implementation

**Approach B chosen:** Add PV(lease) to total capital denominator (standard textbook approach)
- Weights sum = 1.0 (standard)
- ~10bp WACC difference from wacccalc (which uses Approach A)

**Functions implemented:**

```python
def leaseAdjustedCapitalWeights(mv_equity, mv_debt, pv_lease, tax_rate):
    """Approach B: add PV(lease) to total capital"""
    total = mv_equity + mv_debt + pv_lease
    we = mv_equity / total
    wd = (mv_debt + pv_lease) / total  # lease treated as debt-equivalent
    return we, wd

def leaseAdjustedWacc(mv_equity, mv_debt, pv_lease, ke, kd, tax_rate):
    """Lease-adjusted WACC using Approach B"""
    we, wd = leaseAdjustedCapitalWeights(mv_equity, mv_debt, pv_lease, tax_rate)
    return we * ke + wd * kd * (1 - tax_rate)
```

**Location:** `uk.fn/fn.ctx/{domain}/cost_of_capital/` → `cost_of_capital_formulas.py`

## Two approaches compared

| | Approach A (wacccalc) | Approach B (standard) |
|---|---|---|
| Weight denominator | E + D | E + D + PV(lease) |
| Weights sum | > 1.0 | = 1.0 |
| PV(lease) treatment | Adds to D, normalizes | Adds to denominator, weights recalculated |
| WACC result | Slightly higher | ~10bp lower |
| Theoretical basis | Damodaran wacccalc | Standard textbook |

**Approach B adopted** — standard textbook approach, weights sum = 1.0.

---

# ARTIFACT INVENTORY (final)

| File | Type | Created In | Status |
|---|---|---|---|
| `semantic_formula_catalog.md` | Knowledge | I-6 | ✅ |
| `reference_data_damodaran.md` | Knowledge | I-7 | ✅ |
| `reference_data_damodaran.json` | Data | I-7 | ✅ |
| `native/leverage.py` | Code | I-7 | ✅ |
| `cost_of_capital_formulas.py` | Code | I-8 | ✅ |

---

**Replacement for:** `ITERATION_6_REVIEW.md`, `ITERATION_7_REVIEW.md`, `ITERATION_8_REVIEW.md`
