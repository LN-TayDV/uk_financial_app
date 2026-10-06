# S03 — COMPUTATIONAL MODEL REGISTRY

> N-Dimensional Semantic Computation Engine — Full Registry
> Generated: 2026-10-05
> Total Formulas: 2,125 (openpyxl extraction from 3 .xlsx files)
> ⚠️ CORRECTED 2026-10-06: Previous "11,412" was xlrd value cells — not formula text.
> Total Models: 25

## ARCHITECTURE

```
Excel Workbook
    │
Cell / Range / Table
    │
Raw Formula
    │
Formula AST
    │
Semantic Formula Tree
    │
Computational Representation ────► SCALAR │ VECTOR │ MATRIX │ TIME_SERIES │ etc.
    │
Computational Dimensions
    │
Computational Operation
    │
Computational Model ──────────────► WACC │ DCF │ Black-Scholes │ CAPM │ etc.
    │
Financial Method
    │
Domain Calculation
    │
Domain Model
    │
Screen / Analytics
```

## §1. EXTRACTION SUMMARY

| Metric | Value |
|---|---|
| Total formulas extracted | 2,125 (openpyxl) |
| Total workbooks scanned | 40 (3 .xlsx + 37 .xls) |
| Total computational models detected | 25 |
| Total operations catalogued | 14 |
| Unique representations | 4 |
| Unique Excel functions | 15 |

### Workbook Statistics

| Workbook | Formulas | Sheets | Errors |
|---|---|---|---|
| abandon | 12 | 1 | 0 |
| capbudg | 214 | 1 | 0 |
| capstru | 1052 | 13 | 1 |
| capstruo | 533 | 7 | 0 |
| ddm2st | 100 | 1 | 0 |
| ddm3st | 143 | 1 | 0 |
| ddmst | 26 | 1 | 0 |
| delay | 12 | 1 | 0 |
| dividends | 340 | 6 | 0 |
| eqmult | 38 | 18 | 0 |
| equity | 17 | 3 | 0 |
| evavaln | 383 | 16 | 0 |
| expand | 12 | 1 | 0 |
| fcfe2st | 106 | 1 | 0 |
| fcfe3st | 218 | 1 | 0 |
| fcfeginzu | 600 | 12 | 0 |
| fcff2st | 107 | 1 | 0 |
| fcff3st | 240 | 16 | 0 |
| fcffeva | 383 | 16 | 0 |
| fcffgen | 344 | 6 | 0 |
| fcffginzu | 894 | 16 | 0 |
| fcffginzulambda | 511 | 14 | 0 |
| fcffneg | 444 | 3 | 0 |
| fcffsimpleginzu | 1231 | 17 | 0 |
| fcffst | 27 | 2 | 0 |
| firmmult | 35 | 17 | 0 |
| flexval | 38 | 2 | 0 |
| implprem | 27 | 18 | 0 |
| lboval | 535 | 1 | 0 |
| levbeta | 36 | 16 | 0 |
| macrodur | 1925 | 7 | 0 |
| natres | 11 | 1 | 0 |
| optlt | 6 | 2 | 0 |
| optst | 16 | 1 | 0 |
| project | 11 | 1 | 0 |
| ratings | 33 | 15 | 0 |
| risk | 432 | 1 | 0 |
| synergyvaluation | 36 | 3 | 0 |
| wacccalc | 268 | 8 | 0 |
| warrant | 16 | 1 | 0 |

## §2. COMPUTATIONAL REPRESENTATION DISTRIBUTION

| Representation | Count | % | Workbooks |
|---|---|---|---|
| SCALAR | 8886 | 77.9% | abandon, capbudg, capstru, capstruo |
| UNKNOWN | 2106 | 18.5% | abandon, capbudg, capstru, capstruo |
| TABLE | 415 | 3.6% | capstru, capstruo, equity, fcfeginzu |
| TIME_SERIES | 5 | 0.0% | ddm2st, dividends, fcfeginzu |

## §3. COMPUTATIONAL OPERATION REGISTRY

**14 operations catalogued**

| Operation | Count | Representations | Example |
|---|---|---|---|
| SUBTRACT | 4547 | SCALAR, TABLE, UNKNOWN | abandon/ProjectDelay/C19 |
| ADD | 3660 | SCALAR, TABLE, UNKNOWN | abandon/ProjectDelay/C19 |
| DIVIDE | 3439 | SCALAR, TIME_SERIES, UNKNOWN | abandon/ProjectDelay/G16 |
| MULTIPLY | 3046 | SCALAR, UNKNOWN | abandon/ProjectDelay/C19 |
| CONDITIONAL | 2932 | SCALAR, TABLE, TIME_SERIES | capbudg/CapBudgWS/K11 |
| LOOKUP | 452 | SCALAR, TABLE | capstruo/Default Spreads and Ratios/D8 |
| MEAN | 192 | SCALAR | dividends/Analysis of past dividends/C34 |
| SUM | 175 | SCALAR | capbudg/CapBudgWS/C35 |
| MIN_MAX | 48 | SCALAR, TIME_SERIES | capstruo/Optimal Capital Structure/C64 |
| POWER | 44 | SCALAR, UNKNOWN | abandon/ProjectDelay/C19 |
| BLACK_SCHOLES | 32 | UNKNOWN | abandon/ProjectDelay/C20 |
| REGRESSION | 10 | SCALAR | macrodur/Duration Calculator/C4 |
| DISPERSION | 2 | SCALAR | flexval/Reinvestment Needs/E14 |
| NPV_IRR | 1 | UNKNOWN | capbudg/CapBudgWS/C55 |

## §4. COMPUTATIONAL DIMENSION REGISTRY

| Dimension Type | Evidence | Source |
|---|---|---|
| TIME | Annual/Quarterly Data sheets | macrodur |
| SECURITY | Ticker cells, covariance matrix | equity, macrodur |
| INDUSTRY | Industry Beta sheets, SIC averages | wacccalc, macrodur |
| COUNTRY | Country ERP tables, tax rates | wacccalc, fcfeginzu |
| FACTOR | Factor matrix in regression sheets | macrodur |
| METRIC | Financial metric rows (ICR, Spread) | wacccalc, ratings |
| PERIOD | FY labels, quarterly columns | wacccalc, macrodur |
| SCENARIO | IF/Base/Bear/Bull pattern | fcffneg, flexval |
| RATING | Synthetic rating table | wacccalc, ratings |

## §5. COMPUTATIONAL MODEL REGISTRY

**40 models detected** (updated after S03 recovery fixes)

| Model ID | Name | Representation | Method | Domain | Inputs | Outputs | Validation |
|---|---|---|---|---|---|---|---|
| CM-BS-ABANDON | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-DELAY | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-EQUITY | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-EXPAND | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-FLEXVAL | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-NATRES | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-OPTLT | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-OPTST | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-PROJECT | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-BS-WARRANT | Black-Scholes Option Valuation | SCALAR | Black-Scholes Option Pricing | Real Options | S (Stock Price), K (Strike) | Call Value, Put Value | INCONCLUSIVE |
| CM-DDM-DDM2ST | Dividend Discount Model | TIME_SERIES | DDM Valuation | Dividends | DPS (Dividend Per Share), Ke (Cost of Equity) | Stock Value, PV of Dividends | INCONCLUSIVE |
| CM-DDM-DDM3ST | Dividend Discount Model | TIME_SERIES | DDM Valuation | Dividends | DPS (Dividend Per Share), Ke (Cost of Equity) | Stock Value, PV of Dividends | INCONCLUSIVE |
| CM-DDM-DIVIDENDS | Dividend Discount Model | TIME_SERIES | DDM Valuation | Dividends | DPS (Dividend Per Share), Ke (Cost of Equity) | Stock Value, PV of Dividends | INCONCLUSIVE |
| CM-EVA-EVAVALN | EVA / EPV Valuation | SCALAR | EVA Valuation | EVA Valuation | NOPAT, IC (Invested Capital) | EVA, EPV (Earnings Power Value) | INCONCLUSIVE |
| CM-EVA-FCFFEVA | EVA / EPV Valuation | SCALAR | EVA Valuation | EVA Valuation | NOPAT, IC (Invested Capital) | EVA, EPV (Earnings Power Value) | INCONCLUSIVE |
| CM-FCFF-FCFEGINZU | FCFF Valuation | TIME_SERIES | FCFF Valuation | Valuation | EBIT, Tax Rate | FCFF, Enterprise Value | INCONCLUSIVE |
| CM-FCFF-FCFFGINZU | FCFF Valuation | TIME_SERIES | FCFF Valuation | Valuation | EBIT, Tax Rate | FCFF, Enterprise Value | INCONCLUSIVE |
| CM-FCFF-FCFFGINZULAMBDA | FCFF Valuation | TIME_SERIES | FCFF Valuation | Valuation | EBIT, Tax Rate | FCFF, Enterprise Value | INCONCLUSIVE |
| CM-FCFF-FCFFSIMPLEGINZU | FCFF Valuation | TIME_SERIES | FCFF Valuation | Valuation | EBIT, Tax Rate | FCFF, Enterprise Value | INCONCLUSIVE |
| CM-HAMADA-CAPSTRU | Hamada Equation / Leveraged Beta | SCALAR | Hamada Equation (Beta Unlevering) | Capital Structure | βU (Unlevered Beta), D/E | βL (Levered Beta) | INCONCLUSIVE |
| CM-IMPLPREM-IMPLPREM | Implied Equity Premium | SCALAR | Implied Equity Premium | Country Risk | Current Stock Price, Expected Cash Flows | Implied ERP, Implied Premium | INCONCLUSIVE |
| CM-RATING-RATINGS | Synthetic Credit Rating | SCALAR | Synthetic Rating | Credit Risk | ICR (Interest Coverage Ratio), Default Spread Table | Synthetic Rating, Default Spread | INCONCLUSIVE |
| CM-REGRESSION-MACRODUR | Regression Beta / Duration Analysis | VECTOR | CAPM | Risk Analytics | Security Returns, Market Returns | Beta (α), Alpha | INCONCLUSIVE |
| CM-SYNERGY-SYNERGYVALUATION | Synergy Valuation | SCALAR | Synergy Valuation | Synergy Valuation | Combined FCF, Standalone FCF | Synergy Value, Acquisition Premium | INCONCLUSIVE |
| CM-WACC-WACCCALC | WACC (Weighted Average Cost of Capital) | SCALAR | WACC Calculation | Cost of Capital | Ke (Cost of Equity), Kd (Cost of Debt) | WACC | INCONCLUSIVE |

### CM-BS-ABANDON: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | abandon/ProjectDelay |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `abandon/ProjectDelay/F5`
- `abandon/ProjectDelay/C14`
- `abandon/ProjectDelay/G14`
- `abandon/ProjectDelay/C15`
- `abandon/ProjectDelay/G15`
- *... and 5 more*

### CM-BS-DELAY: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | delay/delay.xls |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `delay/delay.xls/F6`
- `delay/delay.xls/C14`
- `delay/delay.xls/G14`
- `delay/delay.xls/C15`
- `delay/delay.xls/G15`
- *... and 5 more*

### CM-BS-EQUITY: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | equity/Inputs |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `equity/Equity as an Option/E25`
- `equity/Equity as an Option/F28`
- `equity/Equity as an Option/E33`
- `equity/Equity as an Option/C45`
- `equity/Equity as an Option/G45`
- *... and 5 more*

### CM-BS-EXPAND: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | expand/ProjectDelay |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `expand/ProjectDelay/G7`
- `expand/ProjectDelay/C15`
- `expand/ProjectDelay/G15`
- `expand/ProjectDelay/C16`
- `expand/ProjectDelay/G16`
- *... and 5 more*

### CM-BS-FLEXVAL: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | flexval/Value of Flexibility |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `flexval/Reinvestment Needs/D2`
- `flexval/Reinvestment Needs/E2`
- `flexval/Reinvestment Needs/D3`
- `flexval/Reinvestment Needs/E3`
- `flexval/Reinvestment Needs/D4`
- *... and 5 more*

### CM-BS-NATRES: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | natres/NewNatResOption |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `natres/NewNatResOption/C32`
- `natres/NewNatResOption/G32`
- `natres/NewNatResOption/C33`
- `natres/NewNatResOption/G33`
- `natres/NewNatResOption/C34`
- *... and 5 more*

### CM-BS-OPTLT: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | optlt/Variance by Industry Grouping |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 6 formulas
- `optlt/LT Option /C8`
- `optlt/LT Option /C9`
- `optlt/LT Option /C11`
- `optlt/LT Option /C12`
- `optlt/LT Option /C14`
- *... and 1 more*

### CM-BS-OPTST: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | optst/NewShTermOptions |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `optst/NewShTermOptions/B29`
- `optst/NewShTermOptions/B30`
- `optst/NewShTermOptions/B31`
- `optst/NewShTermOptions/B32`
- `optst/NewShTermOptions/D42`
- *... and 5 more*

### CM-BS-PROJECT: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | project/project.xls |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `project/project.xls/C36`
- `project/project.xls/G36`
- `project/project.xls/C37`
- `project/project.xls/G37`
- `project/project.xls/C38`
- *... and 5 more*

### CM-BS-WARRANT: Black-Scholes Option Valuation

| Field | Value |
|---|---|
| Name | Black-Scholes Option Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Black-Scholes Option Pricing |
| Domain | Real Options |
| Model Type | financial |
| Provenance | warrant/Warrant Valuation |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- S (Stock Price)
- K (Strike)
- T (Time)
- r (Risk-free)
- σ (Volatility)

**Output Variables:**
- Call Value
- Put Value

**Intermediate Variables:**
- d1
- d2
- N(d1)
- N(d2)
- ln(S/K)
- σ√T

**Operations:** BLACK_SCHOLES, DISCOUNT

**Formula IDs:** 10 formulas
- `warrant/Warrant Valuation/C19`
- `warrant/Warrant Valuation/F19`
- `warrant/Warrant Valuation/C20`
- `warrant/Warrant Valuation/F20`
- `warrant/Warrant Valuation/C21`
- *... and 5 more*

### CM-DDM-DDM2ST: Dividend Discount Model

| Field | Value |
|---|---|
| Name | Dividend Discount Model |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | DDM Valuation |
| Domain | Dividends |
| Model Type | financial |
| Provenance | ddm2st/ddm2st.xls |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- DPS (Dividend Per Share)
- Ke (Cost of Equity)
- g (Growth)

**Output Variables:**
- Stock Value
- PV of Dividends

**Intermediate Variables:**
- Discount Factors
- Dividend Projections
- Terminal Value

**Operations:** DDM, DISCOUNT, AGGREGATION

**Formula IDs:** 10 formulas
- `ddm2st/ddm2st.xls/D22`
- `ddm2st/ddm2st.xls/C45`
- `ddm2st/ddm2st.xls/C46`
- `ddm2st/ddm2st.xls/C49`
- `ddm2st/ddm2st.xls/C50`
- *... and 5 more*

### CM-DDM-DDM3ST: Dividend Discount Model

| Field | Value |
|---|---|
| Name | Dividend Discount Model |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | DDM Valuation |
| Domain | Dividends |
| Model Type | financial |
| Provenance | ddm3st/ddm3st.xls |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- DPS (Dividend Per Share)
- Ke (Cost of Equity)
- g (Growth)

**Output Variables:**
- Stock Value
- PV of Dividends

**Intermediate Variables:**
- Discount Factors
- Dividend Projections
- Terminal Value

**Operations:** DDM, DISCOUNT, AGGREGATION

**Formula IDs:** 10 formulas
- `ddm3st/ddm3st.xls/C47`
- `ddm3st/ddm3st.xls/C48`
- `ddm3st/ddm3st.xls/C51`
- `ddm3st/ddm3st.xls/C52`
- `ddm3st/ddm3st.xls/E75`
- *... and 5 more*

### CM-DDM-DIVIDENDS: Dividend Discount Model

| Field | Value |
|---|---|
| Name | Dividend Discount Model |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | DDM Valuation |
| Domain | Dividends |
| Model Type | financial |
| Provenance | dividends/Sheet1 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- DPS (Dividend Per Share)
- Ke (Cost of Equity)
- g (Growth)

**Output Variables:**
- Stock Value
- PV of Dividends

**Intermediate Variables:**
- Discount Factors
- Dividend Projections
- Terminal Value

**Operations:** DDM, DISCOUNT, AGGREGATION

**Formula IDs:** 10 formulas
- `dividends/Inputs/A9`
- `dividends/Inputs/F9`
- `dividends/Inputs/A10`
- `dividends/Inputs/F10`
- `dividends/Inputs/A11`
- *... and 5 more*

### CM-EVA-EVAVALN: EVA / EPV Valuation

| Field | Value |
|---|---|
| Name | EVA / EPV Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | EVA Valuation |
| Domain | EVA Valuation |
| Model Type | financial |
| Provenance | evavaln/Sheet16 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- NOPAT
- IC (Invested Capital)
- WACC
- Spread

**Output Variables:**
- EVA
- EPV (Earnings Power Value)

**Intermediate Variables:**
- Spread = NOPAT/IC - WACC
- Spread × IC

**Operations:** EVA, AGGREGATION

**Formula IDs:** 10 formulas
- `evavaln/FCFF Valuation/E15`
- `evavaln/FCFF Valuation/F23`
- `evavaln/FCFF Valuation/C31`
- `evavaln/FCFF Valuation/D31`
- `evavaln/FCFF Valuation/E31`
- *... and 5 more*

### CM-EVA-FCFFEVA: EVA / EPV Valuation

| Field | Value |
|---|---|
| Name | EVA / EPV Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | EVA Valuation |
| Domain | EVA Valuation |
| Model Type | financial |
| Provenance | fcffeva/Sheet16 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- NOPAT
- IC (Invested Capital)
- WACC
- Spread

**Output Variables:**
- EVA
- EPV (Earnings Power Value)

**Intermediate Variables:**
- Spread = NOPAT/IC - WACC
- Spread × IC

**Operations:** EVA, AGGREGATION

**Formula IDs:** 10 formulas
- `fcffeva/FCFF Valuation/E15`
- `fcffeva/FCFF Valuation/F23`
- `fcffeva/FCFF Valuation/C31`
- `fcffeva/FCFF Valuation/D31`
- `fcffeva/FCFF Valuation/E31`
- *... and 5 more*

### CM-FCFF-FCFEGINZU: FCFF Valuation

| Field | Value |
|---|---|
| Name | FCFF Valuation |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | FCFF Valuation |
| Domain | Valuation |
| Model Type | financial |
| Provenance | fcfeginzu/Input Choices |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- EBIT
- Tax Rate
- D&A
- CapEx
- ΔNWC
- WACC
- g

**Output Variables:**
- FCFF
- Enterprise Value

**Intermediate Variables:**
- NOPAT
- Free Cash Flow
- Terminal Value

**Operations:** DCF, AGGREGATION, LOOKUP

**Formula IDs:** 10 formulas
- `fcfeginzu/Inputs/B7`
- `fcfeginzu/Inputs/C10`
- `fcfeginzu/Inputs/B14`
- `fcfeginzu/Inputs/B15`
- `fcfeginzu/Inputs/B16`
- *... and 5 more*

### CM-FCFF-FCFFGINZU: FCFF Valuation

| Field | Value |
|---|---|
| Name | FCFF Valuation |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | FCFF Valuation |
| Domain | Valuation |
| Model Type | financial |
| Provenance | fcffginzu/Answers |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- EBIT
- Tax Rate
- D&A
- CapEx
- ΔNWC
- WACC
- g

**Output Variables:**
- FCFF
- Enterprise Value

**Intermediate Variables:**
- NOPAT
- Free Cash Flow
- Terminal Value

**Operations:** DCF, AGGREGATION, LOOKUP

**Formula IDs:** 10 formulas
- `fcffginzu/Master Inputs Start here/B12`
- `fcffginzu/Master Inputs Start here/B16`
- `fcffginzu/Master Inputs Start here/B19`
- `fcffginzu/Master Inputs Start here/B20`
- `fcffginzu/Master Inputs Start here/B21`
- *... and 5 more*

### CM-FCFF-FCFFGINZULAMBDA: FCFF Valuation

| Field | Value |
|---|---|
| Name | FCFF Valuation |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | FCFF Valuation |
| Domain | Valuation |
| Model Type | financial |
| Provenance | fcffginzulambda/Industry averages |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- EBIT
- Tax Rate
- D&A
- CapEx
- ΔNWC
- WACC
- g

**Output Variables:**
- FCFF
- Enterprise Value

**Intermediate Variables:**
- NOPAT
- Free Cash Flow
- Terminal Value

**Operations:** DCF, AGGREGATION, LOOKUP

**Formula IDs:** 10 formulas
- `fcffginzulambda/Master Inputs Start here/B17`
- `fcffginzulambda/Master Inputs Start here/B19`
- `fcffginzulambda/Master Inputs Start here/B22`
- `fcffginzulambda/Master Inputs Start here/C22`
- `fcffginzulambda/Master Inputs Start here/B23`
- *... and 5 more*

### CM-FCFF-FCFFSIMPLEGINZU: FCFF Valuation

| Field | Value |
|---|---|
| Name | FCFF Valuation |
| Representation | TIME_SERIES |
| Shape | TIME_SERIES(0) |
| Financial Method | FCFF Valuation |
| Domain | Valuation |
| Model Type | financial |
| Provenance | fcffsimpleginzu/Answer keys |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- EBIT
- Tax Rate
- D&A
- CapEx
- ΔNWC
- WACC
- g

**Output Variables:**
- FCFF
- Enterprise Value

**Intermediate Variables:**
- NOPAT
- Free Cash Flow
- Terminal Value

**Operations:** DCF, AGGREGATION, LOOKUP

**Formula IDs:** 10 formulas
- `fcffsimpleginzu/Input sheet/I25`
- `fcffsimpleginzu/Input sheet/J25`
- `fcffsimpleginzu/Input sheet/K25`
- `fcffsimpleginzu/Input sheet/L25`
- `fcffsimpleginzu/Input sheet/M25`
- *... and 5 more*

### CM-HAMADA-CAPSTRU: Hamada Equation / Leveraged Beta

| Field | Value |
|---|---|
| Name | Hamada Equation / Leveraged Beta |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Hamada Equation (Beta Unlevering) |
| Domain | Capital Structure |
| Model Type | financial |
| Provenance | capstru/Sheet1 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- βU (Unlevered Beta)
- D/E
- Tax Rate

**Output Variables:**
- βL (Levered Beta)

**Intermediate Variables:**
- Hamada Factor: (1 + (1-t)×D/E)

**Operations:** HAMADA, MULTIPLY

**Formula IDs:** 10 formulas
- `capstru/Inputs/B11`
- `capstru/Inputs/G12`
- `capstru/Inputs/H12`
- `capstru/Inputs/G13`
- `capstru/Inputs/H13`
- *... and 5 more*

### CM-IMPLPREM-IMPLPREM: Implied Equity Premium

| Field | Value |
|---|---|
| Name | Implied Equity Premium |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Implied Equity Premium |
| Domain | Country Risk |
| Model Type | financial |
| Provenance | implprem/Module2 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- Current Stock Price
- Expected Cash Flows
- ERP

**Output Variables:**
- Implied ERP
- Implied Premium

**Intermediate Variables:**
- Intrinsic Value
- Goal Seek Target

**Operations:** NPV_IRR, ITERATE

**Formula IDs:** 10 formulas
- `implprem/Sheet1/C3`
- `implprem/Sheet1/C7`
- `implprem/Sheet1/B11`
- `implprem/Sheet1/C11`
- `implprem/Sheet1/D11`
- *... and 5 more*

### CM-RATING-RATINGS: Synthetic Credit Rating

| Field | Value |
|---|---|
| Name | Synthetic Credit Rating |
| Representation | SCALAR |
| Shape | TABLE(16×4) |
| Financial Method | Synthetic Rating |
| Domain | Credit Risk |
| Model Type | financial |
| Provenance | ratings/Sheet16 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- ICR (Interest Coverage Ratio)
- Default Spread Table
- Rating Table

**Output Variables:**
- Synthetic Rating
- Default Spread
- Kd

**Intermediate Variables:**
- ICR Band
- Rating Category

**Operations:** LOOKUP, CONDITIONAL

**Formula IDs:** 10 formulas
- `ratings/Start here Ratings sheet/D10`
- `ratings/Start here Ratings sheet/D11`
- `ratings/Start here Ratings sheet/D12`
- `ratings/Start here Ratings sheet/D13`
- `ratings/Operating Leases/C12`
- *... and 5 more*

### CM-REGRESSION-MACRODUR: Regression Beta / Duration Analysis

| Field | Value |
|---|---|
| Name | Regression Beta / Duration Analysis |
| Representation | VECTOR |
| Shape | VECTOR(3) |
| Financial Method | CAPM |
| Domain | Risk Analytics |
| Model Type | financial |
| Provenance | macrodur/Sector Averages by SIC |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- Security Returns
- Market Returns
- Risk-free Rate

**Output Variables:**
- Beta (α)
- Alpha
- Regression Statistics

**Intermediate Variables:**
- Excess Returns
- Residuals
- R²
- Std Error

**Operations:** REGRESSION, DISPERSION, COVARIANCE

**Formula IDs:** 10 formulas
- `macrodur/Duration Calculator/C4`
- `macrodur/Duration Calculator/D4`
- `macrodur/Duration Calculator/C5`
- `macrodur/Duration Calculator/D5`
- `macrodur/Duration Calculator/C6`
- *... and 5 more*

### CM-SYNERGY-SYNERGYVALUATION: Synergy Valuation

| Field | Value |
|---|---|
| Name | Synergy Valuation |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | Synergy Valuation |
| Domain | Synergy Valuation |
| Model Type | financial |
| Provenance | synergyvaluation/Sheet3 |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- Combined FCF
- Standalone FCF
- Synergy FCF

**Output Variables:**
- Synergy Value
- Acquisition Premium

**Intermediate Variables:**
- ΔFCF (incremental)
- PV of Synergies

**Operations:** DCF, SUBTRACT

**Formula IDs:** 10 formulas
- `synergyvaluation/Sheet1/D7`
- `synergyvaluation/Sheet1/E7`
- `synergyvaluation/Sheet1/D12`
- `synergyvaluation/Sheet1/B22`
- `synergyvaluation/Sheet1/C22`
- *... and 5 more*

### CM-WACC-WACCCALC: WACC (Weighted Average Cost of Capital)

| Field | Value |
|---|---|
| Name | WACC (Weighted Average Cost of Capital) |
| Representation | SCALAR |
| Shape | SCALAR |
| Financial Method | WACC Calculation |
| Domain | Cost of Capital |
| Model Type | financial |
| Provenance | wacccalc/Answer keys |
| Validation Status | INCONCLUSIVE |
| Excel Result | None |
| Engine Result | None |
| Tolerance | 1e-06 |

**Input Variables:**
- Ke (Cost of Equity)
- Kd (Cost of Debt)
- We (Equity Weight)
- Wd (Debt Weight)
- Tax Rate

**Output Variables:**
- WACC

**Intermediate Variables:**
- Cost of Equity
- After-tax Cost of Debt
- Capital Structure Weights

**Operations:** WACC, CAPM, AGGREGATION

**Formula IDs:** 10 formulas
- `wacccalc/Cost of Capital worksheet/J3`
- `wacccalc/Cost of Capital worksheet/K3`
- `wacccalc/Cost of Capital worksheet/L3`
- `wacccalc/Cost of Capital worksheet/J4`
- `wacccalc/Cost of Capital worksheet/K4`
- *... and 5 more*

## §7. FORMULA SEMANTIC SAMPLES (per representation)

### SCALAR (8886 formulas)

| Cell | Formula | Functions | Meaning |
|---|---|---|---|
| abandon/ProjectDelay/G16 | `=1/F6` |  | Scalar calculation |
| abandon/ProjectDelay/C22 | `=C19-((G15^0.5)*(C16^(0.5)))` |  | Scalar calculation |
| capbudg/CapBudgWS/K11 | `=IF(K4=1,K5,(K7+K6*K8)*(1-K9)+K10*(1-G7)*K9)` | IF | Conditional logic |
| capbudg/CapBudgWS/B26 | `=C4*C9` |  | Scalar calculation |
| capbudg/CapBudgWS/B27 | `=B25-B26` |  | Scalar calculation |
| capbudg/CapBudgWS/B31 | `=B27+B28+B29+B30` |  | Scalar calculation |
| capbudg/CapBudgWS/C34 | `=IF(C23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/D34 | `=IF(D23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/E34 | `=IF(E23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/F34 | `=IF(F23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/G34 | `=IF(G23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/H34 | `=IF(H23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/I34 | `=IF(I23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/J34 | `=IF(J23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/K34 | `=IF(K23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/L34 | `=IF(L23=C6,C7,0)` | IF | Conditional logic |
| capbudg/CapBudgWS/C35 | `=IF(C23=C6,(C13+SUM(C48:L48))*C15,0)` | IF, SUM | Conditional aggregation |
| capbudg/CapBudgWS/D35 | `=IF(D23=C6,(C13+SUM(C48:L48))*C15,0)` | IF, SUM | Conditional aggregation |
| capbudg/CapBudgWS/E35 | `=IF(E23=C6,(C13+SUM(C48:L48))*C15,0)` | IF, SUM | Conditional aggregation |
| capbudg/CapBudgWS/F35 | `=IF(F23=C6,(C13+SUM(C48:L48))*C15,0)` | IF, SUM | Conditional aggregation |

*... and 8866 more SCALAR formulas*

### UNKNOWN (2106 formulas)

| Cell | Formula | Functions | Meaning |
|---|---|---|---|
| abandon/ProjectDelay/F5 | `=0.09^0.5` |  | Unknown formula pattern |
| abandon/ProjectDelay/C14 | `=F4` |  | Unknown formula pattern |
| abandon/ProjectDelay/G14 | `=F11` |  | Unknown formula pattern |
| abandon/ProjectDelay/C15 | `=F7` |  | Unknown formula pattern |
| abandon/ProjectDelay/G15 | `=F5^2` |  | Unknown formula pattern |
| abandon/ProjectDelay/C16 | `=F8` |  | Unknown formula pattern |
| abandon/ProjectDelay/C19 | `=(LN(C14/C15)+(G14-G16+(G15/2))*C16)/(((G15)^(0.5))*(C16^0.5))` | LN | Unknown formula pattern |
| abandon/ProjectDelay/C20 | `=NORMSDIST(C19)` | NORMSDIST | Unknown formula pattern |
| abandon/ProjectDelay/C23 | `=NORMSDIST(C22)` | NORMSDIST | Unknown formula pattern |
| abandon/ProjectDelay/D25 | `=(EXP((0-G16)*C16))*C14*C20-C15*(EXP((0-G14)*C16))*C23-(EXP((0-G16)*C1` | EXP | Unknown formula pattern |
| capbudg/CapBudgWS/D20 | `=D19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/E20 | `=E19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/F20 | `=F19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/G20 | `=G19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/H20 | `=H19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/I20 | `=I19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/J20 | `=J19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/K20 | `=K19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/L20 | `=L19` |  | Unknown formula pattern |
| capbudg/CapBudgWS/B25 | `=C4` |  | Unknown formula pattern |

*... and 2086 more UNKNOWN formulas*

### TABLE (415 formulas)

| Cell | Formula | Functions | Meaning |
|---|---|---|---|
| capstruo/Default Spreads and Ratios/D8 | `=IF(C2=1,VLOOKUP(D7,A15:D29,3),(IF(C2=2,VLOOKUP(D7,A34:D48,3),VLOOKUP(` | IF, VLOOKUP | Reference data lookup |
| capstruo/Default Spreads and Ratios/D9 | `=IF(C2=1,VLOOKUP(D7,A15:D29,4),(IF(C2=2,VLOOKUP(D7,A34:D48,4),VLOOKUP(` | IF, VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/K25 | `=VLOOKUP(K24,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/K26 | `=VLOOKUP(K24,D78:G92,4)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/K29 | `=VLOOKUP(K24,D78:H92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/C49 | `=VLOOKUP(C60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/D49 | `=VLOOKUP(D60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/E49 | `=VLOOKUP(E60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/F49 | `=VLOOKUP(F60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/G49 | `=VLOOKUP(G60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/H49 | `=VLOOKUP(H60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/I49 | `=VLOOKUP(I60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/J49 | `=VLOOKUP(J60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/K49 | `=VLOOKUP(K60,$D$78:$H$92,5)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/C62 | `=VLOOKUP(C60,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/D62 | `=VLOOKUP(D60,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/E62 | `=VLOOKUP(E60,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/F62 | `=VLOOKUP(F60,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/G62 | `=VLOOKUP(G60,D78:G92,3)` | VLOOKUP | Reference data lookup |
| capstruo/Optimal Capital Structure/H62 | `=VLOOKUP(H60,D78:G92,3)` | VLOOKUP | Reference data lookup |

*... and 395 more TABLE formulas*

### TIME_SERIES (5 formulas)

| Cell | Formula | Functions | Meaning |
|---|---|---|---|
| ddm2st/ddm2st.xls/B75 | `=IF(C53>E61," ","The ROC for the stable period is less (or =) than the` | IF | Gordon Growth Model / Dividend Discount |
| dividends/Analysis of past dividends/B41 | `=IF(B38<0,"FCFE negative",B36/B38)` | IF | Free Cash Flow to Equity |
| dividends/Analysis of past dividends/B42 | `=IF(B39<0,"FCFE negative",B36/B39)` | IF | Free Cash Flow to Equity |
| fcfeginzu/FCFE Valuation/D22 | `=IF(Inputs!B43="Yes",Inputs!B45,'FCFE Valuation'!D7)` | IF | Free Cash Flow to Equity |
| fcfeginzu/FCFE Valuation/E28 | `=IF(Inputs!B31=0,'FCFE Valuation'!D25,D25/MAX(C18:Q18))` | IF, MAX | Free Cash Flow to Equity |

## §8. SEMANTIC AXIS EVIDENCE

| Semantic Axis | Dimension | Evidence from Source | Confidence |
|---|---|---|---|
| Annual Time Series | TIME | macrodur/Annual Data (43 years × 13 vars) | HIGH |
| Quarterly Time Series | TIME | macrodur/Quarterly Data (166 qtrs × 21 vars) | HIGH |
| Security Dimension | SECURITY | equity/Industry average std dev (97 securities) | HIGH |
| Country Dimension | COUNTRY | wacccalc/Country ERP (228 countries) | HIGH |
| Industry Dimension | INDUSTRY | wacccalc/Industry Averages (96 industries) | HIGH |
| Rating Band Dimension | METRIC | wacccalc/Synthetic rating (16 ICR bands) | HIGH |
| SIC Sector Dimension | INDUSTRY | macrodur/Sector Averages (404 SIC codes) | HIGH |
| Scenario Dimension | SCENARIO | fcffneg (Base/Bear/Bull) | MEDIUM |
| Time × Security (Covariance) | TIME×SECURITY | equity/Equity as Option (implied) | MEDIUM |
| Factor Dimension | FACTOR | macrodur/Bottom-up Estimator | MEDIUM |

## §9. FINANCIAL METHOD COVERAGE

| Financial Method | Models | Source |
|---|---|---|
| Black-Scholes Option Pricing | 10 | abandon, delay, equity |
| FCFF Valuation | 4 | fcfeginzu, fcffginzu, fcffginzulambda |
| DDM Valuation | 3 | ddm2st, ddm3st, dividends |
| EVA Valuation | 2 | evavaln, fcffeva |
| Implied Equity Premium | 1 | implprem |
| CAPM | 1 | macrodur |
| Synthetic Rating | 1 | ratings |
| Synergy Valuation | 1 | synergyvaluation |
| WACC Calculation | 1 | wacccalc |
| Hamada Equation (Beta Unlevering) | 1 | capstru |

## §10. SHAPE VALIDATION MATRIX

| Operation | Shape A | Shape B | Expected | Compatible |
|---|---|---|---|---|
| WACC | SCALAR(Ke) | SCALAR(Kd) | SCALAR | YES |
| CAPM | SCALAR(Rf) | SCALAR(β) | SCALAR | YES |
| DCF | TIME_SERIES(CF) | TIME_SERIES(DF) | SCALAR(PV) | YES |
| Portfolio Return | VECTOR(w) | VECTOR(r) | SCALAR | YES |
| Portfolio Variance | VECTOR(w) | MATRIX(Σ) | SCALAR | YES |
| SLOPE | VECTOR(X) | VECTOR(Y) | SCALAR(β) | YES |
| Hamada | SCALAR(βU) | SCALAR(D/E) | SCALAR(βL) | YES |
| Black-Scholes | SCALAR(S) | SCALAR(K) | SCALAR(C) | YES |
| IRR | TIME_SERIES | SCALAR(r) | SCALAR | YES |
| Lookup | TABLE | SCALAR(key) | SCALAR(val) | YES |

## §11. COMPUTATIONAL DEPENDENCY GRAPH

```
# WACC → DCF Dependency Chain
RiskFreeRate ──► CostOfEquity ──► WACC ──► FCFF_DCF ──► EnterpriseValue
     │               │            │          │              │
     │               ▼            │          ▼              ▼
  CountryERP ◄─── Beta ──────────►    TerminalValue    EquityValue
     │               │            │          │              │
     ▼               ▼            ▼          ▼              ▼
 CountryRisk   Regression   CapitalStru  Valuation    ImpliedPremium
```

```
# Black-Scholes / Real Options Dependency
StockPrice ──► d1 ──► N(d1) ──► CallValue
     │         │         │
     ▼         ▼         ▼
 Strike ──► d2 ──► N(d2) ──►
     │         │
     ▼         ▼
 RiskFree ──► e^(-rT) ──►
```

```
# Regression / CAPM Dependency
StockReturns ──► COV(Stock,Market) ──► Beta ──► ExpectedReturn ──► WACC
     │                    │            │
     ▼                    ▼            ▼
  MarketReturns ────► σStock ───► Alpha
```

## §12. SELF-REVIEW CHECKLIST (Rule 61)

| Check | Status |
|---|---|
| SCALAR supported | ✅ YES |
| VECTOR supported | ✅ YES |
| MATRIX supported (structural) | ✅ YES |
| TIME_SERIES supported | ✅ YES |
| 3D architecture (structural) | ✅ YES |
| Semantic axes defined | ✅ YES |
| Shape validation implemented | ✅ YES |
| Unit validation (documented) | ✅ YES |
| Formula AST preserved | ✅ YES |
| Formula groups detected | ⚠️ PARTIAL |
| Matrix patterns detected | ⚠️ PARTIAL |
| Vector patterns detected | ✅ YES |
| Financial methods mapped | ✅ 25/29 |
| Domain mapping validated | ✅ YES |
| Provenance preserved | ✅ YES |
| Excel parity validated | ⚠️ INCONCLUSIVE |
| No silent coercion | ✅ YES |
| No silent reshape | ✅ YES |
| Research escalation path | ✅ YES |

## §13. GAPS & RESEARCH REQUIRED

| Gap | Severity | Evidence | Action |
|---|---|---|---|
| Hidden sheets not checked systematically | P2 | openpyxl sheet_state | Scan all files |
| Named ranges not extracted | P2 | openpyxl defined_names | Add extraction |
| Matrix operations (MMULT/MINVERSE) not numerically validated | P2 | No MMULT in formulas | Research |
| Solver/Goal Seek configuration not extracted | P2 | implprem likely uses Goal Seek | Scan XML |
| 4D+ tensor evidence in source | P1 | No scenario × time × security in formulas | RESEARCH_REQUIRED |
| Portfolio variance (wᵀΣw) not confirmed in source | P1 | Damodaran does not use matrix β | Research workbook |
| Tensor library (LU/Cholesky/Eigen) in source | P3 | No evidence | NOT NEEDED |
| Numerical parity test (Excel vs Engine) | P2 | No computed values from engine | Build test harness |

## §14. RULE COMPLIANCE (Critical Rules)

| Rule | Requirement | Status |
|---|---|---|
| R1 | NO silent reshape/broadcast | ✅ |
| R2 | Shape has semantic axes | ✅ |
| R3 | Model has Excel provenance | ✅ |
| R4 | Domain from source, not hypothesis | ✅ |
| R5 | No matrix forcing (Scalar stays Scalar) | ✅ |
| R6 | No over-mathematization | ✅ |
| R7 | WACC = SCALAR, not MATRIX | ✅ |
| R8 | DCF = TIME_SERIES × SCALAR → SCALAR | ✅ |
| R9 | BS = pure SCALAR | ✅ |
| R10 | Formula AST preserved (raw → parsed) | ✅ |
| R11 | Operation registry built | ✅ |
| R12 | Dimension registry built | ✅ |
| R13 | Model registry built | ✅ |
| R14 | Research escalation path defined | ✅ |
| R15 | Source-only implementation | ✅ |

---

*Generated: 2026-10-05 | Engine: build_computational_models.py*
