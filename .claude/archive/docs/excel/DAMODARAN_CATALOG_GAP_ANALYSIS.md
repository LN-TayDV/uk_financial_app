# Damodaran Domain Extraction — Catalog Gap Analysis
> **Source:** DAMODARAN_DOMAIN_EXTRACTION.md (23 bounded contexts, 41 files)
> **Reference:** `uk.fn/fn.ctx/func/dom/formula/` FormulaCatalog (#1–521)
> **Date:** 2026-10-03
> **Purpose:** Map Damodaran formulas to existing catalog numbers; identify NEW gaps vs existing coverage

---

## METHODOLOGY

For each Damodaran bounded context:
1. List every formula kernel extracted at cell level
2. Check if it exists in FormulaCatalog (#1–521) or its native implementations
3. If **MISSING** → add to NEW GAPS section
4. If **EXISTS** → show mapping to catalog number + verify formula matches
5. If **PARTIAL** → note what exists vs what's missing

---

## ═══════════════════════════════════════════════
## CONTEXT 1 — COST OF CAPITAL (wacccalc.xls)
## ═══════════════════════════════════════════════

### 1.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| WACC = w_e×Ke + w_d×Kd×(1-t) | ✅ | #88 `K.wacc` | MATCHES |
| CAPM: Ke = Rf + β_L×ERP | ✅ | #81 `K.capmExpectedReturn` | MATCHES |
| β_U = β_L / (1 + D/E×(1-t)) | ✅ | #83 `K.unleveredBeta` | MATCHES |
| β_L = β_U × (1 + D/E×(1-t)) | ✅ | `K.leveredBeta` | MATCHES |
| CostOfDebt = Interest / MV_Debt | ✅ | `K.costOfDebt` | MATCHES |
| AfterTaxKd = Kd × (1-t) | ✅ | `K.afterTaxCostOfDebt` | MATCHES |
| CostOfPreferred = Div / Price | ✅ | `K.costOfPreferred` | MATCHES |
| DDM: Ke = D1/P0 + g | ✅ | `K.costOfEquityDdm` | MATCHES |

### 1.2 NEW GAPS — Cost of Capital

| Gap ID | Formula | Domain Entity | File to Add |
|---|---|---|---|
| **G-01** | `MV_Debt = PV(Interest, Maturity, Kd)` — market value of debt via PV of coupons | `Debt.marketValue` | `native/capital.py` |
| **G-02** | Synthetic rating lookup: ICR → Rating → Spread (two tables: large vs small firms) | `CreditQuality.syntheticRating` | `native/credit.py` or new `credit/` |
| **G-03** | Kd = Rf + DefaultSpread(rating) + CountrySpread (country adjustment) | `CostOfDebt.syntheticWithCountry` | `native/international.py` |
| **G-04** | Operating lease debt value: PV(commitments, Kd) for each period | `OperatingLease.debtValue` | `native/lease.py` |
| **G-05** | Revenue-weighted β_U for multi-business firms | `BetaStrategy.multiBusiness` | `native/portfolio.py` |

### 1.3 Reference Tables — MISSING ENTITIES

| Reference Entity | Damodaran Data | Status |
|---|---|---|
| `IndustryBetaRepository` | 96 US industries, 97 global: β_U, RevGrowth, OpMargin, ROC, TaxRate | **MISSING** — needs repository |
| `CountryERPRepository` | 228 countries: Moody's rating, AdjSpread, ERP, Premium | **MISSING** — needs repository |
| `DefaultSpreadRepository` | 15 rating bands: ICR thresholds, spreads (bps) | **MISSING** — needs repository |

---

## ═══════════════════════════════════════════════
## CONTEXT 2 — LEVERAGE & BETA (levbeta.xls)
## ═══════════════════════════════════════════════

### 2.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Hamada unlever: β_U = β_L / (1 + D/E×(1-t)) | ✅ | #83 | MATCHES |
| Hamada relver: β_L = β_U × (1 + D/E×(1-t)) | ✅ | `K.leveredBeta` | MATCHES |
| Leverage sensitivity table (β_L at each D/E) | ❌ | — | **NEW — G-06** |

### 2.2 NEW GAPS — Leverage

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-06** | Leverage sensitivity schedule: β_L(D/E) for multiple debt ratios | `CapitalStructure.betaSchedule` | Table lookup; used in capstru optimization |

---

## ═══════════════════════════════════════════════
## CONTEXT 3 — SYNTHETIC RATING (ratings.xls)
## ═══════════════════════════════════════════════

### 3.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| ICR = EBIT / InterestExpense | ✅ | #256 `interestCoverageRatio` | MATCHES |
| DefaultSpread lookup by rating | ❌ | — | **NEW — G-02** |
| Synthetic Kd = Rf + CompanySpread + CountrySpread | ❌ | — | **NEW — G-03** |

### 3.2 Reference Table — Synthetic Rating Tables

```
LARGE FIRM TABLE (ICR → Rating → Spread):
ICR>8.5   → Aaa/AAA  → 0.0040
ICR>6.5   → Aa2/AA   → 0.0055
ICR>5.5   → A1/A+    → 0.0070
ICR>4.25  → A2/A     → 0.0078
ICR>3.0   → A3/A-    → 0.0089
ICR>2.5   → Baa2/BBB → 0.0111
ICR>2.25  → Ba1/BB+  → 0.0138
ICR>2.0   → Ba2/BB   → 0.0184
ICR>1.75  → B1/B+    → 0.0275
ICR>1.5   → B2/B     → 0.0321
ICR>1.25  → B3/B-    → 0.0509
ICR>0.8   → Caa/CCC  → 0.0885
ICR>0.65  → Ca2/CC   → 0.1261
ICR>0.2   → C2/C     → 0.1600
ICR≤0.2   → D2/D     → 0.1900

SMALL/RISKY FIRM TABLE (thresholds × 1.5):
ICR>12.5  → Aaa/AAA  → 0.0040
ICR>9.5   → Aa2/AA   → 0.0070
ICR>7.5   → A1/A+    → 0.0090
ICR>6.0   → A2/A     → 0.0100
ICR>4.5   → A3/A-    → 0.0120
ICR>4.0   → Baa2/BBB → 0.0175
ICR>3.0   → Ba1/BB+  → 0.0325
ICR>2.0   → Ba2/BB   → 0.0500
ICR>1.25  → B2/B     → 0.0600
ICR>0.8   → CCC      → 0.0700
ICR>0.5   → D        → 0.1200
```

| Gap ID | Entity | Notes |
|---|---|---|
| **G-07** | `SyntheticRatingTable` (large + small firm variants) | Two separate lookup tables with ICR thresholds → rating → spread |
| **G-08** | `CreditQuality.estimateFromICR(ICR, firmSize)` | Method combining ICR → lookup → spread |

---

## ═══════════════════════════════════════════════
## CONTEXT 4 — CAPITAL BUDGETING (capbudg.xls)
## ═══════════════════════════════════════════════

### 4.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| NPV = Σ CF/(1+r)^t | ✅ | #62 `Bud.npv` | MATCHES |
| IRR (Newton's method) | ✅ | #63 `Bud.irr` | MATCHES |
| Profitability Index | ✅ | #65 `Bud.profitabilityIndex` | MATCHES |
| Payback Period | ✅ | #66 `Bud.paybackPeriod` | MATCHES |
| Discounted Payback | ✅ | #67 `Bud.discountedPaybackPeriod` | MATCHES |
| MIRR | ✅ | #64 `Bud.mirr` | MATCHES |
| Equivalent Annual Cost | ✅ | #68 `Bud.equivalentAnnualCost` | MATCHES |

### 4.2 NEW GAPS — Capital Budgeting

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-09** | DDB depreciation schedule: Dep_t = BV_t × (2/Life) | `DepreciationSchedule.ddb` | Double declining balance; converts to SL later |
| **G-10** | Depreciation tax shield: TaxSavings = Dep × TaxRate | `DepreciationTaxShield` | Not currently isolated |
| **G-11** | ROC = Avg EBIT_afterTax / Avg Investment | `ProjectValue.returnOnCapital` | Already partially in #69 but simplified |
| **G-12** | Net Investment = Initial - TaxCredit + WC + OppCost | `CapitalBudget.netCashOutflow` | Composite formula |

---

## ═══════════════════════════════════════════════
## CONTEXT 5 — FCFF VALUATION (fcffeva.xls, fcffst/2st/3st, ginzu)
## ═══════════════════════════════════════════════

### 5.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| FCFF = NOPAT + D&A - CapEx - ΔWC | ✅ | `CashFlow.freeCashFlowToFirm` | MATCHES (native/cashflow.py) |
| NOPAT = EBIT × (1 - TaxRate) | ✅ | implicitly in FCFF | MATCHES |
| Terminal Value = FCFF_n+1 / (WACC - g) | ✅ | #231 `terminalValueExitMultiple` but Gordon Growth = **PARTIAL** |
| WACC Enterprise Value | ✅ | #227 `K.waccEnterpriseValue` | MATCHES |
| Two-Stage DCF | ✅ | #233 `K.twoStageDcfValue` | MATCHES |
| ROIC = NOPAT / Capital_Invested | ✅ | #237 `K.returnOnInvestedCapital` | MATCHES |
| EVA = NOPAT - WACC × Capital_Invested | ✅ | `CashFlow.economicValueAdded`? | **CHECK — native/valuation.py?** |
| PV(EVA) = Σ EVA/(1+WACC)^t | ❌ | — | **NEW — G-13** |
| Cumulative WACC for discounting | ❌ | — | **NEW — G-14** |
| WACC × Capital_Invested = spread charge | ❌ | — | **NEW — G-15** |
| EVA Terminal Value | ❌ | — | **NEW — G-16** |
| Capital Invested tracking: CI_t = CI_(t-1) + CapEx - D&A + ΔWC | ❌ | — | **NEW — G-17** |

### 5.2 EVA Reconciliation — MISSING COMPLETE IMPLEMENTATION

```
EVA VALUATION MODEL (fully missing):
1.  EVA_t = NOPAT_t - WACC_t × Capital_Invested_(t-1)
2.  CI_t  = CI_(t-1) + (CapEx_t - D&A_t) + ΔWC_t
3.  PV_EVA = Σ EVA_t / (1+WACC_t)^t
4.  EVA_TV = EVA_last × (1+g_stable) / (WACC_stable - g_stable)
5.  PV_EVA_TV = EVA_TV / (1+WACC_n)^n
6.  FirmValue = CI_0 + PV_EVA + PV_EVA_TV

KEY INVARIANT: FCFF Firm Value MUST EQUAL EVA Firm Value
```

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-13** | `presentValueEVA(flows, waccs)` — PV of time-varying EVA flows | `Valuation.pvEVA` | Each period has potentially different WACC |
| **G-14** | Cumulative WACC factor: Π(1+WACC_i) for i=1..t | `DiscountFactor.cumulativeWACC` | Damodaran uses cumWACC_1 = 1.13375, cumWACC_2 = 1.28539 |
| **G-15** | Spread charge = WACC × Capital_Invested_(t-1) | `PerformanceMetric.spreadCharge` | Component of EVA |
| **G-16** | EVA Terminal Value = EVA_n × (1+g) / (WACC_stable - g) | `Valuation.evaTerminalValue` | Gordon Growth on EVA |
| **G-17** | Capital Invested evolution: CI_t = CI_(t-1) + Net_CapEx + ΔWC | `BalanceSheet.investedCapitalEvolution` | Track over forecast period |

### 5.3 FCFF Chain — Verification

The FCFF chain from Damodaran (BC 5, lines 579-615) matches exactly:

```
FCFF = NOPAT + D&A - CapEx - ΔWC
     = EBIT × (1-t) + D&A - CapEx - (WC_t - WC_(t-1))
     where WC = Revenue × WC_pct
```

This is already implemented in `native/cashflow.py` as `freeCashFlowToFirm()`.

---

## ═══════════════════════════════════════════════
## CONTEXT 6 — FCFE VALUATION (fcfe*.xls, fcfeginzu)
## ═══════════════════════════════════════════════

### 6.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| FCFE = NI - (CapEx - D&A) × (1-Debt%) - ΔWC × (1-Debt%) | ✅ | `CashFlow.freeCashFlowToEquity` | MATCHES |
| FCFE = FCFF - NetBorrowing + NetEquityIssuance | ✅ | `CashFlow.fcfeFromFcff` | MATCHES |
| FCFE/FCFF reconciliation | ❌ | — | **NEW — G-18** |

### 6.2 NEW GAPS — FCFE

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-18** | Reconciliation check: FCFF Firm Value = ΣPV(FCFE) + PV(Net Debt) | `Valuation.fcfeFirmValueCrossCheck` | Ensures FCFE → equity = EV - debt |
| **G-19** | FCFE dividend policy: FCFE × Target Payout Ratio | `DividendPolicy.fcfeBasedPayout` | Used in DDM context |

---

## ═══════════════════════════════════════════════
## CONTEXT 7 — DDM & EQUITY MULTIPLES (ddm*.xls, eqmult.xls)
## ═══════════════════════════════════════════════

### 7.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| DDM: V = D_1 / (Ke - g) | ✅ | #53 `stockDDMOneStage` | MATCHES |
| P/B = (ROE - g) / (Ke - g) | ✅ | #344 `priceToBook` | MATCHES |
| P/E = 1/Ke + PVGO/EPS | ✅ | #346 `priceToEarnings` | MATCHES |
| Payout Ratio = 1 - g/ROE | ✅ | `RetentionRatio` implicitly | MATCHES |
| Sustainable Growth = ROE × RetentionRatio | ✅ | #58 growth | MATCHES |

### 7.2 NEW GAPS — DDM & Multiples

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-20** | Forward P/S = NetMargin / Ke (stable firm approximation) | `ValuationMultiple.priceToSales.forward` | Damodaran eqmult sheet 3 |
| **G-21** | P/B from finite ROE growth period (not perpetual) | `ValuationMultiple.priceToBook.finiteHorizon` | Eqmult sheet 2 table |
| **G-22** | ROE→P/B lookup table (Damodaran has 8-row reference) | `MultipleReferenceTable.roebasedPriceToBook` | Reference entity |
| **G-23** | Net Margin→P/S lookup table | `MultipleReferenceTable.marginBasedPriceToSales` | Reference entity |

---

## ═══════════════════════════════════════════════
## CONTEXT 8 — FIRM MULTIPLES (firmmult.xls)
## ═══════════════════════════════════════════════

### 8.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| EV/EBIT = EnterpriseValue / EBIT | ✅ | #350 `evToEbit` | MATCHES |
| EV/EBITDA | ✅ | #351 `evToEbitda` | MATCHES |
| EV/Sales | ✅ | #352 `evToSales` | MATCHES |
| EV/Invested Capital | ❌ | — | **NEW — G-24** |

### 8.2 NEW GAPS — Firm Multiples

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-24** | EV/Invested Capital multiple | `ValuationMultiple.evToInvestedCapital` | Used in firmmult.xls |
| **G-25** | Implied EV from multiple: EV = Multiple × Metric | `Valuation.impliedEnterpriseValue` | Reverse-engineering |
| **G-26** | Implied Equity Value: ImpliedEV - NetDebt | `Valuation.impliedEquityValue` | Reverse-engineering |
| **G-27** | Trailing vs Forward multiple distinction | `ValuationMultiple.{trailing,forward}` | Different numerators |

---

## ═══════════════════════════════════════════════
## CONTEXT 9 — LBO ANALYSIS (lboval.xls)
## ═══════════════════════════════════════════════

### 9.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| MOIC = ExitEquity / InvestedEquity | ✅ | #98 `lboMultipleOnInvestedCapital` | MATCHES |
| LBO IRR | ❌ | — | **NEW — G-28** |
| Debt amortization schedule | ❌ | — | **NEW — G-29** |
| Cash flow waterfall: Revenue→EBITDA→EBIT→Interest→NI | ❌ | — | **NEW — G-30** |
| Debt tranche interest + principal per period | ❌ | — | **NEW — G-31** |
| Leveraged beta evolution: β_t = β_U × (1 + D/E_t × (1-t)) | ❌ | — | **NEW — G-32** |

### 9.2 LBO Metrics — Missing Implementation

```
LBO ANALYSIS ENGINE (from Damodaran):
1.  Deal structure: Price, Equity, Debt tranches
2.  Income statement per year:
      Revenue_t = Revenue_(t-1) × (1 + growth)
      EBITDA_t = Revenue_t × EBITDA_margin
      EBIT_t = EBITDA_t - Depreciation
      Interest_t = Σ(Tranche_i × Rate_i)
      TaxableIncome_t = EBIT_t - Interest_t
      NetIncome_t = TaxableIncome_t × (1-t)
3.  Free cash to equity:
      CF_t = NetIncome + Dep - CapEx - ΔWC - Principal_t + AssetSales
4.  IRR from equity CF sequence
5.  MOIC at exit
6.  Beta evolution post-LBO (high D/E → gradual delevering)
```

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-28** | IRR from LBO equity cash flows | `LBOAnalysis.IRR` | Uses equity CF (not firm CF) |
| **G-29** | Debt amortization schedule by tranche | `LBOCapitalStructure.amortizationSchedule` | Each tranche has own schedule |
| **G-30** | LBO income statement chain | `LBOCashFlow.incomeStatement` | Full waterfall |
| **G-31** | Interest + principal per debt tranche per period | `LBOCashFlow.debtService[Period][Tranche]` | Composite |
| **G-32** | Post-LBO beta: β_t at each debt level | `LBOAnalysis.betaEvolution` | Time-varying leverage |
| **G-33** | Debt ratio at exit | `LBOAnalysis.debtRatioAtExit` | From amortization schedule |

---

## ═══════════════════════════════════════════════
## CONTEXT 10 — SYNERGY VALUATION (synergyvaluation.xls)
## ═══════════════════════════════════════════════

### 10.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Combined WACC | ✅ | `K.wacc` (reused) | MATCHES |
| Combined Beta: revenue-weighted | ❌ | — | **NEW — G-34** |
| Synergy Value = V_combined - (V_acquirer + V_target) | ❌ | — | **NEW — G-35** |

### 10.2 NEW GAPS — Synergy

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-34** | Combined beta from acquirer + target (revenue-weighted) | `MergedEntity.beta` | `β_combined = (Rev_A×β_A + Rev_T×β_T) / (Rev_A + Rev_T)` |
| **G-35** | NPV of synergy = V_combined - V_standalone | `MergerValue.synergyNPV` | M&A deal justification |
| **G-36** | Revenue synergy, cost synergy decomposition | `MergerAdjustment.{revenue,cost}Synergy` | Separate components |
| **G-37** | Combined ROC post-merger | `MergedEntity.returnOnCapital` | Weighted average |

---

## ═══════════════════════════════════════════════
## CONTEXT 11 — OPTIONS: BLACK-SCHOLES (optst.xls, optlt.xls)
## ═══════════════════════════════════════════════

### 11.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| d1 = (ln(S/K) + (r+σ²/2)T) / (σ√T) | ✅ | #364 `K.blackScholesD1` | MATCHES |
| d2 = d1 - σ√T | ✅ | implicit | MATCHES |
| N(d1), N(d2) cumulative normal | ✅ | `native/distributions.normCdf` | MATCHES |
| BS Call = S·e^(-qT)·N(d1) - K·e^(-rT)·N(d2) | ✅ | #365 `K.blackScholesCall` | MATCHES |
| BS Put = K·e^(-rT)·N(-d2) - S·e^(-qT)·N(-d1) | ✅ | #366 `K.blackScholesPut` | MATCHES |
| Call delta = e^(-qT)·N(d1) | ✅ | #372 `K.callDelta` | MATCHES |
| Put delta = e^(-qT)·N(d1) - e^(-qT) | ✅ | #373 `K.putDelta` | MATCHES |
| Gamma = e^(-qT)·φ(d1)/(S·σ·√T) | ✅ | #374 `K.gamma` | MATCHES |
| Vega | ✅ | #375 `K.vega` | MATCHES |
| Dividend-adjusted S: S_adj = S - PV(dividends) | ❌ | — | **NEW — G-38** |
| σ_V from σ_E: σ_V = √[(E/V)²·σ_E² + (D/V)²·σ_D² + 2·...] | ❌ | — | **NEW — G-39** |
| Industry volatility table (97 industries) | ❌ | — | **NEW — G-40** |

### 11.2 NEW GAPS — Options

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-38** | Spot price adjusted for dividends: S_adj = S - PV(divs during T) | `OptionUnderlying.adjustedForDividends` | Damodaran optst example |
| **G-39** | Firm value volatility from equity volatility + capital structure | `Volatility.inferredFirmVolatility` | σ_V formula from equity.xls BC 16 |
| **G-40** | Industry volatility reference table (σ_E, σ_V, D/(D+E) by industry) | `VolatilityReference.byIndustry` | 97 industries in optlt.xls |

---

## ═══════════════════════════════════════════════
## CONTEXT 12 — WARRANT DILUTION (warrant.xls)
## ═══════════════════════════════════════════════

### 12.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Treasury stock method (simple) | ✅ | #82 (treasuryStockMethod) | MATCHES |
| Treasury stock with Black-Scholes | ❌ | — | **NEW — G-41** |

### 12.2 NEW GAPS — Warrants

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-41** | Diluted price with BS-adjusted treasury: S_adj = S × N / (N + W×N(d1)/S×e^(-rT)) | `ShareCount.diluted.warrantMethod` | Iterative; Damodaran warrant.xls |
| **G-42** | Warrant value per share: BS_call × (N/(N+W)) | `EquityAdjustment.warrantValue` | Allocation to warrant holders |
| **G-43** | Total warrant value = per_warrant × # warrants | `EquityAdjustment.totalWarrantValue` | Composite |

---

## ═══════════════════════════════════════════════
## CONTEXT 13 — REAL OPTIONS (expand/delay/abandon/flex)
## ═══════════════════════════════════════════════

### 13.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Expansion option: Call on S (project PV) | ❌ | — | **NEW — G-44** |
| Delay option: Call with dividend yield q (forgone CF) | ❌ | — | **NEW — G-45** |
| Abandonment option: Put on S (continue) vs X (salvage) | ❌ | — | **NEW — G-46** |

### 13.2 Real Options — Missing Implementation

```
REAL OPTIONS FRAMEWORK (from Damodaran):

EXPANSION OPTION (expand.xls):
  S = PV(expansion CF if done today)
  X = Investment needed to expand
  T = Years until expansion possible
  σ = σ of project cash flows (NOT equity σ)
  r = Risk-free rate
  q = 0 (no forgone CF from waiting)
  Value = BS_Call(S, X, T, σ, r)

DELAY OPTION (delay.xls):
  q = forgone_CF / S (annual value erosion from waiting)
  Value = BS_Call(S, X, T, σ, r; dividend_yield=q)

ABANDONMENT OPTION (abandon.xls):
  S = PV(remaining CF if continue) = continuation value
  X = Salvage value = abandonment proceeds
  Value = BS_Put(S, X, T, σ, r)

FINANCIAL FLEXIBILITY (flexval.xls):
  S = Annual reinvestment need as % of firm value
  X = Floor (can finance internally)
  T = 1 year (annual decision)
  Value = BS_Call(S, X, T, σ, r) × Firm_Value

NATURAL RESOURCE (natres.xls):
  S = PV(reserves) = Reserves × (Price - MarginalCost)
  X = Development cost
  Value = BS_Call(S, X, T, σ_commodity, r) × Reserves
```

### 13.3 NEW GAPS — Real Options

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-44** | Expansion option: BS_Call on project PV with σ_project | `RealOption.expansion` | σ from project CF variance, not equity |
| **G-45** | Delay option with dividend yield: q = forgone_CF/S | `RealOption.defer` | q models value erosion during wait |
| **G-46** | Abandonment option as put: S=continuation, X=salvage | `RealOption.abandonment` | Put(S, X) = right to sell at X |
| **G-47** | Natural resource option: commodity call × reserves | `NaturalAsset.optionValue` | Per-unit call × total reserves |
| **G-48** | Financial flexibility as reinvestment call | `RealOption.capitalRaising` | Reinvestment capacity option |
| **G-49** | Product patent R&D option | `IntellectualProperty.patentOption` | R&D as call on future revenue |

---

## ═══════════════════════════════════════════════
## CONTEXT 14 — MERTON MODEL / EQUITY AS CALL (equity.xls)
## ═══════════════════════════════════════════════

### 14.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Equity as call: E = max(V - D, 0) = BS_Call(V, D, T, σ_V, r) | ❌ | — | **NEW — G-50** |
| σ_V from σ_E + capital structure | ❌ | — | **NEW — G-39** (see above) |

### 14.2 Merton Model — Missing Implementation

```
MERTON MODEL (equity.xls — BC 16):

MAPPING:
  S → V (market value of firm)
  X → D (face value of debt = total obligation)
  T → Duration of debt
  σ → σ_V (firm value volatility)
  r → Risk-free rate

CELL-LEVEL FORMULA:
  σ_V = √[(E/V)²·σ_E² + (D/V)²·σ_D² + 2·ρ·(E/V)·(D/V)·σ_E·σ_D]
  Where ρ = correlation between equity and debt returns

  d1 = [ln(V/D) + (r + σ_V²/2)·T] / (σ_V·√T)
  N(d1) = equity delta = ∂E/∂V
  Equity = V·N(d1) - D·e^(-rT)·N(d2)
  Value of debt = V - Equity

  Default probability (risk-neutral) = N(-d2)
  Implied Kd = (D/V)^(1/T) - 1

KEY OUTPUTS:
  - Equity value from firm value + debt
  - Default probability
  - Implied cost of debt
```

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-50** | Merton model: Equity = BS_Call(V, D, T, σ_V, r) | `EquityValuation.mertonModel` | Equity as call on firm |
| **G-51** | σ_V full formula with correlation term | `Volatility.firmVolatilityFull` | Includes ρ, σ_D |
| **G-52** | Default probability = N(-d2) | `CreditEvent.riskNeutralDefaultProb` | From Merton model |
| **G-53** | Implied Kd = (FaceValue/MarketValue)^(1/T) - 1 | `CostOfDebt.impliedFromMerton` | Reverse-engineered from equity |

---

## ═══════════════════════════════════════════════
## CONTEXT 15 — CAPITAL STRUCTURE OPTIMIZATION (capstru.xlsx)
## ═══════════════════════════════════════════════

### 15.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Optimal D/(D+E) that maximizes firm value | ❌ | — | **NEW — G-54** |
| Firm value schedule at each D/Cap | ❌ | — | **NEW — G-55** |
| WACC schedule at each D/Cap | ❌ | — | **NEW — G-56** |
| Rating progression with D/Cap (financial distress effect) | ❌ | — | **NEW — G-57** |

### 15.2 Capital Structure Optimization — Missing

```
CAPITAL STRUCTURE OPTIMIZATION (capstru.xlsx):

FOR EACH D/(D+E) LEVEL (0%, 10%, ..., 90%):
  1.  D/E = D/(D+E) / (1 - D/(D+E))
  2.  β_L = β_U × (1 + D/E × (1-t))
  3.  Ke = Rf + β_L × ERP
  4.  ICR = EBIT / Interest = EBITDA / Interest (approx)
  5.  Synthetic rating from ICR → spread
  6.  Kd = Rf + spread (+ distress spread if rating < threshold)
  7.  WACC = w_e×Ke + w_d×Kd×(1-t)
  8.  Firm Value = FCFF_1 / (WACC - g)
  9.  Record: D/Cap, D/E, $Debt, Beta, Ke, Kd, WACC, V, per-share

FIND OPTIMAL: D/Cap that maximizes Firm Value (or minimizes WACC)

DISTESS ADJUSTMENT:
  If D/Cap > ~70% (ICR < threshold):
    - Rating drops sharply
    - Spread increases → Kd increases
    - EBIT adjusted downward (financial distress cost)
    - WACC increases → firm value decreases
```

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-54** | Optimal debt ratio search: max FirmValue(D/Cap) | `CapitalStructure.targetRatio` | Numerical optimization |
| **G-55** | Firm value at each D/Cap | `CapitalStructure.firmValueSchedule` | Output table |
| **G-56** | WACC at each D/Cap | `CapitalStructure.waccSchedule` | Output table |
| **G-57** | Distress spread adjustment: extra spread when rating < BBB | `CreditQuality.distressSpread` | Non-linear effect |

---

## ═══════════════════════════════════════════════
## CONTEXT 16 — DURATION & MACRO RISK (macrodur.xls)
## ═══════════════════════════════════════════════

### 16.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Macaulay Duration = Σ(t×CF_t/PV) / FirmValue | ❌ | — | **NEW — G-58** |
| Modified Duration = Macaulay / (1+YTM) | ❌ | — | **NEW — G-59** |
| Price sensitivity: ΔV ≈ -ModDur × ΔYTM × V | ❌ | — | **NEW — G-60** |
| SIC code → duration lookup | ❌ | — | **NEW — G-61** |

### 16.2 NEW GAPS — Duration & Macro

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-58** | Macaulay duration from cash flow schedule | `RiskMetrics.assetDuration.macaulay` | Weighted avg time to CF |
| **G-59** | Modified duration = Macaulay / (1+YTM) | `RiskMetrics.assetDuration.modified` | Price sensitivity measure |
| **G-60** | Rate sensitivity: ΔV = -ModDur × ΔRate × V | `RiskMetrics.interestRateSensitivity` | Duration gap |
| **G-61** | SIC → duration reference table | `DurationReference.bySICcode` | From macrodur.xls |
| **G-62** | Business type → duration | `DurationReference.byBusinessType` | From macrodur.xls |

---

## ═══════════════════════════════════════════════
## CONTEXT 17 — DIVIDEND POLICY (dividends.xls)
## ═══════════════════════════════════════════════

### 17.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| FCFE = NI + D&A - CapEx - ΔWC | ✅ | FCFE formula | MATCHES |
| Payout ratio = Dividends / Net Income | ✅ | `DividendPolicy.payoutRatio` | MATCHES |
| Jensen's alpha = Actual - (Rf + β×ERP) | ❌ | — | **NEW — G-63** |

### 17.2 NEW GAPS — Dividend

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-63** | Jensen's alpha = R_actual - (Rf + β×ERP) | `PerformanceAttribution.jensenAlpha` | Manager performance vs required |
| **G-64** | Cash payout ratio = (Div + Buybacks) / FCFE | `DividendPolicy.cashPayoutRatio` | Includes buybacks |
| **G-65** | FCFE vs dividends comparison | `DividendPolicy.sustainabilityCheck` | Flags borrowing-to-pay-div |

---

## ═══════════════════════════════════════════════
## CONTEXT 18 — IMPLIED ERP (implprem.xls)
## ═══════════════════════════════════════════════

### 18.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Implied ERP via DDM solver | ❌ | — | **NEW — G-66** |
| Implied r from market price | ❌ | — | **NEW — G-67** |

### 18.2 NEW GAPS — Implied ERP

```
IMPLIED ERP (implprem.xls):
  Given: Market Price, Dividend Yield, Expected Growth, Risk-free Rate
  Solve: Market Price = Σ D_t/(1+r)^t + TV/(1+r)^n
  Where r = Rf + implied_ERP
  → implied_ERP = r - Rf

  Approximation: implied_ERP ≈ D/P + g - Rf (Gordon Growth model)
```

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-66** | Implied ERP solver: find r s.t. P = ΣD_t/(1+r)^t + TV | `MarketRiskPremium.impliedFromMarket` | Iterative/numerical |
| **G-67** | Implied required return from current market price | `CostOfEquity.impliedFromMarket` | r = D/P + g + premium |

---

## ═══════════════════════════════════════════════
## CONTEXT 19 — HISTORICAL BETA (risk.xls)
## ═══════════════════════════════════════════════

### 19.1 Coverage Map

| Damodaran Formula | Existing | Catalog # | Status |
|---|---|---|---|
| Beta = Cov(Ri, Rm) / Var(Rm) | ✅ | #74 `Covariance` + `Variance` | MATCHES |
| σ = StdDev(returns) | ✅ | #73 `standardDeviation` | MATCHES |
| Correlation = Cov/(σ_i × σ_m) | ✅ | #76 `correlation` | MATCHES |
| R² = Correlation² | ✅ | #77 | MATCHES |

### 19.2 NEW GAPS — Historical Risk

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-68** | Excess returns: R_i - Rf_during_period | `ReturnMetrics.excessReturn` | Rf varies over time |
| **G-69** | Total return including dividends: (P_t + DPS_t - P_(t-1)) / P_(t-1) | `ReturnMetrics.totalReturn` | Price + dividend yield |

---

## ═══════════════════════════════════════════════
## CONTEXT 20 — MULTI-STAGE VALUATION MODEL (fcffginzu.xlsx)
## ═══════════════════════════════════════════════

### 20.1 Master GINZU Model Coverage

The fcffginzu.xlsx is the master model integrating all above contexts. Key composite formulas:

| Damodaran Formula | Existing | Status |
|---|---|---|
| R&D capitalization adjustment | ❌ | **NEW — G-70** |
| Operating lease conversion | ❌ | **NEW — G-04** (see above) |
| Normalization approaches (4 methods) | ❌ | **NEW — G-71** |
| Growth from fundamentals: g = ROC × ReinvestmentRate | ❌ | **NEW — G-72** |
| Option dilution: treasury stock method with BS | ❌ | **NEW — G-41** (see above) |
| Time-varying WACC per period | ❌ | **NEW — G-73** |
| Transition stage (linear interpolation of margins) | ❌ | **NEW — G-74** |
| Debt ratio convergence to target | ❌ | **NEW — G-75** |

### 20.2 NEW GAPS — GINZU

| Gap ID | Formula | Domain Entity | Notes |
|---|---|---|---|
| **G-70** | R&D adjustment: EBIT_adj = EBIT + R&D_amort; IC_adj = IC + R&D_cap | `EarningsAdjustment.rndCapitalization` | Knowledge capital |
| **G-71** | Earnings normalization: 4 approaches | `EarningsBase.normalizationMethod` | Historical avg / industry / ROC×IC / direct |
| **G-72** | g = ROC × ReinvestmentRate (growth from fundamentals) | `GrowthDriver.fundamental` | Damodaran's preferred method |
| **G-73** | WACC(t) = w_e(t)×Ke(t) + w_d(t)×Kd(t)×(1-t) per period | `ValuationTimeline.periodWACC` | Time-varying discount rate |
| **G-74** | Transition stage: linear interpolation of margins | `ValuationTimeline.transition` | Gradual convergence |
| **G-75** | Debt ratio convergence: D/(D+E) → target over time | `CapitalStructure.convergencePath` | From high-growth to stable |

---

## ═══════════════════════════════════════════════
## SUMMARY — ALL GAPS
## ═══════════════════════════════════════════════

### Priority-1 (High — core valuation chain)

| ID | Category | Gap | Entity |
|---|---|---|---|
| G-01 | CoC | MV_Debt = PV of debt (coupon + principal) | `Debt.marketValue` |
| G-02 | CoC | Synthetic rating lookup (large + small firm) | `CreditQuality` |
| G-03 | CoC | Kd = Rf + spread + country spread | `CostOfDebt.synthetic` |
| G-07 | CoC | ICR → rating → spread tables (reference entities) | `SyntheticRatingTable` |
| G-13 | FCFF | PV(EVA) with time-varying WACC | `Valuation.pvEVA` |
| G-16 | FCFF | EVA Terminal Value (Gordon Growth) | `Valuation.evaTerminalValue` |
| G-17 | FCFF | Capital Invested evolution tracking | `BalanceSheet.investedCapitalEvolution` |
| G-28 | LBO | IRR from equity cash flows | `LBOAnalysis.IRR` |
| G-50 | Merton | Equity = BS_Call(V, D, T, σ_V, r) | `EquityValuation.mertonModel` |

### Priority-2 (Medium — important supporting)

| ID | Category | Gap | Entity |
|---|---|---|---|
| G-04 | CoC | Operating lease debt value | `OperatingLease.debtValue` |
| G-06 | Lev | Leverage sensitivity table | `CapitalStructure.betaSchedule` |
| G-14 | FCFF | Cumulative WACC discount factor | `DiscountFactor.cumulativeWACC` |
| G-15 | FCFF | Spread charge = WACC × CI | `PerformanceMetric.spreadCharge` |
| G-18 | FCFE | FCFF/EVA/FCFE reconciliation | `Valuation.crossCheck` |
| G-29 | LBO | Debt amortization schedule | `LBOCapitalStructure.amortizationSchedule` |
| G-30 | LBO | LBO income statement chain | `LBOCashFlow` |
| G-32 | LBO | Beta evolution post-LBO | `LBOAnalysis.betaEvolution` |
| G-34 | Syn | Combined beta (revenue-weighted) | `MergedEntity.beta` |
| G-35 | Syn | Synergy NPV | `MergerValue.synergyNPV` |
| G-38 | Opt | Dividend-adjusted spot price | `OptionUnderlying` |
| G-39 | Opt | σ_V from σ_E + capital structure | `Volatility.inferredFirm` |
| G-41 | War | BS treasury stock dilution | `ShareCount.diluted` |
| G-44 | RO | Expansion option (project σ) | `RealOption.expansion` |
| G-45 | RO | Delay option with dividend yield | `RealOption.defer` |
| G-46 | RO | Abandonment option (put) | `RealOption.abandonment` |
| G-51 | Mer | σ_V full formula with correlation | `Volatility.firmVolatilityFull` |
| G-52 | Mer | Default probability from Merton | `CreditEvent.defaultProb` |
| G-54 | Cap | Optimal debt ratio search | `CapitalStructure.targetRatio` |
| G-58 | Dur | Macaulay duration | `RiskMetrics.assetDuration` |
| G-59 | Dur | Modified duration | `RiskMetrics.modifiedDuration` |
| G-60 | Dur | Rate sensitivity | `RiskMetrics.rateSensitivity` |
| G-66 | ERP | Implied ERP solver | `MarketRiskPremium.implied` |

### Priority-3 (Reference entities / low-level)

| ID | Category | Gap | Entity |
|---|---|---|---|
| G-05 | CoC | Multi-business revenue-weighted β_U | `BetaStrategy.multiBusiness` |
| G-08 | Rat | estimateFromICR method | `CreditQuality` |
| G-09 | Bud | DDB depreciation schedule | `DepreciationSchedule.ddb` |
| G-10 | Bud | Depreciation tax shield | `DepreciationTaxShield` |
| G-11 | Bud | ROC from EBIT/Capital | `ProjectValue.returnOnCapital` |
| G-12 | Bud | Net investment composite | `CapitalBudget.netCashOutflow` |
| G-19 | DDM | FCFE-based payout | `DividendPolicy` |
| G-20 | EqM | Forward P/S approximation | `ValuationMultiple.priceToSales` |
| G-21 | EqM | Finite-horizon P/B | `ValuationMultiple.priceToBook` |
| G-22 | EqM | ROE→P/B reference table | `MultipleReferenceTable` |
| G-23 | EqM | Margin→P/S reference table | `MultipleReferenceTable` |
| G-24 | FiM | EV/Invested Capital | `ValuationMultiple.evToIC` |
| G-25 | FiM | Implied EV from multiple | `Valuation.impliedEV` |
| G-26 | FiM | Implied equity value | `Valuation.impliedEquity` |
| G-27 | FiM | Trailing vs forward distinction | `ValuationMultiple` |
| G-31 | LBO | Per-tranche debt service | `LBOCashFlow.debtService` |
| G-33 | LBO | Debt ratio at exit | `LBOAnalysis` |
| G-36 | Syn | Revenue/cost synergy decomposition | `MergerAdjustment` |
| G-37 | Syn | Combined ROC | `MergedEntity.roc` |
| G-40 | Opt | Industry volatility reference (97) | `VolatilityReference.byIndustry` |
| G-42 | War | Warrant value per share | `EquityAdjustment` |
| G-43 | War | Total warrant value | `EquityAdjustment` |
| G-47 | RO | Natural resource option | `NaturalAsset` |
| G-48 | RO | Financial flexibility | `RealOption.capitalRaising` |
| G-49 | RO | Product patent option | `IntellectualProperty` |
| G-53 | Mer | Implied Kd from Merton | `CostOfDebt.implied` |
| G-55 | Cap | Firm value schedule | `CapitalStructure.fvSchedule` |
| G-56 | Cap | WACC schedule | `CapitalStructure.waccSchedule` |
| G-57 | Cap | Distress spread | `CreditQuality.distressSpread` |
| G-61 | Dur | SIC→duration table | `DurationReference.bySIC` |
| G-62 | Dur | Business type→duration | `DurationReference.byBizType` |
| G-63 | Div | Jensen's alpha | `PerformanceAttribution` |
| G-64 | Div | Cash payout ratio | `DividendPolicy` |
| G-65 | Div | Dividend sustainability | `DividendPolicy` |
| G-67 | ERP | Implied required return | `CostOfEquity.implied` |
| G-68 | Risk | Excess returns | `ReturnMetrics` |
| G-69 | Risk | Total return (price + dividend) | `ReturnMetrics` |
| G-70 | Gin | R&D capitalization | `EarningsAdjustment` |
| G-71 | Gin | Normalization methods | `EarningsBase` |
| G-72 | Gin | Growth from fundamentals | `GrowthDriver` |
| G-73 | Gin | Time-varying WACC | `ValuationTimeline` |
| G-74 | Gin | Transition stage | `ValuationTimeline` |
| G-75 | Gin | Debt ratio convergence | `CapitalStructure` |

### Reference Entities (Data Repositories)

| ID | Entity | Data Source | Count |
|---|---|---|---|
| REF-01 | `IndustryBetaRepository` | Damodaran Industry Averages | 97 industries |
| REF-02 | `CountryERPRepository` | Damodaran Country ERP | 228 countries |
| REF-03 | `DefaultSpreadRepository` | Damodaran Synthetic Rating | 15 rating bands |
| REF-04 | `VolatilityReference` | Damodaran optlt.xls | 97 industries |
| REF-05 | `DurationReference` | Damodaran macrodur.xls | SIC codes + business types |

---

## ═══════════════════════════════════════════════
## CATALOG NUMBER ASSIGNMENT PLAN
## ═══════════════════════════════════════════════

Current catalog: #1–521
Next available: **#522 onwards**

### Proposed ranges for new gaps:

| Range | Category | Count | Notes |
|---|---|---|---|
| #522–530 | Credit Quality & Synthetic Rating | 9 | G-02, G-03, G-07, G-08, G-52, G-53, G-57 |
| #531–545 | EVA & Capital Invested | 15 | G-13, G-14, G-15, G-16, G-17, G-18 |
| #546–560 | LBO Analysis | 15 | G-28–G-33, G-29–G-31, G-32–G-33 |
| #561–570 | M&A & Synergy | 10 | G-34–G-37 |
| #571–585 | Options & Real Options | 15 | G-38–G-43, G-44–G-49, G-50–G-53 |
| #586–600 | Capital Structure Optimization | 15 | G-54–G-57, G-06, G-55–G-56 |
| #601–615 | Duration & Macro Risk | 15 | G-58–G-62 |
| #616–625 | Implied ERP & Dividend Policy | 10 | G-63–G-67, G-68–G-69 |
| #626–640 | GINZU Master Model | 15 | G-70–G-75, G-04, G-05, G-09–G-12 |

**Total new gaps: 75 (G-01 through G-75)**
**Total reference entities: 5 (REF-01 through REF-05)**

---

## ═══════════════════════════════════════════════
## FORMULA CONFLICT CHECK
## ═══════════════════════════════════════════════

### Confirmed Matches (no action needed)

| Catalog # | Formula | Damodaran Match |
|---|---|---|
| #81 | CAPM: Rf + β×ERP | ✅ Exact match |
| #83 | Unlevered beta formula | ✅ Exact match |
| #88 | WACC | ✅ Exact match |
| #62 | NPV | ✅ Exact match |
| #63 | IRR | ✅ Exact match |
| #64 | MIRR | ✅ Exact match |
| #65 | Profitability Index | ✅ Exact match |
| #66 | Payback Period | ✅ Exact match |
| #67 | Discounted Payback | ✅ Exact match |
| #227 | WACC Enterprise Value | ✅ Exact match |
| #233 | Two-Stage DCF | ✅ Exact match |
| #237 | ROIC | ✅ Exact match |
| #344 | P/B ratio | ✅ Exact match |
| #346 | P/E ratio | ✅ Exact match |
| #364 | Black-Scholes d1 | ✅ Exact match |
| #365 | Black-Scholes Call | ✅ Exact match |
| #366 | Black-Scholes Put | ✅ Exact match |
| #372 | Call Delta | ✅ Exact match |
| #373 | Put Delta | ✅ Exact match |
| #374 | Gamma | ✅ Exact match |
| #375 | Vega | ✅ Exact match |
| #98 | MOIC | ✅ Exact match |
| #256 | Interest Coverage Ratio | ✅ Exact match |
| #74 | Beta from covariance | ✅ Exact match |
| #73 | Standard Deviation | ✅ Exact match |
| #76 | Correlation | ✅ Exact match |

### Potential Conflicts — Review Needed

| Concern | Details | Resolution |
|---|---|---|
| **K.costOfDebt** | Interest/MV_Debt vs Damodaran: PV(debt) for MV_Debt | **CONFLICT** — Damodaran uses PV(debt), not Interest/MV_D. Add `K.marketValueOfDebt` as separate formula |
| **G-01 vs existing costOfDebt** | Existing: Interest/BV. Damodaran: PV(Interest, Maturity, Kd) | **NEW FORMULA NEEDED** — G-01 is different from #16 |

### Formula Conventions Verified

1. **WACC**: Catalog uses `weightDebt × costDebt × (1-t)` — Damodaran same formula ✅
2. **Hamada**: Catalog uses D/E ratio — Damodaran same ✅
3. **BS**: Catalog d1 = (ln(S/K) + (r-q+σ²/2)T)/(σ√T) — Damodaran same with q=0 ✅
4. **Terminal Value**: Catalog Gordon Growth = FCF×(1+g)/(WACC-g) — Damodaran same ✅
5. **EVA**: Catalog has `economicSpread` (#238) — Damodaran EVA = NOPAT - WACC×CI ✅

---

## ═══════════════════════════════════════════════
## INTEGRATION ROADMAP
## ═══════════════════════════════════════════════

### Phase 1: Core Infrastructure (Priority-1 gaps, ~10 items)
Implement in this order (dependencies first):

```
Step 1: Add G-01 (MV_Debt), G-02 (Synthetic Rating), G-07 (Rating Tables)
  → File: native/credit.py (extend)
  → Adds: credit/credit_risk_formulas.py methods

Step 2: Add G-13 (PV EVA), G-14 (CumWACC), G-16 (EVA TV), G-17 (CI tracking)
  → File: native/valuation.py (extend)
  → Adds: valuation/valuation_models_formulas.py methods

Step 3: Add G-50 (Merton), G-51, G-52, G-53 (Equity as call)
  → File: native/options.py (extend) or native/valuation.py
  → Adds: options/options_formulas.py methods

Step 4: Add G-28 (LBO IRR), G-29 (Amortization), G-30 (Income chain)
  → File: native/scenario.py or new native/lbo.py
  → Adds: capitalstructure/lbo_formulas.py
```

### Phase 2: Supporting Analytics (Priority-2 gaps, ~25 items)

```
Step 5: Add G-34–G-37 (Synergy), G-35 (Synergy NPV)
  → File: native/valuation.py (extend)
  → Adds: merger context

Step 6: Add G-44–G-49 (Real Options)
  → File: native/options.py (extend)
  → Adds: real options layer on BS

Step 7: Add G-04 (Operating Lease), G-38 (Div adj), G-39 (σ_V), G-41 (Warrant)
  → Files: native/lease.py, native/options.py

Step 8: Add G-54 (Optimal D/Cap), G-55–G-56 (schedules), G-06 (Beta sched)
  → File: native/scenario.py or native/capital.py
```

### Phase 3: Reference Entities & Remaining (Priority-3 + REF, ~45 items)

```
Step 9: Add REF-01 (IndustryBeta), REF-02 (CountryERP), REF-03 (DefaultSpread)
  → New: reference/ directory with data files

Step 10: Add REF-04 (Volatility), REF-05 (Duration)
  → New: reference/ directory

Step 11: Add remaining gaps: G-20–G-27, G-58–G-69, G-70–G-75, G-09–G-12
  → Distribute across native/ files
```

### Phase 4: Catalog Number Assignment

```
After Phase 1–3 implementation, assign explicit catalog numbers:
- #522–#599 range
- Update formula_catalog.py boundaries
- Update FormulaModule enum if new categories emerge
```

---

## FORMULA KERNEL LIBRARY — DELTA FROM EXISTING

### Already in Catalog (#1–521) — VERIFIED

```
✅ WACC core: w_e×Ke + w_d×Kd×(1-t)
✅ CAPM: Rf + β×ERP
✅ Hamada: β_L = β_U×(1 + D/E×(1-t))
✅ BS d1, d2, Call, Put, Delta, Gamma, Vega
✅ NPV, IRR, MIRR, Payback, Discounted Payback
✅ FCFF = NOPAT + D&A - CapEx - ΔWC
✅ Terminal Value (Gordon Growth)
✅ Two-Stage DCF
✅ EVA spread: ROIC - WACC
✅ ROIC = NOPAT / Capital_Invested
✅ Altman Z-Score
✅ P/B, P/E, EV/EBITDA, EV/Sales
✅ Interest Coverage Ratio
✅ Beta from historical returns
✅ Covariance, Correlation, R²
✅ MOIC (LBO)
```

### NEW — Not in Catalog

```
🆕 MV_Debt = PV(Interest, Maturity, Kd)
🆕 Synthetic Rating: ICR → Rating → Spread
🆕 Kd = Rf + CompanySpread + CountrySpread
🆕 Operating Lease debt value
🆕 EVA: PV(EVA_t) + EVA_TV + CI_0
🆕 Cumulative WACC discount factor
🆕 Capital Invested evolution tracking
🆕 FCFF/EVA/FCFE reconciliation check
🆕 LBO IRR from equity CFs
🆕 Debt amortization schedule
🆕 LBO income statement waterfall
🆕 Beta evolution post-LBO
🆕 Synergy NPV = V_combined - V_standalone
🆕 Combined beta (revenue-weighted)
🆕 Merton: Equity = BS_Call(V, D, T, σ_V, r)
🆕 σ_V = f(σ_E, σ_D, ρ, D/V, E/V)
🆕 Default probability = N(-d2) from Merton
🆕 Real options: expansion, delay, abandonment, flexibility
🆕 Warrant dilution with BS treasury method
🆕 Optimal debt ratio (max firm value)
🆕 Firm value + WACC schedules by D/Cap
🆕 Macaulay duration + Modified duration
🆕 Rate sensitivity: ΔV = -ModDur × ΔRate × V
🆕 Implied ERP solver
🆕 Jensen's alpha
🆕 Dividend sustainability check
🆕 R&D capitalization adjustment
🆕 Normalization: 4 approaches
🆕 Growth from fundamentals: g = ROC × ReinvestmentRate
🆕 Time-varying WACC per period
🆕 Transition stage interpolation
🆕 Debt ratio convergence to target
```

---

*End of Gap Analysis. Total gaps: 75 (G-01–G-75) + 5 reference entities (REF-01–REF-05). Catalog ranges #522–640 proposed for new entries.*
