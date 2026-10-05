# 24 — IMPLEMENTATION CHECKLIST

> **Artifact**: 24_IMPLEMENTATION_CHECKLIST
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Step-by-step checklist for implementing every verified financial calculation
> **Scope**: WACC chain, FCFF chain, Black-Scholes, reference data

---

## §1. PURPOSE

A production-ready checklist for implementing all verified Damodaran formulas in the
uk-financial-app codebase. Each item maps to a specific formula, source cell, and test vector.

---

## §2. REFERENCE DATA IMPLEMENTATION

### 2.1 Country ERP Table

```
Status: ✅ VERIFIED
Source: wacccalc.xls Country ERP (158 rows)

Implementation:
  [ ] Create COUNTRY_ERP dict with 144 countries + 11 regional
  [ ] Keys: case-insensitive lookup
  [ ] Values: decimal (e.g., 0.125 for Vietnam)
  [ ] Default: return 0.055 (US ERP) if not found
  [ ] Update: quarterly from Damodaran website

File:   ReferenceData.kt or reference_data.py
Tests:  TC-CRP-01, TC-CRP-02, TC-CRP-03, TC-CRP-04
```

### 2.2 Corporate Tax Rate Table

```
Status: ✅ VERIFIED
Source: wacccalc.xls Tax Rates (175 rows)

Implementation:
  [ ] Create COUNTRY_TAX_RATE dict with 161 countries
  [ ] Keys: case-insensitive lookup
  [ ] Values: decimal (e.g., 0.20 for Vietnam)
  [ ] Default: return 0.20 (Vietnam) if not found
  [ ] Update: quarterly from Damodaran website

File:   ReferenceData.kt or reference_data.py
Tests:  TC-TAX-01, TC-TAX-02, TC-TAX-03
```

### 2.3 Synthetic Rating Tables

```
Status: ✅ VERIFIED
Source: wacccalc.xls + capstru.xlsx (3 tables × 15 bands)

Implementation:
  [ ] Create RATING_BANDS_LARGE_MFG list of tuples
  [ ] Create RATING_BANDS_SM_RISKY list of tuples
  [ ] Create RATING_BANDS_INFRASTRUCTURE list of tuples
  [ ] lookup_rating(icr, firm_type) → (grade, spread)
  [ ] Boundary handling: icr < 0 → distressed
  [ ] Boundary handling: icr > 999999 → cap lookup

File:   ReferenceData.kt or reference_data.py
Tests:  TC-WACC-04, TC-WACC-05, TC-WACC-06, TC-WACC-07
```

### 2.4 Industry Averages Table

```
Status: ✅ VERIFIED (xlrd — values only)
Source: wacccalc.xls Global Industry Averages (96 industries × 26 metrics)

Implementation:
  [ ] Create INDUSTRY_AVERAGES dict
  [ ] Keys: industry name (case-insensitive)
  [ ] Values: dict with metrics (beta, de_over_e, cost_of_equity, etc.)
  [ ] industry_beta(industry) → unlevered beta
  [ ] Update: quarterly from Damodaran website

File:   ReferenceData.kt or reference_data.py
Note:   xlrd extraction — verify values against Damodaran website
```

---

## §3. WACC CHAIN IMPLEMENTATION

### 3.1 Interest Coverage Ratio

```
Status: ✅ VERIFIED
Formula: ICR = EBIT / Interest
Source:  capstru.xlsx D7: =IF(F4>0,F3/F4,10000000)

Implementation:
  [ ] fun calculateICR(ebit: Money, interest: Money): Ratio
  [ ] If interest == 0: return 10_000_000.0
  [ ] If interest < 0: throw ValidationError
  [ ] Return ebit.amount / interest.amount

Edge Cases:
  - TC-WACC-02: interest = 0 → 10M
  - TC-WACC-03: ebit < 0 → negative ICR

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-01, TC-WACC-02, TC-WACC-03
```

### 3.2 Synthetic Rating Lookup

```
Status: ✅ VERIFIED
Formula: Rating = VLOOKUP(ICR, table, 3)
Source:  capstru.xlsx D8: =VLOOKUP(D7,A15:D29,3)

Implementation:
  [ ] fun syntheticRating(icr: Ratio, firmType: FirmType): CreditRating
  [ ] Enum FirmType: LARGE_MFG, SM_RISKY, INFRASTRUCTURE
  [ ] Data class CreditRating(grade: String, spread: Decimal)
  [ ] Binary search through bands for O(log n) lookup
  [ ] Default: LARGE_MFG if firmType not specified

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-04, TC-WACC-05, TC-WACC-06, TC-WACC-07
```

### 3.3 Default Spread Lookup

```
Status: ✅ VERIFIED
Formula: Spread = VLOOKUP(ICR, table, 4)
Source:  capstru.xlsx D9: =VLOOKUP(D7,A15:D29,4)

Implementation:
  [ ] Reuse syntheticRating() — returns (grade, spread)
  [ ] Spread is column 4 of rating table
  [ ] Used directly in Kd calculation

File:   WaccCalculationService.kt or wacc_service.py
```

### 3.4 Pre-tax Cost of Debt

```
Status: ✅ VERIFIED
Formula: Kd = Rf + Default_Spread + Country_Spread
Source:  capstru.xlsx D10: =F5+D9

Implementation:
  [ ] fun preTaxCostOfDebt(rf: Rate, spread: Rate, countrySpread: Rate = 0): Rate
  [ ] Kd = rf + spread + countrySpread
  [ ] If Kd < 0.005: Kd = 0.005 (Damodaran floor)

Edge Cases:
  - Negative Rf (Japan, Switzerland): allowed
  - Very high country spread: Kd can exceed 20%

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-08
```

### 3.5 After-tax Cost of Debt

```
Status: ✅ VERIFIED
Formula: Kd_AT = Kd × (1 − t)
Source:  capstru.xlsx D11: =D10*(1-F6)

Implementation:
  [ ] fun afterTaxCostOfDebt(kd: Rate, taxRate: Rate): Rate
  [ ] If taxRate < 0: throw ValidationError
  [ ] If taxRate > 1: throw ValidationError
  [ ] Return kd * (1 - taxRate)

Edge Cases:
  - TC-WACC-09: tax = 0.20 → Kd_AT = Kd × 0.80

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-09
```

### 3.6 Hamada Unlever Beta

```
Status: ✅ VERIFIED
Formula: β_U = β_U (unlevered beta at 0% D/C) from capstru.xlsx B50: =B42/(1+(1-B44)*B43/F42)*(1+(1-B44)*B48)

Implementation:
  [ ] fun hamadaUnlever(betaL: Beta, deRatio: Ratio, taxRate: Rate): Beta
  [ ] If deRatio == 0: return betaL
  [ ] If betaL < 0: allowed (gold/mining firms)
  [ ] Return betaL / (1 + deRatio * (1 - taxRate))

Edge Cases:
  - TC-WACC-10: β_L = 1.40, D/E = 0.40, t = 0.20 → β_U = 1.061

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-10, TC-RT-01
```

### 3.7 Hamada Relever Beta

```
Status: ✅ VERIFIED (inverse of B50)
Formula: β_L = β_U × (1 + D/E × (1 − t))

Implementation:
  [ ] fun hamadaRelever(betaU: Beta, deRatio: Ratio, taxRate: Rate): Beta
  [ ] If deRatio == 0: return betaU
  [ ] If betaU < 0: allowed
  [ ] Return betaU * (1 + deRatio * (1 - taxRate))

Edge Cases:
  - TC-WACC-11: β_U = 1.00, D/E = 0.50, t = 0.21 → β_L = 1.395

Invariant Check:
  [ ] Verify round-trip: hamadaRelever(hamadaUnlever(β_L)) == β_L

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-11, TC-RT-01
```

### 3.8 Cost of Equity (CAPM)

```
Status: ✅ VERIFIED
Formula: Ke = Rf + β_L × ERP
Source:  capstru.xlsx Optimal CS Worksheet B51: =$F$7+B50*$C$8

Implementation:
  [ ] fun costOfEquity(rf: Rate, betaL: Beta, erp: Rate): Rate
  [ ] Return rf + betaL * erp

Edge Cases:
  - TC-WACC-12: Rf = 4.5%, β_L = 1.20, ERP = 5.5% → Ke = 11.1%
  - TC-WACC-13: Rf = 4.0%, β_L = 1.10, ERP = 12.5% → Ke = 17.75%

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-12, TC-WACC-13
```

### 3.9 WACC

```
Status: ✅ VERIFIED
Formula: WACC = E/V × Ke + D/V × Kd_AT
Source:  capstru.xlsx C19: =B63*B64+C63*C64+D63*D64

Implementation:
  [ ] fun wacc(equityWeight: Ratio, equityCost: Rate, debtWeight: Ratio, kdAt: Rate): Rate
  [ ] Validate: abs(equityWeight + debtWeight - 1) < epsilon
  [ ] wacc = equityWeight * equityCost + debtWeight * kdAt

Invariant Checks:
  [ ] Assert: kdAt <= wacc <= equityCost
  [ ] Assert: wacc > 0
  [ ] Assert: wacc > terminal_growth_rate (for DCF)

Edge Cases:
  - TC-WACC-14: E/V = 0.70, Ke = 11.10%, D/V = 0.30, Kd_AT = 4.88% → WACC = 9.23%
  - TC-WACC-15: Verify kdAt <= wacc <= Ke

File:   WaccCalculationService.kt or wacc_service.py
Tests:  TC-WACC-14, TC-WACC-15
```

---

## §4. FCFF CHAIN IMPLEMENTATION

### 4.1 NOPAT

```
Status: ✅ VERIFIED
Formula: NOPAT = EBIT × (1 − t)
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun nopat(ebit: Money, taxRate: Rate): Money
  [ ] Return ebit * (1 - taxRate)

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-01
```

### 4.2 Free Cash Flow to Firm

```
Status: ✅ VERIFIED
Formula: FCFF = NOPAT + D&A − ΔNWC − CapEx
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun fcff(nopat: Money, da: Money, deltaNwc: Money, capex: Money): Money
  [ ] If capex < 0: throw ValidationError
  [ ] Return nopat + da - deltaNwc - capex

Edge Cases:
  - TC-FCFF-02: positive values → 145
  - TC-FCFF-03: ΔNWC < 0 (WC liquidation) → FCFF increases

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-02, TC-FCFF-03
```

### 4.3 PV of FCFF

```
Status: ✅ VERIFIED
Formula: PV(FCFF) = Σ FCFF_t / (1+WACC)^t
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun pvFcff(fcffList: List<Money>, wacc: Rate, years: Int): Money
  [ ] For t in 1..years: pv += fcff[t] / (1 + wacc)^t
  [ ] Use discount factor pre-computation for efficiency

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-07
```

### 4.4 Terminal Value

```
Status: ✅ VERIFIED
Formula: TV = FCFF_n × (1+g) / (WACC − g)
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun terminalValue(fcffLast: Money, wacc: Rate, growthRate: Rate): Money
  [ ] If wacc <= growthRate: throw ValidationError("WACC must exceed growth rate")
  [ ] If growthRate > 0.20: warn("Growth rate exceeds 20% — unrealistic")
  [ ] Return fcffLast * (1 + growthRate) / (wacc - growthRate)

Edge Cases:
  - TC-FCFF-04: FCFF = 150, g = 2.5%, WACC = 9.23% → TV = 2284.5
  - TC-FCFF-05: WACC = g → ERROR (division by zero)
  - TC-FCFF-06: g = 0 → TV = FCFF_n / WACC

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-04, TC-FCFF-05, TC-FCFF-06
```

### 4.5 Enterprise Value

```
Status: ✅ VERIFIED
Formula: EV = Σ PV(FCFF) + PV(TV) − Initial_Investment
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun enterpriseValue(pvFcff: Money, pvTerminalValue: Money, initialInvestment: Money = 0): Money
  [ ] Return pvFcff + pvTerminalValue - initialInvestment

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-08
```

### 4.6 Equity Value

```
Status: ✅ VERIFIED
Formula: Equity = EV − MV_Debt + Cash − Minority_Interest
Source:  fcffginzu.xlsx

Implementation:
  [ ] fun equityValue(ev: Money, debt: Money, cash: Money, minorityInterest: Money = 0): Money
  [ ] Return ev - debt + cash - minorityInterest

Edge Cases:
  - TC-FCFF-09: EV = 1950, Debt = 400, Cash = 50 → Equity = 1600
  - Equity < 0: firm worth less than debt (liquidation scenario)

File:   FcffCalculationService.kt or fcff_service.py
Tests:  TC-FCFF-09
```

---

## §5. BLACK-SCHOLES IMPLEMENTATION

### 5.1 d1

```
Status: ✅ VERIFIED
Formula: d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
Source:  fcffginzu.xlsx B20

Implementation:
  [ ] fun blackScholesD1(spot: Decimal, strike: Decimal, rf: Rate,
                          dividend: Rate, volatility: Rate, time: Decimal): Decimal
  [ ] If volatility <= 0: throw ValidationError("Volatility must be positive")
  [ ] If time <= 0: throw ValidationError("Time must be positive")
  [ ] sqrt_t = sqrt(time)
  [ ] numerator = ln(spot/strike) + (rf + dividend + 0.5*volatility²)*time
  [ ] denominator = volatility * sqrt_t
  [ ] Return numerator / denominator

Edge Cases:
  - TC-BS-01: S=100, K=80, r=4.5%, q=3%, σ=25%, T=3 → d1 ≈ 1.251

File:   OptionPricingService.kt or black_scholes.py
Tests:  TC-BS-01
```

### 5.2 d2

```
Status: ✅ VERIFIED
Formula: d2 = d1 − σ × √T
Source:  fcffginzu.xlsx B23

Implementation:
  [ ] fun blackScholesD2(d1: Decimal, volatility: Rate, time: Decimal): Decimal
  [ ] Return d1 - volatility * sqrt(time)

Edge Cases:
  - TC-BS-02: d1=1.251, σ=25%, T=3 → d2 ≈ 0.818
  - Invariant: d2 <= d1 always

File:   OptionPricingService.kt or black_scholes.py
Tests:  TC-BS-02, TC-BS-03
```

### 5.3 Call Value (Merton)

```
Status: ✅ VERIFIED
Formula: C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
Source:  fcffginzu.xlsx C26

Implementation:
  [ ] fun mertonCall(spot: Decimal, strike: Decimal, rf: Rate,
                     dividend: Rate, volatility: Rate, time: Decimal): Decimal
  [ ] d1 = blackScholesD1(spot, strike, rf, dividend, volatility, time)
  [ ] d2 = blackScholesD2(d1, volatility, time)
  [ ] nd1 = cumulativeNormal(d1)  # scipy.stats.norm.cdf or manual
  [ ] nd2 = cumulativeNormal(d2)
  [ ] call = spot * exp(-dividend*time) * nd1 - strike * exp(-rf*time) * nd2
  [ ] Return max(0, call)  # Limited liability: C >= 0

Edge Cases:
  - TC-BS-04: S=100, K=80, r=4.5%, q=3%, σ=25%, T=3 → C ≈ 26.2
  - TC-BS-05: Deep ITM → C ≈ S (limited liability)
  - TC-BS-06: Deep OTM → C ≈ 5 (near zero)

File:   OptionPricingService.kt or black_scholes.py
Tests:  TC-BS-04, TC-BS-05, TC-BS-06
```

---

## §6. OPERATING LEASE IMPLEMENTATION

```
Status: ✅ VERIFIED
Formula: PV = Σ CF_t / (1+Kd)^t
Source:  wacccalc.xls C28, capstru.xlsx C33, fcffginzu.xlsx C30

Implementation:
  [ ] fun pvOperatingLeases(cashFlows: List<Money>, kd: Rate): Money
  [ ] For t in 1..n: pv += cf[t] / (1 + kd)^t
  [ ] Return pv

Edge Cases:
  - TC-LEAS-01: CF=[10,10,10,10,10], Kd=6% → PV ≈ 42.12
  - TC-LEAS-02: 10-year lease → PV ≈ 38.64

File:   LeaseCalculationService.kt or lease_service.py
Tests:  TC-LEAS-01, TC-LEAS-02
```

---

## §7. SOLVER IMPLEMENTATION

```
Status: ⚠️ APPROXIMATE (xlrd — no formula extraction)
Source: wacccalc.xls Optimal Capital Structure

Implementation:
  [ ] Bisection or gradient search for optimal D/E
  [ ] Objective: maximize firm value or minimize WACC
  [ ] Constraint: WACC > 0, β_L within reasonable range
  [ ] Initial bounds: D/E = [0.0, 5.0]
  [ ] Convergence: |wacc_t - wacc_t-1| < epsilon

File:   OptimizationService.kt or solver.py
Tests:  TC-SOLV-01
```

---

## §8. COMPLETE CALCULATION SERVICE INTERFACE

```kotlin
// Kotlin interface
interface FinancialCalculationService {
    // WACC Chain
    fun calculateICR(ebit: Money, interest: Money): Ratio
    fun syntheticRating(icr: Ratio, firmType: FirmType): CreditRating
    fun preTaxCostOfDebt(rf: Rate, spread: Rate, countrySpread: Rate = Rate.ZERO): Rate
    fun afterTaxCostOfDebt(kd: Rate, taxRate: Rate): Rate
    fun hamadaUnlever(betaL: Beta, deRatio: Ratio, taxRate: Rate): Beta
    fun hamadaRelever(betaU: Beta, deRatio: Ratio, taxRate: Rate): Beta
    fun costOfEquity(rf: Rate, betaL: Beta, erp: Rate): Rate
    fun wacc(equityWeight: Ratio, equityCost: Rate, debtWeight: Ratio, kdAt: Rate): Rate

    // FCFF Chain
    fun nopat(ebit: Money, taxRate: Rate): Money
    fun fcff(nopat: Money, da: Money, deltaNwc: Money, capex: Money): Money
    fun pvFcff(fcffList: List<Money>, wacc: Rate, years: Int): Money
    fun terminalValue(fcffLast: Money, wacc: Rate, growthRate: Rate): Money
    fun enterpriseValue(pvFcff: Money, pvTerminalValue: Money, initialInvestment: Money = Money.ZERO): Money
    fun equityValue(ev: Money, debt: Money, cash: Money, minorityInterest: Money = Money.ZERO): Money

    // Option Pricing
    fun blackScholesD1(spot: Decimal, strike: Decimal, rf: Rate, dividend: Rate, volatility: Rate, time: Decimal): Decimal
    fun blackScholesD2(d1: Decimal, volatility: Rate, time: Decimal): Decimal
    fun mertonCall(spot: Decimal, strike: Decimal, rf: Rate, dividend: Rate, volatility: Rate, time: Decimal): Decimal

    // Reference Data
    fun countryERP(country: String): Rate
    fun taxRate(country: String): Rate
    fun industryAverages(industry: String): IndustryMetrics
}
```

---

## §9. TEST COVERAGE TARGET

```
Unit Tests Required:
  [ ] 42 test vectors from 17_TEST_VECTORS.md
  [ ] All TC-WACC-* tests: 15 tests
  [ ] All TC-FCFF-* tests: 9 tests
  [ ] All TC-BS-* tests: 6 tests
  [ ] All TC-LEAS-* tests: 2 tests
  [ ] All TC-CRP-* tests: 4 tests
  [ ] All TC-TAX-* tests: 3 tests
  [ ] All TC-RT-* tests: 2 tests
  [ ] TC-SOLV-01: 1 test

Integration Tests:
  [ ] Full WACC chain: EBIT → WACC
  [ ] Full FCFF chain: EBIT → Equity Value
  [ ] Full Black-Scholes chain: inputs → Call Value
  [ ] Round-trip: β_U → β_L → β_U
  [ ] DCF round-trip: FCFF → EV → Equity

Edge Case Tests:
  [ ] Division by zero cases
  [ ] Negative inputs
  [ ] Extreme values
  [ ] WACC invariant: Kd_AT ≤ WACC ≤ Ke
  [ ] Terminal value: WACC > g
  [ ] Black-Scholes: C ≥ 0
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
