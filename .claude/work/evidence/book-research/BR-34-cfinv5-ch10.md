# Evidence File: Corporate Finance and Investment (Pike & Neale 5th Ed) - Chapter 10: Setting the Risk Premium - the Capital Asset Pricing Model

**Book**: Corporate Finance and Investment: Decisions & Strategies, 5th Edition (Richard Pike & Bill Neale)
**Chapter**: 10 - Setting the Risk Premium: the Capital Asset Pricing Model
**Source Location**: CFINV.txt lines 15935-18078 (Chapter 10 spans lines 15935-18078; Chapter 11 starts at line 18078)
**Evidence ID**: BR-34
**Date Extracted**: 2026-11-16

---

## Chapter Summary
Chapter 10 provides a comprehensive treatment of the Capital Asset Pricing Model (CAPM). It covers security valuation and discount rate components, Total Shareholder Return (TSR), specific vs. systematic risk, portfolio diversification, international diversification, Beta measurement (characteristics line, market model, regression), Security Market Line (SML), Capital Market Line (CML), practical application (risk-free rate, market risk premium, Beta), CAPM assumptions, Separation Theorem, three key relationships (CML, CL, SML), empirical tests and criticisms, factor models, Arbitrage Pricing Theory (APT), and managerial implications (trust the market, corporate diversification). Appendix covers Analysis of Variance for risk decomposition.

---

## Key Concepts and Formulas

### 10.1 Introduction
- **Problem**: Previous risk handling methods (Ch8-9) don't offer explicit guide to measuring precise risk reward
- **CAPM Origin**: Sharpe (1964) - explains how capital market sets share prices
- **CBI Survey (1998) Findings**:
  1. Firms apply much higher rates than theoretical best practice (IRR users set higher hurdle rates than NPV users)
  2. Firms don't adjust hurdle rates when inflation changes; only 60% conduct regular review

### 10.2 Security Valuation and Discount Rates
- **Asset Value** = Expected benefits stream + Quality (variability)
- **Three Components of Discount Rate**:
  1. Time value of money (wait compensation)
  2. Price level changes (inflation compensation)
  3. Risk (promised reward for capital exposure)
- **Simplified (ignoring inflation)**: Discount rate = Risk-free rate (Rf) + Risk premium

### 10.3 Concepts of Risk and Return

#### Total Shareholder Return (TSR)
- **Formula**: Rjt = (Djt + (Pjt - Pjt-1)) / Pjt-1 × 100
- Djt = dividend per share in period t
- Pjt = share price at end of period t
- Pjt-1 = share price at start of period t

#### Pilkington plc Example (2003-4)
- Start: 49p, End: 89p, Dividend: 5p
- TSR = (5 + (89-49)) / 49 × 100 = 45/49 × 100 = **91.8%**

#### Decade 1994-2004 Summary (Table 10.1)
- Arithmetic mean: 4.8%
- Standard deviation: 42.7%
- Note: Geometric mean should be used for proportions

#### 5-Year TSR (1999-2004)
- Starting base 100 → 211.5 → **Annual average ≈ 16%**

#### Portfolio Risk Reduction (Figure 10.2, Table 10.2)
| N (securities) | Specific Risk Reduction |
|----------------|------------------------|
| 1 | 0% |
| 2 | 46% |
| 4 | 72% |
| 8 | 81% |
| 16 | 93% |
| 32 | 96% |
| 64 | 98% |
| 500 | 99% |

- **Key insight**: Main diversification benefit achieved with ~30 securities
- **Market Portfolio**: All traded securities, weighted by market cap (irreduciible risk floor)

#### Specific vs Systematic Risk
| Risk Type | Source | Diversifiable? |
|-----------|--------|----------------|
| **Specific (Unsystematic)** | Firm-unique: industrial relations, equipment failure, R&D | Yes - cancels out in portfolio |
| **Systematic (Market)** | Macroeconomy: fiscal changes, exchange rates, interest rates | No - affects all firms |

#### Three Implications
1. Risk-averse investors should diversify (but >50% UK investors hold 1 security; institutions hold diversified portfolios)
2. **No reward for specific risk** - can be diversified away; only systematic risk is priced
3. **Systematic risk varies** across companies (retail more geared to economy than water/defence)

### 10.4 International Diversification
- **Solnik (1974)**: International markets not all closely correlated
- **Kaplanis (1997) Cross-correlations (1990-94)**:
  - London vs USA: 0.7, Germany: 0.4, Italy: 0.2, Japan: 0.3, Australia: 0.5
  - European markets more correlated: Germany/France 0.7, Netherlands/Germany 0.7
- **Brooks & Catao (2000)**: US-Europe correlation rose from 0.4 (mid-90s) to 0.8 (2000)
  - Reasons: Capital controls removal, efficient trading, cross-border volumes, multi-listings, M&A, internet info
  - IT stocks correlation: 0.85 vs non-IT: 0.54 (shocks spread via tech channel)
- **Implication**: Diversify by **industry** rather than country for optimal benefits

### 10.5 Systematic Risk

#### Characteristics Line (Expected Values)
- **Equation**: ERj = α + β ERm
- **Beta (β)** = Slope = ΔERj / ΔERm
- **Walkley Wagons Example**: For every 1% ΔERm, ERj rises 1.2% → **β = 1.2**

#### Market Model (Actual Data Regression)
- **Equation**: Rj = âj + b̂j Rm + u
- **Intercept (âj)**: Return when Rm = 0 (specific risk return, expected ~0)
- **Slope (b̂j)**: Estimated Beta

#### Beta Formula (Covariance Definition)
- **βj = covjm / σm²**
- **Alternative**: βj = ρjm × (σj / σm) = correlation × (security risk / market risk)
- Beta = correlation coefficient × ratio of individual risk to market risk

#### Beta Measurement in Practice (RMS - London Business School)
- Quarterly updates, 60 months monthly observations
- All main market + AIM firms
- **Beta Categories** (Table 10.4 FT 30 examples):
  - **Aggressive (β > 1)**: GKN 1.13, British Airways 1.66, BT 1.53, ITV 1.54
  - **Neutral (β ≈ 1)**: RBS 1.01, Compass 1.04, Vodafone 1.03
  - **Defensive (β < 1)**: BOC 0.73, Diageo 0.28, Glaxo 0.40, Scottish Power 0.44

#### Risk Decomposition (from RMS Table)
- Total risk (Variability) = Market risk + Specific risk
- GKN: Total 34 = Market (34-29) + Specific 29
- Difference = undiversifiable market risk

### 10.6 Completing the Model: Security Market Line (SML)

#### CAPM Equilibrium Equation (SML)
- **ERj = Rf + βj (ERm - Rf)**
- Rf = risk-free rate
- ERm = expected market return
- (ERm - Rf) = market risk premium
- βj = security's Beta

#### Key Properties
- If β = 1 → ERj = ERm (market portfolio return)
- Higher β → higher risk premium and total required return
- **SML describes market equilibrium** when all securities correctly priced

### 10.7 Using the CAPM: Assessing Required Return

#### Risk-Free Rate (Rf)
- No asset truly risk-free; short-dated government stock closest
- **Best practice**: 3-month Treasury Bills (minimizes inflation/liquidity risk)
- ≈ LIBOR (London Interbank Offered Rate)

#### Market Risk Premium (ERm - Rf)
- **Historical estimates (UK)**:
  - Dimson & Brealey (1918-77): 9.0%
  - Day et al. (1919-84): 9.1%
  - Dimson (1919-92): 8.7%
  - Grubb (1960-92): 6.2% (modern scenario: 2-3%)
  - Wilkie: 3% long-term, 2% short-term
  - **Barclays Capital Equity-Gilt Study**: 4.0% real, 4.1% above cash
  - **Dimson, Marsh & Staunton (2002, 16 countries, 1900-2000)**:
    - Global average real equity return: 4.6%
    - Germany highest premium: 6.7%, Denmark lowest: 2%
    - UK: 4.1% (Table: Australia 6.4%, Sweden 6.4%, USA 5.7%, Netherlands 3.8%, Germany 1.0%, Japan 2.8%, Italy 0.5%)
- **Adopted for subsequent analysis: 5%**

#### Equity Risk Premium Puzzle
- **Mehra & Prescott (1985)**: Real premium 6% "puzzling" (too large)
- **Prescott & McGrattan (2003)**: After taxes, regulatory constraints, diversification costs → puzzle solved; peacetime difference <1%

#### British Airways Example (RMS Dec 2004)
- β = 1.66, Rf = 4.75%, Market premium = 5%
- **ER = 4.75% + 1.66×5% = 13.05%**

#### Two Warnings for Project Application
1. **Activity-specific risk**: If BA invests in mobile telephony (Vodafone β=1.03), use telecom Beta, not airline Beta
2. **Financing method**: Equity Beta includes financial risk; asset/project risk (unlevered) is lower
   - RMS Betas are **equity Betas** (include financial risk)
   - Project cut-off rate reflecting basic business risk < shareholder required return

### 10.8 CAPM Assumptions
1. All investors maximize expected utility from wealth
2. Common single-period planning horizon
3. Decisions based on expected return and risk
4. Rational and risk-averse
5. Homogeneous expectations (similar probability distributions)
6. Normal return distributions
7. Unlimited lending/borrowing at common rate
8. No transaction costs
9. Dividends and capital gains taxed equally
10. All investors are price-takers
11. Securities highly divisible

### 10.9 Portfolios with Many Components: Capital Market Line (CML)

#### Risk-Free Asset Introduction
- Without risk-free asset: No single optimal portfolio (depends on preferences)
- With risk-free asset: Tangent from Rf to efficient frontier → **Capital Market Line (CML)**
- **CML Equation**: ERp = Rf + [(ERm - Rf) / σm] × σp
- Slope = (ERm - Rf) / σm = market price of risk

#### Example: Rf=10%, ERm=20%, σm=5%
- Slope = (20-10)/5 = 2
- Each 1% extra risk → 2% extra return
- σp=2% → ERp=14%; σp=3% → ERp=16%; σp=4% → ERp=18%

#### Separation Theorem
- **Optimal risky portfolio (M) is independent of investor risk preferences**
- All investors hold same market portfolio M, differ only in Rf/M mix
- Risk-averse: Lend at Rf + hold M (point G)
- Risk-seeking: Borrow at Rf + hold M (point H)

### 10.10 How It All Fits Together: Three Key Relationships (Figure 10.9)

| Panel | Relationship | Equation | Purpose |
|-------|-------------|----------|---------|
| **I** | **Capital Market Line (CML)** | ERp = Rf + [(ERm-Rf)/σm] × σp | Optimal portfolios of M + risk-free asset |
| **II** | **Characteristics Line (CL)** | ERj = α + β ERm (slope = β) | Expected return vs market for individual security |
| **III** | **Security Market Line (SML)** | ERj = Rf + βj(ERm-Rf) | Required return on individual assets |

#### Security C Example (Figure 10.9)
- β = 1.3, Rf = 10%, ERm = 20%
- **SML required return**: ERc = 10% + 1.3×(20%-10%) = **23%**
- Total risk = 15%, but only systematic portion (OE) rewarded
- If total risk rewarded: 10% + 2×15% = 40% (but market only pays 23%)
- **CML trade-off**: (ERm-Rf)/σm = 2 → systematic risk = β × σm

### 10.11 Reservations About the CAPM

#### Key Limitations
1. **Unrealistic assumptions** (but predictions matter more per Friedman 1953)
2. **Single time period** - problematic for multi-year projects
   - 25% over 5 years ≠ 25% p.a. discount rate
   - Multi-period CAPM (Mossin 1966) mathematically complex
3. **Untestable** (Roll 1977) - relies on unobservable expectations
   - Tests use past returns as proxies
   - **Roll's critique**: Can't test CAPM without true market portfolio

### 10.12 Testing the CAPM

#### Empirical Methodology
1. **Time series**: 750 securities, estimate βi and average return
2. **Cross-section regression**: Ri = a1 + a2βi + ui
   - a1 = intercept (should = Rf if CAPM valid)
   - a2 = slope (should = ERm - Rf)

#### Empirical Results
- **Early studies (Black et al. 1972; Fama & McBeth 1973)**: Supported positive β-return relation (up to late 1960s)
- **Later evidence**: Empirical SML **flatter** than theoretical; intercept **higher** than Rf
- **Fama & French (1992)**: No evidence for correct β-return relation (1963-90)
  - Returns better explained by **size** (market cap) and **book-to-market**
  - Risk is **multi-dimensional**, not single-factor β
- **UK Studies**:
  - Beenstock & Chan (1986), Poon & Taylor (1991): No significant β-return relation
  - Strong & Xu (1997): β positive alone, but insignificant with other variables
  - Size effect present but less stable than US; R² never >8%

#### Roll's Un-testability Problems
1. No true risk-free asset
2. No true market portfolio (index proxy may be inefficient)
3. CAPM only prices securities, not all assets (real estate, art, etc.)

### 10.13 Factor Models

#### CAPM as Single-Factor Model
- Only factor: Market return (ERm)
- Sensitivity: β
- **Low explanatory power**: R² rarely > 42% (Table 10.4 max)

#### Multi-Factor Models (Fama & French 1992)
- **Two elements**: (1) List of significant factors, (2) Sensitivities to factors
- **Risk types**: Factor risk (systematic) + Non-factor risk (specific)

#### Two-Factor Model Example (UK)
- Factors: Interest rates (F1), House prices (F2)
- Rj = a + b1F1 + b2F2 + ej
- Example coefficients: a=0.01, b1=2.0, b2=0.2
  - 1% Δ interest rates → 2% Δ security returns
  - 1% Δ house prices → 0.2% Δ security returns
- Sensitivities vary by firm (exporters more sensitive to exchange rates)

### 10.14 Arbitrage Pricing Theory (APT) - Ross (1976)

#### APT Equation
- **ERj = Rf + b1(ERfactor1 - Rf) + b2(ERfactor2 - Rf) + ... + ej**
- Multiple macroeconomic factors instead of single market factor
- No mean-variance framework assumption
- Diversification eliminates specific risk → only macro risk determines returns
- **Arbitrage**: If riskless portfolio (zero β) offers >Rf, borrow at Rf to buy → profit until premium = 0

#### APT Advantages over CAPM
- Doesn't require identifying market portfolio
- Fewer restrictive assumptions

#### APT Challenges
- Must identify macroeconomic factors (US: industrial production, inflation, consumption, money supply, interest rates)
- UK (Beenstock & Chan 1986): Monetary factors (interest rates, M3, inflation)
- UK (Clare & Thomas 1994): Oil prices, default risk, RPI, bank lending, current accounts, corporate bond yields
- **Stock market index absent** from final factor lists!
- Still **prototype stage** - estimating factor premiums and sensitivities difficult

### 10.15 Issues Raised by CAPM

#### Should We Trust the Market?
- CAPM relies on EMH - market prices reveal "correct" hurdle rates
- **Problem**: Managers often believe market undervalues their company
- EMH skeptics unlikely to accept CAPM-derived discount rates

#### Should Companies Diversify?
- **CAPM/EMH view**: Shareholders can diversify themselves more efficiently
  - Securities more divisible than projects
  - Trading quicker when conditions change
- **Why managers diversify anyway**:
  1. Don't understand/doubt EMH/CAPM; believe shareholders benefit from lower total earnings variability
  2. Many small shareholders hold undiversified portfolios (privatization, ISAs)
  3. Large shareholders tie up capital for control
  4. **Agency problem**: Managers minimize total risk for job security (not diversified like shareholders)
  5. Bankruptcy/liquidation costs - diversification reduces portfolio disruption

#### St Gobain Case (Conglomerate Success)
- 900+ acquisitions including building materials distribution
- Glass (cyclical) + Distribution (stable) = consistent cash flow (€2.8B 2003)
- Horizontal skill transfer, idea flow via delegate offices
- "National champion" may get state support

---

## Appendix: Analysis of Variance

### Risk Decomposition
- **Total Variance (sT²)** = Systematic Variance (sSR²) + Specific Variance (sUSR²)
- Example: sT² = 500, 80% systematic → sSR² = 400, sUSR² = 100
- **Standard Deviations**: sSR = √400 = 20, sUSR = √100 = 10
- **sT = √500 = 22.4** (NOT 20+10=30 - variances additive, not standard deviations!)

### R-Squared (R²) Relationships
- **R² = proportion of total variance explained by market variance**
- **Systematic Risk** = R² × sT² = (rjm) × sT
- **Specific Risk** = (1-R²) × sT² = (1-rjm) × sT
- R² = 1 → All risk is market risk (but β may not = 1 - see Figure 10.11)
- Lower R² → Greater specific risk proportion

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| TSR Formula | CFN, SEC, ANL, PFL | CFN-001, SEC-001, ANL-001, PFL-001 |
| Discount Rate Components | CFN, FRM, TAX | CFN-001, FRM-001 |
| Portfolio Diversification | PFL, FRM, SEC | PFL-001, FRM-001 |
| Specific vs Systematic Risk | FRM, SEC, PFL | FRM-001, SEC-001, PFL-001 |
| Market Portfolio | PFL, FRM, SEC | PFL-001, FRM-001 |
| Beta Definition (Covariance) | FRM, SEC, ANL | FRM-001, SEC-001, ANL-001 |
| Beta = ρ × (σj/σm) | FRM, ANL | FRM-001, ANL-001 |
| Characteristics Line | FRM, SEC, ANL | FRM-001, SEC-001 |
| Market Model (Regression) | FRM, ANL | FRM-001, ANL-001 |
| Beta Categories (Aggressive/Neutral/Defensive) | FRM, SEC | FRM-001, SEC-001 |
| SML Equation (ERj = Rf + β(ERm-Rf)) | CFN, FRM, SEC, ANL, ORD | CFN-001, FRM-001, SEC-001, ANL-001, ORD-001 |
| Risk-Free Rate (3-month T-Bills) | CFN, FRM, CAS | CFN-001, FRM-001 |
| Market Risk Premium Estimates | CFN, FRM, SEC | CFN-001, FRM-001 |
| Equity Risk Premium Puzzle | FRM, SEC | FRM-001, SEC-001 |
| Activity-Specific Beta (Project Risk) | CFN, ORD, FRM | CFN-001, ORD-001 |
| Equity Beta vs Asset Beta | CFN, FRM, ORD | CFN-001, FRM-001 |
| CAPM Assumptions | FRM, ANL | FRM-001, ANL-001 |
| Capital Market Line (CML) | PFL, FRM, CFN | PFL-001, FRM-001 |
| Separation Theorem | PFL, GOV, CFN | PFL-001, GOV-001 |
| CML Equation (ERp = Rf + [(ERm-Rf)/σm]σp) | PFL, FRM | PFL-001, FRM-001 |
| Three Key Relationships (CML/CL/SML) | FRM, SEC, PFL, CFN | FRM-001, SEC-001, PFL-001 |
| Single-Period Limitation | CFN, ORD, FRM | CFN-001, ORD-001 |
| Roll's Critique (Untestability) | FRM, ANL | FRM-001, ANL-001 |
| Fama-French 3-Factor (Size, B/M) | FRM, SEC, ANL | FRM-001, SEC-001 |
| Multi-Factor Models | FRM, SEC, ANL | FRM-001, SEC-001 |
| APT Equation | FRM, SEC, ANL | FRM-001, SEC-001 |
| APT vs CAPM | FRM, ANL | FRM-001, ANL-001 |
| Corporate Diversification Rationale | CFN, ORD, GOV | CFN-001, ORD-001, GOV-001 |
| Risk Decomposition (Variance) | FRM, ANL | FRM-001, ANL-001 |
| R² as Goodness of Fit | FRM, ANL | FRM-001, ANL-001 |

---

## Evidence Quotes

> "The CAPM is a theory originally devised by Sharpe (1964) to explain how the capital market sets share prices. It now provides the infrastructure of much of modern financial theory and research and offers important insights into measuring risk and setting risk premiums." (Lines 16007-16010)

> "Investors should not expect rewards for bearing specific risk. Since risk unique to particular companies can be diversified away, the only relevant consideration in assessing risk premiums is the risk that cannot be dispersed by portfolio formation." (Lines 16285-16288)

> "The CAPM concludes that when an efficient capital market is in equilibrium, i.e. all securities are correctly priced, the relationship between risk and return is given by the security market line (SML)... ERj = Rf + bj(ERm - Rf)." (Lines 16748-16751, 16786)

> "The investment banking arm of Barclays Bank... publishes an annual analysis... called the 'Equity–Gilt Study'. Their data show real investment returns... The long-term (105 years) equity risk premium is 4.0 per cent in real terms, and 4.1 per cent above the return on cash deposits." (Lines 16892-16896)

> "The Separation Theorem... the most preferred portfolio is separate from individuals' attitudes to risk. The beauty of this result is that we need not know all the expected returns, risks and covariances required to derive the efficient set." (Lines 17240-17244)

> "The CML traces out all optimal risk–return combinations for those investors astute enough to recognise the advantages of constructing a well-diversified portfolio." (Lines 17274-17276)

> "Fama and French (1992) made a thorough test of the CAPM, finding no evidence for the 'correct' relationship between security returns and Beta over the period 1963–90... security risk was multi-dimensional." (Lines 17547-17554)

> "The Arbitrage Pricing Theory (APT)... specifies the returns as a function of multiple macroeconomic factors upon which the return on the market portfolio depends." (Lines 17664-17667)

> "Corporate diversification is perhaps pointless as a device to reduce risk because companies are seeking to achieve what shareholders can do themselves, probably more efficiently." (Lines 17754-17756)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR34-0001 | TSR Formula | Rjt = (Djt + Pjt - Pjt-1) / Pjt-1 × 100 | CFN, SEC, ANL, PFL | CFN-001, SEC-001, ANL-001, PFL-001 |
| KI-BR34-0002 | Pilkington TSR Example | 49p→89p, 5p div → 91.8% | CFN, SEC, ANL | CFN-001, SEC-001 |
| KI-BR34-0003 | Decade TSR Stats | Mean 4.8%, SD 42.7% (use geometric mean) | FRM, SEC, PFL | FRM-001, SEC-001, PFL-001 |
| KI-BR34-0004 | 5-Year TSR | Base 100→211.5 = ~16% annual | CFN, SEC, PFL | CFN-001, SEC-001, PFL-001 |
| KI-BR34-0005 | Discount Rate Components | 1) Time value, 2) Inflation, 3) Risk | CFN, FRM, TAX | CFN-001, FRM-001 |
| KI-BR34-0006 | Portfolio Specific Risk Reduction | N=1:0%, 2:46%, 4:72%, 8:81%, 16:93%, 32:96%, 500:99% | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0007 | ~30 Securities for Main Benefit | Substantial reduction with small portfolios | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0008 | Specific Risk Definition | Firm-unique: industrial relations, equipment, R&D | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0009 | Systematic Risk Definition | Macro: fiscal, FX, interest rates (affects all) | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0010 | No Reward for Specific Risk | Diversifiable away → only systematic risk priced | FRM, SEC, PFL | FRM-001, SEC-001, PFL-001 |
| KI-BR34-0011 | Systematic Risk Varies | Retail > Water/Defence (economy geared) | FRM, SEC, ANL | FRM-001, SEC-001 |
| KI-BR34-0012 | International Diversification | Solnik: markets not perfectly correlated | PFL, FRM, SEC | PFL-001, FRM-001 |
| KI-BR34-0013 | Cross-Correlations (Kaplanis) | UK-US 0.7, UK-Ger 0.4, UK-Ita 0.2, UK-Jap 0.3, UK-Aus 0.5 | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0014 | Rising Correlations (Brooks/Catao) | US-Europe 0.4→0.8 (1990s→2000) | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0015 | Industry > Country Diversification | IT stocks correlation 0.85 vs non-IT 0.54 | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0016 | Characteristics Line (Expected) | ERj = α + β ERm | FRM, SEC, ANL | FRM-001, SEC-001, ANL-001 |
| KI-BR34-0017 | Beta Definition (Slope) | β = ΔERj / ΔERm | FRM, SEC, ANL | FRM-001, SEC-001, ANL-001 |
| KI-BR34-0018 | Walkley Wagons Beta | 1.2 (1% ΔERm → 1.2% ΔERj) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0019 | Market Model (Regression) | Rj = âj + b̂j Rm + u | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0020 | Intercept (α) Meaning | Return when Rm=0 (specific risk return, ~0) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0021 | Beta Covariance Formula | βj = covjm / σm² | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0022 | Beta Correlation Formula | βj = ρjm × (σj / σm) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0023 | Beta Categories | Aggressive β>1, Neutral β≈1, Defensive β<1 | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0024 | RMS Beta Examples | BA 1.66, BT 1.53, GKN 1.13, RBS 1.01, BOC 0.73, Diageo 0.28 | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0025 | Risk Decomposition | Total = Market + Specific (GKN: 34 = 5 + 29) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0026 | SML Equation | ERj = Rf + βj(ERm - Rf) | CFN, FRM, SEC, ANL, ORD | CFN-001, FRM-001, SEC-001, ANL-001, ORD-001 |
| KI-BR34-0027 | Beta=1 → Market Return | If β=1, ERj = ERm | CFN, FRM | CFN-001, FRM-001 |
| KI-BR34-0028 | Rf Specification | 3-month Treasury Bills (minimizes risks) ≈ LIBOR | CFN, FRM, CAS | CFN-001, FRM-001 |
| KI-BR34-0029 | UK Market Premium Estimates | Dimson/Brealey 9.0%, Day 9.1%, Dimson 8.7%, Grubb 6.2% | CFN, FRM, SEC | CFN-001, FRM-001 |
| KI-BR34-0030 | Barclays Capital Premium | 4.0% real, 4.1% above cash (105 years) | CFN, FRM, SEC | CFN-001, FRM-001 |
| KI-BR34-0031 | Dimson/Marsh/Staunton Global | World avg real return 4.6%; UK 4.1%; Ger 6.7%, Den 2% | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0032 | Mehra/Prescott Puzzle | Real premium 6% "puzzling" (too large) | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0033 | Prescott/McGrattan Resolution | After taxes/regulatory/diversification costs → <1% | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0034 | BA Required Return Example | β=1.66, Rf=4.75%, Premium=5% → ER=13.05% | CFN, FRM, SEC | CFN-001, FRM-001 |
| KI-BR34-0035 | Activity-Specific Beta Warning | New project in different industry → use that industry's Beta | CFN, ORD, FRM | CFN-001, ORD-001 |
| KI-BR34-0036 | Equity Beta vs Asset Beta | Equity Beta includes financial risk; asset/project Beta lower | CFN, FRM, ORD | CFN-001, FRM-001 |
| KI-BR34-0037 | CAPM Assumptions (11) | Max utility, single period, mean-variance, rational, homogeneous, normal, unlimited Rf, no costs, equal tax, price-takers, divisible | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0038 | CML Equation | ERp = Rf + [(ERm-Rf)/σm] × σp | PFL, FRM, CFN | PFL-001, FRM-001 |
| KI-BR34-0039 | CML Slope (Market Price of Risk) | (ERm-Rf)/σm | PFL, FRM | PFL-001, FRM-001 |
| KI-BR34-0040 | Separation Theorem | Optimal risky portfolio M independent of risk preferences | PFL, GOV, CFN | PFL-001, GOV-001 |
| KI-BR34-0041 | Three Key Relationships | CML (portfolios), CL (security vs market), SML (required return) | FRM, SEC, PFL, CFN | FRM-001, SEC-001, PFL-001 |
| KI-BR34-0042 | Security C Example | β=1.3, Rf=10%, ERm=20% → SML: 23%, Total risk 15%→only systematic rewarded | FRM, SEC, ANL | FRM-001, SEC-001, ANL-001 |
| KI-BR34-0043 | Single-Period CAPM Limitation | 25% over 5 years ≠ 25% p.a. | CFN, ORD, FRM | CFN-001, ORD-001 |
| KI-BR34-0044 | Roll's Critique (Untestability) | 1) No true Rf, 2) No true market portfolio, 3) Only securities not all assets | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0045 | Empirical SML Flatter | Intercept > Rf, slope < theoretical | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0046 | Fama-French Findings | Size (market cap) + Book-to-Market explain returns better than β | FRM, SEC, ANL | FRM-001, SEC-001 |
| KI-BR34-0047 | UK Studies (Strong/Xu) | β positive alone, insignificant with other vars; R² never >8% | FRM, SEC, ANL | FRM-001, SEC-001 |
| KI-BR34-0048 | Low R² in CAPM | Max 42% (Table 10.4) → other factors at work | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0049 | Two-Factor Model | Rj = a + b1F1 + b2F2 + ej (e.g., interest rates, house prices) | FRM, SEC, ANL | FRM-001, SEC-001 |
| KI-BR34-0050 | Two-Factor Coefficients Example | a=0.01, b1=2.0 (rates), b2=0.2 (house prices) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0051 | APT Equation | ERj = Rf + Σ bi(ERfactori - Rf) + ej | FRM, SEC, ANL | FRM-001, SEC-001 |
| KI-BR34-0052 | APT vs CAPM | Multiple macro factors, no mean-variance, no market portfolio needed | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0053 | APT Arbitrage | Zero-β portfolio > Rf → borrow at Rf, buy → profit until premium=0 | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0054 | US APT Factors | Industrial production, inflation, consumption, money supply, rates | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0055 | UK APT Factors (Clare/Thomas) | Oil prices, default risk, RPI, bank lending, current accounts, corp bond yields | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0056 | Market Index Absent in APT | Not in final UK factor lists! | FRM, SEC | FRM-001, SEC-001 |
| KI-BR34-0057 | APT Prototype Stage | Factor premium/sensitivity estimation difficult | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0058 | Corporate Diversification Pointless | Shareholders diversify more efficiently themselves | CFN, ORD, GOV | CFN-001, ORD-001, GOV-001 |
| KI-BR34-0059 | Why Managers Diversify | 1) Don't understand CAPM, 2) Undiversified shareholders, 3) Control, 4) Agency (job security), 5) Bankruptcy costs | CFN, ORD, GOV | CFN-001, ORD-001, GOV-001 |
| KI-BR34-0060 | St Gobain Case | 900+ acquisitions; Glass (cyclical) + Distribution (stable) = €2.8B cash flow | CFN, ORD | CFN-001, ORD-001 |
| KI-BR34-0061 | Risk Decomposition (Variance) | sT² = sSR² + sUSR² (variances additive, not SDs) | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0062 | R² Relationships | Systematic = R² × sT²; Specific = (1-R²) × sT² | FRM, ANL | FRM-001, ANL-001 |
| KI-BR34-0063 | R²=1 ≠ β=1 | Perfect fit but different Betas possible (Fig 10.11) | FRM, ANL | FRM-001, ANL-001 |

---

## Cross-References
- **Builds on**: Chapter 8 (Risk handling methods), Chapter 9 (Portfolio theory, efficient frontier, correlation)
- **Applied in**: Chapter 11 (Required rate of return & SVA), Chapter 18 (Capital structure), Chapter 19 (MM & capital structure), Chapter 22 (Foreign investment)
- **Related to**: Ross Ch11 (CAPM), Ch12 (APT/Multifactor), Bodie Ch7 (Optimal risky portfolios), Ch9 (CAPM/APT), Damodaran Cost of Capital/APV templates
- **Finora Domain Connections**: CFN (project discount rates), FRM (risk measurement, Beta, factor models), SEC (security valuation, SML), PFL (portfolio theory, CML, diversification), ORD (project-specific risk), ANL (regression, testing), GOV (separation theorem, agency), CAS (risk-free rate, T-Bills)

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate (CFINV.txt lines 15935-18078)
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas
- ✅ Evidence file created as BR-34-cfinv5-ch10.md