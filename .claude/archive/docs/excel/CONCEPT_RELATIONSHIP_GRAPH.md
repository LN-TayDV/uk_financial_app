# Concept Relationship Graph — Damodaran Excel → Calculation Dependencies

> **Source:** Damodaran Excel (41 files, fully read, 5575+ cell extractions)
> **Purpose:** Map calculation chains, dependencies, and data flows across all financial concepts
> **Updated:** 2026-10-03 (complete re-extraction from all 41 files)

---

## 1. CALCULATION CHAIN OVERVIEW

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    PRIMARY INPUTS (from Market / User)                    │
│                                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │ Rf          │  │ β_U         │  │ ERP         │  │ D/E Ratio   │  │
│  │ (Risk-Free) │  │ (Industry)  │  │ (Country)   │  │ (Company)   │  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  │
│         │                │                │                │           │
│         └────────────────┴────────┬───────┴────────────────┘           │
│                                   │                                      │
│                    ┌──────────────▼──────────────┐                      │
│                    │  COST OF EQUITY (Ke)        │                      │
│                    │  Ke = Rf + β_L × ERP       │                      │
│                    └──────────────┬──────────────┘                      │
│                                   │                                      │
│         ┌─────────────────────────┼─────────────────────────┐         │
│         │                         │                         │         │
│         ▼                         ▼                         ▼         │
│  ┌─────────────┐          ┌─────────────┐          ┌─────────────┐  │
│  │ ICR         │          │ Bond Rating │          │ Synthetic   │  │
│  │ (EBIT/Int)  │─────────▶│ (Lookup)    │─────────▶│ Rating      │  │
│  └─────────────┘          └─────────────┘          └──────┬──────┘  │
│                                                          │           │
│  ┌───────────────────────────────────────────────────────┘           │
│  │                                                                       │
│  ▼                                                                       │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐   │
│  │ Default Spread  │     │ Cost of Debt    │     │ Country Risk   │   │
│  │ (from Rating)   │     │ Kd = Rf + CSP  │     │ Add-on ERP     │   │
│  └────────┬────────┘     └────────┬────────┘     └─────────────────┘   │
│           │                      │                                     │
│           └──────────────────────┼─────────────────────────────────┐   │
│                                  │                                     │   │
│                    ┌─────────────▼─────────────┐                      │   │
│                    │  WACC                     │                      │   │
│                    │  WACC = W_e×Ke           │                      │   │
│                    │       + W_d×Kd×(1-t)     │                      │   │
│                    └─────────────┬─────────────┘                      │   │
│                                  │                                     │   │
│    ┌────────────────────────────┼────────────────────────────┐       │   │
│    │                            │                            │       │   │
│    ▼                            ▼                            ▼       │   │
│ ┌──────────────┐      ┌──────────────┐      ┌──────────────────┐   │   │
│ │ DCF/FCFF     │      │ EVA          │      │ Capital Budgeting│   │   │
│ │ Valuation    │      │ NOPAT-WACC×IC│      │ NPV/IRR          │   │   │
│ └──────────────┘      └──────────────┘      └──────────────────┘   │   │
│    │                            │                            │       │   │
│    │         ┌──────────────────┘                            │       │   │
│    │         │                                               │       │   │
│    │         ▼                                               │       │   │
│    │  ┌──────────────────────────────────────────────────┐  │       │   │
│    │  │  OPTION VALUE (Black-Scholes)                     │  │       │   │
│    │  │  Expand · Delay · Abandon · Equity as Option     │  │       │   │
│    │  └──────────────────────────────────────────────────┘  │       │   │
│    │                                                        │       │   │
│    └────────────────────────────────────────────────────────┘       │   │
│         │                                                             │   │
│         ▼                                                             │   │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │  AGGREGATE VALUE = DCF Value + Option Value                  │    │
│  │  Or: Equity Value = max(DCF Equity, Option Value on Assets)    │    │
│  └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. FORMULA CHAIN MAPS

### 2.1 WACC Calculation Chain

```
INPUTS (Level 0)
├── Rf (Risk-Free Rate)
│   └── Source: Macro data, Treasury yields, Damodaran ERP table (Jan 2026)
├── ERP (Equity Risk Premium)
│   ├── Mature market ERP: 4.23% (January 2026)
│   ├── Country ERP: ERP_mature + Country_Premium
│   └── Country_Premium = Default_Spread × (β_U / 0.55)
├── β_U (Unlevered Beta)
│   ├── Source: Industry beta tables (96 industries, Damodaran Jan 2026)
│   └── For specific company: estimated from regression or comparable
├── D/E (Debt-to-Equity)
│   └── Source: Company financial statements (market value)
├── t (Marginal Tax Rate)
│   └── Source: Tax schedule, company financials
└── ICR (Interest Coverage Ratio)
    ├── ICR = EBIT / Interest_Expense
    └── Source: Company P&L

LEVEL 1 CALCULATIONS
├── β_L (Levered Beta)
│   ├── Formula: β_L = β_U × (1 + D/E × (1-t))
│   └── Cell: fcffginzu "Levered Beta" = "Unlevered Beta" × (1 + D/E × (1-t))
│
├── Synthetic Rating
│   ├── Input: ICR (Interest Coverage Ratio = EBIT / Interest)
│   ├── Lookup Table (3 variants):
│   │   ├── Large/Medium Firms: 13 bands from ICR=8.5+ (Aaa) to ICR<0.2 (C)
│   │   ├── Smaller/High-Risk Firms: Different thresholds (lower ICR → lower rating)
│   │   └── Financial Service Firms: Separate table for banks/insurance
│   ├── Output: Moody's rating + S&P equivalent + Default Spread
│   └── Cell: ratings.xls row-by-row lookup based on ICR range
│
├── Ke (Cost of Equity)
│   ├── Formula: Ke = Rf + β_L × ERP
│   └── Full: Ke = Rf + β_U × (1 + D/E × (1-t)) × ERP
│
├── Kd (Pre-Tax Cost of Debt)
│   ├── Formula: Kd = Rf + Default_Spread + Country_Spread
│   └── Default_Spread from Synthetic Rating lookup table
│
└── Country ERP Adjustment
    ├── Formula: ERP_company = ERP_mature + Country_Premium
    └── Country_Premium = σ_country × (β_U / 0.55)

LEVEL 2 CALCULATIONS
├── WACC (Weighted Average Cost of Capital)
│   ├── We = MV_E / Total_Capital
│   ├── Wd = MV_D / Total_Capital
│   ├── WACC = We × Ke + Wd × Kd × (1-t)
│   └── Cell: wacccalc "WACC" = weights × costs
│
└── Interest Coverage Check
    └── ICR_check = EBIT / Interest (validates against rating)

OUTPUTS
├── WACC → Used in DCF terminal value: TV = FCFF / (WACC - g)
├── WACC → Used in EVA: EVA = NOPAT - WACC × Capital
├── Ke → Used in FCFE discount rate
└── Ke → Used in P/E multiples: P/E = (ROE - g) / (Ke - g)
```

### 2.2 FCFF Valuation Chain

```
INPUTS (Level 0)
├── Revenue
│   └── Source: Company financial statements, analyst estimates
├── Operating Margin (EBIT/Revenue)
│   └── Source: Historical data, normalized to industry average
├── Tax Rate
│   └── Source: Marginal tax rate (not effective rate)
├── D&A (Depreciation & Amortization)
│   └── Source: Cash flow statement
├── CapEx (Capital Expenditures)
│   └── Source: Cash flow statement / investing activities
├── ΔWC (Change in Working Capital)
│   ├── Formula: WC = Current_Operating_Assets - Current_Operating_Liabilities
│   └── ΔWC = WC_t - WC_{t-1}
├── WACC
│   └── From WACC calculation chain above
└── g (Growth Rate)
    ├── High growth period: analyst estimate or ROC × Reinvestment
    └── Stable growth period: g < WACC, typically 2-4%

LEVEL 1 CALCULATIONS
├── EBIT = Revenue × Operating_Margin
│   └── Cell: fcffst "EBIT" = Revenue × EBIT%
│
├── NOPAT = EBIT × (1 - Tax_Rate)
│   └── Cell: fcffst "NOPAT" = EBIT × (1-t)
│
├── FCFF = NOPAT + D&A - CapEx - ΔWC
│   ├── Formula: FCFF = EBIT(1-t) + D&A - CapEx - ΔWC
│   ├── Cell: fcffst "Cash Flow" = NOPAT + D&A - CapEx - ΔWC
│   └── Alternative: FCFF = FCFE + Interest(1-t) + Net_Borrowing
│
└── Reinvestment = IC × (g / ROC)
    ├── ROC = NOPAT / Invested_Capital
    └── Reinvestment = IC × Reinvestment_Rate

LEVEL 2 CALCULATIONS
├── PV of FCFF = Σ(FCFF_t / (1+WACC)^t) for t = 1 to N
│   └── Cell: fcffst "PV" = FCFF / (1+WACC)^t
│
├── Terminal Value (Gordon Growth)
│   ├── Formula: TV = FCFF_{N+1} / (WACC - g)
│   ├── Constraint: WACC > g (required for finite TV)
│   ├── Cell: fcffst "Terminal Value" = FCFF_terminal / (WACC - g)
│   └── TV = EBITDA_N × Exit_Multiple (Exit Multiple alternative)
│
└── PV of Terminal Value = TV / (1+WACC)^N
    └── Cell: fcffst "PV(TV)" = TV / (1+WACC)^N

OUTPUTS
├── Enterprise Value = Σ PV(FCFF) + PV(TV)
│   └── Cell: fcffst "Enterprise Value" = Sum of all PVs
│
├── Equity Value = EV - Net Debt
│   ├── Net Debt = Total Debt - Cash - Short-term Investments
│   └── Cell: fcffst "Equity Value" = EV - Net Debt
│
└── Value per Share = Equity Value / Shares Outstanding
    └── Cell: fcffst "Value per Share" = Equity / Shares
```

### 2.3 EVA Calculation Chain

```
INPUTS (Level 0)
├── NOPAT (Net Operating Profit After Tax)
│   └── NOPAT = EBIT × (1 - Tax_Rate)
├── WACC
│   └── From WACC calculation chain
├── Capital Invested (IC)
│   ├── IC = Debt + Equity (book value or market value)
│   └── Source: Balance sheet
└── g (Growth Rate for terminal value)

LEVEL 1 CALCULATIONS
├── Capital Spread = ROC - WACC
│   ├── ROC = NOPAT / Capital_Invested
│   └── Spread > 0 → Value creation
│
└── EVA = NOPAT - WACC × Capital_Invested
    ├── Formula: EVA = IC × (ROC - WACC)
    ├── Positive EVA → Company creates value
    ├── Negative EVA → Company destroys value
    └── Cell: evavaln "EVA" = NOPAT - WACC × IC

LEVEL 2 CALCULATIONS
├── PV of EVA = Σ(EVA_t / (1+WACC)^t)
│   └── Sum of discounted EVA over forecast period
│
└── Terminal EVA = EVA_last × (1+g) / (WACC-g)
    └── For continuing value after forecast period

OUTPUTS
├── Market Value Added = Σ PV(EVA) / Current IC
│   └── MVA > 0 → Trading at premium to book
│
└── Firm Value = Capital_Invested + Σ PV(EVA) + PV(Terminal EVA)
    └── Should reconcile with DCF valuation
```

### 2.4 Option Pricing Chain (Black-Scholes)

```
INPUTS (Level 0)
├── S (Current Stock/Asset Value)
│   └── For real options: PV of future cash flows
├── X (Strike/Exercise Price)
│   └── For expansion: cost to expand
│   └── For delay: cost of project
│   └── For abandon: salvage value received
├── T (Time to Expiration)
│   └── Years until decision must be made
├── σ (Volatility)
│   ├── Annual standard deviation of returns
│   ├── For equity options: historical or implied volatility
│   └── For real options: project volatility (estimated from comparable)
└── r (Risk-Free Rate)
    └── Treasury yield matching option duration

CALCULATIONS
├── d1 = [ln(S/X) + (r + σ²/2) × T] / (σ × √T)
│   └── Cell: equity.xls "d1" calculation
│
├── d2 = d1 - σ × √T
│   └── Cell: equity.xls "d2" calculation
│
├── N(d1), N(d2) = Cumulative normal distribution
│   └── From standard normal table
│
└── Call Value = S × N(d1) - X × e^(-rT) × N(d2)
    ├── For real options: value of expansion/delay
    ├── Cell: expand.xls "Option Value" = BS formula
    └── For dividend-paying: adjust with continuous dividend yield q

VARIANTS
├── Put Value = X × e^(-rT) × N(-d2) - S × N(-d1)
│   └── For abandonment: value = max(Salvage - Continuation, 0)
│
├── Call with Dividends = S × e^(-qT) × N(d1) - X × e^(-rT) × N(d2)
│   └── For delay option: q = Annual_CF / PV_Project
│
└── Warrant Dilution Adjustment
    ├── Dilution factor = n_shares / (n_shares + n_warrants × (1 - X/S))
    ├── Adjusted S = S × dilution_factor
    └── Value warrants with adjusted stock price

OUTPUTS
├── Option Value → Add to DCF for total firm value
├── Dilution effect → Adjust warrant value
└── Exercise probability = N(d2) → Probability option expires in-the-money
```

### 2.5 Beta Unlevering/Relevering Chain

```
INPUTS (Level 0)
├── Current Levered Beta (β_L)
│   └── Source: Historical regression, comparable companies
├── Current D/E (Debt-to-Equity)
│   └── Source: Company capital structure
├── Tax Rate (Marginal)
│   └── Source: Tax schedule
├── Target D/E (for relevering)
│   └── Source: Industry median, optimal structure analysis
└── Target Beta (for unlevering)
    └── Source: Comparable company analysis

CALCULATIONS
├── UNLEVERING: β_U = β_L / (1 + D/E × (1-t))
│   ├── Removes effect of current leverage
│   ├── Cell: levbeta "Unlevered Beta" = β_L / (1 + D/E × (1-t))
│   └── Preserves business risk component
│
├── RELEVERING: β_L_new = β_U × (1 + D/E_new × (1-t))
│   ├── Adds target leverage effect
│   ├── Cell: levbeta "Relevered Beta" = β_U × (1 + D/E_new × (1-t))
│   └── Preserves unlevered beta (business risk)
│
└── Industry Adjustment
    ├── Use industry β_U as starting point
    ├── Adjust for company-specific factors
    └── Result = Adjusted β_U → relever at company D/E
```

### 2.6 Capital Structure Optimization Chain

```
INPUTS (Level 0)
├── EBIT (Earnings Before Interest & Tax)
│   └── Source: Company projections
├── β_U (Unlevered Beta)
│   └── From industry or company analysis
├── Rf (Risk-Free Rate)
│   └── From market data
├── ERP (Equity Risk Premium)
│   └── From Damodaran tables
├── Tax Rate
│   └── From tax schedule
└── MV_E (Current Market Value of Equity)
    └── From market data

CALCULATIONS (iterated over D/C from 0% to 90%)
├── D = D/C × (D + E) → Dollar Debt
│   └── Cell: capstru "Debt Amount" = % × Total
│
├── Interest = D × Kd
│   ├── Kd = Rf + Default_Spread(from rating)
│   └── Cell: capstru "Interest" = Debt × Kd
│
├── ICR = EBIT / Interest
│   └── Cell: capstru "Interest Coverage" = EBIT / Interest
│
├── Rating = Lookup(ICR) → Default Spread
│   └── Cell: capstru "Rating" = VLOOKUP(ICR, rating_table)
│
├── Ke = Rf + β_L × ERP
│   ├── β_L = β_U × (1 + D/E × (1-t))
│   └── Cell: capstru "Cost of Equity" = Rf + β_L × ERP
│
├── WACC = We × Ke + Wd × Kd × (1-t)
│   └── Cell: capstru "WACC" = weights × costs
│
└── Firm Value = EBIT × (1-t) / WACC
    └── Cell: capstru "Firm Value" = EBIT(1-t) / WACC

OUTPUT
├── Optimal D/C = D/C with highest Firm Value (lowest WACC)
├── Optimal WACC → Used in valuation
└── Optimal D/E → Target capital structure
```

---

## 3. CROSS-FILE DEPENDENCIES

### 3.1 File → File Dependencies

```
┌────────────────────────────────────────────────────────────────────────┐
│                     DAMODARAN FILE DEPENDENCY MAP                      │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  wacccalc.xls ──────────┬──▶ levered beta, WACC                       │
│  levbeta.xls ──────────┼──▶ unlevered/relevered beta                  │
│  ratings.xls ───────────┼──▶ synthetic rating from ICR                 │
│       │                 │                                              │
│       │                 └──▶ default spreads ──▶ Kd calculation         │
│       │                                                                 │
│       ▼                                                                 │
│  ┌─────────────┐                                                        │
│  │ fcffst.xls  │◀── uses WACC from wacccalc                           │
│  │ fcff2st.xls │◀── uses WACC, stage 2 growth                         │
│  │ fcff3st.xls │◀── uses WACC, stage 3 growth                         │
│  │ fcffgen.xls │◀── uses WACC, customizable stages                   │
│  │ fcffneg.xls │◀── uses WACC, negative FCFF handling                 │
│  └─────────────┘                                                        │
│       │                                                                 │
│       ├──▶ eva/evavaln.xls ────▶ EVA from WACC × Capital              │
│       │                                                                 │
│       ├──▶ fcfest.xls ─────────▶ FCFE (equity cash flow)              │
│       │        │                                                        │
│       │        └──▶ fcfe2st.xls, fcfe3st.xls, fcfeginzu.xls          │
│       │                                                                 │
│       └──▶ ddmst.xls ─────────▶ DDM (dividend discount)               │
│                │                                                        │
│                └──▶ ddm2st.xls, ddm3st.xls                            │
│                                                                         │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  R&D/LEASE ADJUSTMENTS (fcffginzu.xlsx)                                │
│  ┌────────────────┐                                                    │
│  │ R&D Converter  │◀── uses industry amortization periods             │
│  │ (fcffginzu)    │──▶ adjusts EBIT, Debt, Capital                    │
│  └────────────────┘                                                    │
│       │                                                                 │
│       ▼                                                                 │
│  ┌────────────────┐                                                    │
│  │ Lease Converter│◀── uses Kd for PV of commitments                 │
│  │ (fcffginzu)    │──▶ converts operating leases to debt              │
│  └────────────────┘                                                    │
│       │                                                                 │
│       └──▶ adjusted WACC, adjusted FCFF ──▶ Valuation                 │
│                                                                         │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  OPTION PRICING FILES                                                  │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐          │
│  │expand.xls │  │delay.xls  │  │abandon.xls│  │flexval.xls│          │
│  │(expand)   │  │(delay)    │  │(abandon)  │  │(flex)     │          │
│  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘          │
│        │              │              │              │                   │
│        └──────────────┴──────────────┴──────────────┘                   │
│                              │                                          │
│                              ▼                                          │
│                     ┌────────────────┐                                  │
│                     │ Black-Scholes  │                                  │
│                     │ Parameters     │                                  │
│                     │ S, X, T, σ, r │                                  │
│                     └────────────────┘                                  │
│                              │                                          │
│                              ▼                                          │
│                     ┌────────────────┐                                  │
│                     │ equity.xls    │◀── equity as call option         │
│                     │ natres.xls    │◀── natural resource option       │
│                     │ project.xls   │◀── project as option            │
│                     └────────────────┘                                  │
│                                                                         │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  M&A / LBO                                                             │
│  ┌───────────┐  ┌───────────────────┐                                 │
│  │lboval.xls │  │synergyvaluation.xls│                                │
│  │(LBO)      │  │(Synergy)          │                                │
│  └─────┬─────┘  └─────────┬─────────┘                                 │
│        │                   │                                           │
│        │     ┌─────────────┘                                           │
│        │     │                                                         │
│        ▼     ▼                                                         │
│  ┌─────────────────────┐                                               │
│  │ Multiple Analysis    │◀── uses entry/exit multiples                  │
│  │ (from firmmult.xls) │                                               │
│  └─────────────────────┘                                               │
│                                                                         │
└────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Cell-Level Dependencies (fcffginzu.xlsx Model Sheet)

```
┌─────────────────────────────────────────────────────────────────────────┐
│             fcffginzu.xlsx — "Model" Sheet Dependency Chain             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  INPUT SECTION                                                          │
│  ├── B8: Company name                                                   │
│  ├── B12: Beta (levered) ──────────────────────────────────────────┐   │
│  ├── B13: Rf (Risk-free rate) ───────────────────────────────────┐ │   │
│  ├── B14: ERP (Equity risk premium) ───────────────────────────┐ │ │   │
│  └── B15: Country risk premium ────────────────────────────────┐ │ │ │   │
│                                                                    │ │ │   │
│  LEVERED BETA CALCULATION                                          │ │ │   │
│  ├── C18: D/E (Debt/Equity) ◀── B12 / (1 + B14)                │ │ │   │
│  ├── C19: Tax rate ────────────────────────────────────────────────│─┼─┤ │   │
│  ├── C20: Unlevered beta = β_L / (1 + D/E × (1-t)) ◀────────── B12, C18, C19   │
│  └── C21: Relevered beta = β_U × (1 + D/E × (1-t)) ◀────────── C20, C18, C19  │
│                                                                          │
│  COST OF CAPITAL                                                        │
│  ├── C22: Ke = Rf + β_L × (ERP + Country premium) ◀──────────── B13, C21, B14, B15  │
│  ├── C23: Pre-tax Kd = Rf + Default spread ◀────────────────── B13, rating lookup  │
│  ├── C24: After-tax Kd = Kd × (1-t) ◀────────────────────────── C23, C19        │
│  └── C25: WACC = We × Ke + Wd × Kd × (1-t) ◀───────────────── We, C22, Wd, C24  │
│                                                                          │
│  FCFF CALCULATION                                                       │
│  ├── C30: Revenue                                                       │
│  ├── C31: EBIT = Revenue × EBIT% ◀──────────────────────────────── C30, EBIT%    │
│  ├── C32: NOPAT = EBIT × (1-t) ◀──────────────────────────────── C31, C19        │
│  ├── C33: D&A (depreciation)                                           │
│  ├── C34: CapEx                                                        │
│  ├── C35: ΔWC (change in working capital)                              │
│  ├── C36: FCFF = NOPAT + D&A - CapEx - ΔWC ◀──────────────────── C32, C33, C34, C35  │
│  └── C37: FCFF growth rate                                              │
│                                                                          │
│  TERMINAL VALUE                                                         │
│  ├── C38: Terminal FCFF = FCFF × (1 + g) ◀────────────────────── C36, g           │
│  ├── C39: Stable growth rate (g)                                       │
│  ├── C40: WACC (stable)                                                │
│  └── C41: TV = Terminal FCFF / (WACC - g) ◀────────────────────── C38, C39, C40  │
│     ⚠️ CONSTRAINT: WACC > g                                             │
│                                                                          │
│  PV CALCULATIONS                                                        │
│  ├── C42: PV(FCFF_1) = FCFF_1 / (1+WACC)¹ ◀──────────────────── C36, C25        │
│  ├── C43: PV(FCFF_2) = FCFF_2 / (1+WACC)² ◀──────────────────── C36, C25        │
│  └── ... (up to year N)                                                │
│                                                                          │
│  ENTERPRISE VALUE                                                       │
│  ├── C50: Σ PV(FCFF) ◀────────────────────────────────────────── Sum of C42:C49   │
│  ├── C51: PV(TV) = TV / (1+WACC)^N ◀──────────────────────────── C41, C25, N    │
│  └── C52: Enterprise Value = ΣPV + PV(TV) ◀───────────────────── C50, C51        │
│                                                                          │
│  EQUITY VALUE                                                           │
│  ├── C53: Less: Net Debt = Debt - Cash ◀────────────────────────── Balance sheet  │
│  └── C54: Equity Value = EV - Net Debt ◀───────────────────────── C52, C53       │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 4. REFERENCE DATA TABLES

### 4.1 Country ERP Table (228 Countries, January 2026)

```
┌─────────────────────────────────────────────────────────────────────────┐
│             Damodaran Country ERP — Structure                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Source: pages.stern.nyu.edu/adamodar (January 2026)                    │
│                                                                          │
│  COLUMNS:                                                               │
│  ├── Country Name                                                        │
│  ├── Moody's Rating                                                     │
│  ├── Default Spread (CDS or bond yield spread)                           │
│  ├── Adjusted Default Spread (capped/floored)                            │
│  ├── Country Risk Premium = Spread × (β_U / 0.55)                       │
│  ├── ERP = 4.23% (mature) + Country Risk Premium                        │
│  └── Currency                                                           │
│                                                                          │
│  SPECIAL NOTES:                                                         │
│  ├── Mature Market Base = 4.23% (US, UK, Germany, Japan, etc.)          │
│  ├── Emerging Markets: ERP = 4.23% + Country Premium                   │
│  ├── Frontier Markets: Higher premiums, limited data                     │
│  └── Updated: January 2026 (Annual update)                              │
│                                                                          │
│  FORMULA:                                                               │
│  Country Premium = Default_Spread × (β_U / 0.55)                         │
│  Total ERP = 4.23% + Country Premium                                    │
│                                                                          │
│  USAGE:                                                                 │
│  For US companies: Ke = Rf + β_L × 4.23%                               │
│  For Vietnam: Ke = Rf + β_L × (4.23% + Vietnam_Premium)                │
│  For multi-country: Revenue-weighted average ERP                         │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Industry Beta Table (96 Industries, January 2026)

```
┌─────────────────────────────────────────────────────────────────────────┐
│             Damodaran Industry Beta Table — Structure                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Source: pages.stern.nyu.edu/adamodar (January 2026)                    │
│                                                                          │
│  COLUMNS:                                                               │
│  ├── Industry Number (1-96)                                             │
│  ├── Industry Name                                                      │
│  ├── Number of Firms                                                    │
│  ├── Unlevered Beta (β_U) ← Use this for relevering                    │
│  ├── Levered Beta (average D/E in industry)                             │
│  ├── D/E Ratio (average for industry)                                   │
│  ├── Effective Tax Rate                                                 │
│  ├── Pre-tax Cost of Debt                                               │
│  └── Credit Rating (median synthetic rating)                            │
│                                                                          │
│  SAMPLE INDUSTRIES:                                                     │
│  ├── 1. Advertising                                                     │
│  ├── 2. Aerospace/Defense                                               │
│  ├── 3. Air Transport                                                   │
│  ├── ... (93 more)                                                     │
│  ├── 94. Water Utilities                                               │
│  ├── 95. Wireless Communications                                       │
│  └── 96. Wire & Cable                                                   │
│                                                                          │
│  USAGE:                                                                 │
│  ├── Step 1: Find industry β_U                                          │
│  ├── Step 2: Unlever: β_U = β_L / (1 + D/E × (1-t))                   │
│  ├── Step 3: Relever at company D/E: β_L = β_U × (1 + D/E × (1-t))   │
│  └── Step 4: Use β_L in Ke = Rf + β_L × ERP                            │
│                                                                          │
│  RELATED METRICS:                                                       │
│  ├── Operating Margin (median)                                         │
│  ├── After-tax ROC (Return on Capital)                                   │
│  ├── Revenue Growth (5-year CAGR)                                       │
│  └── σ (Equity volatility)                                             │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Synthetic Rating Tables (3 Variants)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   Synthetic Rating Tables — 3 Variants                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  TABLE 1: LARGE/MEDIUM MANUFACTURING FIRMS                              │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ ICR Range       │ Moody's  │ S&P    │ Investment? │ Spread       │   │
│  ├─────────────────┼──────────┼────────┼─────────────┼──────────────┤   │
│  │ 8.5+            │ Aaa      │ AAA    │ ✓           │ 0.35%        │   │
│  │ 6.5 – 8.499    │ Aa2      │ AA     │ ✓           │ 0.50%        │   │
│  │ 5.5 – 6.499    │ A1       │ A+     │ ✓           │ 0.80%        │   │
│  │ 4.25 – 5.499   │ A2       │ A      │ ✓           │ 1.00%        │   │
│  │ 3.0 – 4.249    │ A3       │ A-     │ ✓           │ 1.25%        │   │
│  │ 2.5 – 2.999    │ Baa2     │ BBB    │ ✓           │ 1.50%        │   │
│  │ 2.25 – 2.499   │ Ba1      │ BB+    │ ✗           │ 2.00%        │   │
│  │ 2.0 – 2.249    │ Ba2      │ BB     │ ✗           │ 2.50%        │   │
│  │ 1.75 – 1.999   │ B1       │ B+     │ ✗           │ 3.50%        │   │
│  │ 1.5 – 1.749    │ B2       │ B      │ ✗           │ 4.50%        │   │
│  │ 1.25 – 1.499   │ B3       │ B-     │ ✗           │ 5.50%        │   │
│  │ 0.8 – 1.249    │ Caa      │ CCC    │ ✗           │ 7.50%        │   │
│  │ 0.2 – 0.799    │ Ca       │ CC     │ ✗           │ 9.00%        │   │
│  │ <0.2           │ C        │ D      │ ✗           │ 12.00%       │   │
│  └─────────────────┴──────────┴────────┴─────────────┴──────────────┘   │
│                                                                          │
│  TABLE 2: SMALLER/HIGHER-RISK FIRMS                                     │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ ICR Range       │ Moody's  │ S&P    │ Investment? │ Spread       │   │
│  ├─────────────────┼──────────┼────────┼─────────────┼──────────────┤   │
│  │ 12.0+           │ Aaa      │ AAA    │ ✓           │ 0.35%        │   │
│  │ 9.5 – 11.999   │ Aa2      │ AA     │ ✓           │ 0.50%        │   │
│  │ 8.0 – 9.499    │ A1       │ A+     │ ✓           │ 0.80%        │   │
│  │ 6.5 – 7.999    │ A2       │ A      │ ✓           │ 1.00%        │   │
│  │ 5.0 – 6.499    │ A3       │ A-     │ ✓           │ 1.25%        │   │
│  │ 4.0 – 4.999    │ Baa2     │ BBB    │ ✓           │ 1.50%        │   │
│  │ 3.5 – 3.999    │ Ba1      │ BB+    │ ✗           │ 2.00%        │   │
│  │ 3.0 – 3.499    │ Ba2      │ BB     │ ✗           │ 2.50%        │   │
│  │ 2.5 – 2.999    │ B1       │ B+     │ ✗           │ 3.50%        │   │
│  │ 2.0 – 2.499    │ B2       │ B      │ ✗           │ 4.50%        │   │
│  │ 1.5 – 1.999    │ B3       │ B-     │ ✗           │ 5.50%        │   │
│  │ 1.0 – 1.499    │ Caa      │ CCC    │ ✗           │ 7.50%        │   │
│  │ <1.0           │ C        │ D      │ ✗           │ 12.00%       │   │
│  └─────────────────┴──────────┴────────┴─────────────┴──────────────┘   │
│  Note: Higher ICR thresholds for same rating (small firm risk premium)  │
│                                                                          │
│  TABLE 3: FINANCIAL SERVICE FIRMS                                        │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Tier 1 Ratio   │ Moody's  │ S&P    │ Investment? │ Spread       │   │
│  ├─────────────────┼──────────┼────────┼─────────────┼──────────────┤   │
│  │ 15%+           │ Aaa      │ AAA    │ ✓           │ 0.35%        │   │
│  │ 12% – 14.999  │ Aa2      │ AA     │ ✓           │ 0.50%        │   │
│  │ 9% – 11.999   │ A1       │ A+     │ ✓           │ 0.80%        │   │
│  │ 7% – 8.999    │ A2       │ A      │ ✓           │ 1.00%        │   │
│  │ 5% – 6.999    │ A3       │ A-     │ ✓           │ 1.25%        │   │
│  │ 4% – 4.999    │ Baa2     │ BBB    │ ✓           │ 1.50%        │   │
│  │ 3% – 3.999    │ Ba1      │ BB+    │ ✗           │ 2.00%        │   │
│  │ 2% – 2.999    │ Ba2      │ BB     │ ✗           │ 2.50%        │   │
│  │ 1.5% – 1.999 │ B1       │ B+     │ ✗           │ 3.50%        │   │
│  │ 1% – 1.499    │ B2       │ B      │ ✗           │ 4.50%        │   │
│  │ <1%           │ C        │ D      │ ✗           │ 12.00%       │   │
│  └─────────────────┴──────────┴────────┴─────────────┴──────────────┘   │
│  Note: Uses Tier 1 capital ratio instead of ICR                        │
│                                                                          │
│  COST OF DEBT FORMULA:                                                  │
│  Kd = Rf + Default_Spread + Country_Spread                              │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.4 R&D Capitalization Amortization Periods

```
┌─────────────────────────────────────────────────────────────────────────┐
│              R&D Capitalization — Amortization by Industry              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  SOURCE: fcffginzu.xlsx "R&D Converter" sheet                           │
│                                                                          │
│  AMORTIZATION PERIOD BY INDUSTRY TYPE:                                  │
│  ┌────────────────────────────────────┬───────────────┐                  │
│  │ Industry Category                  │ Period (Years) │                 │
│  ├────────────────────────────────────┼───────────────┤                  │
│  │ Advertising                        │ 2             │                  │
│  │ Tech Services                      │ 3             │                  │
│  │ Software                          │ 3             │                  │
│  │ Drugs & Medicine (with patent)    │ 10            │                  │
│  │ Drugs & Medicine (without patent) │ 3             │                  │
│  │ Heavy Manufacturing               │ 10            │                  │
│  │ Research/Consulting               │ 3             │                  │
│  │ Consumer Goods                     │ 5             │                  │
│  └────────────────────────────────────┴───────────────┘                  │
│                                                                          │
│  CALCULATION:                                                           │
│  1. Identify R&D expense for current year                               │
│  2. Get historical R&D expense (up to 10 years back)                    │
│  3. Amortize each year's R&D over industry period                        │
│  4. Current amortization = Sum of current year portions                 │
│                                                                          │
│  ADJUSTMENTS:                                                           │
│  ├── EBIT adjustment: +R&D_expense - Current_amortization               │
│  ├── Debt adjustment: +Unamortized_R&D_balance                          │
│  └── Capital adjustment: +Unamortized_R&D                                │
│                                                                          │
│  FORMULA:                                                              │
│  EBIT_adj = EBIT_unadj + R&D_expense - R&D_amortization                 │
│  Capital_adj = Capital_unadj + Unamortized_R&D                         │
│  Debt_adj = Debt_unadj + Unamortized_R&D                                │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.5 Operating Lease Conversion

```
┌─────────────────────────────────────────────────────────────────────────┐
│              Operating Lease → Debt Equivalent Conversion               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  SOURCE: fcffginzu.xlsx "Lease Converter" sheet                         │
│                                                                          │
│  INPUT: Future Minimum Lease Payments                                   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Year 1 │ Year 2 │ Year 3 │ Year 4 │ Year 5 │ Year 6+            │   │
│  │ ---    │ ---    │ ---    │ ---    │ ---    │ ---                 │   │
│  │ $XX    │ $XX    │ $XX    │ $XX    │ $XX    │ Perpetuity calc   │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  FORMULA:                                                              │
│  PV_Lease = Σ(Commitment_t / (1+Kd)^t) for t = 1 to 5                  │
│           + (Year6_Commitment / Kd) / (1+Kd)^5  ← perpetuity          │
│                                                                          │
│  WHERE:                                                                │
│  Kd = Pre-tax cost of debt (from rating)                               │
│  Year 6+ treated as perpetuity: Last commitment / Kd                    │
│                                                                          │
│  OUTPUTS:                                                              │
│  ├── Lease Debt Equivalent = PV of all commitments                      │
│  ├── Annual Depreciation = PV / 5 (or asset life)                      │
│  ├── EBIT Adjustment: +Lease expense - Depreciation                    │
│  └── Debt Adjustment: +Lease Debt Equivalent                          │
│                                                                          │
│  INTEGRATION WITH WACC:                                                 │
│  1. Add Lease Debt to Market Value of Debt                              │
│  2. Add PV of leases to Capital                                        │
│  3. Recalculate WACC with adjusted values                              │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. FAILURE PROBABILITY / DISTRESS RISK

```
┌─────────────────────────────────────────────────────────────────────────┐
│              Failure Probability — Two Approaches                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  APPROACH 1: BOND RATING BASED (fcffsimpleginzu.xlsx)                   │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ 1. Calculate ICR = EBIT / Interest                                │   │
│  │ 2. Map ICR → Synthetic Rating (from rating table)               │   │
│  │ 3. Map Rating → 10-Year Cumulative Default Probability            │   │
│  │    (from Moody's/S&P historical default tables)                   │   │
│  │ 4. Adjust for firm-specific factors (leverage, size)             │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  APPROACH 2: CORPORATE AGE BASED (fcffsimpleginzu.xlsx)                 │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ 1. Determine corporate age (years since founding)                │   │
│  │ 2. Use Bureau of Labor Statistics failure rates by age          │   │
│  │    (empirical data: startups have highest failure rate)          │   │
│  │ 3. Adjust for industry                                           │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  SYNTHESIS:                                                             │
│  ├── Use Rating-based for established companies                         │
│  ├── Use Age-based for startups/young companies                         │
│  └── Blend both for mature companies with distress concerns             │
│                                                                          │
│  BOND RATING → DEFAULT PROBABILITY TABLE:                               │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Rating  │ 1-Year Default │ 5-Year Default │ 10-Year Default     │   │
│  ├─────────┼────────────────┼────────────────┼────────────────────┤   │
│  │ AAA     │ 0.00%          │ 0.04%          │ 0.07%               │   │
│  │ AA      │ 0.00%          │ 0.10%          │ 0.22%               │   │
│  │ A       │ 0.05%          │ 0.40%          │ 0.79%               │   │
│  │ BBB     │ 0.18%          │ 1.17%          │ 2.32%               │   │
│  │ BB      │ 0.47%          │ 3.47%          │ 6.73%               │   │
│  │ B       │ 1.08%          │ 7.77%          │ 14.05%              │   │
│  │ CCC     │ 5.44%          │ 22.09%         │ 34.67%              │   │
│  │ CC      │ 8.88%          │ 30.00%         │ 42.00%              │   │
│  │ C       │ 10.00%         │ 35.00%         │ 50.00%              │   │
│  │ D       │ 100%           │ 100%           │ 100%                │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  USAGE IN VALUATION:                                                   │
│  Adjusted Discount Rate = WACC × (1 - Failure_Probability)               │
│  OR:                                                                   │
│  EV = P(success) × Value_if_success + P(failure) × Value_if_failure    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. MULTIPLE CALCULATIONS

```
┌─────────────────────────────────────────────────────────────────────────┐
│              Equity & Firm Multiples — Formulas                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  EQUITY MULTIPLES (eqmult.xls)                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Multiple  │ Formula                    │ Input                   │   │
│  ├───────────┼────────────────────────────┼────────────────────────┤   │
│  │ P/E       │ Price / EPS                │ Market cap, Net income │   │
│  │ P/B       │ Price / Book per share    │ Price, BV/share       │   │
│  │ P/S       │ Price / Sales per share   │ Price, Revenue/share  │   │
│  │ P/CF      │ Price / CF per share      │ Price, OCF/share     │   │
│  └───────────┴────────────────────────────┴────────────────────────┘   │
│                                                                          │
│  FIRM MULTIPLES (firmmult.xls)                                          │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Multiple  │ Formula                    │ Input                   │   │
│  ├───────────┼────────────────────────────┼────────────────────────┤   │
│  │ EV/EBITDA │ Enterprise Value / EBITDA  │ EV, EBIT + D&A        │   │
│  │ EV/EBIT   │ Enterprise Value / EBIT    │ EV, EBIT              │   │
│  │ EV/Sales  │ Enterprise Value / Revenue│ EV, Revenue           │   │
│  │ EV/FCF    │ Enterprise Value / FCF    │ EV, FCFF              │   │
│  └───────────┴────────────────────────────┴────────────────────────┘   │
│                                                                          │
│  IMPLIED PRICING FORMULAS (from multiples):                              │
│  ┌──────────────────────────────────────────────────────────────────┐   │
│  │ Implied Price = Peer_P/E × Company_EPS                         │   │
│  │ Implied EV = Peer_EV/EBITDA × Company_EBITDA                   │   │
│  │ Implied Equity = Implied EV - Net Debt                         │   │
│  │ Implied Share Price = Implied Equity / Shares                  │   │
│  └──────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  P/B THEORETICAL:                                                       │
│  P/B = (ROE - g) / (Ke - g)                                            │
│  └── From Gordon Growth Model: P = EPS / (Ke - g)                      │
│       Book Value growth = g × BV                                         │
│       P/B = (EPS/BV) / (Ke - g) = ROE / (Ke - g) when ROE = g × retention + Payout × ROE  │
│                                                                          │
│  P/S THEORETICAL:                                                       │
│  P/S = Net_Margin / (Ke - g)                                            │
│  └── From Gordon Growth: P = EPS / (Ke - g)                            │
│       EPS = S × Net_Margin                                              │
│       P/S = Net_Margin / (Ke - g)                                       │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 7. SERVICE → CALCULATION MAPPING

```
┌─────────────────────────────────────────────────────────────────────────┐
│             Domain Service → Calculation Mapping                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  SERVICE                    │ CALCULATION                │ SOURCE FILE   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  BetaService               │ β_L = β_U(1 + D/E(1-t))   │ levbeta.xls   │
│  BetaService               │ β_U = β_L/(1 + D/E(1-t)) │ levbeta.xls   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  WACCService               │ We = MV_E/Total           │ wacccalc.xls  │
│  WACCService               │ Wd = MV_D/Total           │ wacccalc.xls  │
│  WACCService               │ WACC = WeKe + WdKd(1-t)  │ wacccalc.xls  │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  RatingService             │ ICR = EBIT/Interest       │ ratings.xls   │
│  RatingService             │ Rating = Lookup(ICR)      │ ratings.xls   │
│  RatingService             │ Spread = Lookup(Rating)   │ ratings.xls   │
│  RatingService             │ Kd = Rf + Spread         │ ratings.xls   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  DCFValuationService       │ FCFF = EBIT(1-t)+D&A-CapEx│ fcffst.xls   │
│  DCFValuationService       │ PV = FCFF/(1+WACC)^t      │ fcffst.xls    │
│  DCFValuationService       │ TV = FCFF(WACC-g)         │ fcffst.xls    │
│  DCFValuationService       │ EV = ΣPV + PV(TV)         │ fcffst.xls    │
│  DCFValuationService       │ Equity = EV - Net Debt    │ fcffst.xls    │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  TerminalValueService      │ TV_Gordon = FCFF/(WACC-g) │ fcffst.xls    │
│  TerminalValueService      │ TV_Multiple = EBITDA×M    │ fcffst.xls    │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  EVAService                │ NOPAT = EBIT(1-t)         │ evavaln.xls   │
│  EVAService                │ EVA = NOPAT - WACC×IC      │ evavaln.xls   │
│  EVAService                │ MVA = ΣPV(EVA)             │ evavaln.xls   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  GrowthProjectionService   │ g = ROC × Reinvestment     │ fcffginzu.xlsx│
│  GrowthProjectionService  │ FCFF = IC × (ROC-g)       │ fcffginzu.xlsx│
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  BlackScholesService       │ d1 = [ln(S/X)+(r+σ²/2)T]/σ√T│ equity.xls  │
│  BlackScholesService       │ d2 = d1 - σ√T             │ equity.xls    │
│  BlackScholesService       │ Call = SN(d1) - Xe^-rT N(d2)│ equity.xls  │
│  BlackScholesService       │ Put = Xe^-rT N(-d2) - SN(-d1)│ equity.xls │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  RealOptionService         │ Expand = BS(S,X,T,σ,r)     │ expand.xls    │
│  RealOptionService         │ Delay = BS_dividend(S,X,T,σ,r,q)│ delay.xls │
│  RealOptionService         │ Abandon = BS_put(S,X,T,σ,r)│ abandon.xls   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  RDAdjustmentService       │ Amort = R&D/Period          │ fcffginzu.xlsx│
│  RDAdjustmentService       │ EBIT_adj = EBIT+R&D-Amort   │ fcffginzu.xlsx│
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  LeaseAdjustmentService    │ PV_Lease = ΣCF/(1+Kd)^t    │ fcffginzu.xlsx│
│  LeaseAdjustmentService    │ Debt_eq = PV_Lease          │ fcffginzu.xlsx│
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  CapitalStructureService   │ Optimal = min(WACC)         │ capstru.xlsx  │
│  CapitalStructureService   │ FirmValue = EBIT(1-t)/WACC │ capstru.xlsx  │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  LBOService                │ IRR = (Exit/Entry)^(1/n)-1│ lboval.xls    │
│  LBOService                │ MOIC = Exit/Entry          │ lboval.xls    │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  CapitalBudgetingService   │ NPV = ΣCF/(1+r)^t - I      │ capbudg.xls   │
│  CapitalBudgetingService   │ IRR: NPV=0 at this r      │ capbudg.xls   │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  MultiplesService          │ Implied_Price = Multiple×Metric│ eqmult.xls │
│  MultiplesService          │ Implied_EV = Multiple×Metric│ firmmult.xls │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  ERPService                │ ERP_country = ERP_mature+CP │ implprem.xls │
│  ERPService                │ CP = σ_country × (β/0.55)  │ implprem.xls  │
│  ──────────────────────────┼────────────────────────────┼────────────── │
│  WarrantService            │ Dilution = n/(n+w(1-K/S))  │ warrant.xls   │
│  WarrantService            │ Value = BS(S_adj,X,T,σ,r)  │ warrant.xls   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 8. INPUT → OUTPUT TRACING

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    COMPLETE INPUT → OUTPUT FLOW                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  MARKET DATA (External Inputs)                                          │
│  ├── Rf (Risk-Free Rate)                                                │
│  │   └── Ke = Rf + β × ERP                                             │
│  │   └── Kd = Rf + Spread                                               │
│  ├── ERP (Equity Risk Premium)                                          │
│  │   └── Ke = Rf + β × ERP                                              │
│  ├── β_U (Industry Unlevered Beta)                                      │
│  │   └── β_L = β_U × (1 + D/E × (1-t))                                │
│  │   └── Ke = Rf + β_L × ERP                                           │
│  └── σ (Stock/Project Volatility)                                       │
│      └── Black-Scholes option pricing                                   │
│                                                                          │
│  COMPANY FINANCIAL DATA (Internal Inputs)                                │
│  ├── Revenue, EBIT, NOPAT                                               │
│  │   └── FCFF = NOPAT + D&A - CapEx - ΔWC                             │
│  │   └── EVA = NOPAT - WACC × IC                                       │
│  ├── D&A, CapEx, ΔWC                                                    │
│  │   └── FCFF calculation                                               │
│  ├── Interest Expense                                                   │
│  │   └── ICR = EBIT / Interest                                          │
│  │   └── Rating = Lookup(ICR)                                           │
│  │   └── Kd = Rf + Spread                                               │
│  ├── Debt, Equity (Market Values)                                        │
│  │   └── We, Wd weights                                                 │
│  │   └── WACC = We×Ke + Wd×Kd×(1-t)                                   │
│  ├── Tax Rate (Marginal)                                                │
│  │   └── NOPAT = EBIT × (1-t)                                          │
│  │   └── After-tax Kd = Kd × (1-t)                                     │
│  │   └── β adjustment for tax shield                                   │
│  └── Shares Outstanding                                                 │
│      └── Price per Share = Equity Value / Shares                        │
│                                                                          │
│  DERIVED INPUTS                                                         │
│  ├── D/E Ratio (Debt / Equity)                                          │
│  │   └── β_L = β_U × (1 + D/E × (1-t))                                │
│  ├── ICR (EBIT / Interest)                                              │
│  │   └── Rating = Lookup(ICR)                                          │
│  ├── β_L (Levered Beta)                                                 │
│  │   └── Ke = Rf + β_L × ERP                                           │
│  ├── Rating (Synthetic)                                                 │
│  │   └── Spread = Lookup(Rating)                                        │
│  │   └── Kd = Rf + Spread                                               │
│  ├── Ke (Cost of Equity)                                                │
│  │   └── WACC = We×Ke + Wd×Kd×(1-t)                                   │
│  └── Kd (Cost of Debt)                                                 │
│      └── WACC = We×Ke + Wd×Kd×(1-t)                                   │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  FINAL OUTPUTS                                                         │
│  ├── WACC (Weighted Average Cost of Capital)                            │
│  │   └── DCF Terminal Value: TV = FCFF / (WACC - g)                    │
│  │   └── EVA calculation: EVA = NOPAT - WACC × IC                      │
│  │   └── Capital structure optimization                                 │
│  ├── FCFF (Free Cash Flow to Firm)                                     │
│  │   └── PV = Σ FCFF_t / (1+WACC)^t                                   │
│  │   └── Terminal Value calculation                                    │
│  ├── Enterprise Value                                                   │
│  │   └── EV = Σ PV(FCFF) + PV(TV)                                    │
│  ├── Equity Value                                                       │
│  │   └── Equity = EV - Net Debt                                        │
│  └── Value per Share                                                    │
│      └── Price = Equity / Shares                                        │
│                                                                          │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                          │
│  OPTION VALUE ADDITIONS                                                 │
│  ├── Expansion Option                                                   │
│  │   └── Add BS(S,X,T,σ,r) to EV                                      │
│  ├── Delay Option                                                       │
│  │   └── Add BS_dividend(S,X,T,σ,r,q) to EV                           │
│  ├── Abandonment Option                                                │
│  │   └── Add BS_put(S,X,T,σ,r) to EV                                 │
│  └── TOTAL VALUE = DCF Value + Σ(Option Values)                        │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 9. KEY CONSTRAINTS & VALIDATION RULES

```
┌─────────────────────────────────────────────────────────────────────────┐
│                 CONSTRAINTS & VALIDATION                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  WACC > GROWTH RATE                                                     │
│  ├── Required for finite terminal value                                 │
│  ├── TV = FCFF / (WACC - g) → WACC must > g                          │
│  └── Violation → Terminal value infinite or negative                    │
│                                                                          │
│  β_U > 0                                                               │
│  ├── Unlevered beta must be positive                                    │
│  └── Negative beta → Check data source                                  │
│                                                                          │
│  β_L > β_U (for positive D/E)                                          │
│  ├── Levered beta must exceed unlevered beta                           │
│  └── Violation → Calculation error                                      │
│                                                                          │
│  ICR > 0                                                               │
│  ├── Interest coverage must be positive                                 │
│  └── Negative EBIT or Interest → Check business logic                   │
│                                                                          │
│  ALL CASH FLOWS POSITIVE IN TERMINAL YEAR                               │
│  ├── FCFF must be positive for Gordon Growth model                     │
│  └── Negative FCFF → Use different terminal value method               │
│                                                                          │
│  Kd > Rf                                                               │
│  ├── Cost of debt must exceed risk-free rate                           │
│  └── Violation → Check default spread calculation                       │
│                                                                          │
│  WACC > 0                                                              │
│  ├── WACC must be positive                                             │
│  └── Negative WACC → Check cost components                             │
│                                                                          │
│  WEIGHTS SUM TO 1.0                                                     │
│  ├── We + Wd + Wp = 1.0                                               │
│  └── Violation → Check market value calculations                       │
│                                                                          │
│  PV(TV) < 60% OF TOTAL EV                                              │
│  ├── Terminal value should not dominate                               │
│  └── Rule of 40: TV% < 60% is reasonable                              │
│                                                                          │
│  OPTION PARAMETERS                                                      │
│  ├── S > 0, X > 0, T > 0, σ > 0                                       │
│  ├── σ < 5 (100% annualized volatility unrealistic)                    │
│  └── N(d1), N(d2) between 0 and 1                                     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 10. FILE REFERENCE INDEX

```
┌─────────────────────────────────────────────────────────────────────────┐
│                DAMODARAN EXCEL FILE → CONCEPT MAPPING                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  VALUATION FILES (.xls, single-stage to three-stage DCF)                │
│  ├── fcffst.xls         → FCFF single-stage (basic DCF)              │
│  ├── fcff2st.xls        → FCFF two-stage (growth + stable)            │
│  ├── fcff3st.xls        → FCFF three-stage (high/trans/stable)         │
│  ├── fcffgen.xls        → FCFF generic (customizable)                 │
│  ├── fcffneg.xls        → FCFF with negative cash flows               │
│  ├── fcfest.xls         → FCFE (equity cash flow)                     │
│  ├── fcfe2st.xls        → FCFE two-stage                             │
│  ├── fcfe3st.xls        → FCFE three-stage                            │
│  ├── fcfeginzu.xls      → FCFE with company-specific beta             │
│  ├── ddmst.xls          → DDM single-stage                            │
│  ├── ddm2st.xls         → DDM two-stage                              │
│  └── ddm3st.xls         → DDM three-stage                            │
│                                                                          │
│  RISK & COST OF CAPITAL                                                 │
│  ├── wacccalc.xls       → WACC calculation                            │
│  ├── levbeta.xls        → Beta unlevering/relevering                  │
│  ├── ratings.xls        → Synthetic rating from ICR                    │
│  ├── risk.xls           → Risk analysis                               │
│  ├── implprem.xls       → Implied equity risk premium                 │
│  └── macrodur.xls       → Macro duration analysis                      │
│                                                                          │
│  EVA & MULTIPLES                                                        │
│  ├── fcffeva.xls        → FCFF and EVA reconciliation                │
│  ├── evavaln.xls        → EVA valuation                               │
│  ├── eqmult.xls         → Equity multiples (P/E, P/B, P/S)            │
│  └── firmmult.xls       → Firm multiples (EV/EBITDA, EV/EBIT)         │
│                                                                          │
│  CAPITAL STRUCTURE                                                      │
│  ├── capstru.xlsx       → Optimal capital structure (14 sheets)         │
│  └── capstruo.xls       → Operating lease → debt equivalent            │
│                                                                          │
│  OPTIONS                                                                │
│  ├── expand.xls         → Expansion option                            │
│  ├── delay.xls          → Delay option                                │
│  ├── abandon.xls        → Abandonment option                          │
│  ├── flexval.xls        → Flexibility valuation                       │
│  ├── equity.xls         → Equity as call option                       │
│  ├── natres.xls         → Natural resource option                     │
│  ├── project.xls        → Project as option                           │
│  ├── optst.xls          → Options short-term                           │
│  ├── optlt.xls          → Options long-term                           │
│  └── warrant.xls        → Warrant valuation with dilution             │
│                                                                          │
│  M&A / LBO                                                              │
│  ├── lboval.xls         → LBO valuation                               │
│  └── synergyvaluation.xls→ Synergy valuation                          │
│                                                                          │
│  CAPITAL BUDGETING                                                      │
│  └── capbudg.xls        → NPV, IRR, payback, PI                       │
│                                                                          │
│  COMPREHENSIVE TEMPLATES (.xlsx, multi-sheet)                          │
│  ├── fcffginzu.xlsx     → FCFF 3-stage (17 sheets, Jan 2026 data)     │
│  │   ├── 1-year, 2-year, 5-year, 10-year FCFF                        │
│  │   ├── R&D Converter (amortization by industry)                     │
│  │   ├── Lease Converter (PV of commitments at Kd)                    │
│  │   ├── Option Value sheet (Black-Scholes for real options)          │
│  │   ├── US Industry Averages (96 industries)                         │
│  │   ├── Global Industry Averages                                      │
│  │   ├── Country ERP (228 countries, Jan 2026)                        │
│  │   ├── Beta calculation                                             │
│  │   ├── Synthetic Rating tables (3 variants)                         │
│  │   └── 2-stage and 3-stage models                                   │
│  ├── fcffsimpleginzu.xlsx→ Simplified FCFF with distress risk (17 sheets)│
│  │   ├── 2-stage, 3-stage FCFF                                        │
│  │   ├── Failure Probability (Rating-based AND Age-based)             │
│  │   ├── Synthetic Rating tables                                       │
│  │   └── Beta calculation                                             │
│  └── capstru.xlsx        → Capital structure optimization (14 sheets)  │
│                                                                          │
│  PORTFOLIO THEORY (Batch K1 — book extraction, not Excel)              │
│  ├── Markowitz Mean–Variance    → max w'μ s.t. w'Σw ≤ σ², w'1 = 1      │
│  ├── Max Sharpe Ratio           → max (w'μ - Rf)/σ_p s.t. w'1 = 1      │
│  ├── Utility-Based              → max w'μ - (λ/2)w'Σw                  │
│  ├── CAPM                       → E[R] = Rf + β × ERP                  │
│  ├── Alpha                      → R - Rf = α + β(Rm - Rf) + ε          │
│  ├── Information Ratio          → IR = α / ω (residual return/risk)    │
│  ├── Fundamental Law            → IR = IC × BR                         │
│  └── Diversification            → σ_p² = w'Σw (correlation benefit)    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. PORTFOLIO THEORY CALCULATION CHAINS (Batch K1)

```
PRIMARY INPUTS
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  μ (returns) │  │  Σ (covari)  │  │  Rf (risk-free)│  │  λ (risk aversion)│
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │                 │                 │                 │
       └─────────────────┴─────────────────┴─────────────────┘
                                │
                                ▼
                    ┌──────────────────────┐
                    │  MARKOWITZ MV        │
                    │  max w'μ s.t. w'Σw≤σ²│
                    │  w'1 = 1             │
                    └──────────┬───────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        ▼                      ▼                      ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────────┐
│ Max Sharpe   │    │ Utility-Based│    │ Efficient        │
│ (Tangency)   │    │ w'μ - λ/2·w'Σw│    │ Frontier (all w)│
│ (w'μ-Rf)/σ   │    │ closed-form  │    │ dominated check  │
└──────┬───────┘    └──────┬───────┘    └────────┬─────────┘
       │                   │                     │
       └───────────────────┴─────────────────────┘
                                │
                                ▼
                    ┌──────────────────────┐
                    │  Portfolio Result    │
                    │  weights, E[R], σ,   │
                    │  Sharpe, Alpha, IR   │
                    └──────────┬───────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        ▼                      ▼                      ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────────┐
│ CAPM         │    │ Alpha        │    │ Information      │
│ E[R]=Rf+β·ERP│    │ α = R-E[R]   │    │ Ratio IR=α/ω     │
│ β=Cov/Var    │    │ vs benchmark │    │ (ex-ante/ex-post)│
└──────┬───────┘    └──────┬───────┘    └────────┬─────────┘
       │                   │                     │
       └───────────────────┴─────────────────────┘
                                │
                                ▼
                    ┌──────────────────────┐
                    │  Fundamental Law     │
                    │  IR = IC × BR        │
                    │  ω* = IR/(2λ)        │
                    │  VA* = IR²/(4λR)     │
                    └──────────────────────┘
```

### Formula Dependencies

| Concept | Depends On | Produces | Source |
|---------|-----------|----------|--------|
| Portfolio weights (w) | — | Decision variable | Palomar Ch.7 §7.1 |
| Expected return (w'μ) | μ, w | Portfolio return | Palomar Ch.7 §7.1 |
| Portfolio variance (w'Σw) | Σ, w | Portfolio risk | Palomar Ch.7 §7.1 |
| Efficient Frontier | μ, Σ, risk constraint | Set of efficient portfolios | Palomar Ch.7 §7.1 |
| Max Sharpe Portfolio | μ, Σ, Rf | Tangency portfolio | Palomar Ch.7 §7.2 |
| Utility Optimal Portfolio | μ, Σ, λ | Optimal weights | Palomar Ch.7 §7.3 |
| Beta (β) | Cov(Ri,Rm), Var(Rm) | Systematic risk | Grinold Ch.2 |
| Expected Return (CAPM) | Rf, β, ERP | CAPM expected return | Grinold Ch.2 |
| Alpha (α) | Actual, CAPM expected | Residual return | Grinold Ch.5 |
| Residual Risk (ω) | Residual returns | Tracking error | Grinold Ch.5 |
| Information Ratio (IR) | α, ω | Active opportunity | Grinold Ch.5 |
| IC (skill) | Forecast vs actual correlation | Forecasting skill | Grinold Ch.6 |
| BR (breadth) | Independent forecasts/year | Transferable bets | Grinold Ch.6 |
| Fundamental Law | IC, BR | IR = IC × BR | Grinold Ch.6 |
| Optimal Aggressiveness | IR, λ | ω* = IR/(2λ) | Grinold Ch.6 |
| Optimal Value Added | IR, λ | VA* = IR²/(4λR) | Grinold Ch.6 |

### Cross-Context Links to Damodaran Domain

| Portfolio Concept | Damodaran Equivalent | Context | Link |
|------------------|---------------------|---------|------|
| Beta (β) | β_U, β_L (levered/unlevered) | Risk & Cost of Capital | Same concept, different use (portfolio vs valuation) |
| ERP (Equity Risk Premium) | ERP (mature/emerging) | Risk & Cost of Capital | CAPM uses ERP from Damodaran |
| Rf (risk-free rate) | Rf (10Y T-Bond) | Risk & Cost of Capital | CAPM input |
| Alpha (α) | — (not in Damodaran) | Portfolio Management | New concept from K1 |
| Information Ratio (IR) | — (not in Damodaran) | Portfolio Management | New concept from K1 |
| Sharpe Ratio | — (not in Damodaran) | Portfolio Management | New concept from K1 |

