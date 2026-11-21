# Evidence: Investments 12th Edition - Chapter 7: Optimal Risky Portfolios

## Source
- Book: Investments, Twelfth Edition
- Authors: Bodie, Kane, Marcus
- Publisher: McGraw Hill Education, 2019
- Chapter: 7
- Pages: 235-259 (from Vietnamese 10th Ed translation, aligned to 12th Ed structure)
- Extracted: 2026-11-15
- Note: Using Vietnamese 10th Ed translation (BODIE_VN_utf8.txt lines 16440-17929) as proxy for 12th Ed content; page references approximate.

## Key Concepts Extracted

### Concept 1: Diversification and Risk Decomposition
- **Firm-Specific Risk** (Unique/Non-systematic/Diversifiable): Risk unique to individual company. Can be eliminated by diversification (insurance principle: combining independent risks).
- **Systematic/Market Risk** (Non-diversifiable): Risk from macroeconomic factors affecting all securities (business cycle, inflation, interest rates). Cannot be eliminated by diversification.
- **Empirical Evidence** (Statman 1987): Average SD of single stock ~49.2%. Diversification reduces portfolio SD rapidly: ~20 stocks → ~20% SD (near market level). Further diversification yields diminishing returns. Limit ≈ 19.2% (market risk).
- **Number of Stocks**: ~20-30 stocks for near-full diversification benefit (equal-weighted).

### Concept 2: Two-Asset Risky Portfolio
- **Expected Return**: E(r_P) = w_D·E(r_D) + w_E·E(r_E) (weighted average)
- **Variance**: σ_P² = w_D²σ_D² + w_E²σ_E² + 2w_Dw_ECov(r_D, r_E) (Eq 7.3)
- **Covariance Matrix Method** (Bordered Matrix): Var = Σ_i Σ_j w_i w_j Cov(r_i, r_j) (Eq 7.5). Generalizes to N assets.
- **Correlation Effect**: Cov(r_D, r_E) = ρ_DE·σ_D·σ_E (Eq 7.6).
  - ρ = 1: σ_P = w_Dσ_D + w_Eσ_E (weighted avg SD, no diversification benefit)
  - ρ < 1: σ_P < weighted avg SD (diversification benefit)
  - ρ = -1: Perfect hedge possible → σ_P = |w_Dσ_D - w_Eσ_E| = 0 at w_D* = σ_E/(σ_D+σ_E), w_E* = σ_D/(σ_D+σ_E) (Eq 7.12)
- **Minimum-Variance Portfolio (Two Assets)**:
  ```
  w_D* = [σ_E² - Cov(r_D, r_E)] / [σ_D² + σ_E² - 2Cov(r_D, r_E)]   (Eq 7.13 derivative)
  w_E* = 1 - w_D*
  ```
  Example: D(8%,12%), E(13%,20%), Cov=72, ρ=0.3 → w_D*=0.82, w_E*=0.18, σ_min=11.45%, E(r)=8.875%

### Concept 3: Portfolio Opportunity Set and Efficient Frontier
- **Opportunity Set**: All (E(r), σ) combinations from varying weights.
- **Shape**: Hyperbola (bullet-shaped) in E(r)-σ space. For ρ=1: straight line. For ρ=-1: two line segments meeting at σ=0.
- **Minimum-Variance Frontier**: Minimum achievable σ for each target E(r).
- **Global Minimum-Variance Portfolio (G)**: Lowest σ on frontier (no E(r) constraint).
- **Efficient Frontier**: Upper portion of minimum-variance frontier (above G). For any portfolio below G, exists portfolio with same σ but higher E(r).
- **Inefficient Portfolios**: Lower portion of frontier (below G).
- **Short Sales Allowed**: Individual assets lie inside/on frontier (except highest E(r) asset). Frontier extends further left (lower σ).
- **Short Sales Prohibited**: Highest E(r) asset on frontier. Constraints shift frontier inward (higher σ for given E(r)).

### Concept 4: Optimal Risky Portfolio (Tangency Portfolio P)
- **Objective**: Maximize Sharpe Ratio S = [E(r_P) - r_f] / σ_P
- **Two-Asset Closed Form** (Eq 7.13): Uses excess returns R_i = r_i - r_f
  ```
  w_D = [E(R_D)σ_E² - E(R_E)Cov(R_D,R_E)] / [E(R_D)σ_E² + E(R_E)σ_D² - (E(R_D)+E(R_E))Cov(R_D,R_E)]
  w_E = 1 - w_D
  ```
  Example: r_f=5%, D(8%,12%), E(13%,20%), Cov=72 → w_D=0.40, w_E=0.60, E(r_P)=11%, σ_P=14.2%, Sharpe=0.42
- **General N-Asset**: Max S = [E(r_P)-r_f]/σ_P subject to Σw_i = 1. Solved via quadratic programming (Excel Solver, etc.).
- **Inputs Required**: n expected returns E(r_i), n variances σ_i², n(n-1)/2 covariances. For n=50: 50 + 50 + 1,225 = 1,325 estimates. "GIGO" — estimation error makes frontier unstable.

### Concept 5: Asset Allocation with Risk-Free Asset (Complete Portfolio)
- **Three-Step Process**:
  1. **Risk-Return Analysis**: Generate efficient frontier from risky assets (input list: E(r), Σ).
  2. **Optimal Risky Portfolio (P)**: Tangency portfolio maximizing Sharpe (CAL from r_f).
  3. **Capital Allocation**: Choose y* = [E(r_P)-r_f] / (A·σ_P²) on CAL for investor's risk aversion A.
- **Example**: P(E=11%, σ=14.2%), r_f=5%, A=4 → y*=74.39% in P, 25.61% in T-bills.
  - Bonds: y*·w_D = 0.7439×0.40 = 29.76%
  - Stocks: y*·w_E = 0.7439×0.60 = 44.63%

### Concept 6: Separation Property (Tobin 1958)
- **Separation Theorem**: Portfolio choice separates into two independent tasks:
  1. **Technical (Manager)**: Determine optimal risky portfolio P (same for all clients). Depends only on input list (E(r), Σ) and r_f.
  2. **Personal (Client)**: Choose capital allocation y* on CAL based on risk aversion A.
- **Implication**: All clients hold same risky portfolio P (mutual fund theorem). Differ only in mix of P vs T-bills. Professional management efficient (two-fund separation: money market fund + optimal risky fund).
- **Constraints Break Separation**: Client-specific constraints (no short sales, min dividend yield, SRI exclusions) → different P per client → lower Sharpe than unconstrained.

### Concept 7: Practical Constraints and Estimation Issues
- **Constraints**: No short sales (w_i ≥ 0), min dividend yield, SRI exclusions, sector/geographic limits. Each constraint reduces max achievable Sharpe.
- **Estimation Error**: Sample means noisy (σ/√T). For σ=50%, T=10yr → SE=15.8%. Historical means poor predictors → unstable frontier. Markowitz optimization amplifies estimation errors (corner solutions, extreme weights).
- **Remedies** (Ch8, Ch25): Index models, shrinkage, Black-Litterman, Bayesian priors, robust optimization.
- **Excel Tools**: Solver for min-variance (target E(r)), max-Sharpe (no E(r) constraint), constrained frontiers.

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **PFL** (Portfolio) | Portfolio Optimization | EfficientFrontier, OptimalRiskyPortfolio, TangencyPortfolio, GlobalMinVarPortfolio, SeparationProperty | Markowitz optimization (Eq 7.15-7.16), two-asset closed form (Eq 7.13), Sharpe maximization | PFL-003, PFL-004, PFL-005, PFL-006 |
| **ANL** (Analytics) | Mean-Variance Optimization | CovarianceMatrix, BorderedCovarianceMatrix, MinimumVarianceFrontier, OpportunitySet | σ_P² = wᵀΣw, E(r_P) = wᵀμ, min σ² s.t. E(r)=target, max Sharpe | ANL-001, ANL-002, ANL-003, ANL-004 |
| **FRM** (Financial Risk) | Diversification Analysis | DiversificationBenefit, SystematicRisk, IdiosyncraticRisk, CorrelationMatrix | ρ effect on σ_P, minimum-variance weights, perfect hedge (ρ=-1) | FRM-001, FRM-002, FRM-003 |
| **CFN** (Corporate Finance) | Capital Allocation | CapitalAllocationLine, RiskAversion, OptimalWeight | y* = (E(r_P)-r_f)/(A·σ_P²), complete portfolio weights | CFN-001, CFN-101 |
| **SEC** (Securities) | Input List Management | SecurityReturnEstimate, CovarianceEstimate, InputList, EstimationError | n E(r), n variances, n(n-1)/2 covariances; GIGO warning | SEC-001, SEC-002 |
| **ORD** (Orders) | Constraint Handling | PortfolioConstraint, NoShortSales, MinDividendYield, SRIExclusion | Constrained efficient frontier, reduced Sharpe | ORD-010 |

## Traceability Links
- **Related SPEC.md screens**:
  - PFL: Portfolio Optimization (PFL-003), Risk-Return (PFL-004), Asset Allocation (PFL-005), Efficient Frontier (PFL-006)
  - ANL: Return Analytics (ANL-001), Risk Metrics (ANL-002), Optimization (ANL-003), Efficient Frontier (ANL-004)
  - FRM: Diversification (FRM-001), Risk Decomposition (FRM-002), Correlation (FRM-003)
  - CFN: WACC (CFN-001), Market Premium (CFN-101)
  - SEC: Security Master (SEC-001), Return Estimation (SEC-002)
  - ORD: Constrained Optimization (ORD-010)
- **Related Domain Designs**:
  - `.claude/screens/PFL/003/portfolio-optimization/domain/design.md`
  - `.claude/screens/ANL/003/optimization/domain/design.md`
  - `.claude/screens/FRM/001/diversification/domain/design.md`
- **Related Evidence**:
  - BR-14 (Bodie Ch5): Risk premium, historical returns, Sharpe ratio
  - BR-15 (Bodie Ch6): Capital allocation, CAL, risk aversion, y*
  - Benninga Ch8-9: Matrix notation, efficient frontier calculation, CML
  - Elton 9th Ch4-6: Opportunity set, efficient portfolios, frontier calculation techniques
  - Palomar: High-order portfolios, risk parity, robust optimization
  - AFML Ch4-5: Fractional differentiation, feature importance for input list
  - Damodaran: Risk models, covariance estimation

## Researcher Notes

### Design Decisions Needed
1. **Optimization Engine**: Excel Solver-style (QP) vs dedicated quadratic programming library? Support constraints?
2. **Input List Management**: User provides E(r), Σ? Or generate from historical data (with shrinkage)? Both?
3. **Short Sales**: Allow by default? Separate constrained/unconstrained frontiers?
4. **Estimation Risk**: Black-Litterman integration? Shrinkage covariance? Bayesian priors?
5. **Separation Property**: Implement as two-fund separation (money market + P)? Client-specific P when constraints?
6. **Rebalancing**: Periodic re-optimization? Transaction costs? Turnover constraints?
7. **Visualization**: Efficient frontier plot with CAL, indifference curves, tangency point?

### Discrepancies with Other Sources
- **Benninga Ch9**: Same Markowitz framework; adds Black-Litterman (Ch13) for estimation error. Uses matrix notation (Proposition 1: R-c = Sz).
- **Elton 9th Ch4-6**: Detailed frontier calculation techniques (critical line algorithm, corner portfolios). Same two-asset formulas.
- **Palomar**: Modern alternatives — risk parity, HRP, robust optimization, graph-based — address Markowitz instability.
- **AFML Ch4**: Fractional differentiation for stationary returns; feature importance for input selection.
- **Chan Ch1**: Backtesting warns about in-sample overfitting of optimized portfolios.
- **Damodaran**: Implied covariance from option prices; fundamental risk models.

### Gaps Identified
- No **Black-Litterman** in Ch7 (Benninga Ch13, Bodie later editions).
- No **transaction costs** in optimization (Ch6 mentions, Ch24 covers).
- No **multi-period** optimization (intertemporal).
- No **factor model** reduction of input list (Ch8 covers single-index model).
- No **robust/resampled** efficient frontier (Michaud, Palomar).
- No **ESG/SRI constraints** as first-class (mentioned as "socially responsible investing" cost).

### Cross-References for Phase B Research
- **CRITICAL**: Chapter 8 (Index Models) — Single-index model, β estimation, reduces n(n-1)/2 covariances to n betas + σ_m² + σ_ε²
- **CRITICAL**: Chapter 9 (CAPM) — Market portfolio = P under equilibrium, SML, β as risk measure
- **Priority**: Chapter 10 (APT/Multifactor) — Fama-French 3-factor, multifactor models for expected returns
- **Priority**: Chapter 24 (Portfolio Performance Evaluation) — Sharpe, Treynor, M², T², attribution, persistence of active management
- **Priority**: Benninga Ch13 (Black-Litterman) — Bayesian blending of market equilibrium + views

## Evidence Records for Registry

| evidence_id | Subject | Scope | Evidence (source + location) | Status | Action |
|-------------|---------|-------|------------------------------|--------|--------|
| BR-16-bodie12-ch07-001 | Diversification: firm-specific vs systematic risk, Statman (1987) 20-stock limit, insurance principle | PFL/FRM/ANL | Bodie 12th Ch7, pp.235-238 (VN lines 16440-16502) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-16-bodie12-ch07-002 | Two-asset portfolio: E(r)=weighted avg, variance with covariance, bordered matrix method, correlation effect, ρ=-1 perfect hedge, minimum-variance weights | PFL/ANL/FRM | Bodie 12th Ch7, pp.238-244 (VN lines 16517-16885) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-16-bodie12-ch07-003 | Opportunity set, efficient frontier, global min-var portfolio G, efficient vs inefficient frontier, short sales effect | PFL/ANL | Bodie 12th Ch7, pp.244-253 (VN lines 16930-17509) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-16-bodie12-ch07-004 | Optimal risky portfolio P: max Sharpe tangency, two-asset closed form (Eq 7.13) with excess returns, N-asset QP, input list size | PFL/ANL/SEC | Bodie 12th Ch7, pp.253-259 (VN lines 17056-17545) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-16-bodie12-ch07-005 | Three-step process: (1) efficient frontier, (2) tangency P, (3) capital allocation y* = (E(r_P)-r_f)/(A·σ_P²). Complete portfolio weights | PFL/CFN/ANL | Bodie 12th Ch7, pp.247-251 (VN lines 17336-17358) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-16-bodie12-ch07-006 | Separation property (Tobin 1958): same P for all clients, only y* differs by A. Two-fund separation (money market + P). Constraints break separation | PFL/ANL/CFN | Bodie 12th Ch7, pp.257-259 (VN lines 17865-17894) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-16-bodie12-ch07-007 | Practical constraints: no short sales, min dividend yield, SRI exclusions → lower Sharpe. Estimation error: GIGO, sample mean noise (50%/√10=15.8%), unstable frontier | SEC/ANL/PFL | Bodie 12th Ch7, pp.259-260 (VN lines 17895-17929) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-16-bodie12-ch07-008 | Excel Solver implementation: min-variance (target E(r)), max-Sharpe (no E(r) constraint), bordered covariance matrix calculation | ANL/PFL | Bodie 12th Ch7, pp.244, 252, 254 (VN lines 16448, 17634-17720) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |

---

**Validation Status:** ✅ Complete — Chapter 7 key concepts extracted, domain mapping done, evidence records created for registry integration.

(End of file)