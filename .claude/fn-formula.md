---
name: fn-formula
description: >-
  Python FormulaCatalog SSOT, native eval, tests test_formula_*.
  Use when formula, WACC, catalog #1-521, VM duplicate math.
disable-model-invocation: false
---

# fn-formula — catalog toán

Đọc `.claude/LAW.md` trước (precedence chung). File này **không** thuộc UI skill — đừng nạp
`uk-design/**` trừ khi task có phần UI. `.claude/archive/` = reference only, không override.

## SoT
- Số: `FormulaCatalog` (`uk.fn/fn.ctx/.../dom/formula/formula_catalog.py`) **#1–521**.
- Native: `formula/native/*.py` (input → output). `*Formulas.py` = facade `dCall`.
- Module: `formula_module.py` — **27 enum** khớp 27 sub-package `formula/*` (verified 2026-10-04).
- Eval: `formula/eval/*` map ID → hàm. Inventory: `formula/inventory.md`.
- Tests: `uk.core/tests/test_formula_*.py`.
- ⛔ **`fn.ctx/func` không phải bounded context** — 0 entity, 0 repository, 0 state.
  Đây là **Shared Calculation Kernel** (R-101 Generic · R-105.2).
  Xem `investment-architecture/ARCHITECTURE.md` §53.3.

## Waves (test xanh rồi wave sau)
0. Inventory `#ID | file | hàm | VM copy | test` — không refactor.
1. Dedup native vs `*Formulas` vs eval (một implementation).
2. Kernel dùng nhiều: WACC/CAPM, Dupont/ROE, NPV/IRR, DSO/DPO/DIO, Z-Score + golden.
3. VM CFO/APAR/CF: `evaluate(#ID)`; giữ số canonical BA — duyệt theo `formula/inventory.md`.
4. Phần còn lại theo band catalog. Residual phải ghi ADR ngay trong `uk.fn/fn.ctx/…/dom/formula/`
   (không tạo file kế hoạch rải ở `.claude/`).

## MUST NOT
- Đụng UI/CSS / Excel Pro / CBM / `spa.html`.
- Đổi kết quả số trừ bug có test vàng.
- Copy công thức vào `*.a.vm.ts` khi đã có `#ID`.
- `npm run dev`. Commit trừ user xin.

---

## CANONICAL FINANCIAL FORMULAS (Reference)

> **Source of truth**: `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py`
> This section documents the formulas that MUST have single canonical definitions.
> Each formula must have: ID, Inputs, Formula, Convention, Precision, Edge Cases, Test Cases.

### Returns

| Formula | Description | Key Conventions |
|---|---|---|
| **XIRR** | Extended Internal Rate of Return | CashFlow[] with dates. Day count: Actual/365. Iteration: Newton-Raphson. Tolerance: 1e-10. Max iterations: 100. |
| **CAGR** | Compound Annual Growth Rate | (End/Begin)^(1/Years) - 1. Years = (end_date - begin_date) / 365.25 |
| **TWR** | Time-Weighted Return | Geometric linking of sub-period returns. Sub-period = valuation points (cash flows). |
| **MWR** | Money-Weighted Return (IRR) | Same as XIRR but for regular periods. |

### Risk

| Formula | Description | Key Conventions |
|---|---|---|
| **Synthetic Rating** | Interest Coverage Ratio → Rating → Spread | ICR = EBIT / Interest. Band-lookup by firm type (1-4). 60 bands across 4 tables. |
| **Cost of Debt from Rating** | Kd = Rf + Default_Spread | Spread from synthetic rating lookup. 4 firm types × 15 bands. |

### Reference Data

| Dataset | Records | Source | Used By |
|---|---|---|---|
| Synthetic Rating Tables (4 firm types × 15 ICR bands) | 60 rows | `wacccalc.xlsx` + `capstruo.xlsx` | Kd calculation, Rating lookup |
| Country CRP Table | 154 countries | `wacccalc.xlsx` "Country equity risk premiums" | Ke = Rf + β × (ERP + CRP) |
| Industry Beta (β_U) Table | 96 industries | `wacccalc.xlsx` "Global industry averages" | β_L = β_U × (1 + (1-t) × D/E) |

**Source files:**
- Rating tables: `uk.fn/fn.ctx/func/dom/formula/native/leverage.py` → `_SYNTHETIC_RATING_TABLES`
- Country CRP + Industry beta: `.claude/step1/reference_data_damodaran.json`

### Performance

| Formula | Description | Key Conventions |
|---|---|---|
| **Alpha** | Excess Return vs CAPM | α = R_asset - (R_f + β × (R_market - R_f)). Risk-free: 10Y govt bond. |
| **Sharpe** | Risk-Adjusted Return | (R_portfolio - R_riskfree) / σ_portfolio. Annualized. |
| **Information Ratio** | Active Return / Tracking Error | (R_portfolio - R_benchmark) / σ(R_portfolio - R_benchmark). |

### Portfolio Math

| Formula | Description | Key Conventions |
|---|---|---|
| **Portfolio Variance** | wᵀ Σ w | Σ = covariance matrix. w = weight vector. |
| **Portfolio Return** | Σ w_i × r_i | Weighted average of asset returns. |
| **Cost Basis (Average)** | Σ(qty × price) / Σ qty | FIFO/LIFO handled at TaxLot level. This is average cost. |

### Edge Cases (All Formulas)
- **Missing data**: Skip / interpolate / error? Document per formula.
- **Zero/negative values**: Handle in denominator (volatility, beta).
- **Insufficient observations**: Minimum N for statistical validity.
- **Convergence failure**: XIRR/IRR max iterations, fallback.

> **Validation**: Each formula MUST have test cases in `uk.core/tests/test_formula_*.py` with known inputs/expected outputs (golden master).

---

## WACC CHAIN — Input → Calculation → Output

> **Source**: Damodaran `wacccalc.xls`, `levbeta.xls` + `step1/11_S03_ARCHITECTURAL_GATE.md` §3 gap list
> Every intermediate calculation MUST be traceable. No black-box aggregation.
> ⚠️ **FORMULA LINEAGE MANDATE (§38–§57)**: Each formula must be traced recursively to leaf nodes.
> Each cell must be classified: TRUE INPUT / CALCULATED VALUE / DERIVED VALUE / REFERENCE DATA / EXTERNAL DATA / ASSUMPTION / CONSTANT / LINKED CELL / UNKNOWN.
> Numeric value ≠ input. If a cell has a formula, it is CALCULATED, not an input.
> ⚠️ **REFERENCE DATA MANDATE (§58–§84)**: Damodaran workbooks contain static/reference data layers
> (Rf, ERP, CRP, Default Spreads, Rating Tables, Industry Betas). These are first-class domain knowledge.
> Must extract: full provenance, date, unit, classification, and formula dependency trace.
> Must build: REFERENCE → FORMULA → DOMAIN two-way trace for every parameter.

```
INPUT LAYER (from Accounting / Financial Statement)
├── Revenue · EBIT · Tax Rate · D&A · CapEx · ΔNWC
├── Total Debt (book value) · Interest Expense
├── Risk-Free Rate (Rf) · Equity Risk Premium (ERP)
├── Unlevered Beta (β_U) · Industry classification
├── Operating Lease commitments (annual)
└── Country Risk Premium

ACCOUNTING → NORMALIZATION BRIDGE
├── EBIT = Revenue − Operating Expenses (no interest, no tax)
├── NOPAT = EBIT × (1 − Tax Rate)
│   → ⚠️ Adjustment list BLOCKED: no VAS source for EBIT adjustment items
│   → Known from Damodaran: projected EBIT × (1-t), adjustment implicit in model structure
│   → For Vietnamese companies: non-recurring, extraordinary, pension, lease adjustments unknown
├── Operating Income = EBIT (if no non-operating items)
└── Reported → Adjusted adjustments (⚠️ pending VAS source for complete list)

INTERMEDIATE CALCULATIONS (each = separate formula with provenance)
├── [G-02] SyntheticRating: ICR = EBIT / Interest Expense
│   → lookup table 1: ICR → Rating (15 bands, Aaa→C)
│   → lookup table 2: Rating → Default Spread (15 bands)
│   → Source: wacccalc.xls "Synthetic rating" sheet
├── [G-03] Kd (Pre-tax cost of debt) = Rf + DefaultSpread + CountrySpread
│   → Source: wacccalc.xls Row 12 (Rf=2.5%, Spread=0.4%, Country=0% → Kd=2.9%)
├── [G-01] MV_Debt = PV(Interest Expense, Maturity, Kd)
│   → ⚠️ NO CIRCULARITY in Damodaran approach:
│   → Kd comes from SyntheticRating (ICR = EBIT/Interest Expense → Rating → Spread)
│   → ICR uses Interest Expense from income statement, NOT MV_Debt
│   → Source: wacccalc.xls Row 54 (IntExp=56, Mat=3yr, Kd=3.5% → MV=1058.83)
├── [G-04] PV(Operating Lease) = Σ Commitment_t / (1+Kd)^t
│   → 5-year commitments + beyond-year-5 residual value
│   → Source: wacccalc.xls "Operating lease" Row 27 (PV=1127.92)
├── [G-06] Levered Beta = β_U × (1 + D/E × (1 − Tax Rate))
│   → ⚠️ Hamada equation — CONVENTION: use MARKET VALUE D/E, not book value
│   → D/E = MV_Debt / MarketCap (equity = price × shares outstanding)
│   → Source: levbeta.xls Rows 19-29 (β_U=1.285, t=36%)
├── Ke (Cost of Equity) = CAPM = Rf + β_L × ERP
│   → Source: wacccalc.xls #85-88

WEIGHTED AVERAGE COST OF CAPITAL
├── MV_Debt + MV_Equity = Capital Base
├── Weight_D = MV_Debt / Capital Base
├── Weight_E = MV_Equity / Capital Base
└── WACC = Weight_E × Ke + Weight_D × Kd × (1 − Tax Rate)
    → FormulaCatalog #89

OUTPUT (downstream consumers)
├── FCFF = NOPAT + D&A − CapEx − ΔNWC
├── FCFE = FCFF − Net Borrowing + ΔDebt
├── Enterprise Value = Σ PV(FCFF) + PV(Terminal Value)
└── Equity Value = EV − MV_Debt + Excess Cash
```

### Operating Lease — Three-Layer Reconciliation

> ⚠️ **OPEN ISSUE**: This is a BA policy decision required before implementation.

| Layer | Treatment | Authority | Impact on EBIT | Impact on Balance Sheet | Status |
|---|---|---|---|---|---|
| **Accounting (VAS)** | Rent = P&L expense; no asset/liability | ASSUMED — NOT VERIFIED | Reduces EBIT via rent expense | No debt adjustment | BLOCKED |
| **IFRS 16** | ROU asset + Lease liability; D&A + interest expense | ASSUMED — NOT VERIFIED | D&A replaces rent; adds interest | Adds ROU + liability | BLOCKED |
| **Damodaran** | PV of commitments = analytical debt; EBIT adjusted | wacccalc.xls "Op. lease" | Rent removed; depreciation added | PV added to debt (WACC weights only) | ✅ Extracted |

**Damodaran's analytical treatment (extracted):**
- `PV_Lease = Σ(Commitment_t / (1+Kd)^t)` + perpetuity for beyond-year-5
- `Debt Value of leases` → added to total debt for WACC weight calculation
- `Depreciation on Lease Asset` → reduces EBIT (replaces rent expense)
- `Adjustment to Operating Earnings` → increases EBIT (rent expense removed)
- `Adjustment to Depreciation` → adds back D&A

**Damodaran does NOT change accounting treatment** — this is an analytical adjustment only.

**System decision needed** (BA required):
```
Option A: Follow VAS (rent = expense, no debt) — requires VAS primary source
Option B: Follow IFRS 16 (ROU + liability) — requires IFRS 16 Vietnamese adoption research
Option C: Follow Damodaran (analytical adjustment only) — implementable now
Option D: Support all three (configurable per entity)
```

### Missing Formulas (G-01..G-06, G-13..G-17)

> ⚠️ **§38–§57 MANDATE**: All cells listed as "inputs" below are CELL VALUES from .claude/step1/03_STEP1_GAP_RESEARCH.md (moved to archive)
> **Cell FORMULAS were NOT read** (xlrd unavailable). Each must be traced to leaf node before implementation.

| Gap | Formula | Cell Evidence | Leaf Verified | Status |
|-----|---------|-------------|-------------|--------|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | `capstru.xlsx!inputs!B14` (Interest=1653), `B27` (Maturity=4.2yr), `default_spreads!D10` (Kd) | ✅ Interest=inputs!B14, Maturity=inputs!B27, Kd=default_spreads!D10 | ⚠️ PARTIAL — PV() function not in FormulaCatalog |
| G-02 | SyntheticRating(ICR) → Rating → Spread | `capstru.xlsx!default_spreads!D7` (ICR), `D8` (Rating), `D9` (Spread), `A15:D29` (table1), `A34:D48` (table2), `A52:D66` (table3) | ✅ All verified via openpyxl | ✅ VERIFIED — ready for FormulaCatalog |
| G-03 | Kd = Rf + DefaultSpread + CountrySpread | `capstru.xlsx!default_spreads!D10` (Kd=`F5+D9`), `F5` (Rf=`Inputs!B37`), `D9` (Spread), `inputs!B37` (Rf=0.039), `inputs!B39` (CRP=0.0181) | ✅ All verified via openpyxl | ✅ VERIFIED — ready for FormulaCatalog |
| G-04 | PV(Operating Lease) | `capstru.xlsx!inputs!B28` (flag="No"), `default_spreads!F3/F4` (EBIT/Int formula) | ✅ Operating lease flag known; F3/F4 formulas verified | ⚠️ PARTIAL — needs operating lease workbook |
| G-05 | Multi-business β_U = Σ w_i×β_U_i | `capstru.xlsx!inputs!B21` (β_L=1.02) | ⚠️ β_L known, β_U unlevering NOT in this file | ⚠️ BLOCKED — need industry beta table or levbeta.xls |
| G-06 | Levered Beta (Hamada) | `capstru.xlsx!inputs!B21` (β_L=1.02), `inputs!B15` (tax=VLOOKUP), `inputs!B23` (BV debt=51608) | ⚠️ β_L known, β_U needed for Hamada | ⚠️ BLOCKED — need β_U source |
| G-13 | PV(EVA) = Σ EVA_t/(1+WACC)^t | evavaln.xls EVA R6 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-14 | Cumulative WACC = Π(1+WACC_i) | evavaln.xls EVA R21 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-15 | Spread Charge = WACC × CI_prev | evavaln.xls EVA R2 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-16 | EVA TV = EVA_n×(1+g)/(WACC-g) | evavaln.xls EVA R4 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-17 | CI_t = CI_{t-1}+CapEx-D&A+ΔWC | evavaln.xls EVA R16-19 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-28 | LBO IRR | lboval.xls R70,75,101 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |
| G-50 | Merton σ_V from σ_E | equity.xls R20-24 | ❌ xlrd limitation | ⚠️ NEEDS_IMPL |

Full cell evidence: .claude/step1/03_STEP1_GAP_RESEARCH.md
Extracted formulas: `.claude/capstru_analysis.json`

### Reference Data — WACC Parameters (from Damodaran workbooks)

> ⚠️ **§58–§84 MANDATE**: These reference datasets were NOT extracted from Damodaran workbooks.
> Each must be inventoried with: Dataset · Sheet · Range · Type · Key · Fields · Used By · Source · Status.

| Parameter | Domain Role | Formula Dependency | Source (verified 2026-10-05) | Status |
|---|---|---|---|---|
| Risk-Free Rate (Rf) | Market Data | → CAPM → Ke → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Equity Risk Premium (ERP) | Market Data | → CAPM → Ke → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Country Risk Premium (CRP) | Market Data | → Kd → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Default Spreads (by Rating) | Reference Data | → Kd → WACC | wacccalc.xls "Synthetic rating" — 15 bands, D2/D→Aaa/AAA | ✅ VERIFIED (xlrd values) |
| Synthetic Rating Table (ICR→Rating) | Lookup | → Kd → WACC | wacccalc.xls "Synthetic rating" — 2 firm-type variants × 15 ICR bands | ✅ VERIFIED (xlrd values) |
| Industry Beta Table (β_U by sector) | Reference Data | → β_L → CAPM → WACC | wacccalc.xls "Global industry averages" — 96 industries × 26 metrics | ✅ VERIFIED (xlrd values) |
| Corporate Tax Rate | Accounting Parameter | → NOPAT → FCFF | wacccalc.xls "Country risk and taxes" — 161 countries + 10 regional summaries | ✅ VERIFIED (xlrd values) |
| Market Cap / Equity Value | Market Data | → D/E → β_L → WACC | wacccalc.xls | ❌ NOT EXTRACTED |

**What §58–§84 requires for each parameter:**
```
WHAT: [semantic meaning]
VALUE: [numeric value]
UNIT: [percentage / currency / index]
AS_OF_DATE: [when is this valid?]
GEOGRAPHY: [which country/countries?]
SOURCE: [Damodaran file + sheet + cell or ERP website]
SOURCE_DATE: [publication date]
CLASSIFICATION: [MARKET_DATA / ECONOMIC_DATA / ACCOUNTING_PARAMETER / ASSUMPTION / LOOKUP_DATA]
CALCULATION_ROLE: [which formulas consume this]
DOMAIN_ROLE: [Reference Data / Master Data / Market Data]
```

---

### REFERENCE DATA INVENTORY — WACC Parameters (extracted from capstru.xlsx, 2026-10-05)

> **Source**: Damodaran `capstru.xlsx` (Capital Structure workbook), openpyxl formula extraction.
> **File**: `.claude/capstru_analysis.json` — 4 sheets extracted: default_spreads, country_erp, erp_calculator, inputs.

#### §77 FORMAT: Full Reference Data Inventory

| # | PARAMETER | CELL (sheet) | VALUE | UNIT | CLASSIFICATION | SOURCE_DATE | GEOGRAPHY | FORMULA_DEPENDENCY | CONSUMED_BY |
|---|---|---|---|---|---|---|---|---|---|
| RD-01 | Mature Market ERP | `country_erp!B1` | 0.0423 | decimal | ECONOMIC_DATA | 2026-01-01 | Global (mature) | Leaf | ERP = B1 + CRP |
| RD-02 | Country Risk Premium | `wacccalc.xls` Country ERP (158 rows × 6 cols): 144 countries + 11 regional summaries | 0.0064–0.2666 | decimal | ECONOMIC_DATA | — | Per country | Leaf (lookup) | ERP Calculator |
| RD-03 | Corporate Tax Rate (by country) | `wacccalc.xls` Country risk and taxes (175 rows × 5 cols): 161 countries + 10 regional summaries | 0–0.55 | decimal | ACCOUNTING_PARAMETER | — | Per country | Leaf (lookup) | Tax Rate Lookup, NOPAT |
| RD-04 | Adjusted Default Spread | `country_erp!C5:C196` | 0–0.175 | decimal | ECONOMIC_DATA | 2026-01-01 | Per country | Leaf | Country ERP calculation |
| RD-05 | **ICR→Rating Table (Large Non-Financial)** | `wacccalc.xls` Synthetic rating A18:D33 | 15 bands | index | LOOKUP_DATA | — | Global | Leaf | SyntheticRating |
| RD-06 | **ICR→Rating Table (Smaller/Riskier)** | `wacccalc.xls` Synthetic rating A38:D52 | 15 bands | index | LOOKUP_DATA | — | Global | Leaf | SyntheticRating |
| RD-07 | **ICR→Rating Table (Infrastructure/Utilities)** | `capstru.xlsx` Default Spreads A52:D66 | 15 bands | index | LOOKUP_DATA | — | Global | Leaf | SyntheticRating |
| RD-08 | Interest Coverage Ratio | `default_spreads!D7` | computed | ratio | CALCULATED_VALUE | — | Per entity | IF(F4>0,F3/F4,10000000) | Rating lookup, Kd |
| RD-09 | Estimated Bond Rating | `default_spreads!D8` | computed | letter grade | CALCULATED_VALUE | — | Per entity | VLOOKUP(D7, [table], 3) | Default Spread lookup |
| RD-10 | Estimated Default Spread | `default_spreads!D9` | computed | decimal | CALCULATED_VALUE | — | Per entity | VLOOKUP(D7, [table], 4) | Kd calculation |
| RD-11 | Estimated Cost of Debt (Kd) | `default_spreads!D10` | computed | decimal | CALCULATED_VALUE | — | Per entity | F5+D9 | WACC |
| RD-12 | Risk-Free Rate (Rf) | `inputs!B37` | 0.039 | decimal | MARKET_DATA | 2023-02-26 | USD | Leaf | CAPM, Kd, ERP |
| RD-13 | Equity Risk Premium (ERP) | `inputs!B38` | 0.0661 | decimal | MARKET_DATA | 2023-02-26 | USD | Leaf | CAPM |
| RD-14 | Country Default Spread (CRP) | `inputs!B39` | 0.0181 | decimal | ECONOMIC_DATA | 2023-02-26 | US (incorporation) | Leaf | Kd adjustment |
| RD-15 | Firm Type Selector | `inputs!B42` | 1/2/3 | index | ASSUMPTION | — | Per entity | Leaf | Which rating table to use |
| RD-16 | Beta (Levered) | `inputs!B21` | 1.02 | index | MARKET_DATA | 2023-02-26 | Per entity | Leaf | CAPM |
| RD-17 | Market Price per Share | `inputs!B20` | 100.3 | currency | MARKET_DATA | 2023-02-26 | Per entity | Leaf | MV_Equity, D/E |
| RD-18 | Shares Outstanding | `inputs!B19` | 183230/B20 | shares | MARKET_DATA | 2023-02-26 | Per entity | 183230/B20 | MV_Equity |
| RD-19 | Book Value of Debt | `inputs!B23` | 51608 | currency | ACCOUNTING_PARAMETER | 2023-02-26 | Per entity | Leaf | D/E ratio (fallback) |
| RD-20 | Weighted Avg Maturity | `inputs!B27` | 4.2 | years | ASSUMPTION | 2023-02-26 | Per entity | Leaf | MV_Debt PV calc |
| RD-21 | Operating Lease Flag | `inputs!B28` | "No" | boolean | ASSUMPTION | 2023-02-26 | Per entity | Leaf | EBIT formula, Kd |
| RD-22 | Marginal Tax Rate | `inputs!B15` | VLOOKUP(B8,...) | decimal | ACCOUNTING_PARAMETER | 2023-02-26 | US | VLOOKUP(country) | NOPAT, WACC |
| RD-23 | Interest Expense | `inputs!B14` | 1653 | currency | ACCOUNTING_PARAMETER | 2023-02-26 | Per entity | Leaf | ICR, Kd |
| RD-24 | EBITDA | `inputs!B11` | 6567+5200=11767 | currency | ACCOUNTING_PARAMETER | 2023-02-26 | Per entity | 6567+5200 | ICR |
| RD-25 | Current Bond Rating | `inputs!B16` | "A3/A-" | letter grade | LOOKUP_DATA | 2023-02-26 | Per entity | Leaf | Kd override option |

#### TWO-WAY TRACE: REFERENCE → FORMULA → DOMAIN

```
LEAF INPUTS (RD-01..04, RD-12..15, RD-16..23, RD-25)
    ↓ (formulas from capstru.xlsx)
CALCULATED VALUES (RD-08..11)
    ↓ (into WACC chain)
WACC → FCFF → Enterprise Value → Equity Value

DETAILED TRACE:

RD-12 (Rf=3.9%) → F5=D5 → D10=Kd → WACC
RD-13 (ERP=6.61%) → CAPM → Ke → WACC
RD-14 (CRP=1.81%) → inputs!B39 → Kd adjustment
RD-15 (firm_type) → C2=Inputs!B42 → D8=VLOOKUP(...,table 1/2/3) → D9=Spread → D10=Kd
RD-16 (β=1.02) → CAPM → Ke → WACC
RD-01 (Mature ERP=4.23%) → country_erp!B1 → ERP=D+RD-02
RD-02 (CRP per country) → country_erp!E → ERP=D+CRP → Ke
RD-03 (Tax rate) → inputs!B15=VLOOKUP(B8,country_erp) → NOPAT, WACC
RD-05/06/07 (rating tables) → D8=VLOOKUP(D7) → D9=Spread → D10=Kd
RD-08 (ICR) → D7=IF(F4>0,F3/F4) → D8=VLOOKUP(D7)
RD-23 (Interest Expense) → F4=IF(Inputs!B28="Yes",...) → D7=ICR
RD-24 (EBITDA) → F3=IF(Inputs!B28="Yes",...) → D7=ICR
RD-22 (Tax) → inputs!B15 → NOPAT=EBIT×(1-t) → FCFF
```

#### G-01..G-06 CELL-LEVEL RESOLUTION (formula extraction complete)

| Gap | Cell | Sheet | Formula | Status |
|---|---|---|---|---|
| G-02 | `default_spreads!D7` | default_spreads | `=IF(F4>0,F3/F4,10000000)` | ✅ VERIFIED — ICR = EBIT/InterestExpense |
| G-02 | `default_spreads!D8` | default_spreads | `=IF(C2=1,VLOOKUP(D7,A15:D29,3),(IF(C2=2,VLOOKUP(D7,A34:D48,3),VLOOKUP(D7,A52:D66,3))))` | ✅ VERIFIED — 3 rating tables |
| G-02 | `default_spreads!D9` | default_spreads | `=IF(C2=1,VLOOKUP(D7,A15:D29,4),(IF(C2=2,VLOOKUP(D7,A34:D48,4),VLOOKUP(D7,A52:D66,4))))` | ✅ VERIFIED — 4th column = default spread |
| G-03 | `default_spreads!D10` | default_spreads | `=F5+D9` | ✅ VERIFIED — Kd = Rf + DefaultSpread |
| G-03 | `default_spreads!F5` | default_spreads | `=Inputs!B37` | ✅ VERIFIED — Rf = inputs!B37 |
| G-01 | `default_spreads!F4` | default_spreads | `=IF(Inputs!B28="Yes",Inputs!B14+'Operating leases'!$C$33*'Operating leases'!$C$1...)` | ✅ VERIFIED — Interest expense with operating lease flag |
| G-01 | `default_spreads!F3` | default_spreads | `=IF(Inputs!B28="Yes",'Operating leases'!F36,Inputs!B11-Inputs!B12)` | ✅ VERIFIED — EBIT with operating lease flag |
| G-01 | `inputs!B27` | inputs | `4.2` (VALUE, maturity years) | ✅ VERIFIED — maturity for PV calc |
| G-04 | `inputs!B28` | inputs | `"No"` (VALUE, operating lease flag) | ✅ VERIFIED — no operating lease for Disney |
| G-05 | `inputs!B42` | inputs | `1` (VALUE, firm type selector) | ✅ VERIFIED — type 1 = large non-financial |
| G-06 | `inputs!B21` | inputs | `1.02` (VALUE, levered beta) | ✅ VERIFIED — β_L from market |
| G-06 | `inputs!B15` | inputs | `=VLOOKUP(B8,'Country ERP '!A5:F196,6,FALSE)` | ✅ VERIFIED — tax rate from country ERP lookup |
| G-03 | `inputs!B39` | inputs | `0.0181` (VALUE, country default spread) | ✅ VERIFIED — explicit country spread override |
| G-03 | `inputs!B37` | inputs | `0.039` (VALUE, risk-free rate) | ✅ VERIFIED — explicit Rf |
| G-03 | `inputs!B38` | inputs | `0.0661` (VALUE, ERP) | ✅ VERIFIED — explicit ERP |
| G-02 | `default_spreads!C2` | default_spreads | `=Inputs!B42` | ✅ VERIFIED — firm type from inputs |

#### REMAINING GAPS AFTER EXTRACTION

| Gap | Status | Note |
|---|---|---|
| G-01 MV_Debt=PV(Interest,Maturity,Kd) | ⚠️ PARTIAL | Interest=inputs!B14, Maturity=inputs!B27, Kd=default_spreads!D10 — formula logic known but PV() function not yet in FormulaCatalog |
| G-05 Multi-business β_U | ⚠️ BLOCKED | `inputs!B21` = 1.02 is LEVERED beta (already unlevered by Damodaran). Unlevered β_U calculation NOT in capstru.xlsx inputs. Need industry beta lookup. |
| G-13..G-17 EVA chain | ❌ NOT IN THIS FILE | evavaln.xls has .xls only (xlrd limitation). Needs separate extraction path. |

#### §81 FINAL TRACEABILITY CONFIRMATION

| Parameter | Extraction Method | Provenance | Leaf Verified |
|---|---|---|---|
| Rf | Value from `inputs!B37` | `capstru.xlsx!inputs!B37` = 0.039 | ✅ YES |
| ERP | Value from `inputs!B38` | `capstru.xlsx!inputs!B38` = 0.0661 | ✅ YES |
| CRP | Value from `inputs!B39` | `capstru.xlsx!inputs!B39` = 0.0181 | ✅ YES |
| Default Spread | VLOOKUP from `default_spreads!D9` | `capstru.xlsx!default_spreads!A15:D29` (15 bands) | ✅ YES |
| Synthetic Rating | VLOOKUP from `default_spreads!D8` | `capstru.xlsx!default_spreads!A15:D29` | ✅ YES |
| ICR | Formula `=IF(F4>0,F3/F4,10000000)` | `capstru.xlsx!default_spreads!D7` | ✅ YES |
| Kd | Formula `=F5+D9` | `capstru.xlsx!default_spreads!D10` | ✅ YES |
| β_L | Value from `inputs!B21` | `capstru.xlsx!inputs!B21` = 1.02 | ✅ YES |
| Tax Rate | VLOOKUP from `inputs!B15` | `capstru.xlsx!country_erp!F5:F196` | ✅ YES |
| Mature Market ERP | Value from `country_erp!B1` | `capstru.xlsx!country_erp!B1` = 0.0423 | ✅ YES |
| Country ERP | Formula `=$B$1+E5` | `capstru.xlsx!country_erp!D5:D196` | ✅ YES |

---

## §85 — EXCEL FORMULA SEMANTICS MANDATE

> **MANDATORY for all Damodaran Excel extraction + downstream domain modeling.**
> A formula is NOT arithmetic. Formula extraction ≠ arithmetic decomposition.

### §85.1 Six-Layer Analysis (required for every formula)

```
Level 1: Raw Excel Formula
Level 2: Excel Syntax / Function(s)
Level 3: Computational Semantics
Level 4: Financial Meaning
Level 5: Business Rule
Level 6: Domain Behavior
```

### §85.2 Formula Classification Matrix

| Category | Examples | Domain Implication |
|---|---|---|
| ARITHMETIC | +, -, *, /, ^ | Pure computation |
| AGGREGATION | SUM, AVERAGE | Aggregate, Total, Mean |
| CONDITIONAL | IF, IFS, AND, OR, NOT | Validation, Classification, Eligibility |
| LOOKUP | VLOOKUP, XLOOKUP, INDEX/MATCH | Reference Data, Rating, Rating→Spread |
| FINANCIAL | NPV, IRR, XIRR, PV, FV, PMT | Financial Method (capital budgeting, valuation) |
| DATE_TIME | YEARFRAC, EOMONTH, DATE | Period normalization, Day count, Duration |
| STATISTICAL | CORREL, COVARIANCE, SLOPE, STDEV | Risk, Regression, Portfolio analytics |
| ITERATIVE | Circular reference with iteration | WACC/Debt circular, Black-Scholes |
| OPTIMIZATION | Data Table (TABLE) | Capital structure optimization |
| ERROR_HANDLING | IFERROR, ISERROR | Fallback, graceful degradation |
| CROSS_SHEET | Sheet!Cell references | Multi-worksheet model |

### §85.3 Critical Semantics — DO NOT FLATTEN

#### VLOOKUP / XLOOKUP
`=VLOOKUP(Rating, RatingTable, 4, FALSE)` → **Lookup: Rating → Default Spread**
NOT `A = B` (it's a semantic mapping across a reference dataset)
Same function, different domain: Rating→Spread vs Country→CRP vs Industry→Beta

#### SUMIFS / SUMPRODUCT
`=SUMPRODUCT(WeightRange, ReturnRange)` → **Weighted Aggregation → Portfolio Expected Return**
NOT `A = B + C + D` (it's a conditional aggregation with financial meaning)

#### IF / IFS (nested)
`=IF(DaysOverdue<=30,"PD1_30",IF(...))` → **AR Aging Classification Rule**
NOT `nested ternary` (it's a business classification rule)

#### NORMSDIST
`=NORMSDIST(d1)` → **Cumulative normal distribution → Black-Scholes Merton option pricing**
NOT `lookup table` (it's a statistical distribution function)

#### Data Table (TABLE)
`{=TABLE(...)}` → **Sensitivity analysis: WACC across 10 D/C scenarios**
NOT `array formula` (it's an Excel What-If optimization engine)

### §85.4 Formula Registry Entry (required for critical calculations)

| Field | Value |
|---|---|
| Formula ID | FCF-001 |
| Workbook | fcffginzu.xlsx |
| Sheet | Valuation Model |
| Cell | B20 |
| Raw Formula | `=(LN(C15/C16)+(F18+(F16/2))*C17)/(((F16)^(0.5))*(C17^0.5))` |
| Functions | LN, +, *, /, ^ |
| Category | FINANCIAL (Black-Scholes d1) |
| Semantic | Option pricing: distance-from-fundamental |
| Financial Meaning | d1 in Black-Scholes Merton |
| Business Rule | Equity as call option on firm assets |
| Domain Candidate | BlackScholesOptionValue (R-110) |
| CM Reference | CM-10 |

### §85.5 Formula → Domain Pipeline

```
EXCEL FORMULA
     ↓ (preserve raw)
FORMULA PARSER
     ↓ (detect all functions)
FUNCTION DETECTION
     ↓ (identify semantics)
FUNCTION SEMANTICS
     ↓ (resolve references)
REFERENCE RESOLUTION
     ↓ (build dependency)
FORMULA SEMANTIC TREE
     ↓ (identify purpose)
FINANCIAL METHOD
     ↓ (identify rule)
BUSINESS RULE
     ↓ (map to domain)
DOMAIN CONCEPT
     ↓ (check responsibility)
DOMAIN SERVICE CANDIDATE
     ↓ (validate ownership)
USE CASE
     ↓ (trace to screen)
SCREEN
```

### §85.6 Anti-Patterns (never do)

- `VLOOKUP(...)` → `A = B` (flatten lookup → arithmetic)
- `SUMIFS(...)` → `A = B + C + D` (lose conditional semantics)
- `IF(...)` → `simple boolean` (lose business rule context)
- `NORMSDIST(...)` → `lookup table` (lose statistical function semantics)
- `{=TABLE(...)}` → `array formula` (lose optimization mechanism)
- `=XIRR(...)` → `=NPV^(-1)` (flatten financial function → inverse)

### §85.7 Same Function ≠ Same Domain

| Context | Formula | Domain |
|---|---|---|
| Default Spreads | `VLOOKUP(ICR, rating_table, 4)` | SyntheticRating → DefaultSpread |
| Country ERP | `VLOOKUP(country, country_table, 4)` | CountryERP → CRP |
| Industry Beta | `VLOOKUP(industry, beta_table, 2)` | IndustryBeta → UnleveredBeta |

VLOOKUP is the same function — but the lookup dataset, key, and returned attribute differ → different domain concepts.

### §85.8 Damodaran Registry Cross-Reference

All 6-layer formula analysis for Damodaran workbooks is recorded in:
`.claude/step1/06_DAMODARAN_REGISTRY.md` — §2 (FM registry) + §4–§6 (CM mechanism chain with formula-level analysis).
