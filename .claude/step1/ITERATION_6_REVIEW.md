# ITERATION 6 REVIEW REPORT — Label-to-FormulaCatalog Mapping

**Date:** 2026-10-06
**Previous:** Iteration 5 (semantic formula extraction v2)
**Iteration:** 6 — Cross-reference semantic labels with FormulaCatalog #IDs
**Status:** ✅ COMPLETE

---

## 1. MAPPING: Semantic Labels → FormulaCatalog #IDs

### D-01 Cost of Capital / WACC

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Unlevered Beta` | #89 `unleveredBeta(leveredBeta, taxRate, D/E)` | ✅ IMPLEMENTED |
| `Levered Beta` | #90 `leveredBeta(unleveredBeta, taxRate, D/E)` | ✅ IMPLEMENTED |
| `Beta` (CAPM) | #81 `#87 `capmExpectedReturn(riskFree, beta, marketReturn)` | ✅ IMPLEMENTED |
| `Cost of Equity` | #81 CAPM | ✅ IMPLEMENTED |
| `Tax Rate` | Leaf input | ✅ Input |
| `D/(D+E)` | #89/#90 input (D/E ratio) | ✅ Input |
| `Proportion of Equity` | WACC weight input | ✅ Input |
| `Proportion of Debt` | WACC weight input | ✅ Input |
| `$ Debt` | MV_Debt for WACC | ✅ Input |
| `Equity` | MV_Equity for WACC | ✅ Input |
| `Unlevered Beta × ERP` | #81/233 `unleveredCostOfEquity` | ✅ IMPLEMENTED |
| `Country Risk Premium` | CRP = Rf_effective - Rf | ❌ NOT SEPARATE # — part of Rf input |
| `Mature Market ERP` | Leaf input | ✅ Input |
| `Operating Countries ERP` | Leaf input (lookup table) | ✅ Input |
| `Synthetic Rating` | #405 `interestCoverageRatio` → lookup | ❌ PARTIAL — ratio exists, rating lookup NOT |
| `Pre-tax Cost of Debt` | #83 `costOfDebt(interest, marketValueDebt)` | ✅ IMPLEMENTED |
| `After-tax Cost of Debt` | #84 `afterTaxCostOfDebt(costDebt, taxRate)` | ✅ IMPLEMENTED |
| `Debt Value of Operating leases` | IFRS16 #246-255 | ❌ GAP — lease capitalization NOT connected to WACC |
| `WACC` | #88 `wacc(...)` | ✅ IMPLEMENTED |

### D-02 FCFF / FCFE / EVA Valuation

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Revenues` | Leaf input | ✅ Input |
| `EBIT` | Leaf input | ✅ Input |
| `EBIT (1-t)` | #120 `nopat(ebit, taxRate)` | ✅ IMPLEMENTED |
| `+ Depreciation` | + D&A (leaf or FCFF component) | ✅ Input |
| `- Capital Expenditures` | FCFF component | ✅ Input |
| `- ∂ Working Capital` | ΔNWC in FCFF | ✅ Input |
| `FCFF` | #165 `fcff(ebit, taxRate, depreciation, changeNwc, capex)` | ✅ IMPLEMENTED |
| `FCFE` | #166 `fcfe(fcff, interest, taxRate, netBorrowing)` | ✅ IMPLEMENTED |
| `Cumulative WACC` | Product of (1+WACC_i) | ❌ GAP — no formula for cumulative compounding |
| `Length of high growth period` | Stage parameter | ✅ Input |
| `Terminal Value` | #229 `terminalValueExitMultiple`, #189 Gordon | ✅ IMPLEMENTED |
| `NOPAT` | #120 `nopat(ebit, taxRate)` | ✅ IMPLEMENTED |
| `Economic Spread` | #235 `economicSpread(roic, wacc)` | ✅ IMPLEMENTED |
| `ROIC` | #234 `returnOnInvestedCapital(nopat, investedCapital)` | ✅ IMPLEMENTED |
| `Invested Capital` | #232 `investedCapital(debt, equity, cash)` | ✅ IMPLEMENTED |
| `EVA` | #121 `economicProfit(nopat, capital, wacc)` | ✅ IMPLEMENTED |
| `PV(FCFF)` | #228 `waccEnterpriseValue(wacc, fcffFlows, terminalValue)` | ✅ IMPLEMENTED |
| `Enterprise Value` | FCFF + Terminal Value | ✅ Input |
| `% of Revenues` | Leaf input (margin assumption) | ✅ Input |
| `Enter the growth rate in revenues` | Stage growth rate | ✅ Input |
| `R&D amortization period` | #186 (future) | ❌ GAP |

### D-03 FCFE Valuation

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `FCFE` | #166 `fcfe(...)` | ✅ IMPLEMENTED |
| `Flow-to-Equity NPV` | #187, #233 `flowToEquityNpv(costOfEquity, fcfeFlows)` | ✅ IMPLEMENTED |
| `Net Borrowing` | ΔDebt (leaf) | ✅ Input |
| `CF to Equity` | FCFE - net borrowing | ✅ Input |
| `Length of high growth period` | Stage parameter | ✅ Input |
| `Mature Market ERP` | Ke = Rf + β × ERP | ✅ Input |
| `Levered Beta` | #90 | ✅ IMPLEMENTED |

### D-04 Real Options

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Black-Scholes d1` | #112 `blackScholesD1(spot, strike, r, q, T, sigma)` | ✅ IMPLEMENTED |
| `Black-Scholes d2` | Kernel (d1 - σ√T) | ✅ IMPLEMENTED |
| `Stock Price` | Leaf input (S) | ✅ Input |
| `Strike Price` | Leaf input (K) | ✅ Input |
| `Expiration (in years)` | Leaf input (T) | ✅ Input |
| `N(d1)`, `N(d2)` | `normCdf(d1)` via finance_math | ✅ IMPLEMENTED |
| `Value of the call` | #200 `blackScholesCall(...)` | ✅ IMPLEMENTED |
| `IRR` | #63 `irr(cashFlows)` | ✅ IMPLEMENTED |
| `LBO Multiple on Invested Capital` | #99 `lboMultipleOnInvestedCapital(exitEquity, equityInvested)` | ✅ IMPLEMENTED |
| `Real Option Expansion Value` | #103 `realOptionExpansionValue(expansionNpv, successProbability)` | ✅ IMPLEMENTED |
| `Merton Distance to Default` | #260 `mertonDistanceToDefault(assetValue, debtFaceValue, σ, r, T)` | ✅ IMPLEMENTED |
| `Merton Default Probability` | #261 `mertonDefaultProbability(distanceToDefault)` | ✅ IMPLEMENTED |
| `Trinomial American/Put` | #445-450 | ✅ IMPLEMENTED |
| `Debt repayment (Prin. Rep)` | LBO schedule | ❌ GAP — amortization schedule NOT separate formula |
| `Pfd. Div` | Preferred dividend | ❌ GAP — no formula for LBO dividend waterfall |
| `FlexVal` (flexible expansion) | No # | ❌ NOT IMPLEMENTED |

### D-05 Capital Structure

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Pre-tax Int. cov` / `Interest coverage ratio` | #405 `interestCoverageRatio(ebit, interest)` | ✅ IMPLEMENTED |
| `Synthetic Rating` | VLOOKUP(rating_table, ICR) | ❌ GAP — rating lookup table NOT in catalog |
| `Estimated Default Spread` | VLOOKUP(rating_table, spread) | ❌ GAP |
| `D/(D+E)` | #89/#90 input | ✅ Input |
| `D/E` | #89/#90 input | ✅ Input |
| `Tax rate` | Leaf input | ✅ Input |
| `Operating Lease Debt` | #246-255 | ❌ PARTIAL — IFRS16 PV exists, connection to D/E NOT explicit |
| `Hamada Beta` | #237, #89-90 | ✅ IMPLEMENTED |
| `M&M Cost of Equity` | #458 `mmCostOfEquity(...)` | ✅ IMPLEMENTED |
| `WACC at Debt Level` | #457 | ✅ IMPLEMENTED |

### D-06 Capital Budgeting

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `NPV` | #62 `netPresentValue(rate, cashFlows)` | ✅ IMPLEMENTED |
| `IRR` | #63 `internalRateOfReturn(cashFlows)` | ✅ IMPLEMENTED |
| `Revenues` | Leaf input | ✅ Input |
| `EBIT` | Leaf input | ✅ Input |
| `EBITDA` | Leaf input | ✅ Input |
| `Initial Investment` | CF0 | ✅ Input |
| `Lifetime of the investment` | N-period | ✅ Input |
| `Salvage Value` | Terminal CF | ✅ Input |
| `Depreciation` | D&A | ✅ Input |
| `NATCF` | Net after-tax CF | ✅ via custom |
| `MIRR` | #64 `modifiedInternalRateOfReturn` | ✅ IMPLEMENTED |
| `Payback Period` | #66 `paybackPeriod` | ✅ IMPLEMENTED |
| `Discounted Payback` | #67 `discountedPaybackPeriod` | ✅ IMPLEMENTED |
| `Profitability Index` | #65 `profitabilityIndex` | ✅ IMPLEMENTED |
| `Equivalent Annual Cost` | #70 `equivalentAnnualCost` | ✅ IMPLEMENTED |

### D-07 Risk & Return

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Steps` (sensitivity) | Data table parameter | ❌ GAP — no multi-step sensitivity engine |
| `Risk premium` | ERP input | ✅ Input |
| `Duration` | #359+ (TVM extended) | ❌ GAP |
| `VaR` | #323 `valueAtRisk`, Dollar VaR | ✅ IMPLEMENTED |
| `Expected Shortfall` | #324 | ✅ IMPLEMENTED |
| `Sharpe Ratio` | #82 `sharpeRatio` | ✅ IMPLEMENTED |
| `Correlation` | #77 | ✅ IMPLEMENTED |
| `Covariance` | #76 | ✅ IMPLEMENTED |
| `Sortino Ratio` | #319 `sortinoRatio` | ✅ IMPLEMENTED |
| `Treynor Ratio` | #318 `treynorRatio` | ✅ IMPLEMENTED |
| `M-Squared` | #321 | ✅ IMPLEMENTED |
| `Roy's Safety-First` | #306 | ✅ IMPLEMENTED |
| `CAPM` | #81 | ✅ IMPLEMENTED |
| `Macro Duration` | Duration in macro context | ❌ GAP — macro duration NOT separate |
| `Macro Risk` | Risk premium by country/sector | ❌ GAP — multi-dimension sensitivity |

### D-08 Dividends

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Net Income` | Leaf input | ✅ Input |
| `ROE` | Financial ratio | ✅ Input |
| `Dividends` | Leaf input | ✅ Input |
| `Required rate of return` | Ke = CAPM | ✅ Input |
| `Payout Ratio` | #47 `dividendPayoutRatio` | ✅ IMPLEMENTED |
| `Retention Ratio` | #48 `retentionRatio` | ✅ IMPLEMENTED |
| `Gordon Growth Model` | #53 `gordonGrowthPrice` | ✅ IMPLEMENTED |
| `Sustainable Growth` | #44 `sustainableGrowth(roe, retentionRatio)` | ✅ IMPLEMENTED |
| `Residual Income Equity Value` | #55 `residualIncomeEquityValue` | ✅ IMPLEMENTED |
| `DDM multi-stage` | #230 `twoStageDcfValue` (adapted) | ✅ via DDM |
| `Cash to Stockholders` | Leaf input | ✅ Input |
| `ROE stability` | No # | ❌ GAP |

### D-09 Equity Multiples

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `P/E` | #344-349 (stock extended) | ❌ PARTIAL |
| `Expected ROE` | ROE projection | ✅ Input |
| `PEG Ratio` | No # | ❌ GAP |
| `EV/EBITDA` | #350-358 (ratio extended) | ❌ PARTIAL |
| `P/Book` | #344 | ❌ GAP |

### D-11 Synergy Valuation

| Semantic Label | FormulaCatalog | Status |
|---|---|---|
| `Synergy NPV` | #95 `synergyNpv(pvSynergies, acquisitionPremium)` | ✅ IMPLEMENTED |
| `Operating Income (EBIT)` | Leaf input | ✅ Input |
| `WACC` | #88 | ✅ IMPLEMENTED |
| `Reinvestment Rate` | No # | ❌ GAP |
| `PV of FCFF` | #228 | ✅ IMPLEMENTED |
| `Cost of Equity =` | CAPM | ✅ IMPLEMENTED |
| `After-tax return on capital` | ROIC after tax | ✅ Input |

---

## 2. GAP SUMMARY

### P0 — Production-blocking gaps

| # | Gap | Domain | Note |
|---|---|---|---|
| G-06 | Synthetic Rating lookup table | D-01 / D-05 | ICR→Rating→Spread chain: ratio exists (#405), lookup table NOT in catalog |
| G-07 | Operating Lease → WACC integration | D-01 | IFRS16 PV (#246-255) exists, connection to D/E for WACC NOT explicit |

### P1 — Calculation chain broken

| # | Gap | Domain | Note |
|---|---|---|---|
| G-09 | Cumulative WACC compounding | D-02 | No formula for Π(1+WACC_i) across periods |
| G-10 | Macro duration (multi-factor) | D-07 | Duration exists in TVM extended, macro context NOT |
| G-11 | LBO debt waterfall schedule | D-04 | IRR for LBO exists, principal repayment schedule NOT |
| G-12 | Multi-step sensitivity analysis | D-07 | Steps parameter in macrodur, sensitivity engine NOT |

### P2 — Formula coverage gaps

| # | Gap | Domain | Note |
|---|---|---|---|
| G-13 | R&D amortization | D-02 | Period for R&D write-down, no # |
| G-14 | Natural Resources option (commodity) | D-04 | Not implemented |
| G-15 | FlexVal (flexible expansion) | D-04 | Not implemented |
| G-16 | PEG Ratio | D-09 | No # |
| G-17 | P/Book explicit | D-09 | No # |
| G-18 | Reinvestment Rate for FCFF | D-11 | No # |
| G-19 | Macro risk multi-dimension | D-07 | Country/sector sensitivity NOT |
| G-20 | ROE stability test | D-08 | No # |

### Already covered (verified)

- WACC: #81-90, #456-458 ✅
- FCFF/FCFE/NOPAT: #120, #165-166, #187, #231, #233 ✅
- EVA/Economic Profit: #121-122, #235, #121 ✅
- ROIC/Invested Capital: #232, #234 ✅
- NPV/IRR/MIRR/Payback: #62-70 ✅
- Black-Scholes: #200-212 ✅
- Options Greeks: #364-375 ✅
- DDM/Gordon: #53-61 ✅
- CAPM/Beta: #80-81, #89-90 ✅
- VaR/Expected Shortfall: #323-324 ✅
- IFRS16 Lease: #246-255 ✅
- Synergy NPV: #95 ✅
- APV: #226, #439-444 ✅
- M&M formulas: #236, #237, #458 ✅

---

## 3. KEY INSIGHT: TWO IMPLEMENTATION PATTERNS

### Pattern A: Damodaran = Implementation Source
The system implements textbook formulas where Damodaran spreadsheets are the **source data** (input values), not the calculation engine.

Example: WACC
```
Damodaran label: "Beta", "Tax Rate", "D/(D+E)"
System:          #89 unleveredBeta(β_L, tax, D/E)
Gap:            None — inputs come from Damodaran, calculation is textbook
```

### Pattern B: Damodaran = Calculation Source
The system does NOT have the formula — Damodaran's Excel IS the calculation engine.

Example: Synthetic Rating
```
Damodaran:    VLOOKUP(ICR, rating_table, 3) → letter grade
System:       #405 interestCoverageRatio(EBIT, interest) — ratio only
Gap:          Rating lookup table NOT in catalog
```

**Decision needed (BA):** Should the system replicate Damodaran's lookup tables (rating, country ERP, industry beta) as reference data, or should these remain as Damodaran-only inputs?

---

## 4. RECOMMENDATION

### For Iteration 7

1. **Decide on reference data strategy**: Replicate Damodaran lookup tables (synthetic rating, country ERP, industry beta) as system reference data, or keep as Damodaran-only inputs?

2. **G-06 Synthetic Rating**: Implement lookup as formula path with embedded table data (rating bands + spreads)

3. **G-08 Black-Scholes d1/d2**: Add as separate # entries, expose intermediate calculations

4. **G-07 Operating Lease → WACC**: Connect IFRS16 #246-255 to WACC #88-90 via invested capital bridge

5. **G-11 LBO debt schedule**: Create amortization schedule formula for multi-tranche debt

### Files to update

- `.claude/skills/investment-architecture/ARCHITECTURE.md` — add FormulaCatalog cross-reference
- `.claude/fn-formula.md` — document lookup tables as reference data
- Gap list in task file
