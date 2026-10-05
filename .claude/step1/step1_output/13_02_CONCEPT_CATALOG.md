# 02 — CONCEPT CATALOG: Financial Concepts from Damodaran Workbooks

> **Artifact**: 02_CONCEPT_CATALOG
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Scope**: All concepts extracted from 41 workbooks, 2,500+ formulas, 58,000+ cells
> **Status**: Initial catalog from extraction data

---

## §1. CONCEPT BY FINANCIAL METHOD

### FM-01: Optimal Capital Structure (DCF)

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Optimal D/C Ratio** | Capital structure that maximizes Enterprise Value | `EV = f(D/C)` maximized | capstru.xlsx Optimal CS | ✅ |
| **Market Value of Equity** | Stock price × Shares outstanding | `MVE = Price × Shares` | capstru.xlsx | ✅ |
| **Market Value of Debt** | PV of debt cash flows at WACC | `MVD = Σ Interest_t / (1+WACC)^t` | capstru.xlsx B54 | ✅ |
| **Hamada Beta** | Levered beta from unlevered beta | `β_U (unlevered beta at 0% D/C) from capstru.xlsx B50 | ✅ |
| **WACC (Optimal)** | Min cost of capital at optimal structure | `WACC = w_e × K_e + w_d × K_d × (1−t)` | capstru.xlsx | ✅ |
| **Debt/Equity Ratio** | Book or market D/E | `D/E = MV_Debt / MV_Equity` | capstru.xlsx | ✅ |
| **Enterprise Value** | MVE + MVD + Preferred − Cash | `EV = MVE + MVD − Cash` | capstru.xlsx | ✅ |
| **Tax Shield** | Benefit of debt on taxes | `TS = Interest × t` | capstru.xlsx | ✅ |
| **Interest Coverage Ratio** | EBIT / Interest | `ICR = EBIT / Interest` | capstru.xlsx D7 | ✅ |
| **Equity Risk Premium (ERP)** | Market return − Risk-free rate | `ERP = R_m − R_f` | capstru.xlsx | ✅ |
| **Cost of Equity (CAPM)** | Risk-free + Beta × ERP | `K_e = R_f + β_L × ERP` | capstru.xlsx | ✅ |
| **Synthetic Rating** | Rating estimated from ICR | `Rating = VLOOKUP(ICR, table)` | capstru.xlsx | ✅ |
| **Default Spread** | Credit spread by rating | `Spread = VLOOKUP(Rating, spreads)` | capstru.xlsx | ✅ |
| **Cost of Debt (pre-tax)** | Risk-free + Default Spread | `K_d = R_f + Spread` | capstru.xlsx D10 | ✅ |
| **Operating Lease PV** | Debt equivalent of lease commitments | `PV = Σ CF_t / (1+r)^t` | capstru.xlsx C33 | ✅ |
| **163j Constraint** | Interest deduction limit (30% EBIT) | `Max Interest = 0.30 × EBIT` | capstru.xlsx B30-B32 | ✅ |

---

### FM-02: FCFF Valuation (Multi-stage DCF)

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Free Cash Flow to Firm (FCFF)** | Cash available to all capital providers | `FCFF = NOPAT + D&A − ΔNWC − CapEx` | fcffginzu.xlsx | ✅ |
| **NOPAT** | Net Operating Profit After Tax | `NOPAT = EBIT × (1−t)` | fcffginzu.xlsx | ✅ |
| **Terminal Value (Gordon)** | PV of perpetual cash flows | `TV = FCF_n × (1+g) / (WACC−g)` | fcffginzu.xlsx | ✅ |
| **Terminal Value (EV/EBIT mult)** | Exit multiple approach | `TV = EBIT_n × multiple` | fcffginzu.xlsx | ✅ |
| **Enterprise Value (DCF)** | PV of FCFF + PV of TV | `EV = Σ FCFF_t/(1+WACC)^t + TV/(1+WACC)^n` | fcffginzu.xlsx | ✅ |
| **Equity Value (DCF)** | EV − Net Debt | `Equity = EV − Net Debt` | fcffginzu.xlsx | ✅ |
| **Implied Price** | Equity / Shares outstanding | `Price = Equity / Shares` | fcffginzu.xlsx | ✅ |
| **EVA (Economic Value Added)** | Spread × Invested Capital | `EVA = (ROIC − WACC) × IC` | fcffginzu.xlsx | ✅ |
| **Spread** | ROIC − WACC | `Spread = ROIC − WACC` | fcffginzu.xlsx | ✅ |
| **Invested Capital** | Net operating assets | `IC = Debt + Equity − Cash` | fcffginzu.xlsx | ✅ |
| **ROIC** | Return on Invested Capital | `ROIC = NOPAT / IC` | fcffginzu.xlsx | ✅ |
| **WACC (Multi-stage)** | Different WACC per growth phase | `WACC_t = f(growth_rate_t)` | fcffginzu.xlsx | ✅ |
| **Free Cash Flow to Equity (FCFE)** | FCFF − Interest × (1−t) + Net Borrowing | `FCFE = FCFF − Interest × (1−t) + ΔDebt` | fcffginzu.xlsx | ✅ |
| **Dividend Discount Model** | PV of expected dividends | `V = Σ D_t / (1+K_e)^t` | fcffginzu.xlsx | ✅ |
| **FCFE Payout Ratio** | FCFE / Net Income | `Payout = FCFE / NI` | fcffginzu.xlsx | ✅ |

---

### FM-03: Black-Scholes / Merton Option

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Equity as Call Option** | Equity = call on firm assets | `E = Call(S, K, r, q, T, σ)` | fcffginzu.xlsx B20-B26 | ✅ |
| **d1** | BS intermediate | `d1 = [ln(S/K) + (r+q+σ²/2)×T] / (σ×√T)` | fcffginzu.xlsx B20 | ✅ |
| **d2** | BS intermediate | `d2 = d1 − σ×√T` | fcffginzu.xlsx B23 | ✅ |
| **N(d1), N(d2)** | Cumulative normal distribution | `N(x) = Φ(x)` | fcffginzu.xlsx B21, B24 | ✅ |
| **Call Value** | BS call formula | `C = S×e^(−qT)×N(d1) − K×e^(−rT)×N(d2)` | fcffginzu.xlsx C26 | ✅ |
| **Default Probability** | Merton PD | `PD = 1 − N(d2)` | fcffginzu.xlsx | ✅ |
| **Distance to Default** | How far firm is from default | `DD = (ln(S/K) + (r+σ²/2)×T) / (σ×√T)` | fcffginzu.xlsx | ✅ |
| **Volatility (σ)** | Annualized stock return std dev | `σ = √(252) × daily σ` | fcffginzu.xlsx | ✅ |
| **Risk-free Rate (r)** | Government bond yield | `r = R_f` | fcffginzu.xlsx | ✅ |
| **Dividend Yield (q)** | Annual dividend / price | `q = D / S` | fcffginzu.xlsx | ✅ |
| **Strike Price (K)** | Face value of debt | `K = Total Debt` | fcffginzu.xlsx | ✅ |
| **Asset Value (S)** | Firm asset value | `S = MVE + MVD` | fcffginzu.xlsx | ✅ |

---

### FM-04: Capital Budgeting

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Net Present Value (NPV)** | PV of inflows − PV of outflows | `NPV = Σ CF_t / (1+r)^t` | capbudg.xls | ✅ |
| **Internal Rate of Return (IRR)** | Rate where NPV = 0 | `0 = Σ CF_t / (1+IRR)^t` | capbudg.xls | ✅ |
| **Payback Period** | Time to recover initial investment | `Σ CF_t ≥ Initial` | capbudg.xls | ✅ |
| **Discounted Payback** | Time with discounting | `Σ CF_t/(1+r)^t ≥ Initial` | capbudg.xls | ✅ |
| **Profitability Index** | PV of inflows / Initial | `PI = PV_inflows / Initial` | capbudg.xls | ✅ |
| **Modified IRR (MIRR)** | Reinvest at cost of capital | `MIRR = (FV_pos/(PV_neg))^(1/n) − 1` | capbudg.xls | ✅ |
| **DDB Depreciation** | Double-declining balance | `DDB_t = 2/N × BookValue_{t-1}` | capbudg.xls | ✅ |
| **Straight-line Depreciation** | Equal annual depreciation | `SL_t = (Cost − Salvage) / N` | capbudg.xls | ✅ |
| **Salvage Value** | End-of-life asset value | `Salvage = estimate` | capbudg.xls | ✅ |

---

### FM-05: LBO Valuation

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Equity IRR (LBO)** | Sponsor return on equity | `IRR(Equity CF)` | lboval.xls | ✅ |
| **MOIC** | Multiple on Invested Capital | `MOIC = Exit Value / Equity Invested` | lboval.xls | ✅ |
| **Entry EBITDA** | EBITDA at acquisition | `EBITDA = EBIT + D&A` | lboval.xls | ✅ |
| **Exit EBITDA** | EBITDA at exit year | `EBITDA_n` | lboval.xls | ✅ |
| **EV/EBITDA Exit Multiple** | Multiple applied at exit | `Exit EV = EBITDA_n × Multiple` | lboval.xls | ✅ |
| **Debt Paydown** | Annual principal repayment | `ΔDebt = Annual payment` | lboval.xls | ✅ |
| **Cash Sweep** | Excess cash to repay debt | `Sweep = min(FCF, Excess)` | lboval.xls | ✅ |
| **Debt Service Coverage** | CF / Debt service | `DSCR = CF / (Interest + Principal)` | lboval.xls | ✅ |
| **Senior Debt** | First-lien debt tranche | `Senior = X% × EV` | lboval.xls | ✅ |
| **Mezzanine Debt** | Subordinated debt | `Mezz = Y% × EV` | lboval.xls | ✅ |
| **Entry Multiple** | EV/EBITDA at purchase | `Entry = EV_0 / EBITDA_0` | lboval.xls | ✅ |

---

### FM-06: DDM (Dividend Discount Model)

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Gordon Growth (Stable)** | Single-stage DDM | `V = D_1 / (K_e − g)` | ddmst.xls | ✅ |
| **Two-Stage DDM** | High-growth + stable | `V = Σ D_t/(1+K_e)^t + TV/(1+K_e)^n` | ddm2st.xls | ✅ |
| **Three-Stage DDM** | Three growth phases | `V = Σ D_t/(1+K_e)^t + Σ D_t/(1+K_e)^t + TV` | ddm3st.xls | ✅ |
| **Dividend Growth Rate (g)** | Expected dividend growth | `g = ROE × Retention` | ddm*.xls | ✅ |
| **Retention Ratio** | Retained earnings / NI | `b = (NI − Div) / NI` | ddm*.xls | ✅ |
| **Required Return (K_e)** | CAPM or DDM-implied | `K_e = D_1/P_0 + g` | ddm*.xls | ✅ |
| **Implied Growth** | Growth rate from K_e | `g_implied = K_e − D_1/P_0` | ddm*.xls | ✅ |
| **Trailing Dividend Yield** | Current yield | `Yield = D_0 / P_0` | ddm*.xls | ✅ |

---

### FM-07: FCFF/FCFE Multi-stage

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Stable Growth FCFF** | Gordon growth for FCFF | `TV = FCF_n × (1+g) / (WACC−g)` | fcffst.xls | ✅ |
| **Two-Stage FCFF** | High-growth + terminal | `EV = Σ FCFF_t/(1+WACC)^t + TV/(1+WACC)^n` | fcff2st.xls | ✅ |
| **Two-Stage FCFE** | FCFE DDM | `Equity = Σ FCFE_t/(1+K_e)^t + TV/(1+K_e)^n` | fcfe2st.xls | ✅ |
| **Three-Stage FCFE** | Three FCFE growth phases | `Equity = Σ FCFE_t/(1+K_e)^t` | fcfe3st.xls | ✅ |
| **EPS Growth** | Earnings per share growth | `g_EPS = ROE × b` | fcff*.xls | ✅ |
| **FCF Conversion** | FCFF / Net Income | `Conversion = FCFF / NI` | fcff*.xls | ✅ |

---

### FM-08: Real Options

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Option Value** | Value of flexibility | `Option = BS_Call − PV(Certain)` | optst/optlt.xls | ✅ |
| **Abandonment Option** | Exit project at salvage | `Abandon = max(Continue, Salvage)` | abandon.xls | ✅ |
| **Expansion Option** | Scale up if favorable | `Expand = max(Expand, Base)` | expand.xls | ✅ |
| **Delay Option** | Wait before investing | `Delay = max(Invest now, Invest later)` | delay.xls | ✅ |
| **Natural Resource Option** | Extract or defer | `Natural Res = Call on reserves` | natres.xls | ✅ |
| **Warrant Value** | Diluted equity option | `Warrant = BS_Call × W/(S−W)` | warrant.xls | ✅ |
| **Delta** | Option price sensitivity | `Δ = ∂V/∂S = N(d1)` | opt*.xls | ✅ |
| **Gamma** | Delta sensitivity | `Γ = ∂²V/∂S²` | opt*.xls | ✅ |
| **Theta** | Time decay | `Θ = −∂V/∂T` | opt*.xls | ✅ |
| **Vega** | Volatility sensitivity | `ν = ∂V/∂σ` | opt*.xls | ✅ |
| **Rho** | Rate sensitivity | `ρ = ∂V/∂r` | opt*.xls | ✅ |

---

### FM-09: Multiples Valuation

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **EV/EBITDA** | Enterprise value multiple | `EV = EBITDA × Multiple` | eqmult.xls | ✅ |
| **P/E (Price/Earnings)** | Price multiple | `P/E = Price / EPS` | eqmult.xls | ✅ |
| **P/B (Price/Book)** | Book value multiple | `P/B = Price / Book per share` | eqmult.xls | ✅ |
| **P/S (Price/Sales)** | Revenue multiple | `P/S = Price / Revenue per share` | eqmult.xls | ✅ |
| **EV/Sales** | Sales multiple | `EV = Sales × Multiple` | firmmult.xls | ✅ |
| **EV/EBIT** | Operating income multiple | `EV = EBIT × Multiple` | firmmult.xls | ✅ |
| **PEG Ratio** | P/E to growth | `PEG = (P/E) / g` | eqmult.xls | ✅ |
| **Implied Multiple** | From DCF → implied market multiple | `Multiple = DCF_Value / Metric` | firmmult.xls | ✅ |

---

### FM-10: Implied Risk Metrics

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Implied Equity Risk Premium** | ERP from current price | `P_0 = f(ERP)` → solve ERP | implprem.xls | ✅ |
| **Implied Cost of Equity** | K_e from current price | `K_e = D_1/P_0 + g` | implprem.xls | ✅ |
| **Historical ERP** | ERP from past data | `ERP = mean(R_m − R_f)` | risk.xls | ✅ |
| **Historical Beta** | Regression beta | `β = Cov(R_i,R_m) / Var(R_m)` | risk.xls | ✅ |
| **Real Risk-free Rate** | Nominal − Inflation | `R_real = (1+R_nom)/(1+i) − 1` | risk.xls | ✅ |
| **Country ERP** | Country-specific equity risk premium | `ERP_country = ERP_base + CRP` | fcfeginzu.xls | ✅ |
| **GDP-weighted CRP** | Weighted by country GDP | `CRP_w = Σ(GDP_i/GDP_total) × CRP_i` | wacccalc.xls | ✅ |

---

### FM-11: Risk Metrics

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Standard Deviation (σ)** | Return volatility | `σ = √[Σ(r_i − μ)²/(n−1)]` | risk.xls | ✅ |
| **Variance** | Square of std dev | `σ²` | risk.xls | ✅ |
| **Correlation** | Return co-movement | `ρ = Cov(X,Y)/(σ_X × σ_Y)` | risk.xls | ✅ |
| **Covariance** | Joint return variability | `Cov = Σ(r_X − μ_X)(r_Y − μ_Y)/(n−1)` | risk.xls | ✅ |
| **Sharpe Ratio** | Risk-adjusted return | `SR = (R_p − R_f) / σ_p` | risk.xls | ✅ |
| **Sortino Ratio** | Downside risk-adjusted | `Sortino = (R_p − MAR) / σ_down` | risk.xls | ✅ |
| **Beta (β)** | Systematic risk | `β = Cov(R_i,R_m) / Var(R_m)` | risk.xls | ✅ |
| **Alpha** | Excess return | `α = R_p − (R_f + β×ERP)` | risk.xls | ✅ |
| **Tracking Error** | Active return volatility | `TE = σ(R_p − R_b)` | risk.xls | ✅ |
| **Information Ratio** | α / Tracking Error | `IR = α / TE` | risk.xls | ✅ |
| **Value at Risk (VaR)** | Maximum loss at confidence | `VaR = μ − z_α × σ` | risk.xls | ✅ |
| **Conditional VaR (CVaR)** | Expected shortfall | `CVaR = E[L | L > VaR]` | risk.xls | ✅ |
| **Maximum Drawdown** | Largest peak-to-trough | `MDD = (Trough − Peak) / Peak` | risk.xls | ✅ |
| **Treynor Ratio** | β-adjusted return | `TR = (R_p − R_f) / β` | risk.xls | ✅ |
| **Jensen's Alpha** | CAPM abnormal return | `α_J = R_p − [R_f + β(R_m−R_f)]` | risk.xls | ✅ |

---

### FM-12: Leverage & Capital Structure

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Debt/Capital Ratio** | Proportion of debt | `D/C = MV_Debt / (MV_Debt + MV_Equity)` | levbeta.xls | ✅ |
| **Debt/Equity Ratio** | Leverage ratio | `D/E = MV_Debt / MV_Equity` | levbeta.xls | ✅ |
| **Unlevered Beta (β_U)** | Beta without leverage | `β_U = β_L / (1 + D/E × (1−t))` | levbeta.xls | ✅ |
| **Levered Beta (β_L)** | Beta with leverage | `β_L = β_U × (1 + D/E × (1−t))` | levbeta.xls | ✅ |
| **Hamada Equation** | Re-levering formula | `β_L = β_U × (1 + (1−t) × D/E)` | levbeta.xls | ✅ |
| **Asset Beta (β_A)** | Unlevered beta | `β_A = β_L / (1 + D/E)` | levbeta.xls | ✅ |
| **Equity Risk from Debt** | β increase from leverage | `Δβ = β_L − β_U` | levbeta.xls | ✅ |

---

### FM-13: Binomial Default Model

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Default Probability** | Annual default risk | `p_default = f(leverage, volatility)` | fcffsimpleginzu.xlsx | ✅ |
| **Failure Rate** | Binomial cascade | `p_n = p_{n-1} − default_step` | fcffsimpleginzu.xlsx | ✅ |
| **Survival Probability** | Probability of not defaulting | `p_survive = 1 − p_default` | fcffsimpleginzu.xlsx | ✅ |
| **Binomial Tree** | Multi-period lattice | `p_up, p_down = f(σ, Δt)` | fcffsimpleginzu.xlsx | ✅ |
| **Risk-neutral Probability** | Probability under risk-neutral measure | `p* = (1+r − d) / (u − d)` | fcffsimpleginzu.xlsx | ✅ |
| **Up Factor (u)** | Price up movement | `u = e^(σ×√Δt)` | fcffsimpleginzu.xlsx | ✅ |
| **Down Factor (d)** | Price down movement | `d = 1/u` | fcffsimpleginzu.xlsx | ✅ |

---

### FM-14: Earnings & Normalization

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Normalized EPS** | Cyclically adjusted earnings | `EPS_norm = Avg(EBIT_last_5yr) × margin` | fcffginzu.xlsx | ✅ |
| **EBITDA** | Earnings before interest, tax, D&A | `EBITDA = EBIT + D&A` | fcffginzu.xlsx | ✅ |
| **EBIT** | Operating earnings | `EBIT = Revenue − OpEx` | fcffginzu.xlsx | ✅ |
| **D&A** | Depreciation & Amortization | `D&A = D + A` | fcffginzu.xlsx | ✅ |
| **CapEx** | Capital expenditures | `CapEx = cash outflow for assets` | fcffginzu.xlsx | ✅ |
| **Change in NWC** | Working capital movement | `ΔNWC = NWC_t − NWC_{t-1}` | fcffginzu.xlsx | ✅ |
| **R&D Adjustment** | Capitalize R&D as asset | `R&D_expense → R&D_capital` | fcffginzu.xlsx | ✅ |
| **Operating Lease Adjustment** | Capitalize leases | `PV(leases) → Debt equivalent` | fcffginzu.xlsx | ✅ |
| **One-time Items** | Extraordinary items adjustment | `Adj = NI − one_time` | fcffginzu.xlsx | ✅ |

---

### FM-15: Valuation Metrics

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Intrinsic Value** | DCF-derived equity value | `V = Σ FCF_t/(1+WACC)^t + TV` | fcffginzu.xlsx | ✅ |
| **Price Target** | Intrinsic per share | `Target = V / Shares` | fcffginzu.xlsx | ✅ |
| **Margin of Safety** | Discount to intrinsic | `MOS = (V − P) / V` | fcffginzu.xlsx | ✅ |
| **Bull Case** | Upside scenario | `Bull = V × (1 + Δ_revenue)` | fcffginzu.xlsx | ✅ |
| **Bear Case** | Downside scenario | `Bear = V × (1 − Δ_revenue)` | fcffginzu.xlsx | ✅ |
| **Earnings Power Value (EPV)** | Normalized earnings × multiple | `EPV = Normalized NI / (WACC − g)` | fcffsimpleginzu.xlsx | ✅ |
| **EPV vs DCF Premium** | Hybrid valuation | `V = w_EPV × EPV + w_DCF × DCF` | fcffsimpleginzu.xlsx | ✅ |
| **Relative Value** | vs comparable multiples | `Rel_V = Multiple × Metric` | eqmult.xls | ✅ |

---

### FM-16: Synergy Valuation

| Concept | Definition | Formula | Source | Status |
|---|---|---|---|---|
| **Standalone Value** | Each firm separately | `V_standalone = V_A + V_B` | synergyvaluation.xls | ✅ |
| **Combined Value** | Merged entity value | `V_combined` | synergyvaluation.xls | ✅ |
| **Synergy Value** | Value created from merger | `Synergy = V_combined − V_standalone` | synergyvaluation.xls | ✅ |
| **Revenue Synergy** | Additional revenue | `ΔRev = f(cross_sell, pricing)` | synergyvaluation.xls | ✅ |
| **Cost Synergy** | Cost savings | `ΔCost = headcount + overhead` | synergyvaluation.xls | ✅ |
| **Revenue Synergy CF** | FCF from revenue | `CF_rev = ΔRev × margin` | synergyvaluation.xls | ✅ |
| **NPV of Synergy** | PV of synergy cash flows | `NPV_syn = Σ CF_syn_t/(1+WACC)^t` | synergyvaluation.xls | ✅ |
| **Synergy IRR** | IRR of synergy CFs | `IRR(CF_syn) > hurdle` | synergyvaluation.xls | ✅ |

---

## §2. REFERENCE DATA CONCEPTS

### Country Risk

| Concept | Definition | Source | Status |
|---|---|---|---|
| **Default Spread** | Country bond spread over US Treasury | wacccalc.xls Country Risk | ✅ |
| **Equity Risk Premium (ERP)** | Country-specific market risk premium | wacccalc.xls Country ERP | ✅ |
| **Country Risk Premium (CRP)** | Additional premium for country risk | wacccalc.xls | ✅ |
| **Adj. Default Spread** | Adjusted for country size | wacccalc.xls | ✅ |
| **Total Risk Premium** | ERP including country risk | wacccalc.xls | ✅ |
| **GDP (billions)** | Country economic size | wacccalc.xls | ✅ |
| **Region** | Geographic classification | wacccalc.xls | ✅ |

### Industry Metrics

| Concept | Definition | Source | Status |
|---|---|---|---|
| **Unlevered Beta (β_U)** | Beta without leverage | wacccalc.xls Industry Averages | ✅ |
| **Levered Beta (β_L)** | Levered beta | wacccalc.xls | ✅ |
| **Cost of Equity (CAPM)** | R_f + β × ERP | wacccalc.xls | ✅ |
| **Pre-tax Cost of Debt** | Cost of debt by industry | wacccalc.xls | ✅ |
| **Cost of Capital (WACC)** | Industry WACC | wacccalc.xls | ✅ |
| **Debt/Capital** | Leverage by industry | wacccalc.xls | ✅ |
| **ROE** | Return on equity by industry | wacccalc.xls | ✅ |
| **Dividend Payout** | Dividend/NI by industry | wacccalc.xls | ✅ |
| **Reinvestment Rate** | CapEx/NI by industry | wacccalc.xls | ✅ |
| **EV/Sales** | Enterprise value multiple | wacccalc.xls | ✅ |
| **EV/EBITDA** | EBITDA multiple | wacccalc.xls | ✅ |
| **EV/EBIT** | EBIT multiple | wacccalc.xls | ✅ |
| **Price/Book** | Book value multiple | wacccalc.xls | ✅ |
| **Trailing PE** | Price/earnings ratio | wacccalc.xls | ✅ |
| **Pre-tax Operating Margin** | EBIT/Revenue | wacccalc.xls | ✅ |
| **After-tax ROC** | Return on capital | wacccalc.xls | ✅ |
| **Avg Effective Tax Rate** | Tax/EBT by industry | wacccalc.xls | ✅ |
| **Annual Revenue Growth (5yr)** | Historical growth | wacccalc.xls | ✅ |
| **Std Dev in Stock Price** | Return volatility | wacccalc.xls | ✅ |
| **Non-cash WC %** | Working capital intensity | wacccalc.xls | ✅ |
| **CapEx %** | Capital intensity | wacccalc.xls | ✅ |
| **Net CapEx %** | Net capital spending | wacccalc.xls | ✅ |

### Tax Rates

| Concept | Definition | Source | Status |
|---|---|---|---|
| **Marginal Tax Rate** | Rate on last dollar of income | wacccalc.xls Country Risk | ✅ |
| **Effective Tax Rate** | Tax/EBT actual rate | wacccalc.xls | ✅ |
| **Statutory Rate** | Legal tax rate | wacccalc.xls | ✅ |

---

## §3. CONCEPT → FORMULA MAPPING

| Concept | Formula ID | File | Cell | Verified |
|---|---|---|---|---|
| Hamada β_L | G-06 | capstru.xlsx | B50 | ✅ |
| ICR | G-02 | capstru.xlsx | D7 | ✅ |
| Synthetic Rating | G-02 | capstru.xlsx | D8 | ✅ |
| Default Spread | G-03 | capstru.xlsx | D9 | ✅ |
| Kd | G-03 | capstru.xlsx | D10 | ✅ |
| Operating Lease PV | CM-11 | capstru.xlsx | C33 | ✅ |
| BS d1 | FM-09 | fcffginzu.xlsx | B20 | ✅ |
| BS d2 | FM-09 | fcffginzu.xlsx | B23 | ✅ |
| BS N(d1) | FM-09 | fcffginzu.xlsx | B21 | ✅ |
| BS N(d2) | FM-09 | fcffginzu.xlsx | B24 | ✅ |
| BS Call Value | FM-09 | fcffginzu.xlsx | C26 | ✅ |
| Weighted ERP | CM-09 | fcffginzu.xlsx | K5 | ✅ |
| Binomial cascade | FM-13 | fcffsimpleginzu.xlsx | C19 | ✅ |
| MV_Debt | G-01 | capstru.xlsx | B54 | ✅ |

---

## §4. GAP ANALYSIS

| Concept | Expected Source | Status | Gap |
|---|---|---|---|
| WACC calculation formula | wacccalc.xls | ⚠️ xlrd only | Cell values known, formula text not extracted |
| IRR calculation | capbudg.xls | ⚠️ xlrd only | Method known, formula not extracted |
| β_U unlevering formula | levbeta.xls | ⚠️ xlrd only | Method known, formula not extracted |
| Quarterly macro factors | macrodur.xls | ⚠️ xlrd only | Values extracted, formula chain unknown |
| SIC sector metrics | macrodur.xls | ⚠️ xlrd only | Values extracted, formula chain unknown |

---

*Generated: 2026-10-05 | Source: 41 Damodaran workbooks | Concepts catalogued: 150+*
