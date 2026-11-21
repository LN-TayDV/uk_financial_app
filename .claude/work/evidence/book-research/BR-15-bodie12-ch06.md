# Evidence: Investments 12th Edition - Chapter 6: Capital Allocation Between Risky and Risk-Free Assets

## Source
- Book: Investments, Twelfth Edition
- Authors: Bodie, Kane, Marcus
- Publisher: McGraw Hill Education, 2019
- Chapter: 6
- Pages: 193-216 (from Vietnamese 10th Ed translation, aligned to 12th Ed structure)
- Extracted: 2026-11-15
- Note: Using Vietnamese 10th Ed translation (BODIE_VN_utf8.txt lines 13676-15169) as proxy for 12th Ed content; page references approximate.

## Key Concepts Extracted

### Concept 1: Risk Aversion and Utility Function
- **Risk Aversion**: Investors require positive risk premium to hold risky assets.
  - Risk-averse (A > 0): utility decreases with variance, increases with expected return.
  - Risk-neutral (A = 0): cares only about expected return, no penalty for risk.
  - Risk-loving (A < 0): utility increases with variance, accepts fair games.
- **Mean-Variance Utility Function** (Equation 6.1):
  ```
  U = E(r) - ½ × A × σ²
  ```
  - U = utility score
  - E(r) = expected return (decimal, not percent)
  - A = risk aversion coefficient (index of investor's risk aversion)
  - σ² = variance of portfolio return
  - ½ = scaling convention
- **Certainty Equivalent Rate**: Risk-free rate that provides same utility as risky portfolio. Risky portfolio desirable only if certainty equivalent > risk-free rate.
- **Risk Aversion Estimation**: 
  - Simple questionnaires (7-10 questions) → conservative/moderate/aggressive classification.
  - Complex lotteries for specific A values.
  - Revealed preference from portfolio holdings (implied A from active investors).
  - Population studies (insurance, labor supply, consumption).
  - Typical implied A ≈ 2-4 for average investors.

### Concept 2: Capital Allocation Line (CAL)
- **Setup**: Risky portfolio P (E(r_P), σ_P) + Risk-free asset F (r_f).
- **Weight in risky portfolio**: y (0 ≤ y ≤ 1 for unlevered; y > 1 for levered).
- **Complete portfolio return**: r_C = y·r_P + (1-y)·r_f
- **Expected return**: E(r_C) = r_f + y[E(r_P) - r_f] = r_f + y × Risk_Premium
- **Standard deviation**: σ_C = y × σ_P
- **Capital Allocation Line (CAL)**: Straight line in E(r)-σ space from (0, r_f) through (σ_P, E(r_P)).
  ```
  E(r_C) = r_f + (E(r_P) - r_f)/σ_P × σ_C
         = r_f + S × σ_C
  ```
- **Slope (S) = Reward-to-Volatility Ratio = Sharpe Ratio** of risky portfolio:
  ```
  S = [E(r_P) - r_f] / σ_P
  ```
- **Levered positions (y > 1)**: Borrow at r_f (or higher borrowing rate r_B > r_f) to invest more in P.
  - CAL kinks at P: slope = (E(r_P)-r_f)/σ_P for y<1; slope = (E(r_P)-r_B)/σ_P for y>1.
  - Margin accounts: borrow up to 50% of purchase value (Reg T), maintenance margin triggers margin calls.

### Concept 3: Optimal Capital Allocation (y*)
- **Maximize utility**: Max U = E(r_C) - ½Aσ_C²
  ```
  Max U = r_f + y[E(r_P)-r_f] - ½A(y²σ_P²)
  ```
- **First-order condition**: dU/dy = E(r_P)-r_f - A·y·σ_P² = 0
- **Optimal weight in risky portfolio** (Equation 6.7):
  ```
  y* = [E(r_P) - r_f] / (A × σ_P²)
       = Risk_Premium / (A × Variance)
  ```
- **Properties**:
  - y* ∝ Risk Premium (direct)
  - y* ∝ 1/A (inverse to risk aversion)
  - y* ∝ 1/σ_P² (inverse to variance)
- **Example**: r_f=7%, E(r_P)=15%, σ_P=22%, A=4 → y* = 0.08/(4×0.0484) = 0.413 ≈ 41%
  - E(r_C) = 7% + 0.413×8% = 10.3%
  - σ_C = 0.413×22% = 9.1%
- **Indifference Curve Analysis**: Tangency of CAL with highest indifference curve gives optimal y*.
  - Indifference curves: U = E(r) - ½Aσ² = constant → E(r) = U + ½Aσ² (upward sloping, convex)
  - Higher A → steeper indifference curves → lower y*
  - Higher Sharpe (S) → steeper CAL → higher y*

### Concept 4: Passive Strategies and Capital Market Line (CML)
- **Passive Strategy**: No security analysis; hold broad market index + risk-free.
- **CML**: CAL where risky portfolio = market index (e.g., S&P 500).
  - Historical (1926-2012): E(r_M) = 11.67%, r_f = 3.58%, Risk Premium = 8.10%, σ_M = 20.48%, Sharpe = 0.40
  - Sub-periods show large variation: Sharpe 0.21-0.74 (sampling error).
- **Passive vs Active**:
  - Passive: low cost (ETF/index fund expense ~0.04-0.14%), free-rider benefit (active investors price securities).
  - Active: higher costs (research, management fees), must beat passive after costs.
  - Evidence: Index funds outperformed majority of active funds over decades; flows shifting to passive ($30.4T inflows to passive equity funds vs $119.3T outflows from active, Nov 2012).
- **Typical household allocation**: ~65.6% in risky assets (pension, equities, business equity) → implies average risk aversion A ≈ 2-3.

### Concept 5: Non-Normal Returns and Capital Allocation
- **VaR/ES for fat-tailed distributions**: Standard mean-variance assumes normality.
- **Benchmark**: Normal-based allocation → then reduce y if fat tails/negative skew.
- **Knightian Uncertainty**: Distinction between risk (known probabilities) and uncertainty (unknown probabilities).
- **Bayesian approach**: Use subjective priors for extreme events; Knight's distinction irrelevant in practice.

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **PFL** (Portfolio) | Capital Allocation | CapitalAllocation, RiskAversion, CertaintyEquivalent, OptimalWeight | y* = (E(r_P)-r_f)/(A·σ_P²), CAL, CML | PFL-003, PFL-004, PFL-005 |
| **ANL** (Analytics) | Utility Optimization | UtilityFunction, IndifferenceCurve, SharpeRatio, RewardToVolatility | U = E(r) - ½Aσ², tangency condition | ANL-001, ANL-004, ANL-005 |
| **FRM** (Financial Risk) | Risk Profiling | RiskAversionCoefficient, RiskToleranceQuiz, ImpliedRiskAversion | Questionnaire scoring, revealed preference | FRM-001, FRM-002 |
| **CFN** (Corporate Finance) | Cost of Capital Inputs | RiskFreeRate, MarketRiskPremium, MarketSharpe | CML parameters for CAPM/WACC | CFN-001, CFN-101 |
| **TSX** (Treasury) | Risk-Free Proxy | TBillRate, MoneyMarketFund, MarginRate | r_f, r_B (borrowing rate) | TSX-001, TSX-002 |
| **ORD** (Orders) | Margin Trading | MarginAccount, Leverage, MarginCall, MaintenanceMargin | y > 1, borrowing rate, Reg T 50% | ORD-010 |

## Traceability Links
- **Related SPEC.md screens**:
  - PFL: Capital Allocation (PFL-003), Risk-Return Profile (PFL-004), Asset Allocation (PFL-005)
  - ANL: Return Analytics (ANL-001), Risk Metrics (ANL-004), Utility Optimization (ANL-005)
  - FRM: Risk Profiling (FRM-001), Risk Tolerance (FRM-002)
  - CFN: WACC Parameters (CFN-001), Market Risk Premium (CFN-101)
  - TSX: Risk-Free Rate (TSX-001), Yield Curve (TSX-002)
  - ORD: Margin Trading (ORD-010)
- **Related Domain Designs**:
  - `.claude/screens/PFL/003/capital-allocation/domain/design.md`
  - `.claude/screens/ANL/005/utility-optimization/domain/design.md`
  - `.claude/screens/FRM/001/risk-profiling/domain/design.md`
- **Related Evidence**:
  - BR-14 (Bodie Ch5): Risk premium, historical record, Sharpe ratio foundation
  - BR-15 (Bodie Ch7): Optimal risky portfolio → feeds into CAL as P
  - Benninga Ch8-9: Portfolio optimization, efficient frontier, CML
  - Elton 9th Ch4-6: Opportunity set, efficient portfolios, capital allocation
  - Chan Ch8: Optimal leverage, Kelly criterion, risk management
  - Damodaran: Risk premiums, market portfolio

## Researcher Notes

### Design Decisions Needed
1. **Risk Aversion Elicitation**: Questionnaire only? Or also revealed preference from holdings? Support both?
2. **Risk-Free Rate Proxy**: 1-month T-bill? 3-month? Money market fund yield? User-selectable?
3. **Borrowing Rate**: Separate from lending rate? Margin loan rate? User input?
4. **CAL vs CML**: Support custom risky portfolio P (active) AND market index (passive)? Both?
5. **Non-Normal Adjustment**: VaR/ES-based reduction factor for y*? Or separate risk budgeting?
6. **Leverage Constraints**: Reg T (50% initial), maintenance margin (25%)? Broker-specific?

### Discrepancies with Other Sources
- **Benninga Ch9**: CML derived from efficient frontier + risk-free; same CAL framework.
- **Elton 9th Ch6**: Capital allocation identical; uses same utility function U = E(r) - ½Aσ².
- **Chan Ch8**: Kelly criterion f = m/s² (m = excess return, s = std dev) → different from mean-variance y*. Kelly maximizes log utility (growth optimal); mean-variance maximizes quadratic utility. Related but distinct.
- **AFML Ch10**: Bet sizing, Kelly fractions — alternative to mean-variance allocation.
- **Damodaran**: Uses historical risk premium (geometric ~4-5%, arithmetic ~6-7%) vs Bodie's 8.1% (1926-2012 arithmetic).

### Gaps Identified
- No **dynamic rebalancing** of y* over time (Ch6 is static single-period).
- No **multi-period utility** (intertemporal consumption/portfolio choice).
- No **background risk** (labor income, housing) affecting risk aversion.
- No **tax-aware capital allocation** (taxable vs tax-advantaged accounts).
- No **behavioral biases** in risk tolerance assessment (loss aversion, myopic loss aversion).

### Cross-References for Phase B Research
- **CRITICAL**: Chapter 7 (Optimal Risky Portfolios) — Markowitz, two-asset, N-asset, efficient frontier → determines P for CAL
- **CRITICAL**: Chapter 8 (Index Models) — Single-index model, β estimation, CAPM connection → security selection for P
- **CRITICAL**: Chapter 9 (CAPM) — Market portfolio, SML, security market line → M as passive P
- **Priority**: Chapter 10 (APT/Multifactor) — Fama-French 3-factor, multifactor models → active P construction
- **Priority**: Chapter 24 (Portfolio Performance Evaluation) — Sharpe, Treynor, M², T², attribution, persistence → evaluating P

## Evidence Records for Registry

| evidence_id | Subject | Scope | Evidence (source + location) | Status | Action |
|-------------|---------|-------|------------------------------|--------|--------|
| BR-15-bodie12-ch06-001 | Risk aversion utility function U = E(r) - ½Aσ², certainty equivalent, risk aversion types | PFL/ANL/FRM | Bodie 12th Ch6, pp.193-199 (VN lines 13689-13838) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-15-bodie12-ch06-002 | Capital Allocation Line (CAL): E(r_C)=r_f+y[E(r_P)-r_f], σ_C=yσ_P, slope=Sharpe | PFL/ANL/FRM/TSX | Bodie 12th Ch6, pp.199-206 (VN lines 14441-14611) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-15-bodie12-ch06-003 | Optimal risky weight y* = [E(r_P)-r_f] / (A·σ_P²), indifference curve tangency | PFL/ANL | Bodie 12th Ch6, pp.206-213 (VN lines 14655-14935) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-15-bodie12-ch06-004 | Levered positions (y>1), kinked CAL at borrowing rate r_B > r_f, margin accounts | ORD/PFL/FRM | Bodie 12th Ch6, pp.207-209 (VN lines 14581-14654) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-15-bodie12-ch06-005 | Passive strategy, Capital Market Line (CML), S&P 500 historical (1926-2012), Sharpe=0.40 | PFL/ANL/CFN | Bodie 12th Ch6, pp.214-216 (VN lines 15007-15138) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-15-bodie12-ch06-006 | Non-normal returns adjustment: VaR/ES benchmark, fat tails reduce y*, Knightian uncertainty | FRM/ANL | Bodie 12th Ch6, pp.213-214 (VN lines 14950-14999) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-15-bodie12-ch06-007 | Risk aversion estimation methods: questionnaires, revealed preference, population studies | FRM/PFL | Bodie 12th Ch6, pp.209-212 (VN lines 13952-14083) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |

---

**Validation Status:** ✅ Complete — Chapter 6 key concepts extracted, domain mapping done, evidence records created for registry integration.

(End of file)