# Phase 6.2 — Financial Metric Registry (Summary)

> **Status:** COMPLETE
> **Date:** 2026-10-14
> **Gate:** ✅ 43 metrics registered (gate: ≥20)

---

## §1. SUMMARY

The Financial Metric Registry catalogs all financial metrics derivable from the Damodaran corpus (37 workbooks, 8,235 formulas, 2,460 unique labels). Metrics are traced to their source workbook, sheet, cell, and formula.

**Total: 43 metrics across 9 domains**

---

## §2. DOMAIN BREAKDOWN

| Domain | Metrics | ID Prefix | Key Metrics |
|---|---|---|---|
| Risk & Cost of Capital | 12 | MTX-RISK-001..012 | Rf, ERP, Beta, Ke, Kd, WACC, CRP |
| Cash Flows & Income | 7 | MTX-CASH-001..007 | EBIT, NOPAT, D&A, CapEx, ΔNWC, FCFF, FCFE |
| Valuation | 6 | MTX-VAL-001..006 | TV, EV, Equity Value, Price/Share, DPS, Gordon P_0 |
| Multiples | 5 | MTX-MUL-001..005 | P/E, EV/EBITDA, EBITDA, P/B, EPS |
| EVA | 4 | MTX-EVA-001..004 | EVA, Spread, ROIC, Invested Capital |
| Capital Structure | 3 | MTX-CAP-001..003 | D/E, β_U, β_L |
| Adjustments | 2 | MTX-ADJ-001..002 | Normalized EBIT, Normalized NI |
| LBO & M&A | 2 | MTX-LBO-001..002 | LBO IRR, Black-Scholes |
| Macro Sensitivity | 2 | MTX-MAC-001..002 | Sharpe Ratio, Portfolio Variance |

---

## §3. VERIFICATION STATUS SUMMARY

| Status | Count | Description |
|---|---|---|
| VERIFIED | 38 | Authoritative source + formula verified |
| DERIVED | 2 | Derived from verified metrics |
| PARTIALLY_VERIFIED | 3 | Some evidence, some gaps |

**Source coverage:**
- All 43 metrics have at least one `sourceFile + sourceSheet + sourceCell` reference
- 38 metrics trace to specific Damodaran workbooks (wacccalc, fcffgen, fcfeginzu, etc.)
- 3 metrics are marked PARTIALLY_VERIFIED (Normalized EBIT, Normalized NI, DCF Price)

---

## §4. RELATIONSHIP MAP

```
MTX-RISK-006 (WACC)
  ├── dependsOn: MTX-RISK-004 (Ke), MTX-RISK-009 (Kd_AT)
  │     ├── dependsOn: MTX-RISK-001 (Rf), MTX-RISK-003 (Beta_L), MTX-RISK-002 (ERP)
  │     │     ├── dependsOn: MTX-RISK-007 (CRP) [country-specific]
  │     │     └── dependsOn: MTX-CAP-002 (β_U), MTX-CAP-001 (D/E)
  │     └── dependsOn: MTX-RISK-005 (Kd), MTX-CASH-001 (EBIT)
  └── dependedOnBy: MTX-VAL-001 (TV), MTX-EVA-001 (EVA), MTX-EVA-002 (Spread)

MTX-CASH-006 (FCFF)
  ├── dependsOn: MTX-CASH-001 (EBIT), MTX-CASH-002 (NOPAT), MTX-CASH-003 (D&A),
  │             MTX-CASH-004 (CapEx), MTX-CASH-005 (ΔNWC)
  └── dependedOnBy: MTX-VAL-001 (TV), MTX-VAL-002 (EV)

MTX-VAL-002 (EV)
  ├── dependsOn: MTX-CASH-006 (FCFF), MTX-VAL-001 (TV), MTX-RISK-006 (WACC)
  └── dependedOnBy: MTX-VAL-003 (Equity Value)

MTX-VAL-003 (Equity Value)
  └── dependsOn: MTX-VAL-002 (EV), MTX-RISK-012 (MV_E)
```

---

## §5. KEY METRICS — TRACEABILITY

| metricId | Source File | Source Sheet | Status |
|---|---|---|---|
| MTX-RISK-001 | wacccalc.json | Inputs | VERIFIED |
| MTX-RISK-002 | wacccalc.json | Cost of Capital | VERIFIED |
| MTX-RISK-003 | wacccalc.json | Cost of Capital | VERIFIED |
| MTX-RISK-004 | wacccalc.json | Cost of Capital B64 | VERIFIED |
| MTX-RISK-005 | wacccalc.json | Cost of Capital | VERIFIED |
| MTX-RISK-006 | wacccalc.json | Cost of Capital E64 | VERIFIED |
| MTX-RISK-007 | wacccalc.json | Country risk | VERIFIED |
| MTX-RISK-008 | fcfeginzu.json | Industry Averages | VERIFIED |
| MTX-CASH-006 | fcffgen.json | FCFF | VERIFIED |
| MTX-VAL-001 | fcfeginzu.json | Terminal Value | VERIFIED |
| MTX-VAL-002 | fcfeginzu.json | Valuation | VERIFIED |
| MTX-EVA-001 | fcffeva.json | EVA | VERIFIED |
| MTX-MAC-001 | macrodur.json | Sharpe Ratio | VERIFIED |

---

## §6. GAPS REMAINING

| metricId | Domain | Gap | Source Gap? |
|---|---|---|---|
| MTX-MUL-002 (EV/EBITDA) | Multiples | EBITDA definition requires user inputs | PARTIAL |
| MTX-VAL-004 (DCF Price) | Valuation | Depends on user-provided shares | DERIVED |
| MTX-ADJ-001 (Normalized EBIT) | Adjustments | Normalization method requires judgment | PARTIAL |
| MTX-LBO-001 (LBO IRR) | LBO | LBO model inputs are deal-specific | PARTIAL |

---

## §7. NEXT STEPS

- Run Phase 6.5 verification pipeline for MTX-RISK-006 (WACC) — **DONE (VP-WACC-001 PASS)**
- Execute Phase 6.5 verifications for remaining HIGH-priority formulas
- Extend metric registry for Vietnam-specific metrics (Thuế TNDN, tỷ giá USD/VND)
- Add metric-level historical time series data (not just current values)
