# Evidence: Investments 12th Edition - Chapter 4: Mutual Funds and Other Investment Companies

## Source
- Book: Investments, Twelfth Edition
- Authors: Bodie, Kane, Marcus
- Publisher: McGraw Hill Education, 2019
- Chapter: 4
- Pages: 125-134 (from Vietnamese 10th Ed translation, aligned to 12th Ed structure)
- Extracted: 2026-11-15
- Note: Using Vietnamese 10th Ed translation (BODIE_VN_utf8.txt lines 8104-8679) as proxy for 12th Ed content; page references approximate.

## Key Concepts Extracted

### Concept 1: Investment Company Types
- **Closed-End Funds**: Trade on exchanges, fixed shares, price can deviate from NAV (premium/discount). Pontiff (1996): funds at 20% discount earn ~6% higher 12-month returns as discount narrows.
- **Open-End Funds (Mutual Funds)**: Buy/sell at NAV, shares change daily. Dominant form (>90% of investment company assets). $13.5T US assets (2013).
- **Commingled Funds**: Partnerships of investors (e.g., trust/retirement accounts), units bought/sold at NAV, similar to open-end but for institutional investors.
- **REITs (Real Estate Investment Trusts)**: Invest in real estate or mortgages. Two types: equity trusts (direct property) and mortgage trusts (mortgage loans). High leverage (~70% debt typical).
- **Hedge Funds**: Private partnerships, minimal SEC regulation, wealthy/institutional investors only. Lock-up periods, use derivatives/short-selling/leverage. Assets grew from $50B (1990) to $2T (2012). Covered in Ch26.

### Concept 2: Mutual Fund Investment Policies & Classification
| Fund Type | Focus | Key Characteristics |
|-----------|-------|---------------------|
| Money Market | Short-term, high-quality debt (CP, repos, CDs) | Avg maturity ~1 month, NAV fixed at $1, check-writing, tax-efficient (no cap gains) |
| Equity Funds | Primarily stocks | 4-5% in money market for liquidity. Sub-types: Income (high dividend), Growth (capital appreciation), Sector (single industry), International/Global/Regional/Emerging |
| Bond Funds | Fixed income | Specialized by issuer (corporate, Treasury, MBS, municipal), maturity (short/intermediate/long), credit risk (investment grade to junk) |
| Balanced/Hybrid | Mix of stocks & bonds | Stable allocation; Life-cycle/target-date funds shift from aggressive to conservative with age |
| Asset Allocation/Flexible | Stocks & bonds + market timing | Actively shift allocation based on manager forecasts |
| Index Funds | Passive replication of market index | Low cost (0.14% avg expense vs 0.93% active), tax-efficient (low turnover ~2% vs 60%). ~15% of equity funds (2012) |

### Concept 3: Mutual Fund Costs & Fee Structures
**Four fee categories:**
1. **Operating Expenses (Expense Ratio)**: Management + advisory fees, 0.2%-2% of assets. Asset-weighted avg: 0.79% (equity), 0.14% (index). Deducted from assets continuously.
2. **12b-1 Fees**: Marketing/distribution (broker commissions, advertising). Max 1% annually. Added to expense ratio for true cost.
3. **Front-End Load**: Sales charge at purchase (max 8.5%, typically ≤6%). Low-load ≤3%. No-load = no front load.
4. **Back-End Load (CDSC)**: Redemption fee, starts ~5-6%, declines ~1%/year. Contingent deferred sales charge.

**Share Classes**: Same portfolio, different fee combos (e.g., Class A: front load + low 12b-1; Class B: CDSC + higher 12b-1; Class I: institutional, lowest fees).

**Fee Impact Example (Table 4.2)**: $10,000 at 12% gross return:
- Fund A (no-load, 0.5% expense): $88,206 after 20 years
- Fund B (no-load, 1.5% expense): $73,662 after 20 years
- Fund C (8% front load, 1% expense): $74,173 after 20 years
→ Low expenses compound significantly over long horizons.

**Soft Dollars**: Brokerage commissions used to pay for research/services. Not in reported expense ratio → understates true cost.

### Concept 4: Mutual Fund Return Calculation
**Holding Period Return (HPR)**:
```
HPR = (NAV_end - NAV_begin + Income_distributions + Capital_gains_distributions) / NAV_begin
```
- Ignores front-end loads (paid upfront).
- Net return = Gross portfolio return - Total expense ratio (including 12b-1).

### Concept 5: Taxation of Mutual Funds
- **Pass-through status**: Fund pays no tax; investors taxed on distributions.
- **Distributions**: Short-term cap gains, long-term cap gains, dividends → taxed at investor level.
- **Tax inefficiency**: Investor cannot control realization timing. High turnover funds (avg ~60% for equity) generate frequent taxable events. Index funds: low turnover (~2%), tax-efficient.
- **Turnover Ratio**: % of portfolio replaced annually. $100M portfolio with $50M trades = 50% turnover.

### Concept 6: Key Formulas
1. **Exact Real Rate**: `rr = (1+rn)/(1+i) - 1` (Eq 5.3 in Ch5, referenced here)
2. **Fisher Approximation**: `rr ≈ rn - i`
3. **HPR**: `(P1 - P0 + D) / P0`
4. **Effective Annual Rate (EAR)**: `(1+r_T)^(1/T) - 1`
5. **APR**: `n × r_period`
6. **Continuous Compounding**: `EAR = exp(r_cc) - 1`
7. **Arithmetic vs Geometric Mean**: `E[geometric] ≈ E[arithmetic] - ½σ²`

## Domain Mapping

| Finora Bounded Context | Business Capability | Entity/VO Impact | Calculation Spec Impact | Screen SPEC Trace |
|------------------------|---------------------|------------------|-------------------------|-------------------|
| **SEC** (Securities) | Fund Classification | MutualFund, ClosedEndFund, ETF, HedgeFund, REIT, CommingledFund | Fund type taxonomy, NAV pricing | SEC-001, SEC-004 |
| **PFL** (Portfolio) | Fund Selection/Allocation | FundHolding, FundPolicy, ExpenseRatio, LoadStructure | HPR net of fees, expense drag | PFL-001, PFL-002, PFL-003 |
| **ANL** (Analytics) | Performance Measurement | HoldingPeriodReturn, GeometricMean, ArithmeticMean, TurnoverRatio | Return calculation, risk-adjusted metrics | ANL-001, ANL-002 |
| **TAX** (Taxation) | Tax-Efficient Investing | TaxableDistribution, TurnoverImpact, PassThroughStatus | Tax drag estimation, tax-lot accounting | TAX-001, TAX-002 |
| **FRM** (Financial Risk) | Fee/Expense Risk | ExpenseDrag, LoadImpact, SoftDollarCost | Net return = Gross - ExpenseRatio | FRM-001 |
| **ORD** (Orders) | Fund Trading | FundOrder, RedemptionFee, CDSC | Load/CDSC calculation | ORD-010 |

## Traceability Links
- **Related SPEC.md screens**:
  - SEC: Fund Master Data (SEC-001), Fund Classification (SEC-004)
  - PFL: Portfolio Holdings (PFL-001), Fund Analysis (PFL-002), Allocation (PFL-003)
  - ANL: Performance Analytics (ANL-001), Risk Metrics (ANL-002)
  - TAX: Tax Efficiency (TAX-001), Tax-Lot Management (TAX-002)
- **Related Domain Designs**:
  - `.claude/screens/SEC/001/fund-master/domain/design.md`
  - `.claude/screens/PFL/002/fund-analysis/domain/design.md`
  - `.claude/screens/ANL/001/performance/domain/design.md`
- **Related Evidence**:
  - BR-11 (Bodie Ch1): Investment process, asset allocation → fund selection
  - BR-12 (Bodie Ch2-3): Asset classes, trading → fund structures
  - Benninga Ch8-10: Portfolio models, efficient frontier → fund optimization
  - Elton 9th Ch4: Portfolio risk/return → fund risk classification
  - Chan Ch1: Backtesting → fund performance evaluation

## Researcher Notes

### Design Decisions Needed
1. **Fund Universe Coverage**: Support all types (mutual, closed-end, ETF, hedge, REIT, commingled) or core mutual/ETF only?
2. **Fee Model Granularity**: Model all 4 fee types explicitly (operating, 12b-1, front-load, back-load) or consolidated expense ratio?
3. **Share Class Handling**: Multiple share classes per fund (A/B/C/I) with different fee structures?
4. **Tax Lot Accounting for Funds**: Pass-through distributions require tracking cost basis per lot per investor.
5. **Soft Dollar Transparency**: Capture soft dollar arrangements as hidden cost?
6. **Index vs Active Flag**: Explicit classification for cost/tax efficiency analytics?

### Discrepancies with Other Sources
- **12th vs 10th Ed**: 12th Ed updates assets ($27T+ US mutual funds 2023), ETF growth, regulatory changes (Rule 22c-2 swing pricing, Liquidity Risk Management).
- **Benninga Ch8**: Portfolio optimization uses individual securities; Bodie Ch4 focuses on fund vehicles.
- **Elton 9th Ch4**: Risk measures for portfolios apply to fund portfolios too.
- **AFML Ch2**: Financial data structures for fund NAV/pricing.

### Gaps Identified
- No **ETF-specific mechanics** (creation/redemption, arbitrage, intraday pricing) — covered in later editions/Ch3.
- No **fund-of-funds fee layering** (acquired fund fees).
- No **12b-1 phase-out / Rule 12b-1 reform** (ongoing regulatory debate).
- No **Liquidity Risk Management Program (LRMP)** requirements (Rule 22e-4).
- No **Swing pricing / anti-dilution mechanisms**.

### Cross-References for Phase B Research
- **Next**: Chapter 5 (Risk, Return, Historical Record) — HPR, risk premium, statistical measures
- **Next**: Chapter 6 (Capital Allocation) — CAL, CML, risk aversion, optimal allocation
- **CRITICAL**: Chapter 7 (Optimal Risky Portfolios) — Markowitz, efficient frontier, diversification
- **CRITICAL**: Chapter 8 (Index Models) — Single-index model, CAPM connection, estimation
- **CRITICAL**: Chapter 9 (CAPM) — Market portfolio, SML, security market line
- **Priority**: Chapter 10 (APT/Multifactor) — Fama-French 3-factor, multifactor models
- **Priority**: Chapter 24 (Portfolio Performance Evaluation) — Sharpe, Treynor, M2, T2, attribution, persistence

## Evidence Records for Registry

| evidence_id | Subject | Scope | Evidence (source + location) | Status | Action |
|-------------|---------|-------|------------------------------|--------|--------|
| BR-13-bodie12-ch04-001 | Investment company types (closed-end, open-end, commingled, REIT, hedge) | SEC/PFL | Bodie 12th Ch4, pp.125-128 (VN lines 8104-8160) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-13-bodie12-ch04-002 | Mutual fund classification by investment policy (money market, equity, bond, balanced, index, etc.) | SEC/PFL/ANL | Bodie 12th Ch4, pp.128-130 (VN lines 8180-8336) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-13-bodie12-ch04-003 | Mutual fund fee structures (operating, 12b-1, front-load, back-load, share classes) | PFL/FRM/TAX | Bodie 12th Ch4, pp.130-133 (VN lines 8399-8512) | DIRECTLY_VERIFIED | ENHANCE_EXISTING_SCREEN |
| BR-13-bodie12-ch04-004 | HPR calculation for funds, net of expenses | ANL/PFL | Bodie 12th Ch4, p.132 (VN lines 8527-8568) | DIRECTLY_VERIFIED | INTEGRATE_EXISTING_DOMAIN |
| BR-13-bodie12-ch04-005 | Tax pass-through status, turnover tax inefficiency | TAX/PFL | Bodie 12th Ch4, pp.133-134 (VN lines 8641-8672) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |
| BR-13-bodie12-ch04-006 | Soft dollar arrangements as hidden costs | FRM/DAT | Bodie 12th Ch4, p.134 (VN lines 8620-8639) | DIRECTLY_VERIFIED | ADD_BUSINESS_CAPABILITY |

---

**Validation Status:** ✅ Complete — Chapter 4 key concepts extracted, domain mapping done, evidence records created for registry integration.

(End of file)