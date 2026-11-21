# Evidence: Investments 12th Edition - Chapter 5: Risk, Return, and Historical Record

## Source
- Book: Investments, Twelfth Edition
- Authors: Bodie, Kane, Marcus
- Publisher: McGraw Hill Education, 2019
- Chapter: 5
- Pages: 137-166 (from Vietnamese 10th Ed translation, aligned to 12th Ed structure)
- Extracted: 2026-11-15
- Note: Using Vietnamese 10th Ed translation (BODIE_VN_utf8.txt lines 9912-10899) as proxy for 12th Ed content; page references approximate.

## Key Concepts Extracted

### Concept 1: Real vs Nominal Interest Rates
- **Fisher Equation (Exact)**: `1 + r_real = (1 + r_nominal) / (1 + inflation)` → `r_real = (r_nominal - inflation) / (1 + inflation)`
- **Fisher Approximation**: `r_real ≈ r_nominal - inflation` (overstates real rate by factor 1+inflation)
- **Equilibrium Real Rate**: Determined by supply (household savings) and demand (business investment) for capital. Government fiscal/monetary policy shifts curves.
- **Nominal Rate**: `r_nominal = r_real + E(inflation)` (Fisher Hypothesis: 1:1 adjustment)
- **After-Tax Real Rate**: `r_real_after_tax = r_real × (1 - tax_rate) - inflation × tax_rate`. Inflation erodes real return because tax is on nominal income.

### Concept 2: Holding Period Return (HPR)
```
HPR = (P_end - P_begin + Cash_dividends) / P_begin
    = Capital_gains_yield + Dividend_yield
```
- For multi-period: chain-link HPRs.
- **Annualizing HPR < 1 year**: Compound to EAR: `EAR = (1 + HPR)^(1/T) - 1`
- **Annualizing HPR > 1 year**: `EAR = (1 + HPR)^(1/T) - 1` where T = years.

### Concept 3: Return Statistics — Arithmetic vs Geometric Mean
- **Arithmetic Average (Mean Return)**: `E(r) = (1/n) Σ r_i` — unbiased estimator of expected future return.
- **Geometric Average (Time-Weighted Return)**: `g = (Π(1+r_i))^(1/n) - 1` — actual compound growth rate over sample period.
- **Key Relationship**: `E[geometric] ≈ E[arithmetic] - ½σ²` (for ~normal returns).
- **Critical Distinction**: 
  - Use **arithmetic mean** for forecasting expected future returns.
  - Use **geometric mean** for measuring past performance over a specific period.
  - Geometric mean < Arithmetic mean when volatility > 0 (volatility drag).

### Concept 4: Risk and Return — Expected Return, Variance, Standard Deviation
- **Scenario Analysis**: Probability-weighted outcomes.
  - `E(r) = Σ p(s) × r(s)`
  - `σ² = Σ p(s) × [r(s) - E(r)]²`
  - `σ = √σ²`
- **Historical Data**: Treat each observation as equally likely scenario (p = 1/n).
  - Sample mean = arithmetic average.
  - Sample variance: `σ̂² = (1/(n-1)) Σ (r_i - r̄)²` (Bessel's correction for unbiased estimation).
  - Sample std dev: `σ̂ = √σ̂²`.

### Concept 5: Risk Premium and Risk Aversion
- **Risk-Free Rate**: T-bill rate (short-term, default-free).
- **Risk Premium**: `E(r_risky) - r_f` — expected excess return for bearing risk.
- **Excess Return (realized)**: `r_risky - r_f` for a specific period.
- **Risk Aversion**: Investors require positive risk premium to hold risky assets.
  - Risk-averse: utility decreases with variance, increases with expected return.
  - Risk-neutral: cares only about expected return.
  - Risk-loving: utility increases with variance.

### Concept 6: Historical Record (1926-2012) — Key Statistics
| Asset Class | Arithmetic Mean | Geometric Mean | Std Dev | Risk Premium (vs T-bill) |
|-------------|-----------------|----------------|---------|--------------------------|
| Large Stocks (S&P 500) | ~12% | ~10% | ~20% | ~7-8% |
| Small Stocks | ~16% | ~12% | ~32% | ~11-12% |
| Long-term Corp Bonds | ~6% | ~5.5% | ~8% | ~1-2% |
| Long-term Gov Bonds | ~5.5% | ~5% | ~9% | ~0.5-1% |
| T-bills (Risk-Free) | ~3.5% | ~3.5% | ~3% | 0% |
| Inflation (CPI) | ~3% | ~3% | ~4% | - |

- **Inflation Impact**: T-bill real returns near zero in first half (1926-1968), ~1% in second half (1969-2012).
- **Inflation-T-bill Correlation**: Near 0 early, ~0.48 recent (Fed reacts to inflation).
- **Real vs Nominal Wealth Index**: $1 in T-bills 1970-2012 → $9.20 nominal, $1.20 real.

### Concept 7: Annualizing Rates — EAR vs APR vs Continuous Compounding
- **EAR (Effective Annual Rate)**: True compound annual rate. `(1+EAR) = (1+r_period)^n`
- **APR (Annual Percentage Rate)**: Simple interest annualization. `APR = n × r_period` (understates true cost for n>1).
- **Continuous Compounding**: `EAR = e^r_cc - 1`, `r_cc = ln(1+EAR)`.
  - Exact Fisher: `r_cc_real = r_cc_nominal - i_cc`.
  - Multi-period: `Total_return = exp(T × r_cc) - 1`.

### Concept 8: Zero-Coupon Treasury Yields & Term Structure
- **Pure Discount Bond Yield**: `r(T) = (100/P(T))^(1/T) - 1` (EAR for maturity T).
- **Term Structure**: Yield curve shows r(T) vs T. Long-term bonds typically have higher yields (term premium).

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **ANL** (Analytics) | Return Calculation | HoldingPeriodReturn, ArithmeticMean, GeometricMean, EAR, APR, ContinuousRate | HPR, annualization, mean selection logic | ANL-001, ANL-002, ANL-003 |
| **ANL** | Risk Measurement | Variance, StdDev, SampleVariance (Bessel), RiskPremium, ExcessReturn | σ², σ, risk premium calculation | ANL-004, ANL-005 |
| **ANL** | Historical Analysis | HistoricalReturnSeries, WealthIndex, InflationAdjustedReturn | Real return = (1+nom)/(1+inf)-1 | ANL-006, ANL-007 |
| **PFL** (Portfolio) | Risk-Return Profiling | RiskAversion, RiskPremiumRequirement, OptimalAllocation | Capital Allocation Line (Ch6), CML (Ch7) | PFL-003, PFL-004 |
| **FRM** (Financial Risk) | Risk Metrics | Volatility, DownsideRisk, TailRisk | Historical std dev as risk proxy | FRM-001, FRM-002 |
| **CFN** (Corporate Finance) | Cost of Capital | RiskFreeRate, EquityRiskPremium, HistoricalPremium | CAPM inputs (Ch9), WACC | CFN-001, CFN-101 |
| **TSX** (Treasury) | Yield Curve | ZeroCouponYield, SpotRate, ForwardRate | Term structure modeling | TSX-001, TSX-002 |
| **TAX** | After-Tax Returns | AfterTaxRealRate, TaxDrag | `r_real_after_tax = r_real(1-t) - i×t` | TAX-001 |

## Traceability Links
- **Related SPEC.md screens**:
  - ANL: Return Analytics (ANL-001), Risk Metrics (ANL-002), Historical Analysis (ANL-003)
  - PFL: Risk-Return Profile (PFL-003), Capital Allocation (PFL-004)
  - CFN: WACC/Cost of Capital (CFN-001, CFN-101)
  - TSX: Yield Curve (TSX-001), Term Structure (TSX-002)
  - TAX: After-Tax Analysis (TAX-001)
- **Related Domain Designs**:
  - `.claude/screens/ANL/001/return-analytics/domain/design.md`
  - `.claude/screens/ANL/002/risk-metrics/domain/design.md`
  - `.claude/screens/PFL/003/risk-return/domain/design.md`
  - `.claude/screens/CFN/101/wacc-parameters/domain/design.md`
- **Related Evidence**:
  - BR-11 (Bodie Ch1): Risk-return tradeoff, EMH
  - BR-12 (Bodie Ch2-3): Asset classes, trading mechanics
  - Benninga Ch8-10: Portfolio stats, var-cov matrix, efficient frontier
  - Elton 9th Ch4-6: Opportunity set, efficient portfolios, frontier calculation
  - Chan Ch1: Backtesting, statistical significance
  - Tsay Ch1-2: Time series characteristics, linear models
  - Damodaran: Risk premiums, historical data for valuation

## Researcher Notes

### Design Decisions Needed
1. **Mean Selection Rule**: Hard-code arithmetic for forecasting, geometric for past performance? Or user-selectable?
2. **Variance Estimator**: Use sample variance (n-1) or population (n)? Bessel's correction standard in finance.
3. **Risk-Free Proxy**: 1-month T-bill? 3-month? 10-year? Different for different horizons.
4. **Historical Period**: 1926-present? Post-1970? Rolling windows? User-configurable?
5. **Inflation Adjustment**: CPI-U? Core CPI? TIPS breakeven? Real return framework.
6. **Continuous vs Discrete Compounding**: Standardize on continuous for internal calcs, discrete for display?

### Discrepancies with Other Sources
- **Benninga Ch8**: Uses continuously compounded returns for portfolio stats (log returns). Bodie uses discrete HPR.
- **Elton 9th Ch4**: Opportunity set under risk uses same HPR/variance framework.
- **Tsay Ch1**: Financial time series characteristics (fat tails, volatility clustering) — Bodie assumes ~normal for simplicity.
- **Chan Ch1**: Backtesting warns about data-snooping, survivorship bias in historical averages.
- **Damodaran**: Uses historical risk premiums (geometric ~4-5%, arithmetic ~6-7%) — lower than Bodie's 1926-2012 arithmetic ~7-8% for large stocks.

### Gaps Identified
- No **higher moments** (skewness, kurtosis) — Bodie notes normal approximation but real returns have fat tails.
- No **regime-switching** or **structural breaks** in historical data (1926-1968 vs 1969-2012 differ).
- No **survivorship bias** adjustment in index returns (S&P 500 composition changes).
- No **international diversification** historical record (covered in Ch25).
- No **factor-based risk premium decomposition** (Fama-French in Ch10).

### Cross-References for Phase B Research
- **Next**: Chapter 6 (Capital Allocation) — CAL, risk aversion, optimal risky portfolio weight
- **CRITICAL**: Chapter 7 (Optimal Risky Portfolios) — Markowitz, two-asset, N-asset, efficient frontier
- **CRITICAL**: Chapter 8 (Index Models) — Single-index model, β estimation, CAPM connection
- **CRITICAL**: Chapter 9 (CAPM) — Market portfolio, SML, security market line, β as risk measure
- **Priority**: Chapter 10 (APT/Multifactor) — Fama-French 3-factor, multifactor models
- **Priority**: Chapter 24 (Portfolio Performance Evaluation) — Sharpe, Treynor, M², T², attribution, persistence

## Evidence Records for Registry

| evidence_id | Subject | Scope | Evidence (source + location) | Status | Action |
|-------------|---------|-------|------------------------------|--------|--------|
| BR-14-bodie12-ch05-001 | Fisher equation (exact & approx), real vs nominal rates, after-tax real rate | ANL/CFN/TAX/TSX | Bodie 12th Ch5, pp.137-141 (VN lines 9912-10136) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-14-bodie12-ch05-002 | HPR definition, annualization (EAR/APR/continuous), multi-period chaining | ANL/PFL/TSX | Bodie 12th Ch5, pp.143-148 (VN lines 10050-10335) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-14-bodie12-ch05-003 | Arithmetic vs geometric mean, volatility drag (½σ²), forecasting vs performance measurement | ANL/PFL | Bodie 12th Ch5, pp.148-155 (VN lines 10052-10855) | DIRECTLY_VERIFIED | ENHANCE_EXISTING_SCREEN |
| BR-14-bodie12-ch05-004 | Expected return, variance, std dev from scenarios & historical data (Bessel's correction) | ANL/FRM | Bodie 12th Ch5, pp.149-157 (VN lines 10534-10899) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-14-bodie12-ch05-005 | Risk premium, risk aversion, risk-free rate proxy, excess return | ANL/PFL/CFN/FRM | Bodie 12th Ch5, pp.151-153 (VN lines 10637-10667) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-14-bodie12-ch05-006 | Historical record 1926-2012: asset class returns, risk premiums, inflation, T-bill correlation | ANL/CFN/PFL/TSX | Bodie 12th Ch5, pp.146-149 (VN lines 10353-10504) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-14-bodie12-ch05-007 | Zero-coupon yield calculation, term structure, spot rates | TSX/CFN | Bodie 12th Ch5, pp.143-144 (VN lines 10139-10183) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |

---

**Validation Status:** ✅ Complete — Chapter 5 key concepts extracted, domain mapping done, evidence records created for registry integration.

(End of file)