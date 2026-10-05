# 15 — FINANCIAL METRIC DEFINITIONS

> **Artifact**: 15_FINANCIAL_METRIC_DEFINITIONS
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Canonical definitions of every financial metric with accounting meaning and formula
> **Scope**: 50+ metrics from WACC, FCFF, EVA, Options, Ratios

---

## §1. HOW TO READ

Each entry:
```
METRIC-ID: Short code
Name: Full name
Formula: Mathematical definition
Excel: Verified source cell
Accounting Meaning: What this measures and why
Data Source: Where the inputs come from
Output Unit: What the metric represents
Edge Cases: How to handle invalid inputs
```

---

## §2. WACC METRICS

### WM-01: Interest Coverage Ratio (ICR)

```
Formula:    ICR = EBIT / Interest_Expense
Excel:      capstru.xlsx Default Spreads D7: =IF(F4>0,F3/F4,10000000)
Unit:       ratio (dimensionless)

Accounting Meaning:
  Measures how many times operating income covers interest obligations.
  Higher ICR = more comfortable interest payment buffer.
  Lenders and bondholders use ICR to assess debt service capacity.

Data Source:
  EBIT:      Income Statement — Operating Income (before interest & tax)
  Interest:  Income Statement — Interest Expense (long-term for financial firms)

Interpretation:
  ICR > 6.5   → Investment Grade (Aaa/AAA), lowest default risk
  ICR 3.0-6.5 → Speculative Grade (Ba/BB to B/B)
  ICR < 3.0   → High Yield / Distressed
  ICR = 0     → No EBIT
  ICR < 0     → Negative EBIT (distressed)

Edge Cases:
  Interest = 0    → Return 10,000,000 (no debt = no risk)
  EBIT = 0        → ICR = 0
  EBIT < 0        → Negative ICR (operating loss)
```

### WM-02: Synthetic Rating

```
Formula:    Rating = VLOOKUP(ICR, rating_table, 3)
Excel:      capstru.xlsx D8: =VLOOKUP(D7,A15:D29,3)
Unit:       letter grade (e.g., "Aaa/AAA", "Ba2/BB")

Accounting Meaning:
  A proxy credit rating based on financial ratios rather than
  rating agency grades. Reflects default probability implied by ICR.
  Used when a firm doesn't have a public rating.

Data Source:
  ICR:         From WM-01
  Firm Type:    Large Mfg | Sm-Risky | Infrastructure
  Rating Table: Damodaran rating band tables (15 bands each)

Three Variants:
  Large Manufacturing: wacccalc.xls A18:D33 — standard thresholds
  Smaller/Risky:       wacccalc.xls A38:D52 — shifted higher (higher risk)
  Infrastructure:      capstru.xlsx A52:D66 — same as Large Mfg

Interpretation:
  Aaa/AAA → Near-certain payment
  Baa2/BBB → Medium grade, lowest investment grade
  Ba1/BB+ → Speculative, significant risk
  B3/B-   → High yield, default possible
  C/C     → Distressed, default likely
```

### WM-03: Default Spread

```
Formula:    Spread = VLOOKUP(ICR, rating_table, 4)
Excel:      capstru.xlsx D9: =VLOOKUP(D7,A15:D29,4)
Unit:       decimal (e.g., 0.004 = 0.40%)

Accounting Meaning:
  The credit spread over the risk-free rate implied by the synthetic rating.
  Represents the extra yield demanded by bondholders for default risk.
  Used to estimate the cost of new debt issuance.

Range: 0.004 (Aaa) to 0.200 (C/C)
  Aaa/AAA: 0.40% spread
  Baa2/BBB: 1.60% spread
  Ba2/BB:   2.40% spread
  B3/B-:    7.00% spread
  C/C:     12.00% spread (Large Mfg), 20.00% (Sm-Risky)
```

### WM-04: Pre-tax Cost of Debt (Kd)

```
Formula:    Kd = Rf + Default_Spread + Country_Default_Spread
Excel:      capstru.xlsx D10: =F5+D9
Unit:       decimal (e.g., 0.029 = 2.9%)

Accounting Meaning:
  The yield demanded by debt investors before tax adjustment.
  Composed of: risk-free base + credit risk premium + country risk premium.
  Represents the market cost of issuing new debt.

Data Source:
  Rf:              10-year government bond yield (e.g., US Treasury)
  Default Spread:  From WM-03
  Country Spread:  Additional spread for country risk (0 for domestic)

Edge Cases:
  Kd < 0.005  → Apply floor of 0.5% (Damodaran convention)
  Negative Rf  → Allowed (Japan, Switzerland)
  High country risk → Kd can exceed 20%
```

### WM-05: After-tax Cost of Debt (Kd_AT)

```
Formula:    Kd_AT = Kd × (1 − t)
Excel:      capstru.xlsx D11: =D10*(1-F6)
Unit:       decimal (e.g., 0.0174 = 1.74%)

Accounting Meaning:
  The tax-deductibility of interest reduces the effective cost of debt.
  Tax shield = Kd × t — reduces WACC.
  This is why high-leverage firms often have lower WACC.

Data Source:
  Kd:   From WM-04
  Tax:   Marginal corporate tax rate (from country lookup)

Edge Cases:
  Tax = 0     → Kd_AT = Kd (no tax benefit)
  Tax = 1     → Kd_AT = 0 (theoretical, no after-tax cost)
  Tax < 0     → Invalid (tax cannot be negative)
```

### WM-06: Unlevered Beta (β_U)

```
Formula:    β_U = β_L / (1 + D/E × (1 − t))
Excel:      capstru.xlsx Optimal CS B50: =B39/(1+B47/(1-B47)*(1-B46))
Unit:       decimal (dimensionless)

Accounting Meaning:
  Beta measuring only BUSINESS RISK (operating risk).
  Removes the effect of capital structure — useful for comparing firms
  regardless of how they are financed.
  Derived by "unleveraging" observed market beta.

Data Source:
  β_L:     Observed market beta (from regression)
  D/E:     Debt-to-Equity ratio (market values)
  Tax:     Marginal tax rate

Interpretation:
  β_U < 1    → Less risky than market (e.g., Utilities, Consumer Staples)
  β_U = 1    → Same risk as market
  β_U > 1    → More risky than market (e.g., Tech, Financials)
  β_U = 0    → No business risk (hypothetical)

Edge Cases:
  D/E = 0    → β_U = β_L (no leverage = no difference)
  Tax = 0    → β_U = β_L / (1 + D/E)
  β_L < 0    → Invalid for standard CAPM (negative beta firms)
```

### WM-07: Levered Beta (β_L)

```
Formula:    β_L = β_U × (1 + D/E × (1 − t))
Excel:      Derived from inverse of B50
Unit:       decimal (dimensionless)

Accounting Meaning:
  Beta that includes both BUSINESS RISK and FINANCIAL RISK.
  Higher D/E → higher β_L → higher cost of equity.
  Used in CAPM to compute cost of equity for a firm with specific leverage.

Data Source:
  β_U:    From industry lookup (wacccalc.xls) or WM-06
  D/E:    Target or current capital structure
  Tax:    Marginal tax rate

Interpretation:
  β_L ≥ β_U always (under positive tax, positive D/E)
  Higher D/E → higher β_L → higher Ke → higher WACC
```

### WM-08: Cost of Equity (Ke) — CAPM

```
Formula:    Ke = Rf + β_L × ERP
Excel:      capstru.xlsx Cost of Capital B26: =F5+F7*F6
Unit:       decimal (e.g., 0.0881 = 8.81%)

Accounting Meaning:
  The return required by equity investors given the systematic risk they bear.
  CAPM decomposes required return into: risk-free + risk premium.
  Equity is always more expensive than debt because equity bears more risk.

Data Source:
  Rf:     10-year government bond yield
  β_L:    From WM-07 or industry lookup
  ERP:    Equity Risk Premium (from country or global lookup)

Interpretation:
  Ke > WACC always (equity is riskier than debt)
  Ke can be lower than Kd in extreme leverage scenarios
  For low-beta firms: Ke may be close to Rf
```

### WM-09: Weighted Average Cost of Capital (WACC)

```
Formula:    WACC = (E/V) × Ke + (D/V) × Kd_AT + (P/V) × Kp
Excel:      wacccalc.xls Global Industry Averages M column
             capstru.xlsx Cost of Capital C19: =C15*C18+C16*C17
Unit:       decimal (e.g., 0.0916 = 9.16%)

Accounting Meaning:
  The blended required return across all capital providers.
  The hurdle rate for investment decisions — a project must earn
  more than WACC to create shareholder value.
  Represents the opportunity cost of capital.

Data Source:
  E, D, P: Market values of equity, debt, preferred
  Ke:       From WM-08
  Kd_AT:    From WM-05
  Kp:       Cost of preferred (usually lower than Ke)

Interpretation:
  WACC = 7-10% → typical for stable large-cap firms
  WACC > 12%  → high-risk firms or industries
  WACC < 5%   → regulated utilities, low-risk

Invariant Checks:
  Kd_AT ≤ WACC ≤ Ke
  WACC must be positive
  WACC > terminal_growth_rate (for DCF convergence)
```

---

## §3. FCFF METRICS

### FM-01: NOPAT (Net Operating Profit After Tax)

```
Formula:    NOPAT = EBIT × (1 − t)
Unit:       $M

Accounting Meaning:
  Operating profit after tax but BEFORE interest.
  Represents cash earnings from operations if financed entirely by equity.
  Used as starting point for FCFF calculation.

Data Source:
  EBIT: Income Statement — Operating Income
  Tax:  Marginal tax rate

Edge Cases:
  EBIT < 0  → Negative NOPAT (operating loss)
  Tax = 0    → NOPAT = EBIT
```

### FM-02: Free Cash Flow to Firm (FCFF)

```
Formula:    FCFF = NOPAT + D&A − ΔNWC − CapEx
Unit:       $M

Accounting Meaning:
  Cash generated by operations that is available to ALL capital providers
  (debt holders + equity holders + preferred holders).
  After reinvestment in working capital and fixed assets.
  This is the cash available for debt repayment, dividends, buybacks.

Data Source:
  NOPAT:  From FM-01
  D&A:    Income Statement / Cash Flow Statement
  ΔNWC:   Balance Sheet change in working capital
  CapEx:  Cash Flow Statement / Balance Sheet

Components:
  + EBIT × (1 − Tax)     — After-tax operating earnings
  + Depreciation & Amortization — Non-cash add-back
  − ΔNWC                  — Investment in working capital
  − Capital Expenditures  — Investment in fixed assets

Edge Cases:
  ΔNWC < 0   → Working capital liquidation → FCFF increases
  D&A > CapEx → Growth firm investing less than non-cash earnings
  CapEx > D&A → Reinvestment phase → FCFF may be negative
```

### FM-03: PV of FCFF

```
Formula:    PV(FCFF) = Σ [FCFF_t / (1+WACC)^t]
Unit:       $M

Accounting Meaning:
  Present value of the explicit forecast period cash flows.
  Discounted at WACC because these cash flows accrue to ALL capital providers.

Data Source:
  FCFF_t:  From FM-02 for years 1..n
  WACC:    From WM-09

Interpretation:
  Higher WACC → lower PV (more risk, more discounting)
  Longer forecast → lower PV of each year
```

### FM-04: Terminal Value (TV)

```
Formula:    TV = FCFF_n × (1+g) / (WACC − g)
Unit:       $M

Accounting Meaning:
  Value of the firm beyond the explicit forecast period.
  Assumes the firm grows at a sustainable rate "g" forever.
  Often 60-80% of total EV in high-growth scenarios.

Data Source:
  FCFF_n:  FCFF in last explicit forecast year
  g:        Sustainable long-term growth rate
  WACC:     From WM-09

Constraints:
  WACC > g  — Required for convergence
  g < GDP growth — Sustainable assumption
  g > 0     — Positive growth (shrinkage also valid but unusual)

Edge Cases:
  WACC = g   → Infinite TV → invalid
  WACC < g   → Negative TV → invalid
  g = 0      → TV = FCFF_n / WACC (zero-growth perpetuity)
```

### FM-05: PV of Terminal Value

```
Formula:    PV(TV) = TV / (1+WACC)^n
Unit:       $M

Accounting Meaning:
  Present value of terminal value discounted back to today.
  Most of the value in a high-growth firm comes from terminal value.

Data Source:
  TV:     From FM-04
  WACC:   From WM-09
  n:      Number of explicit forecast years
```

### FM-06: Enterprise Value (EV)

```
Formula:    EV = Σ PV(FCFF) + PV(TV) − Initial_Investment
Unit:       $M

Accounting Meaning:
  Total value of the business to ALL capital providers.
  = Value to equity holders + Value to debt holders − Cash
  = Market value of operating assets.

Data Source:
  PV(FCFF):  From FM-03
  PV(TV):    From FM-05
  Inv:        Optional upfront investment (for acquisitions)
```

### FM-07: Equity Value

```
Formula:    Equity = EV − MV_Debt + Cash − Minority_Interest
Unit:       $M

Accounting Meaning:
  Value attributable to common equity shareholders.
  This is what's divided by shares outstanding to get share price.
  EV minus net debt = equity value.

Data Source:
  EV:              From FM-06
  MV_Debt:         Market value of debt (or book value if no market price)
  Cash:             Excess (non-operating) cash
  Minority Interest: Book value of non-controlling interests

Edge Cases:
  Equity < 0     → Firm worth less than its debt → liquidation scenario
  High cash      → Increases equity value
  High debt      → Decreases equity value
```

---

## §4. EVA METRICS

### EM-01: Spread

```
Formula:    Spread = ROIC − WACC
Unit:       decimal (e.g., 0.02 = 2%)

Accounting Meaning:
  Difference between return on invested capital and cost of capital.
  Positive spread → firm creates value.
  Negative spread → firm destroys value.
```

### EM-02: Economic Value Added (EVA)

```
Formula:    EVA = Spread × Invested_Capital
Unit:       $M

Accounting Meaning:
  Dollar value of value creation (or destruction).
  If EVA > 0: firm earned more than its cost of capital.
  If EVA < 0: firm destroyed shareholder value.
```

---

## §5. BLACK-SCHOLES METRICS

### BM-01: d1

```
Formula:    d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
Excel:      fcffginzu.xlsx Option Value B20
Unit:       dimensionless

Meaning:
  The standardized measure of option moneyness adjusted for time and volatility.
  Higher d1 → more likely to be in-the-money.
  d1 > 0 → call is more likely to be exercised.
```

### BM-02: d2

```
Formula:    d2 = d1 − σ × √T
Excel:      fcffginzu.xlsx Option Value B23
Unit:       dimensionless

Meaning:
  Risk-adjusted strike price measure.
  N(d2) = probability that option expires in-the-money under risk-neutral measure.
```

### BM-03: N(d1) and N(d2)

```
Formula:    N(x) = cumulative standard normal distribution
Excel:      fcffginzu.xlsx Option Value B21, B24: =NORMSDIST()
Unit:       dimensionless (probability)

Meaning:
  N(d1): Weight on stock in optimal hedge portfolio
  N(d2): Risk-neutral probability of exercise
  Both between 0 and 1
```

### BM-04: Call Value (Merton Model)

```
Formula:    C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
Excel:      fcffginzu.xlsx Option Value C26
Unit:       $M (equity value)

Meaning (Merton Model):
  Equity = Call option on firm assets
  S  = Firm value (V)
  K  = Face value of debt (strike price)
  σ  = Volatility of firm value
  r  = Risk-free rate
  q  = Dividend yield (or asset yield)

Interpretation:
  Equity value as option: when firm value exceeds debt, equity holders own the excess
  When firm value < debt, equity holders default and walk away
  Maximum loss = initial investment (limited liability)
```

---

## §6. RATIO METRICS

### RM-01: Debt-to-Equity (D/E)

```
Formula:    D/E = MV_Debt / MV_Equity
Unit:       decimal (e.g., 0.25 = 25% D/E)
```

### RM-02: Debt-to-Capital (D/C)

```
Formula:    D/C = MV_Debt / (MV_Debt + MV_Equity)
Unit:       decimal (e.g., 0.20 = 20% D/C)
```

### RM-03: ROIC

```
Formula:    ROIC = NOPAT / Invested_Capital
Unit:       decimal (e.g., 0.12 = 12%)
```

### RM-04: ROE

```
Formula:    ROE = Net_Income / Book_Equity
Unit:       decimal
```

---

## §7. DEFINITION → FORMULA → SOURCE TABLE

| Metric ID | Name | Formula | Excel Source | Status |
|---|---|---|---|---|
| WM-01 | ICR | EBIT / Interest | capstru.xlsx D7 | ✅ openpyxl |
| WM-02 | Synthetic Rating | VLOOKUP(ICR,table,3) | capstru.xlsx D8 | ✅ openpyxl |
| WM-03 | Default Spread | VLOOKUP(ICR,table,4) | capstru.xlsx D9 | ✅ openpyxl |
| WM-04 | Pre-tax Kd | Rf + Spread + CtrySpread | capstru.xlsx D10 | ✅ openpyxl |
| WM-05 | After-tax Kd | Kd × (1−t) | capstru.xlsx D11 | ✅ openpyxl |
| WM-06 | Unlevered Beta | β_L / (1+D/E×(1−t)) | capstru.xlsx B50 | ✅ openpyxl |
| WM-07 | Levered Beta | β_U × (1+D/E×(1−t)) | inverse of B50 | ✅ derived |
| WM-08 | Cost of Equity | Rf + β_L × ERP | capstru.xlsx B26 | ✅ openpyxl |
| WM-09 | WACC | E/V×Ke + D/V×Kd_AT | wacccalc.xls M | 🔢 xlrd |
| FM-01 | NOPAT | EBIT × (1−t) | fcffginzu.xlsx | ✅ openpyxl |
| FM-02 | FCFF | NOPAT+D&A−ΔNWC−CapEx | fcffginzu.xlsx | ✅ openpyxl |
| FM-03 | PV(FCFF) | Σ CF/(1+WACC)^t | fcffginzu.xlsx | ✅ openpyxl |
| FM-04 | Terminal Value | FCF_n×(1+g)/(WACC−g) | fcffginzu.xlsx | ✅ openpyxl |
| FM-06 | EV | PV(FCFF)+PV(TV) | fcffginzu.xlsx | ✅ openpyxl |
| FM-07 | Equity Value | EV−Debt+Cash−MinInt | fcffginzu.xlsx | ✅ openpyxl |
| BM-01 | d1 | [ln(S/K)+(r+q+σ²/2)T]/(σ√T) | fcffginzu.xlsx B20 | ✅ openpyxl |
| BM-02 | d2 | d1−σ√T | fcffginzu.xlsx B23 | ✅ openpyxl |
| BM-03 | N(d1),N(d2) | NORMSDIST() | fcffginzu.xlsx B21,B24 | ✅ openpyxl |
| BM-04 | Call Value | S·e^(−qT)·N(d1)−K·e^(−rT)·N(d2) | fcffginzu.xlsx C26 | ✅ openpyxl |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
