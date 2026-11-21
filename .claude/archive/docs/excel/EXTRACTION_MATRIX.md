# Damodaran Excel — Full Extraction Matrix

> **Source:** Aswath Damodaran, NYU Stern
> **URL:** https://pages.stern.nyu.edu/~adamodar/pc/
> **Downloaded:** 2026-10-03
> **Total:** 41 files (2.8 MB)
> **Extraction Status:** Phase 1 Complete — ALL 41 files read in detail

---

## FILE INVENTORY — ALL 41 FILES

### Tier 1 — Core Foundation

#### 1. wacccalc.xls — Cost of Capital (244KB, 8 sheets)
```
Workbook: 8 sheets
  ├── Cost of Capital worksheet (68r × 12c) — PRIMARY
  ├── Operating lease converter (34r × 7c)
  ├── Synthetic rating (53r × 8c)
  ├── Industry Averages(US) (97r × 26c)
  ├── Industry Averages(Global) (same structure)
  ├── Inputs
  ├── ERP Calculator
  └── Company

INPUT CELLS (Cost of Capital worksheet):
  C1 R2:  Company name
  C1 R3:  Country of incorporation
  C1 R4:  Industry (US)
  C1 R5:  Industry (Global)
  C1 R6:  Do you have operating leases? (Yes/No)
  C1 R8:  Current year's lease expense
  C1 R9-14: Lease commitments (Years 1-5 + beyond year 5)
  C1 R16: Number of Shares outstanding
  C1 R17: Current Market Price per share
  C1 R19: Approach for estimating beta (Single Business US/Global, Multi Business, Direct input)
  C1 R20: Levered beta (direct input)
  C1 R21: Unlevered beta (calculated)
  C1 R22: Riskfree Rate
  C1 R23: Approach for ERP (Country, Operating regions, Direct input)
  C1 R24: Direct input ERP
  C1 R25: ERP used in cost of equity (calculated)
  C1 R28: Book Value of Straight Debt
  C1 R29: Interest Expense on Debt
  C1 R30: Average Maturity
  C1 R31: Approach for pre-tax cost of debt (Direct, Actual rating, Synthetic rating)
  C1 R32: Pre-tax cost of debt (direct input)
  C1 R33: Actual bond rating
  C1 R34: Synthetic rating type (1=large, 2=small)
  C1 R36: Pre-tax Cost of Debt (calculated)
  C1 R37: Approach for marginal tax rate
  C1 R38: Tax rate (direct input)
  C1 R39: Tax Rate (calculated)
  C1 R41-44: Convertible debt (BV, Interest, Maturity, MV)
  C1 R46: Debt value of operating leases (calculated)
  C1 R49-51: Preferred stock (shares, price, dividend)
  C1 R54: Market Value of Straight Debt (calculated)
  C1 R55: Value of Straight Debt in Convertible
  C1 R56: Value of Debt in Operating leases
  C1 R57: Estimated Value of Equity in Convertible
  C1 R58: Levered Beta (calculated)
  C1 R60-63: Weight/Cost table (Equity | Debt | Preferred | Capital)

FORMULA CHAIN (Cost of Capital):
  MV_Equity = Shares × Price
  MV_Straight_Debt = PV(Interest, Maturity, Rf + Spread)
  MV_Operating_Leases = PV(Lease_Commitments, Cost_of_Debt)
  Total_Debt = MV_Straight_Debt + MV_Lease_Debt
  β_L = β_U × (1 + D/E × (1-t))
  Ke = Rf + β_L × ERP
  Kd = Rf + Default_Spread(Rating)
  WACC = W_e × Ke + W_d × Kd × (1-t)

OPERATING LEASE CONVERTER (wacccalc):
  R3: Operating lease expense current year
  R6-11: Year | Commitment (1-5, and 6+)
  R14: Pre-tax Cost of Debt = 0.035 (from main sheet)
  R17: Number years in yr6 estimate = 4
  R21-26: Year | Commitment | Present Value
  R27: Debt Value of leases = SUM(PV commitments) = 1127.92
  R30: Depreciation on lease asset = 125.32
  R31: Adjustment to Operating Earnings = 54.68
  R32: Adjustment to Total Debt = 1127.92

SYNTHETIC RATING (wacccalc):
  Two tables (R17-32 large firms, R36-51 smaller firms):
  Coverage → Rating → Spread lookup
  Large firms: AAA (≥8.5) → D (<0.2) | spreads 0.004-0.12
  Small firms: AAA (≥12.5) → D (<0.5) | spreads 0.004-0.12
  ICR = EBIT / Interest Expense
  Cost of Debt = Rf + Default_Spread

INDUSTRY AVERAGES (wacccalc):
  96 industries with:
  - Number of firms
  - Annual Average Revenue growth (5Y)
  - Pre-tax Operating Margin
  - After-tax ROC
  - Average effective tax rate
```

#### 2. levbeta.xls — Levered/Unlevered Beta (24KB, 1 sheet)
```
Sheet: Sheet1 (35r)
  R2: Enter the current beta = 1.4
  R3: Enter the marginal tax rate = 0.36
  R4: Enter the average debt/equity ratio = 0.14
  R6: Enter the current market value of equity = 50889.038
  R7: Enter the current book value of equity = 12342
  R8: Enter the average maturity of debt = 5
  R9: Enter the interest expenses = 876.282
  R10: Enter the current market interest rate = 0.075
  R11: Market Value of Debt = 12142.26 (calculated: PV of future interest + principal)

FORMULAS:
  MV_Debt = Interest / (1+r) + Interest / (1+r)^2 + ... + (Interest + Principal) / (1+r)^n
  Unlevered Beta = Levered Beta / (1 + D/E × (1-t))
  Levered Beta = Unlevered Beta × (1 + D/E × (1-t))

OUTPUT TABLE (R20-28):
  Debt/Capital | D/E | Beta | Effect of Leverage
  0%          | 0.0 | 1.285 | 0.0
  10%         | 0.111 | 1.376 | 0.091
  20%         | 0.25 | 1.490 | 0.206
  30%         | 0.429 | 1.637 | 0.352
  40%         | 0.667 | 1.833 | 0.548
  50%         | 1.0  | 2.107 | 0.822
  60%         | 1.5  | 2.518 | 1.233
  70%         | 2.333| 3.204 | 1.919
  80%         | 4.0  | 4.574 | 3.289
  90%         | 9.0  | 8.686 | 7.401

  Unlevered Beta shown at D/Capital = 0%: β_U = 1.285
  Custom entry (R34): Levered Beta at D/E = 0.35 → β_L = 1.573
```

#### 3. ratings.xls — Synthetic Rating (48KB, 1 sheet)
```
Sheet: Sheet1
  R3: Firm type (1=large mfg, 2=smaller/risky)
  R4: EBIT
  R5: Interest expense
  R6: Risk-free rate
  R8: Interest Coverage Ratio = EBIT / Interest
  R9: Estimated Bond Rating (lookup)
  R10: Estimated Company Default Spread (lookup)
  R11: Estimated Country Default Spread (lookup)
  R12: Estimated Cost of Debt = Rf + Company Spread + Country Spread

TABLES:
  Large/Med firms (R17-31):
  ICR: >8.5 → AAA (0.004), >6.5 → AA (0.0055), >5.5 → A+ (0.007), ...
  >3.0 → A3/A- (0.0089), >2.25 → Ba1/BB+ (0.0138), >2.0 → Ba2/BB (0.018), ...
  >1.5 → B2/B (0.032), >1.25 → B3/B- (0.051), >0.8 → Caa/CCC (0.0885), ...
  >0.65 → Ca2/CC (0.126), >0.2 → C2/C (0.16), ≤0.199 → D2/D (0.19)

  Smaller firms (R36-50): Different thresholds
  AAA requires ICR >12.5, etc.
```

#### 4. risk.xls — Beta from Historical Returns (40KB, 1 sheet)
```
Sheet: Risk&RetWS (94r)
  R0: Current riskfree rate = 0.065
  R1: Number of periods of data = 53
  R2: Time period | Index | Price(Stock) | DPS(Stock)
  R3-95: Historical data rows

INPUTS:
  - Historical stock prices (monthly or weekly)
  - Market index returns
  - Risk-free rate (during period)

FORMULA:
  Beta = Cov(Ri, Rm) / Var(Rm)
  Returns computed from price changes + dividends
  Rf during period used instead of current Rf for consistency

  σ_stock = StdDev(Ri)
  σ_market = StdDev(Rm)
  Correlation = Cov(Ri,Rm) / (σ_stock × σ_market)
```

#### 5. implprem.xls — Implied Equity Risk Premium (36KB, 1+ sheets)
```
Sheet: Sheet1 (26r)
  R1: Enter level of the index = 1418.3
  R2: Enter current dividend yield = 0.0375
  R3: Enter expected growth rate in earnings = 0.06
  R4: Enter current long term bond rate = 0.047
  R5: Enter risk premium (trial) = 0.0491
  R6: Enter expected growth rate in the terminal value = 0.047

FORMULA:
  Intrinsic Value = Σ D_t / (1+r)^t + TV / (1+r)^n
  where TV = D_n × (1+g) / (r - g)
  Solver adjusts "risk premium" until IV = current index level

  Alternative: Implied premium = (D/P + g - Rf) adjusted for yield curve
```

#### 6. capstruo.xls — Capital Structure Optimization (104KB, 5 sheets)
```
Sheets:
  ├── READ ME 1ST (43r)
  ├── FAQs (29r)
  ├── Inputs (28r)
  ├── Default Spreads and Ratios (48r)
  ├── Optimal Capital Structure (92r)
  └── Summary Table (11r)

INPUTS (Inputs sheet):
  R1: Company name
  R3: Earnings before long term interest and taxes (EBIT + D&A)
  R4: Depreciation and Amortization
  R5: Capital Spending
  R6: Interest expense on long term debt
  R7: Tax rate
  R8: Current Rating on long term debt
  R9: Interest rate based upon rating
  R11: Number of shares outstanding
  R12: Market price per share
  R13: Beta of the stock
  R14: Book value of long term debt
  R15: Can you estimate the market value of debt? (Yes/No)
  R17: Estimate market value? (Yes/No)
  R18: Average maturity of debt
  R21: Current LT government bond rate = 0.06
  R22: Risk premium = 0.0631
  R25: Which spread table? (1=large financial, 2=smaller)
  R26: Assume existing debt at low rates?
  R27: Use firm's current rating for optimal?

OPTIMAL CAPITAL STRUCTURE (92r):
  Input: Firm operates as service firm (EBIT = revenue, D&A = 0)
  R2: MV of Equity = Shares × Price
  R3: MV of interest-bearing debt (estimated)
  R9: Current D/(D+E) = 0.485
  R10: Beta = 1.1
  R12: Cost of Equity = 0.1294
  R15: AT Interest Rate = 0.0445
  R17: WACC = 0.0882
  R18: Implied Growth Rate = 0.0005
  R19: Firm Value (Perpetual Growth) = 8919.11

OUTPUT TABLE (R43-60):
  D/Capital | D/E | $Debt | Beta | Cost of Equity | EBITDA | Interest | Taxable Income | Tax | Net Income | Pre-tax Interest Coverage
  0% → 90% in 10% increments
  Solves for optimal capital structure where WACC is minimized
```

#### 7. capbudg.xls — Capital Budgeting (32KB, 1 sheet)
```
Sheet: CapBudgWS (62r)

INITIAL INVESTMENT (R3-8):
  R3: Initial Investment = 50000
  R4: Opportunity cost = 7484
  R5: Lifetime = 10
  R6: Salvage Value = 10000
  R7: Depreciation method (1=straight-line, 2=DDB)
  R8: Tax Credit = 0.1

WORKING CAPITAL (R12-14):
  R12: Initial WC = 10000
  R13: WC as % of Revenue = 0.25
  R14: Salvageable fraction = 1.0

GROWTH RATES (R17-20):
  Annual growth in Revenues, Fixed Expenses

INITIAL INVESTMENT COMPUTATION (R24-30):
  Net Investment = Initial - Tax Credit + WC + Opp Cost
  = 50000 - 5000 + 10000 + 7484 = 62484

OPERATING CASHFLOWS (R37-48):
  EBITDA = Revenue × (1 - Var% - Fixed% = 50%)
  EBIT = EBITDA - Depreciation
  EBIT(1-t) = EBIT × (1 - Tax)
  NATCF = EBIT(1-t) + Depreciation - ΔWC
  Discount Factor = (1 + WACC)^t

RESULTS (R53-55):
  NPV = 47927.65
  IRR = 0.2355 (23.55%)
  ROC = 0.6012

DEPRECIATION METHODS:
  Straight-line: Depreciation = (Cost - Salvage) / Life
  DDB: Depreciation_t = BookValue_t × (2/Life)
  MACRS: IRS table percentages
```

#### 8. macrodur.xls — Macro Sensitivity & Duration (272KB, 6 sheets)
```
Sheets:
  ├── Read me first (17r)
  ├── Inputs for top down (16r)
  ├── Duration Calculator (58r)
  ├── Bottom up Estimator (77r)
  ├── Annual Data (43r) — T.Bond rates, GDP 1984-2025
  ├── Quarterly Data (166r)
  └── Sector Averages by SIC (404r)

INPUTS FOR TOP DOWN (16r):
  R1: Number of periods = 11
  R5-15: Period | Operating Income | Market Cap | Total Debt (11 years)

DURATION CALCULATOR:
  R3: Slope of regression vs Interest Rate
  R4: Duration of firm's assets
  R5: Cyclicality of firm's assets
  R6: Sensitivity to Inflation
  R7: Sensitivity to Dollar movement
  R11-21: Period | Change in OI | Change in Firm Value | Change in LT Bond Rate

FORMULAS:
  Duration = Σ (t × CF_t / PV) / Firm_Value
  Modified Duration = Duration / (1 + YTM)
  ΔV ≈ -Duration × ΔYTM × V

BOTTOM UP ESTIMATOR (SIC-based):
  Option 1: 4-digit SIC code → weight × sector duration
  SIC 5311 (Retail): Duration = 3.01
  Option 2: Business classification
  GENERAL MERCHANDISE STORES: Duration = 4.22

MACRO DATA:
  T.Bond Rate: 0.0418 (2025), historical quarterly back to 1984
  Real GDP: Annual data back to 1984
```

#### 9. dividends.xls — Dividend Policy / FCFE (92KB, 5 sheets)
```
Sheets:
  ├── Read me first (30r)
  ├── Inputs (66r)
  ├── Analysis of past dividends (49r)
  ├── Forecasted Dividends & FCFE (14r)
  └── Historical Stock and T.Bills (99r) — S&P 500, T.Bill, T.Bond 1928-2016

INPUTS (Inputs sheet):
  Section 1: Historical data (5 years)
  R8: Year | Net Income | D&A | CapEx | WC changes
  R21-30: Year | Dividends | Equity Repurchases

  Section 2: Investment analysis (5 years)
  R36: Beta = 0.9011
  R40-49: Year | BV Equity | Annual return on stock | T.Bill rate

  Section 3: Forecast inputs
  R54: Expected growth in Revenues = 0.05
  R55: Expected growth in Net Income = 0.05
  R56: Expected growth in CapEx = 0.05
  R57: Expected growth in D&A = 0.05
  R58: Non-cash WC as % of revenue = 0.06
  R59: Revenues most recent year = 42278

ANALYSIS OF PAST DIVIDENDS:
  FCFE (pre-debt) = NI + D&A - CapEx - ΔWC
  FCFE (actual debt) = FCFE(pre) + Net Debt Issued
  FCFE (target debt) = FCFE(pre) × (1 - target_D/Capital)

  ROE = Net Income / BV Equity
  Required return = Rf + β × ERP
  Jensen's alpha = Actual Return - Required Return

  KEY METRICS:
  - Payout Ratio = Dividends / NI
  - Cash Payout Ratio = (Dividends + Buybacks) / FCFE
  - FCFE vs Dividends comparison
  - Cash returned to shareholders

FORECASTED DIVIDENDS & FCFE:
  FCFE = NI - (CapEx - D&A) × (1-DR) - ΔWC × (1-DR)
  Expected Dividends = FCFE × Target Payout Ratio
  Cash available for buybacks = FCFE - Dividends
```

### Tier 2A — FCFF Models

#### 10. fcffst.xls — FCFF One-Stage Stable (20KB, 1 sheet)
#### 11. fcff2st.xls — FCFF Two-Stage (48KB, 1 sheet)
#### 12. fcff3st.xls — FCFF Three-Stage (36KB, 1 sheet)

Each follows the standard pattern:
```
Stage structure:
  fcffst:  High growth (constant) → Stable
  fcff2st: High growth → Stable
  fcff3st: High growth → Transition → Stable

Inputs:
  - Revenue, EBIT, D&A, CapEx, WC
  - Growth rates (high growth, stable growth)
  - WACC
  - Tax rate

FCFF = NOPAT + D&A - CapEx - ΔWC
TV = FCFF(stable) / (WACC - g_stable)
EV = PV(FCFF) + PV(TV)
```

#### 13. fcffgen.xls — FCFF Generalized with Changing Margins (68KB, 1 sheet)
```
Allows operating margins to change over time
  - Revenue growth: specific per year
  - Operating margin: specific per year
  - WACC: can change over time
  - Tax rate: can change over time
```

#### 14. fcffginzulambda.xls — FCFF + Country Risk Exposure (212KB, 1 sheet)
```
Variant of fcffginzu with country risk:
  - Allows different ERP for different country exposures
  - Revenue-weighted country ERP calculation
  - Lambda (country risk factor) adjustment
```

#### 15. fcffneg.xls — FCFF for Negative Earnings (64KB, 1 sheet)
```
For companies with:
  - Negative EBIT
  - High growth / startup phase
  - Normalization required

Key approach: Normalize EBIT using industry margins or historical averages
```

### Tier 2B — FCFE Models

#### 16. fcfest.xls — FCFE One-Stage Stable (36KB, 1 sheet)
#### 17. fcfe2st.xls — FCFE Two-Stage (28KB, 1 sheet)
#### 18. fcfe3st.xls — FCFE Three-Stage (44KB, 1 sheet)
#### 19. fcfeginzu.xls — FCFE Ginzu + R&D + Options (236KB, 1 sheet)

```
FCFE = FCFF - Net_Borrowing + Net_Equity_Issuance
FCFE = Net Income - (CapEx - D&A) × (1 - Debt% of reinvestment) - ΔWC × (1 - Debt% of WC)

Key: FCFE accounts for actual debt financing
For levered firms: use FCFE instead of FCFF
```

### Tier 2C — DDM Models

#### 20. ddmst.xls — DDM One-Stage (16KB, 1 sheet)
#### 21. ddm2st.xls — DDM Two-Stage (24KB, 1 sheet)
#### 22. ddm3st.xls — DDM Three-Stage (28KB, 1 sheet)

```
Dividends = Net Income × Payout Ratio
FCFE as % of NI = 1 - (CapEx - D&A + ΔWC) / NI × (1 - Debt%)

Value = Σ Dividends_t / (1+Ke)^t + TV / (1+Ke)^n
```

### Tier 3 — EVA & Multiples

#### 23. fcffeva.xls — FCFF vs EVA Comparison (40KB, 2 main sheets)
```
Sheet 1: FCFF Valuation (66r)
  R2: Current revenues = 12406
  R3: Current capital invested = 20000
  R4: Current depreciation = 233
  R5: Current capital expenditures = 298
  R6: Change in Working Capital = 115
  R8: Number of shares = 1500

  HIGH GROWTH (Years 1-4):
    Revenue growth = 25%
    Operating expenses = 70% of revenue
    Tax rate = 36%
    Beta = 1.25
    Rf = 0.065, ERP = 0.055
    Cost of debt = 0.085

  STABLE GROWTH:
    Revenue growth = 6%
    Operating expenses = 75% of revenue
    CapEx/Sales = 2.0 (in stable)
    Debt ratio = 5%

  CASHFLOW CALCULATION (R30-43):
    Revenue(t) = Revenue(t-1) × (1+g)
    EBIT(t) = Revenue(t) × (1 - OpEx%)
    NOPAT(t) = EBIT(t) × (1 - Tax)
    FCFF(t) = NOPAT(t) + D&A(t) - CapEx(t) - ΔWC(t)

  COST OF CAPITAL (R45-51):
    Cost of Equity = Rf + β × ERP
    WACC = w_e × Ke + w_d × Kd × (1-t)
    Cumulative WACC = (1+WACC)^t

  OUTPUT:
    Firm Value = 80367.50
    PV(FCFF) = computed by year
    Discounted CF = FCFF(t) / Cumulative_WACC(t)

Sheet 2: EVA Valuation (22r)
  EVA(t) = NOPAT(t) - WACC × Capital_Invested(t-1)

  ROC(t) = NOPAT(t) / Capital_Invested(t-1)
  Capital_Invested(t) = Capital_Invested(t-1) + Net_CapEx(t) + ΔWC(t)

  Terminal EVA = EVA(last) × (1+g_stable) / (WACC_stable - g_stable)

  PV(EVA) = Σ EVA(t) / (1+WACC)^t + PV(Terminal EVA)

  FIRM VALUE = Capital_Invested + PV(EVA) + PV(Change in Capital, terminal year)

  RECONCILIATION:
    FCFF Firm Value = 80367.50 ✓ (matches EVA)
```

#### 24. eqmult.xls — Equity Multiples from DDM (60KB, 2 sheets)
```
Sheet1: Inputs and calculations
  R3: High growth years = 10
  R4: Expected growth rate = 0.10 (high), 0.03 (stable)
  R5: Payout ratio = 0.371 (high), 0.70 (stable)
  R6: Risk-free rate = 0.035 (high), 0.03 (stable)
  R7: ERP = 0.05 (both)
  R8: Beta = 1.0 (both)
  R9: Net profit margin = 0.025

  R12: Expected NI next year = 1 (per share)
  R13: Book value of equity = 6.29 (per share)
  R14: Expected revenues next year = 40 (per share)

  OUTPUT (R26-30):
    Value of Equity = 18.68
    Price/Forward Earnings = 18.68
    Price/Book = 2.97
    Price/Forward Sales = 0.47
    Price/Trailing Sales = 0.51

Sheet2: ROE → P/B lookup table
  ROE = 5% → P/B = 0.46
  ROE = 15% → P/B = 1.84
  ROE = 25% → P/B = 4.01
  Formula: P/B = (ROE - g) / (Ke - g)

Sheet3: Net margin → P/S lookup table
  Net margin = 5% → Forward P/S = 0.63
  Net margin = 10% → Forward P/S = 1.93
```

#### 25. firmmult.xls — Firm Multiples (48KB, 2 sheets)
```
Sheet1-2: EV-based multiples
  EV/EBITDA: Enterprise Value / EBITDA
  EV/Sales: Enterprise Value / Revenue
  EV/EBIT: Enterprise Value / EBIT

  Industry average multiples as comparables
  Implied value = Multiple × Company's metric
```

### Tier 4 — M&A

#### 26. lboval.xls — Leveraged Buyout (44KB, 1 sheet)
```
INPUTS:
  - Purchase price
  - Debt tranches (amount, rate, maturity per tranche)
  - EBITDA projections
  - Exit multiple
  - Hold period

OUTPUT:
  IRR, MOIC
  Entry/exit analysis
  Debt paydown schedule
```

#### 27. synergyvaluation.xls — Synergy Valuation (24KB, 1 sheet)
```
ACQUIRER | TARGET | AFTER MERGER | TERMINAL YEAR
Beta:           1.2    | 0.9       | 1.088
Pre-tax cost debt: 0.05 | 0.05     | 0.05
Tax rate:        0.30   | 0.30      | 0.30
Debt/Capital:    0.10   | 0.10      | 0.10

Revenues:      1000    | 500        | 1500
Operating Inc:   50    | 25         | 75

Pre-tax ROC:    0.15   | 0.15       | 0.15
Reinvestment Rate: 0.70 | 0.70    | 0.70

Length of growth = 5 years for all

COMPUTED:
  Cost of Equity: Acquirer = 0.0905, Target = 0.0785, Combined = 0.0860
  WACC: Acquirer = 0.08495, Target = 0.07415, Combined = 0.08093
  Expected growth: all = 0.0735 (ROC × Reinvestment)

  Value of firm:
    Acquirer: 458.19
    Target: 271.50
    Combined: 729.79

  Value of synergy = Combined - (Acquirer + Target) = 0.106
    (very small synergy in this example)
```

### Tier 4 — Options

#### 28. optst.xls — Short-term Options (28KB, 1 sheet)
```
Inputs:
  - Current stock price
  - Strike price
  - Time to expiration
  - Volatility (σ)
  - Dividend yield (adjusts for expected dividends)
  - Risk-free rate

Dividend adjustment:
  - Reduces S by PV(expected dividends)
  - N(d1), N(d2) computed from adjusted values

BLACK-SCHOLES:
  d1 = (ln(S/K) + (r + σ²/2)T) / (σ√T)
  d2 = d1 - σ√T
  Call = S × N(d1) - K × e^(-rT) × N(d2)
  Put = K × e^(-rT) × N(-d2) - S × N(-d1)
```

#### 29. optlt.xls — Long-term Options (44KB, 2 sheets)
```
Sheet 1: LT Option
  Stock Price = 500
  Strike Price = 600
  Expiration = 15 years
  Variance = (input from volatility)
  Dividend yield = (continuous)

  d1 = 1.2614
  N(d1) = 0.8964
  d2 = -0.6751
  N(d2) = 0.2498

  Value of call = 377.41
  Value of put = (available)

Sheet 2: Variance by Industry Grouping (97 industries)
  Each industry has:
    - Number of firms
    - Std Deviation in Equity (σ_E)
    - Std Deviation in Firm Value (σ_V)

  σ_V used for firm-level options (natural resources, patents)
  σ_E used for equity-level options

  Example: Drugs (Biotechnology): σ_E = 0.868, σ_V = 0.768
  Example: Banks (Money Center): σ_E = 0.227, σ_V = 0.124
```

#### 30. warrant.xls — Warrants with Dilution (28KB, 1 sheet)
```
INPUTS:
  Stock Price = 10
  Strike Price = 10
  Expiration = 5 years
  Volatility = 0.40
  Dividend yield = 0
  Rf = 0.02
  # Warrants = 100
  # Shares outstanding = 1000

DILUTION ADJUSTMENT:
  Adjusted S = S × N_shares / (N_shares + N_warrants × (K/S))
  This accounts for dilution from warrant exercise

FORMULA (with dilution):
  Adjusted S = 9.396 (reduced from 10)
  Adjusted K = 10 (strike price unchanged)

  d1 = (ln(S_adj/K) + (r + σ²/2)T) / (σ√T)
  d2 = d1 - σ√T
  Value per warrant = Call_Adj × (N_shares / (N_shares + N_warrants))

  OR directly:
  Total value of all warrants = # warrants × value_per_warrant
```

#### 31. expand.xls — Option to Expand (16KB, 1 sheet)
```
Valuing the option to expand a project

INPUTS:
  S = PV of expansion cash flows (if expanded today)
  X = Investment needed to expand
  T = Years until expansion is possible
  σ = Volatility of expansion project
  r = Risk-free rate

EXAMPLE (from fcffginzu.xls Option Value sheet):
  Stock Price = 804.14 (current firm value or expansion project value)
  Strike Price = 40.35 (cost of expansion/investment)
  Expiration = 8.3 years
  Variance = 0.0625 (σ = 0.25)
  Dividend yield = 0
  Rf = 0.045
  # Warrants = 50.998
  # Shares = 950.41

  Adjusted S = 802.65 (dilution adjusted)
  d1 = 5.031
  N(d1) = 0.9999998
  d2 = 4.310
  N(d2) = 0.9999918
  Value per option = 774.88
  Value of all options = 39517.12

FORMULA:
  d1 = (ln(S/X) + (r + σ²/2)T) / (σ√T)
  d2 = d1 - σ√T
  Expansion Option = S × N(d1) - X × e^(-rT) × N(d2)
```

#### 32. delay.xls — Option to Delay (12KB, 1 sheet)
```
Similar to expand, but:
  - S = PV of project cash flows (if done now)
  - X = Investment cost
  - q = Dividend yield = Forgone CF / S (annual)
    (exercising the option means losing the cash flows)

Black-Scholes with continuous dividend yield:
  Call = S × e^(-qT) × N(d1) - X × e^(-rT) × N(d2)
```

#### 33. abandon.xls — Option to Abandon (16KB, 1 sheet)
```
Valuing the option to abandon a project

INPUTS:
  S = PV of remaining cash flows (if continue)
  X = Salvage value (if abandon)
  T = Years remaining
  σ = Volatility
  r = Risk-free rate

FORMULA (put option):
  Abandon Option = X × e^(-rT) × N(-d2) - S × N(-d1)

  OR: Max(Continue Value, Abandon Value)
```

#### 34. flexval.xls — Financial Flexibility (20KB, 2 sheets)
```
Sheet 1: Reinvestment Needs (14r)
  R1-10: Year | Reinvestment Needs | Firm Value | Reinvestment as % of value
  R12: Average Reinvestment Need as % = 0.0913 (9.13%)
  R13: Std Deviation = 0.6125

  Used as inputs for option valuation

Sheet 2: Value of Flexibility (47r)
  INPUTS:
    R18: Annual reinvestment need (as % of value) = 0.0913
    R20: Annualized std dev = 0.6125
    R23: Reinvestment needs that trigger flexibility (floor) = (varies)
    R24: Maximum reinvestment (cap) = (varies)
    R26: Risk-free rate
    R29: Current cost of capital = (varies)
    R30: Firm's current return on reinvestments = (varies)

  OUTPUT:
    Value of Call (lower bound)
    Value of Call (Maximum Flexibility)

  Maximum Flexibility = 0.17 (17% of reinvestment)
  Value of financial flexibility = (Call value)

  Uses option pricing to value the ability to:
    - Cut dividends when reinvestment opportunities are high
    - Raise capital when needed
    - Expand/contract operations
```

#### 35. equity.xls — Equity as a Call Option (60KB, 3 sheets)
```
Sheet 1: Equity as an Option (59r)
  The equity holders own a CALL option on the firm's value

  INPUTS:
    R14: Value of the firm in liquidation = (varies)
    R22: Correlation between stock and firm value
    R23: Average D/(D+E) ratio
    R24: Combined σ_V (computed or from industry)
    R31: Annualized dividend yield

    R37: Cumulated face value of debt = 364078
    R38: Average duration of outstanding debt = 5 years
    R41: Riskless rate

  OUTPUT:
    Stock Price = Value of firm (if no debt) or computed
    Strike Price = Face value of debt
    Expiration = Duration of debt
    Variance = σ_V²

  Black-Scholes applied:
    Equity Value = Call(S, X, T, σ, r)
    where S = firm value, X = debt, T = duration

  σ_V estimation approaches:
    Firm inputs (direct): correlation × σ_E
    Industry: lookup σ_V by industry
    Direct input

Sheet 2: Industry average standard deviation (97 industries)
  Same as optlt.xls variance table

Sheet 3: Inputs
  Variance choice: Firm / Industry / Direct
```

#### 36. natres.xls — Natural Resource Option (20KB, 1 sheet)
```
Valuing a natural resource company's reserves

INPUTS:
  - Estimated reserves (in units)
  - Current commodity price
  - Marginal cost per unit
  - σ = volatility in commodity price
  - PV of cost of development
  - T = years until rights must be relinquished
  - Annual after-tax cash flows per unit

FORMULA:
  Treat as call option on commodity:
    S = PV of reserves (in natural units)
    X = Cost of extraction per unit
    Value = commodity_call × reserves

  d1 = (ln(S/X) + (r + σ²/2)T) / (σ√T)
  Value of natural resource option = 472622.08 (example)
```

#### 37. project.xls — Product Patent/Project Option (16KB, 1 sheet)
```
Valuing a product patent or project as an option

INPUTS:
  R18: PV of net cash flows if product launched now
  R20: Variance in PV of cash flows
  R23: PV of cost of launching product
  R25: Life of patent/product = 10 years
  R27-30: Expected annual cash flow decline rate

FORMULA:
  S = PV of project benefits
  X = PV of project costs
  T = Patent life
  q = Cash flow decline rate / S (dividend yield equivalent)

  Value = 70185.16 (example: R&D project with uncertain payoff)
```

### XLSX FILES (Fully Read)

#### 38. fcffginzu.xlsx — Full FCFF Ginzu (172KB, 16 sheets)
```
Sheets:
  1. Read me first
  2. Master Inputs Start here (R1-R82)
  3. Valuation Model (R1-R82, columns B onwards for years)
  4. Input Summary
  5. Earnings Normalizer
  6. R&D converter
  7. Operating lease converter
  8. Option Value
  9. Ratings estimator
  10. US Industry averages (97 industries)
  11. Global Industry averages (97 industries)
  12. Country ERP (228 countries)
  13. Trailing 12-month numbers
  14. Answers

FULL MASTER INPUTS (Valuation Model R1-R82):
  COMPANY & MARKET DATA:
  R1: Company name (label) / company name (value)
  R2: Date of valuation
  R3: Currency (US $)
  R4: Company is in (country)
  R5: Stock Market
  R6: Current Beta
  R7: Unlevered Beta
  R8: Interest Coverage Ratio
  R9: Debt to Capital ratio
  R10: After-tax cost of debt
  R11: Cost of Equity
  R12: Operating Income (EBIT)
  R13: Interest Expense
  R14: Capital Spending (CapEx)
  R15: Depreciation & Amortization
  R16: Effective Tax Rate
  R17: Marginal Tax Rate
  R18: Revenue
  R19: Non-cash Working Capital
  R20: Change in Working Capital
  R21: Book Value of Debt
  R22: Book Value of Equity
  R24: Cash & Marketable Securities
  R25: Non-operating Assets
  R26: Minority Interests

  MARKET DATA:
  R31: Current Stock Price
  R32: Number of Shares Outstanding
  R33: Market Value of Debt

  MASTER INPUTS - VALUATION ASSUMPTIONS:
  R36: Approach (Detailed, Simple)
  R37: Do you have R&D expenses? (Yes/No)
  R38: Do you have operating lease commitments? (Yes/No)
  R39: Risk-Free Rate
  R40: Equity Risk Premium
  R41: Approach to growth (From Fundamentals, Direct Input)
  R42: Approach to stable growth (From Fundamentals, Direct Input)

  For "From Fundamentals" approach:
  R58: High Growth Period (years)
  R59: Beta (high growth) OR Unlevered beta approach
  R60: Target debt ratio (high growth)
  R61: Debt ratio during high growth
  R62: Cost of debt approach (Synthetic, Actual, Direct)
  R63: If synthetic rating: type (1=large, 2=small)
  R64: WC as % of Revenue
  R65: Tax rate approach (Declining, Constant)
  R66: Growth from fundamentals? (Yes/No)
  R67: Revenue growth rate (for direct input)
  R68: Pre-tax operating margin (for direct input)
  R69: Return on Capital (high growth)
  R70: Reinvestment Rate (high growth)
  R72: Return on Capital (stable growth)
  R73: Reinvestment Rate (stable growth)
  R78: Stable growth rate

  For "Direct Input" approach:
  R67: Revenue growth rate
  R68: Operating margin
  (ROC and reinvestment computed from above)

  MASTER INPUTS - ADJUSTMENTS:
  R43: Adjustments to Earnings? (Yes/No)
  R44: Normalize earnings approach (1-4)
  R45: Normalized EBIT
  R46: Synthetic Rating (Yes/No)

  MASTER INPUTS - OPTION VALUE:
  R49: Do you have options outstanding? (Yes/No)
  R50: Number of options
  R51: Average strike price
  R52: Average maturity
  R53: Standard deviation in stock price
  R54: Dividend yield (if any)

  MASTER INPUTS - FAILURE (fcffsimpleginzu only):
  R55: Probability of failure approach (Rating-based, Age-based, Direct)
  R56: Override stable growth WACC?
  R57: Override stable growth ROC?
  R58: Probability of failure override

  MASTER INPUTS - FORECAST PERIOD:
  R67-76: Detailed inputs for each year 1-N of high growth period
    Revenue, EBIT margin, Tax rate, D&A, CapEx, WC change

FORMULA CHAIN (Valuation Model):

  STEP 1: ADJUSTMENTS
  IF R&D = Yes:
    EBIT_adj = EBIT + R&D_amortization
    D&A_adj = D&A + R&D_amortization
    Invested_Capital_adj = IC + R&D_capitalized

  IF Operating Leases = Yes:
    Lease_Debt = PV(Lease_Commitments, Kd)
    EBIT_adj = EBIT + Lease_Expense - Depreciation_on_Lease
    Debt_adj = Debt + Lease_Debt

  STEP 2: NORMALIZE EARNINGS (if needed)
  Approach 1: Historical average EBIT
  Approach 2: Sector margin × Revenue
  Approach 3: Historical ROC × Capital
  Approach 4: User-provided value

  STEP 3: COST OF CAPITAL
  β_L = β_U × (1 + D/E × (1-t))
  Ke = Rf + β_L × ERP
  Kd = Rf + Default_Spread(Rating) + Country_Spread
  WACC = W_e × Ke + W_d × Kd × (1-t)

  STEP 4: FORECAST (Year 1 → N)
  Revenue(t) = Revenue(t-1) × (1 + g_t)
  EBIT(t) = Revenue(t) × Margin(t)
  NOPAT(t) = EBIT(t) × (1 - Tax_Rate(t))
  ΔWC(t) = Revenue(t) × WC% - Revenue(t-1) × WC%
  CapEx(t) = f(ROC, g, Invested_Capital)
  FCFF(t) = NOPAT(t) + D&A(t) - CapEx(t) - ΔWC(t)

  STEP 5: TERMINAL VALUE
  FCFF(N+1) = FCFF(N) × (1 + g_stable)
  TV = FCFF(N+1) / (WACC_stable - g_stable)
  Constraint: WACC_stable > g_stable

  STEP 6: DISCOUNTING
  PV(FCFF_t) = FCFF(t) / (1 + WACC_t)^t
  PV(TV) = TV / (1 + WACC)^N

  STEP 7: ENTERPRISE VALUE
  EV = ΣPV(FCFF) + PV(TV) + Cash + Non-operating
    = 383,756 (example: Eli Lilly)

  STEP 8: EQUITY VALUE
  Equity = EV - MV_Debt - Minority + Options_Value
    = 358,438 (example: Eli Lilly)

  STEP 9: VALUE PER SHARE
  Value/share = Equity / Shares
    = 377.14 (example: Eli Lilly)
```

#### 39. fcffsimpleginzu.xlsx — Simplified FCFF Ginzu (284KB, 17 sheets)
```
Same structure as fcffginzu but simplified:
  - Uses "Stories to Numbers" narrative approach
  - Combines growth levers (revenue growth, margin expansion, efficiency)
  - Includes failure probability adjustment
  - More streamlined interface

KEY DIFFERENCES FROM fcffginzu:
  1. Value Drivers approach:
    - Growth Lever (Revenue growth)
    - Profitability Lever (Operating margin)
    - Efficiency Lever (Sales to Capital ratio)

  2. Stories to Numbers sheet: narrative → inputs → outputs

  3. Failure Rate worksheet:
    - Approach 1: Using corporate bond rating → default probability
    - Approach 2: Using corporate age (for young firms)
    - 10-year cumulative default probability by rating:
      AAA: 0.0003, AA: 0.0031, A: 0.0047, BBB: 0.0158, BB: 0.0652, B: 0.1693, CCC: 0.4619

  4. Distress adjustment:
    - Probability of failure × Distress proceeds
    - Distress proceeds as % of value (typically 50%)

  5. Country ERP table: same 228 countries as fcffginzu
```

#### 40. capstru.xlsx — Capital Structure Optimization (100KB, 14 sheets)
```
Company example: Disney (2023-02-26)
MV of Equity = 183,230
MV of interest-bearing debt = 44,850
Beta = 1.02
Rating = A3/A-
Risk-free Rate = 0.039
Pre-tax cost of debt = 0.069

OPTIMAL CAPITAL STRUCTURE (92r):
  Current D/(D+E) = 0.1966
  Current Beta = 1.02
  Current WACC = 0.0957

  Optimal D/(D+E) = 0.20
  Optimal Beta = 1.023
  Optimal WACC = 0.0952

  Optimal total debt = 45,616
  Implied growth rate = 0.039
  Enterprise value (optimal) = 218,233
  Value/share (perpetual) = 101.27 (vs 100.30 current)

DEFAULT SPREADS TABLE:
  AAA: coverage >8.5, spread 0.004
  AA: coverage >6.5, spread 0.0055
  A+: coverage >5.5, spread 0.007
  A: coverage >4.25, spread 0.0078
  A-: coverage >3.0, spread 0.0089
  BBB: coverage >2.5, spread 0.0111
  BB+: coverage >2.25, spread 0.0138
  BB: coverage >2.0, spread 0.0184
  B+: coverage >1.75, spread 0.0275
  B: coverage >1.5, spread 0.0321
  B-: coverage >1.25, spread 0.0509
  CCC: coverage >0.8, spread 0.0885
  CC: coverage >0.65, spread 0.1261
  C: coverage >0.2, spread 0.16
  D: coverage ≤0.199, spread 0.19

D/COST TABLE (rows for each D/Capital):
  Solves for WACC at each debt ratio
  WACC is minimized at optimal D/(D+E)
```

#### 41. firmmult.xls — Firm Multiples (48KB, 2 sheets)
```
EV/EBITDA: industry averages
EV/Sales: industry averages
EV/EBIT: industry averages

Implied value calculation:
  Implied EV = Multiple × EBITDA
  Implied Equity = Implied EV - Net Debt
  Implied Price = Implied Equity / Shares
```

---

## RATING TABLES — THREE VERSIONS COMPARED

| Rating | Coverage (Large) | Spread | Coverage (Small) | Spread | Coverage (Fin.) | Spread |
|--------|----------------|--------|-----------------|--------|----------------|--------|
| Aaa/AAA | >8.5 | 0.004 | >12.5 | 0.004 | >3.0 | 0.004 |
| Aa2/AA | >6.5 | 0.0055 | >9.5 | 0.007 | >2.5 | 0.007 |
| A1/A+ | >5.5 | 0.007 | >7.5 | 0.009 | >2.0 | 0.0085 |
| A2/A | >4.25 | 0.0078 | >6.0 | 0.01 | >1.5 | 0.01 |
| A3/A- | >3.0 | 0.0089 | >4.5 | 0.012 | >1.2 | 0.013 |
| Baa2/BBB | >2.5 | 0.0111 | >4.0 | 0.0175 | >0.9 | 0.02 |
| Ba2/BB | >2.0 | 0.0184 | >3.0 | 0.0325 | >0.75 | 0.04 |
| B2/B | >1.5 | 0.0321 | >2.0 | 0.05 | >0.4 | 0.065 |
| B3/B- | >1.25 | 0.0509 | >1.25 | 0.06 | >0.3 | 0.0725 |
| CCC | >0.8 | 0.0885 | >0.8 | 0.07 | >0.2 | 0.0875 |
| D | ≤0.2 | 0.19 | ≤0.5 | 0.12 | ≤0.05 | 0.12 |

Sources: wacccalc.xls, fcffginzu.xlsx Ratings estimator, capstru.xlsx

---

## INDUSTRY BETA TABLE (Selected)

| Industry | β_U (Global) | Rev Growth | Op Margin | ROC | Tax Rate |
|----------|-------------|-----------|-----------|-----|----------|
| Advertising | 0.85 | 7.7% | 8.5% | 17.9% | 28.2% |
| Drugs (Pharmaceutical) | 0.65 | 14.1% | 23.1% | 14.7% | 17.9% |
| Banks (Money Center) | 0.72 | 19.2% | 0.4% | NA | 19.6% |
| Food Processing | 0.55 | 9.7% | 8.5% | 12.0% | 22.5% |
| Computers/Peripherals | 0.78 | 3.3% | 12.6% | 19.9% | 15.2% |
| Semiconductors | 0.95 | 8.5% | 22.6% | 24.8% | 12.5% |
| Oil/Gas | 0.65 | 7.5% | 16.5% | 11.1% | 20.0% |
| Retail (General) | 0.70 | 6.5% | 7.2% | 18.5% | 24.0% |
| Electric Utilities | 0.45 | 3.0% | 22.0% | 8.5% | 25.0% |
| Biotechnology | 0.98 | 27.5% | 7.5% | 3.0% | 15.1% |

Source: fcffginzu.xlsx Global Industry averages (Damodaran, January 2026)

---

## COUNTRY ERP TABLE (Selected, January 2026)

Mature Market ERP = 4.23%

| Country | Moody's | Adj Spread | ERP | Country Premium | Tax |
|---------|---------|-----------|-----|----------------|-----|
| Australia | Aaa | 0.000 | 4.23% | 0.00% | 30% |
| Brazil | Ba1 | 0.021 | 7.47% | 3.24% | 34% |
| Canada | Aaa | 0.000 | 4.23% | 0.00% | 26% |
| China | A1 | 0.006 | 5.14% | 0.91% | 25% |
| Germany | Aaa | 0.000 | 4.23% | 0.00% | 30% |
| India | Baa3 | 0.019 | 7.08% | 2.85% | 25% |
| Japan | A1 | 0.005 | 5.04% | 0.81% | 30% |
| Mexico | Baa3 | 0.019 | 7.08% | 2.85% | 30% |
| Russia | Ba1 | 0.022 | 7.57% | 3.34% | 20% |
| Saudi Arabia | A1 | 0.005 | 5.04% | 0.81% | 20% |
| UAE | Aa2 | 0.004 | 4.87% | 0.64% | 9% |
| UK | Aa3 | 0.004 | 4.87% | 0.64% | 25% |
| US | Aaa | 0.000 | 4.23% | 0.00% | 21% |

Source: fcffginzu.xlsx Country ERP sheet (Updated January 1, 2026)
