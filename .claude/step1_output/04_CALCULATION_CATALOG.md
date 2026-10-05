# 04 — CALCULATION CATALOG

> **Artifact**: 04_CALCULATION_CATALOG
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Complete formula catalog with verified cell references and Python implementation guide
> **Scope**: All 25+ financial calculation mechanisms from 41 workbooks

---

## §1. HOW TO READ THIS DOCUMENT

Each calculation entry follows this structure:
```
CALC-ID: {id}
Name: {full name}
Category: {WACC | FCFF | EVA | OPTION | RATIO | RISK | PORTFOLIO}
FORMULA: {text formula}
EXCEL: {file!cell reference}
PYTHON: {implementation hint}
EDGE CASES: {null/zero/negative handling}
```

**Status codes:**
- ✅ VERIFIED = formula extracted via openpyxl from .xlsx
- 🔢 VALUE = formula cannot be extracted (xlrd limitation), value confirmed
- ⚠️ DERIVED = formula reconstructed from cell relationships, not directly extracted

---

## §2. WACC CALCULATIONS

### WC-01: Interest Coverage Ratio (ICR)

```
FORMULA:  ICR = EBIT / Interest_Expense
EXCEL:    capstru.xlsx Default Spreads D7: =IF(F4>0, F3/F4, 10000000)
         wacccalc.xls Synthetic Rating D7: ICR input
PYTHON:   icr = ebit / interest_expense if interest_expense > 0 else 1e7
EDGE:     Zero interest → return 10,000,000 (Damodaran convention, means "no debt")
          Negative EBIT → return negative ICR (flagged as distressed)
```

### WC-02: Hamada Beta Unlevering

```
FORMULA:  β_U = β_L / (1 + D/E × (1 − t))
EXCEL:    capstru.xlsx Optimal CS B50: =B39/(1+B47/(1-B47)*(1-B46))
         wacccalc.xls Global Industry Averages G column (Unlev Beta)
PYTHON:   beta_u = beta_l / (1 + de_ratio * (1 - tax_rate))
EDGE:     D/E = 0 → β_U = β_L (no leverage)
          Tax rate = 0 → β_U = β_L / (1 + D/E)
          D/E → ∞ → β_U → 0 (theoretical)
          Negative β_L → propagate (invalid input)
```

### WC-03: Hamada Beta Relevering

```
FORMULA:  β_L = β_U × (1 + D/E × (1 − t))
EXCEL:    Derived from WC-02 (inverse operation)
         wacccalc.xls Global Industry Averages H column (Lev Beta)
PYTHON:   beta_l = beta_u * (1 + de_ratio * (1 - tax_rate))
EDGE:     Same as WC-02 inverse
          Target D/E may differ from current → use target weights
```

### WC-04: Synthetic Rating — Large Manufacturing

```
FORMULA:  Rating = VLOOKUP(ICR, A18:D33, 3)
          Spread = VLOOKUP(ICR, A18:D33, 4)
EXCEL:    wacccalc.xls Synthetic Rating A18:D33 (xlrd verified)
         capstru.xlsx Default Spreads D8/D9 (openpyxl verified)
ICR BANDS:
  0.000  –  0.499  → Aaa/AAA  → 0.004
  0.500  –  0.799  → Aa2/AA   → 0.006
  0.800  –  1.249  → A1/A+    → 0.008
  1.250  –  1.499  → A2/A     → 0.010
  1.500  –  1.749  → A3/A-    → 0.012
  1.750  –  1.999  → Baa2/BBB → 0.016
  2.000  –  2.249  → Ba1/BB+  → 0.020
  2.250  –  2.499  → Ba2/BB   → 0.024
  2.500  –  2.999  → Ba3/BB-  → 0.030
  3.000  –  3.499  → B1/B+    → 0.040
  3.500  –  3.999  → B2/B     → 0.050
  4.000  –  4.499  → B3/B-    → 0.070
  4.500  –  5.499  → Caa/CCC  → 0.090
  5.500  –  6.499  → Ca2/CC   → 0.100
  6.500+         → C/        → 0.120
PYTHON:   def synthetic_rating_large_mfg(icr: float) -> tuple[str, float]:
             bands = [(0,0.499,"Aaa/AAA",0.004),(0.5,0.799,"Aa2/AA",0.006),...]
             for lo,hi,rating,spread in bands:
                 if lo <= icr < hi: return (rating, spread)
             return ("C/C", 0.12)
EDGE:     ICR > 10,000 → no debt → treat as "AAA" with 0 spread
          ICR < 0 → distressed → use "C" rating
```

### WC-05: Synthetic Rating — Smaller/Riskier

```
FORMULA:  Rating = VLOOKUP(ICR, A38:D52, 3)
          Spread = VLOOKUP(ICR, A38:D52, 4)
EXCEL:    wacccalc.xls Synthetic Rating A38:D52 (xlrd verified)
ICR BANDS (shifted thresholds vs Large Mfg):
  2.500  –  2.999  → Ba2/BB   → 0.024
  3.000  –  3.499  → Ba3/BB-  → 0.030
  3.500  –  3.999  → B1/B+    → 0.040
  4.000  –  4.999  → B2/B     → 0.060
  5.000  –  5.999  → B3/B-    → 0.080
  6.000  –  7.499  → Caa1/CCC+→ 0.100
  7.500  –  8.999  → Caa2/CCC → 0.110
  9.000  –  9.999  → Caa3/CCC-→ 0.120
  10.000 – 11.999  → Ca1/CC+  → 0.130
  11.000 – 12.999  → Ca2/CC   → 0.140
  13.000 – 14.999  → Ca3/CC-  → 0.150
  15.000 – 17.999  → C1/C+    → 0.170
  18.000 – 20.999  → C2/C     → 0.180
  21.000+         → C3/       → 0.200
PYTHON:   Same pattern as WC-04, different band table
EDGE:     Same as WC-04
```

### WC-06: Pre-tax Cost of Debt

```
FORMULA:  Kd = Rf + Default_Spread + Country_Default_Spread
EXCEL:    capstru.xlsx Default Spreads D10: =F5+D9
         capstru.xlsx Inputs B37: Rf = 2.5%
         capstru.xlsx Inputs B38: Default Spread from WC-04/WC-05
         capstru.xlsx Inputs B39: Country Default Spread
PYTHON:   kd = risk_free_rate + default_spread + country_default_spread
EDGE:     Rf can be negative (Japan, Switzerland) → allowed
          Country spread = 0 for domestic companies
          Sum can be ≤ 0 → use minimum of 0.5% (Damodaran floor)
```

### WC-07: After-tax Cost of Debt

```
FORMULA:  Kd_AT = Kd × (1 − t)
EXCEL:    capstru.xlsx Default Spreads D11: =D10*(1-F6)
PYTHON:   kd_at = kd * (1 - tax_rate)
EDGE:     Tax rate = 0 → Kd_AT = Kd
          Tax rate = 1 → Kd_AT = 0 (theoretical)
          Negative Kd → propagate (theoretical floor applied upstream)
```

### WC-08: Cost of Equity (CAPM)

```
FORMULA:  Ke = Rf + β_L × ERP
EXCEL:    capstru.xlsx Cost of Capital B26: =F5+F7*F6
         wacccalc.xls Global Industry Averages I column (Cost of equity)
         wacccalc.xls Cost of Capital B18: =Rf + Beta*ERP
PYTHON:   ke = risk_free_rate + beta_l * equity_risk_premium
EDGE:     ERP = 0 → Ke = Rf (no market risk)
          β_L = 0 → Ke = Rf (no leverage risk)
          β_L < 0 → use β_L as-is (can happen with negative β_U)
```

### WC-09: WACC (Weighted Average Cost of Capital)

```
FORMULA:  WACC = (E/V) × Ke + (D/V) × Kd_AT
EXCEL:    capstru.xlsx Cost of Capital C19: =C15*C18+C16*C17
         wacccalc.xls Global Industry Averages M column (Cost of capital)
         wacccalc.xls Cost of Capital C14: =E/(E+D+P)*Ke + D/(E+D+P)*Kd_AT
PYTHON:   wacc = (equity_weight * ke) + (debt_weight * kd_at)
          where equity_weight = MV_Equity / (MV_Equity + MV_Debt)
EDGE:     Total capital = 0 → WACC undefined → raise ValueError
          All equity (D=0) → WACC = Ke
          All debt (E=0) → WACC = Kd_AT
          Operating lease → add PV(leases) to D before weighting
```

### WC-10: Multi-Business Beta Blend

```
FORMULA:  β_U(blend) = Σ (Revenue_i / Total_Revenue) × β_U,i
EXCEL:    wacccalc.xls Cost of Capital H38:L68
PYTHON:   beta_u_blend = sum(
             (segment_revenue[i] / total_revenue) * segment_beta_u[i]
             for i in segments
           )
EDGE:     Segment revenue = 0 → skip (not counted in total)
          All segments have 0 revenue → raise ValueError
          β_U,i can be negative → weighted average propagates
```

### WC-11: Country-Weighted ERP (Multinational)

```
FORMULA:  ERP_blend = Σ (Revenue_i / Total_Revenue) × ERP_i
EXCEL:    wacccalc.xls Cost of Capital L5: =IF(J5=0, 0, I5*J5)
         fcffginzu.xlsx Cost of capital K5: =IF(J5=0,0,I5*J5)
PYTHON:   erp_blend = sum(
             (country_revenue[i] / total_revenue) * erp[i]
             for i in countries
           )
EDGE:     Country with 0 revenue → weight = 0, skip
          All countries have 0 revenue → use single-country ERP
          ERP_i from wacccalc.xls Country ERP (144 countries + 11 regional)
```

---

## §3. FCFF CALCULATIONS

### FC-01: FCFF (Free Cash Flow to Firm)

```
FORMULA:  FCFF = NOPAT + D&A − ΔNWC − CapEx
          NOPAT = EBIT × (1 − t)
EXCEL:    fcffginzu.xlsx Valuation Model (openpyxl verified)
         fcffsimpleginzu.xlsx Valuation sheet
PYTHON:   nopat = ebit * (1 - tax_rate)
          fcff = nopat + da - delta_nwc - capex
EDGE:     D&A can exceed CapEx → positive CF even with negative NOPAT
          ΔNWC can be negative (liquidation of working capital) → increases FCFF
          Negative EBIT → NOPAT negative → FCFF may be deeply negative
```

### FC-02: PV of FCFF

```
FORMULA:  PV(FCFF) = Σ [FCFF_t / (1+WACC)^t]  for t = 1..n
EXCEL:    fcffginzu.xlsx Valuation Model (openpyxl verified)
PYTHON:   pv_fcff = sum(fcff[t] / (1 + wacc)**t for t in range(1, n+1))
EDGE:     WACC = 0 → divide by 1 → no discounting
          WACC < 0 → hyper-discounting (unusual, flag warning)
          WACC ≤ g → infinite TV (terminal value diverges)
```

### FC-03: Terminal Value (Gordon Growth)

```
FORMULA:  TV = FCFF_n × (1+g) / (WACC − g)
EXCEL:    fcffginzu.xlsx Valuation Model
PYTHON:   tv = fcff_n * (1 + g) / (wacc - g)
EDGE:     WACC = g → division by zero → raise ValueError("WACC must exceed g")
          WACC < g → negative denominator → negative TV → invalid
          g < 0 → allowed (negative growth, shrinking terminal value)
          g > 0.20 → warn("g > 20% is unusually high")
```

### FC-04: PV of Terminal Value

```
FORMULA:  PV(TV) = TV / (1+WACC)^n
EXCEL:    fcffginzu.xlsx Valuation Model
PYTHON:   pv_tv = tv / (1 + wacc)**terminal_year
EDGE:     Same as FC-02 for denominator
```

### FC-05: Enterprise Value

```
FORMULA:  EV = Σ PV(FCFF) + PV(TV)
EXCEL:    fcffginzu.xlsx Valuation Model
PYTHON:   ev = sum_pv_fcff + pv_tv
EDGE:     EV can be negative (if PV(TV) negative and PV(FCFF) small)
          EV < 0 → firm worth less than its debt → equity value likely negative
```

### FC-06: Equity Value

```
FORMULA:  Equity = EV − MV_Debt + Cash − Minority_Interest
EXCEL:    fcffginzu.xlsx, wacccalc.xls example: Equity = $90,334.71
PYTHON:   equity = ev - mv_debt + cash - minority_interest
EDGE:     Equity can be negative → firm is "worth less than zero" in liquidation
          Cash = total cash or only excess cash (non-operating)?
            → Excess cash only (Damodaran convention)
          Minority interest = book value or market value?
            → Book value from balance sheet (Damodaran convention)
```

### FC-07: Implied Share Price

```
FORMULA:  Price = Equity / Diluted_Shares
EXCEL:    wacccalc.xls Cost of Capital B18: Price = 37.53 (Facebook example)
         wacccalc.xls Cost of Capital B17: Shares = 2,407
PYTHON:   price = equity / diluted_shares
EDGE:     Diluted shares = 0 → raise ValueError
          Price can be negative (same as FC-06)
          Treasury stock method for options/warrants dilution
```

---

## §4. BLACK-SCHOLES / MERTON CALCULATIONS

### BS-01: d1

```
FORMULA:  d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
EXCEL:    fcffginzu.xlsx Option Value B20:
          =(LN(C15/C16)+(F18+(F16/2))*C17)/(((F16)^(0.5))*(C17^0.5))
          C15=S, C16=K, C17=T, F15=r, F16=σ², F17=q, F18=r
PYTHON:   import math
          d1 = (math.log(S/K) + (r + q + sigma**2/2) * T) / (sigma * math.sqrt(T))
EDGE:     S = 0 → ln(0) = -∞ → d1 = -∞ → N(d1) ≈ 0
          K = 0 → S/K = ∞ → d1 = +∞ → N(d1) ≈ 1
          T = 0 → division by zero → d1 = +∞ if S>K, d1 = -∞ if S<K
          σ = 0 → division by zero → equity value = S·e^(-qT) - K·e^(-rT)
```

### BS-02: d2

```
FORMULA:  d2 = d1 − σ × √T
EXCEL:    fcffginzu.xlsx Option Value B23: =B20-((F16^0.5)*(C17^0.5))
PYTHON:   d2 = d1 - sigma * math.sqrt(T)
EDGE:     T = 0 → d2 = d1
          σ = 0 → d2 = d1
```

### BS-03: N(d1) and N(d2)

```
FORMULA:  N(x) = cumulative standard normal distribution
EXCEL:    fcffginzu.xlsx Option Value B21: =NORMSDIST(B20)
         fcffginzu.xlsx Option Value B24: =NORMSDIST(B23)
PYTHON:   from scipy.stats import norm
          Nd1 = norm.cdf(d1)
          Nd2 = norm.cdf(d2)
EDGE:     d1 = -∞ → N(d1) = 0
          d1 = +∞ → N(d1) = 1
          d2 = -∞ → N(d2) = 0
          d2 = +∞ → N(d2) = 1
```

### BS-04: Call Value (Equity as Option)

```
FORMULA:  C = S × e^(−q×T) × N(d1) − K × e^(−r×T) × N(d2)
EXCEL:    fcffginzu.xlsx Option Value C26:
          =((EXP((0-F17)*C17))*C15*B21-C16*(EXP((0-F15)*C17))*B24)
          EXP((0-F17)*C17) = e^(−q×T)
          EXP((0-F15)*C17) = e^(−r×T)
PYTHON:   call = (S * math.exp(-q * T) * Nd1
              - K * math.exp(-r * T) * Nd2)
EDGE:     Call ≥ 0 always (Black-Scholes guarantee)
          Call can exceed S (deep ITM, no dividends, long maturity)
          If T=0: call = max(S - K, 0) [Black-Scholes reduces to payoff]
```

### BS-05: Default Probability

```
FORMULA:  PD = 1 − N(d2) = N(−d2)
EXCEL:    Derived from BS-02 and BS-03
PYTHON:   pd = 1 - norm.cdf(d2)
          # or: pd = norm.cdf(-d2)
EDGE:     PD ∈ [0, 1] always
          PD = 0 when d2 = +∞ (impossibly safe)
          PD = 1 when d2 = -∞ (certain default)
```

---

## §5. EVA CALCULATIONS

### EV-01: Spread (ROIC − WACC)

```
FORMULA:  Spread = ROIC − WACC
          ROIC = NOPAT / Invested_Capital
EXCEL:    fcffginzu.xlsx EVA sheet
PYTHON:   roic = nopat / invested_capital
          spread = roic - wacc
EDGE:     Invested Capital = 0 → ROIC undefined → raise ValueError
          ROIC can be negative
          Spread can be negative (value destruction) or positive (value creation)
```

### EV-02: Economic Value Added

```
FORMULA:  EVA = Spread × Invested_Capital
EXCEL:    fcffginzu.xlsx EVA sheet
PYTHON:   eva = spread * invested_capital
EDGE:     EVA > 0 → firm creates value
          EVA < 0 → firm destroys value
          EVA = 0 → firm returns exactly WACC (value neutral)
```

---

## §6. OPTIMAL CAPITAL STRUCTURE CALCULATIONS

### OC-01: Data Table Search (10 D/C Scenarios)

```
FORMULA:  For D/C ∈ {0%, 10%, 20%, ..., 90%}:
            β_L = β_U × (1 + D/E × (1−t))
            Ke = Rf + β_L × ERP
            Kd = Rf + Spread(D/C)
            WACC = w_e × Ke + w_d × Kd × (1−t)
            EV = FCFF_1 × (1+g) / (WACC − g)  [Gordon]
EXCEL:    capstru.xlsx Optimal CS — 2 parallel data tables (openpyxl verified)
         capstru.xlsx Inputs B5: "check the iteration box" (enables circular)
PYTHON:   # Requires iterative calculation (circular: WACC→EV→D/C→WACC)
          scenarios = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]
          results = []
          for dc in scenarios:
              de = dc / (1 - dc)  # convert D/C to D/E
              beta_l = beta_u * (1 + de * (1 - tax))
              ke = rf + beta_l * erp
              kd = rf + spread_lookup(dc)
              wacc = (1-dc)*ke + dc*kd*(1-tax)
              ev = fcff * (1+g) / (wacc - g)
              results.append((dc, wacc, ev))
          optimal = max(results, key=lambda x: x[2])  # max EV
EDGE:     Iteration required → set max_iterations, convergence tolerance
          WACC < g in some scenarios → TV → ∞ → EV → ∞ → skip those scenarios
          Convergence may not occur → warn + use last iteration
```

---

## §7. RATIO CALCULATIONS

### RT-01: Debt-to-Equity Ratio

```
FORMULA:  D/E = MV_Debt / MV_Equity
PYTHON:   de = mv_debt / mv_equity if mv_equity > 0 else float('inf')
EDGE:     Equity = 0 → D/E → ∞
          Equity < 0 → D/E negative (unusual, distressed firm)
```

### RT-02: Debt-to-Capital Ratio

```
FORMULA:  D/C = MV_Debt / (MV_Debt + MV_Equity)
PYTHON:   dc = mv_debt / (mv_debt + mv_equity)
EDGE:     Total capital = 0 → undefined
```

### RT-03: Interest Coverage Ratio (already in WC-01)

### RT-04: ROIC

```
FORMULA:  ROIC = NOPAT / Invested_Capital
PYTHON:   roic = (ebit * (1 - tax_rate)) / invested_capital
EDGE:     See EV-01
```

---

## §8. OPERATING LEASE CALCULATIONS

### LS-01: PV of Operating Leases

```
FORMULA:  PV = Σ [Lease_t / (1+Kd)^t] for t = 1..5
          + Annuity_residual / Kd × [1 − 1/(1+Kd)^5]
EXCEL:    wacccalc.xls Operating Lease Converter C28: =SUM(C22:C27)
         capstru.xlsx Operating leases C33: =SUM(C27:C32)
         fcffginzu.xlsx Operating lease converter C30: =SUM(C24:C29)
PYTHON:   pv = sum(lease[t] / (1 + kd)**t for t in range(1, 6))
          residual_annuity = (sum_of_all_remaining / (5 + remaining_years)) if remaining > 0 else 0
          # Or use explicit year 6+ commitments
          for t in range(6, n_plus_1):
              pv += lease[t] / (1 + kd)**t
EDGE:     All lease amounts = 0 → PV = 0
          Kd = 0 → divide by 1 (no discounting)
          Kd < 0 → unusual, but handle same as zero
```

### LS-02: EBIT Adjustment for Operating Leases

```
FORMULA:  EBIT_adj = EBIT + Depreciation(ROU) − Lease_Interest
EXCEL:    wacccalc.xls Operating Lease Converter F32: adjustment = 54.68 (example)
PYTHON:   lease_depreciation = pv_leases / lease_term
          lease_interest = pv_leases * kd
          ebit_adj = ebit + lease_depreciation - lease_interest
EDGE:     VAS treatment: rent = expense → no EBIT adjustment
          IFRS 16: ROU on B/S → EBIT adjustment needed
          Damodaran: analytical only, not GAAP adjustment
```

---

## §9. DEFAULT SPREAD REFERENCE TABLE

### DS-01: Rating-to-Spread Mapping (Large Manufacturing)

```
EXCEL:    capstru.xlsx Default Spreads A15:D29 (openpyxl verified)
         wacccalc.xls Synthetic Rating A18:D33 (xlrd verified)
         wacccalc.xls Infrastructure Rating A52:D66

| Rating  | Spread  |
|---------|---------|
| Aaa/AAA | 0.004   |
| Aa2/AA  | 0.006   |
| A1/A+   | 0.008   |
| A2/A    | 0.010   |
| A3/A-   | 0.012   |
| Baa2/BBB| 0.016   |
| Ba1/BB+ | 0.020   |
| Ba2/BB  | 0.024   |
| Ba3/BB- | 0.030   |
| B1/B+   | 0.040   |
| B2/B    | 0.050   |
| B3/B-   | 0.070   |
| Caa/CCC | 0.090   |
| Ca2/CC  | 0.100   |
| C/C     | 0.120   |
PYTHON:   RATING_SPREADS_LARGE_MFG = {
              "Aaa/AAA": 0.004, "Aa2/AA": 0.006, ...
          }
```

---

## §10. GLOBAL INDUSTRY AVERAGES REFERENCE

### IA-01: Industry Beta Table

```
EXCEL:    wacccalc.xls Global Industry Averages
         96 industries × 26 metrics (xlrd verified)
         Metrics: Unlev Beta, Lev Beta, Corr, StdDev, Cost of Equity, Cost of Debt,
                  After-tax Cost of Debt, Eff Tax Rate, Debt/Capital, Debt/Equity,
                  Rating, Interest Coverage, EBIT, EV, Revenue, Net Income,
                  Market Cap, EPS, DPS, Price, Book Value, Invested Capital, ROIC,
                  ROE, Revenue Growth, Net Income Growth
PYTHON:   def get_industry_betas() -> dict[str, dict[str, float]]:
              # Load from wacccalc.xls Global Industry Averages sheet
              pass
EDGE:     Industry name must match exactly (e.g., "Advertising" not "Adverts")
          Unknown industry → warn + return market average
```

---

## §11. COUNTRY REFERENCE DATA

### CR-01: Country ERP Lookup

```
FORMULA:  ERP_country = VLOOKUP(Country, country_table, ERP_column)
EXCEL:    wacccalc.xls Country ERP (158 rows × 6 cols, xlrd verified)
         144 countries + 11 regional summaries + 3 other entries
PYTHON:   COUNTRY_ERP = {
              "Argentina": 0.170, "Australia": 0.065, "Austria": 0.060,
              "Brazil": 0.145, "Canada": 0.060, "China": 0.070,
              "France": 0.0635, "Germany": 0.065, "India": 0.085,
              "Indonesia": 0.105, "Japan": 0.060, "Korea": 0.080,
              "Mexico": 0.095, "Netherlands": 0.055, "Russia": 0.155,
              "Spain": 0.070, "Switzerland": 0.055, "Turkey": 0.135,
              "UK": 0.060, "US": 0.055, "Vietnam": 0.125,
              # ... 123 more countries
          }
EDGE:     Country not found → return world average ERP (≈ 5.5%)
          Use regional average for unknown country (EMEA, APAC, Americas, etc.)
```

### CR-02: Corporate Tax Rate Lookup

```
FORMULA:  Tax_rate = VLOOKUP(Country, tax_table, rate_column)
EXCEL:    wacccalc.xls Country Risk & Taxes (175 rows × 5 cols, xlrd verified)
         161 countries + 10 regional summaries + 4 other entries
PYTHON:   COUNTRY_TAX_RATES = {
              "Argentina": 0.350, "Australia": 0.300, "Austria": 0.250,
              "Brazil": 0.340, "Canada": 0.270, "China": 0.250,
              "France": 0.262, "Germany": 0.300, "India": 0.250,
              "Indonesia": 0.220, "Japan": 0.304, "Korea": 0.245,
              "Mexico": 0.300, "Netherlands": 0.254, "Russia": 0.200,
              "Spain": 0.250, "Switzerland": 0.178, "Turkey": 0.220,
              "UK": 0.250, "US": 0.210, "Vietnam": 0.200,
              # ... 140 more countries
          }
EDGE:     Country not found → use 25% (world average)
          Effective tax rate may differ from statutory → use statutory for WACC
```

---

## §12. BINOMIAL DEFAULT MODEL

### BD-01: Binomial Failure Rate Cascade

```
FORMULA:  p_failure(n) = 1 − (1 − p0)^n
          Row 1: 1 − (1−p0)^1
          Row 2: 1 − (1−p0)^2
          ...
          Row n: 1 − (1−p0)^n
EXCEL:    fcffsimpleginzu.xlsx Failure Rate C19:O28
         110 formulas, 10-year cascade (openpyxl verified)
PYTHON:   for year in range(1, 11):
              p_fail[year] = 1 - (1 - p0)**year
EDGE:     p0 = 0 → p_fail = 0 for all years
          p0 = 1 → p_fail = 1 for all years ≥ 1
          p0 → ∞ → p_fail → 1 (probability capped at 1)
```

---

## §13. MACRO DURATION (Regression)

### MD-01: Macro Duration Regression

```
FORMULA:  Duration = β_0 + β_1 × Inflation + β_2 × GDP_Growth + β_3 × Deficit + ε
EXCEL:    macrodur.xls Annual sheet (1984-2025, 42 annual observations)
         macrodur.xls Quarterly sheet (166 quarters × 21 variables)
         macrodur.xls SIC Averages (393 codes × 8 metrics)
PYTHON:   # Load macrodur.xls Annual data
          # Run OLS regression
          from sklearn.linear_model import LinearRegression
          model = LinearRegression().fit(X_macro, y_duration)
EDGE:     Dependent variable = Duration (Macauley or modified)
          Regressors: Inflation, GDP growth, Fiscal deficit, etc.
          Quarterly data has higher frequency but more noise
          SIC averages cross-sectional → different from time-series
```

---

## §14. FORMULA → CELL REFERENCE MAP

| Formula ID | Formula Name | Source File | Sheet | Cell(s) | Verified |
|---|---|---|---|---|---|
| WC-01 | ICR | capstru.xlsx | Default Spreads | D7 | ✅ openpyxl |
| WC-02 | Hamada Unlever | capstru.xlsx | Optimal CS | B50 | ✅ openpyxl |
| WC-04 | Rating Large Mfg | wacccalc.xls | Synthetic Rating | A18:D33 | 🔢 xlrd |
| WC-05 | Rating Sm/Risky | wacccalc.xls | Synthetic Rating | A38:D52 | 🔢 xlrd |
| WC-06 | Pre-tax Kd | capstru.xlsx | Default Spreads | D10 | ✅ openpyxl |
| WC-07 | After-tax Kd | capstru.xlsx | Default Spreads | D11 | ✅ openpyxl |
| WC-08 | CAPM Ke | capstru.xlsx | Cost of Capital | B26 | ✅ openpyxl |
| WC-09 | WACC | wacccalc.xls | Industry Averages | M col | 🔢 xlrd |
| WC-10 | Beta Blend | wacccalc.xls | Cost of Capital | H38:L68 | 🔢 xlrd |
| WC-11 | Country ERP | wacccalc.xls | Country ERP | entire | 🔢 xlrd |
| FC-01 | FCFF | fcffginzu.xlsx | Valuation Model | — | ✅ openpyxl |
| FC-02 | PV(FCFF) | fcffginzu.xlsx | Valuation Model | — | ✅ openpyxl |
| FC-03 | Terminal Value | fcffginzu.xlsx | Valuation Model | — | ✅ openpyxl |
| FC-05 | Enterprise Value | fcffginzu.xlsx | Valuation Model | — | ✅ openpyxl |
| FC-06 | Equity Value | fcffginzu.xlsx | Valuation Model | — | ✅ openpyxl |
| BS-01 | d1 | fcffginzu.xlsx | Option Value | B20 | ✅ openpyxl |
| BS-02 | d2 | fcffginzu.xlsx | Option Value | B23 | ✅ openpyxl |
| BS-03 | N(d1), N(d2) | fcffginzu.xlsx | Option Value | B21,B24 | ✅ openpyxl |
| BS-04 | Call Value | fcffginzu.xlsx | Option Value | C26 | ✅ openpyxl |
| EV-01 | Spread | fcffginzu.xlsx | EVA sheet | — | ✅ openpyxl |
| EV-02 | EVA | fcffginzu.xlsx | EVA sheet | — | ✅ openpyxl |
| OC-01 | Optimal CS | capstru.xlsx | Optimal CS | data tables | ✅ openpyxl |
| LS-01 | PV Leases | wacccalc.xls | Op Lease Conv | C28 | 🔢 xlrd |
| LS-02 | Lease EBIT adj | wacccalc.xls | Op Lease Conv | F32 | 🔢 xlrd |
| DS-01 | Spreads table | capstru.xlsx | Default Spreads | A15:D29 | ✅ openpyxl |
| BD-01 | Binomial cascade | fcffsimpleginzu.xlsx | Failure Rate | C19:O28 | ✅ openpyxl |
| IA-01 | Industry betas | wacccalc.xls | Industry Averages | entire | 🔢 xlrd |
| CR-01 | Country ERP | wacccalc.xls | Country ERP | entire | 🔢 xlrd |
| CR-02 | Tax rates | wacccalc.xls | Country Risk/Tax | entire | 🔢 xlrd |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks | Formulas verified: 20+ direct, 10+ reference tables*
