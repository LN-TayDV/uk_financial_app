---
name: fn-formula
description: >-
  Python FormulaCatalog SSOT, native eval, tests test_formula_*.
  Use when formula, WACC, catalog #1-521, VM duplicate math.
disable-model-invocation: false
---

# fn-formula — Catalog Toán

Doc: `.claude/LAW.md` (precedence) · Code: `uk.fn/fn.ctx/.../dom/formula/formula_catalog.py` **#1–521**.

**MUST NOT:** đụng UI · đổi số kết quả (bug có test vàng mới đổi) · copy formula vào `*.a.vm.ts` khi đã có #ID.

---

## §0. Architecture

```
fn.ctx/func/       = Shared Calculation Kernel (R-101 Generic · R-105.2)
fn.ctx/*/dom/      = Bounded Contexts (R-103 entities, R-110 calculations)
formula/native/*.py = one function per file (input → output)
formula/eval/*      = ID → function mapping
formula_module.py   = 27 enum matching 27 sub-packages (verified 2026-10-04)
```

**Sources (step-1 v3):** 37 Damodaran workbooks · 223 sheets · 7,399/8,235 labeled (89.8%) · 2,460 unique labels

---

## §1. Returns & Performance

> Source: `macrodur.xlsx` (Risk) · `risk.xlsx`

```
XIRR   = IRR(irregular dates)              Newton-Raphson, tol=1e-10, max=100
CAGR   = (End/Begin)^(1/Years) − 1        Years = (end−begin)/365.25
TWR    = Π(1+R_sub) − 1                   Geometric linking
MWR    = IRR(regular periods)              = XIRR with uniform dates
Alpha  = R_p − (Rf + β×ERP)               Excess return vs CAPM benchmark
Sharpe = (R_p − Rf) / σ_p                 Annualized, risk-free = 10Y bond
IR     = (R_p − R_b) / σ(R_p − R_b)       Active return / tracking error
```

---

## §2. WACC Chain

### 2a. Cost of Capital

> Source: `wacccalc.xlsx` (254 labeled, 95.3%) · `capstruo.xlsx`

```
Rf         → Treasury yield / Damodaran ERP website
ERP        → Damodaran ERP website
CRP        → wacccalc "Country risk" (154 countries + 11 regions)
β_U        → wacccalc "Global industry averages" (96 industries × 26 metrics)
ICR        → EBIT / Interest Expense
Rating     → lookup(ICR, 15-band table, by firm type)
Spread     → lookup(Rating, spread table)
Kd         → Rf + Spread
β_L        → β_U × (1 + D/E × (1−t))         [Hamada — wacccalc CoC C59]
Ke         → Rf + β_L × (ERP + CRP)
MV_Debt    → PV(Interest, Maturity, Kd)        [circular → iteration]
MV_Equity  → Price × Shares
WACC       → E/(D+E)×Ke + D/(D+E)×Kd×(1−t)   [wacccalc CoC E64]
```

### 2b. Downstream

> Source: `fcfeginzu.xlsx` (FCFF) · `fcfe2st.xlsx` (FCFE)

```
NOPAT  → EBIT × (1−t)
FCFF   → NOPAT + D&A − ΔNWC − CapEx
FCFE   → FCFF − Net Borrowing + ΔDebt
TV     → FCFF_n × (1+g) / (WACC − g)
EV     → Σ FCFF/(1+WACC)^t + TV/(1+WACC)^n
Equity → EV − MV_Debt + Excess Cash
```

### 2c. Synthetic Rating Tables

```
Large non-financial  → wacccalc.xlsx  Sheet: Synthetic rating  Range: A18:D33
Small / risky        → wacccalc.xlsx  Sheet: Synthetic rating  Range: A38:D52
Infrastructure       → capstru.xlsx   Sheet: Default Spreads    Range: A52:D66
```

**ICR → Rating chain:** `wacccalc` Type 1 = large mfg/non-fin · `capstruo` Type 3 = large financial
Full 60-band tables: `.claude/step1/reference_data_damodaran.md §1`

---

## §3. EVA Chain

> Source: `fcffeva.xlsx` (383 formulas, 94.5% labeled)

```
NOPAT   → EBIT × (1−t)
CI_prev → Capital Invested (prior year)
ROIC    → NOPAT / CI_prev
Spread  → ROIC − WACC
EVA     → NOPAT − WACC × CI_prev                [#155]
EVA_TV  → EVA_n × (1+g) / (WACC − g)
PV(EVA) → Σ EVA_t/(1+WACC)^t + EVA_TV/(1+WACC)^n
```

**Formula:** `EVA = NOPAT − Capital × WACC` → FormulaCatalog pending.

---

## §4. DDM — Dividend Discount Model

> Source: `ddmst.xlsx` (Gordon) · `ddm2st.xlsx` (2-stage) · `ddm3st.xlsx` (3-stage)

### 4a. Gordon Growth (1-stage)

```
DPS    → EPS × PayoutRatio
Ke     → Rf + β × ERP
P_0    → DPS_1 / (Ke − g)                     [#160]
      = [EPS × PayoutRatio × (1+g)] / (Ke − g)
```

### 4b. 2-Stage DDM

```
Stage 1: EPS_t = EPS_0 × (1+g1)^t             (high growth, t=1..n)
Stage 2: terminal value = EPS_n / (Ke − g2)
P_0    = Σ EPS_t × Payout_t / (1+Ke)^t
         + EPS_n × Payout_n / (Ke − g2) / (1+Ke)^n
```

### 4c. 3-Stage DDM

```
Stage 1 → high growth: EPS × (1+g1)^t
Stage 2 → transition: linearly declining g1→g2
Stage 3 → stable growth: g2 constant
P_0     = Σ Stage1 + Σ Stage2 + Stage3 / (1+Ke)^(n1+n2)
```

### 4d. Key Inputs

```
EPS current        → ddmst D18, ddm2st D41, ddm3st D85
Payout ratio      → ddmst D19, ddm2st D46, ddm3st D48
ROE               → ddm2st C49, ddm3st C51
Retention (b)     → 1 − PayoutRatio              (ddm2st C50, ddm3st C52)
g = ROE × b       → fundamental growth rate      (ddm3st C75)
EPS historical    → ddm3st D89 (5yr CAGR)
Ke                → ddmst D41: IF(direct?, Ke_direct, Rf+β×ERP)
```

---

## §5. Dividends & Shareholder Return

> Source: `dividends.xlsx` (340 formulas, 94.1% labeled)

**Metrics:** DPS/Price · DPS/EPS · 1−PayoutRatio · FCFE (stable growth) · CAGR(DPS_t0, DPS_t1)

**Forecast:**
```
EPS_t   → EPS_0 × (1+g)^t
DPS_t   → EPS_t × PayoutRatio_t
FCFE_t  → EPS_t × RetentionRate_t − NetCapEx − ΔWC × (1−DebtRatio)
```

---

## §6. Capital Budgeting

> Source: `capbudg.xlsx` (214 formulas, 99.5% labeled)

```
NPV     → Σ CF_t/(1+r)^t − I_0              accept if NPV > 0
IRR     → NPV=0 → solve r                    accept if IRR > WACC
XIRR    → IRR with irregular dates           Newton-Raphson
Payback → cumulative CF turns positive        years
Disc. Payback → discounted CF turns positive  years
PI      → PV(inflows) / I_0                  accept if PI > 1
```

---

## §7. Risk Metrics

> Source: `macrodur.xlsx` (1,924 labeled) · `risk.xlsx` (422 labeled)

```
Sharpe Ratio       = (R_p − R_f) / σ_p
Beta               = Cov(R_i, R_m) / Var(R_m)
Correlation        = Cov(R_i, R_j) / (σ_i × σ_j)
Portfolio Variance  = wᵀ × Σ × w
VaR                = quantile(returns, α)
Downside Deviation = σ(returns < 0)
Duration           = ΔPrice/Price = −Duration × ΔYTM
```

---

## §8. Equity Multiples

> Source: `eqmult.xlsx` (data tables, 31.5% labeled)

```
PE       = MarketCap / EPS
PB       = MarketCap / BookValueEquity
EV/EBITDA = Enterprise Value / EBITDA
EV/Sales = Enterprise Value / Revenue
PEG      = PE / ExpectedGrowthRate
```

---

## §9. Real Options

> Source: `lboval.xlsx` (535 formulas, 99.6%) · `flexval.xlsx` · `natres.xlsx`

### 9a. Black-Scholes Merton

```
d1 = (ln(S/K) + (r + σ²/2)×T) / (σ×√T)
d2 = d1 − σ×√T
N(d1), N(d2) = cumulative normal
Option Value = S×N(d1) − K×e^(−rT)×N(d2)
```

### 9b. LBO Model

```
Entry Cost  → Price × Shares + TransactionCosts
Exit Equity → EV_at_exit − RemainingDebt
LBO IRR     → solve for r: PV(ExitEquity, r, n) = EntryCost
```

### 9c. Real Option Types

```
Timing (delay)    → FCFE today vs tomorrow
Abandon           → Salvage value / stay-in value
Expand            → Incremental PV
Contract          → Cost savings
Natural resources → d1/d2 with commodity σ
```

---

## §10. Synergy Valuation

> Source: `synergyvaluation.xlsx` (36 formulas, 100% labeled)

```
Ke           → Rf + β_syn × ERP
Synergy_WACC → Ke×(1−D/C) + Kd×(1−t)×D/C
Revenue Syn  → ΔRevenue × Margin × PV(Synergy_WACC, n)
Cost Syn     → ΔCost × PV(Synergy_WACC, n)
Tax Syn      → ΔDepreciation × t × PV(Synergy_WACC, n)
Total Syn    → Revenue Syn + Cost Syn + Tax Syn
NPV Syn      → Total Syn − AcquisitionCost
```

---

## §11. Reference Data

### 11a. Damodaran Lookup Tables

```
Country CRP      → wacccalc "Country ERP"     154 countries + 11 regions
Industry β_U     → wacccalc "Global industry avg"  96 industries × 26 metrics
Synthetic Rating → wacccalc / capstruo        4 firm types × 15 ICR bands
Macro Duration   → macrodur.xlsx             Annual 1984-2025, SIC 393 codes
Corporate Tax    → wacccalc "Country risk"    161 countries + 10 regions
```

Full data: `.claude/step1/reference_data_damodaran.md` (JSON: `reference_data_damodaran.json`)

### 11b. Formula Function → Domain Semantic

```
VLOOKUP          → Lookup: key → attribute
SUMPRODUCT        → Weighted aggregation
IF (nested)      → Business rule / classification
NORMSDIST        → Statistical distribution
TABLE            → Sensitivity analysis
XIRR/IRR         → Financial method (not inverse NPV)
```

**Anti-patterns:**
- `VLOOKUP(...)` → `A = B` — loses reference data identity
- `SUMIFS(...)` → `A = B + C` — loses conditional semantics
- `XIRR(...)` → `NPV^(-1)` — loses iteration semantics

---

## §12. Gaps & Open Issues

```
G-01  MV_Debt = PV(Interest, Maturity, Kd)     HIGH    PV() not in FormulaCatalog
G-05  Multi-business β_U = Σ w_i×β_i          MEDIUM  Unlevering not in inputs sheet
G-08  Operating Lease → WACC bridge             HIGH    BA: VAS / IFRS 16 / Damodaran
G-28  LBO IRR                                  HIGH    lboval.xlsx extraction needed
G-50  Merton σ_V from σ_E                     MEDIUM  equity.xlsx only 17 formulas
```

**Operating Lease BA decision required:**
```
A: VAS        — rent = expense, no debt adjustment
B: IFRS 16    — ROU + liability on BS
C: Damodaran  — analytical PV adjustment only
D: Support all three (configurable)
```
