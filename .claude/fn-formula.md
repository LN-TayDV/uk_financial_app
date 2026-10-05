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
| **VaR** | Value at Risk | Methods: Parametric (normal), Historical, Monte Carlo. Confidence: 95%, 99%. Horizon: 1d, 10d. |
| **Volatility** | Standard Deviation of Returns | Sample vs Population. Annualization: ×√(periods_per_year). Periods: daily=252, monthly=12. |
| **Beta** | Covariance / Market Variance | Cov(asset, market) / Var(market). Lookback: 252d, 5y. Regression: OLS. |
| **Correlation** | Pearson Correlation | corr(X,Y) = Cov(X,Y) / (σX × σY). Lookback configurable. |
| **Covariance** | Covariance Matrix Element | Cov(X,Y) = E[(X-μX)(Y-μY)]. Used for portfolio variance. |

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

> **Source**: Damodaran `wacccalc.xls`, `levbeta.xls`, cell-level extraction (step1_gap_research.md)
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

> ⚠️ **§38–§57 MANDATE**: All cells listed as "inputs" below are CELL VALUES from step1_gap_research.md.
> **Cell FORMULAS were NOT read** (xlrd unavailable). Each must be traced to leaf node before implementation.

| Gap | Formula | Cell Evidence | Leaf Verified | Status |
|-----|---------|-------------|-------------|--------|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | wacccalc.xls R54 | ❌ R28/29/30/32: formula unknown | ⚠️ NEEDS_IMPL |
| G-02 | SyntheticRating(ICR) → Rating → Spread | wacccalc.xls "Synthetic rating" | ❌ table derivation unknown | ⚠️ NEEDS_IMPL |
| G-03 | Kd = Rf + DefaultSpread + CountrySpread | wacccalc.xls R12 | ❌ Rf/Spread formula unknown | ⚠️ NEEDS_IMPL |
| G-04 | PV(Operating Lease) | wacccalc.xls "Op. lease" R27 | ❌ commitment inputs unknown | ⚠️ NEEDS_IMPL |
| G-05 | Multi-business β_U = Σ w_i×β_U_i | wacccalc.xls R38-40 | ❌ β_i source unknown | ⚠️ NEEDS_IMPL |
| G-06 | Levered Beta (Hamada) | levbeta.xls R19-29 | ❌ β_U source unknown | ⚠️ NEEDS_IMPL |
| G-13 | PV(EVA) = Σ EVA_t/(1+WACC)^t | evavaln.xls EVA R6 | ❌ EVA components unknown | ⚠️ NEEDS_IMPL |
| G-14 | Cumulative WACC = Π(1+WACC_i) | evavaln.xls EVA R21 | ❌ WACC schedule unknown | ⚠️ NEEDS_IMPL |
| G-15 | Spread Charge = WACC × CI_prev | evavaln.xls EVA R2 | ❌ CI_prev unknown | ⚠️ NEEDS_IMPL |
| G-16 | EVA TV = EVA_n×(1+g)/(WACC-g) | evavaln.xls EVA R4 | ❌ EVA_n/g unknown | ⚠️ NEEDS_IMPL |
| G-17 | CI_t = CI_{t-1}+CapEx-D&A+ΔWC | evavaln.xls EVA R16-19 | ❌ each component unknown | ⚠️ NEEDS_IMPL |
| G-28 | LBO IRR | lboval.xls R70,75,101 | ❌ equity CF series unknown | ⚠️ NEEDS_IMPL |
| G-50 | Merton σ_V from σ_E | equity.xls R20-24 | ❌ σ_E/D/E/K/T source unknown | ⚠️ NEEDS_IMPL |

Full cell evidence: `.claude/step1_gap_research.md`

### Reference Data — WACC Parameters (from Damodaran workbooks)

> ⚠️ **§58–§84 MANDATE**: These reference datasets were NOT extracted from Damodaran workbooks.
> Each must be inventoried with: Dataset · Sheet · Range · Type · Key · Fields · Used By · Source · Status.

| Parameter | Domain Role | Formula Dependency | Source (estimated) | Status |
|---|---|---|---|---|
| Risk-Free Rate (Rf) | Market Data | → CAPM → Ke → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Equity Risk Premium (ERP) | Market Data | → CAPM → Ke → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Country Risk Premium (CRP) | Market Data | → Kd → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Default Spreads (by Rating) | Reference Data | → Kd → WACC | wacccalc.xls "Synthetic rating" | ❌ NOT EXTRACTED |
| Synthetic Rating Table (ICR→Rating) | Lookup | → Kd → WACC | wacccalc.xls "Synthetic rating" | ❌ NOT EXTRACTED |
| Industry Beta Table (β_U by sector) | Reference Data | → β_L → CAPM → WACC | Damodaran ERP website | ❌ NOT EXTRACTED |
| Corporate Tax Rate | Accounting Parameter | → NOPAT → FCFF | wacccalc.xls (per country) | ❌ NOT EXTRACTED |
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
