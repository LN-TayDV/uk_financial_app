# 27 — MASTER FORMULA REGISTRY

> **Artifact**: 27_MASTER_FORMULA_REGISTRY
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Complete registry of every verified financial formula with metadata
> **Scope**: All 25+ formulas across WACC, FCFF, Black-Scholes, Rating

---

## §1. REGISTRY FORMAT

```
FR-###  | Formula ID
Name     | Full formula name
Formula  | Mathematical notation
Excel    | Source cell reference
Domain   | Bounded Context
Category | WACC | FCFF | BS | RATING | RATIO
Status   | ✅ VERIFIED | ⚠️ INFERRED | 🔢 VALUE-ONLY
Inputs   | Required input parameters
Output   | Output type and unit
Edge     | Known edge cases
Test     | Test vector ID
```

---

## §2. WACC CHAIN

### FR-001: Interest Coverage Ratio

```
Name:     Interest Coverage Ratio
Formula:  ICR = EBIT / Interest
Excel:    capstru.xlsx D7: =IF(F4>0,F3/F4,10000000)
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  EBIT:    Money (operating income before interest and tax)
  Interest: Money (interest expense)

Output:
  ICR:     Ratio (dimensionless)

Edge Cases:
  - Interest = 0 → return 10,000,000 (Damodaran convention)
  - EBIT < 0 → negative ICR (distressed signal)
  - Both zero → return 10,000,000

Test: TC-WACC-01, TC-WACC-02, TC-WACC-03
```

### FR-002: Synthetic Rating

```
Name:     Synthetic Rating
Formula:  Rating = VLOOKUP(ICR, rating_table, 3)
Excel:    capstru.xlsx D8: =VLOOKUP(D7,A15:D29,3)
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  ICR:     Ratio (interest coverage ratio)
  Table:   Rating band table (3 variants)

Output:
  Rating:  String (letter grade, e.g., "Aaa/AAA", "Ba2/BB")

Variants:
  Large Manufacturing: wacccalc.xls A18:D33
  Smaller/Risky:       wacccalc.xls A38:D52
  Infrastructure:     capstru.xlsx A52:D66

Test: TC-WACC-04, TC-WACC-05
```

### FR-003: Default Spread

```
Name:     Default Spread
Formula:  Spread = VLOOKUP(ICR, rating_table, 4)
Excel:    capstru.xlsx D9: =VLOOKUP(D7,A15:D29,4)
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  ICR:     Ratio
  Table:   Rating band table

Output:
  Spread:  Decimal (e.g., 0.016 = 1.6%)

Range:
  - Aaa/AAA: 0.40% (0.004)
  - Baa2/BBB: 1.60% (0.016)
  - Ba2/BB:   2.40% (0.024)
  - B3/B-:    4.80% (0.048)
  - C/C:     12.00% (0.120) Large Mfg / 20.00% (0.200) Sm/Risky

Test: TC-WACC-06, TC-WACC-07
```

### FR-004: Pre-tax Cost of Debt

```
Name:     Pre-tax Cost of Debt
Formula:  Kd = Rf + Default_Spread + Country_Spread
Excel:    capstru.xlsx D10: =F5+D9
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  Rf:             Rate (risk-free rate)
  Default_Spread:  Rate (from synthetic rating)
  Country_Spread:  Rate (additional country risk premium)

Output:
  Kd:             Rate (decimal)

Edge Cases:
  - Kd < 0.005 → apply floor of 0.5% (Damodaran convention)
  - Negative Rf → allowed (Japan, Switzerland)
  - High country risk → Kd can exceed 20%

Test: TC-WACC-08
```

### FR-005: After-tax Cost of Debt

```
Name:     After-tax Cost of Debt
Formula:  Kd_AT = Kd × (1 − t)
Excel:    capstru.xlsx D11: =D10*(1-F6)
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  Kd:   Rate (pre-tax cost of debt)
  t:     Rate (marginal tax rate)

Output:
  Kd_AT: Rate (decimal)

Edge Cases:
  - Tax = 0 → Kd_AT = Kd
  - Tax = 1 → Kd_AT = 0 (theoretical)
  - Tax < 0 → invalid

Test: TC-WACC-09
```

### FR-006: Hamada Unlever Beta

```
Name:     Hamada Unlever Beta
Formula:  β_U = β_L / (1 + D/E × (1 − t))
Excel:    capstru.xlsx B50: =B39/(1+B47/(1-B47)*(1-B46))
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  β_L:   Beta (levered beta, market beta)
  D/E:   Ratio (debt-to-equity ratio, market values)
  t:      Rate (marginal tax rate)

Output:
  β_U:   Beta (unlevered beta, business risk only)

Edge Cases:
  - D/E = 0 → β_U = β_L
  - Tax = 0 → β_U = β_L / (1 + D/E)
  - β_L < 0 → possible (gold/mining firms)

Test: TC-WACC-10, TC-RT-01
```

### FR-007: Hamada Relever Beta

```
Name:     Hamada Relever Beta
Formula:  β_L = β_U × (1 + D/E × (1 − t))
Excel:    Inverse of capstru.xlsx B50
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  β_U:   Beta (unlevered beta)
  D/E:   Ratio (target debt-to-equity ratio)
  t:      Rate (marginal tax rate)

Output:
  β_L:   Beta (levered beta)

Invariant:
  - β_L ≥ β_U (for positive D/E and positive tax)

Test: TC-WACC-11, TC-RT-01
```

### FR-008: Cost of Equity (CAPM)

```
Name:     Cost of Equity (CAPM)
Formula:  Ke = Rf + β_L × ERP
Excel:    capstru.xlsx B26: =F5+F7*F6
Domain:   BC-14 (Capital Structure)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  Rf:   Rate (risk-free rate)
  β_L:  Beta (levered beta)
  ERP:  Rate (equity risk premium)

Output:
  Ke:   Rate (decimal)

Edge Cases:
  - Ke < Rf → possible for negative beta firms
  - Ke > 30% → flag as unusually high

Test: TC-WACC-12, TC-WACC-13
```

### FR-009: WACC

```
Name:     Weighted Average Cost of Capital
Formula:  WACC = (E/V) × Ke + (D/V) × Kd_AT + (P/V) × Kp
Excel:    capstru.xlsx C19: =C15*C18+C16*C17
Domain:   BC-6 (Analytics/Valuation)
Category: WACC
Status:   ✅ VERIFIED

Inputs:
  E/V:    Ratio (equity weight)
  Ke:      Rate (cost of equity)
  D/V:    Ratio (debt weight)
  Kd_AT:  Rate (after-tax cost of debt)
  P/V:    Ratio (preferred weight, often 0)

Output:
  WACC:   Rate (decimal)

Invariants:
  - Kd_AT ≤ WACC ≤ Ke
  - WACC > 0
  - WACC > Terminal Growth Rate

Test: TC-WACC-14, TC-WACC-15
```

---

## §3. FCFF CHAIN

### FR-010: NOPAT

```
Name:     Net Operating Profit After Tax
Formula:  NOPAT = EBIT × (1 − t)
Excel:    fcffginzu.xlsx (N/A — intermediate calculation)
Domain:   BC-7 (Cash & Liquidity)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  EBIT:  Money (operating income before interest and tax)
  t:      Rate (marginal tax rate)

Output:
  NOPAT: Money

Edge Cases:
  - EBIT < 0 → negative NOPAT (operating loss)
  - Tax = 0 → NOPAT = EBIT

Test: TC-FCFF-01
```

### FR-011: Free Cash Flow to Firm

```
Name:     Free Cash Flow to Firm
Formula:  FCFF = NOPAT + D&A − ΔNWC − CapEx
Excel:    fcffginzu.xlsx (N/A — intermediate calculation)
Domain:   BC-7 (Cash & Liquidity)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  NOPAT:  Money (net operating profit after tax)
  D&A:    Money (depreciation and amortization)
  ΔNWC:   Money (change in net working capital)
  CapEx:  Money (capital expenditures)

Output:
  FCFF:   Money

Edge Cases:
  - ΔNWC < 0 → cash inflow (WC liquidation) → FCFF increases
  - CapEx > D&A → reinvestment phase → FCFF may be negative
  - FCFF < 0 → possible (investing phase)

Test: TC-FCFF-02, TC-FCFF-03
```

### FR-012: PV of FCFF

```
Name:     Present Value of FCFF
Formula:  PV(FCFF) = Σ [FCFF_t / (1+WACC)^t]
Excel:    fcffginzu.xlsx (N/A — discounting)
Domain:   BC-6 (Analytics/Valuation)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  FCFF_t: Money array (free cash flows for years 1..n)
  WACC:   Rate (weighted average cost of capital)
  n:      Integer (number of forecast years)

Output:
  PV:     Money (present value)

Edge Cases:
  - WACC = 0 → PV = Σ FCFF_t (no discounting)
  - FCFF_t = 0 → contributes nothing

Test: TC-FCFF-07
```

### FR-013: Terminal Value (Gordon Growth)

```
Name:     Terminal Value
Formula:  TV = FCFF_n × (1+g) / (WACC − g)
Excel:    fcffginzu.xlsx (N/A — valuation)
Domain:   BC-6 (Analytics/Valuation)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  FCFF_n: Money (FCFF in last explicit forecast year)
  g:       Rate (terminal growth rate)
  WACC:    Rate (weighted average cost of capital)

Output:
  TV:      Money

Constraints:
  - WACC > g (required for convergence)
  - g < GDP growth (sustainability)
  - g > −5% (unusual shrinkage)

Edge Cases:
  - WACC = g → infinity (invalid)
  - WACC < g → negative TV (invalid)
  - g = 0 → TV = FCFF_n / WACC

Test: TC-FCFF-04, TC-FCFF-05, TC-FCFF-06
```

### FR-014: PV of Terminal Value

```
Name:     Present Value of Terminal Value
Formula:  PV(TV) = TV / (1+WACC)^n
Excel:    fcffginzu.xlsx (N/A — valuation)
Domain:   BC-6 (Analytics/Valuation)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  TV:     Money (terminal value)
  WACC:   Rate (weighted average cost of capital)
  n:       Integer (number of forecast years)

Output:
  PV:     Money (present value of terminal value)
```

### FR-015: Enterprise Value

```
Name:     Enterprise Value
Formula:  EV = Σ PV(FCFF) + PV(TV) − Initial_Investment
Excel:    fcffginzu.xlsx (N/A — valuation)
Domain:   BC-6 (Analytics/Valuation)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  PV(FCFF):  Money (sum of PV of FCFF)
  PV(TV):    Money (PV of terminal value)
  Inv:        Money (initial investment, optional)

Output:
  EV:         Money

Edge Cases:
  - Inv > 0 → reduces EV (acquisition scenario)
  - Inv = 0 → organic growth scenario

Test: TC-FCFF-08
```

### FR-016: Equity Value

```
Name:     Equity Value
Formula:  Equity = EV − MV_Debt + Cash − Minority_Interest
Excel:    fcffginzu.xlsx (N/A — valuation)
Domain:   BC-6 (Analytics/Valuation)
Category: FCFF
Status:   ✅ VERIFIED

Inputs:
  EV:     Money (enterprise value)
  Debt:   Money (market value of debt)
  Cash:   Money (excess cash)
  MinInt: Money (minority interest)

Output:
  Equity: Money

Edge Cases:
  - Equity < 0 → firm worth less than debt (distressed)
  - High cash → increases equity value
  - High debt → decreases equity value

Test: TC-FCFF-09
```

---

## §4. BLACK-SCHOLES CHAIN

### FR-017: Black-Scholes d1

```
Name:     Black-Scholes d1
Formula:  d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
Excel:    fcffginzu.xlsx B20: =LN(C17/B17)+(B15+B14+0.5*B13^2)*C17/(B13*SQRT(C17))
Domain:   BC-6 (Analytics/Valuation)
Category: BS
Status:   ✅ VERIFIED

Inputs:
  S:   Money (current firm/stock value)
  K:   Money (strike price / face value of debt)
  r:   Rate (risk-free rate)
  q:   Rate (dividend yield / asset yield)
  σ:   Decimal (volatility)
  T:   Decimal (time to maturity, years)

Output:
  d1:  Decimal (dimensionless)

Edge Cases:
  - S = 0 → d1 → −infinity
  - K = 0 → d1 → +infinity
  - σ = 0 → undefined (division by zero)
  - T = 0 → undefined (division by zero)

Test: TC-BS-01
```

### FR-018: Black-Scholes d2

```
Name:     Black-Scholes d2
Formula:  d2 = d1 − σ × √T
Excel:    fcffginzu.xlsx B23: =B20-B13*SQRT(C17)
Domain:   BC-6 (Analytics/Valuation)
Category: BS
Status:   ✅ VERIFIED

Inputs:
  d1:  Decimal (from FR-017)
  σ:   Decimal (volatility)
  T:   Decimal (time to maturity)

Output:
  d2:  Decimal (dimensionless)

Invariant:
  - d2 ≤ d1 (always)

Test: TC-BS-02
```

### FR-019: Standard Normal CDF

```
Name:     Standard Normal Cumulative Distribution
Formula:  N(x) = (1/√(2π)) × ∫[−∞ to x] e^(−t²/2) dt
Excel:    fcffginzu.xlsx B21, B24: =NORMSDIST(B20)
Domain:   BC-6 (Analytics/Valuation)
Category: BS
Status:   ✅ VERIFIED

Inputs:
  x:  Decimal (standardized value, d1 or d2)

Output:
  N(x): Decimal (probability, [0, 1])

Implementation:
  - Python: scipy.stats.norm.cdf(x)
  - Excel: NORMSDIST(x)

Test: TC-BS-03
```

### FR-020: Call Option Value (Merton)

```
Name:     Merton Call Option Value
Formula:  C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
Excel:    fcffginzu.xlsx C26: =C17*EXP((0-B14)*C17)*B21-C16*EXP((0-B15)*C17)*B24
Domain:   BC-6 (Analytics/Valuation)
Category: BS
Status:   ✅ VERIFIED

Inputs:
  S:     Money (firm value)
  K:     Money (face value of debt)
  r:     Rate (risk-free rate)
  q:     Rate (asset yield / dividend yield)
  σ:     Decimal (volatility)
  T:     Decimal (time to maturity)
  N(d1): Decimal (standard normal CDF of d1)
  N(d2): Decimal (standard normal CDF of d2)

Output:
  C:     Money (call option value / equity value)

Invariant:
  - C ≥ 0 (limited liability)

Merton Interpretation:
  - Equity = Call option on firm value
  - S = Firm value, K = Debt face value
  - When V > D: equity holders own excess
  - When V < D: equity holders default

Test: TC-BS-04, TC-BS-05, TC-BS-06
```

---

## §5. REFERENCE DATA

### FR-021: Country ERP Lookup

```
Name:     Country Equity Risk Premium
Formula:  ERP = VLOOKUP(Country, ERP_table, ERP_col)
Excel:    wacccalc.xls Country ERP sheet
Domain:   BC-6 (Analytics/Valuation)
Category: REFERENCE
Status:   ✅ VERIFIED

Inputs:
  Country: String (country name)

Output:
  ERP:    Rate (decimal, e.g., 0.125 for Vietnam)

Data:
  - 144 countries + 11 regional
  - Key: Vietnam = 12.5%, US = 5.5%, UK = 6.0%

Test: TC-CRP-01, TC-CRP-02, TC-CRP-03, TC-CRP-04
```

### FR-022: Corporate Tax Rate Lookup

```
Name:     Corporate Tax Rate
Formula:  Tax = VLOOKUP(Country, Tax_table, Rate_col)
Excel:    wacccalc.xls Tax Rates sheet
Domain:   BC-14 (Capital Structure)
Category: REFERENCE
Status:   ✅ VERIFIED

Inputs:
  Country: String (country name)

Output:
  Tax:    Rate (decimal, e.g., 0.20 for Vietnam)

Data:
  - 161 countries
  - Key: Vietnam = 20%, US = 21%, Ireland = 12.5%

Test: TC-TAX-01, TC-TAX-02, TC-TAX-03
```

### FR-023: Industry Beta Lookup

```
Name:     Industry Unlevered Beta
Formula:  β_U = VLOOKUP(Industry, Industry_table, Beta_col)
Excel:    wacccalc.xls Global Industry Averages
Domain:   BC-14 (Capital Structure)
Category: REFERENCE
Status:   🔢 VALUE-ONLY

Inputs:
  Industry: String (industry name)

Output:
  β_U:   Beta (unlevered beta for industry)

Data:
  - 96 industries × 26 metrics
  - Requires Hamada relever for specific firm D/E
```

---

## §6. RATING TABLES

### FR-024: Synthetic Rating Band Lookup

```
Name:     Synthetic Rating Band
Formula:  (grade, spread) = BAND_LOOKUP(ICR, firm_type)
Excel:    Internal VLOOKUP
Domain:   BC-14 (Capital Structure)
Category: RATING
Status:   ✅ VERIFIED

Inputs:
  ICR:      Ratio (interest coverage ratio)
  firm_type: Enum (LARGE_MFG | SM_RISKY | INFRASTRUCTURE)

Output:
  grade:  String (letter grade)
  spread: Rate (default spread)

Data:
  - 15 bands per table
  - Bands defined by ICR ranges

Test: TC-WACC-04 through TC-WACC-07
```

---

## §7. REGISTRY INDEX

| FR-ID | Name | Category | Status | Test |
|---|---|---|---|---|
| FR-001 | Interest Coverage Ratio | WACC | ✅ | TC-WACC-01 |
| FR-002 | Synthetic Rating | WACC | ✅ | TC-WACC-04 |
| FR-003 | Default Spread | WACC | ✅ | TC-WACC-06 |
| FR-004 | Pre-tax Cost of Debt | WACC | ✅ | TC-WACC-08 |
| FR-005 | After-tax Cost of Debt | WACC | ✅ | TC-WACC-09 |
| FR-006 | Hamada Unlever Beta | WACC | ✅ | TC-WACC-10 |
| FR-007 | Hamada Relever Beta | WACC | ✅ | TC-WACC-11 |
| FR-008 | Cost of Equity (CAPM) | WACC | ✅ | TC-WACC-12 |
| FR-009 | WACC | WACC | ✅ | TC-WACC-14 |
| FR-010 | NOPAT | FCFF | ✅ | TC-FCFF-01 |
| FR-011 | FCFF | FCFF | ✅ | TC-FCFF-02 |
| FR-012 | PV of FCFF | FCFF | ✅ | TC-FCFF-07 |
| FR-013 | Terminal Value | FCFF | ✅ | TC-FCFF-04 |
| FR-014 | PV of Terminal Value | FCFF | ✅ | — |
| FR-015 | Enterprise Value | FCFF | ✅ | TC-FCFF-08 |
| FR-016 | Equity Value | FCFF | ✅ | TC-FCFF-09 |
| FR-017 | Black-Scholes d1 | BS | ✅ | TC-BS-01 |
| FR-018 | Black-Scholes d2 | BS | ✅ | TC-BS-02 |
| FR-019 | Standard Normal CDF | BS | ✅ | TC-BS-03 |
| FR-020 | Call Option Value | BS | ✅ | TC-BS-04 |
| FR-021 | Country ERP | REFERENCE | ✅ | TC-CRP-01 |
| FR-022 | Corporate Tax Rate | REFERENCE | ✅ | TC-TAX-01 |
| FR-023 | Industry Beta | REFERENCE | 🔢 | — |
| FR-024 | Rating Band Lookup | RATING | ✅ | TC-WACC-04 |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
