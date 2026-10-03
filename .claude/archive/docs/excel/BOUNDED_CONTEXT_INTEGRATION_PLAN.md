# Bounded Context Integration Plan — Damodaran Framework

> **Source:** Damodaran Excel (41 files, 5575+ cell extractions, Jan 2026 data)
> **Purpose:** Analyze current `func` bounded context → plan integration of Damodaran formulas
> **Date:** 2026-10-03

---

## 1. CURRENT BOUNDED CONTEXT MAP

### 1.1 Context Overview

```
uk.fn (root)
├── ffr   (Financial Forecasting / Reporting)
│   ├── dom/
│   │   ├── cashflow/
│   │   └── order/
│   ├── app/
│   │   ├── cashflow/
│   │   └── find/order/
│   └── ws/
│       ├── apar/
│       ├── cashflow/
│       ├── datahub/
│       └── order/
│
└── func  (Corporate Finance Functional)
    ├── dom/
    │   ├── formula/          ← MAIN TARGET
    │   │   ├── formula_catalog.py       (#1-521 SSOT)
    │   │   ├── formula_module.py        (38 enum values)
    │   │   ├── formula_convention.py    (documented conventions)
    │   │   ├── corporate_finance_formula_service.py (facade)
    │   │   ├── eval/                   (evaluate engine + Phase 1-7)
    │   │   ├── native/                 (float kernels, 47 files)
    │   │   └── [28 sub-contexts]/
    │   ├── econometrics/
    │   ├── insight/
    │   └── service/
    ├── app/
    │   ├── customer/
    │   ├── formula/
    │   ├── insight/
    │   ├── invoice/
    │   └── sbiz/
    └── ws/
        ├── ai/
        ├── cbm/
        ├── cfo/
        ├── customer/
        ├── econometrics/
        ├── formula/
        ├── governance/
        ├── insight/
        ├── invoice/
        └── sbiz/
```

### 1.2 Formula Catalog (Current: #1–521)

```
┌─────────────────────────────────────────────────────────────────────────┐
│              FormulaCatalog — Current Bands                               │
├───────┬────────────────────────────────────────────┬────────────────────┤
│ Range │ Band                                       │ Native kernel       │
├───────┼────────────────────────────────────────────┼────────────────────┤
│   1–10│ statements                                 │ statements.py      │
│  11–30│ ratios                                     │ ratios.py          │
│  31–44 │ tvm                                        │ tvm.py             │
│  45–52 │ bond                                       │ bond.py            │
│  53–61 │ stock                                      │ stock.py           │
│  62–70 │ budgeting                                  │ budgeting.py       │
│  71–82 │ risk-core                                  │ capital.py         │
│  83–90 │ capital (cost of capital)                 │ capital.py         │
│  91–96 │ leverage                                   │ leverage.py        │
│  97–105│ working                                    │ working_capital.py │
│ 106–112│ options                                    │ options.py         │
│ 113–116│ international                              │ international.py   │
│ 117–164│ additional-core                            │ additional.py      │
│ 165–185│ cashflow                                   │ cashflow_mgmt.py   │
│ 186–205│ tax                                        │ tax.py             │
│ 206–225│ portfolio                                  │ portfolio.py       │
│ 226–245│ models (DCF, APV, Altman Z)               │ valuation.py       │
│ 246–255│ ifrs16                                     │ lease.py           │
│ 256–265│ credit (Altman Z)                         │ credit.py          │
│ 266–275│ simulation                                 │ monte_carlo.py     │
│ 276–285│ banking                                    │ banking.py         │
│ 286–295│ structured                                 │ structured.py      │
│ 296–305│ esg                                        │ esg.py             │
│ 306–338│ risk-extended                              │ risk_return.py     │
│ 339–343│ bond-extended                              │ bond.py            │
│ 344–349│ stock-extended                             │ stock.py           │
│ 350–358│ ratio-extended                             │ ratios.py          │
│ 359–363│ tvm-extended                               │ tvm.py             │
│ 364–375│ options-extended                           │ options.py         │
│ 376–384│ international-extended                      │ international.py   │
│ 385–393│ core-extended                              │ additional.py      │
│ 394–405│ leverage-extended                          │ leverage.py        │
│ 406–430│ academic                                   │ academic.py        │
│ 431–438│ frontier (efficient frontier)              │ frontier.py        │
│ 439–444│ apv-full                                   │ apv.py             │
│ 445–450│ trinomial                                  │ trinomial.py       │
│ 451–455│ quant-adv                                  │ factor.py          │
│ 456–490│ capital-structure-analysis                 │ cs_scenario.py     │
│ 491–495│ apv-scenario                               │ apv_scenario.py    │
│ 496–505│ portfolio-scenario                         │ portfolio_scenario.py│
│ 506–510│ finance-scenario                           │ scenario.py        │
│ 511–519│ statistical-diagnostics (Phase A)          │ statdiag.py        │
│ 520–521│ cbm-valuation-model (CBM Excel study)     │ cbm_valuation.py   │
└───────┴────────────────────────────────────────────┴────────────────────┘
```

---

## 2. DAMODARAN FRAMEWORK GAP ANALYSIS

### 2.1 Gap Summary

```
┌─────────────────────────────────────────────────────────────────────────┐
│                 WHAT EXISTS vs WHAT DAMODARAN PROVIDES                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  COST OF CAPITAL (#83-90, capital.py)                                  │
│  ├── CURRENT:                                                          │
│  │   ├── #83 costOfDebt = interest / marketValueDebt                  │
│  │   ├── #84 afterTaxCostOfDebt = costOfDebt × (1 - taxRate)         │
│  │   ├── #87 costOfEquityCapm = Rf + β_L × ERP (Rf = user input)     │
│  │   ├── #88 WACC = We×Ke + Wd×Kd×(1-t) + Wp×Kp                     │
│  │   ├── #89 unleveredBeta = β_L / (1 + D/E × (1-t))                 │
│  │   └── #90 leveredBeta = β_U × (1 + D/E × (1-t))                   │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── Synthetic Rating from ICR (Interest Coverage Ratio)           │
│  │   ├── Default Spread lookup (Moody's/S&P rating → spread)          │
│  │   ├── Country Risk Premium (228 countries, Jan 2026)                │
│  │   ├── Country ERP = 4.23% (mature) + Country_Premium               │
│  │   ├── Industry Beta Table (96 industries, unlevered β_U)           │
│  │   ├── Synthetic Cost of Debt = Rf + Default_Spread + Country_Spread│
│  │   └── 3 Rating Table Variants (large firm / small firm / bank)    │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (fcffginzu.xlsx "Model" sheet):                │
│  │   ├── B12: β_L (levered beta)                                      │
│  │   ├── B13: Rf (risk-free rate)                                    │
│  │   ├── B14: ERP (equity risk premium)                              │
│  │   ├── B15: Country risk premium                                     │
│  │   ├── B14/B15 merged → Ke = Rf + β_L × (ERP + CountryPremium)     │
│  │   ├── Synthetic Rating table (ICR → Moody's rating → spread)      │
│  │   ├── Kd = Rf + Default_Spread + Country_Spread                   │
│  │   ├── WACC = We×Ke + Wd×Kd×(1-t) [same formula, richer inputs]   │
│  │   ├── β_L calculation: β_U × (1 + D/E × (1-t))                    │
│  │   └── β_U from industry beta table (96 industries)                 │
│  │                                                                       │
│  └── INTEGRATION POINT: Upgrade #88 WACC kernel + new #522-530 range   │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  VALUATION MODELS (#226-245, valuation.py)                             │
│  ├── CURRENT:                                                          │
│  │   ├── enterpriseValueFromFcff (WACC × FCFF series × TV)           │
│  │   ├── twoStageDcfValue (explicit + terminal)                       │
│  │   ├── modiglianiMillerValueWithTaxes                               │
│  │   ├── hamadaReleverBeta                                            │
│  │   ├── altmanZScorePublic (#236)                                    │
│  │   └── synergyNpv (#238)                                           │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── R&D Capitalization (10-year amort, drugs; 3-year, software) │
│  │   ├── Operating Lease → Debt Equivalent (PV at Kd)                 │
│  │   ├── Adjusted EBIT: +R&D expense - R&D amortization               │
│  │   ├── Adjusted Capital: +Unamortized R&D + PV Leases              │
│  │   ├── Multi-stage FCFF (1-stage, 2-stage, 3-stage models)         │
│  │   ├── Growth from ROC × Reinvestment Rate                          │
│  │   ├── Distress Probability (Rating-based + Age-based)             │
│  │   └── Adjusted WACC with R&D/Lease adjustments                    │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (fcffginzu.xlsx, fcffsimpleginzu.xlsx):      │
│  │   ├── R&D Converter: amortize R&D over industry period             │
│  │   │   └── Amortization periods: 2y (advertising), 3y (software),  │
│  │   │       10y (drugs/patent), 10y (heavy manufacturing)          │
│  │   ├── Lease Converter: PV(Year1..Year5 + perpetuity) at Kd        │
│  │   │   └── Year 6+ treated as perpetuity: Last / Kd                │
│  │   ├── 1-year, 2-year, 5-year, 10-year FCFF sheets                │
│  │   ├── 2-stage: High Growth → Stable Growth                        │
│  │   ├── 3-stage: High Growth → Transition → Stable                  │
│  │   ├── Distress Probability:                                         │
│  │   │   ├── Rating-based: ICR → Rating → Default Probability        │
│  │   │   └── Age-based: Bureau of Labor Statistics failure rates     │
│  │   └── Adjusted inputs: EBIT_adj, Capital_adj, Debt_adj             │
│  │                                                                       │
│  └── INTEGRATION POINT: New valuation.py functions + #531-545 range    │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  OPTIONS (#106-112 + 364-375, options.py)                               │
│  ├── CURRENT:                                                          │
│  │   ├── #106 callPayoff                                              │
│  │   ├── #107 putPayoff                                               │
│  │   ├── #108 callProfit                                              │
│  │   ├── #109 putProfit                                               │
│  │   ├── #110 putCallParityResidual                                   │
│  │   ├── #111 binomialCallOneStep                                      │
│  │   ├── #364-369 extended options                                    │
│  │   └── Black-Scholes (vanilla call/put)                             │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── Expansion Option (expand.xls)                                │
│  │   ├── Delay Option (delay.xls)                                      │
│  │   ├── Abandonment Option (abandon.xls)                              │
│  │   ├── Flexibility Value (flexval.xls)                               │
│  │   ├── Equity as Call Option (equity.xls, Black-Scholes)            │
│  │   ├── Natural Resource Option (natres.xls)                          │
│  │   ├── Project as Option (project.xls)                               │
│  │   ├── Warrant Dilution Adjustment (warrant.xls)                     │
│  │   │   ├── Dilution factor = n / (n + w(1 - X/S))                  │
│  │   │   └── BS with adjusted spot price                               │
│  │   └── Dividend-adjusted delay option: q = AnnualCF / PV_Project     │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (expand.xls, delay.xls, abandon.xls, etc.):  │
│  │   ├── d1 = [ln(S/X) + (r + σ²/2)T] / (σ√T)                       │
│  │   ├── d2 = d1 - σ√T                                               │
│  │   ├── Call = S×N(d1) - Xe^(-rT)×N(d2)                            │
│  │   ├── Put = Xe^(-rT)×N(-d2) - S×N(-d1)                           │
│  │   ├── For expansion: S = PV expansion CF, X = expansion cost      │
│  │   ├── For delay: q = dividend yield = AnnualCF / PV_Project       │
│  │   ├── For abandon: X = salvage value floor                         │
│  │   └── Warrant dilution: adjust S by dilution factor               │
│  │                                                                       │
│  └── INTEGRATION POINT: Extend options.py + #546-555 range             │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  CREDIT RISK (#256-265, credit.py)                                     │
│  ├── CURRENT:                                                          │
│  │   ├── #236 altmanZScorePublic                                      │
│  │   ├── #256 altmanZScorePrivate                                     │
│  │   └── #257 altmanZScoreEmerging                                    │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── Synthetic Rating from ICR (Interest Coverage Ratio)          │
│  │   ├── ICR → Moody's/S&P rating mapping (3 table variants)         │
│  │   ├── Default Spread by rating (0.35% AAA → 12.00% D)              │
│  │   ├── 10-Year Cumulative Default Probability by rating             │
│  │   ├── Failure Probability (Rating-based)                           │
│  │   └── Failure Probability (Age-based, Bureau of Labor Stats)     │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (ratings.xls):                                 │
│  │   ├── Table 1: Large/Medium Firms (ICR thresholds)                 │
│  │   ├── Table 2: Smaller/Higher-Risk Firms (higher ICR thresholds)   │
│  │   ├── Table 3: Financial Service Firms (Tier 1 ratio)              │
│  │   ├── Rating → Default Spread lookup                               │
│  │   └── Default probability tables (Moody's historical data)        │
│  │                                                                       │
│  └── INTEGRATION POINT: Extend credit.py + new ratings submodule      │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  BETA MANAGEMENT                                                        │
│  ├── CURRENT:                                                          │
│  │   ├── #89 unleveredBeta                                            │
│  │   └── #90 leveredBeta                                              │
│  │   Formula: β_U = β_L / (1 + D/E × (1-t))                          │
│  │            β_L = β_U × (1 + D/E × (1-t))                          │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── Industry Beta Table (96 industries, Jan 2026)                 │
│  │   ├── Industry β_U, β_L, D/E, Tax Rate, Pre-tax Kd, Credit Rating  │
│  │   ├── Comparable company β_U extraction                             │
│  │   └── β_L calculation at company-specific D/E                     │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (fcffginzu.xlsx "US Industry Averages"):      │
│  │   ├── 96 industry β_U values (pre-computed, Jan 2026)              │
│  │   ├── Use industry β_U as starting point                           │
│  │   ├── Adjust for company-specific factors                           │
│  │   └── Relever at company D/E                                       │
│  │                                                                       │
│  └── INTEGRATION POINT: New beta submodule in capital/ + #560-565     │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  COUNTRY / ERP                                                          │
│  ├── CURRENT:                                                          │
│  │   ├── ERP treated as single user input (no country-specific)       │
│  │   └── Ke = Rf + β × ERP                                            │
│  │                                                                       │
│  │   ⚠️ MISSING in current:                                             │
│  │   ├── Country ERP Table (228 countries, Jan 2026)                   │
│  │   ├── Default Spread by country (CDS or bond yield)                 │
│  │   ├── Country Risk Premium = Spread × (β_U / 0.55)                  │
│  │   ├── Total ERP = 4.23% (mature) + Country_Premium                 │
│  │   ├── Currency column for each country                              │
│  │   └── Mature market base: 4.23% (US, UK, Germany, Japan, etc.)    │
│  │                                                                       │
│  ├── DAMODARAN PROVIDES (fcffginzu.xlsx "Country ERP"):                │
│  │   ├── Country Name, Moody's Rating, Default Spread                 │
│  │   ├── Adjusted Default Spread (capped/floored)                       │
│  │   ├── Country Risk Premium = Spread × (β_U / 0.55)                 │
│  │   ├── Total ERP = 4.23% + Country Premium                         │
│  │   └── Updated: January 2026                                         │
│  │                                                                       │
│  └── INTEGRATION POINT: New erp submodule + #570-575                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Formula Collision Analysis

```
┌─────────────────────────────────────────────────────────────────────────┐
│              POTENTIAL FORMULA ID COLLISIONS                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  WACC (#88)                                                            │
│  ├── CURRENT: wacc(weightDebt, costDebt, taxRate, weightPreferred,    │
│  │            costPreferred, weightEquity, costEquity)                 │
│  │                                                                       │
│  ├── DAMODARAN WACC (same formula, richer inputs):                     │
│  │   ├── Ke = Rf + β_L × (ERP + CountryPremium)  ← richer ERP        │
│  │   ├── Kd = Rf + DefaultSpread + CountrySpread   ← synthetic rating   │
│  │   └── WACC = We×Ke + Wd×Kd×(1-t)               ← same structure   │
│  │                                                                       │
│  ├── RESOLUTION: Keep #88 as-is, create #522 WACC_FCFF that uses      │
│  │   Damodaran inputs (Rf, ERP, β_U, ICR → Rating → Kd)              │
│  │                                                                       │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  UNLEVERED/RELEVERED BETA (#89, #90)                                   │
│  ├── CURRENT: Same Hamada formula as Damodaran                         │
│  │   Formula: β_U = β_L / (1 + D/E × (1-t))                          │
│  │            β_L = β_U × (1 + D/E × (1-t))                          │
│  │                                                                       │
│  ├── DAMODARAN: Same formula, but β_U comes from industry table       │
│  │                                                                       │
│  ├── RESOLUTION: Keep #89/#90 as-is. Add #561 INDUSTRY_BETA_LOOKUP   │
│  │   that returns β_U from 96-industry table. #89/#90 already call     │
│  │   the right formula; just need data input upgrade.                  │
│  │                                                                       │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  SYNTHETIC RATING — NO COLLISION                                        │
│  ├── Current: No synthetic rating formula exists                         │
│  ├── Damodaran: ICR → Rating → Spread (3 table variants)              │
│  ├── Add: #523 SYNTHETIC_RATING(ICR, firm_type) → rating + spread    │
│  │                                                                       │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  BLACK-SCHOLES (#364+) — PARTIAL OVERLAP                               │
│  ├── Current: options.py has BS for vanilla call/put                   │
│  ├── Damodaran: Same BS, but also expand/delay/abandon/warrant        │
│  ├── RESOLUTION: Current BS is fine. Add #546-#555 for real options    │
│  │   that use BS as base but with different S/X/div interpretations  │
│  │                                                                       │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  EVA (#121) — NO COLLISION                                             │
│  ├── Current: #121 economicProfit = NOPAT - WACC × Capital             │
│  ├── Damodaran: Same EVA concept in fcffeva.xls                       │
│  ├── RESOLUTION: Keep #121. Add #532 EVA_DAMODARAN with               │
│  │   Damodaran WACC inputs (synthetic rating Kd)                      │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. INTEGRATION ARCHITECTURE PROPOSAL

### 3.1 Option A: Extension (Non-Breaking)

```
STRATEGY: Add new formula IDs without touching existing #1-521

┌─────────────────────────────────────────────────────────────────────────┐
│              EXTENSION RANGES — DAMODARAN                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  #522-530  │  DAMODARAN_WACC                                           │
│             │  ├── #522 WACC_FCFF (full Damodaran inputs)             │
│             │  ├── #523 SYNTHETIC_RATING (ICR → rating + spread)     │
│             │  ├── #524 COUNTRY_ERP (country → ERP)                    │
│             │  ├── #525 INDUSTRY_BETA (industry → β_U)               │
│             │  ├── #526 Kd_SYNTHETIC (Rf + spread + country)          │
│             │  ├── #527 Ke_COUNTRY (Rf + β_L × (ERP + CRP))           │
│             │  ├── #528 WACC_MULTI_STAGE (time-varying WACC)           │
│             │  └── #529-530 reserved                                   │
│                                                                          │
│  #531-545  │  DAMODARAN_VALUATION                                       │
│             │  ├── #531 FCFF_1STAGE (single-stage DCF)                │
│             │  ├── #532 FCFF_2STAGE (2-stage: growth + stable)        │
│             │  ├── #533 FCFF_3STAGE (3-stage: high + trans + stable)  │
│             │  ├── #534 RD_CAPITALIZE (R&D → amortized capital)      │
│             │  ├── #535 LEASE_CONVERT (PV of leases → debt equivalent)│
│             │  ├── #536 ADJUSTED_FCFF (with R&D + lease adjustments)  │
│             │  ├── #537 TERMINAL_VALUE_GORDON (FCFF / (WACC-g))       │
│             │  ├── #538 TERMINAL_VALUE_MULTIPLE (EBITDA × exit multiple)│
│             │  ├── #539 GROWTH_FROM_ROC (g = ROC × reinvestment)     │
│             │  ├── #540 EQUITY_VALUE (EV - Net Debt)                  │
│             │  ├── #541 VALUE_PER_SHARE (Equity / Shares)             │
│             │  ├── #542 DISTRESS_PROB_RATING (rating-based failure)   │
│             │  ├── #543 DISTRESS_PROB_AGE (age-based failure)         │
│             │  ├── #544 ADJUSTED_WACC (with R&D/Lease in capital)    │
│             │  └── #545 reserved                                       │
│                                                                          │
│  #546-555  │  DAMODARAN_OPTIONS                                         │
│             │  ├── #546 BS_D1 (d1 calculation for BS)                 │
│             │  ├── #547 BS_D2 (d2 calculation)                        │
│             │  ├── #548 BS_CALL (Black-Scholes call)                  │
│             │  ├── #549 BS_PUT (Black-Scholes put)                    │
│             │  ├── #550 EXPAND_OPTION (expansion option value)        │
│             │  ├── #551 DELAY_OPTION (delay with dividend yield)      │
│             │  ├── #552 ABANDON_OPTION (abandonment put value)         │
│             │  ├── #553 WARRANT_DILUTION (dilution factor)            │
│             │  ├── #554 TOTAL_OPTION_VALUE (sum of real options)      │
│             │  └── #555 reserved                                       │
│                                                                          │
│  #556-565  │  DAMODARAN_RISK                                            │
│             │  ├── #556 ICR (Interest Coverage Ratio)                 │
│             │  ├── #557 DEFAULT_SPREAD (rating → spread)              │
│             │  ├── #558 PROB_DEFAULT_1Y (1-year default probability) │
│             │  ├── #559 PROB_DEFAULT_10Y (10-year default probability)│
│             │  ├── #560 LEVERED_BETA_FROM_INDUSTRY (β_U × (1+D/E(1-t)))│
│             │  ├── #561 INDUSTRY_BETA_TABLE (96 industries lookup)    │
│             │  ├── #562 COUNTRY_BETA_ADJUST (σ_country × β/0.55)     │
│             │  ├── #563 HAMLADA_UNLEVER (same as #89 but explicit)   │
│             │  ├── #564 HAMLADA_RELEVER (same as #90 but explicit)   │
│             │  └── #565 reserved                                       │
│                                                                          │
│  #570-575  │  DAMODARAN_MACRO                                           │
│             │  ├── #570 COUNTRY_ERP_TABLE (228 countries lookup)      │
│             │  ├── #571 COUNTRY_PREMIUM (spread × β/0.55)            │
│             │  ├── #572 TOTAL_ERP (base + country premium)           │
│             │  ├── #573 RISK_FREE_RATE (user or table)                │
│             │  └── #574-575 reserved                                   │
│                                                                          │
│  #580-590  │  DAMODARAN_EVA                                             │
│             │  ├── #580 NOPAT (EBIT × (1-t))                        │
│             │  ├── #581 INVESTED_CAPITAL (Debt + Equity - Cash)       │
│             │  ├── #582 EVA (NOPAT - WACC × IC)                     │
│             │  ├── #583 ROC (NOPAT / Capital)                        │
│             │  ├── #584 CAPITAL_SPREAD (ROC - WACC)                  │
│             │  ├── #585 PV_EVA (sum of discounted EVA)               │
│             │  ├── #586 MVA (Market Value Added)                     │
│             │  └── #587-590 reserved                                   │
│                                                                          │
│  #591-600  │  DAMODARAN_CREDIT                                          │
│             │  ├── #591 RATING_LARGE_FIRM (ICR → rating, table 1)    │
│             │  ├── #592 RATING_SMALL_FIRM (ICR → rating, table 2)    │
│             │  ├── #593 RATING_BANK (Tier1 → rating, table 3)        │
│             │  ├── #594 DEFAULT_SPREAD_TABLE (rating → spread)       │
│             │  ├── #595 PD_10Y (rating → 10Y cumulative default)     │
│             │  ├── #596 FAILURE_PROB_BLEND (rating + age blend)      │
│             │  └── #597-600 reserved                                   │
│                                                                          │
│  #610-620  │  DAMODARAN_LBO                                             │
│             │  ├── #610 LBO_IRR ((Exit/Entry)^(1/n) - 1)            │
│             │  ├── #611 LBO_MOIC (Exit / Entry)                      │
│             │  ├── #612 SYNERGY_NPV (PV synergies - premium)         │
│             │  └── #613-620 reserved                                   │
│                                                                          │
│  NEW FormulaModule enum values:                                         │
│  ├── DAMODARAN_WACC = auto()                                          │
│  ├── DAMODARAN_VALUATION = auto()                                      │
│  ├── DAMODARAN_OPTIONS = auto()                                        │
│  ├── DAMODARAN_RISK = auto()                                           │
│  ├── DAMODARAN_MACRO = auto()                                          │
│  ├── DAMODARAN_EVA = auto()                                            │
│  └── DAMODARAN_CREDIT = auto()                                         │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Option B: New Bounded Context

```
STRATEGY: Create a new `dcf` (Discounted Cash Flow) bounded context

┌─────────────────────────────────────────────────────────────────────────┐
│              NEW BOUNDED CONTEXT: dcf (DCF Valuation)                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  fn.ctx/dcf/                                                          │
│  ├── dom/                                                              │
│  │   ├── wacc/                    # WACC with Damodaran inputs        │
│  │   │   ├── beta.py             # Unlever/relever with industry table│
│  │   │   ├── rating.py           # Synthetic rating from ICR         │
│  │   │   ├── erp.py              # Country ERP lookup                 │
│  │   │   ├── cost_of_equity.py   # Ke = Rf + β × (ERP + CRP)         │
│  │   │   ├── cost_of_debt.py     # Kd = Rf + spread + country        │
│  │   │   └── wacc.py             # Full WACC calculation              │
│  │   │                                                               │
│  │   ├── valuation/              # DCF/FCFF/FCFE models              │
│  │   │   ├── fcff.py            # Free Cash Flow to Firm             │
│  │   │   ├── fcfe.py            # Free Cash Flow to Equity           │
│  │   │   ├── ddm.py             # Dividend Discount Model            │
│  │   │   ├── eva.py             # Economic Value Added               │
│  │   │   ├── terminal.py        # Gordon Growth / Exit Multiple      │
│  │   │   ├── rd_adjust.py       # R&D capitalization                │
│  │   │   └── lease_adjust.py    # Operating lease → debt            │
│  │   │                                                               │
│  │   ├── options/                # Real options (Black-Scholes)      │
│  │   │   ├── black_scholes.py   # d1, d2, call, put                │
│  │   │   ├── expand.py          # Expansion option                   │
│  │   │   ├── delay.py           # Delay option                       │
│  │   │   ├── abandon.py        # Abandonment option                  │
│  │   │   ├── warrant.py         # Warrant dilution                   │
│  │   │   └── aggregate.py       # Total option value                 │
│  │   │                                                               │
│  │   ├── risk/                   # Risk metrics & tables            │
│  │   │   ├── industry_beta.py   # 96-industry beta table            │
│  │   │   ├── country_erp.py     # 228-country ERP table             │
│  │   │   ├── rating_table.py    # ICR → rating → spread (3 variants)│
│  │   │   └── default_prob.py    # Default probability by rating     │
│  │   │                                                               │
│  │   └── lbo/                    # LBO & M&A                        │
│  │       ├── lboval.py          # LBO valuation                     │
│  │       └── synergy.py         # Synergy valuation                  │
│  │                                                               │
│  ├── app/                                                              │
│  │   ├── dcf_modeler/           # Full DCF model orchestrator       │
│  │   └── scenario_engine/       # Multi-scenario WACC/valuation     │
│  │                                                               │
│  ├── ws/                                                               │
│  │   └── dcf/                    # Web service endpoints           │
│  │                                                               │
│  └── infra/                                                           │
│      ├── table_loader/          # Load Damodaran reference tables   │
│      └── excel_importer/        # Import from Damodaran Excel      │
│                                                                          │
│  ADVANTAGES:                                                            │
│  ├── Clean separation from existing `func` context                     │
│  ├── Can evolve independently without affecting #1-521                │
│  ├── Natural home for enterprise-level valuation (not just formulas)  │
│  ├── Can integrate with existing formula service via facade            │
│  │   └── e.g., func.formula.evaluate(#522) → calls dcf.wacc.calculate()│
│  └── Better reflects Damodaran's "framework" nature                   │
│                                                                          │
│  DISADVANTAGES:                                                         │
│  ├── More work upfront (new context vs. new formulas)                  │
│  ├── Cross-context communication overhead                              │
│  └── Need to decide how much to expose via func.formula facade        │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.3 Option C: Hybrid (Recommended)

```
STRATEGY: Option A (Extension) + Option B (New subdomain in func)

┌─────────────────────────────────────────────────────────────────────────┐
│              HYBRID APPROACH — RECOMMENDED                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  PHASE 1: Extend FormulaCatalog (#522-620)                              │
│  ├── Add new formula IDs in existing `func/dom/formula` context        │
│  ├── Create new native/ submodules:                                     │
│  │   ├── damodaran_wacc.py     (#522-530)                             │
│  │   ├── damodaran_valuation.py (#531-545)                             │
│  │   ├── damodaran_options.py  (#546-555)                             │
│  │   ├── damodaran_risk.py     (#556-565)                             │
│  │   ├── damodaran_macro.py    (#570-575)                             │
│  │   ├── damodaran_eva.py      (#580-590)                             │
│  │   ├── damodaran_credit.py   (#591-600)                             │
│  │   └── damodaran_lbo.py      (#610-620)                             │
│  ├── Add reference data modules:                                        │
│  │   ├── damodaran_tables/     # Jan 2026 data                        │
│  │   │   ├── country_erp.py    # 228 countries                        │
│  │   │   ├── industry_beta.py  # 96 industries                        │
│  │   │   ├── rating_table.py   # 3 ICR → rating variants             │
│  │   │   ├── default_prob.py   # Moody's default probabilities        │
│  │   │   └── rd_amort.py       # R&D amortization periods            │
│  │   └── damodaran_excel.py    # Excel import utilities               │
│  └── Add FormulaModule enum values                                      │
│                                                                          │
│  PHASE 2: Create High-Level Orchestration Service                       │
│  ├── func.dom.service.dcf_orchestrator (new file)                     │
│  │   ├── WACCCalculationService                                        │
│  │   ├── ValuationModelService (FCFF/FCFE/DDM)                        │
│  │   ├── RealOptionsService                                           │
│  │   ├── CreditRiskService                                            │
│  │   └── LBOService                                                   │
│  └── Coordinates multiple formula IDs into complete models           │
│                                                                          │
│  PHASE 3: Create DamodaranReferenceDataService                         │
│  ├── func.dom.service.damodaran_reference                             │
│  │   ├── CountryERPService (get ERP for country)                       │
│  │   ├── IndustryBetaService (get β_U for industry)                   │
│  │   ├── RatingService (get rating + spread from ICR)                 │
│  │   └── TableRefreshService (update Jan 2026 data)                   │
│  └── Singleton-like service that loads/manages Damodaran tables       │
│                                                                          │
│  WHY HYBRID:                                                            │
│  ├── Preserves existing #1-521 (no breaking changes)                   │
│  ├── Consistent with how #511-521 were added (statdiag, cbm)          │
│  ├── Formulas stay as pure functions (no framework coupling)           │
│  ├── High-level services handle cross-formula orchestration           │
│  └── Can be refactored to separate context later if needed             │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 4. DETAILED INTEGRATION POINTS

### 4.1 WACC Integration

```
┌─────────────────────────────────────────────────────────────────────────┐
│              WACC — DAMODARAN vs CURRENT                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  CURRENT (native/capital.py, #88):                                     │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ def wacc(weightDebt, costDebt, taxRate,                         │   │
│  │          weightPreferred, costPreferred,                         │   │
│  │          weightEquity, costEquity):                             │   │
│  │     return (weightDebt * costDebt * (1 - taxRate)               │   │
│  │             + weightPreferred * costPreferred                    │   │
│  │             + weightEquity * costEquity)                         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  PROBLEM: costOfDebt and costOfEquity are raw user inputs.             │
│           No mechanism to derive them from market/company data.         │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  DAMODARAN (fcffginzu.xlsx "Model" sheet):                             │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ STEP 1: Get β_U from industry table (96 industries)            │   │
│  │         β_U = industry_beta_table[industry]                      │   │
│  │                                                                       │
│  │ STEP 2: Calculate β_L using Hamada equation                     │   │
│  │         D/E = B12 / (1 + R14)   # levered beta / (1+tax)       │   │
│  │         β_L = β_U × (1 + D/E × (1 - taxRate))                 │   │
│  │                                                                       │
│  │ STEP 3: Calculate ICR → Synthetic Rating → Kd                   │   │
│  │         ICR = EBIT / Interest Expense                            │   │
│  │         Rating = synthetic_rating_table(ICR, firm_type)          │   │
│  │         Spread = rating_spread_table[Rating]                    │   │
│  │         Kd = Rf + Spread + Country_Spread                       │   │
│  │                                                                       │
│  │ STEP 4: Get Country ERP                                          │   │
│  │         CountryERP = erp_table[country]  # 228 countries        │   │
│  │         Ke = Rf + β_L × (ERP + CountryPremium)                 │   │
│  │         where CountryPremium = Spread × (β_U / 0.55)           │   │
│  │                                                                       │
│  │ STEP 5: Calculate WACC                                           │   │
│  │         We = MV_E / (MV_E + MV_D)                                │   │
│  │         Wd = MV_D / (MV_E + MV_D)                                │   │
│  │         WACC = We × Ke + Wd × Kd × (1 - t)                    │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  INTEGRATION: Add #522 WACC_DAMODARAN inputs:                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ def wacc_damodaran(                                              │   │
│  │     industry_code: str,     # e.g., "Software", "Airline"        │   │
│  │     country_code: str,       # e.g., "USA", "VNM"               │   │
│  │     beta_levered: float,    # Override if not using industry   │   │
│  │     debt: float,            # Market value of debt              │   │
│  │     equity: float,          # Market value of equity            │   │
│  │     ebit: float,            # For ICR calculation              │   │
│  │     interest: float,        # For ICR calculation             │   │
│  │     tax_rate: float,        # Marginal tax rate                │   │
│  │     rf: float,              # Risk-free rate (or from table)   │   │
│  │     firm_type: str = "large" # large | small | bank             │   │
│  │ ) -> dict:  # returns {wacc, ke, kd, beta_l, beta_u, rating}   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Valuation Integration

```
┌─────────────────────────────────────────────────────────────────────────┐
│              VALUATION — DAMODARAN vs CURRENT                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  CURRENT (native/valuation.py):                                        │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ def twoStageDcfValue(discountRate, explicitFlows,                │   │
│  │                      terminalFcff, perpetualGrowth):           │   │
│  │     tv = terminalFcff / (discountRate - perpetualGrowth)        │   │
│  │     return enterpriseValueFromFcff(discountRate,                 │   │
│  │                                    explicitFlows, tv)           │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  DAMODARAN (fcffginzu.xlsx) — Full Model:                              │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ STEP 1: Adjust EBIT for R&D                                     │   │
│  │     R&D_amort = Σ(R&D_expense_t / amort_period[industry])      │   │
│  │     EBIT_adj = EBIT + R&D_expense - R&D_amortization           │   │
│  │                                                                       │
│  │ STEP 2: Adjust Capital for R&D + Leases                          │   │
│  │     R&D_capital = Σ(unamortized R&D)                           │   │
│  │     Lease_Debt = PV(lease_commitments) at Kd                    │   │
│  │     Capital_adj = Debt + Equity - Cash + R&D_capital + Lease_Debt│   │
│  │                                                                       │
│  │ STEP 3: Calculate FCFF                                           │   │
│  │     NOPAT = EBIT_adj × (1 - taxRate)                             │   │
│  │     FCFF = NOPAT + D&A - CapEx - ΔWorkingCapital                  │   │
│  │     (R&D already accounted via EBIT_adj)                         │   │
│  │                                                                       │
│  │ STEP 4: Calculate WACC with adjusted inputs                      │   │
│  │     (from #522 WACC_DAMODARAN above)                             │   │
│  │                                                                       │
│  │ STEP 5: Calculate Terminal Value                                 │   │
│  │     Method A: TV = FCFF_stable / (WACC - g)  [Gordon]           │   │
│  │     Method B: TV = EBITDA × exit_multiple   [Multiples]         │   │
│  │     Constraint: WACC > g                                        │   │
│  │                                                                       │
│  │ STEP 6: Calculate Enterprise Value                               │   │
│  │     EV = Σ(PV_FCFF_t) + PV(TV)                                  │   │
│  │                                                                       │
│  │ STEP 7: Calculate Equity Value                                   │   │
│  │     Equity = EV - Net Debt                                       │   │
│  │     where Net Debt = Total Debt - Cash - Short-term Investments  │   │
│  │                                                                       │
│  │ STEP 8: Add Option Value (Black-Scholes)                         │   │
│  │     Total Value = DCF Value + Σ(Real Options)                     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  INTEGRATION: Add #531-545 for Damodaran valuation:                     │
│  ├── #534 rd_capitalize(rd_expenses, industry) → {ebit_adj, capital_adj}│
│  ├── #535 lease_convert(lease_payments, kd) → debt_equivalent         │
│  ├── #536 adjusted_fcff(nopat, da, capex, wc, rd_adj, lease_adj)      │
│  ├── #537 terminal_value_gordon(fcff, wacc, g)                        │
│  ├── #538 terminal_value_multiple(ebitda, multiple)                   │
│  ├── #539 growth_from_roc(roc, reinvestment_rate)                     │
│  ├── #540 equity_value(ev, debt, cash)                                │
│  ├── #541 value_per_share(equity, shares)                             │
│  ├── #542 distress_prob_rating(rating) → probability of failure       │
│  └── #543 distress_prob_age(company_age) → probability of failure    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Options Integration

```
┌─────────────────────────────────────────────────────────────────────────┐
│              REAL OPTIONS — DAMODARAN vs CURRENT                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  CURRENT (native/options.py):                                          │
│  ├── #106-109: Payoff and profit (no pricing)                          │
│  ├── #111: binomialCallOneStep                                          │
│  └── Black-Scholes: vanilla call/put only                              │
│                                                                          │
│  DAMODARAN — 4 Real Option Types:                                       │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 1. EXPANSION OPTION (expand.xls)                                 │   │
│  │     When: Company can expand operations at cost X               │   │
│  │     Value of expansion = PV(additional CF) - Cost               │   │
│  │     Call = BS(S=PV_expansion_CF, X=expansion_cost, ...)        │   │
│  │     Use when: Multi-stage growth, new markets, R&D pipeline     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 2. DELAY OPTION (delay.xls)                                     │   │
│  │     When: Company can wait before investing                     │   │
│  │     Cost of waiting = lost cash flows during delay              │   │
│  │     Dividend yield q = Annual CF / PV_Project                   │   │
│  │     BS with continuous dividend: S×e^(-qT) adjusted            │   │
│  │     Call = BS_dividend(S, X, T, σ, r, q)                       │   │
│  │     Use when: Uncertainty about project economics              │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 3. ABANDONMENT OPTION (abandon.xls)                             │   │
│  │     When: Company can abandon if project underperforms           │   │
│  │     Put = BS_put(S=PV_continuation, X=salvage_value, ...)      │   │
│  │     Value = max(Continuation - Abandon, 0)                      │   │
│  │     Use when: Capital-intensive projects, R&D                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 4. FLEXIBILITY VALUE (flexval.xls)                              │   │
│  │     When: Multiple operating decisions available                 │   │
│  │     Options on: scaling up/down, switching inputs/outputs       │   │
│  │     Generalization of expand/delay/abandon                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ WARRANT DILUTION (warrant.xls)                                  │   │
│  │     When: Company has warrants outstanding                      │   │
│  │     Dilution factor = n / (n + w × (1 - X/S))                 │   │
│  │     Adjusted S = S × dilution_factor                             │   │
│  │     Value warrants with adjusted stock price                    │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  INTEGRATION: Add #546-555 for real options:                           │
│  ├── #546 bs_d1(spot, strike, rate, vol, time, div=0) → d1          │
│  ├── #547 bs_d2(d1, vol, time) → d2                                 │
│  ├── #548 bs_call(spot, strike, rate, vol, time, div=0) → value     │
│  ├── #549 bs_put(spot, strike, rate, vol, time) → value             │
│  ├── #550 expand_option(pv_expansion_cf, cost, ...) → value        │
│  ├── #551 delay_option(pv_project, cost, annual_cf, ...) → value  │
│  ├── #552 abandon_option(pv_continuation, salvage, ...) → value     │
│  ├── #553 warrant_dilution(n_shares, n_warrants, strike, price)   │
│  └── #554 total_option_value(sum of all real options)              │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Credit Risk Integration

```
┌─────────────────────────────────────────────────────────────────────────┐
│              CREDIT RISK — DAMODARAN vs CURRENT                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  CURRENT (native/credit.py):                                           │
│  ├── #236 altmanZScorePublic                                           │
│  ├── #256 altmanZScorePrivate                                          │
│  └── #257 altmanZScoreEmerging                                         │
│                                                                          │
│  DAMODARAN — Synthetic Rating + Default Spread:                        │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ SYNTHETIC RATING from ICR (3 Table Variants)                    │   │
│  │                                                                       │
│  │ Table 1: Large/Medium Manufacturing Firms                       │   │
│  │   ICR 8.5+   → Aaa (AAA) → 0.35% spread                         │   │
│  │   ICR 6.5-8.5 → Aa2 (AA) → 0.50% spread                         │   │
│  │   ICR 5.5-6.5 → A1 (A+) → 0.80% spread                          │   │
│  │   ... (13 bands total)                                          │   │
│  │   ICR <0.2  → C (D) → 12.00% spread                            │   │
│  │                                                                       │
│  │ Table 2: Smaller/Higher-Risk Firms (higher ICR thresholds)       │   │
│  │   Same rating names, higher ICR needed for same rating            │   │
│  │   e.g., Aaa requires ICR 12.0+ instead of 8.5+                  │   │
│  │                                                                       │
│  │ Table 3: Financial Service Firms                                   │   │
│  │   Uses Tier 1 Capital Ratio instead of ICR                       │   │
│  │   Tier 1 15%+ → Aaa, Tier 1 <1% → C                             │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ DEFAULT PROBABILITY by Rating (Moody's Historical)               │   │
│  │   Rating │ 1-Year  │ 5-Year   │ 10-Year  │                     │   │
│  │   AAA    │ 0.00%   │ 0.04%   │ 0.07%   │                      │   │
│  │   AA     │ 0.00%   │ 0.10%   │ 0.22%   │                      │   │
│  │   A      │ 0.05%   │ 0.40%   │ 0.79%   │                      │   │
│  │   BBB    │ 0.18%   │ 1.17%   │ 2.32%   │                      │   │
│  │   BB     │ 0.47%   │ 3.47%   │ 6.73%   │                      │   │
│  │   B      │ 1.08%   │ 7.77%   │ 14.05%  │                      │   │
│  │   CCC    │ 5.44%   │ 22.09%  │ 34.67%  │                      │   │
│  │   D      │ 100%    │ 100%    │ 100%    │                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ FAILURE PROBABILITY (2 Approaches)                              │   │
│  │                                                                       │
│  │ Approach 1: Bond Rating Based                                    │   │
│  │     ICR → Rating → 10-Year Default Probability                   │   │
│  │     Use for: Established companies with debt ratings             │   │
│  │                                                                       │   │
│  │ Approach 2: Corporate Age Based                                  │   │
│  │     Company age → Bureau of Labor Statistics failure rates        │   │
│  │     Young companies have highest failure probability             │   │
│  │     Use for: Startups, young companies                          │   │
│  │                                                                       │   │
│  │ Synthesis:                                                       │   │
│  │     Blend both approaches for mature companies with concerns      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  INTEGRATION: Add #591-600 for Damodaran credit:                       │
│  ├── #591 rating_large_firm(icr) → {rating, spread}                   │
│  ├── #592 rating_small_firm(icr) → {rating, spread}                   │
│  ├── #593 rating_bank(tier1_ratio) → {rating, spread}                 │
│  ├── #594 default_spread_table(rating) → spread                       │
│  ├── #595 pd_10y(rating) → cumulative_default_probability            │
│  └── #596 failure_prob_blend(icr, company_age) → blended_prob         │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. REFERENCE DATA INTEGRATION

### 5.1 Damodaran Tables — What to Load

```
┌─────────────────────────────────────────────────────────────────────────┐
│              REFERENCE DATA TABLES — DAMODARAN                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ TABLE: Country ERP (228 countries, January 2026)                   │   │
│  │     File: fcffginzu.xlsx "Country ERP" sheet                    │   │
│  │     Columns: Country, Moody's Rating, Default Spread,            │   │
│  │              Country Premium, Total ERP, Currency                 │   │
│  │     Key: 4.23% base (mature) + Country Premium                  │   │
│  │     Source: pages.stern.nyu.edu/adamodar (Jan 2026 update)       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ TABLE: Industry Beta (96 industries, January 2026)               │   │
│  │     File: fcffginzu.xlsx "US Industry Averages" sheet            │   │
│  │     Columns: Industry #, Name, # Firms, β_U, β_L, D/E,          │   │
│  │              Tax Rate, Pre-tax Kd, Credit Rating                 │   │
│  │     Key: β_U is unlevered (use for re-levering)                 │   │
│  │     Source: pages.stern.nyu.edu/adamodar (Jan 2026 update)       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ TABLE: Synthetic Rating (ICR → Rating, 3 variants)              │   │
│  │     File: fcffginzu.xlsx "Synthetic Rating" sheet               │   │
│  │     Variants:                                                     │   │
│  │     ├── Large/Medium: 13 bands (ICR=8.5+ → ICR<0.2)            │   │
│  │     ├── Small/High-Risk: Same 13 ratings, higher ICR thresholds │   │
│  │     └── Financial Firms: 10 bands using Tier 1 ratio             │   │
│  │     Output: Moody's rating, S&P equivalent, Default Spread       │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ TABLE: Default Probability by Rating                             │   │
│  │     Source: Moody's/S&P historical default data                 │   │
│  │     Columns: Rating, 1-Year, 3-Year, 5-Year, 10-Year           │   │
│  │     Usage: Failure probability in valuation discount            │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ TABLE: R&D Amortization Periods                                 │   │
│  │     Source: fcffginzu.xlsx "R&D Converter" sheet                  │   │
│  │     Periods:                                                     │   │
│  │     ├── Advertising: 2 years                                    │   │
│  │     ├── Tech Services / Software: 3 years                       │   │
│  │     ├── Drugs with Patent: 10 years                             │   │
│  │     ├── Drugs without Patent: 3 years                           │   │
│  │     ├── Heavy Manufacturing: 10 years                           │   │
│  │     ├── Research/Consulting: 3 years                            │   │
│  │     └── Consumer Goods: 5 years                                 │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Data Loading Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│              REFERENCE DATA SERVICE — ARCHITECTURE                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ func.dom.service.damodaran_reference                             │  │
│  │ class DamodaranReferenceDataService:                            │  │
│  │     """Singleton service for Damodaran reference tables."""     │  │
│  │                                                                  │  │
│  │     def __init__(self, refresh: bool = False):                │  │
│  │         self._country_erp = self._load_country_erp(refresh)    │  │
│  │         self._industry_beta = self._load_industry_beta(refresh) │  │
│  │         self._rating_tables = self._load_rating_tables(refresh)│  │
│  │         self._rd_amort = self._load_rd_amortization(refresh)   │  │
│  │         self._default_prob = self._load_default_prob(refresh)  │  │
│  │                                                                  │  │
│  │     def get_erp(self, country: str) -> float:                   │  │
│  │         """Get total ERP for country (4.23% + premium)."""      │  │
│  │                                                                  │  │
│  │     def get_industry_beta(self, industry: str) -> float:        │  │
│  │         """Get unlevered beta for industry."""                   │  │
│  │                                                                  │  │
│  │     def get_rating(self, icr: float, firm_type: str) -> dict: │  │
│  │         """Get rating + spread from ICR."""                       │  │
│  │                                                                  │  │
│  │     def get_default_prob(self, rating: str) -> dict:           │  │
│  │         """Get default probabilities by rating."""               │  │
│  │                                                                  │  │
│  │     def refresh(self):                                          │  │
│  │         """Reload data from Damodaran (Jan 2026)."""             │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  DATA SOURCES (in priority order):                                      │
│  1. Bundle with app (freeze Jan 2026 data)                             │
│  2. Local cache file (updated quarterly)                               │
│  3. Damodaran website API scrape (on-demand)                           │
│  4. Damodaran Excel download (manual refresh)                          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. IMPLEMENTATION PRIORITY

### 6.1 Priority Matrix

```
┌─────────────────────────────────────────────────────────────────────────┐
│              IMPLEMENTATION PRIORITY                                    │
├────────┬──────────┬───────────────────────────────────────────────────┤
│ Priority │ #Range   │ What's in it                                     │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P0      │ #522-530 │ WACC with Damodaran inputs                       │
│         │          │ (Synthetic Rating, Country ERP, Industry Beta)   │
│         │          │ WHY: Blocks everything else downstream           │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P1      │ #531-545 │ Damodaran Valuation (FCFF multi-stage)            │
│         │          │ (FCFF, R&D, Leases, Terminal Value, Equity)       │
│         │          │ WHY: Core DCF model for company valuation         │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P2      │ #546-555 │ Real Options (expand, delay, abandon, warrant)    │
│         │          │ WHY: Complete valuation with optionality         │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P3      │ #556-575 │ Beta + ERP + Country Risk                         │
│         │          │ (Industry table, Country table, Rating tables)    │
│         │          │ WHY: Input data for WACC                         │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P4      │ #580-590 │ EVA + LBO                                        │
│         │          │ WHY: Additional valuation methods                │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P5      │ #591-600 │ Credit Risk (rating, default probability)         │
│         │          │ WHY: Failure probability in valuation            │
├────────┼──────────┼───────────────────────────────────────────────────┤
│ P6      │ #610-620 │ LBO + Synergy M&A                               │
│         │          │ WHY: Advanced M&A valuation                      │
└────────┴──────────┴───────────────────────────────────────────────────┘
```

### 6.2 Dependecy Graph

```
┌─────────────────────────────────────────────────────────────────────────┐
│              IMPLEMENTATION DEPENDENCY GRAPH                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                           REFERENCE DATA                         │   │
│  │    (Country ERP, Industry Beta, Rating Tables, R&D Periods)      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                    ┌───────────────┼───────────────┐                   │
│                    ▼               ▼               ▼                   │
│  ┌─────────────────────┐ ┌─────────────────┐ ┌─────────────────┐      │
│  │ P3: #556-575        │ │ P0: #522-530   │ │ P5: #591-600   │      │
│  │ BETA + ERP + RISK   │ │ DAMODARAN WACC │ │ CREDIT RISK    │      │
│  │                     │ │                 │ │                 │      │
│  │ #561 Industry Beta  │ │ #522 WACC_DM   │ │ #591-593 Rating│      │
│  │ #570 Country ERP   │ │ #523 Synthetic │ │ #595 PD Table  │      │
│  │ #571 Country Prem  │ │ #524 Country ERP│ │ #596 Blend     │      │
│  │ #556 ICR            │ │ #525 Ind Beta  │ │                 │      │
│  │                     │ │ #526 Kd Synth  │ │                 │      │
│  │                     │ │ #527 Ke Country │ │                 │      │
│  └──────────┬──────────┘ └────────┬────────┘ └─────────────────┘      │
│             │                    │                                    │
│             └────────────┬───────┘                                    │
│                          ▼                                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    P1: #531-545 DAMODARAN VALUATION              │   │
│  │                                                                  │   │
│  │   #534 R&D Capitalize   ← depends on #561 Industry Beta         │   │
│  │   #535 Lease Convert    ← depends on #526 Kd (WACC)             │   │
│  │   #536 Adjusted FCFF   ← depends on #534, #535                   │   │
│  │   #537 Terminal Value  ← depends on #522 WACC                   │   │
│  │   #538 TV Multiple     ← standalone                             │   │
│  │   #539 Growth from ROC ← depends on #583 ROC                   │   │
│  │   #540 Equity Value   ← depends on #537, #538                  │   │
│  │   #541 Value/Share    ← depends on #540                        │   │
│  │   #542 Distress Rating← depends on #591-593                    │   │
│  │   #543 Distress Age   ← standalone                              │   │
│  │   #544 Adjusted WACC ← depends on #534, #535, #522             │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                                    ▼                                    │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    P2: #546-555 REAL OPTIONS                     │   │
│  │                                                                  │   │
│  │   #546-549 BS primitives   ← depends on #522 WACC (Kd, Ke)     │   │
│  │   #550 Expand Option       ← depends on #546-549               │   │
│  │   #551 Delay Option        ← depends on #546-549               │   │
│  │   #552 Abandon Option      ← depends on #546-549               │   │
│  │   #553 Warrant Dilution    ← depends on #546-549               │   │
│  │   #554 Total Option Value  ← depends on #550-553              │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                                    ▼                                    │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                   P4: #580-590 EVA + LBO                        │   │
│  │                                                                  │   │
│  │   #580 NOPAT              ← depends on #522 WACC               │   │
│  │   #581 Invested Capital    ← standalone                         │   │
│  │   #582 EVA                 ← depends on #580, #522, #581       │   │
│  │   #583 ROC                 ← depends on #580, #581            │   │
│  │   #584 Capital Spread      ← depends on #583, #522              │   │
│  │   #585 PV EVA              ← depends on #582                   │   │
│  │   #586 MVA                 ← depends on #585, #581             │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                     │
│                                    ▼                                    │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                   P6: #610-620 LBO + SYNERGY                    │   │
│  │                                                                  │   │
│  │   #610 LBO IRR              ← depends on #540 Equity           │   │
│  │   #611 LBO MOIC             ← depends on #540 Equity           │   │
│  │   #612 Synergy NPV          ← depends on #531-545              │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  FINAL: Aggregate DCF + Options = Total Company Value                   │
│  Total Value = DCF_Value(#531-545) + Option_Value(#554)                 │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 7. FORMULA CATALOG EXTENSION

### 7.1 Updated FormulaCatalog Constants

```python
# Add to func.dom.formula.formula_catalog:

class FormulaCatalog:
    # ... existing constants ...

    # Additive extension (Damodaran Framework) — DAMODARAN_VALUATION
    DAMODARAN_WACC_START = 522
    DAMODARAN_WACC_END = 530

    DAMODARAN_VALUATION_START = 531
    DAMODARAN_VALUATION_END = 545

    DAMODARAN_OPTIONS_START = 546
    DAMODARAN_OPTIONS_END = 555

    DAMODARAN_RISK_START = 556
    DAMODARAN_RISK_END = 575

    DAMODARAN_MACRO_START = 570
    DAMODARAN_MACRO_END = 575

    DAMODARAN_EVA_START = 580
    DAMODARAN_EVA_END = 590

    DAMODARAN_CREDIT_START = 591
    DAMODARAN_CREDIT_END = 600

    DAMODARAN_LBO_START = 610
    DAMODARAN_LBO_END = 620

    # Update MAX
    MAX = 620
```

### 7.2 Updated FormulaModule Enum

```python
# Add to func.dom.formula.formula_module:

class FormulaModule(Enum):
    # ... existing values ...

    # Damodaran Framework additions
    DAMODARAN_WACC = auto()           # #522-530
    DAMODARAN_VALUATION = auto()       # #531-545
    DAMODARAN_OPTIONS = auto()         # #546-555
    DAMODARAN_RISK = auto()            # #556-565
    DAMODARAN_MACRO = auto()           # #570-575
    DAMODARAN_EVA = auto()             # #580-590
    DAMODARAN_CREDIT = auto()          # #591-600
    DAMODARAN_LBO = auto()             # #610-620
```

### 7.3 Updated FormulaModule.of() Dispatch

```python
@staticmethod
def of(formulaNumber: int) -> FormulaModule:
    FormulaCatalog.validateNumber(formulaNumber)

    # ... existing dispatch logic ...

    # Add Damodaran ranges
    if formulaNumber >= FormulaCatalog.DAMODARAN_LBO_START:
        return FormulaModule.DAMODARAN_LBO
    if formulaNumber >= FormulaCatalog.DAMODARAN_CREDIT_START:
        return FormulaModule.DAMODARAN_CREDIT
    if formulaNumber >= FormulaCatalog.DAMODARAN_EVA_START:
        return FormulaModule.DAMODARAN_EVA
    if formulaNumber >= FormulaCatalog.DAMODARAN_MACRO_START:
        return FormulaModule.DAMODARAN_MACRO
    if formulaNumber >= FormulaCatalog.DAMODARAN_RISK_START:
        return FormulaModule.DAMODARAN_RISK
    if formulaNumber >= FormulaCatalog.DAMODARAN_OPTIONS_START:
        return FormulaModule.DAMODARAN_OPTIONS
    if formulaNumber >= FormulaCatalog.DAMODARAN_VALUATION_START:
        return FormulaModule.DAMODARAN_VALUATION
    if formulaNumber >= FormulaCatalog.DAMODARAN_WACC_START:
        return FormulaModule.DAMODARAN_WACC

    # Existing ranges...
```

---

## 8. FILE STRUCTURE CHANGES

### 8.1 New Native Files

```
fn.ctx/func/dom/formula/native/
├── damodaran_wacc.py          # #522-530
│   ├── wacc_damodaran(...)
│   ├── synthetic_rating(icr, firm_type) → {rating, spread}
│   ├── country_erp(country) → erp
│   ├── industry_beta(industry) → beta_u
│   ├── kd_synthetic(rf, rating, country) → kd
│   └── ke_country(rf, beta_l, erp, country_premium) → ke
│
├── damodaran_valuation.py     # #531-545
│   ├── fcff_1stage(...)
│   ├── fcff_2stage(...)
│   ├── fcff_3stage(...)
│   ├── rd_capitalize(rd_expenses, industry) → {ebit_adj, capital_adj}
│   ├── lease_convert(lease_payments, kd) → debt_equivalent
│   ├── adjusted_fcff(...)
│   ├── terminal_value_gordon(fcff, wacc, g) → tv
│   ├── terminal_value_multiple(ebitda, multiple) → tv
│   ├── growth_from_roc(roc, reinvestment) → g
│   ├── equity_value(ev, debt, cash) → equity
│   ├── value_per_share(equity, shares) → price
│   ├── distress_prob_rating(rating) → prob
│   ├── distress_prob_age(age) → prob
│   └── adjusted_wacc(...)
│
├── damodaran_options.py       # #546-555
│   ├── bs_d1(spot, strike, rate, vol, time, div)
│   ├── bs_d2(d1, vol, time)
│   ├── bs_call(spot, strike, rate, vol, time, div)
│   ├── bs_put(spot, strike, rate, vol, time)
│   ├── expand_option(...)
│   ├── delay_option(...)
│   ├── abandon_option(...)
│   ├── warrant_dilution(n_shares, n_warrants, strike, price)
│   └── total_option_value(...)
│
├── damodaran_risk.py           # #556-565
│   ├── icr(ebit, interest)
│   ├── default_spread(rating)
│   ├── prob_default_1y(rating)
│   ├── prob_default_10y(rating)
│   ├── levered_beta_from_industry(...)
│   ├── industry_beta_table(industry)
│   ├── country_beta_adjust(country, beta_u)
│   ├── hamada_unlever(beta_l, tax, de)
│   └── hamada_relever(beta_u, tax, de)
│
├── damodaran_macro.py          # #570-575
│   ├── country_erp_table(country) → erp
│   ├── country_premium(spread, beta_u)
│   ├── total_erp(base_erp, country_premium)
│   └── risk_free_rate(country)
│
├── damodaran_eva.py            # #580-590
│   ├── nopat(ebit, tax_rate)
│   ├── invested_capital(debt, equity, cash)
│   ├── eva(nopat, wacc, capital)
│   ├── roc(nopat, capital)
│   ├── capital_spread(roc, wacc)
│   ├── pv_eva(evas, wacc)
│   └── mva(pv_eva, capital)
│
├── damodaran_credit.py         # #591-600
│   ├── rating_large_firm(icr) → {rating, spread}
│   ├── rating_small_firm(icr) → {rating, spread}
│   ├── rating_bank(tier1) → {rating, spread}
│   ├── default_spread_table(rating) → spread
│   ├── pd_10y(rating) → cumulative_prob
│   └── failure_prob_blend(icr, age)
│
└── damodaran_lbo.py            # #610-620
    ├── lbo_irr(exit_value, entry_value, years) → irr
    ├── lbo_moic(exit_value, entry_value) → moic
    └── synergy_npv(pv_synergies, premium) → npv
```

### 8.2 New Reference Data Module

```
fn.ctx/func/dom/formula/damodaran/
├── __init__.py
├── reference_data.py           # DamodaranReferenceDataService
├── country_erp.py              # 228-country ERP table
├── industry_beta.py            # 96-industry beta table
├── rating_table.py             # 3 ICR → rating variants
├── default_probability.py      # Moody's default tables
├── rd_amortization.py          # R&D amort periods by industry
└── excel_loader.py             # Import from Damodaran Excel
```

### 8.3 New Service Module

```
fn.ctx/func/dom/service/
├── __init__.py
├── damodaran_orchestrator.py   # High-level DCF model service
│   ├── DamodaranWACCService
│   ├── DamodaranValuationService
│   ├── DamodaranRealOptionsService
│   ├── DamodaranCreditRiskService
│   └── DamodaranLBOService
└── (existing services...)
```

---

## 9. CROSS-FILE DEPENDENCY MATRIX

### 9.1 Integration with Existing Formulas

```
┌─────────────────────────────────────────────────────────────────────────┐
│              DAMODARAN ↔ EXISTING FORMULA DEPENDENCIES                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  DAMODARAN FORMULA          │ CALLS EXISTING    │ CALLED BY EXISTING   │
│  ────────────────────────────────────────────────────────────────────  │
│  #522 WACC_DAMODARAN       │ #89 #90 (beta)   │ #531-545 (valuation) │
│  #523 SYNTHETIC_RATING     │ —                 │ #522, #526           │
│  #524 COUNTRY_ERP          │ —                 │ #522, #527           │
│  #525 INDUSTRY_BETA        │ —                 │ #522, #560           │
│  #526 Kd_SYNTHETIC         │ #523 (rating)    │ #522, #535           │
│  #527 Ke_COUNTRY           │ #524 (ERP)       │ #522                 │
│  ────────────────────────────────────────────────────────────────────  │
│  #531 FCFF_1STAGE          │ #522 (WACC)      │ —                    │
│  #534 RD_CAPITALIZE        │ #525 (ind beta)  │ #536, #544           │
│  #535 LEASE_CONVERT        │ #526 (Kd)        │ #536, #544           │
│  #536 ADJUSTED_FCFF        │ #534, #535       │ #531-533            │
│  #537 TV_GORDON            │ #522 (WACC)      │ #531-533            │
│  #540 EQUITY_VALUE         │ #537, #538       │ #541, #610, #611    │
│  #542 DISTRESS_PROB        │ #591-593 (rating)│ #531-533            │
│  #544 ADJUSTED_WACC        │ #522, #534, #535 │ #531-533            │
│  ────────────────────────────────────────────────────────────────────  │
│  #548 BS_CALL              │ —                 │ #550-553            │
│  #554 TOTAL_OPTION_VALUE   │ #548, #549       │ #531-533            │
│  ────────────────────────────────────────────────────────────────────  │
│  #580 NOPAT                │ #522 (WACC inputs)│ #582, #583         │
│  #582 EVA                  │ #522, #580, #581 │ —                    │
│  ────────────────────────────────────────────────────────────────────  │
│  #610 LBO_IRR              │ #540 (equity)    │ —                    │
│  #612 SYNERGY_NPV          │ #531-545         │ —                    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 10. VALIDATION RULES

### 10.1 Damodaran-Specific Constraints

```
┌─────────────────────────────────────────────────────────────────────────┐
│              VALIDATION RULES — DAMODARAN FORMULAS                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  WACC CONSTRAINTS:                                                      │
│  ├── WACC > 0 (WACC must be positive)                                  │
│  ├── WACC > Growth Rate (for finite terminal value)                    │
│  ├── Ke > Rf (cost of equity must exceed risk-free)                    │
│  └── Kd > Rf (cost of debt must exceed risk-free)                       │
│                                                                          │
│  RATING CONSTRAINTS:                                                     │
│  ├── ICR > 0 (Interest Coverage Ratio must be positive)                │
│  ├── Rating ∈ {Aaa, Aa2, A1, A2, A3, Baa2, Ba1, Ba2, B1, B2, B3,     │
│  │             Caa, Ca, C}                                             │
│  └── Spread ≥ 0 (default spread must be non-negative)                   │
│                                                                          │
│  BETA CONSTRAINTS:                                                       │
│  ├── β_U > 0 (unlevered beta must be positive)                         │
│  ├── β_L ≥ β_U when D/E > 0 (levered ≥ unlevered)                     │
│  └── D/E ≥ 0 (debt-to-equity must be non-negative)                    │
│                                                                          │
│  VALUATION CONSTRAINTS:                                                  │
│  ├── WACC > g (WACC must exceed growth rate for Gordon TV)            │
│  ├── FCFF_stable > 0 (terminal FCFF must be positive)                 │
│  ├── PV(TV) < 60% of EV (terminal value shouldn't dominate)           │
│  └── Equity > 0 (equity value should be positive)                      │
│                                                                          │
│  OPTION CONSTRAINTS:                                                     │
│  ├── S > 0, X > 0, T > 0, σ > 0                                       │
│  ├── σ < 5 (volatility cap, 500% unrealistic)                        │
│  ├── 0 < N(d1) < 1, 0 < N(d2) < 1                                    │
│  └── Call ≥ max(S - X, 0), Put ≥ max(X - S, 0)                       │
│                                                                          │
│  ICR CALCULATION:                                                        │
│  ├── ICR = EBIT / Interest Expense                                     │
│  ├── EBIT > 0, Interest > 0 for meaningful ratio                      │
│  └── ICR < 0.2 → Rating C, Spread 12.00%                             │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 11. SUMMARY

### 11.1 What's Needed to Integrate Damodaran

```
┌─────────────────────────────────────────────────────────────────────────┐
│              INTEGRATION CHECKLIST                                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  FORMULA CATALOG:                                                       │
│  ✅ Extend FormulaCatalog.MAX from 521 → 620                          │
│  ✅ Add range constants for 8 new Damodaran bands (#522-620)         │
│  ✅ Update FormulaModule.of() dispatch                                 │
│                                                                          │
│  NATIVE KERNELS:                                                        │
│  ✅ Create 8 new native files (damodaran_*.py)                        │
│  ✅ Implement ~90 new formula functions                                │
│  ✅ Add docstring #ID to all new functions                             │
│                                                                          │
│  REFERENCE DATA:                                                         │
│  ✅ Create damodaran/ submodule with tables                            │
│  ✅ Load 228-country ERP table (Jan 2026)                             │
│  ✅ Load 96-industry beta table (Jan 2026)                            │
│  ✅ Load 3 synthetic rating table variants                             │
│  ✅ Load Moody's default probability tables                            │
│  ✅ Load R&D amortization periods                                      │
│                                                                          │
│  EVAL ENGINE:                                                           │
│  ✅ Phase 1-7 dispatch already handles any #1-620                     │
│  ✅ Add facade classes if needed (or use B.dCall directly)            │
│                                                                          │
│  SERVICE LAYER:                                                          │
│  ✅ Create DamodaranReferenceDataService (singleton)                  │
│  ✅ Create high-level orchestrator services                            │
│                                                                          │
│  TESTS:                                                                  │
│  ✅ Golden test cases for each new formula ID                         │
│  ✅ Reference data validation tests                                    │
│  ✅ Cross-formula integration tests                                    │
│  ✅ Damodaran Excel → formula output comparison                        │
│                                                                          │
│  DOCS:                                                                   │
│  ✅ Update inventory.md with new ranges                                │
│  ✅ Add Damodaran integration guide                                     │
│  ✅ Update FORMULA_DEPENDENCY_FLOW.md                                  │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 11.2 Estimated Effort

```
┌─────────────────────────────────────────────────────────────────────────┐
│              ESTIMATED IMPLEMENTATION EFFORT                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Phase 0 (Reference Data):     ~2-3 days                               │
│  ├── Country ERP table (228)    CSV → dict                            │
│  ├── Industry Beta table (96)   CSV → dict                            │
│  ├── Rating tables (3 variants) array → lookup function               │
│  └── Default probability table  array → lookup function               │
│                                                                          │
│  Phase 1 (WACC, #522-530):    ~2 days                                  │
│  ├── Synthetic rating lookup                                         │
│  ├── WACC with Damodaran inputs                                        │
│  └── Tests + golden cases                                              │
│                                                                          │
│  Phase 2 (Valuation, #531-545): ~3 days                                │
│  ├── R&D capitalization                                                │
│  ├── Lease conversion                                                   │
│  ├── Multi-stage DCF                                                   │
│  └── Tests + golden cases                                              │
│                                                                          │
│  Phase 3 (Options, #546-555):  ~2 days                                  │
│  ├── Black-Scholes primitives                                          │
│  ├── Real options (expand, delay, abandon)                             │
│  └── Tests + golden cases                                              │
│                                                                          │
│  Phase 4 (Risk, #556-575):    ~2 days                                  │
│  ├── Beta + ICR functions                                               │
│  ├── Country risk                                                       │
│  └── Tests                                                              │
│                                                                          │
│  Phase 5 (Remaining):        ~2 days                                  │
│  ├── EVA (#580-590)                                                   │
│  ├── Credit (#591-600)                                                │
│  └── LBO (#610-620)                                                   │
│                                                                          │
│  TOTAL: ~11-13 working days                                            │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

*Document generated from analysis of:*
- `uk.fn/fn.ctx/func/dom/formula/inventory.md` (SSOT formula map)
- `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` (catalog constants)
- `uk.fn/fn.ctx/func/dom/formula/formula_module.py` (module enum)
- `uk.fn/fn.ctx/func/dom/formula/native/capital.py` (WACC #88)
- `uk.fn/fn.ctx/func/dom/formula/native/valuation.py` (DCF #226-245)
- Damodaran Excel (41 files, 5575+ cell extractions, Jan 2026)
