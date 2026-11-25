# Financial Concept Catalog

> **Source:** Damodaran Excel Extraction (2026-10-03)
> **Extracted from:** All 41 files, read in full detail
> **Purpose:** Define all financial concepts for DDD domain model

---

## A. RISK & COST OF CAPITAL

### 1. Risk-Free Rate (Rf)
```
Source: wacccalc.xls, capstru.xlsx, all DCF files
Cell: Typically R22 in cost of capital sheets
Default: 10-year US Treasury Bond yield (January 2026: ~4.18%)

Formula: Rf = YTM of 10-year government bond
  - Adjust for currency mismatch (use bond matching company's country)
  - Damodaran convention: use 10-year T-Bond as risk-free for USD valuations
  - For international: use local 10-year government bond

Business Rules:
  - Must be updated annually (use current market yield)
  - Currency matters: Rf_€ = German Bund yield, Rf_£ = UK Gilt yield
  - If negative rates: still use observed rate, not zero
```

### 2. Equity Risk Premium (ERP)
```
Source: wacccalc.xls, capstru.xlsx, all DCF files
Cell: R25 in cost of capital sheets
Default: 4.23% (mature market, January 2026)

Formula Options:
  a) Historical approach: E(Rm) - Rf from historical returns
     Historical avg S&P 500 return (1928-2025) = ~10.5%
     Historical Rf (10Y T-Bond) = ~5%
     Implied ERP = 10.5% - 5% = ~5.5%
  
  b) Implied approach (implprem.xls): Solve for ERP such that:
     Index_Value = Σ(Dividends_t + Growth_t) / (1 + Rf + ERP)^t
     Solver adjusts ERP until computed IV = current index
  
  c) Survey approach: Institutional investor surveys

  d) Country-adjusted: ERP × Country_Risk_Multiplier
     ERP_country = Mature_Market_ERP + Country_Premium

Country Risk Premium Formula:
  Country_Premium = Country_Default_Spread × (Stock_σ / Bond_σ)
  Or: = Adjusted_Default_Spread × (Unlevered_Beta / 0.55)

Sources:
  - Damodaran website: updated annually (January 2026)
  - Mature market: 4.23%
  - Emerging markets: 5-30% depending on country
  - Germany: 4.23%, Brazil: 7.47%, India: 7.08%, China: 5.14%
```

### 3. Beta (β)
```
Source: levbeta.xls, wacccalc.xls, risk.xls
Cell: R2 (levbeta), R20 (wacccalc), computed in risk.xls

Definition: Measure of stock's volatility relative to market
  β = Cov(Ri, Rm) / Var(Rm)
  Where: Ri = stock returns, Rm = market returns

Historical Beta (risk.xls):
  - Regression of stock returns vs market returns
  - Uses monthly or weekly data over 5+ years
  - Data: 53 years available (1928-2026, S&P 500)

Unlevered Beta (βU):
  βU = βL / (1 + D/E × (1-t))
  Removes effect of capital structure to get pure business risk
  Sources: Industry averages from fcffginzu.xlsx US/Global Industry Averages
    - Advertising: 0.85, Banks: 0.72, Food Processing: 0.55
    - Drugs (Pharmaceutical): 0.65, Biotechnology: 0.98
    - Electric Utilities: 0.45

Levered Beta (βL):
  βL = βU × (1 + D/E × (1-t))
  Adjusts for company's actual capital structure
  D/E = Market Value Debt / Market Value Equity

Industry-Specific Betas (from fcffginzu.xlsx):
  Global Industry Averages (Damodaran, January 2026):
    Industry          | β_U | Rev Growth | Op Margin | ROC   | Tax Rate
    Advertising       | 0.85| 7.7%      | 8.5%     | 17.9% | 28.2%
    Drugs (Pharma)    | 0.65| 14.1%     | 23.1%    | 14.7% | 17.9%
    Banks (Money Ctr) | 0.72| 19.2%     | 0.4%     | NA    | 19.6%
    Food Processing    | 0.55| 9.7%      | 8.5%     | 12.0% | 22.5%
    Electric Utils     | 0.45| 3.0%      | 22.0%    | 8.5%  | 25.0%
    Biotech           | 0.98| 27.5%     | 7.5%     | 3.0%  | 15.1%
    Computers         | 0.78| 3.3%      | 12.6%    | 19.9% | 15.2%
```

### 4. Cost of Equity (Ke)
```
Source: wacccalc.xls, all DCF files
Formula: Ke = Rf + βL × ERP

CAPM Approach:
  Ke = Rf + β × ERP
  Example: Rf=4.18%, β=1.02, ERP=4.23%
    Ke = 4.18% + 1.02 × 4.23% = 8.5%

Bond Yield + Risk Premium:
  Ke = Current Bond Yield + β × (Stock_Risk_Premium)
  Alternative: Ke = Pre-tax Kd + β × ERP

Multi-Business Companies:
  Weighted average of business betas by revenue:
    β_company = Σ (Revenue_share_i × β_i)
    Example: 60% Advertising + 40% Tech = 0.6×0.85 + 0.4×0.78 = 0.822
```

### 5. Pre-Tax Cost of Debt (Kd)
```
Source: wacccalc.xls, ratings.xls, capstru.xlsx
Formula: Kd = Rf + Default_Spread(Rating) + Country_Spread

Rating Lookup (from Synthetic Rating tables):
  AAA: ICR >8.5, spread=0.004 (40 bps)
  AA:  ICR >6.5, spread=0.0055 (55 bps)
  A+:  ICR >5.5, spread=0.007 (70 bps)
  A:   ICR >4.25,spread=0.0078 (78 bps)
  A-:  ICR >3.0, spread=0.0089 (89 bps)
  BBB: ICR >2.5, spread=0.0111 (111 bps)
  BB+: ICR >2.25,spread=0.0138 (138 bps)
  BB:  ICR >2.0, spread=0.0184 (184 bps)
  B+:  ICR >1.75,spread=0.0275 (275 bps)
  B:   ICR >1.5, spread=0.0321 (321 bps)
  B-:  ICR >1.25,spread=0.0509 (509 bps)
  CCC: ICR >0.8, spread=0.0885 (885 bps)
  D:   ICR ≤0.2, spread=0.19 (1900 bps)

Synthetic Rating Computation:
  ICR = EBIT / Interest Expense
  Example: EBIT=7040, Interest=486 → ICR=14.49 → Rating=AAA
  Kd = 4.18% + 0.4% + 0.23% (country) = 4.81%
```

### 6. After-Tax Cost of Debt
```
Formula: Kd(1-t) = Kd × (1 - Marginal_Tax_Rate)
Example: Kd=5.81%, t=25% → Kd(1-t)=4.36%
```

### 7. Weighted Average Cost of Capital (WACC)
```
Source: wacccalc.xls, fcffginzu.xlsx, all DCF files
Formula: WACC = We × Ke + Wd × Kd × (1-t)

Capital Weights:
  We = MV_Equity / (MV_Equity + MV_Debt + MV_Preferred)
  Wd = MV_Debt / Total_Capital
  Wp = MV_Preferred / Total_Capital
  Constraint: We + Wd + Wp = 1.0

Market Value of Equity:
  MV_Equity = Stock_Price × Shares_Outstanding

Market Value of Debt (PV approach):
  MV_Debt = Σ Interest_t / (1+Kd)^t + Principal / (1+Kd)^n
  Alternative: Use Book Value if market value not available
  (Valid when book ≈ market for debt)

Operating Lease Debt Equivalent:
  MV_Lease_Debt = Σ Commitment_t / (1+Kd)^t
  (Add to total debt for WACC calculation)

Example (wacccalc.xls, Facebook):
  MV_Equity = 90334.71
  MV_Debt = 2186.75
  We = 97.6%, Wd = 2.4%
  Ke = 10.43%, Kd(1-t) = 2.1%
  WACC = 97.6%×10.43% + 2.4%×2.1% = 10.23%

WACC constraints:
  - WACC > Growth Rate (g < WACC for Gordon Growth to work)
  - Use marginal tax rate (not effective rate)
  - Re-estimate WACC for each forecast period if capital structure changes
```

---

## B. CASH FLOWS & INCOME

### 8. EBIT (Operating Income)
```
Source: All FCFF, FCFE, DCF files
Definition: Earnings Before Interest and Taxes
Formula: EBIT = Revenue - COGS - Operating Expenses
  OR: EBIT = Operating Income (as reported)
  OR: EBIT = Net Income + Interest + Taxes

Normalization (for negative/cyclical EBIT):
  Approach 1: Historical average EBIT (5-year)
  Approach 2: Sector margin × Revenue
    Normalized_EBIT = Sector_Margin × Revenue
    (sector margin from fcffginzu.xlsx Industry Averages)
  Approach 3: Historical ROC × Current Capital
    Normalized_EBIT = ROC_avg × Capital
  Approach 4: User-provided

Example (fcffginzu.xls):
  Historical EBIT: 186, 454, 529, 448, 383 (5 years)
  Average = 400
  Sector margin = 14.7% × Revenue = 477
  → Use higher of historical avg vs sector

R&D Adjustment:
  IF capitalizing R&D:
    EBIT_adj = EBIT_reported + R&D_Expense - R&D_Amortization
    (R&D added back to operating income)
```

### 9. NOPAT (Net Operating Profit After Tax)
```
Formula: NOPAT = EBIT × (1 - Tax_Rate)
Tax Rate: Use MARGINAL tax rate, not effective rate

Example:
  EBIT = 7040, Marginal Tax = 25%
  NOPAT = 7040 × 0.75 = 5280
```

### 10. Depreciation & Amortization (D&A)
```
Source: Financial statements
Types:
  - Straight-line: D = (Cost - Salvage) / Life
  - DDB (Double Declining): D_t = BookValue_t × (2/Life)
  - MACRS: IRS tables for tax purposes
  - R&D Amortization: Spread R&D over useful life

R&D Amortization:
  Amortization_period by industry (fcffginzu.xlsx):
    Advertising: 2 years, Heavy Manufacturing: 10 years
    Tech Service: 3 years, Research w/ Patenting: 10 years

  Amortization = R&D × (1 / Useful_Life)
  Example: R&D=85622, Life=10yr → Amort=8562/year

Operating Lease Depreciation:
  Lease_Depreciation = Lease_Debt / Lease_Life
  (Life estimated from commitment schedule)
```

### 11. Capital Expenditures (CapEx)
```
Source: Cash flow statement
Definition: Cash spent on long-term assets

Formula for valuation CapEx:
  CapEx should = Maintenance CapEx + Growth CapEx
  OR use: CapEx = D&A × (CapEx/D&A ratio)

In FCFF:
  CapEx(t) = D&A(t) + Net_New_Investment
  Net_New_Investment = IC(t) - IC(t-1)

Growth CapEx estimation:
  In stable growth: CapEx/Sales converges to industry average
  From ROC approach:
    Reinvestment = Growth / ROC
    CapEx = D&A + Reinvestment × IC
```

### 12. Working Capital (WC)
```
Source: Balance sheet
Formula:
  Non-cash WC = Operating Current Assets - Operating Current Liabilities
  = (Cash excluded) + (Short-term debt excluded)

Components:
  Operating Current Assets:
    + Accounts Receivable
    + Inventory
    - Cash & Equivalents (excluded)
  
  Operating Current Liabilities:
    + Accounts Payable
    + Accrued Expenses
    - Short-term Debt (excluded)

Example (fcffginzu.xlsx):
  Current Assets = 25727
  Less: Cash = 2819
  Less: ST Debt = 109
  Operating CA = 22799
  Current Liabilities = ?
  Non-cash WC = 22799 - CL

WC as % of Revenue:
  WC% = Non-cash_WC / Revenue
  Used for forecasting: ΔWC = Revenue(t) × WC% - Revenue(t-1) × WC%
```

### 13. Free Cash Flow to Firm (FCFF)
```
Source: All DCF models
Definition: Cash available to all capital providers (debt + equity)

FORMULA:
  FCFF = NOPAT + D&A - CapEx - ΔWC
       = EBIT(1-t) + D&A - CapEx - ΔWorking_Capital

Alternative:
  FCFF = EBIT(1-t) - Net_Investment - ΔWC
  Where: Net_Investment = CapEx - D&A

With R&D Adjustment:
  FCFF = [EBIT + R&D_expense - R&D_amortization](1-t)
         + D&A + R&D_amortization - CapEx - ΔWC

With Operating Lease Adjustment:
  FCFF = [EBIT + Lease_expense - Lease_depreciation](1-t)
         + D&A + Lease_depreciation - CapEx - ΔWC

Example (fcffeva.xls):
  Year 1: NOPAT=2382, D&A=233, CapEx=298, ΔWC=115
  FCFF = 2382 + 233 - 298 - 115 = 2202

Growth Rate Effect:
  Higher growth → Higher CapEx/D&A → Lower FCFF
  Relationship: Reinvestment_Rate = Growth / ROC
```

### 14. Free Cash Flow to Equity (FCFE)
```
Source: dividends.xls, FCFE DCF models
Definition: Cash available to equity holders after debt service

FORMULA:
  FCFE = FCFF - Interest × (1-t) + Net_Borrowing
  FCFE = Net Income - (CapEx - D&A) × (1 - Debt% of reinvestment)
         - ΔWC × (1 - Debt% of WC)

Simplified (if debt ratio stable):
  FCFE = FCFF - Net_Debt_Issued
  FCFE = FCFF - (New_Debt - Debt_Repayment)

Example (dividends.xls):
  FCFE (pre-debt) = NI + D&A - CapEx - ΔWC
                   = 6136 + 2192 - 2796 - 485 = 5047
  FCFE (actual debt) = 5047 + 1881 = 6928
  FCFE (target debt) = 5047 × (1 - 11.6%) = 4462

When to use FCFE vs FCFF:
  - FCFF: Unlevered company (startups, high growth, restructuring)
  - FCFE: Levered company with stable financing
  - If company has NO debt: FCFF = FCFE
```

### 15. Dividends
```
Source: dividends.xls
Formula: Dividends = Net Income × Payout Ratio

Key Metrics:
  Payout Ratio = Dividends / Net Income
  Cash Payout Ratio = (Dividends + Buybacks) / FCFE
  FCFE Coverage = FCFE / Dividends

Dividend Sustainability:
  If FCFE > Dividends: Sustainable
  If FCFE < Dividends: Company using cash reserves or issuing new equity
  Dividend = f(expected earnings, target payout, FCFE)

Forecasted Dividends (dividends.xls):
  Expected_Dividends = FCFE_forecast × Target_Payout_Ratio
  Cash_for_buybacks = FCFE_forecast - Expected_Dividends
```

---

## C. GROWTH & FORECASTING

### 16. Revenue Growth Rate (g)
```
Source: All DCF models
Formula: g = ΔRevenue / Revenue_prior

Forecasting approaches:
  a) Historical average: g = avg(5-year revenue growth)
  b) Analyst estimates
  c) Industry growth + market share assumptions
  d) From fundamentals: g = ROC × Reinvestment_Rate

Value Driver Approach (fcffsimpleginzu):
  Growth = Revenue_growth + Margin_expansion + Turnover_improvement
  Components:
    1. Revenue growth (organic + inorganic)
    2. Operating margin change (profitability lever)
    3. Asset turnover improvement (efficiency lever)

Sustainable Growth Rate:
  g* = ROC × (1 - Payout_Ratio)
  OR: g* = ROE × (1 - Payout_Ratio)
```

### 17. Stable Growth Rate (g*)
```
Constraint: g_stable < WACC_stable
  (Otherwise Gordon Growth produces negative/infinite value)

Typical values:
  - Developed markets: 2.5-3.5% (nominal GDP growth)
  - Emerging markets: 4-6% (higher nominal GDP growth)
  - Japan: 1-2% (mature economy)
  - US: 3-4% nominal

g* = Nominal GDP growth = Real GDP growth + Inflation
  US: ~2.5% real + ~2% inflation = ~4.5% nominal
  (Adjust for specific country)
```

### 18. Return on Invested Capital (ROIC / ROC)
```
Formula: ROC = NOPAT / Invested_Capital
       OR: ROC = EBIT(1-t) / Book_Value_of_Invested_Capital

Invested Capital = Net PPE + Working Capital + Other Assets
  OR: IC = Book Value of Equity + Book Value of Debt - Cash

Historical ROC (from fcffginzu.xlsx):
  Uses 5-year average of ROC
  ROC = EBIT(1-t) / IC

Marginal ROC:
  ROC_marginal = ΔNOPAT / ΔIC
  Used for growth estimation in stable phase

Industry ROC (from Industry Averages):
  Advertising: 17.9%, Drugs: 14.7%, Food: 12.0%, Utilities: 8.5%

Growth from ROC:
  g = ROC × Reinvestment_Rate
  Reinvestment_Rate = ΔIC / IC = CapEx/IC + ΔWC/IC
```

### 19. Reinvestment Rate
```
Formula: Reinvestment_Rate = (CapEx + ΔWC) / NOPAT
       OR: Reinvestment_Rate = (IC_t - IC_t-1) / NOPAT_t

Relationship with growth:
  g = ROC × Reinvestment_Rate
  Therefore: Reinvestment_Rate = g / ROC

Example:
  ROC = 20%, Target growth = 10%
  Required Reinvestment = 10% / 20% = 50%

  In stable growth: Reinvestment = g* / ROC_stable
  Example: g*=3%, ROC*=8% → Reinvestment=37.5%
```

### 20. Return on Equity (ROE)
```
Formula: ROE = Net Income / Book Value of Equity

DuPont Decomposition:
  ROE = Net_Margin × Asset_Turnover × Financial_Leverage
  ROE = (NI/Revenue) × (Revenue/Assets) × (Assets/Equity)

g = ROE × (1 - Payout_Ratio)

P/B Ratio from ROE:
  P/B = (ROE - g) / (Ke - g)
  Example: ROE=15%, g=3%, Ke=8%
  P/B = (0.15-0.03)/(0.08-0.03) = 0.12/0.05 = 2.4
```

---

## D. VALUATION OUTPUTS

### 21. Terminal Value (TV)
```
Source: All DCF models
Formula: TV = FCFF(N+1) / (WACC - g_stable)
  Where: FCFF(N+1) = FCFF(N) × (1 + g_stable)

CONSTRAINTS:
  ✓ WACC > g_stable (WACC must exceed growth rate)
  ✓ Positive FCFF in terminal year
  ✓ Reasonable terminal year FCFF level

Alternative approaches:
  a) Gordon Growth: TV = FCFF(N) × (1+g) / (WACC - g)
  b) Exit Multiple: TV = EBITDA(N) × Exit_Multiple
     (Assume EBITDA multiple = industry comparable at exit)
  c) P/FCFF multiple: TV = FCFF(N) × Industry_P/FCFF

Comparison:
  Gordon Growth: Better for stable, predictable businesses
  Exit Multiple: Better for uncertain terminal period
  Rule of 40: TV contribution < 60% of total value preferred
```

### 22. Present Value of Cash Flows
```
Formula: PV(FCFF_t) = FCFF(t) / (1 + WACC)^t

Cumulative Discount Factor:
  CDF(t) = (1 + WACC)^t
  PV = FCFF / CDF

Mid-year vs End-of-year convention:
  End-of-year: divisor = (1+WACC)^t (standard)
  Mid-year: divisor = (1+WACC)^(t-0.5)
  (Mid-year gives ~5% higher PV, more realistic for businesses)

Terminal Value PV:
  PV(TV) = TV / (1 + WACC)^N
```

### 23. Enterprise Value (EV)
```
Formula: EV = PV(FCFF_t) + PV(TV) + Cash + Non-operating_assets

Component breakdown:
  = Σ[t=1 to N] FCFF(t) / (1+WACC)^t
  + TV / (1+WACC)^N
  + Cash & Marketable Securities
  + Value of other non-operating assets

Cash handling:
  - Add back cash because it's not part of operating value
  - Subtract debt because it's a claim on operating assets
  - MV_Debt preferred over Book Value

Example (fcffsimpleginzu, Almarai):
  PV(FCFF, 10yr) = 16394.54
  PV(TV) = 21122.99
  Value of Operating Assets = 37517.53
  + Cash = 19000
  + Non-operating = 21119
  - Debt = 45063
  - Minority = 1558
  Value of Equity = 31015.53
```

### 24. Equity Value
```
Formula: Equity_Value = EV - MV_Debt - Minority_Interests - Options_Value
       + Cash + Non-operating_Assets

Bridge from EV to Equity:
  Enterprise Value
  - Market Value of Debt
  - Minority Interests
  - Value of Options (dilution)
  + Cash & Equivalents
  + Non-operating Assets
  = Equity Value

Options Value Adjustment:
  Treasury Stock Method:
    N_diluted = N_shares + N_options × (1 - K/S)
    Dilution = N_options × (1 - K/S) × Option_value_per_share
  Or: Use Black-Scholes to value options directly
```

### 25. Value Per Share
```
Formula: Value_Per_Share = Equity_Value / Shares_Outstanding

Per-share metrics:
  - vs Current Price: Upside = (Value/Price) - 1
  - vs Book Value: Price/Book = Market Cap / BV_Equity
```

---

## E. EVA (Economic Value Added)

### 26. EVA (Economic Value Added)
```
Source: fcffeva.xls, evavaln.xls
Formula: EVA(t) = NOPAT(t) - WACC × Capital_Invested(t-1)

Components:
  NOPAT = EBIT × (1 - tax rate)
  Capital_Invested = Beginning_of_year_IC
  WACC = Weighted Average Cost of Capital

Positive EVA: Company creates value (returns > cost of capital)
Negative EVA: Company destroys value (returns < cost of capital)

PV of EVA:
  PV(EVA) = Σ EVA(t) / (1+WACC)^t
  + TV_EVA / (1+WACC)^N
  Where: TV_EVA = EVA(N) × (1+g) / (WACC_stable - g)

Firm Value from EVA:
  EV = Capital_Invested(0) + PV(EVA) + PV(Change_in_Capital, terminal)

Example (fcffeva.xls):
  Year 1: NOPAT=2382, WACC=13.375%, CI=20000
  EVA = 2382 - 0.13375 × 20000 = 2382 - 2675 = -293
  (Negative EVA in early years due to high growth investment)

Year 4: NOPAT=4652, CI=20706
  EVA = 4652 - 0.13375 × 20706 = 4652 - 2770 = 1882
  (Positive EVA as company matures)
```

### 27. Return on Invested Capital (ROIC) — EVA context
```
Formula: ROC = NOPAT / Capital_Invested(t-1)

Investment decision rule:
  - If ROC > WACC → Accept project (creates EVA)
  - If ROC < WACC → Reject project (destroys EVA)
  - Spread = ROC - WACC = EVA / IC
```

---

## F. OPTION VALUATION

### 28. Black-Scholes Option Value
```
Source: expand.xls, delay.xls, abandon.xls, warrant.xls, equity.xls, natres.xls, project.xls
Formula:

  d1 = [ln(S/X) + (r + σ²/2) × T] / (σ × √T)
  d2 = d1 - σ × √T

  Call = S × N(d1) - X × e^(-rT) × N(d2)
  Put  = X × e^(-rT) × N(-d2) - S × N(-d1)

  Where:
    S = Current stock/project value (PV of benefits)
    X = Strike price (investment cost / exercise price)
    T = Time to expiration (years)
    r = Risk-free rate
    σ = Volatility (annual standard deviation of returns)
    N() = Cumulative normal distribution

Warrant Valuation (dilution-adjusted):
  Adjusted_S = S × N / (N + W × (K/S))
  Value_per_warrant = BS_Call × (N + W) / N
  Total_warrant_value = W × value_per_warrant
```

### 29. Option to Expand
```
Source: expand.xls
Inputs:
  S = PV of expansion project's cash flows (if done today)
  X = Cost of expansion investment
  T = Years until expansion decision must be made
  σ = Volatility of expansion project value

Example (fcffginzu.xlsx):
  S = 804.14 (PV of expansion benefits)
  X = 40.35 (cost of expansion)
  T = 8.3 years
  σ = 0.25
  r = 4.5%

  d1 = 5.03, N(d1) = 0.9999998
  d2 = 4.31, N(d2) = 0.9999918
  Value per option = 774.88
  Total option value = 774.88 × 50.998 = 39,517
```

### 30. Option to Delay
```
Source: delay.xls
Formula: Same as expand, but dividend yield (q) accounts for forgone cash flows
  Call = S × e^(-qT) × N(d1) - X × e^(-rT) × N(d2)
  Where: q = Forgone_CF_per_year / S

The dividend yield represents the annual benefit foregone by waiting
  to exercise the option
```

### 31. Option to Abandon
```
Source: abandon.xls
Formula: Put option on project's value
  Abandon = Max(Continue, Salvage)
  Value = X × e^(-rT) × N(-d2) - S × N(-d1)

  Where: X = Salvage value (proceeds if abandoned)
         S = PV of continuing cash flows

If salvage value > continue value → abandon
```

### 32. Natural Resource Option
```
Source: natres.xls
Formula: Commodity call option
  S = PV of reserves (in units) = Q × PV(commodity_price)
  X = PV of extraction costs = Q × PV(marginal_cost)
  Value = (S - X) adjusted for time value

Example: Q=reserves, P=current_price, C=marginal_cost
  S = Q × P, X = Q × C
  Value = (P - C) × quantity × option_adjustment
```

### 33. Equity as a Call Option
```
Source: equity.xls
Perspective: Equity holders own a call on firm value

  S = Firm Value (if no debt)
  X = Face Value of Debt (strike = liquidation value)
  T = Duration of debt (weighted average)
  σ = Firm value volatility (from stock σ × correlation)

  Equity = Call(S, X, T, σ, r)

Example (equity.xls):
  Firm Value = 238,511
  Debt (Face) = 364,078
  T = 5 years, r = (from T.Bond)
  σ = 10.04% (computed from stock σ × correlation)
  d1 = 0.0338
  N(d1) = 0.5135
  Value = (S_adjusted × N(d1)) - (X × e^(-rT) × N(d2))
```

---

## G. CAPITAL STRUCTURE

### 34. Optimal Debt Ratio
```
Source: capstru.xlsx, capstruo.xls
Objective: Minimize WACC = Maximize Firm Value

Approach:
  1. Estimate operating income (EBIT)
  2. At each debt ratio D/(D+E):
     - Compute βL, Ke, Kd from rating
     - Compute WACC
     - Compute Firm Value = EBIT(1-t) / WACC (perpetual)
  3. Find ratio where WACC is minimized / Value is maximized

Rating at each debt ratio:
  - Compute interest coverage at each ratio
  - Look up rating from coverage
  - Look up default spread from rating
  - Compute Kd = Rf + Default_Spread

Trade-off:
  Benefits: Tax shield (Kd × t), Financial discipline
  Costs: Financial distress risk, Agency costs, Higher beta

Example (capstru.xlsx, Disney):
  Current: D/(D+E) = 19.7%, WACC = 9.57%
  Optimal: D/(D+E) = 20.0%, WACC = 9.52%
  Value improvement: +768 (~0.4% increase)
```

### 35. Interest Coverage Ratio (ICR)
```
Formula: ICR = EBIT / Interest_Expense

Used for:
  - Synthetic rating estimation
  - Financial health assessment
  - Covenant compliance

ICR Thresholds (large firms):
  AAA: >8.5, AA: >6.5, A+: >5.5, A: >4.25, A-: >3.0
  BBB: >2.5, BB+: >2.25, BB: >2.0, B+: >1.75, B: >1.5
  B-: >1.25, CCC: >0.8, D: ≤0.2

EBIT definition:
  EBIT = Earnings before interest and taxes
  (Add back interest expense to get EBIT from EBT)
```

---

## H. MULTIPLES

### 36. EV/EBITDA
```
Formula: EV / EBITDA
  Where: EBITDA = EBIT + D&A

Industry benchmarks (examples):
  - Software: 15-25x
  - Financial Services: 8-12x
  - Utilities: 6-10x
  - Retail: 5-8x

EV = EBITDA × Multiple
  → Can cross-check against DCF value
```

### 37. P/E (Price/Earnings)
```
Formula: P/E = Market_Cap / Net_Income
       = Price / EPS

Forward P/E = Price / Expected_EPS(1-year)
Trailing P/E = Price / Historical_EPS(12-month)

From DDM (eqmult.xls):
  P/E = [EPS × (1+g) × (1-Payout)] / (Ke - g)
      = (ROE × BV × (1-Payout)) / (Ke - g)

Relationship with growth:
  High growth → High P/E
  P/E = 1 / (Ke - g) for no-growth perpetuity
```

### 38. P/B (Price/Book)
```
Formula: P/B = Market_Cap / Book_Value_Equity

From ROE (eqmult.xls):
  P/B = (ROE - g) / (Ke - g)

Example:
  ROE = 15%, g = 3%, Ke = 8%
  P/B = (0.15 - 0.03) / (0.08 - 0.03) = 0.12 / 0.05 = 2.4

  ROE table (eqmult.xls):
    ROE=5% → P/B=0.46
    ROE=10% → P/B=1.07
    ROE=15% → P/B=1.84
    ROE=20% → P/B=2.82
    ROE=25% → P/B=4.01
```

### 39. P/S (Price/Sales)
```
Formula: P/S = Market_Cap / Revenue
       = (Net_Margin × P/E)

From DDM (eqmult.xls):
  P/S = (Net_Margin) / (Ke - g)

Example:
  Net margin = 2.5%, Ke = 8%, g = 3%
  P/S = 0.025 / 0.05 = 0.5

  Net margin table (eqmult.xls):
    margin=5% → Forward P/S = 0.63
    margin=10% → Forward P/S = 1.93
    margin=15% → Forward P/S = 4.27
```

---

## I. ADJUSTMENTS

### 40. R&D Capitalization
```
Source: fcffginzu.xlsx R&D converter, fcffsimpleginzu.xlsx
Purpose: Convert R&D from expense to asset for better valuation

Method:
  1. Collect historical R&D expenses (10 years back)
  2. Amortize over useful life (industry standard):
     - Technology: 3-5 years
     - Pharmaceutical: 10 years
     - Advertising: 2 years
  3. Capitalize: R&D_asset = Σ Amortized_portion
  4. Income statement adjustments:
     - Remove R&D from operating expense
     - Add amortization to D&A

Formula:
  Amortization_year_n = R&D_year_n × (1 - n/Life) / Life_sum
  Or: Straight-line: Amort = R&D_current / Life

  Adjustment to EBIT = R&D_expense - Amortization
  (If growing R&D: adjustment > 0, EBIT increases)

Example (fcffginzu.xlsx R&D converter):
  Current R&D = 13113, Life = 10 years
  Year -1: R&D=8099, unamortized=90%, amort=809.9
  Year -2: R&D=7901, unamortized=80%, amort=790.1
  ...
  Total Research Asset = 44108.8
  Current Amortization = 6301.8
  Adjustment to EBIT = 13113 - 6301.8 = 6811.2
  Tax effect = 6811.2 × 25% = 1702.8
```

### 41. Operating Lease Conversion
```
Source: fcffginzu.xlsx Operating lease converter, wacccalc.xls
Purpose: Convert operating leases to debt equivalent for WACC

Method:
  1. Collect lease commitments (years 1-5, and 6+)
  2. Discount at pre-tax cost of debt
  3. PV = Σ Commitment_t / (1 + Kd)^t
  4. Beyond year 5: Perpetuity = Commitment_6plus / Kd

Formula:
  Lease_Debt = Σ[t=1 to 5] CF_t / (1+r)^t
             + (CF_6plus / r) / (1+r)^5

Income statement adjustments:
  Depreciation = Lease_Debt / Estimated_Life
  EBIT_increase = Lease_Expense - Depreciation

Example (fcffginzu.xlsx):
  Year 1: 453 / 1.0509^1 = 431
  Year 2: 371 / 1.0509^2 = 336
  ...
  Year 6+: 259 / 0.0509 = 5089... adjusted
  Lease_Debt = 1430.36
  Depreciation = 238.39
  EBIT_adjustment = 504 - 238.39 = 265.61
```

### 42. Distress / Failure Probability
```
Source: fcffsimpleginzu.xlsx Failure Rate worksheet

Approach 1: Bond Rating
  → 10-year cumulative default probability by rating:
    AAA: 0.0003, AA: 0.0031, A: 0.0047
    BBB: 0.0158, BB: 0.0652, B: 0.1693, CCC: 0.4619

Approach 2: Corporate Age (for young companies)
  10-year failure rates by industry:
    Agriculture: 37.4%, Mining: 49.5%
    Utilities: 39.1%, Construction: 49.6%
    (Source: Bureau of Labor Statistics)

Approach 3: Direct input
  → User provides probability

Distress Adjustment:
  Distress_Proceeds = % × Current_Value
  Expected_Distress_Loss = P(failure) × Distress_Proceeds
  Value_adjusted = Value_healthy × (1 - P(failure))
```

---

## J. LBO & M&A

### 43. LBO Returns
```
Source: lboval.xls
IRRR = f(Equity_In, Equity_Out, Hold_Period)
MOIC = Equity_Out / Equity_In

Entry:
  Purchase_Price = EBITDA × Entry_Multiple
  Debt = Purchase_Price × Leverage
  Equity_In = Purchase_Price - Debt

Exit:
  Exit_EBITDA = Entry_EBITDA × (1 + growth)^years
  Exit_Value = Exit_EBITDA × Exit_Multiple
  Debt_Paydown = Σ(Annual_FCF × Debt_Paydown_Rate)
  Equity_Out = Exit_Value - Remaining_Debt

Example:
  Entry: EBITDA=100, Multiple=6x, Leverage=60%
    Purchase=600, Debt=360, Equity=240
  Hold 5 years, growth=5%, exit multiple=7x
    Exit EBITDA=127.6, Exit Value=893
    Debt remaining=180 (50% paydown)
    Equity Out=713
    IRR = (713/240)^(1/5) - 1 = 24.3%
    MOIC = 713/240 = 2.97x
```

### 44. Synergy Value
```
Source: synergyvaluation.xls
Synergy_Value = Value(Combined) - [Value(Acquirer) + Value(Target)]

Synergy Types:
  - Revenue synergies (cross-selling, pricing power)
  - Cost synergies (eliminate duplication, economies of scale)
  - Financial synergies (tax benefits, better financing)
  - Growth synergies (combined market access)

Valuation of synergies:
  Value each synergy stream separately at appropriate discount rate
  Use combined WACC (may be lower due to diversification)

Example (synergyvaluation.xls):
  Acquirer: 458.19, Target: 271.50
  Combined: 729.79
  Synergy = 729.79 - 729.68 = 0.11 (minimal synergy in example)
```

---

## K. MACRO SENSITIVITY

### 45. Duration
```
Source: macrodur.xls
Definition: Weighted average time to receive cash flows
  Duration = Σ[t × CF_t / PV(CF_t)] / Σ[CF_t / PV(CF_t)]

Modified Duration:
  Mod_Duration = Duration / (1 + YTM)

Price Sensitivity:
  ΔV/V ≈ -Duration × ΔYTM
  (A bond with duration of 5 years: 1% rate increase → ~5% price decrease)

Asset Duration Estimation:
  Bottom-up: Weighted average of business unit durations
  Top-down: Regression of firm value vs interest rate changes
```

### 46. Macro Sensitivity Factors
```
Source: macrodur.xls
β_interest = Cov(ΔV, Δr) / Var(Δr)
β_GDP = Cov(ΔV, ΔGDP) / Var(ΔGDP)
β_inflation = Cov(ΔV, Δinflation) / Var(Δinflation)

Cyclicality = β_GDP (sensitivity to economic cycles)
```

---

## L. FORMULA REFERENCE SHEET

```
WACC = We×Ke + Wd×Kd×(1-t)

β_L = β_U × (1 + D/E × (1-t))

Ke = Rf + β_L × ERP

ICR = EBIT / Interest

FCFF = EBIT(1-t) + D&A - CapEx - ΔWC

FCFE = FCFF - Interest(1-t) + Net_Borrowing

TV = FCFF(N+1) / (WACC - g)

EV = ΣPV(FCFF) + PV(TV) + Cash - Debt

EVA = NOPAT - WACC × IC

P/B = (ROE - g) / (Ke - g)

d1 = [ln(S/X) + (r + σ²/2)T] / (σ√T)
d2 = d1 - σ√T
Call = S·N(d1) - X·e^(-rT)·N(d2)
g = ROC × Reinvestment_Rate

ROIC = NOPAT / Invested_Capital

Reinvestment = g / ROC

```

---

## M. PORTFOLIO THEORY (Batch K1 — Knowledge Ingestion)

> **Source:** 3 portfolio theory books extracted to `.claude/knowledge/books/txt-extract/`:
> - `MODERN_PORTFOLIO.txt` — Elton, Gruber, Brown, Goetzmann (9th ed., Wiley 2014)
> - `portfolio-optimization-book.txt` — Daniel P. Palomar (Cambridge UP 2025)
> - `Active Portfolio Management.txt` — Grinold & Kahn (notes by Zhipeng Yan)
>
> **Pipeline:** txt-extract ✅ → chunk & tag → concept map → domain artifacts → evidence audit
> **Status:** Concepts extracted, mapped to domain below

---

### M.1. Mean–Variance Optimization (Markowitz 1952)

```
Source: portfolio-optimization-book.txt (Palomar) Ch.7 "Modern Portfolio Theory", §7.1
Source: MODERN_PORTFOLIO.txt (Elton/Gruber) Part 2, Ch.5-6

Definition: Portfolio optimization that maximizes expected return for a given level of risk,
or minimizes risk for a given level of expected return.

Formula:
  max_w  w'μ          (expected portfolio return)
  s.t.   w'Σw ≤ σ²_max  (risk constraint)
         w'1 = 1        (weights sum to 1)
         w ≥ 0          (no shorting, optional)

Where:
  w = vector of portfolio weights
  μ = vector of expected asset returns
  Σ = covariance matrix of asset returns
  σ²_max = maximum acceptable portfolio variance

Efficient Frontier: Set of portfolios offering highest expected return for each risk level.
  - Upper portion of minimum-variance frontier
  - Dominated portfolios (below frontier) are inefficient

Business Rules:
  - Inputs: expected returns μ, covariance Σ (from historical data or factor models)
  - Constraint: weights sum to 1 (fully invested)
  - Short selling: may be allowed (w can be negative) or restricted (w ≥ 0)
  - Estimation error: sample μ, Σ are noisy → shrinkage estimators recommended

Evidence:
  - Palomar Ch.7 §7.1 (pp. 175-183): Mean-Variance Portfolio (MVP)
  - Elton/Gruber Ch.5-6: Portfolio theory foundation
```

### M.2. Maximum Sharpe Ratio Portfolio (Tangency Portfolio)

```
Source: portfolio-optimization-book.txt (Palomar) Ch.7 §7.2

Definition: Portfolio on the efficient frontier with the highest Sharpe ratio.
The tangency portfolio where the capital allocation line is tangent to the frontier.

Formula:
  max_w  (w'μ - Rf) / sqrt(w'Σw)
  s.t.   w'1 = 1

Sharpe Ratio:
  SR = (E[R_p] - Rf) / σ_p

Where:
  Rf = risk-free rate
  E[R_p] = w'μ = expected portfolio return
  σ_p = sqrt(w'Σw) = portfolio standard deviation

Business Rules:
  - Requires risk-free rate Rf as input
  - Tangency portfolio is the same for all investors (separation theorem)
  - Investors differ only in allocation between risk-free asset and tangency portfolio

Evidence:
  - Palomar Ch.7 §7.2 (pp. 183-187): Maximum Sharpe Ratio Portfolio
```

### M.3. Utility-Based Portfolios

```
Source: portfolio-optimization-book.txt (Palomar) Ch.7 §7.3

Definition: Portfolio that maximizes expected utility, incorporating risk aversion.

Formula:
  max_w  U(w) = w'μ - (λ/2) × w'Σw

Where:
  λ = risk aversion coefficient (higher λ = more risk averse)
  w'μ = expected portfolio return
  w'Σw = portfolio variance

Solution:
  w* = (1/λ) × Σ^(-1) × (μ - Rf × 1)   (with risk-free asset)
  w* = (1/λ) × Σ^(-1) × μ               (without risk-free asset, normalized)

Business Rules:
  - λ parameterizes investor risk tolerance
  - Closed-form solution available (unlike constrained MV optimization)
  - Can incorporate constraints via numerical optimization

Evidence:
  - Palomar Ch.7 §7.3 (pp. 187-191): Utility-Based Portfolios
```

### M.4. Capital Asset Pricing Model (CAPM)

```
Source: Active Portfolio Management.txt (Grinold & Kahn) Ch.2
Source: MODERN_PORTFOLIO.txt (Elton/Gruber) Ch.8

Definition: Equilibrium model relating expected return to systematic risk (beta).

Formula:
  E[R_i] = Rf + β_i × (E[R_m] - Rf)

Where:
  E[R_i] = expected return of asset i
  Rf = risk-free rate
  β_i = beta of asset i = Cov(R_i, R_m) / Var(R_m)
  E[R_m] = expected market return
  (E[R_m] - Rf) = market risk premium (ERP)

Security Market Line (SML):
  Plots E[R_i] vs β_i — linear relationship
  Assets above SML are undervalued (positive alpha)
  Assets below SML are overvalued (negative alpha)

Business Rules:
  - Beta measures systematic (non-diversifiable) risk only
  - Unsystematic risk is diversified away and not priced
  - Market portfolio is the tangency portfolio (efficient)
  - All investors hold the market portfolio (in equilibrium)

Evidence:
  - Active Portfolio Management Ch.2 (pp. 2-3): Consensus Expected Returns: CAPM
  - Elton/Gruber Ch.8: CAPM and asset pricing
```

### M.5. Alpha (Residual Return)

```
Source: Active Portfolio Management.txt (Grinold & Kahn) Ch.5

Definition: Excess return not explained by beta (CAPM) — manager's skill.

Formula (single-index model):
  R_i - Rf = α_i + β_i × (R_m - Rf) + ε_i

Where:
  α_i = alpha (intercept, residual expected return)
  ε_i = residual (idiosyncratic) return, E[ε_i] = 0
  Cov(ε_i, R_m) = 0 (residual uncorrelated with market)

Ex-ante vs Ex-post:
  - Ex-ante alpha: forecast of residual return (forward-looking)
  - Ex-post alpha: realized average residual return (backward-looking)
  - Alpha of benchmark = 0; alpha of risk-free asset = 0

Business Rules:
  - Alpha is the active manager's value-added source
  - Positive alpha requires skill (IC > 0) and breadth (BR > 0)
  - Benchmark-neutral alphas: subtract benchmark average × beta from each alpha

Evidence:
  - Active Portfolio Management Ch.5 (pp. 5-6): Residual Risk and Return
```

### M.6. Information Ratio (IR)

```
Source: Active Portfolio Management.txt (Grinold & Kahn) Ch.5-6

Definition: Ratio of expected residual return to residual risk (tracking error).

Formula:
  IR = E[α_p] / ω_p

Where:
  E[α_p] = expected annual residual return (alpha)
  ω_p = annual residual risk (volatility of residual returns, tracking error)

Ex-ante vs Ex-post:
  - Ex-ante IR: expected IR (opportunity measure)
  - Ex-post IR: realized IR (achievement measure ≈ alpha t-statistic)
  - Reasonable ex-ante IR: 0.5 to 1.0

Business Rules:
  - IR measures active management opportunity
  - Higher IR = more value added potential
  - IR is independent of manager's aggressiveness (risk aversion)
  - IR is the key input to the Fundamental Law

Evidence:
  - Active Portfolio Management Ch.5 (pp. 5-6): Information Ratio definition
  - Active Portfolio Management Ch.6 (pp. 9): IR = IC × BR
```

### M.7. Fundamental Law of Active Management

```
Source: Active Portfolio Management.txt (Grinold & Kahn) Ch.6

Definition: Connects skill (IC), breadth (BR), and information ratio (IR).

Formula:
  IR = IC × BR

Where:
  IC = Information Coefficient = correlation between forecasts and actual outcomes
       (measure of forecasting skill, -1 to +1)
  BR = Breadth = number of independent forecasts per year
       (number of active bets / transferable opportunities)
  IR = Information Ratio (expected residual return / residual risk)

Derived Formulas:
  - Optimal aggressiveness: ω* = IR / (2λ)   (residual risk to take)
  - Optimal value added: VA* = IR² / (4λR)   (risk-adjusted return)
  - Additivity: IR² = BR₁×IC₁² + BR₂×IC₂²   (across asset classes/managers)

Assumptions:
  - Forecasts must be independent (no correlated information sources)
  - IC is constant across forecasts
  - Broad-based diversification reduces residual risk

Business Rules:
  - Two ways to increase IR: improve skill (IC) or increase breadth (BR)
  - IC improvements are harder; BR is easier (more stocks, shorter horizons)
  - Value added increases with square of IR

Evidence:
  - Active Portfolio Management Ch.6 (pp. 9): Fundamental Law, IR = IC × BR
  - Active Portfolio Management Ch.6 §II: Additivity in squared IR
```

### M.8. Diversification

```
Source: MODERN_PORTFOLIO.txt (Elton/Gruber) Part 2
Source: portfolio-optimization-book.txt (Palomar) Ch.7

Definition: Combining multiple assets to reduce portfolio risk without sacrificing return.

Key Insight:
  - Portfolio risk ≠ weighted average of individual risks
  - Covariance between assets determines diversification benefit
  - Perfect correlation (ρ = 1): no diversification benefit
  - Zero correlation (ρ = 0): partial diversification
  - Negative correlation (ρ < 0): maximum diversification benefit

Formula (2-asset portfolio variance):
  σ_p² = w₁²σ₁² + w₂²σ₂² + 2×w₁×w₂×ρ₁₂×σ₁×σ₂

Business Rules:
  - Adding uncorrelated assets reduces portfolio variance
  - International diversification adds benefit (low cross-market correlation)
  - Factor-based investing: diversify across factors, not just securities
  - "Free lunch" in economics: diversification reduces risk without reducing expected return

Evidence:
  - Elton/Gruber Part 2: Portfolio theory and diversification
  - Palomar Ch.7: Modern Portfolio Theory foundations
```

### M.9. Residual Frontier

```
Source: Active Portfolio Management.txt (Grinold & Kahn) Ch.5

Definition: The manager's opportunity set — tradeoff between alpha and residual risk.

Formula:
  Max α subject to ω ≤ ω_max
  Or: Max (α - λ×ω²/2)   (utility with residual risk penalty)

Business Rules:
  - Describes achievable (alpha, residual risk) combinations
  - Manager chooses point on frontier based on risk aversion λ
  - Higher skill (IC) shifts frontier outward
  - Higher breadth (BR) allows more bets at same residual risk

Evidence:
  - Active Portfolio Management Ch.5 (pp. 5-6): Residual Frontier
```

### M.10. Evidence Summary — Batch K1 Books

| Book | Key Concepts | Chapters | Evidence Location |
|------|-------------|----------|-------------------|
| Modern Portfolio Theory (Elton/Gruber) | Diversification, CAPM, portfolio selection, efficient frontier | Part 2, Ch.5-9 | MODERN_PORTFOLIO.txt |
| Portfolio Optimization (Palomar) | Mean-variance, Sharpe ratio, utility-based, drawdown portfolios | Ch.7 | portfolio-optimization-book.txt |
| Active Portfolio Management (Grinold/Kahn) | Information ratio, Fundamental Law, alpha, residual risk, active return | Ch.2-6 | Active Portfolio Management.txt |

**Total concepts extracted: 10 (M.1 through M.10)**
**Cross-referenced with Damodaran extraction: CAPM (Section A.4), Beta (Section A.3)**
**Status: Ready for domain model mapping (DDD_DOMAIN_MAP.md)**

```

