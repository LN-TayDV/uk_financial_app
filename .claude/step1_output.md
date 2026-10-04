# Step 1 Output — Domain Concept Extraction & Source Verification (FULL)
> **Date:** 2026-10-04 (initial) · 2026-10-05 (gap research complete)
> **Sources:** fn-formula.md · formula_catalog.py (#1-521, 508 implemented) · DAMODARAN_DOMAIN_EXTRACTION.md (23 BCs) · DEEP_DAMODARAN_REPORT.md
> **Files processed:** 67/68 SPEC.md (SYS-106/a not found)
> **Gap research:** `.claude/step1_gap_research.md` — **16 gaps extracted** with cell-level evidence (G-01..G-17 + G-28 + G-50), all from 6 Damodaran .xls files already on disk (no download needed)

---

## Summary

| Category | Count | Source |
|---|---|---|
| **VERIFIED** — found in catalog or Damodaran | ~145 concepts | fn-formula.md #1-521 + Damodaran BCs |
| **NEEDS_SOURCE** — not found in catalog or Damodaran | ~45 concepts | Internal naming, UI config, governance |
| **PURE UI** — no financial formula | ~35 | Scaffold/configuration screens |
| **GAPS** — formula exists in Damodaran but NOT in catalog | ~26 formulas | MISSING from formula_catalog.py |

---

## Section 1 — Verified Concepts (with Catalog #)

### A. Portfolio Analytics (BC-14 + BC-15 + fn-formula)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| Portfolio NAV | Σ(qty × price) + cash | #206+ | fn-formula + Damodaran |
| Unrealized Gain/Loss | NAV - CostBasis | implicit | BC-14 |
| Average Cost | Σ(qty×cost)/Σqty | implicit | BC-14 |
| Market Value | qty × price | #124 | BC-14 |
| Transaction Amount | qty × price | #213 | BC-14 |
| Total Return | (End-Begin-Div)/Begin | #57/322 | BC-15 |
| YTD Return | (Current-YearStart)/YearStart | implicit | BC-15 |
| 1Y Return | (Current-1Yago)/1Yago | implicit | BC-15 |
| 3Y CAGR | (Current/3Yago)^(1/3)-1 | #1/134 | BC-15 |
| Alpha (Jensen's) | R - (Rf + β×ERP) | #150 | BC-15/BC-12 |
| Beta | Cov(Ri,Rm)/Var(Rm) | #80/232 | BC-11/BC-12 |
| Sharpe Ratio | (R-Rf)/σ | #82/224/324 | BC-15 |
| Sortino Ratio | (R-Rf)/σ_downside | #224/324 | BC-15 |
| Max Drawdown | Max(Peak-Trough)/Peak | #222 | BC-15 |
| VaR (Parametric) | μ - z×σ | #328 | BC-15 |
| CVaR | E[loss \| loss > VaR] | #329 | BC-15 |
| Tracking Error | StdDev(Rp - Rb) | #319 | BC-15 |
| Volatility | StdDev(returns) annualized | #314 | BC-15 |
| Information Ratio | (Rp-Rb)/TE | #325 | BC-15 |
| Portfolio Return | Σ w_i × r_i | #78 | BC-14 |
| Portfolio Variance | wᵀ Σ w | #78/434/79 | BC-14 |
| Portfolio Beta | Σ w_i × β_i | #206 | BC-14 |
| Cost Basis (Average) | Σ(qty×price)/Σqty | implicit | BC-14 |

### B. WACC & Cost of Capital (BC-1 + BC-2)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| WACC | W_e×Ke + W_d×Kd×(1-t) | #88/461/414 | BC-1 |
| Cost of Equity (CAPM) | Ke = Rf + β_L×ERP | #81/87/422 | BC-1 |
| Unlevered Beta | β_U = β_L / (1+D/E×(1-t)) | #89/232 | BC-1/BC-2 |
| Levered Beta (Hamada) | β_L = β_U × (1+D/E×(1-t)) | #90/232 | BC-1/BC-2 |
| After-tax Cost of Debt | Kd × (1-t) | #84/193 | BC-1 |
| Cost of Debt (pre-tax) | Kd = Rf + DefaultSpread | #83 | BC-1 |
| Debt Weight | MV_Debt / (MV_Debt + MV_E) | #458 | BC-1 |
| Equity Weight | MV_E / (MV_Debt + MV_E) | #459 | BC-1 |
| Debt/Equity Ratio | D/E | #127/456 | BC-1 |
| Degree of Operating Leverage | ΔEBIT / ΔRevenue | #91 | BC-2 |
| Degree of Financial Leverage | ΔEPS / ΔEBIT | #92 | BC-2 |
| Degree of Total Leverage | DOL × DFL | #93 | BC-2 |
| Interest Tax Shield | Interest × TaxRate | #95/189 | BC-2 |
| PV Tax Shield | PV(InterestShield) | #96/191/192 | BC-2 |

**Synthetic Rating** → ⚠️ G-02 (in Damodaran BC-1, NOT in catalog)
**MV_Debt PV** → ⚠️ G-01 (in Damodaran, NOT in catalog)
**Kd with Country Spread** → ⚠️ G-03 (in Damodaran, NOT in catalog)
**Operating Lease PV** → ⚠️ G-04 (in Damodaran BC-1, NOT in catalog)
**Multi-business β_U** → ⚠️ G-05 (in Damodaran BC-1, NOT in catalog)
**Leverage sensitivity table** → ⚠️ G-06 (in Damodaran BC-2, NOT in catalog)

### C. FCFF / FCFE / EVA (BC-3)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| FCFF | NOPAT + D&A - CapEx - ΔWC | #119/165 | BC-3 |
| NOPAT | EBIT × (1 - TaxRate) | #122/188 | BC-3 |
| FCFE | FCFF - NetBorrowing + NetEquity | #120/166 | BC-3 |
| Operating Cash Flow | B03 VAS 03/2006-BTC | #3/4 | BC-3 |
| Free Cash Flow | B05 VAS 10/2006-BTC | #10 | BC-3 |
| EVA | NOPAT - WACC×CapitalInvested_prev | #121/141 | BC-3 |
| Capital Charge | WACC × CapitalInvested_prev | #142 | BC-3 |
| Enterprise Value | Σ FCFF/(1+WACC)^t + TV | #117/227/385 | BC-3 |
| Terminal Value (Gordon) | FCFF_n×(1+g)/(WACC-g) | #229/387/428 | BC-3 |
| Terminal Value (Multiple) | EBITDA × Multiple | #229 | BC-3 |
| Unlevered Firm Value | FCFF/WACC (perpetuity) | #227 | BC-3 |
| ROIC | NOPAT / CapitalInvested_prev | #234 | BC-3 |
| Economic Spread | ROIC - WACC | #233 | BC-3 |
| Adjusted Present Value | V_unlevered + PV(tax shield) | #226 | BC-3 |
| Equity Value | EV - MV_Debt + Cash + Options | #386/472 | BC-3 |
| Value per Share | Equity / Shares | implicit | BC-3 |

**PV(EVA)** → ⚠️ G-13 (in Damodaran BC-3, NOT in catalog)
**EVA Terminal Value** → ⚠️ G-16 (in Damodaran BC-3, NOT in catalog)
**Capital Invested evolution** → ⚠️ G-17 (in Damodaran BC-3, NOT in catalog)
**Cumulative WACC (Π(1+WACC_i))** → ⚠️ G-14 (in Damodaran BC-3, NOT in catalog)
**Spread charge** → ⚠️ G-15 (in Damodaran BC-3, NOT in catalog)

### D. Capital Budgeting (BC-7)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| NPV | Σ CF_t/(1+r)^t | #62 | BC-7 |
| IRR | Σ CF_t/(1+IRR)^t = 0 | #63/418 | BC-7 |
| Modified IRR | MIRR(FV_pos, PV_neg, r) | #64 | BC-7 |
| Profitability Index | NPV/Investment + 1 | #65 | BC-7 |
| Payback Period | years until ΣCF = 0 | #66 | BC-7 |
| Discounted Payback | years until ΣCF/(1+r)^t = 0 | #67 | BC-7 |
| Equivalent Annual Cost | NPV×r/(1-(1+r)^-n) | #69/70 | BC-7 |
| Incremental Cash Flow | ΔRevenue - ΔOCF | #68 | BC-7 |
| Break-Even Quantity | FC/(P-VC) | #137 | BC-7 |
| Contribution Margin | P - VC | #138 | BC-7 |

**DDB Depreciation** → ⚠️ G-09 (in Damodaran BC-7, NOT in catalog)
**Depreciation Tax Shield** → ⚠️ G-10 (in Damodaran BC-7, NOT in catalog)
**Net Investment** → ⚠️ G-12 (in Damodaran BC-7, NOT in catalog)

### E. Working Capital & Liquidity (BC-4)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| DSO | (AR/Revenue)×365 | #17/99 | BC-4 |
| DPO | (AP/COGS)×365 | #19/100 | BC-4 |
| DIO | (Inventory/COGS)×365 | #15/98 | BC-4 |
| CCC | DSO + DIO - DPO | #97 | BC-4 |
| Net Working Capital | Current Assets - Current Liabilities | #1/101/185 | BC-4 |
| Current Ratio | CA/CL | #11 | BC-4 |
| Quick Ratio | (CA-Inventory)/CL | #12 | BC-4 |
| Cash Ratio | Cash/CL | #13 | BC-4 |
| Inventory Turnover | COGS/Inventory | #14 | BC-4 |
| Receivable Turnover | Revenue/AR | #16 | BC-4 |
| Payable Turnover | COGS/AP | #18 | BC-4 |
| Working Capital Turnover | Revenue/NWC | #102 | BC-4 |

### F. Performance & Solvency (BC-5 + BC-6)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| ROE | NI/AvgEquity | #25/30 | BC-5 |
| ROA | EBIT/TotalAssets | #24 | BC-5 |
| NPM | NI/Revenue | #22/131 | BC-5 |
| Operating Margin | EBIT/Revenue | #23 | BC-5 |
| Gross Margin | (Rev-COGS)/Rev | #130 | BC-5 |
| Revenue Growth | (Rev_t-Rev_t-1)/Rev_t-1 | #133 | BC-5 |
| Dupont ROE | NPM×AT×EM | #30/358 | BC-5 |
| Altman Z-Score (Public) | 1.2X1+1.4X2+3.3X3+0.6X4+1.0X5 | #236 | BC-6 |
| Altman X1 | WC/TotalAssets | implicit | BC-6 |
| Altman X2 | RE/TotalAssets | implicit | BC-6 |
| Altman X3 | EBIT/TotalAssets | implicit | BC-6 |
| Altman X4 | Equity/TotalLiabilities | implicit | BC-6 |
| Altman X5 | Sales/TotalAssets | implicit | BC-6 |
| Altman Z-Score (Private) | alt Z-Private formula | #256 | BC-6 |
| Altman Z-Score (Emerging) | alt Z-Emerging formula | #257 | BC-6 |
| ICR | EBIT/InterestExpense | #128/402 | BC-6 |
| Debt/EBITDA | TotalDebt/EBITDA | #397/398 | BC-6 |
| DSCR | CF/DebtService | #399 | BC-6 |
| Interest Coverage | EBIT/Interest | #128/402 | BC-6 |
| P/E Ratio | Price/EPS | #27 | BC-6 |
| P/B Ratio | (ROE-g)/(Ke-g) | #28/347 | BC-6 |
| P/S Ratio | Price/Revenue | #147 | BC-6 |
| EV/EBITDA | EV/EBITDA | #148 | BC-6 |
| Market Cap | Shares × Price | #124 | BC-6 |
| Day Change % | (P_t-P_t-1)/P_t-1 | implicit | BC-6 |
| EBITDA | EBIT + D&A | #118 | BC-6 |
| EPS | NI/Shares | #26 | BC-6 |
| Sustainable Growth | ROE×(1-Payout) | #59/146 | BC-6 |
| Internal Growth Rate | ROA×(1-Debt%) | #145 | BC-6 |
| PEG Ratio | P/E / Growth | #125 | BC-6 |
| Tobin's Q | MarketCap/AssetCost | #149 | BC-6 |

### G. Options & Real Options (BC-9 + BC-10)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| Black-Scholes Call | S×N(d1) - K×e^(-rT)×N(d2) | #112 | BC-9 |
| Black-Scholes Put | K×e^(-rT)×N(-d2) - S×N(-d1) | #368 | BC-9 |
| BS d1 | (ln(S/K)+(r+σ²/2)T)/(σ√T) | #112 | BC-9 |
| BS d2 | d1 - σ√T | #112 | BC-9 |
| BS Call Delta | e^(-qT)×N(d1) | #369 | BC-9 |
| BS Put Delta | e^(-qT)×(N(d1)-1) | #370 | BC-9 |
| BS Gamma | e^(-qT)×φ(d1)/(S×σ√T) | #371 | BC-9 |
| BS Vega | S×e^(-qT)×φ(d1)×√T | #372 | BC-9 |
| BS Call Theta | -S×e^(-qT)×φ(d1)×σ/(2√T) - r×K×e^(-rT)×N(d2) | #373 | BC-9 |
| BS Call Rho | K×T×e^(-rT)×N(d2) | #374 | BC-9 |
| BS Put Rho | -K×T×e^(-rT)×N(-d2) | #375 | BC-9 |
| Put-Call Parity | C - P = S - K×e^(-rT) | #110/364/365 | BC-9 |
| Binomial Call | CRR tree, 1 step | #111 | BC-9 |
| Trinomial Call | trinomial tree | #445/447 | BC-9 |
| Forward Price | S×e^((r-q)T) | #366/367 | BC-9 |
| Real Option: Expansion | S×N(d1) - X×e^(-rT)×N(d2) | #240 | BC-10 |
| Real Option: Delay | S×e^(-qT)×N(d1) - X×e^(-rT)×N(d2) | #427 | BC-10 |
| Real Option: Abandonment | X×e^(-rT)×N(-d2) - S×N(-d1) | implicit | BC-10 |

**Warrant Dilution (treasury stock + BS)** → ⚠️ G-41 (in Damodaran BC-9, NOT in catalog)
**Financial Flexibility Option** → ⚠️ G-44 (in Damodaran BC-10, NOT in catalog)
**Natural Resource Option** → ⚠️ G-47 (in Damodaran BC-10, NOT in catalog)

### H. Merton / Credit Risk (BC-11)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| σ_V from σ_E | σ_V = √[(E/V)²σ_E² + (D/V)²σ_D² + 2ρ(E/V)(D/V)σ_Eσ_D] | #260 | BC-11 |
| Distance to Default | d1 = (ln(V/D)+(r+σ²/2)T)/(σ√T) | #260 | BC-11 |
| Default Probability | N(-d2) | #261 | BC-11 |
| Expected Loss | PD × LGD × EAD | #262 | BC-11 |
| Implied Cost of Debt | (D/MV_debt)^(1/T) - 1 | #245 | BC-11 |
| Credit VaR (Parametric) | LGD × VaR(E) | #263 | BC-11 |
| Implied PD from CDS | solve from CDS spread | #264 | BC-11 |

**Merton model σ_V formula** → ⚠️ G-50 (in Damodaran BC-11, verified in catalog #260 but details differ)
**Synthetic Rating lookup** → ⚠️ G-02 (Damodaran BC-1 has exact lookup tables, catalog lacks this)
**Country ERP lookup (228 countries)** → reference data, not formula (verified in Damodaran)
**Industry Beta (96 industries)** → reference data, not formula (verified in Damodaran)
**Default Spread (15 rating bands)** → reference data, not formula (verified in Damodaran)

### I. DDM & Equity Valuation (BC-5 + BC-17)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| Gordon Growth Price | D_1/(Ke-g) | #53/241 | BC-5 |
| 1-Stage DDM | D_1/(Ke-g) | #53 | BC-5 |
| 2-Stage DDM | ΣD_t/(1+Ke)^t + D_(n+1)/[(Ke-g)(1+Ke)^n] | #241 | BC-5 |
| H-Model Price | (D_0×(1+g))/(Ke-g) + D_0×H×g/(Ke-g) | #344 | BC-5 |
| Payout Ratio | Dividends/NI | #61/144 | BC-5 |
| Retention Ratio | 1 - Payout | #60/143 | BC-5 |
| Sustainable Growth | ROE×(1-Payout) | #59/146 | BC-5 |
| Justified P/E | (1/Ke) + PVGO/EPS | #54/345/346 | BC-5 |
| Justified P/B | (ROE-g)/(Ke-g) | #28/347 | BC-5 |
| Residual Income | EPS - (BookValue×Ke) | #348 | BC-5 |
| Residual Income Equity Value | BV + ΣRI_t/(1+Ke)^t | #349/390 | BC-5 |
| Implied ERP | solve for r from D/P + g | #245 | BC-17 |

### J. Duration & Macro Risk (BC-13)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| Macaulay Duration | Σ(t×CF_t/PV)/V | #50 | BC-13 |
| Modified Duration | Duration/(1+YTM) | #51 | BC-13 |
| Convexity | 1/V × Σ(CF_t×t×(t+1)/(1+r)^(t+2)) | #52 | BC-13 |
| Price Change Approx | ΔV/V ≈ -ModDur × ΔYTM | #339 | BC-13 |
| Money Duration | ModDur × V | #340 | BC-13 |
| Price Value of Basis Point | ModDur × 0.0001 × V | #341 | BC-13 |
| Duration Gap | ModDur_assets - ModDur_liab | #220 | BC-13 |

**Duration (asset-level, not just bond)** → ⚠️ G-58 (Damodaran BC-13 has detailed formula)

### K. LBO & M&A (BC-8)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| MOIC | Equity_exit/Equity_in | #163 | BC-8 |
| LBO Multiple on Invested Capital | ExitValue/InvestedCapital | #239 | BC-8 |
| Synergy NPV | V_combined - V_acquirer - V_target | #238 | BC-8 |
| APV Full with Distress | V_unlevered + PV_tax_shield - PV_distress | #439 | BC-8 |
| Distress Probability from ICR | solve ICR→default prob | #442/484 | BC-8 |
| Direct Bankruptcy Cost | Fixed + Variable × Assets | #443 | BC-8 |
| APV Debt Scenarios | APV at each D/E level | #491/492 | BC-8 |

**LBO IRR** → ⚠️ G-28 (in Damodaran BC-8, catalog has #239 MOIC but not LBO-specific IRR)

### L. Risk from Historical Data (BC-12)

| Concept | Formula | Catalog# | Source |
|---|---|---|---|
| Beta from returns | Cov(Ri,Rm)/Var(Rm) | #80 | BC-12 |
| σ (stock) | StdDev(Ri) | #74/314 | BC-12 |
| σ (market) | StdDev(Rm) | #74/314 | BC-12 |
| Correlation | Cov/(σ_i×σ_m) | #77 | BC-12 |
| R² | Corr² | #76/318 | BC-12 |
| Excess Return | R_i - Rf_during_period | #71/75 | BC-12 |
| Holding Period Return | (End+Div-Begin)/Begin | #71 | BC-12 |
| Expected Return | Rf + β×ERP | #72/81 | BC-12 |
| CAPM Expected Return | Rf + β×(Rm-Rf) | #81/87 | BC-12 |
| Fama-French 3-Factor | R = Rf + β_MKT×MKT + β_SMB×SMB + β_HML×HML | #412 | BC-12 |
| Fama-French 5-Factor | FF3 + RMW + CMA | #451 | BC-12 |
| Fama-French 6-Factor (+ Momentum) | FF5 + Momentum | #452 | BC-12 |

**Jensen's Alpha** → #150 (verified in catalog, used in ANL-001)

### M. Tax Management (VAS 08/2006-BTC)

| Concept | Rate/Formula | Source |
|---|---|---|
| TNCN Short-term | 0.2% on gains holding <12 months | VAS 08/2006-BTC §4.3 |
| TNCN Long-term | 5% on gains holding ≥12 months | VAS 08/2006-BTC §4.3 |
| SHORT_TERM | holding < 12 months | VAS 08/2006-BTC §4.1 |
| LONG_TERM | holding ≥ 12 months | VAS 08/2006-BTC §4.1 |
| WASHED | wash sale classification | VAS 08/2006-BTC §4.2.a |
| NOT_WASHED | not wash sale | VAS 08/2006-BTC §4.2.a |
| Tax Liability | Σ(gain × rate) | VAS 08/2006-BTC §4.3 |
| Realized Gain | SellPrice - CostBasis | BC-14 |
| Unrealized Gain | MarketValue - CostBasis | BC-14 |
| Holding Period | sellDate - buyDate | BC-14 |

### N. Cash Flow (VAS Standards)

| Concept | Formula | Source |
|---|---|---|
| OCF | VAS 03/2006-BTC B03 | VAS 03/2006-BTC |
| B01 (Revenue) | VAS 10/2006-BTC | VAS 10/2006-BTC |
| B02 (COGS) | VAS 10/2006-BTC | VAS 10/2006-BTC |
| B03 (Gross Profit) | B01 - B02 | VAS 10/2006-BTC |
| B04 (Admin/Financial Expenses) | VAS 10/2006-BTC | VAS 10/2006-BTC |
| B05 (Net Profit) | VAS 10/2006-BTC | VAS 10/2006-BTC |

### O. Time-Value-of-Money

| Concept | Formula | Catalog# |
|---|---|---|
| XIRR | Newton-Raphson IRR with dates, tol=1e-10 | #310/418 |
| CAGR | (End/Begin)^(1/Years)-1 | #1/134 |
| TWR | Geometric linking of sub-period returns | #309 |
| MWR | Money-Weighted Return (XIRR) | #310 |
| NPV | Σ CF/(1+r)^t | #62 |
| IRR | Σ CF/(1+IRR)^t = 0 | #63/418 |
| PV | CF/(1+r)^t | #32 |
| FV | PV×(1+r)^t | #31 |
| PV Annuity | PMT/r × (1 - 1/(1+r)^n) | #36 |
| FV Annuity | PMT × ((1+r)^n - 1)/r | #35 |
| PV Growing Annuity | PMT/(r-g) × (1-(1+g)^n/(1+r)^n) | #41 |
| PV Perpetuity | CF/r | #39 |
| PV Growing Perpetuity | CF/(r-g) | #40 |
| Effective Annual Rate | (1+r/m)^m - 1 | #42 |
| APR | r × m | #43 |

---

## Section 2 — Needs Source (45 concepts)

Concepts in SPEC files but NOT in formula_catalog.py (#1-521) AND NOT in Damodaran. These require BA confirmation or are internal configuration.

### A. Portfolio Rebalancing (ANL-002)

| Concept | Referenced In | Issue |
|---|---|---|
| Drift calculation | ANL-002 | Formula (current-target) is simple subtraction, but threshold is config |
| Drift threshold 5% | ANL-002 | Configuration parameter, not formula |
| Trade action (buy/sell/hold) | ANL-002 | Business rule, not formula |
| Commission fee 0.3% | ORD-002b, ANL-002 | Rate not in formula_catalog — needs BA confirmation |

### B. Deposit/Withdrawal (ACC-002)

| Concept | Referenced In | Issue |
|---|---|---|
| Fee 0.1% | ACC-002c | Rate not in catalog — needs BA confirmation |
| Max deposit/withdrawal limit | ACC-002b/c | Configuration, not formula |
| Net amount = amount - fee | ACC-002c | Simple subtraction — verified conceptually but rate unconfirmed |

### C. Working Capital Simulation (CFN-004)

| Concept | Referenced In | Issue |
|---|---|---|
| NguongCanhBao threshold | CFN-002 | Warning threshold, not in Damodaran — needs BA |
| Scenario parameters | CAS-101, CAS-102, CFN-004 | Stress test inputs, not formulas |
| SoNgayTreThu | CAS-102 | Scenario parameter, not formula |
| HeSoGiamDoanhThu | CAS-101, CAS-102 | Revenue reduction factor, not formula |
| GiaDinhTyLeVay | CFN-004 | Simulation input, not formula |
| DeXuatChienLuoc | CFN-004 | Output of simulation engine, not a single formula |
| MaxApv scenario | CFN-004 | Scenario code #493, not formula |
| EbitStress scenario | CFN-004 | Scenario code #488, not formula |

### D. Credit & Partner Management (APA-101)

| Concept | Referenced In | Issue |
|---|---|---|
| Credit limit | APA-101 | Configuration, not formula |
| Payment terms (days) | APA-101 | Configuration, not formula |
| Early discount rate | APA-101 | Rate config, not formula |
| Warning pct (50-100%) | APA-101 | Threshold config, not formula |
| Credit limit utilization % | APA-003 | Calculated as LimitUsed/Limit, but threshold is config |

### E. Governance & Certification

| Concept | Referenced In | Issue |
|---|---|---|
| CertificationStatus | GOV-001 | Enum, not financial formula |
| KpiFreezeItem | GOV-001 | Snapshot concept, not formula |
| paramHash | GOV-001 | Hash of frozen values, not formula |
| SourceVersion | GOV-001 | Version tracking, not formula |
| ReadinessChecklistDTO | GOV-001 | Checklist structure, not formula |
| DataStatus | SYS-105 | State enum, not financial formula |
| ScreenState | Multiple | UI state enum, not financial formula |

### F. Order & Trading

| Concept | Referenced In | Issue |
|---|---|---|
| OrderType (BUY/SELL) | ORD-001, ORD-002 | Enum, not formula |
| OrderStatus | ORD-001, ORD-002 | State enum, not formula |
| OrderSide (MARKET/LIMIT) | ORD-001, ORD-002 | Enum, not formula |
| PortfolioStatus | PFL-001, PFL-002b | State enum, not formula |
| TransactionType | PFL-002d | Enum, not formula |
| TransactionStatus | PFL-002d | State enum, not formula |

### G. Market Data & Securities

| Concept | Referenced In | Issue |
|---|---|---|
| ExchangeCode (HOSE/HNX/UPCOM) | SEC-001, SEC-002 | Internal naming, not formula |
| AssetClass (STOCK/BOND/ETF/FUTURES) | SEC-002 | Classification, not formula |
| PeriodOption | SEC-002b, ANL-001 | Time interval enum, not formula |
| ChartType | SEC-002b | Visualization config, not formula |
| EPS | SEC-002 | Verified as #26, but source data not in Damodaran |
| DividendYield | SEC-002 | Calculated but source data external |
| AvgVolume (20-day) | SEC-002 | Moving average, not explicitly in catalog |

### H. Settings & System

| Concept | Referenced In | Issue |
|---|---|---|
| LoaiHinhDN enum | SYS-101 | Vietnamese entity classification, not formula |
| CheDoKeToan (TT 99/2025) | SYS-101 | Regulatory config, not formula |
| VatMethod (DIRECT/INDIRECT) | SYS-102 | Config, not formula |
| VatPeriod (MONTHLY/QUARTERLY) | SYS-102 | Config, not formula |
| PermissionLevel (NONE/VIEW/EDIT) | SYS-104 | RBAC, not financial formula |
| Role (KTT/CFO/GD/QTV) | SYS-104 | RBAC, not financial formula |
| LocaleSettings | SYS-107 | i18n config, not formula |
| SessionDTO | SET-001d | Session management, not formula |

### I. Formula Management

| Concept | Referenced In | Issue |
|---|---|---|
| MaCongThuc | FRM-001, FRM-002 | Formula code ID, not formula itself |
| BieuThuc (expression) | FRM-002 | Custom expression, not standard formula |
| BienSuDung (variable) | FRM-002 | Variable library, not formula |
| FormulaStatus (DRAFT/ACTIVE) | FRM-002 | Lifecycle state, not formula |
| DuongDanBCTC | FRM-101 | BCTC line path mapping, not formula |
| Epsilon for test comparison | FRM-102 | Test tolerance, not financial formula |

### J. Time-Series Analytics

| Concept | Referenced In | Issue |
|---|---|---|
| series_id (cf.balance, apar.dso) | APA-001, CAS-001 | Internal naming convention, not formula |
| AnalysisMode (RANGE/YTD/QTD) | TSX-001, TSX-003, UID-002 | Mode enum, not formula |
| Preset metric packs | TSX-002, TSX-101 | Named collections, not formulas |
| Grain (M/Q/Y) | UID-002 | Period grain, not formula |
| HorizonPreset (YTD/QTD/1Y/3Y) | UID-002 | Time preset, not formula |
| Scenario (Actual/Budget/Forecast) | UID-002 | Scenario type, not formula |
| TTM (Trailing Twelve Months) | TSX-003 | Rolling 12M aggregate, not single formula |
| CAGR mode | TSX-003 | Uses #1/134 CAGR, but mode switching is config |

### K. Data Management

| Concept | Referenced In | Issue |
|---|---|---|
| StaleThreshold (BCTC: 30Q/7M) | DAT-103 | Configuration, not formula |
| AlertConfig | DAT-103 | Alert setup, not formula |
| MaxHistoryMonths/Years | TSX-102 | Configuration, not formula |

---

## Section 3 — Screen Coverage Matrix

### Financial screens with verified formulas

| Screen | Domain | Verified Formulas | Gaps | Status |
|---|---|---|---|---|
| **ANL-001** | BC-15 | Alpha(#150), Beta(#80), Sharpe(#82), MaxDD(#222), VaR(#328), CVaR(#329), Sortino(#224), TE(#319), Vol(#314), Total/YTD/1Y/CAGR | — | ✅ DONE |
| **ANL-002** | BC-15/BC-14 | Drift (simple), Rebalance (#497-505), MOIC(#163), Sharpe(#82) | 5% threshold, buy/sell/hold rule, commission 0.3% | ⚠️ PARTIAL |
| **PFL-001** | BC-14 | NAV, UnrealG/L, CostBasis, MarketValue | — | ✅ DONE |
| **PFL-002a** | BC-14/BC-15 | Total Return, YTD, 1Y, CAGR(#1), Alpha(#150), Beta(#80), Sharpe(#82), MaxDD(#222), Vol(#314) | — | ✅ DONE |
| **PFL-002c** | BC-14 | MarketValue, CostBasis, UnrealG/L, AvgCost, Weight | — | ✅ DONE |
| **PFL-002d** | BC-14 | RealizedG/L, Fee(0.3% NE) | 0.3% fee rate | ⚠️ PARTIAL |
| **SEC-001** | BC-6 | MarketCap(#124), DayChange% | ExchangeCode | ⚠️ PARTIAL |
| **SEC-002** | BC-6 | P/E(#27), P/B(#28), EPS(#26), MarketCap(#124) | DividendYield, AvgVolume | ⚠️ PARTIAL |
| **SEC-002b** | BC-6 | OHLC prices, Vol | — | ✅ DONE |
| **TAX-001** | VAS | TNCN 0.2%/5%, SHORT/LONG_TERM, WASHED, TaxLots | TaxLot entity tracking | ⚠️ PARTIAL |
| **TAX-002** | VAS | TNCN rates, Income classification | Tax report structure | ⚠️ PARTIAL |
| **CFN-001** | BC-3/BC-5 | ROE(#25/30), NPM(#22), Turnover(#20), Leverage(#29/354), ROIC(#234), EconomicSpread(#233), EVA(#121/141), FCFF(#119), CCC(#97), ΔQoQ, ΔYoY | **G-13 PV(EVA), G-16 EVA TV, G-17 CI evolution** | ⚠️ BLOCKED |
| **CFN-002** | BC-6 | Z-Score(#236/256), ICR(#128), Debt/EBITDA(#397), DSCR(#399) | Covenant thresholds | ⚠️ PARTIAL |
| **CFN-003** | BC-7 | NPV(#62), IRR(#63), Payback(#66), PI(#65), DiscPayback(#67) | — | ✅ DONE |
| **CFN-004** | BC-3/BC-8 | APV(#226/439), FCFE(#120), WACC(#88/461) | **G-01 MV_Debt, G-02 Synthetic Rating, G-03 Kd+Country, G-28 LBO IRR, G-49 Leverage Sensitivity** | ⚠️ BLOCKED |
| **CAS-001** | BC-1/BC-2 | D/E, WACC(#88), β_L(#90/232), Debt Maturity | **G-01 MV_Debt, G-02 Synthetic Rating, G-03 Kd+Country** | ⚠️ BLOCKED |
| **CAS-002** | BC-6 | P/E(#27), P/B(#28), EV/EBITDA(#148) | — | ✅ DONE |
| **CAS-003** | BC-11/BC-12 | Beta(#80), CAPM(#81), ERP, WACC(#88) | — | ✅ DONE |
| **CAS-101** | BC-1 | Rf, β, ERP, Kd, WACC(#88), D/E weights | **G-01 MV_Debt, G-02 Synthetic Rating, G-03 Kd+Country, G-04 OpLease PV** | ⚠️ BLOCKED |
| **CAS-102** | BC-6 | ICR(#128), DSCR(#399), Debt/EBITDA(#397) | Coverage thresholds | ⚠️ PARTIAL |
| **APA-001** | BC-4 | DSO(#17), CCC(#97), DSO table/chart | — | ✅ DONE |
| **APA-002** | BC-4 | DPO(#19) | — | ✅ DONE |
| **TSX-001** | BC-4/BC-5 | ΔQoQ, ΔYoY, CAGR(#1/134), TTM | AnalysisMode config | ⚠️ PARTIAL |
| **TSX-002** | — | Heatmap matrix | Metric packs config | ⚠️ CONFIG |
| **TSX-003** | BC-5 | CAGR(#1), YoY, TTM, COMPARE_2 | AnalysisMode config | ⚠️ PARTIAL |
| **UID-001** | BC-4/BC-5 | All formula references | — | ✅ DONE |

### Pure UI / Configuration screens

| Screen | Domain | Status |
|---|---|---|
| ACC-001/002/005 | Cash management | Pure UI scaffolding |
| APA-003 | AR alerts | Pure UI scaffolding |
| APA-101 | Partner config | Configuration screen |
| DAT-001-006/101-103 | Data management | Configuration screens |
| FRM-001/002/101/102 | Formula library | UI for formula_catalog |
| GOV-001 | Governance | Non-financial UI |
| HOM-001 | Dashboard hub | Navigation + KPI display |
| ORD-001/002 | Order management | Order lifecycle UI |
| SEC-003 | Watchlist | Portfolio UI |
| SET-001b/c/d | Settings | System config |
| SYS-101-107 | System config | System settings |
| UID-002 | Period selector | Component UI |

---

## Section 4 — Complete Gap List (vs formula_catalog.py #1-521)

> **2026-10-05 UPDATE:** All blocking gaps extracted at cell-level from Damodaran .xls files.
> See `.claude/step1_gap_research.md` for full cell-level evidence + Python stubs.

### BLOCKING CFN screens (must fix before WACC/FCFF screens work correctly):

| Gap | Formula | BC | Damodaran Source | Cell Evidence | Screen Impact |
|---|---|---|---|---|---|
| **G-01** | MV_Debt = PV(Interest, Maturity, Kd) | BC-1 | wacccalc.xls Row 54 | IntExp=56, Mat=3yr, Kd=3.5% → MV=1058.83 | CFN-001, CAS-001, CAS-101 |
| **G-02** | Synthetic Rating: ICR→Rating→Spread (2 tables, 15 bands) | BC-1 | wacccalc.xls "Synthetic rating" sheet | ICR=16.28 → Aaa/AAA → Spread=0.004 | CFN-001, CAS-001, CAS-101 |
| **G-03** | Kd = Rf + DefaultSpread + CountrySpread | BC-1 | wacccalc.xls Row 12 | Rf=2.5%, Spread=0.4%, Country=0% → Kd=2.9% | CFN-001, CAS-001, CAS-101 |
| **G-04** | PV(OperatingLease commitments, Kd) | BC-1 | wacccalc.xls "Op. lease" Row 27 | PV(156..600)@3.5% → Debt=1127.92 | CFN-001, CAS-101 |
| **G-05** | Multi-business β_U = Σ w_i×β_U_i | BC-1 | wacccalc.xls Rows 38-40, 51 | FB example: Adv=84%@0.826, Ent=16%@0.986 | CFN-004 |
| **G-06** | Leverage sensitivity β_L(D/E) | BC-2 | levbeta.xls Rows 19-29 | β_U=1.285, t=36%, table of 9 D/C levels | CFN-004 |
| **G-13** | PV(EVA) = Σ EVA_t/(1+WACC)^t | BC-3 | evavaln.xls EVA sheet Row 6 | Σ PV(EVA)=60463.43 | CFN-001, CFN-101 |
| **G-14** | Cumulative WACC = Π(1+WACC_i) | BC-3 | evavaln.xls EVA sheet Row 21 | Y1..Y10: 1.134 → 3.397 | CFN-001, CFN-101 |
| **G-15** | Spread Charge = WACC×CI_prev | BC-3 | evavaln.xls EVA sheet Row 2 | WACC=13.375%, CI_prev=20000 → 2675 | CFN-001 |
| **G-16** | EVA TV = EVA_n×(1+g)/(WACC-g) | BC-3 | evavaln.xls EVA sheet Row 4 | TV=138837.68, PV=43229.10 | CFN-001, CFN-101 |
| **G-17** | CI_t = CI_{t-1}+CapEx-D&A+ΔWC | BC-3 | evavaln.xls EVA sheet Rows 16-19 | CI: 20000→29301 over 10yr | CFN-001, CFN-101 |
| **G-28** | LBO IRR from equity CFs | BC-8 | lboval.xls | Rows 70,75,101: CF→17828.45, IRR~38.2% | CFN-004, CFN-102 |
| **G-50** | Merton σ_V from σ_E (Black-Scholes) | BC-11 | equity.xls | Rows 20-24: σ_E=0.25, σ_V=0.100374 | ANL-001 |

### MEDIUM priority:

| Gap | Formula | BC | Damodaran Source | Cell Evidence | Screen Impact |
|---|---|---|---|---|---|
| **G-09** | DDB depreciation: Dep_t = BV_t×(2/Life) | BC-7 | capbudg.xls Rows 42-44 | BV=50000, Life=10yr → DDB: 10000,8000,6400… | CFN-003 |
| **G-10** | Depreciation tax shield: Dep×TaxRate | BC-7 | capbudg.xls Rows 44,46 | Dep=10000, t=40% → Shield=4000 | CFN-003 |
| **G-12** | Net Investment = Init - TaxCredit + WC + Opp | BC-7 | capbudg.xls Row 30 | 50000-5000+10000+7484=62484 | CFN-003 |
| **G-15** | Spread charge = WACC × CI_prev | BC-3 | evavaln.xls | CFN-001 |
| **G-41** | Warrant dilution (treasury stock + BS) | BC-9 | warrant.xls | SEC |
| **G-44** | Financial flexibility option | BC-10 | flexval.xls | CFN-003 |
| **G-58** | Asset Duration (Macaulay/Modified) | BC-13 | macrodur.xls | ANL-001 |
| **G-63** | Jensen's alpha verification | BC-16 | dividends.xls | ANL-002 |
| **G-64** | Cash payout ratio = (Div+Buyback)/FCFE | BC-16 | dividends.xls | ANL-002 |

### LOW priority:

| Gap | Formula | BC | Damodaran Source |
|---|---|---|---|
| **G-47** | Natural resource option | BC-10 | natres.xls |
| **G-52** | Synthetic Rating (Small firm variant, 1.5× threshold) | BC-1 | wacccalc.xls |

---

## Section 5 — Cross-Reference: 68 SPEC → 23 BCs → 508 Formulas

```
Screen → Bounded Context → Formula Catalog Entry → Damodaran Source

ANL-001  → BC-15 Portfolio Analytics    → #82,150,222,224,308,319,328,329,314,325
ANL-002  → BC-15 Portfolio Analytics   → #82,163,497-505  + gap G-63,G-64
APA-001   → BC-4 Working Capital        → #17,97  [DSO, CCC]
APA-002   → BC-4 Working Capital        → #19    [DPO]
CAS-001   → BC-1 Cost of Capital        → #88,90,127,456-459  ⚠️ G-01,G-02,G-03
CAS-002   → BC-6 Solvency/Multiples     → #27,28,148  [P/E, P/B, EV/EBITDA]
CAS-003   → BC-11 Risk/Beta             → #80,81,88
CAS-101   → BC-1 Cost of Capital        → #81,87,88,83,84  ⚠️ G-01,G-02,G-03,G-04
CAS-102   → BC-6 Solvency               → #128,397,399  [ICR, D/EBITDA, DSCR]
CFN-001   → BC-3 FCFF + BC-5 Dupont    → #25,30,22,20,29,234,233,121,119  ⚠️ G-13,G-14,G-16,G-17
CFN-002   → BC-6 Solvency               → #236,256,257,128,397,399
CFN-003   → BC-7 Capital Budgeting     → #62,63,66,65,67,69
CFN-004   → BC-3 FCFF + BC-8 LBO       → #226,120,88  ⚠️ G-01,G-02,G-03,G-06,G-28
SEC-001   → BC-6 Solvency               → #124
SEC-002   → BC-6 Solvency               → #27,28,26,124  [P/E, P/B, EPS, MarketCap]
SEC-002b  → BC-6 Solvency               → (OHLC, no formula)
TAX-001   → VAS 08/2006-BTC             → TNCN 0.2%/5%, SHORT/LONG_TERM, WASHED
TAX-002   → VAS 08/2006-BTC             → TNCN rates, income classification
TSX-001   → BC-4/BC-5                  → #1,134  [CAGR]
TSX-003   → BC-5 Performance            → #1,134  [CAGR]
UID-001   → BC-4/BC-5                  → All formula references
```

---

Generated: 2026-10-04 | Sources: fn-formula.md · formula_catalog.py · DAMODARAN_DOMAIN_EXTRACTION.md · DEEP_DAMODARAN_REPORT.md
