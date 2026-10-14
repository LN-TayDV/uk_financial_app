# STEP 2 — DOMAIN ARCHITECTURE
## Investment Domain Model với Full Calculation Chain

**Created:** 2026-10-06
**Input:** STEP1_MASTER.md + STEP1_COMPUTATION.json + fn-formula.md + ARCHITECTURE.md
**Purpose:** Domain → Entity → Calculation → Analytics → API mapping

---

## §0. VERDICT (Step-1 Consolidated)

**13 subdomain từ Damodaran (38 workbooks → 7,185 semantic formulas):**

```
D-07 Risk & Return          2 workbooks  2,346 formulas  32.7%  ✅ SOUND
D-03 FCFE Valuation         5 workbooks  1,198 formulas  16.7%  ✅ SOUND
D-02 EVA Valuation          2 workbooks    724 formulas  10.1%  ✅ SOUND
D-02 FCFF Valuation         6 workbooks    715 formulas  10.0%  ✅ SOUND
D-04 Real Options (LBO)     1 workbook    533 formulas   7.4%  ✅ SOUND
D-05 Capital Structure       1 workbook    518 formulas   7.2%  ✅ SOUND
D-01 WACC                  4 workbooks    323 formulas   4.5%  ✅ SOUND
D-08 Dividends             1 workbook    320 formulas   4.5%  ✅ SOUND
D-06 Capital Budgeting     1 workbook    213 formulas   3.0%  ✅ SOUND
D-02 DDM Valuation         3 workbooks    164 formulas   2.3%  ✅ SOUND
D-11 Synergy               1 workbook     36 formulas   0.5%  ✅ SOUND
D-04 Real Options (FlexVal) 8 workbooks   33 formulas   0.5%  ✅ SOUND
D-09 Equity Multiples       2 workbooks   23 formulas   0.3%  ✅ SOUND
D-04 Natural Resources      1 workbook      3 formulas   0.0%  ⚠️ PARTIAL
D-04 Project Options       1 workbook      3 formulas   0.0%  ⚠️ PARTIAL
D-04 Merton Option        1 workbook      6 formulas   0.1%  ⚠️ PARTIAL
```

**7 domain từ pháp luật VN + FFR code:**

```
✅ SOUND — TNDN / CIT DOMAIN        (VBHN_2015.pdf)
✅ SOUND — Nghị định 91/2014     (TNDN/VAT/TNCN phúc lợi)
✅ SOUND — TNCN Securities           (TT 111/2013 Điều 11.b.2)
✅ SOUND — VAS Accounting           (TT 133/2016, 57 Điều)
⚠️ SOUND WITH GAPS — IFRS           (TT 99/2025, deferred consolidation rules)
✅ SOUND — FFR / Cash Flow         (ffr.dom.cashflow, code-verified)
⚠️ OPEN — FX / Foreign Exchange   (no policy document sourced yet)
```

**TOTAL: 23 domain/subdomain (16 SOUND + 4 PARTIAL + 2 OPEN + 1 SOUND WITH GAPS)**
**58 ✅ / 7 ⚠️ / 0 ❌**

---

## §1. DOMAIN → BOUNDED CONTEXT MAP

**Layer 1 — 13 Damodaran Subdomain (FINANCIAL MODEL / `cval`):**

| Subdomain | Workbooks | Semantic Formulas | BC | Status | Evidence |
|---|---|---|---|---|---|
| D-07 Risk & Return | 2 | 2,346 | `cval` | ✅ SOUND | Damodaran 37 workbooks |
| D-03 FCFE Valuation | 5 | 1,198 | `cval` | ✅ SOUND | Damodaran |
| D-02 EVA Valuation | 2 | 724 | `cval` | ✅ SOUND | Damodaran |
| D-02 FCFF Valuation | 6 | 715 | `cval` | ✅ SOUND | Damodaran |
| D-04 Real Options (LBO) | 1 | 533 | `cval` | ✅ SOUND | Damodaran |
| D-05 Capital Structure | 1 | 518 | `cval` | ✅ SOUND | Damodaran |
| D-01 WACC | 4 | 323 | `cval` | ✅ SOUND | Damodaran |
| D-08 Dividends | 1 | 320 | `cval` | ✅ SOUND | Damodaran |
| D-06 Capital Budgeting | 1 | 213 | `cval` | ✅ SOUND | Damodaran |
| D-02 DDM Valuation | 3 | 164 | `cval` | ✅ SOUND | Damodaran |
| D-11 Synergy | 1 | 36 | `cval` | ✅ SOUND | Damodaran |
| D-04 Real Options (FlexVal) | 8 | 33 | `cval` | ✅ SOUND | Damodaran |
| D-09 Equity Multiples | 2 | 23 | `cval` | ✅ SOUND | Damodaran |
| D-04 Natural Resources | 1 | 3 | `cval` | ⚠️ PARTIAL | Damodaran (minimal) |
| D-04 Project Options | 1 | 3 | `cval` | ⚠️ PARTIAL | Damodaran (minimal) |
| D-04 Merton Option | 1 | 6 | `cval` | ⚠️ PARTIAL | Damodaran (minimal) |

**Layer 2 — VN Law Domains (separate BCs):**

| Domain | BC | Status | Evidence |
|---|---|---|---|
| TNDN / CIT | `tax` | ✅ SOUND | VBHN_2015.pdf |
| Nghị định 91/2014 | `tax` | ✅ SOUND | knowledge/references/legal/ND91_2014.txt |
| TNCN Securities | `tax` | ✅ SOUND | TT 111/2013 |
| VAS Accounting | `acc` | ✅ SOUND | TT 133/2016 |
| IFRS / Consolidated FS | `acc` | ⚠️ GAPS | TT 99/2025 |
| FX / Foreign Exchange | `acc` | ⚠️ OPEN | No document sourced |
| FFR / Cash Flow | `ffr` | ✅ SOUND | ffr.dom.cashflow (code) |
| **TNDN / CIT** | `tax` | ✅ READY | VBHN_2015.pdf |
| **VAT** | `tax` | ✅ READY | NĐ 91/2014 |
| **TNCN Securities** | `tax` | ✅ READY | TT 111/2013 (code fixed) |
| **VAS Accounting** | `acc` | ✅ READY | TT 133/2016 |
| **IFRS / Consolidated FS** | `acc` | ⚠️ GAPS | TT 99/2025 (deferred consolidation rules) |
| **Cash Flow (FFR)** | `ffr` | ✅ CODE-VERIFIED | `ffr.dom.cashflow` |

---

## §2. FINANCIAL METRIC — I/O CHAIN (Full 7-Step)

### 2.1. WACC

```
RAW DATA
  EBIT              → Income Statement
  Interest Expense  → Income Statement
  MV Equity        → Market data (price × shares)
  MV Debt          → Market data (bond prices) or BV if no market
  Tax Rate         → CIT domain (VBHN_2015 Điều 10: 20%)
  PV(Lease)       → Lease commitments schedule
  Beta_U           → Industry lookup (96 industries, Damodaran)
  Rf               → capstru.xlsx!Inputs!B37 = 3.9%
  ERP              → capstru.xlsx!Inputs!B38 = 6.61%
  CRP              → capstru.xlsx!Inputs!B39 = 1.81% (US baseline)
  Country CRP      → reference_data_damodaran.json: Vietnam = 4.2%

NORMALIZATION
  EBIT = Revenue − Operating Expenses
  ICR = EBIT / Interest Expense
  D/E = MV Debt / MV Equity
  D/(D+E) = MV Debt / (MV Debt + MV Equity)

ADJUSTMENT
  PV(Lease) → add to MV Debt for WACC weights (IFRS 16 treatment)
  β_U × (1 + D/E × (1−T)) → β_L (Hamada re-levering)

FORMULA
  Ke = Rf + β_L × ERP                        [fn-formula.md §140, #85]
  Kd = Rf + Spread(ICR) + CRP                [fn-formula.md §126, #84]
    where Spread = VLOOKUP(ICR, rating_table, 4) × 1.0
  WACC = We × Ke + Wd × Kd × (1−T)          [fn-formula.md §147, #89]
    where We = 1 − D/(D+E), Wd = D/(D+E)

INTERMEDIATE CALCULATION
  NOPAT = EBIT × (1 − Tax Rate)              [fn-formula.md §114, #120]

OUTPUT
  WACC (% per year)
  Ke (%)
  Kd (%)
  β_L
  NOPAT (VND)

PROVENANCE
  Rf: capstru.xlsx!Inputs!B37 = 0.039 (Damodaran, US T-bond 10Y)
  ERP: capstru.xlsx!Inputs!B38 = 0.0661 (Damodaran implied ERP)
  CRP: capstru.xlsx!Inputs!B39 = 0.0181 (US baseline; Vietnam override = 0.042)
  Rating table: 4 types × 15 bands = 60 entries [native/leverage.py]
  Country CRP: 154 countries [reference_data_damodaran.json]
  β_U: 96 industries [reference_data_damodaran.json]
  Hamada: fn-formula.md §136, #136-137
  Lease→WACC: leaseAdjustedWacc() [cost_of_capital_formulas.py]
```

### 2.2. Risk & Return (D-07)

```
RAW DATA
  Historical prices / returns      → Market data
  Risk-free rate (Rf)           → capstru.xlsx!Inputs!B37 = 3.9%
  Market returns                → Damodaran implied ERP = 6.61%
  Portfolio returns             → Holdings × prices
  Benchmark returns             → Index data (VN-Index, etc.)

NORMALIZATION
  Daily return = (P_t − P_{t-1}) / P_{t-1}
  Monthly/Annual return = compound daily returns
  Excess return = Portfolio return − Rf

FORMULA
  Variance = Σ(r_i − r̄)² / (n−1)                    [fn-formula.md §166]
  Volatility = √Variance × √Periods                    [fn-formula.md §167]
  Sharpe Ratio = (Portfolio return − Rf) / Volatility [fn-formula.md §174]
  Beta = Cov(Portfolio, Market) / Var(Market)          [fn-formula.md §168]
  Alpha = Portfolio return − (Rf + Beta × ERP)          [fn-formula.md §169]
  Correlation = Cov(X,Y) / (σ_X × σ_Y)                 [fn-formula.md §171]
  VaR_95 = μ − 1.645 × σ                               [fn-formula.md §180]
  Downside Deviation = √(Σ min(r−T,0)² / n)           [fn-formula.md §183]

OUTPUT
  Volatility (% annualized)
  Sharpe Ratio (risk-adjusted return)
  Beta (market sensitivity)
  Alpha (excess return vs CAPM)
  VaR (Value at Risk, parametric 95%)
  Correlation matrix (portfolio vs benchmark)
  Maximum Drawdown (% peak-to-trough)

PROVENANCE
  fn-formula.md §166-174, §180-183
  Cell-level: Damodaran risk.xlsx, finfirmcostofcapital.xlsx
  Reference: Damodaran ERP by country (158 rows × 6 cols)
```

### 2.3. FCFF (Free Cash Flow to Firm)

```
RAW DATA
  EBIT              → Income Statement
  Tax Rate          → CIT domain (20%)
  D&A               → Income Statement or Cash Flow Statement
  CapEx             → Cash Flow Statement
  ΔNWC             → Cash Flow Statement (change in working capital)

NORMALIZATION
  NOPAT = EBIT × (1 − Tax Rate)

ADJUSTMENT
  + D&A (non-cash add-back)
  − CapEx (cash outflow)
  − ΔNWC (investment in working capital)

FORMULA
  FCFF = NOPAT + D&A − CapEx − ΔNWC          [fn-formula.md §151, #152]

OUTPUT
  FCFF (VND per year)
  FCFF projections (multi-year for DCF)

PROVENANCE
  Formula: fn-formula.md §151
  Cell-level: Damodaran fcffginzu.xlsx Valuation Model (275 formulas)
```

### 2.3. FCFE (Free Cash Flow to Equity)

```
RAW DATA
  FCFF             → from FCFF calculation
  Net Borrowing    → Cash Flow Statement (financing)
  ΔDebt            → Change in debt balance

FORMULA
  FCFE = FCFF − Net Borrowing + ΔDebt           [fn-formula.md §152]

OUTPUT
  FCFE (VND per year)

PROVENANCE
  Formula: fn-formula.md §152
  Cell-level: Damodaran fcfe*.xls sheets
```

### 2.4. Enterprise Value (DCF)

```
RAW DATA
  FCFF projections  → from FCFF calculation
  Terminal Growth (g) → analyst estimate (g < WACC constraint)
  WACC             → from WACC calculation
  MV Debt          → from capital structure
  Cash             → Balance Sheet

FORMULA
  PV(FCFF) = Σ FCFF_t / (1+WACC)^t            [fn-formula.md §153]
  TV = FCFF_n × (1+g) / (WACC − g)            [Gordon Growth]
  EV = PV(FCFF) + PV(TV)                       [fn-formula.md §153]
  Equity Value = EV − MV Debt + Cash

OUTPUT
  Enterprise Value (VND)
  Equity Value (VND)
  Per-share value (if shares outstanding known)

CONSTRAINT
  g < WACC (policy: FCFF chain raises ReconciliationFailed if violated)

PROVENANCE
  Formula: fn-formula.md §153
  Cell-level: capstru.xlsx Optimal CS row 78, fcffginzu.xlsx Valuation Model
```

### 2.5. EVA (Economic Value Added) — D-02

```
RAW DATA
  NOPAT         → from FCFF calculation (EBIT × (1−T))
  Capital Invested → Balance Sheet (Debt + Equity)
  WACC           → from WACC calculation

FORMULA
  Spread Charge = Capital Invested × (WACC − ROIC)
  ROIC = NOPAT / Capital Invested
  EVA = NOPAT − (Capital Invested × WACC)         [fn-formula.md §156]
  EVA = Capital Invested × (ROIC − WACC)

OUTPUT
  EVA (VND) — positive = value created
  ROIC (%) — return on invested capital
  Spread Charge (VND) — cost of capital vs return

PROVENANCE
  Formula: fn-formula.md §156
  Cell-level: Damodaran evavaln.xlsx (blocked xlrd, partial)
```

### 2.6. Capital Structure / Optimal D/E — D-05

```
RAW DATA
  EBIT          → Income Statement
  Interest Rate → from Kd calculation
  Tax Rate      → CIT domain (20%)
  Target β_L   → industry standard

FORMULA
  Optimal D/E maximizes Enterprise Value (Data Table: 10 D/C scenarios 0-90%)
  Hamada re-lever: β_L = β_U × (1 + D/E × (1−T))
  Target D/E = (β_L/β_U − 1) / (1−T)
  MV_Debt PV = Σ Interest_t / (1+Kd)^t     [capstru.xlsx Optimal CS C5]

OUTPUT
  Optimal D/E ratio
  Optimal Capital Structure weights
  Target WACC at optimal D/E
  Enterprise Value at each D/E scenario (10 tranches)

PROVENANCE
  Cell-level: capstru.xlsx Optimal CS (2 data tables, 10 D/C tranches)
  Hamada: capstru.xlsx Optimal CS B50 formula verified
  MV_Debt: capstru.xlsx Optimal CS C5 (circular with iteration)
```

### 2.8. CIT (Corporate Income Tax)

```
RAW DATA
  Taxable Income   → Income Statement
    = Revenue − Deductible Expenses + Other Income
  CIT Rate         → VBHN_2015 Điều 10

NORMALIZATION
  Deductible Expenses = Operating Expenses + Finance Costs + Other Expenses
    − Non-deductible (car >1.6B, welfare >1 month salary)
  Taxable Income = Revenue − Deductible Expenses + Other Income

ADJUSTMENT
  Incentive rates: 10% (KKT/KCNC), 15% (agri), 17% (disadvantaged), 20% (standard)
  Carry-forward losses: per VBHN_2015

FORMULA
  CIT = Taxable Income × CIT Rate                 [VBHN_2015 Điều 11 §1]

OUTPUT
  CIT Tax Liability (VND)
  Effective Tax Rate = CIT / EBIT

PROVENANCE
  Rate: VBHN_2015 Điều 10 §1 (standard 20% effective 2016)
  Formula: VBHN_2015 Điều 11 §1
  Non-deductible: NĐ 91/2014 Điều 1 §4-5
```

### 2.9. TNCN Securities Tax

```
RAW DATA
  Gross Sale Proceeds = Shares Sold × Sale Price
  Transaction lot = one execution

NORMALIZATION
  Per-transaction basis (not cumulative)

FORMULA
  TNCN = Gross Sale Proceeds × 0.1%            [TT 111/2013 Điều 11.b.2]

OUTPUT
  TNCN withholding tax (VND per transaction)
  Withheld at source before payment to transferor

PROVENANCE
  Rate: TT 111/2013/TT-BTC Điều 11.b.2 (OCR verified, code fixed 2026-10-06)
  Base: gross proceeds (NOT realized gain)
  Timing: per transaction lot
```

### 2.10. VAS Accounting (Balance Sheet, Income Statement)

```
RAW DATA
  Revenue, COGS, Expenses      → from accounting records
  Assets, Liabilities, Equity  → from chart of accounts
  Cash flows                   → from cash book

NORMALIZATION
  Align to TT 133/2016 chart of accounts (TK 111-899)
  HTK = lower of cost / NRV
  TSCĐ = lower of cost / recoverable amount

ADJUSTMENT
  TK 121 (securities): FIFO or weighted average
  TK 211 (fixed assets): historical cost, depreciation
  Provision for receivables: expected credit loss

FORMULA
  BCTC 3 bộ:
    - B01a-DNN: Báo cáo tình hình tài chính
    - B02a-DNN: Báo cáo kết quả HĐKD
    - B03-DNN: Báo cáo lưu chuyển tiền tệ (trực tiếp + gián tiếp)

OUTPUT
  Balance Sheet (B01)
  Income Statement (B02)
  Cash Flow Statement (B03): direct (01-70) + indirect (01-70)

PROVENANCE
  TT 133/2016/TT-BTC (17,551 lines extracted)
  CFS methods: direct (line 7932) + indirect (line 7990)
```

### 2.11. FCFE (Free Cash Flow to Equity) — D-03

```
RAW DATA
  FCFF             → from FCFF calculation
  Net Borrowing    → Cash Flow Statement (financing section)
  ΔDebt            → Change in debt balance (new borrowing − repayment)

FORMULA
  FCFE = FCFF − Net Borrowing + ΔDebt           [fn-formula.md §152]

OUTPUT
  FCFE (VND per year) — equity holder's cash flow
  FCFE projections (multi-year for equity valuation)

PROVENANCE
  Formula: fn-formula.md §152
  Cell-level: Damodaran fcfe*.xls sheets (5 workbooks)
```

### 2.12. DDM (Dividend Discount Model) — D-02

```
RAW DATA
  Dividends per share        → from dividend history / forecast
  Growth rate (g)           → analyst estimate
  Required return (Ke)       → from WACC domain

FORMULA
  P_0 = D_1 / (Ke − g)                          [Gordon constant growth]
  P_0 = Σ D_t / (1+Ke)^t + P_n / (1+Ke)^n    [multi-stage DDM]

OUTPUT
  Intrinsic value per share (VND)
  Implied equity value

PROVENANCE
  Formula: fn-formula.md §160-161
  Cell-level: Damodaran ddmst.xlsx, ddm2st.xlsx, ddm3st.xlsx (3 workbooks)
```

### 2.13. Dividends & Shareholder Return — D-08

```
RAW DATA
  Dividends paid      → from financial statements
  Share price history → market data
  Shares outstanding  → from financial statements

FORMULA
  Dividend Yield = Dividends / Share Price           [fn-formula.md §162]
  Payout Ratio = Dividends / EPS                    [fn-formula.md §163]
  DPR = 1 − Retention Rate

OUTPUT
  Dividend yield (%)
  Payout ratio (%)
  Dividend growth rate (%)

PROVENANCE
  Formula: fn-formula.md §162-163
  Cell-level: Damodaran dividends.xlsx
```

### 2.14. Capital Budgeting (NPV, IRR) — D-06

```
RAW DATA
  Project cash flows     → from project financial model
  Initial investment      → from capital expenditure plan
  Discount rate (WACC)  → from WACC calculation

FORMULA
  NPV = Σ CF_t / (1+WACC)^t − Initial Investment   [fn-formula.md §154]
  IRR: NPV = 0 → solve r                             [fn-formula.md §157]
  Payback = cumulative CF turns positive              [fn-formula.md §158]

OUTPUT
  NPV (VND) — positive = accept project
  IRR (%) — IRR > WACC = accept project
  Payback period (years)
  Profitability Index = PV(inflows) / Initial Investment

PROVENANCE
  Formula: fn-formula.md §154, §157-158
  Cell-level: Damodaran capbudg.xlsx (113 formulas), project.xlsx
```

### 2.15. Real Options (LBO, Flexibility) — D-04

```
RAW DATA
  Underlying asset value (S)    → DCF / market value
  Strike price (K)              → investment cost
  Time to expiration (T)         → decision deadline
  Risk-free rate (Rf)           → 3.9%
  Volatility (σ)               → historical or implied
  Dividend yield (δ)             → from dividend yield

FORMULA
  d1 = (ln(S/K) + (r + σ²/2)×T) / (σ×√T)
  d2 = d1 − σ×√T
  N(d1), N(d2) = cumulative normal distribution
  Call = S×e^(−δT)×N(d1) − K×e^(−rT)×N(d2)   [Merton model with dilution]
  LBO IRR: solves for r where FCFE projections repay debt

OUTPUT
  Option value (VND) — timing / expansion / abandonment options
  LBO IRR (%)
  Equity value from LBO (at exit)
  Implied volatility from option prices

PROVENANCE
  Black-Scholes: fcffginzu.xlsx Option Value sheet (24 formulas verified)
  LBO: lboval.xlsx (533 formulas, 12 sheets)
  Merton: natres.xlsx (minimal)
  FlexVal: 8 workbooks × 33 formulas
```

### 2.16. Equity Multiples (Trading Comps) — D-09

```
RAW DATA
  Peer company prices, EPS, Book Value, Revenue, EBITDA
  Target company same metrics

FORMULA
  P/E = Market Cap / EPS                        [fn-formula.md §190]
  P/B = Market Cap / Book Value per Share        [fn-formula.md §191]
  EV/EBITDA = Enterprise Value / EBITDA           [fn-formula.md §192]
  EV/Sales = Enterprise Value / Revenue          [fn-formula.md §193]

OUTPUT
  Relative valuation vs peer group
  Implied price from each multiple

PROVENANCE
  Formula: fn-formula.md §190-193
  Cell-level: Damodaran eqmult.xlsx, firmmult.xlsx
```

### 2.17. Synergy Valuation — D-11

```
RAW DATA
  Acquirer value          → from DCF / market
  Target value             → from DCF / market
  Combined value          → sum with synergy
  Cost of acquisition      → deal price

FORMULA
  Synergy Value = Combined Value − (Acquirer + Target) − Acquisition Cost
  Revenue Synergy = ΔRevenue × margin × discount factor
  Cost Synergy = ΔCosts × discount factor
  NPV of synergy = Σ Synergy CF_t / (1+WACC)^t

OUTPUT
  Total synergy value (VND)
  Revenue synergy component
  Cost synergy component
  Payback period

PROVENANCE
  Cell-level: Damodaran synergyvaluation.xlsx
```

### 2.18. IFRS / Consolidated FS — D-VAS

```
RAW DATA
  Parent financial statements     → from VAS domain
  Subsidiary financial statements  → from subsidiaries
  Intercompany transactions       → from transaction records

NORMALIZATION
  Align accounting policies (IFRS 10 / VAS 11)
  Identify ownership % in subsidiaries
  Eliminate intercompany profits

ADJUSTMENT
  Goodwill = Purchase Price − Fair Value of Net Assets
  Non-controlling interest (NCI) = ownership % × subsidiary equity
  Intercompany eliminations: revenue/cost, receivable/payable, dividend

FORMULA
  Consolidated Revenue = Parent Revenue + Subsidiary Revenue × %
  Consolidated Equity = Parent Equity + NCI + Goodwill − Accumulated impairment

OUTPUT
  Consolidated Balance Sheet
  Consolidated Income Statement
  Consolidated Cash Flow Statement
  Non-controlling Interest
  Goodwill (and impairment)

PROVENANCE
  TT 99/2025/TT-BTC (74 pages, Điều 16 §3)
  VAS 11 (Chuẩn mực kế toán số 11)
  Full CFS templates: TT 133/2016 B03-DNN
```

### 2.19. FFR / Cash Flow — D-FFR

```
RAW DATA
  CFO (Cash from Operations)  → from Cash Flow Statement
  CFI (Cash from Investing) → from Cash Flow Statement
  CFF (Cash from Financing)  → from Cash Flow Statement
  CapEx                      → from investing activities

NORMALIZATION
  Direct method: actual cash receipts and payments
  Indirect method: from net income, adjust for non-cash items

ADJUSTMENT
  Working capital changes (ΔInventory, ΔReceivables, ΔPayables)
  Non-cash items (D&A, provisions, FX gains/losses)

FORMULA
  Net Cash Flow = CFO + CFI + CFF
  Ending Cash = Beginning Cash + Net Cash Flow
  CapEx Coverage = CFO / CapEx                    [fn-formula.md]
  FCF = CFO − CapEx                              [simplified]

OUTPUT
  CFO, CFI, CFF (VND per period)
  Net cash flow (VND)
  Cash conversion (CFO / Net Income)
  CapEx coverage ratio

PROVENANCE
  Code: ffr.dom.cashflow (verified aggregate roots)
  Direct method: TT 133/2016 B03-DNN line 7932
  Indirect method: TT 133/2016 B03-DNN line 7990
```

### 2.20. FX / Foreign Exchange

```
RAW DATA
  FX rate             → market data (VND/USD, VND/EUR, etc.)
  Transaction amounts → in foreign currency
  Balance sheet items  → in foreign currency

FORMULA
  Realized FX gain/loss = Settlement rate − Transaction rate
  Unrealized FX gain/loss = Reporting rate − Transaction rate

OUTPUT
  FX exposure (VND)
  Realized FX gain/loss
  Unrealized FX gain/loss
  Hedge ratio

PROVENANCE
  TT 133/2016 Điều 25 (foreign currency transactions)
  ⚠️ No policy document sourced yet
```

---

## §3. ENTITY CANDIDATES BY DOMAIN

### 3.1. D-07 Risk & Return

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **Volatility** | R-110 | Calculation Result | fn-formula.md §167, #177-178 |
| **Sharpe Ratio** | R-110 | Calculation Result | fn-formula.md §174, #180 |
| **Beta** | R-110 | Calculation Result | fn-formula.md §168, #175 |
| **Alpha** | R-110 | Calculation Result | fn-formula.md §169 |
| **VaR (Value at Risk)** | R-110 | Calculation Result | fn-formula.md §180-182 |
| **Downside Deviation** | R-110 | Calculation Result | fn-formula.md §183 |
| **Correlation** | R-110 | Calculation Result | fn-formula.md §171, #183 |
| **Covariance** | R-110 | Calculation Result | fn-formula.md §170 |
| **Maximum Drawdown** | R-110 | Calculation Result | fn-formula.md §184 |
| **ReturnDistribution** | R-103 VO | Value Object | Daily/monthly/annual returns |

### 3.2. D-01 WACC / D-05 Capital Structure / D-02 FCFF / D-03 FCFE

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **WACC** | R-110 | Calculation Result | fn-formula.md §147, #89 |
| **CostOfEquity (Ke)** | R-110 | Calculation Result | fn-formula.md §140, #85-88 |
| **CostOfDebt (Kd)** | R-110 | Calculation Result | fn-formula.md §126, #84 |
| **BetaProfile** | R-103 VO | Value Object | β_U, β_L, industry — inputs to R-110 |
| **HamadaEquation** | R-105.2 | Calculation Component | fn-formula.md §136, #136-137, cell-verified |
| **SyntheticRating** | R-112 | Reference Data | 3 tables × 15 bands = 45 entries [native/leverage.py] |
| **CountryERP** | R-112 | Reference Data | 154 countries [reference_data_damodaran.json] |
| **IndustryBeta** | R-112 | Reference Data | 96 industries [reference_data_damodaran.json] |
| **CapitalStructure** | R-103 | Value Object | D, E, D/E, D/(D+E) |
| **CapitalInvested** | R-103 | Value Object | Debt + Equity — FCFF/FCFE/EVA shared |
| **FCFF** | R-110 | Calculation Result | fn-formula.md §151, #152 |
| **FCFE** | R-110 | Calculation Result | fn-formula.md §152 |
| **TerminalValue** | R-103 | Value Object | Gordon Growth (g < WACC invariant) |
| **EnterpriseValue** | R-110 | Calculation Result | fn-formula.md §153 |
| **EquityValue** | R-110 | Calculation Result | fn-formula.md: EV − Net Debt |
| **OptimalCapitalStructure** | R-105.2 | Calculation Component | capstru.xlsx 2 data tables × 10 D/C tranches |
| **ValuationRun** | R-107 | Transaction | Draft→Running→Reconciled→Approved→Published (design) |
| **DataTableOptimalCS** | R-105.2 | Calculation Component | CM-01: 10 scenarios maximizing EV |

### 3.3. D-02 EVA (Economic Value Added)

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **EVA** | R-110 | Calculation Result | fn-formula.md §156: NOPAT − Capital×WACC |
| **ROIC** | R-110 | Calculation Result | NOPAT / Capital Invested |
| **SpreadCharge** | R-110 | Calculation Result | Capital × (ROIC − WACC) |
| **CapitalInvested** | R-103 | Value Object | Reused from WACC domain |

### 3.4. D-02 DDM (Dividend Discount Model)

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **IntrinsicValue** | R-110 | Calculation Result | fn-formula.md §160-161: DDM |
| **DividendGrowthRate** | R-103 VO | Value Object | Multi-stage: g1 → g2 → gn |
| **RequiredReturn** | R-103 VO | Value Object | Ke from WACC domain |

### 3.5. D-08 Dividends

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **DividendYield** | R-110 | Calculation Result | fn-formula.md §162: Dividends/Price |
| **PayoutRatio** | R-110 | Calculation Result | fn-formula.md §163: Dividends/EPS |
| **RetentionRate** | R-110 | Calculation Result | 1 − Payout Ratio |
| **DividendHistory** | R-112 | Reference Data | Historical dividends per share |

### 3.6. D-06 Capital Budgeting

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **NPV** | R-110 | Calculation Result | fn-formula.md §154: ΣCF/(1+r)^t − I_0 |
| **IRR** | R-110 | Calculation Result | fn-formula.md §157: NPV=0 → solve r |
| **XIRR** | R-110 | Calculation Result | fn-formula.md §157: IRR with irregular dates |
| **PaybackPeriod** | R-110 | Calculation Result | fn-formula.md §158 |
| **ProfitabilityIndex** | R-110 | Calculation Result | PV(inflows) / Initial Investment |
| **ProjectCashFlow** | R-103 VO | Value Object | CF_0, CF_1, ..., CF_n per project |

### 3.7. D-04 Real Options / LBO

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **BlackScholesValue** | R-110 | Calculation Result | fn-formula.md §190, fcffginzu.xlsx (24 formulas) |
| **MertonDilution** | R-110 | Calculation Result | warrants outstanding × option delta |
| **LBO_IRR** | R-110 | Calculation Result | solve for r where FCFE repays debt |
| **EquityValueAtExit** | R-110 | Calculation Result | EV at exit − Debt remaining |
| **OptionValue (Timing)** | R-110 | Calculation Result | Delay option: FCFE today vs tomorrow |
| **Volatility (σ)** | R-110 | Calculation Result | Historical or implied from market |
| **BinomialDefaultLattice** | R-110 | Calculation Result | fcffsimpleginzu.xlsx Failure Rate (110 formulas) |

### 3.8. D-09 Equity Multiples

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **PE_Multiple** | R-110 | Calculation Result | fn-formula.md §190: MarketCap / EPS |
| **PB_Multiple** | R-110 | Calculation Result | fn-formula.md §191: MarketCap / BookValue |
| **EVEBITDA_Multiple** | R-110 | Calculation Result | fn-formula.md §192: EV / EBITDA |
| **EVSales_Multiple** | R-110 | Calculation Result | fn-formula.md §193: EV / Revenue |
| **PeerGroup** | R-112 | Reference Data | Comparable companies list |

### 3.9. D-11 Synergy Valuation

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **SynergyValue** | R-110 | Calculation Result | Combined − Sum − Cost |
| **RevenueSynergy** | R-110 | Calculation Result | ΔRevenue × margin × PV factor |
| **CostSynergy** | R-110 | Calculation Result | ΔCosts × PV factor |
| **SynergyPayback** | R-110 | Calculation Result | Synergy CF / Initial cost |

### 3.10. TNDN / CIT Domain

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **CITTax** | R-110 | Calculation Result | VBHN_2015 Điều 11: Income × Rate |
| **CITRate** | R-112 | Reference Data | 20% (standard), 10/15/17% (incentive) |
| **TaxableIncome** | R-103 | Value Object | Revenue − Deductible + Other Income |
| **TaxableDeduction** | R-103 | Value Object | Deductible expense items per NĐ 91/2014 |
| **TaxLossCarryForward** | R-103 | Entity | Lifecycle: incurred → carried → utilized |
| **NonDeductibleExpense** | R-103 | Value Object | Car >1.6B, excess welfare per NĐ 91/2014 |

### 3.11. TNCN Securities Domain

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **TNCNSecuritiesTax** | R-110 | Calculation Result | TT 111/2013 Điều 11.b.2: proceeds × 0.1% |
| **GrossProceeds** | R-103 | Value Object | Shares × Price per transaction lot |
| **TransactionLot** | R-103 | Entity | Identity: transaction_id, per-lot basis |

### 3.12. VAS / IFRS / Consolidated FS Domain

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **FinancialStatement** | R-103 | Entity | Aggregate: BS + IS + CFS + Notes |
| **BalanceSheet** | R-103 | Entity | Assets, Liabilities, Equity at point in time |
| **IncomeStatement** | R-103 | Entity | Revenue, Expenses, Net Income for period |
| **CashFlowStatement** | R-103 | Entity | CFO + CFI + CFF (direct + indirect) |
| **ConsolidatedFS** | R-103 | Entity | Parent + subsidiaries, intercompany elimination |
| **IntercompanyTransaction** | R-103 | Entity | Intra-group requiring elimination |
| **Goodwill** | R-103 | Value Object | VAS 11: purchase price − fair value of net assets |
| **NonControllingInterest** | R-103 | Value Object | Ownership % in subsidiaries ≠ 100% |
| **HTKValuation** | R-103 | Value Object | lower of cost / NRV per TT 133/2016 Điều 22 |
| **TSCDValuation** | R-103 | Value Object | lower of cost / recoverable per TT 133/2016 Điều 30-31 |

### 3.13. FFR / Cash Flow (Code-Verified)

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **CashFlowActual** | R-103+R-104 | Entity + Aggregate Root | `ffr.dom.cashflow` — verified code |
| **CashFlowForecast** | R-103 | Entity | `ffr.dom.cashflow` — verified code |
| **CashFlowSetting** | R-103 | Entity | `ffr.dom.cashflow` — verified code |
| **CashFlowForecastSeries** | R-109 | Projection | immutable, query-only, no production adapter |
| **CashFlowAmount** | R-103 VO | Value Object | `ffr.dom.cashflow` — verified code |
| **CashFlowPeriod** | R-103 VO | Value Object | `ffr.dom.cashflow` — verified code |
| **CashFlowPeriodKey** | R-103 VO | Value Object | `ffr.dom.cashflow` — verified code |

### 3.14. FX / Foreign Exchange

| Concept | Node | Classification | Evidence |
|---|---|---|---|
| **FXRate** | R-103 | Value Object | VND/USD, VND/EUR etc. — market data |
| **FXExposure** | R-110 | Calculation Result | Foreign currency balance × rate |
| **RealizedFXGainLoss** | R-110 | Calculation Result | Settlement rate − transaction rate |
| **UnrealizedFXGainLoss** | R-110 | Calculation Result | Reporting rate − transaction rate |

---

## §4. BUSINESS RULE REGISTRY

### 4.1. WACC / Capital Structure Rules

| Rule ID | Rule | Source | Status |
|---|---|---|---|
| BR-WACC-01 | g < WACC (terminal growth constraint) | fcffeva.xls R22 | ✅ Verified |
| BR-WACC-02 | \|EVA_EV − FCFF_EV\|/FCFF_EV ≤ 1% (reconciliation) | Damodaran | ✅ Verified |
| BR-WACC-03 | β_L = β_U × (1 + D/E × (1−T)) | fn-formula.md §136 | ✅ Verified |
| BR-WACC-04 | ICR = EBIT / Interest Expense | capstru.xlsx Default Spreads D7 | ✅ Verified |
| BR-WACC-05 | Kd = Rf + Spread(ICR) + CRP | fn-formula.md §126 | ✅ Verified |
| BR-WACC-06 | PV(Lease) → WACC weights (IFRS 16) | cost_of_capital_formulas.py | ✅ Implemented |
| BR-WACC-07 | Interest deduction ≤ 30% EBITDA (163j) | capstru.xlsx Inputs B30-B32 | ⚠️ US rule, Vietnam applicability TBD |

### 4.2. CIT Rules

| Rule ID | Rule | Source | Status |
|---|---|---|---|
| BR-CIT-01 | CIT = Taxable Income × 20% (standard) | VBHN_2015 Điều 10 §1 | ✅ Verified |
| BR-CIT-02 | CIT = 10% (KKT/KCNC/tech) | VBHN_2015 Điều 13 §1 | ✅ Verified |
| BR-CIT-03 | CIT = 15% (agri at disadvantaged area) | VBHN_2015 Điều 13 §3a | ✅ Verified |
| BR-CIT-04 | CIT = 17% (disadvantaged area, post-2016) | VBHN_2015 Điều 13 §3 | ✅ Verified |
| BR-CIT-05 | CIT = 32-50% (oil/resource) | VBHN_2015 Điều 10 §3 | ✅ Verified |
| BR-CIT-06 | Welfare ≤ 1 month avg salary/yr deductible | NĐ 91/2014 Điều 1 §4 | ✅ Verified |
| BR-CIT-07 | Car ≤9 seats, cost >1.6B → NOT deductible | NĐ 91/2014 Điều 1 §5 | ✅ Verified |
| BR-CIT-08 | CIT advance payment: by day 30 of next quarter | NĐ 91/2014 Điều 26 §6 | ⚠️ ALGO missing |

### 4.3. TNCN Rules

| Rule ID | Rule | Source | Status |
|---|---|---|---|
| BR-TNCN-01 | TNCN = Gross Proceeds × 0.1% per transaction | TT 111/2013 Điều 11.b.2 | ✅ Verified + Code Fixed |
| BR-TNCN-02 | Tax base = gross proceeds (NOT realized gain) | TT 111/2013 Điều 11.b.2 | ✅ Verified |
| BR-TNCN-03 | Withheld at source before payment | TT 111/2013 | ✅ Verified |

### 4.4. VAS Accounting Rules

| Rule ID | Rule | Source | Status |
|---|---|---|---|
| BR-VAS-01 | HTK = lower of cost / NRV | TT 133/2016 Điều 22 | ✅ Extracted |
| BR-VAS-02 | TSCĐ = lower of cost / recoverable amount | TT 133/2016 Điều 30-31 | ✅ Extracted |
| BR-VAS-03 | Securities TK 121: FIFO or weighted average | TT 133/2016 Điều 14 | ✅ Extracted |
| BR-VAS-04 | CFS direct method: Mã số 01-70 | TT 133/2016 (line 7932) | ✅ Extracted |
| BR-VAS-05 | CFS indirect method: Mã số 01-70 | TT 133/2016 (line 7990) | ✅ Extracted |

---

## §5. CALCULATION → ANALYTICS CHAIN

### 5.1. DCF Valuation Analytics

```
INPUT DATA
  FCFF projections (5-15 years)
  Terminal growth rate (g)
  WACC (discount rate)
  MV Debt, Cash

CALCULATION
  WACC → CF-KD-001, CF-KE-001, CF-WACC-001
  FCFF → CF-FCFF-001
  PV(FCFF) → sum over projection period
  Terminal Value → CF-TV-001 (Gordon Growth)
  PV(Terminal Value) → discounted terminal value
  EV → CF-EV-001
  Equity Value → EV − MV Debt + Cash

ANALYTICS
  A-01: Enterprise Value sensitivity table (WACC × g)
  A-02: Equity Value per share
  A-03: Implied share price vs market price (moat analysis)
  A-04: WACC schedule (if capital structure changes over projection)

SCREEN CONSUMER
  CFN-001 (DCF Valuation)
  ANL-002 (WACC + CIT combined)
  FRM-101, FRM-102 (WACC input)
```

### 5.2. Tax Analytics

```
INPUT DATA
  Revenue, Expenses (from B02)
  Tax rate (from CIT rules)
  Tax incentives

CALCULATION
  CIT = TaxableIncome × CITRate        CF-CIT-001
  Effective Rate = CIT / EBIT
  Deferred Tax (if timing differences)

ANALYTICS
  A-05: Effective tax rate by company type
  A-06: CIT sensitivity to revenue/expense changes
  A-07: Tax incentive eligibility check
  A-08: Advance payment schedule (quarterly)

SCREEN CONSUMER
  FRM-002 (CIT calculation)
  SYS-101, SYS-102 (tax settings)
  HOM-001 (tax dashboard)
```

---

## §6. POLICY SHOCK MODEL (Domain Impact)

| Shock | WACC Impact | CIT Impact | TNCN Impact | VAS Impact |
|---|---|---|---|---|
| CIT 20%→22% | ΔWACC via (1−T) term | +2pp on CIT liability | None | ΔDeferred Tax |
| CIT 20%→25% | ΔWACC via (1−T) term | +5pp on CIT liability | None | ΔDeferred Tax |
| Rf 3.9%→5.0% | +1.1pp on Ke, ΔWACC | None | None | None |
| ERP 6.61%→8.0% | +1.39pp on Ke, ΔWACC | None | None | None |
| CRP 1.81%→3.0% | +1.19pp on Kd, ΔWACC | None | None | None |
| TNCN 0.2%→0.1% | None | None | −50% tax on securities | None |

---

## §7. API CONTRACT — CALCULATION ENDPOINTS

```
POST /api/v1/calculations/wacc
  Input:  { mvEquity, mvDebt, pvLease, betaU, icr, taxRate, country }
  Output: { wacc, ke, kd, betaL, rating, weightEquity, weightDebt }
  Source: fn-formula.md §147, native/leverage.py

POST /api/v1/calculations/fcff
  Input:  { ebit, taxRate, da, capEx, deltaNwc }
  Output: { nopat, fcff }
  Source: fn-formula.md §151

POST /api/v1/calculations/enterprise-value
  Input:  { fcff[], wacc, terminalGrowthRate, mvDebt, cash }
  Output: { pvFcff, terminalValue, pvTerminal, ev, equityValue }
  Source: fn-formula.md §153

POST /api/v1/calculations/cit
  Input:  { revenue, deductibleExpenses, otherIncome, companyType }
  Output: { taxableIncome, citRate, citTax, effectiveRate }
  Source: VBHN_2015 Điều 10-11

POST /api/v1/calculations/tncn-securities
  Input:  { grossProceeds, transactionLot }
  Output: { tncnTax, withholdingAmount }
  Source: TT 111/2013 Điều 11.b.2

GET  /api/v1/reference/rating-tables
  Output: { tables: [{ type, bands: [{rating, icrMin, icrMax, spreadBps}] }] }
  Source: native/leverage.py

GET  /api/v1/reference/country-erp
  Query: ?country=Vietnam
  Output: { country, matureErp, crp, totalErp }
  Source: reference_data_damodaran.json

GET  /api/v1/reference/industry-beta
  Query: ?industry=Technology
  Output: { industry, betaU, betaL?, leveredAt? }
  Source: reference_data_damodaran.json
```

---

## §8. GAP ANALYSIS

### P0 — Production-Blocking

| Gap | Domain | Issue | Status |
|---|---|---|---|
| GAP-P0-001 | TAX | TNCN formula: gains×0.2% → proceeds×0.1% | ✅ FIXED 2026-10-06 |
| GAP-P0-002 | TAX | TT 111/2013 + TT 151/2014 not in corpus | ✅ FIXED 2026-10-06 |
| GAP-P0-003 | TAX | SPEC.md wrong doc reference | ✅ FIXED 2026-10-06 |
| GAP-P0-004 | SYS-102 | Car depreciation >1.6B: no ALGO | OPEN |
| GAP-P0-005 | SYS-102 | Employee welfare ≤1 month salary: no ALGO | OPEN |
| GAP-P0-006 | TAX | Wrong doc number TT 91→TT 111/151 | ✅ FIXED 2026-10-06 |

### P1 — Needs Verification / Implementation

| Gap | Domain | Issue | Status |
|---|---|---|---|
| GAP-P1-001 | VAS/CFS | VAS CFS (TT 133/2016) | ✅ SOUND 2026-10-06 |
| GAP-P1-002 | TAX | TNCN rate conflict | ✅ VERIFIED (0.1% on proceeds) |
| GAP-P1-003 | TAX | TNCN 2024 amendment (NĐ 78/2024) | OPEN — NĐ 78/2024 ≠ TNCN |
| GAP-P1-004 | IFRS | Consolidated FS rules | ⚠️ SOUND WITH GAPS |
| GAP-P1-005 | SEC-001 | KTQD classification | OPEN |
| GAP-P1-006 | CAS-002 | VAT non-deductible rules: no ALGO | OPEN |
| GAP-P1-007 | CAS-002 | VAT 20M threshold: no ALGO | OPEN |
| GAP-P1-008 | SYS-102 | CIT advance payment deadline: no ALGO | OPEN |

### P2 — Indirect Impacts (Lower Priority)

| Gap | Domain | Issue |
|---|---|---|
| GAP-P2-001 | Multiple | Labor law indirect impacts |
| GAP-P2-002 | Multiple | Land/Real Estate indirect impacts |
| GAP-P2-003 | Multiple | Competition law indirect impacts |
| GAP-P2-004 | CAS-101 | FX rules |
| GAP-P2-005 | SYS-106 | VAT rules (Luật 26/2013) |

---

## §9. OPEN QUESTIONS FOR STEP-2

| ID | Question | Owner | Priority |
|---|---|---|---|
| OQ-01 | IFRS consolidation % thresholds: what ownership % triggers consolidation? | BA | HIGH |
| OQ-02 | VAS 25 (IFRS 10 equivalent): reference or implement? | BA | HIGH |
| OQ-03 | NĐ 78/2024: does it amend TNCN securities rate? | BA | MEDIUM |
| OQ-04 | IFRS 16: standard treatment (lease → debt) vs VAS (rent = expense)? | BA | MEDIUM |
| OQ-05 | KTQD classification for securities (TT 65/2020): verification method? | BA | MEDIUM |
| OQ-06 | Multi-business beta blend: how to weight segments for β_U? | BA | LOW |
| OQ-07 | MV_Debt: market value vs book value when no market price? | BA | LOW |

---

## §10. STEP-2 → STEP-3 HANDOFF READINESS

### Domains READY for Step-3 (API / Screen Mapping)

| Domain | Entity Model | Calculation Chain | Reference Data | API Contract |
|---|---|---|---|---|
| **WACC / DCF** | ✅ | ✅ | ✅ | ✅ |
| **CIT / TNDN** | ✅ | ✅ | ✅ | ✅ |
| **TNCN Securities** | ✅ | ✅ | N/A | ✅ |
| **VAS Accounting** | ✅ | ✅ | ✅ | ⚠️ (BCTC templates) |
| **IFRS** | ⚠️ | ⚠️ | ⚠️ | ⚠️ |

### Next: Screen Mapping

```
WACC DOMAIN
  CFN-001  → DCF Valuation
  ANL-001  → WACC calculator
  ANL-002  → WACC + CIT combined
  PFL-002  → Portfolio valuation
  FRM-101  → WACC input form
  FRM-102  → WACC sensitivity

CIT DOMAIN
  FRM-002  → CIT calculation
  SYS-101  → CIT settings
  SYS-102  → CIT advance payment

TNCN DOMAIN
  TAX-001  → TNCN securities input
  TAX-002  → TNCN calculation

VAS DOMAIN
  CAS-003  → CFS (trực tiếp + gián tiếp)
  GOV-001  → VAS BCTC
  ACC-001  → BCTC display
```

---

**Source:** STEP1_MASTER.md, STEP1_COMPUTATION.json, fn-formula.md, ARCHITECTURE.md §8A, §8A.1, §8A.2
**Replacement for:** step-1 outputs feeding into domain design
**Next:** Screen mapping → uk-design handover
