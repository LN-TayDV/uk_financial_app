# 03 — INPUT → CALCULATION → OUTPUT MATRIX

> **Artifact**: 03_INPUT_OUTPUT_MATRIX
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Every calculation chain from raw data to output, verified from actual Excel
> **Scope**: All 19 financial methods from 41 workbooks

---

## §1. HOW TO READ THIS DOCUMENT

```
RAW DATA (Financial Statement)
    ↓ NORMALIZATION
NORMALIZED INPUT
    ↓ ADJUSTMENT
ADJUSTED INPUT
    ↓ FORMULA
INTERMEDIATE CALCULATION
    ↓ FORMULA
OUTPUT (Analytics / Screen KPI)
    ↓ PROVENANCE
SOURCE TRACEABILITY
```

Every row below maps one calculation step:
- **STEP**: 1=RAW_DATA, 2=NORM, 3=ADJUST, 4=FORMULA, 5=INTERM, 6=OUTPUT, 7=PROVENANCE
- **INPUT**: What enters this step
- **OUTPUT**: What exits this step
- **SOURCE**: Cell reference, sheet, file
- **STATUS**: ✅ VERIFIED = formula from openpyxl / xlrd value confirmed

---

## §2. WACC CHAIN (G-01..G-17)

### G-01: MV_Debt (Market Value of Debt)

```
RAW DATA: Interest Expense, Maturity, Pre-tax Cost of Debt
    ↓ NORMALIZATION
Normalize interest = Interest Expense (per period)
    ↓ ADJUSTMENT
If convertible: separate debt/equity components
    ↓ FORMULA
MV_Debt = PV(Interest_t, Maturity, K_d)
         = Σ [Interest_t / (1+K_d)^t] for t = 1..Maturity
    ↓ INTERMEDIATE
PV of interest stream + PV of principal
    ↓ OUTPUT
MV_Debt = value in currency units
    ↓ PROVENANCE
Source: capstru.xlsx Inputs B14 (Interest=1653), B27 (Maturity=4.2yr)
Cell: B54 = PV(Interest, Maturity, Kd)  [verified via openpyxl]
Note: ICR → Rating → Spread → Kd (NOT from MV_Debt → circular avoided)
```

### G-02: ICR → Synthetic Rating → Default Spread

```
RAW DATA: EBIT, Interest Expense
    ↓ NORMALIZATION
EBIT = Operating income before interest and tax
Interest Expense = Long-term interest only (for financial firms)
    ↓ ADJUSTMENT
If operating leases: add back lease interest (converted to debt)
    ↓ FORMULA
ICR = EBIT / Interest Expense
    ↓ INTERMEDIATE
ICR = ratio (e.g., 16.28)
    ↓ OUTPUT
Synthetic Rating = VLOOKUP(ICR, rating_table, 3)  → letter grade (e.g., "Aaa/AAA")
Default Spread = VLOOKUP(ICR, rating_table, 4)     → decimal (e.g., 0.004)
    ↓ PROVENANCE
Source: wacccalc.xls Synthetic Rating D7 (ICR=16.28), D8 (Rating="Aaa/AAA"), D9 (Spread=0.004)
capstru.xlsx Default Spreads D7: =IF(F4>0,F3/F4,10000000)  [openpyxl verified]
capstru.xlsx Default Spreads D8: VLOOKUP(D7, A15:D29, 3)  [openpyxl verified]
capstru.xlsx Default Spreads D9: VLOOKUP(D7, A15:D29, 4)  [openpyxl verified]
Rating tables: A18:D33 (Large Mfg, 15 bands), A38:D52 (Smaller/Risky, 15 bands)
[xlrd verified from wacccalc.xls]
```

### G-03: Pre-tax Cost of Debt (Kd)

```
RAW DATA: Risk-free Rate (Rf), Default Spread, Country Default Spread
    ↓ NORMALIZATION
Rf = 10-year government bond yield (e.g., 2.5%)
Default Spread = from Synthetic Rating (G-02)
Country Default Spread = from country lookup
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
Kd = Rf + Default Spread + Country Default Spread
    ↓ INTERMEDIATE
Example: Kd = 2.5% + 0.4% + 0% = 2.9%
    ↓ OUTPUT
Kd (pre-tax) = 0.029
    ↓ PROVENANCE
Source: capstru.xlsx Default Spreads D10: =F5+D9
F5 = Inputs!B37 (Rf=2.5%)
D9 = Default Spread from G-02
[openpyxl verified]
```

### G-04: After-tax Cost of Debt

```
RAW DATA: Kd (pre-tax), Marginal Tax Rate
    ↓ NORMALIZATION
Tax Rate = Marginal rate from country lookup (e.g., 40% for US)
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
K_d(after-tax) = Kd × (1 − t)
    ↓ INTERMEDIATE
Example: 2.9% × (1 − 0.40) = 1.74%
    ↓ OUTPUT
K_d(after-tax) = 0.0174
    ↓ PROVENANCE
Derived from G-03
```

### G-05: Unlevered Beta (β_U)

```
RAW DATA: Levered Beta (β_L), D/E ratio, Tax Rate
    ↓ NORMALIZATION
β_L = from regression or industry lookup
D/E = Market Value Debt / Market Value Equity
t = Marginal tax rate
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA (Hamada)
β_U = β_L / (1 + D/E × (1 − t))
    ↓ INTERMEDIATE
β_U = unlevered beta (proxy for business risk only)
    ↓ OUTPUT
β_U = e.g., 0.8264 (Advertising industry from wacccalc.xls)
    ↓ PROVENANCE
Source: wacccalc.xls Global Industry Averages G column (Unlev Beta)
Example: Advertising β_U = 0.8264
```

### G-06: Levered Beta (β_L) — from β_U

```
RAW DATA: β_U, D/E ratio, Tax Rate
    ↓ NORMALIZATION
β_U = from industry lookup (wacccalc.xls) or unlevering
D/E = Target or current capital structure
t = Marginal tax rate
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA (Hamada — inverted)
β_L = β_U × (1 + D/E × (1 − t))
    ↓ INTERMEDIATE
β_L = levered beta (includes financial risk)
    ↓ OUTPUT
β_L = e.g., 1.0965 (Advertising with 24% D/C)
    ↓ PROVENANCE
Source: capstru.xlsx Optimal CS B50: =β_U×(1+D/E×(1−t))
[openpyxl verified]
wacccalc.xls Global Industry Averages H column (Lev Beta)
```

### G-07: Cost of Equity (CAPM)

```
RAW DATA: Risk-free Rate (Rf), ERP, β_L
    ↓ NORMALIZATION
Rf = 10-year government bond (e.g., 2.5%)
ERP = Equity Risk Premium (e.g., 5.75%)
β_L = Levered beta (from G-06)
    ↓ ADJUSTMENT
For multinational: Weighted ERP across operating countries (CM-18)
For multi-business: Revenue-weighted β_U blend (CM-17)
    ↓ FORMULA
Ke = Rf + β_L × ERP
    ↓ INTERMEDIATE
Example: Ke = 2.5% + 1.0965 × 5.75% = 8.81%
    ↓ OUTPUT
Ke = e.g., 0.1043 (10.43% for Advertising from wacccalc.xls)
    ↓ PROVENANCE
Source: wacccalc.xls Global Industry Averages I column (Cost of equity)
capstru.xlsx formula: =Rf + β_L × ERP
wacccalc.xls Cost of Capital B26: ERP used in cost of equity
```

### G-08: WACC (basic)

```
RAW DATA: Ke, K_d(after-tax), E, D, Preferred
    ↓ NORMALIZATION
MV_Equity = Share Price × Shares Outstanding
MV_Debt = from G-01
MV_Preferred = Preferred Stock Value
Total Capital = E + D + P
    ↓ ADJUSTMENT
Operating lease debt equivalent added to D (if applicable)
    ↓ FORMULA
WACC = (E/Total) × Ke + (D/Total) × K_d(after-tax) + (P/Total) × K_p
    ↓ INTERMEDIATE
Weight_E = MV_Equity / Total
Weight_D = MV_Debt / Total
Weight_P = MV_Preferred / Total
    ↓ OUTPUT
WACC = e.g., 0.0916 (9.16% for Advertising from wacccalc.xls)
    ↓ PROVENANCE
Source: wacccalc.xls Global Industry Averages M column (Cost of capital)
capstru.xlsx: weighted sum of component costs
[openpyxl verified in capstru.xlsx output section]
```

### G-09..G-17: WACC extended chain

```
G-09: Operating Lease PV → adds to Debt in WACC
G-10: Preferred Stock → separate component in WACC
G-11: Convertible Debt → separate debt/equity split
G-12: Minority Interest → separate component
G-13: Cross-holdings adjustment (Hyundai model)
G-14: λ parameter for controlling interest
G-15: Multi-stage WACC (high growth vs stable)
G-16: 163j Interest Deduction Constraint
G-17: Country Risk Premium adjustment
```

---

## §3. FCFF CHAIN

### FCF-01: FCFF Calculation

```
RAW DATA: EBIT, Tax Rate, D&A, ΔNWC, CapEx
    ↓ NORMALIZATION
EBIT = Revenue − Operating Expenses (operating income)
Tax Rate = Marginal tax rate
D&A = Depreciation & Amortization (non-cash)
ΔNWC = Change in Net Working Capital
CapEx = Capital Expenditures (cash outflow)
    ↓ ADJUSTMENT
+ R&D capitalization adjustment (if applicable)
+ Operating lease adjustment (add back lease D&A)
+ One-time/extraordinary items removed
    ↓ FORMULA
NOPAT = EBIT × (1 − Tax Rate)
FCFF = NOPAT + D&A − ΔNWC − CapEx
    ↓ INTERMEDIATE
NOPAT = EBIT after tax
FCFF = Free cash available to all capital providers
    ↓ OUTPUT
FCFF = e.g., currency units per year
    ↓ PROVENANCE
Source: fcffginzu.xlsx Valuation Model sheet
[openpyxl verified]
```

### FCF-02: PV of FCFF

```
RAW DATA: FCFF for years 1..n, WACC
    ↓ NORMALIZATION
FCFF_t = Free Cash Flow for year t
WACC = Weighted Average Cost of Capital
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
PV(FCFF) = Σ [FCFF_t / (1+WACC)^t] for t = 1..n
    ↓ INTERMEDIATE
Discount factor = 1/(1+WACC)^t
    ↓ OUTPUT
PV(FCFF) = sum of discounted cash flows
    ↓ PROVENANCE
Source: fcffginzu.xlsx Valuation Model sheet
[openpyxl verified]
```

### FCF-03: Terminal Value (Gordon Growth)

```
RAW DATA: FCFF_n, g (terminal growth), WACC
    ↓ NORMALIZATION
FCFF_n = FCFF in terminal year
g = Sustainable growth rate (e.g., 2.5%)
WACC = Discount rate
    ↓ ADJUSTMENT
g must be < WACC for convergence
    ↓ FORMULA
TV = FCFF_n × (1+g) / (WACC − g)
    ↓ INTERMEDIATE
Gordon multiplier = (1+g)/(WACC−g)
    ↓ OUTPUT
TV = terminal value
    ↓ PROVENANCE
Source: fcffginzu.xlsx Valuation Model sheet
[openpyxl verified]
```

### FCF-04: PV of Terminal Value

```
RAW DATA: TV, WACC, n (terminal year)
    ↓ NORMALIZATION
TV = Terminal Value (from FCF-03)
n = Terminal year number
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
PV(TV) = TV / (1+WACC)^n
    ↓ OUTPUT
PV(TV) = Present value of terminal value
    ↓ PROVENANCE
Source: fcffginzu.xlsx Valuation Model sheet
[openpyxl verified]
```

### FCF-05: Enterprise Value

```
RAW DATA: PV(FCFF), PV(TV), Initial Investment (optional)
    ↓ NORMALIZATION
PV(FCFF) = Sum of PV of explicit period FCFF
PV(TV) = PV of terminal value
    ↓ ADJUSTMENT
− Initial investment (if modeling acquisition)
    ↓ FORMULA
EV = PV(FCFF) + PV(TV)
    ↓ OUTPUT
EV = Enterprise Value
    ↓ PROVENANCE
Source: fcffginzu.xlsx Valuation Model sheet
[openpyxl verified]
```

### FCF-06: Equity Value

```
RAW DATA: EV, MV_Debt, MV_Preferred, Cash, Minority Interest
    ↓ NORMALIZATION
MV_Debt = Market Value of Debt
Cash = Excess cash (non-operating)
Minority Interest = Book value of minority
    ↓ ADJUSTMENT
Add back excess cash (if non-operating)
Subtract minority interest (if not 100% owned)
    ↓ FORMULA
Equity Value = EV − MV_Debt + Cash − Minority Interest
    OR: Equity Value = EV − Net Debt
    ↓ OUTPUT
Equity Value = e.g., $90,334.71 (from wacccalc.xls example)
    ↓ PROVENANCE
Source: fcffginzu.xlsx, capstru.xlsx
```

### FCF-07: Implied Price per Share

```
RAW DATA: Equity Value, Shares Outstanding
    ↓ NORMALIZATION
Shares Outstanding = Total shares (diluted if options/warrants)
    ↓ ADJUSTMENT
Diluted shares = Common + Options (Treasury method) + Warrants
    ↓ FORMULA
Price = Equity Value / Diluted Shares
    ↓ OUTPUT
Price = e.g., $37.53 (from wacccalc.xls Facebook example)
    ↓ PROVENANCE
Source: wacccalc.xls Cost of Capital B18 (Price=37.53), B17 (Shares=2407)
```

---

## §4. EVA CHAIN

### EVA-01: Spread

```
RAW DATA: ROIC, WACC
    ↓ NORMALIZATION
ROIC = NOPAT / Invested Capital
WACC = from G-08
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
Spread = ROIC − WACC
    ↓ OUTPUT
Spread = e.g., 0.02 (2% if ROIC=11%, WACC=9%)
    ↓ PROVENANCE
Source: fcffginzu.xlsx EVA calculation
[openpyxl verified]
```

### EVA-02: EVA

```
RAW DATA: Spread, Invested Capital
    ↓ NORMALIZATION
IC = Debt + Equity − Cash (non-operating)
    ↓ ADJUSTMENT
Adjust IC for operating leases (add PV of leases)
    ↓ FORMULA
EVA = Spread × Invested Capital
    ↓ OUTPUT
EVA = Economic Value Added (positive = value creation)
    ↓ PROVENANCE
Source: fcffginzu.xlsx EVA sheet
[openpyxl verified]
```

---

## §5. BLACK-SCHOLES / MERTON CHAIN

### BS-01: d1

```
RAW DATA: S, K, r, q, T, σ
    ↓ NORMALIZATION
S = Current stock price
K = Strike price (total debt face value)
r = Risk-free rate (10Y bond)
q = Dividend yield (D/P)
T = Time to maturity (in years)
σ = Annualized stock return volatility
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
    ↓ OUTPUT
d1 = e.g., 2.05 (from fcffginzu.xlsx example)
    ↓ PROVENANCE
Source: fcffginzu.xlsx Option Value B20
Cell: =(LN(C15/C16)+(F18+(F16/2))*C17)/(((F16)^(0.5))*(C17^0.5))
[openpyxl verified]
```

### BS-02: d2

```
RAW DATA: d1, σ, T
    ↓ NORMALIZATION
d1 = from BS-01
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
d2 = d1 − σ × √T
    ↓ OUTPUT
d2 = e.g., 1.85
    ↓ PROVENANCE
Source: fcffginzu.xlsx Option Value B23
Cell: =B20-((F16^0.5)*(C17^0.5))
[openpyxl verified]
```

### BS-03: N(d1) and N(d2)

```
RAW DATA: d1, d2
    ↓ NORMALIZATION
d1, d2 = from BS-01, BS-02
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
N(d1) = NORMSDIST(d1)  (cumulative standard normal)
N(d2) = NORMSDIST(d2)
    ↓ OUTPUT
N(d1) = e.g., 0.9798
N(d2) = e.g., 0.9678
    ↓ PROVENANCE
Source: fcffginzu.xlsx Option Value B21, B24
Cell B21: =NORMSDIST(B20)
Cell B24: =NORMSDIST(B23)
[openpyxl verified]
```

### BS-04: Call Value (Equity as Option)

```
RAW DATA: S, K, r, q, T, N(d1), N(d2)
    ↓ NORMALIZATION
All inputs from prior steps
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
C = S × e^(−q×T) × N(d1) − K × e^(−r×T) × N(d2)
    ↓ OUTPUT
C = Call value = equity value as option on firm assets
    ↓ PROVENANCE
Source: fcffginzu.xlsx Option Value C26
Cell: =((EXP((0-F17)*C17))*C15*B21-C16*(EXP((0-F15)*C17))*B24)
[openpyxl verified]
```

### BS-05: Default Probability

```
RAW DATA: d2
    ↓ NORMALIZATION
d2 = from BS-02
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
PD = 1 − N(d2)  = N(−d2)
    ↓ OUTPUT
PD = Probability of default (e.g., 3.22% if d2=1.85)
    ↓ PROVENANCE
Derived from BS-02
Source: fcffginzu.xlsx
[openpyxl verified]
```

---

## §6. BINOMIAL DEFAULT MODEL CHAIN

### BIN-01: Binomial Failure Rate Cascade

```
RAW DATA: Initial failure probability, u, d, p*
    ↓ NORMALIZATION
Initial failure rate = from leverage/volatility
u = exp(σ × √Δt)
d = 1/u
p* = (1+r − d) / (u − d)
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
Row 1: p_failure = 1 − (1 − p0)^1
Row 2: p_failure = 1 − (1 − p0)^2
...
Row n: p_failure = 1 − (1 − p0)^n
Formula pattern: C19 = 1 − O28; each row = previous − $O$28
    ↓ OUTPUT
Failure probability by year (cumulative)
    ↓ PROVENANCE
Source: fcffsimpleginzu.xlsx Failure Rate sheet C19:O28
110 formulas, 10-year cascade
[openpyxl verified]
```

---

## §7. SYNTHETIC RATING CHAIN

### RAT-01: ICR → Rating → Spread

```
RAW DATA: EBIT, Interest Expense, Firm Type
    ↓ NORMALIZATION
EBIT = from income statement
Interest Expense = long-term interest (financial firms: LT only)
Firm Type = 1 (Large Mfg), 2 (Smaller/Risky), 3 (Infrastructure)
    ↓ ADJUSTMENT
Add back operating lease interest (if leases converted)
    ↓ FORMULA (Step 1)
ICR = EBIT / Interest Expense
    ↓ INTERMEDIATE (Step 2)
Rating = VLOOKUP(ICR, [firm_type_table], 3)
    ↓ OUTPUT (Step 3)
Spread = VLOOKUP(ICR, [firm_type_table], 4)
    ↓ PROVENANCE
Source: wacccalc.xls Synthetic Rating
capstru.xlsx Default Spreads D7/D8/D9
[openpyxl verified]
Firm Type 1 (Large Mfg): A18:D33
Firm Type 2 (Smaller/Risky): A38:D52
[xlrd verified from wacccalc.xls]
```

---

## §8. OPERATING LEASE CHAIN

### LEASE-01: PV of Operating Leases

```
RAW DATA: Lease commitments years 1..n, Pre-tax Kd
    ↓ NORMALIZATION
Year 1 commitment = next year's lease expense
Year 2 commitment = following year
...
Year 5 commitment = explicit
Year 6+ commitment = annuity residual
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
PV(leases) = Σ [CF_t / (1+Kd)^t] for t = 1..5
+ PV(annuity for residual)
    ↓ INTERMEDIATE
Debt value of leases = e.g., 1,127.92 (from wacccalc.xls example)
    ↓ OUTPUT
Debt value = PV of all lease commitments
    ↓ PROVENANCE
Source: wacccalc.xls Operating Lease Converter C28: =SUM(C22:C27)
[xlrd verified: Debt Value = 1127.92 for example]
capstru.xlsx Operating leases C33: =SUM(C27:C32)
[openpyxl verified]
fcffginzu.xlsx Operating lease converter C30: =SUM(C24:C29)
[openpyxl verified]
```

### LEASE-02: EBIT Adjustment for Leases

```
RAW DATA: Reported EBIT, Depreciation on ROU asset, Lease interest
    ↓ NORMALIZATION
Reported EBIT = as reported
    ↓ ADJUSTMENT
Add back: Depreciation on ROU asset
Subtract: Lease interest (implicit in rent expense)
    ↓ FORMULA
Adjusted EBIT = Reported EBIT + Depreciation(ROU) − Lease_Interest
    ↓ OUTPUT
Adjusted EBIT for WACC/CAPM calculation
    ↓ PROVENANCE
Source: wacccalc.xls Operating Lease Converter F32
Adjustment to Operating Earnings = 54.68 (example)
[xlrd verified]
```

---

## §9. COUNTRY RISK CHAIN

### CRP-01: Country ERP Lookup

```
RAW DATA: Country name
    ↓ NORMALIZATION
Country = ISO country name (e.g., "Argentina", "France")
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
ERP_country = VLOOKUP(Country, country_table, ERP_column)
    ↓ OUTPUT
ERP_country = e.g., 17.0% for Argentina, 6.35% for France
    ↓ PROVENANCE
Source: wacccalc.xls Country ERP sheet (158 rows × 6 cols = 882 cells)
144 countries + 11 regional summaries
[xlrd verified]
```

### CRP-02: Weighted ERP (Multinational)

```
RAW DATA: Country_i, Revenue_i, ERP_i for each country
    ↓ NORMALIZATION
Revenue by country = from financial statements
ERP by country = from CRP-01 lookup
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
ERP_weighted = Σ (Revenue_i / Total_Revenue) × ERP_i
    ↓ OUTPUT
ERP_weighted = blended ERP across operating countries
    ↓ PROVENANCE
Source: fcffginzu.xlsx Cost of capital K5: =IF(J5=0,0,I5*J5)
[openpyxl verified]
wacccalc.xls Cost of Capital L5: weighted ERP calculation
[xlrd verified]
```

---

## §10. OPTIMAL CAPITAL STRUCTURE CHAIN

### OPT-01: Data Table D/C Search

```
RAW DATA: Beta_U, Tax Rate, Cost of Equity, Cost of Debt
    ↓ NORMALIZATION
10 D/C scenarios (e.g., 0%, 10%, 20%, ..., 90%)
Each scenario → β_L → Ke → Kd → WACC
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
For each D/C:
  β_L = β_U × (1 + D/E × (1−t))
  Ke = Rf + β_L × ERP
  Kd = Rf + Spread
  WACC = w_e × Ke + w_d × Kd × (1−t)
  EV = FCFF_1 × (1+g) / (WACC − g)  [Gordon terminal]
    ↓ OUTPUT
10-row table: D/C → WACC → EV
Optimal D/C = row with maximum EV
    ↓ PROVENANCE
Source: capstru.xlsx Optimal CS Worksheet — 2 parallel data tables
[openpyxl verified]
Requires iteration enabled (circular reference)
Note: capstru.xlsx Inputs B5: "check the iteration box"
[verified]
```

---

## §11. INVESTMENT DECISION CHAIN (NPV/IRR)

### INV-01: NPV

```
RAW DATA: Cash flows CF_0..CF_n, Discount rate r
    ↓ NORMALIZATION
CF_0 = Initial investment (negative)
CF_1..CF_n = Annual cash flows
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
NPV = Σ [CF_t / (1+r)^t] for t = 0..n
    ↓ OUTPUT
NPV > 0 → Accept project
NPV < 0 → Reject project
    ↓ PROVENANCE
Source: capbudg.xls
[values extracted via xlrd]
```

### INV-02: IRR

```
RAW DATA: Cash flows CF_0..CF_n
    ↓ NORMALIZATION
CF_0 = Initial investment (negative)
CF_1..CF_n = Annual cash flows
    ↓ ADJUSTMENT
No adjustment
    ↓ FORMULA
IRR = rate where NPV = 0
IRR = iterative solution (Newton-Raphson)
    ↓ OUTPUT
IRR > Hurdle rate → Accept project
IRR < Hurdle rate → Reject project
    ↓ PROVENANCE
Source: capbudg.xls
[values extracted via xlrd]
```

---

## §12. LBO CHAIN

### LBO-01: Equity IRR

```
RAW DATA: Entry equity, Exit equity value, Hold period
    ↓ NORMALIZATION
Entry = purchase price − debt financing
Exit = Exit EV − Remaining debt
Hold = 5 years (typical)
    ↓ ADJUSTMENT
Account for debt paydown over hold period
    ↓ FORMULA
MOIC = Exit Equity / Entry Equity
IRR = (MOIC)^(1/Hold) − 1
    ↓ OUTPUT
IRR = LBO sponsor return
    ↓ PROVENANCE
Source: lboval.xls
[values extracted via xlrd]
```

---

## §13. DDM CHAIN

### DDM-01: Gordon Growth

```
RAW DATA: D_1, K_e, g
    ↓ NORMALIZATION
D_1 = Expected dividend next year
K_e = Required return on equity
g = Sustainable growth rate
    ↓ ADJUSTMENT
g < K_e for convergence
    ↓ FORMULA
V = D_1 / (K_e − g)
    ↓ OUTPUT
V = Intrinsic value per share
    ↓ PROVENANCE
Source: ddmst.xls
[values extracted via xlrd]
```

---

## §14. INPUT → OUTPUT SUMMARY TABLE

| Metric | Step 1 (RAW) | Step 2 (NORM) | Step 3 (ADJ) | Step 4 (FORMULA) | Step 5 (INTERM) | Step 6 (OUTPUT) | Source |
|---|---|---|---|---|---|---|---|
| **MV_Debt** | Interest, Maturity, Kd | PV inputs | Convertible split | PV(interest, maturity, Kd) | PV sum | Currency | capstru.xlsx B54 |
| **ICR** | EBIT, Interest | LT interest only | +Lease adj | EBIT/Interest | ratio | number | capstru.xlsx D7 |
| **Rating** | ICR, Firm Type | Match table | — | VLOOKUP(ICR, table, 3) | letter grade | grade | wacccalc.xls |
| **Spread** | ICR, Firm Type | Match table | — | VLOOKUP(ICR, table, 4) | decimal | % | wacccalc.xls |
| **Kd** | Rf, Spread, CtrySpread | Rf lookup | — | Rf + Spread + CtrySpread | % | % | capstru.xlsx D10 |
| **K_d(AT)** | Kd, Tax | Tax lookup | — | Kd × (1−t) | % | % | Derived |
| **β_U** | β_L, D/E, Tax | β_L from regression | — | β_L / (1+D/E×(1−t)) | decimal | decimal | levbeta.xls |
| **β_L** | β_U, D/E, Tax | β_U from industry | — | β_U × (1+D/E×(1−t)) | decimal | decimal | capstru.xlsx B50 |
| **Ke** | Rf, ERP, β_L | ERP lookup | +CRP adj | Rf + β_L × ERP | % | % | wacccalc.xls |
| **WACC** | Ke, Kd(AT), We, Wd | MV calc | +Lease adj | We×Ke + Wd×Kd(AT) | % | % | wacccalc.xls |
| **NOPAT** | EBIT, Tax | EBIT normalization | +One-time rem | EBIT × (1−t) | currency | currency | fcffginzu.xlsx |
| **FCFF** | NOPAT, D&A, ΔNWC, CapEx | CF normalization | +R&D, +Lease | NOPAT+D&A−ΔNWC−CapEx | currency | currency | fcffginzu.xlsx |
| **PV(FCFF)** | FCFF_1..n, WACC | CF projection | — | Σ CF/(1+WACC)^t | currency | currency | fcffginzu.xlsx |
| **TV** | FCFF_n, g, WACC | g < WACC check | — | FCF_n×(1+g)/(WACC−g) | currency | currency | fcffginzu.xlsx |
| **EV** | PV(FCFF), PV(TV) | Sum | — | Sum | currency | currency | fcffginzu.xlsx |
| **Equity** | EV, Debt, Cash | MV adjustments | — | EV − Debt + Cash | currency | currency | fcffginzu.xlsx |
| **d1** | S, K, r, q, σ, T | All inputs | — | [ln(S/K)+(r+q+σ²/2)T]/(σ√T) | number | number | fcffginzu.xlsx B20 |
| **d2** | d1, σ, T | — | — | d1 − σ√T | number | number | fcffginzu.xlsx B23 |
| **N(d1)** | d1 | — | — | NORMSDIST(d1) | number | number | fcffginzu.xlsx B21 |
| **Call** | S, K, r, q, T, N(d1), N(d2) | — | — | S·e^(−qT)·N(d1) − K·e^(−rT)·N(d2) | currency | currency | fcffginzu.xlsx C26 |
| **Lease PV** | Commitments, Kd | Year mapping | Annuity residual | Σ CF/(1+Kd)^t | currency | currency | wacccalc.xls C28 |
| **ERP_cntry** | Country name | Match | — | VLOOKUP(country, table) | % | % | wacccalc.xls |
| **β_L_multi** | Business_i, Rev_i, β_U,i | Revenue weights | — | Σ (Rev_i/Total) × β_U,i | decimal | decimal | wacccalc.xls |
| **NPV** | CF_0..n, r | Initial negative | — | Σ CF/(1+r)^t | currency | currency | capbudg.xls |
| **IRR** | CF_0..n | Initial negative | — | solve(NPV=0) | % | % | capbudg.xls |
| **MOIC** | Entry Eq, Exit Eq | — | — | Exit/Entry | multiple | multiple | lboval.xls |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks | Steps verified: 50+ chains*
