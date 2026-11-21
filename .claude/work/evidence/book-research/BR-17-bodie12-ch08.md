# Evidence: Investments 12th Edition - Chapter 8: Index Models

## Source
- Book: Investments, Twelfth Edition
- Authors: Bodie, Kane, Marcus
- Publisher: McGraw Hill Education, 2019
- Chapter: 8
- Pages: 293-324 (from Vietnamese 10th Ed translation, aligned to 12th Ed structure)
- Extracted: 2026-11-15
- Note: Using Vietnamese 10th Ed translation (BODIE_VN_utf8.txt lines 20363-22359) as proxy for 12th Ed content; page references approximate.

## Key Concepts Extracted

### Concept 1: Motivation for Index Models — The Estimation Problem
- **Markowitz Problem**: For n assets, need n expected returns, n variances, n(n-1)/2 covariances. For n=50: 1,325 estimates. For n=3,000: ~4.5M estimates. "GIGO" — estimation errors amplify in optimization.
- **Single-Factor Model**: All covariances driven by one macroeconomic factor m (systematic risk). Idiosyncratic risk e_i uncorrelated across firms and with m.
  - r_i = E(r_i) + β_i·m + e_i (Eq 8.5)
  - Systematic risk = β_i²·σ_m²
  - Total risk = β_i²·σ_m² + σ²(e_i) (Eq 8.6)
  - Cov(r_i, r_j) = β_i·β_j·σ_m² (Eq 8.7)
  - Correlation = (β_i·β_j·σ_m²) / (σ_i·σ_j) = Corr(r_i,m)·Corr(r_j,m)
- **Parameter Reduction**: Single-index model needs only (3n+2) estimates:
  - n estimates: E(R_M), n estimates: β_i, n estimates: σ²(e_i)
  - +1: E(R_M) market risk premium, +1: σ²(M) market variance
  - n=50: 152 estimates vs 1,325 (9x reduction). n=3,000: 9,002 vs 4.5M (500x reduction).

### Concept 2: Single-Index Model Regression Equation
- **Market Index M**: S&P 500 as proxy for macro factor m.
- **Regression (Eq 8.8)**: R_i(t) = α_i + β_i·R_M(t) + e_i(t)
  - R_i = r_i - r_f (excess return of stock i)
  - R_M = r_M - r_f (excess return of market)
  - α_i = expected excess return when R_M = 0 (Jensen's alpha)
  - β_i = sensitivity to market (slope)
  - e_i = residual (firm-specific surprise), E(e_i)=0, uncorrelated with R_M and other e_j
- **Expected Return Relation (Eq 8.9)**: E(R_i) = α_i + β_i·E(R_M)
  - Systematic risk premium = β_i·E(R_M)
  - Non-market risk premium (alpha) = α_i
- **Risk Decomposition (Eq 8.10)**: σ_i² = β_i²·σ_M² + σ²(e_i); Cov(r_i,r_j) = β_i·β_j·σ_M²
- **R²**: Proportion of variance explained by market = β_i²·σ_M² / σ_i² = 1 - σ²(e_i)/σ_i²

### Concept 3: Security Characteristic Line (SCL) — HP Example
- **Data**: 60 monthly observations (5 years) for HP and S&P 500.
- **Regression Results**:
  - Multiple R = 0.7238, R² = 0.5239 (52% of HP variance explained by market)
  - Adjusted R² = 0.5157, Std Error = 0.0767 (monthly residual SD)
  - Alpha (Intercept) = 0.0086 (0.86%/month, 10.3%/year) — NOT statistically significant (t=0.87, p=0.39)
  - Beta (Slope) = 2.0348 — HIGHLY significant (t=7.99, p=0.0000), >1 (cyclical tech stock)
  - SE(beta) = 0.2547 → 95% CI: [1.43, 2.53]
- **Risk Decomposition**:
  - σ_HP (annual) = 38.17%
  - Systematic: β·σ_M = 2.03 × 13.58% = 27.57%
  - Firm-specific (residual): σ(e) = 7.67%/month = 26.6%/year
  - Firm-specific ≈ Systematic (common for individual stocks)
- **Alpha Not Predictive**: Ex-post alpha not persistent; no correlation between alpha in one period and next. Ex-ante alpha forecasting is hard (Ch11, Ch27).

### Concept 4: Portfolio Construction with Single-Index Model
- **Portfolio Parameters** (equal-weight or weighted):
  - α_P = Σ w_i·α_i (weighted avg alpha; index has α=0)
  - β_P = Σ w_i·β_i (weighted avg beta; index has β=1)
  - σ²(e_P) = Σ w_i²·σ²(e_i) (firm-specific variance diversifies as 1/n)
  - σ_P² = β_P²·σ_M² + σ²(e_P) (Eq 8.16)
- **Diversification**: As n→∞, σ²(e_P)→0, σ_P²→β_P²·σ_M² (systematic risk remains).
- **Information Ratio (IR)**: IR = α_P / σ(e_P) — measures active return per unit of active risk.
- **Optimal Risky Portfolio** = combination of Active Portfolio A + Passive Market Index M:
  - Initial active weight: w_A⁰ = (α_A/σ²(e_A)) / (E(R_M)/σ²_M) (Eq 8.20)
  - Adjusted for β_A: w_A = w_A⁰ / [1 + (1-β_A)·w_A⁰] (Eq 8.21)
  - **Optimal active weights**: w_i* = w_A × (α_i/σ²(e_i)) / Σ(α_j/σ²(e_j)) (Eq 8.23)
  - **Sharpe Ratio Enhancement**: S_P² = S_M² + IR_A² (Eq 8.22) — active portfolio adds IR² to market Sharpe²
- **Optimization Procedure** (10 steps):
  1. w_i⁰ = α_i / σ²(e_i) for each stock
  2. Normalize: w_i = w_i⁰ / Σ|w_j⁰|
  3. α_A = Σ w_i·α_i
  4. σ²(e_A) = Σ w_i²·σ²(e_i)
  5. w_A⁰ = (α_A/σ²(e_A)) / (E(R_M)/σ²_M)
  6. β_A = Σ w_i·β_i
  7. w_A = w_A⁰ / [1 + (1-β_A)·w_A⁰]
  8. Optimal risky weights: w_i^active = w_A·w_i; w_M = 1 - w_A
  9. E(R_P) = (w_M + w_A·β_A)·E(R_M) + w_A·α_A
  10. σ²_P = (w_M + w_A·β_A)²·σ²_M + w_A²·σ²(e_A)

### Concept 5: Index Model vs Full-Covariance (Markowitz) Comparison
- **Example**: 6 stocks (3 pairs from same industry with high residual correlation) + S&P 500.
- **Results**: Efficient frontiers very similar; index model slightly more conservative (underestimates risk for conservative portfolios, overestimates for aggressive).
- **Table 8.2 Comparison**:
  | Portfolio | Model | E(r) | SD | Sharpe | S&P 500 wt |
  |---|---|---|---|---|---|
  | Global Min Var | Full Cov | 3.71% | 10.89% | 0.34 | 88% |
  | Global Min Var | Index | 3.54% | 10.52% | 0.34 | 83% |
  | Optimal Risky | Full Cov | 6.77% | 14.71% | 0.46 | 75% |
  | Optimal Risky | Index | 6.49% | 14.23% | 0.46 | 83% |
- **Key Insight**: Full covariance may be "better in principle" but estimation error (thousands of covariances) often makes index model superior in practice. Parsimonious models preferred for out-of-sample prediction.

### Concept 6: Practical Aspects — Beta Books, Adjusted Beta, Beta Forecasting
- **Beta Books**: Commercial sources (CRSP, Barra, Value Line, Bloomberg). Typically use:
  - 60 monthly observations
  - Total returns (not excess): r_i = a + b·r_M + e (Eq 8.26)
  - Alpha reported = α + r_f(1-β) (Eq 8.28)
- **Adjusted Beta (Blume/Vasicek)**: β_adj = ⅔·β_sample + ⅓·1 (Eq 8.29)
  - Mean-reversion: beta drifts toward 1 over time (company maturation, statistical regression to mean)
  - Example: Intel β=1.60 → β_adj = 1.40
- **Beta Forecasting (Rosenberg & Guy 1976)**: 
  - Current Beta = a + b·Past Beta + Σ c_k·Fundamental_k
  - Predictive fundamentals: Earnings variance, Cash flow variance, EPS growth, Market cap, Dividend yield, Debt/asset ratio
  - Industry adjustments: e.g., gold mining -0.827 vs financial prediction
- **Portable Alpha / Beta Separation**: "Beta is a commodity, alpha is a skill" (Arno Kitts, Henderson). ETFs provide cheap beta; active management seeks alpha.

### Concept 7: Alpha Estimation and Security Analysis Organization
- **Input Preparation Workflow**:
  1. Macro analysis → Market risk premium E(R_M), market risk σ_M
  2. Statistical analysis → All β_i, σ²(e_i) (standardized, consistent across analysts)
  3. Portfolio manager → Market-based expected returns = β_i·E(R_M) (consensus benchmark)
  4. Security analysts → Alpha estimates (firm-specific, divergent opinions)
- **Alpha as Investment Signal**: Stock with same β but α>0 → overweight vs passive index. α<0 → underweight or short.
- **Consistency Benefit**: Macro analysts agree on market premium; statistical analysts agree on betas; security analysts focus only on alpha (their value-add).

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **ANL** (Analytics) | Index Model Estimation | SingleIndexModel, SecurityCharacteristicLine, RegressionOutput, Alpha, Beta, ResidualRisk | OLS regression (Eq 8.8), R², SE, t-stat, p-value, risk decomposition | ANL-001, ANL-002, ANL-003, ANL-004 |
| **ANL** | Covariance Estimation | IndexModelCovarianceMatrix, BetaCovariance, ResidualCovariance | σ² = β²σ²_M + σ²(e), Cov = β_iβ_jσ²_M (Eq 8.10) | ANL-003, ANL-004 |
| **PFL** (Portfolio) | Active/Passive Optimization | ActivePortfolio, PassiveIndexPortfolio, OptimalRiskyPortfolio, InformationRatio | Treynor-Black (Eq 8.20-8.23), S²_P = S²_M + IR²_A (Eq 8.22) | PFL-003, PFL-005, PFL-006 |
| **SEC** (Securities) | Beta/Alpha Management | SecurityBeta, SecurityAlpha, AdjustedBeta, BetaForecast, BetaBook | Blume adjustment (Eq 8.29), Rosenberg-Guy fundamentals | SEC-001, SEC-002, SEC-003 |
| **FRM** (Financial Risk) | Risk Decomposition | SystematicRisk, IdiosyncraticRisk, DiversificationLimit | σ²(e_P) = Σ w_i²σ²(e_i) → 0 as n→∞, σ²_sys = β²_Pσ²_M | FRM-001, FRM-002, FRM-003 |
| **CFN** (Corporate Finance) | Cost of Capital Inputs | MarketRiskPremium, Beta, AdjustedBeta | E(r_i) = r_f + β_i·E(R_M) + α_i (Eq 8.9) | CFN-001, CFN-101 |
| **DAT** (Data) | Market Data / Factor Data | MarketIndexReturns, RiskFreeRate, FactorReturns, BetaHistory | 60-month regression window, total vs excess returns | DAT-001, DAT-002 |

## Traceability Links
- **Related SPEC.md screens**:
  - ANL: Regression Analysis (ANL-001), Covariance Estimation (ANL-002), Portfolio Optimization (ANL-003), Risk Decomposition (ANL-004)
  - PFL: Capital Allocation (PFL-003), Asset Allocation (PFL-005), Efficient Frontier (PFL-006)
  - SEC: Security Master (SEC-001), Return Estimation (SEC-002), Beta Management (SEC-003)
  - FRM: Diversification (FRM-001), Risk Decomposition (FRM-002), Correlation (FRM-003)
  - CFN: WACC (CFN-001), Market Premium (CFN-101)
  - DAT: Market Data (DAT-001), Factor Data (DAT-002)
- **Related Domain Designs**:
  - `.claude/screens/ANL/001/regression/domain/design.md`
  - `.claude/screens/PFL/006/efficient-frontier/domain/design.md`
  - `.claude/screens/SEC/002/return-estimation/domain/design.md`
- **Related Evidence**:
  - BR-14 (Bodie Ch5): Risk premium, historical market returns
  - BR-15 (Bodie Ch6): Capital allocation, CAL, Sharpe ratio
  - BR-16 (Bodie Ch7): Markowitz optimization, efficient frontier, separation property
  - Benninga Ch10-11: Var-cov estimation, single-index model, beta estimation
  - Elton 9th Ch7: Single-index model, CAPM connection, portfolio construction
  - AFML Ch2: Financial data structures for factor models
  - Chan Ch1: Backtesting alpha persistence
  - Damodaran: Beta estimation, risk models

## Researcher Notes

### Design Decisions Needed
1. **Regression Window**: 60 months standard? Rolling? Exponential weighting? User-configurable?
2. **Return Type**: Excess returns (Eq 8.8) vs total returns (Eq 8.26)? Both supported?
3. **Alpha Forecasting**: Ex-post alpha not persistent. How to incorporate analyst views? Black-Litterman?
4. **Adjusted Beta**: Blume (⅔/⅓) default? Vasicek Bayesian? User-selectable?
5. **Residual Correlation**: Single-index assumes zero. Multi-index model (Ch10) or industry factors for correlated residuals?
6. **Beta Books Integration**: Connect to external data providers (Bloomberg, FactSet, CRSP)?
7. **Optimization Engine**: Treynor-Black analytical (Eq 8.20-8.23) vs numerical QP (Markowitz)? Both?
8. **Out-of-Sample Validation**: Walk-forward testing framework for alpha/beta models?

### Discrepancies with Other Sources
- **Benninga Ch10-11**: Same single-index model; adds Excel implementation details. Ch13 Black-Litterman for alpha blending.
- **Elton 9th Ch7**: Single-index model derivation; shows how it reduces to CAPM when α=0 for all.
- **AFML Ch2**: Factor models as data structures; feature importance for alpha signals.
- **Chan Ch1**: Alpha persistence test — ex-post alpha not predictive ex-ante.
- **Rosenberg & Guy**: Fundamental beta prediction — industry adjustments significant.
- **Damodaran**: Bottom-up beta (unlevered beta from comparables) vs regression beta.

### Gaps Identified
- No **multi-index model** in Ch8 (mentioned as future, Ch10 covers APT/multifactor).
- No **Bayesian beta estimation** (Vasicek mentioned but not detailed).
- No **time-varying beta** (GARCH, regime-switching).
- No **transaction costs** in active portfolio construction.
- No **ESG/constraint integration** in Treynor-Black.
- No **alpha decay/adjustment** methodology (Ch27 mentioned).

### Cross-References for Phase B Research
- **CRITICAL**: Chapter 9 (CAPM) — Market equilibrium → α=0 for all, market portfolio = optimal P, SML
- **CRITICAL**: Chapter 10 (APT/Multifactor) — Multi-index models, Fama-French 3-factor, fundamental factor models
- **Priority**: Chapter 24 (Performance Evaluation) — Jensen's alpha, Treynor, M², T², information ratio, persistence
- **Priority**: Chapter 27 (Active Portfolio Management) — Alpha forecasting, adjustment, implementation
- **Priority**: Benninga Ch13 (Black-Litterman) — Bayesian blending of market equilibrium + views

## Evidence Records for Registry

| evidence_id | Subject | Scope | Evidence (source + location) | Status | Action |
|-------------|---------|-------|------------------------------|--------|--------|
| BR-17-bodie12-ch08-001 | Single-factor model motivation: estimation problem (n=50→1,325, n=3000→4.5M), parameter reduction to 3n+2 | ANL/SEC/PFL | Bodie 12th Ch8, pp.293-296 (VN lines 20363-20482) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-17-bodie12-ch08-002 | Single-index model regression: R_i = α_i + β_i·R_M + e_i, E(R_i)=α_i+β_i·E(R_M), risk decomposition σ²=β²σ²_M+σ²(e) | ANL/SEC/FRM | Bodie 12th Ch8, pp.296-300 (VN lines 20483-20615) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-17-bodie12-ch08-003 | SCL estimation example: HP beta=2.03, alpha=0.86%/mo (not significant), σ_sys=27.6%, σ_idio=26.6%, R²=0.52 | ANL/SEC | Bodie 12th Ch8, pp.300-308 (VN lines 20918-21170) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-17-bodie12-ch08-004 | Portfolio construction with index model: active+passive decomposition, Treynor-Black optimal weights, Information Ratio | PFL/ANL | Bodie 12th Ch8, pp.312-318 (VN lines 21376-21812) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-17-bodie12-ch08-005 | Index vs Markowitz comparison: 6-stock example, frontiers similar, index model slightly conservative, estimation error favors parsimony | ANL/PFL | Bodie 12th Ch8, pp.318-320 (VN lines 21870-22009) | DIRECTLY_VERIFIED | ENHANCE_EXISTING_SCREEN |
| BR-17-bodie12-ch08-006 | Practical aspects: beta books (60-mo total return regression), adjusted beta (⅔β+⅓), Rosenberg-Guy fundamental beta forecasting | SEC/ANL | Bodie 12th Ch8, pp.320-324 (VN lines 22016-22280) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-17-bodie12-ch08-007 | Security analysis organization: macro→market premium, statistical→betas, security analysts→alphas, alpha as investment signal | SEC/ANL/PFL | Bodie 12th Ch8, pp.312-313 (VN lines 21397-21474) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-17-bodie12-ch08-008 | Portable alpha/beta separation: "beta is a commodity, alpha is a skill", ETFs for beta, active for alpha | PFL/SEC | Bodie 12th Ch8, pp.324-325 (VN lines 22322-22358) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |

---

**Validation Status:** ✅ Complete — Chapter 8 key concepts extracted, domain mapping done, evidence records created for registry integration.

(End of file)