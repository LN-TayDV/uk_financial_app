# ITERATION 7 REVIEW REPORT — Implement P0 Gaps

**Date:** 2026-10-06
**Previous:** Iteration 6 (Label → FormulaCatalog mapping)
**Iteration:** 7 — Implement P0 gaps: G-06 Synthetic Rating, G-07 Lease-WACC, G-11 LBO
**Status:** ✅ COMPLETE (G-06 resolved; G-07/G-11 classified)

---

## 1. G-06 SYNTHETIC RATING — ✅ RESOLVED

### What was done

**Extracted from source files:**

| Source File | Sheet | Data | Records |
|---|---|---|---|
| `wacccalc.xlsx` (converted) | Synthetic rating | Large mfg + small risky rating tables | 30 bands |
| `capstruo.xlsx` (converted) | Default Spreads and Ratios | Large fin + small fin rating tables | 30 bands |
| `wacccalc.xlsx` (converted) | Country equity risk premiums | Country CRP by country | 154 countries |
| `wacccalc.xlsx` (converted) | Global industry averages | β_U, β_L by industry | 96 industries |

**Implementation:**

```
native/leverage.py
├── _SYNTHETIC_RATING_LARGE_FIN   # type=1: capstruo rows 15-29
├── _SYNTHETIC_RATING_SMALL_FIN   # type=2: capstruo rows 34-48
├── _SYNTHETIC_RATING_LARGE_MFG   # type=3: wacccalc rows 18-34
├── _SYNTHETIC_RATING_SMALL_RISKY # type=4: wacccalc rows 38-53
├── syntheticRatingLookup(icr, firmType) → (rating, spread)
└── costOfDebtFromRating(icr, firmType, rf) → Kd

capital_structure_formulas.py
├── syntheticRatingLookup(icr, firmType) → (str, Decimal)
└── costOfDebtFromRating(icr, firmType, riskFreeRate) → Decimal
```

### Verification

```
Type 1 (capstruo large fin): ICR=2.276 → A+  spread=0.0085  Kd=0.0685 ✅
  (capstruo D10 cached value: 0.0685)
```

### Critical finding: Type numbering confusion

Damodaran uses "type=1" for different firm types in different spreadsheets:
- `wacccalc`: type 1 = Large Manufacturing (hybrid notation: D2/D → Aaa/AAA)
- `capstruo`: type 1 = Large Financial (S&P notation: D → AAA)

**Resolution:** System uses 4-type system matching capstruo's convention:
- Type 1 = large financial (capstruo) → A+ at ICR=2.276 ✅
- Type 2 = small financial (capstruo)
- Type 3 = large manufacturing (wacccalc) → Ba1/BB+ at ICR=2.276
- Type 4 = small/risky manufacturing (wacccalc)

---

## 2. G-07 LEASE → WACC INTEGRATION — RECLASSIFIED

### Root cause: Not a formula gap

IFRS16 lease formulas already exist: `#246-255 leaseliabilityPresentValue`, `rightOfUseAssetAtCommencement`.

The gap is **architectural**: lease debt needs to be added to market value of debt in WACC formula, but there is no explicit bridge.

### What needs to happen

```
IFRS16 PV (lease liability) → add to market_value_debt
→ D/(D+E) recalculated
→ Beta relevered via #89/#90
→ WACC recomputed via #88
```

This is a **calculation chain gap**, not a missing formula. The existing formulas are correct but not connected.

### Status: Known gap, not blocking

---

## 3. G-11 LBO DEBT AMORTIZATION — RECLASSIFIED

### Root cause: Not a formula gap

`lboMultipleOnInvestedCapital` (#99) and `realOptionExpansionValue` (#103) exist.

The gap is **data**: Damodaran's `lboval.xlsx` contains multi-tranche debt schedules, but these are calculation models, not standalone formulas.

### What needs to happen

Extract debt waterfall patterns from `lboval.xlsx`:
- Tranche A: principal repayment schedule
- Tranche B: interest + principal
- Interest tax shield schedule
- Cash flow available for debt repayment

This requires a **model-level extraction** (multi-cell schedules), not a single formula.

### Status: Known gap, not blocking

---

## 4. KEY INSIGHT: TWO GAP TYPES

| Type | Description | Examples | Action |
|---|---|---|---|
| **Formula gap** | Missing formula in catalog | G-06 (was) | Implement the formula |
| **Data gap** | Reference data missing | CRP, rating tables | Extract and embed |
| **Architecture gap** | Formulas exist but not connected | G-07 (lease→WACC) | Build bridge |
| **Model gap** | Multi-cell schedules not captured | G-11 (LBO schedule) | Extract as data, not formula |

G-06 was initially misclassified as "formula gap" — it was actually a **data gap**. The formula (`VLOOKUP(icr, table)`) is trivial. The missing piece was the **lookup table data itself**.

---

## 5. ARTIFACTS CREATED

| File | Content |
|---|---|
| `.claude/step1/reference_data_damodaran.md` | Full documentation of all 4 rating tables, 154 countries, 96 industries |
| `.claude/step1/reference_data_damodaran.json` | Machine-readable: 60 rating bands + 154 countries + 96 industries |
| `uk.fn/.../native/leverage.py` | `syntheticRatingLookup()` + `costOfDebtFromRating()` embedded |
| `uk.fn/.../capital_structure_formulas.py` | Facade methods for new functions |
| `.claude/fn-formula.md` | Reference data section added |

---

## 6. RECOMMENDATION: CONTINUE

**Verdict:** SOUND WITH EXPLICIT GAPS

Remaining gaps are all classified:
- **Architecture** (G-07): IFRS16 → WACC bridge — implement next iteration
- **Known** (VAS): No primary source — requires Vietnamese accounting research
- **Blocked** (CBM): xlrd source limitation — external blocker

**Next iteration priorities:**
1. IFRS16 → WACC bridge formula (G-07)
2. VAS EBIT adjustments research
3. Multi-period tax rate wiring to FCFF
