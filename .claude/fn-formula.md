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
