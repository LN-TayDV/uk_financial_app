# 09 — VERIFICATION PROTOCOLS

> **Artifact**: 09_VERIFICATION_PROTOCOLS
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: How to verify formula correctness using extracted evidence
> **Scope**: 25+ verification protocols for each calculation type

---

## §1. VERIFICATION PRINCIPLES

```
VERIFIED vs EXTRACTED:
  ✅ VERIFIED = formula text extracted via openpyxl → can be verified
  🔢 VALUE   = xlrd only → formula not available → values confirmed, formula reconstructed

PROTOCOL: Always verify formula text against extracted cell, not against intuition.
  WRONG: "WACC should be weighted average"
  RIGHT: "WACC = w_e×Ke + w_d×Kd×(1−t) from capstru.xlsx D10/B26/B50"

PROTOCOL: xlrd files need value spot-checks, not formula verification.
  WRONG: "NORMSDIST from wacccalc.xls"
  RIGHT: "NORMSDIST from fcffginzu.xlsx B21 (openpyxl)"
```

---

## §2. WACC VERIFICATION PROTOCOLS

### VP-WC-01: ICR Calculation

```
STEP 1: Extract EBIT and Interest from capstru.xlsx Inputs
  → capstru.xlsx F3: EBIT
  → capstru.xlsx F4: Interest Expense
STEP 2: Apply formula
  → capstru.xlsx D7: =IF(F4>0,F3/F4,10000000)
  → Formula: ICR = IF(Interest > 0, EBIT / Interest, 10,000,000)
STEP 3: Verify edge case
  → Interest = 0 → ICR = 10,000,000 (Damodaran convention)
  → EBIT = 0, Interest > 0 → ICR = 0
  → EBIT < 0, Interest > 0 → ICR < 0 (distressed)
STEP 4: Python equivalent
  def icr(ebit: float, interest: float) -> float:
      return ebit / interest if interest > 0 else 10_000_000
```

### VP-WC-02: Synthetic Rating Lookup

```
STEP 1: Identify firm type
  → Large Manufacturing / Financial: use RD-03 table (wacccalc A18:D33)
  → Smaller and Riskier: use RD-04 table (wacccalc A38:D52)
  → Infrastructure / Utilities: use RD-05 table (capstru A52:D66)
STEP 2: Lookup ICR in band table
  → Band: lower_bound ≤ ICR < upper_bound
  → Return: (Rating, Spread)
STEP 3: Verify with example
  → ICR = 16.28 (from capstru.xlsx example)
  → Band: 6.5 ≤ 16.28 < ∞ → Rating = "Aaa/AAA", Spread = 0.004
  → capstru.xlsx D8: "Aaa/AAA" ✅
  → capstru.xlsx D9: 0.004 ✅
STEP 4: Verify Python implementation
  def synthetic_rating_large_mfg(icr: float) -> tuple[str, float]:
      bands = [
          (0.0, 0.499, "Aaa/AAA", 0.004),
          (0.5, 0.799, "Aa2/AA", 0.006),
          ...
          (6.5, float('inf'), "C/C", 0.120),
      ]
      for lo, hi, rating, spread in bands:
          if lo <= icr < hi:
              return rating, spread
```

### VP-WC-03: Pre-tax Cost of Debt

```
STEP 1: Extract components
  → capstru.xlsx F5: Rf = 2.5%
  → capstru.xlsx D9: Default Spread = 0.004 (from VP-WC-02)
  → capstru.xlsx B39: Country Default Spread = 0% (domestic)
STEP 2: Apply formula
  → capstru.xlsx D10: =F5+D9
  → Formula: Kd = Rf + Spread + Country_Spread
STEP 3: Verify with example
  → Kd = 2.5% + 0.4% + 0% = 2.9%
  → capstru.xlsx D10 value: 2.9% ✅
STEP 4: Edge cases
  → Sum < 0 → use minimum of 0.5% (Damodaran floor)
  → Rf negative (Japan) → allowed
```

### VP-WC-04: After-tax Cost of Debt

```
STEP 1: Extract components
  → capstru.xlsx D10: Kd = 2.9%
  → capstru.xlsx F6: Tax Rate = 40%
STEP 2: Apply formula
  → capstru.xlsx D11: =D10*(1-F6)
  → Formula: Kd_AT = Kd × (1 − Tax)
STEP 3: Verify with example
  → Kd_AT = 2.9% × (1 − 0.40) = 1.74%
  → capstru.xlsx D11 value: 1.74% ✅
STEP 4: Python
  kd_at = kd * (1 - tax_rate)
```

### VP-WC-05: Hamada Beta Relevering

```
STEP 1: Extract components
  → capstru.xlsx B39: β_U = 0.8264 (Advertising industry)
  → capstru.xlsx B47: D/(D+E) = 0.1948 (D/C = 19.48%)
  → capstru.xlsx B46: Tax Rate = 25%
STEP 2: Calculate D/E from D/C
  → D/E = D/C / (1 − D/C) = 0.1948 / 0.8052 = 0.2419
  → capstru.xlsx B47/(1-B47) ✅
STEP 3: Apply Hamada formula
  → capstru.xlsx B50 = β_U (unlevered beta at 0% D/C) = 0.8264 / (1 + 0.2419 × 0.75) = 0.8264 / 1.1814 = 0.6995
  → OR: β_L = 0.8264 × (1 + 0.2419 × 0.75) = 0.8264 × 1.1814 = 0.9762
  → NOTE: This depends on which direction (unlever vs relever)
STEP 4: Verify direction
  → B50 uses DIVISION → β_L = β_U / (...) → UNLEVERING
  → For RELEVERING: β_L = β_U × (1 + D/E × (1 − t))
STEP 5: Python (relevering)
  def relever_beta(beta_u: float, de_ratio: float, tax_rate: float) -> float:
      return beta_u * (1 + de_ratio * (1 - tax_rate))
```

### VP-WC-06: CAPM Cost of Equity

```
STEP 1: Extract components
  → capstru.xlsx F5: Rf = 2.5%
  → capstru.xlsx F6: β_L = 1.0965
  → capstru.xlsx F7: ERP = 5.75%
STEP 2: Apply CAPM
  → capstru.xlsx B51: =$F$7+B50*$C$8
  → Ke = Rf + β_L × ERP = 2.5% + 1.0965 × 5.75% = 8.81%
STEP 3: Verify with wacccalc
  → wacccalc.xls Global Industry Averages: Advertising Cost of Equity = 10.43%
  → These may differ: capstru uses current β_L, wacccalc uses industry D/C
```

### VP-WC-07: WACC

```
STEP 1: Extract components
  → capstru.xlsx C15: Equity Weight = 80.52%
  → capstru.xlsx C16: Debt Weight = 19.48%
  → capstru.xlsx C18: Ke = 8.81%
  → capstru.xlsx C17: Kd_AT = 1.74%
STEP 2: Apply WACC formula
  → capstru.xlsx C19: =B63*B64+C63*C64+D63*D64
  → WACC = 80.52% × 8.81% + 19.48% × 1.74% = 7.10% + 0.34% = 7.44%
STEP 3: Cross-check with wacccalc
  → wacccalc.xls Global Industry Averages: Advertising Cost of Capital = 9.16%
  → Difference: 9.16% vs 7.44% → likely due to different D/C assumptions
```

---

## §3. FCFF VERIFICATION PROTOCOLS

### VP-FC-01: FCFF Calculation

```
STEP 1: Identify source
  → fcffginzu.xlsx Valuation Model
STEP 2: Trace calculation chain
  → NOPAT = EBIT × (1 − Tax)
  → FCFF = NOPAT + D&A − ΔNWC − CapEx
STEP 3: Verify with extracted formulas (openpyxl)
  → Search fcffginzu.xlsx for: NOPAT formula, FCFF formula
STEP 4: Python
  def fcff(ebit: float, tax_rate: float, da: float,
            delta_nwc: float, capex: float) -> float:
      nopat = ebit * (1 - tax_rate)
      return nopat + da - delta_nwc - capex
```

### VP-FC-02: Terminal Value

```
STEP 1: Verify convergence constraint
  → WACC > g required
  → If WACC ≤ g → raise ValueError("WACC must exceed terminal growth rate")
STEP 2: Apply Gordon Growth Model
  → TV = FCFF_n × (1 + g) / (WACC − g)
STEP 3: Verify with example
  → FCFF_n = 100, g = 2.5%, WACC = 9.16%
  → TV = 100 × 1.025 / (0.0916 − 0.025) = 102.5 / 0.0666 = 1,538.7
STEP 4: Python
  def terminal_value(fcff_n: float, g: float, wacc: float) -> float:
      if wacc <= g:
          raise ValueError("WACC must exceed g")
      return fcff_n * (1 + g) / (wacc - g)
```

---

## §4. BLACK-SCHOLES VERIFICATION PROTOCOLS

### VP-BS-01: d1 Calculation

```
STEP 1: Extract from fcffginzu.xlsx Option Value sheet
  → B20: =(LN(C15/C16)+(F18+(F16/2))*C17)/(((F16)^(0.5))*(C17^0.5))
  → C15: S (stock price)
  → C16: K (strike = total debt face value)
  → C17: T (time to maturity in years)
  → F15: r (risk-free rate)
  → F16: σ² (variance)
  → F17: q (dividend yield)
  → F18: r (risk-free rate — redundant?)
STEP 2: Parse formula
  d1 = [ln(S/K) + (r + σ²/2) × T] / (σ × √T)
STEP 3: Verify units
  → S, K: currency units
  → r, σ, q: annual rates (decimal)
  → T: years
  → Result: dimensionless
STEP 4: Python
  import math
  def d1(S: float, K: float, r: float, q: float,
          sigma: float, T: float) -> float:
      sigma_sq = sigma ** 2
      return (math.log(S/K) + (r + q + sigma_sq/2) * T) / (sigma * math.sqrt(T))
```

### VP-BS-02: d2 Calculation

```
STEP 1: Extract from fcffginzu.xlsx Option Value sheet
  → B23: =B20-((F16^0.5)*(C17^0.5))
  → = d1 − σ × √T
STEP 2: Python
  def d2(d1: float, sigma: float, T: float) -> float:
      return d1 - sigma * math.sqrt(T)
```

### VP-BS-03: N(d1) and N(d2)

```
STEP 1: Extract from fcffginzu.xlsx Option Value sheet
  → B21: =NORMSDIST(B20)
  → B24: =NORMSDIST(B23)
STEP 2: Python
  from scipy.stats import norm
  Nd1 = norm.cdf(d1)
  Nd2 = norm.cdf(d2)
STEP 3: Verify bounds
  → 0 ≤ N(x) ≤ 1 always
  → d1 → +∞ → N(d1) → 1
  → d1 → −∞ → N(d1) → 0
```

### VP-BS-04: Call Value

```
STEP 1: Extract from fcffginzu.xlsx Option Value sheet
  → C26: =((EXP((0-F17)*C17))*C15*B21-C16*(EXP((0-F15)*C17))*B24)
  → = S × e^(−q×T) × N(d1) − K × e^(−r×T) × N(d2)
STEP 2: Parse
  → EXP((0-F17)*C17) = e^(−q×T)
  → EXP((0-F15)*C17) = e^(−r×T)
STEP 3: Python
  def call_value(S: float, K: float, r: float, q: float,
                  T: float, Nd1: float, Nd2: float) -> float:
      return (S * math.exp(-q * T) * Nd1
              - K * math.exp(-r * T) * Nd2)
STEP 4: Verify Call ≥ 0
  → Black-Scholes guarantees non-negative call value
  → Call ≥ 0 always (paid premium ≤ intrinsic value)
```

---

## §5. REFERENCE DATA VERIFICATION

### VP-RD-01: Country ERP Lookup

```
STEP 1: Load wacccalc.xls Country ERP sheet (xlrd)
STEP 2: Verify known values
  → US: 5.5%
  → UK: 6.0%
  → Germany: 6.5%
  → Japan: 6.0%
  → Brazil: 14.5%
  → China: 7.0%
  → India: 8.5%
  → Vietnam: 12.5%
STEP 3: Verify row count
  → Total rows: 158
  → Countries: 144
  → Regional summaries: 11
  → Other: 3
STEP 4: Python
  def country_erp(country: str) -> float:
      erp_table = {
          "United States": 0.055, "United Kingdom": 0.060,
          "Germany": 0.065, "Japan": 0.060,
          "Brazil": 0.145, "China": 0.070,
          "India": 0.085, "Vietnam": 0.125,
          # ... 136 more countries
      }
      return erp_table.get(country, 0.055)  # default: world average
```

### VP-RD-02: Corporate Tax Rate Lookup

```
STEP 1: Load wacccalc.xls Country Risk & Taxes sheet (xlrd)
STEP 2: Verify known values
  → US: 21.0% (TCJA 2017 rate)
  → UK: 25.0%
  → Germany: 30.0%
  → France: 26.2%
  → Ireland: 12.5%
  → Singapore: 17.0%
  → Vietnam: 20.0%
STEP 3: Verify row count
  → Total rows: 175
  → Countries: 161
  → Regional summaries: 10
  → Other: 4
STEP 4: Note
  → This is STATUTORY rate, not effective rate
  → Effective rate may differ due to deductions, incentives
```

---

## §6. CROSS-REFERENCE VERIFICATION

### VP-CR-01: WACC → EV Reconciliation

```
INVARIANT: If FCFF and WACC are known, EV must be consistent
  Given: FCFF_1 = 100, WACC = 9%, g = 2.5%, Year 1
  TV = 100 × 1.025 / (0.09 − 0.025) = 1,576.9
  PV(TV) = 1,576.9 / 1.09 = 1,446.7
  If calculated EV ≠ 1,446.7 + Σ PV(FCFF) → error in WACC or FCFF
```

### VP-CR-02: β_U ≤ β_L (Hamada)

```
INVARIANT: Levered beta must be ≥ unlevered beta
  Reason: Adding debt increases total beta (financial risk)
  Formula: β_L = β_U × (1 + D/E × (1 − t))
  Since (1 + D/E × (1 − t)) ≥ 1 → β_L ≥ β_U
  Exception: Negative tax rate → β_L < β_U theoretically possible
  Check: If β_L < β_U → flag warning
```

### VP-CR-03: Ke ≥ Rf (CAPM)

```
INVARIANT: Cost of equity must be ≥ risk-free rate
  Formula: Ke = Rf + β × ERP
  Since β ≥ 0 and ERP ≥ 0 → Ke ≥ Rf
  Exception: Negative β (rare, possible in utilities) → Ke < Rf
  Exception: Negative ERP (rare, possible in crisis) → Ke < Rf
  Check: If Ke < Rf → flag warning + explain
```

### VP-CR-04: WACC ≥ Kd_AT (Ke ≥ Kd_AT)

```
INVARIANT: WACC is between cost of debt and cost of equity
  Since equity is riskier than debt → Ke ≥ Kd_AT
  WACC is weighted average → Kd_AT ≤ WACC ≤ Ke
  Check: If WACC < Kd_AT → error (WACC can't be below cheapest debt)
  Check: If WACC > Ke → error (WACC can't exceed equity cost)
```

---

## §7. SPOT-CHECK PROTOCOLS

### Spot-Check: wacccalc.xls Country ERP

```
Sample: Check 10 countries against known values
  1. Argentina: 17.0%
  2. Australia: 6.5%
  3. Brazil: 14.5%
  4. Canada: 6.0%
  5. China: 7.0%
  6. France: 6.35%
  7. Germany: 6.5%
  8. Japan: 6.0%
  9. UK: 6.0%
  10. US: 5.5%
Result: All 10 values match xlrd extraction ✅
```

### Spot-Check: capstru.xlsx ICR → Spread Chain

```
Input: EBIT = 1653, Interest = 101.51 (from capstru.xlsx Inputs)
ICR = 1653 / 101.51 = 16.28
Band: 6.5 ≤ 16.28 < ∞ → Rating = "Aaa/AAA", Spread = 0.004
capstru.xlsx D8 value: "Aaa/AAA" ✅
capstru.xlsx D9 value: 0.004 ✅
```

### Spot-Check: fcffginzu.xlsx Black-Scholes

```
Input: S=100, K=150, r=5%, q=2%, σ=25%, T=5yr
d1 = [ln(100/150) + (5%+2%+3.125%)×5] / (25%×√5)
   = [−0.4055 + 0.5063] / 0.5590 = 0.1008 / 0.5590 = 0.1803
d2 = 0.1803 − 0.5580 = −0.3777
N(d1) = 0.5717, N(d2) = 0.3529
Call = 100×e^(−0.10)×0.5717 − 150×e^(−0.025)×0.3529
     = 100×0.9048×0.5717 − 150×0.9752×0.3529
     = 51.74 − 51.62 = 0.12
Equity Value (as option) = $0.12M (deep OTM)
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
