---
name: fn-formula
description: >-
  Python FormulaCatalog SSOT, native eval, tests test_formula_*.
  Use when formula, WACC, catalog #1-521, VM duplicate math.
disable-model-invocation: false
---

# fn-formula — Catalog Toán

Doc: `.claude/LAW.md` (precedence) · Code: `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` **#1–521**.

---

## §0. Architecture

```
fn.ctx/func/  = Shared Calculation Kernel (R-101 Generic · R-105.2)
fn.ctx/*/dom/ = Bounded Contexts (R-103 entities, R-110 calculations)
formula/native/*.py = one function per file (input → output)
formula/eval/*     = ID → function mapping
formula_module.py  = 27 enum matching 27 sub-packages (verified 2026-10-04)
```

**MUST NOT:** đụng UI · đổi số kết quả (bug có test vàng mới đổi) · copy formula vào `*.a.vm.ts` khi đã có #ID.

---

## §1. Returns & Performance

| ID | Formula | Convention | Test |
|---|---|---|---|
| XIRR | IRR with irregular dates | Newton-Raphson, tol=1e-10, max=100 | golden |
| CAGR | (End/Begin)^(1/Years) - 1 | Years = (end_date - begin_date) / 365.25 | golden |
| TWR | Π(1+R_sub) - 1 | Geometric linking | golden |
| MWR | IRR for regular periods | = XIRR with uniform dates | golden |
| Alpha | R_p - (Rf + β×ERP) | Excess return vs CAPM benchmark | golden |
| Sharpe | (R_p - Rf) / σ_p | Annualized, risk-free = 10Y bond | golden |
| IR | (R_p - R_b) / σ(R_p - R_b) | Active return / tracking error | golden |

---

## §2. WACC Chain

### 2a. Input Layer

```
Rf          → Damodaran ERP website / Treasury yield
ERP         → Damodaran ERP website
CRP         → wacccalc.xlsx "Country risk" (144 countries)
β_U         → wacccalc.xlsx "Global industry averages" (96 industries)
ICR         → EBIT / Interest Expense
Rating      → lookup(ICR, 15-band table)
Spread      → lookup(Rating, spread table)
Kd          → Rf + Spread
β_L         → β_U × (1 + D/E × (1-t))          [Hamada]
Ke          → Rf + β_L × (ERP + CRP)
MV_Debt     → PV(Interest, Maturity, Kd)         [circular → iteration]
MV_Equity   → Price × Shares
WACC        → E/(D+E)×Ke + D/(D+E)×Kd×(1-t)
```

### 2b. Downstream

```
NOPAT   → EBIT × (1-t)
FCFF    → NOPAT + D&A − ΔNWC − CapEx
FCFE    → FCFF − Net Borrowing + ΔDebt
TV      → FCFF_n × (1+g) / (WACC - g)
EV      → Σ FCFF/(1+WACC)^t + TV/(1+WACC)^n
Equity  → EV − MV_Debt + Excess Cash
```

### 2c. Synthetic Rating Tables

| Firm Type | File | Sheet | Bands |
|---|---|---|---|
| Large non-financial | wacccalc.xlsx | Synthetic rating | A18:D33 |
| Small / risky | wacccalc.xlsx | Synthetic rating | A38:D52 |
| Infrastructure | capstru.xlsx | Default Spreads | A52:D66 |

---

## §3. EVA Chain

> **Source:** `fcffeva.xlsx` EVA Valuation sheet, openpyxl extraction (94.5% labeled)

```
NOPAT   → EBIT × (1-t)
CI_prev → Capital Invested (prior year)
ROIC    → NOPAT / CI_prev
Spread  → ROIC − WACC
EVA     → NOPAT − WACC × CI_prev     [#155]
       = CI_prev × (ROIC − WACC)
EVA_TV  → EVA_n × (1+g) / (WACC - g)
PV(EVA) → Σ EVA_t/(1+WACC)^t + EVA_TV/(1+WACC)^n
```

**Formula:** `EVA = NOPAT − Capital × WACC` → FormulaCatalog pending.

---

## §4. DDM — Dividend Discount Model

> **Source:** `ddmst.xlsx` (Gordon), `ddm2st.xlsx` (2-stage), `ddm3st.xlsx` (3-stage)

### 4a. Gordon Growth (1-stage)

```
DPS         → EPS × PayoutRatio
Ke          → Rf + β × ERP
P_0         → DPS_1 / (Ke - g)            [#160]
           = [EPS × PayoutRatio × (1+g)] / (Ke - g)
```

### 4b. 2-Stage DDM

```
EPS_1 = EPS_0 × (1+g1)^t              (high growth, t=1..n)
EPS_n = EPS_n × (1+g2)^(n+1) / (Ke-g2)  (stable growth)
P_0   = Σ EPS_t × PayoutRatio_t / (1+Ke)^t + EPS_n×Payout/(Ke-g2) / (1+Ke)^n
```

### 4c. 3-Stage DDM

```
Stage 1: high growth (EPS × (1+g1)^t)
Stage 2: transition (linearly declining g1→g2)
Stage 3: stable growth (g2 constant)
P_0   = Σ Stage1 + Σ Stage2 + Stage3 / (1+Ke)^(n1+n2)
```

### 4d. Key Inputs from Extraction

```
EPS current        → ddmst D18, ddm2st D41, ddm3st D85
Payout ratio      → ddmst D19, ddm2st D46, ddm3st D48
ROE               → ddm2st C49, ddm3st C51
Retention (b)     → 1 - PayoutRatio              (ddm2st C50, ddm3st C52)
g = ROE × b       → fundamental growth rate      (ddm3st C75)
EPS historical    → ddm3st D89 (5yr CAGR)
Ke                → ddmst D41: IF(direct?, Ke_direct, Rf+β×ERP)
```

---

## §5. Dividends & Shareholder Return

> **Source:** `dividends.xlsx` (6 sheets, 340 formulas, 94.1% labeled)

| Metric | Formula | Source Cell |
|---|---|---|
| Dividend Yield | DPS / Price | dividends |
| Payout Ratio | DPS / EPS | dividends |
| Retention Rate | 1 - Payout Ratio | dividends |
| FCFE | Dividends (in stable growth) | dividends |
| Historical growth | CAGR(DPS_t0, DPS_t1) | dividends |

```
Forecast:
EPS_t    → EPS_0 × (1+g)^t
DPS_t    → EPS_t × PayoutRatio_t
FCFE_t   → EPS_t × RetentionRate_t − NetCapEx − ΔWC × (1-DebtRatio)
```

---

## §6. Capital Budgeting

> **Source:** `capbudg.xlsx` (214 formulas, 99.5% labeled)

| Metric | Formula | Convention |
|---|---|---|
| NPV | Σ CF_t/(1+r)^t − I_0 | accept if NPV > 0 |
| IRR | NPV=0 → solve r | accept if IRR > WACC |
| XIRR | IRR with irregular dates | Newton-Raphson |
| Payback | cumulative CF turns positive | years |
| Discounted Payback | discounted CF turns positive | years |
| Profitability Index | PV(inflows) / I_0 | accept if PI > 1 |

---

## §7. Equity Multiples

> **Source:** `eqmult.xlsx`, `firmmult.xlsx` (data tables, 31.5% labeled)

| Multiple | Formula |
|---|---|
| PE | MarketCap / EPS |
| PB | MarketCap / BookValueEquity |
| EV/EBITDA | Enterprise Value / EBITDA |
| EV/Sales | Enterprise Value / Revenue |
| PEG | PE / ExpectedGrowthRate |

---

## §8. Real Options

> **Source:** `lboval.xlsx` (LBO), `flexval.xlsx` (flexibility)

### 8a. Black-Scholes Merton

```
d1 = (ln(S/K) + (r + σ²/2)×T) / (σ×√T)
d2 = d1 − σ×√T
N(d1), N(d2) = cumulative normal
Option Value = S×N(d1) − K×e^(−rT)×N(d2)
```

### 8b. LBO Model

```
Entry Cost  → Price × Shares + TransactionCosts
Exit Equity → EV_at_exit − RemainingDebt
LBO IRR     → solve for r: PV(ExitEquity, r, n) = EntryCost
```

### 8c. Real Option Types

| Type | Value Driver |
|---|---|
| Timing (delay) | FCFE today vs tomorrow |
| Abandon | Salvage value / stay-in value |
| Expand | Incremental PV |
| Contract | Cost savings |
| Natural resources | d1/d2 with commodity σ |

---

## §9. Synergy Valuation

> **Source:** `synergyvaluation.xlsx` (36 formulas, 100% labeled)

```
Ke          → Rf + β_syn × ERP
Synergy_WACC→ Ke×(1-D/C) + Kd×(1-t)×D/C
Revenue Syn → ΔRevenue × Margin × PV(Synergy_WACC, n)
Cost Syn    → ΔCost × PV(Synergy_WACC, n)
Tax Syn     → ΔDepreciation × t × PV(Synergy_WACC, n)
Total Syn   → Revenue Syn + Cost Syn + Tax Syn
NPV Syn     → Total Syn − AcquisitionCost
```

---

## §10. Reference Data

### 10a. Lookup Tables (Damodaran)

| Dataset | File | Records | Used By |
|---|---|---|---|
| Country CRP | wacccalc.xlsx "Country ERP" | 144 countries + 11 regions | Ke |
| Industry β_U | wacccalc.xlsx "Global industry avg" | 96 industries × 26 metrics | β_L |
| Synthetic Rating (3 types) | wacccalc.xlsx / capstruo.xlsx | 3 tables × 15 bands | Kd |
| Macro Duration | macrodur.xlsx | Annual 1984-2025, SIC 393 codes | Risk |
| Corporate Tax Rate | wacccalc.xlsx "Country risk" | 161 countries + 10 regions | NOPAT |

### 10b. Risk Metrics

| Metric | Formula | Source |
|---|---|---|
| Portfolio Variance | wᵀ × Σ × w | macrodur |
| Correlation | Cov(r_i, r_m) / (σ_i × σ_m) | macrodur |
| Duration Regression | ΔPrice/Price = −Duration × ΔYTM | macrodur |
| VaR | quantile(returns, α) | risk.xlsx |
| Downside Deviation | σ(returns < 0) | risk.xlsx |

---

## §11. Formula Semantics

### 11a. Function → Domain

| Function | Semantic | NOT Flattened As |
|---|---|---|
| VLOOKUP | Lookup: key → attribute | arithmetic |
| SUMPRODUCT | Weighted aggregation | sum |
| IF (nested) | Business rule / classification | boolean |
| NORMSDIST | Statistical distribution | lookup |
| TABLE | Sensitivity analysis | array formula |
| XIRR/IRR | Financial method | inverse NPV |

### 11b. Anti-patterns

- `VLOOKUP(...)` → `A = B` — loses reference data identity
- `SUMIFS(...)` → `A = B + C` — loses conditional semantics
- `XIRR(...)` → `NPV^(-1)` — loses iteration semantics
- `{=TABLE(...)}` → `array` — loses optimization mechanism

### 11c. Extraction Pipeline

```
Excel Cell → openpyxl → raw formula
  → resolve cell refs → row label map
  → semantic formula: =[Label A]/[Label B]
  → domain classification
```

**Script:** `.claude/archive/docs/excel/extracted_v2/re_extract.py`

---

## §12. Gaps & Open Issues

| ID | Gap | Severity | Blocker |
|---|---|---|---|
| G-01 | MV_Debt = PV(Interest, Maturity, Kd) | HIGH | PV() function not in FormulaCatalog |
| G-05 | Multi-business β_U = Σ w_i×β_i | MEDIUM | Unlevering formula not in inputs sheet |
| G-08 | Operating Lease → WACC bridge | HIGH | BA decision: VAS / IFRS 16 / Damodaran |
| G-28 | LBO IRR | HIGH | lboval.xlsx formula extraction needed |
| G-50 | Merton σ_V from σ_E | MEDIUM | equity.xlsx has only 17 formulas |

**Operating Lease BA decision required:**
```
Option A: VAS — rent = expense, no debt adjustment
Option B: IFRS 16 — ROU + liability on BS
Option C: Damodaran — analytical PV adjustment only
Option D: Support all three (configurable)
```
