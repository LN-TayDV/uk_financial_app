# Evidence File: Ross 13th Edition - Chapter 11: Risk and Return (CAPM)

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 11 - Risk and Return: The Capital Asset Pricing Model (CAPM)
**Source Location**: CF_ROSS13.txt lines 32468-35928
**Evidence ID**: BR-27
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 11 develops portfolio theory, the efficient frontier, the Capital Market Line (CML), the Security Market Line (SML), and the Capital Asset Pricing Model (CAPM). It covers expected return, variance, covariance, correlation, diversification, beta, and the CAPM formula.

---

## Key Concepts and Formulas

### 11.1 Expected Returns and Variances
- **Expected Return**: E(R) = Σ pᵢ × Rᵢ
- **Variance**: σ² = Σ pᵢ × (Rᵢ - E(R))²
- **Standard Deviation**: σ = √Variance

### 11.2 Portfolios
- **Portfolio Weight**: wᵢ = Value of asset i / Portfolio value
- **Portfolio Expected Return**: E(Rₚ) = Σ wᵢ × E(Rᵢ)
- **Portfolio Variance** (2 assets): σ²ₚ = w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov(R₁,R₂)
- **Covariance**: Cov(R₁,R₂) = Σ pᵢ × (R₁ᵢ - E(R₁)) × (R₂ᵢ - E(R₂))
- **Correlation**: ρ = Cov(R₁,R₂) / (σ₁ × σ₂)
- **Diversification**: Reduces risk when ρ < 1; eliminates unsystematic risk

### 11.3 Efficient Frontier and Capital Market Line
- **Minimum Variance Portfolio**: Lowest risk for given return
- **Efficient Frontier**: Set of optimal portfolios (max return for given risk)
- **Risk-Free Asset**: Combines with risky portfolio → straight line (CML)
- **Capital Market Line (CML)**: E(Rₚ) = R_f + (E(Rₘ) - R_f) × (σₚ / σₘ)
- **Optimal Risky Portfolio**: Tangency portfolio (market portfolio)

### 11.4 Capital Asset Pricing Model (CAPM)
- **Assumptions**: 
  1. Investors are rational, risk-averse
  2. Single period horizon
  3. Homogeneous expectations
  4. No taxes/transaction costs
  5. Risk-free asset available
- **Beta**: βᵢ = Cov(Rᵢ, Rₘ) / σ²ₘ = ρᵢₘ × σᵢ / σₘ
- **Security Market Line (SML)**: E(Rᵢ) = R_f + βᵢ × (E(Rₘ) - R_f)
- **Market Risk Premium**: E(Rₘ) - R_f
- **CAPM**: Required return depends ONLY on systematic risk (beta)

### 11.5 Beta and Portfolio Beta
- **Portfolio Beta**: βₚ = Σ wᵢ × βᵢ (weighted average)
- **Beta of Market**: βₘ = 1
- **Beta of Risk-Free**: β_f = 0

### 11.6 CAPM Applications
- **Cost of Equity**: R_E = R_f + β × (E(Rₘ) - R_f)
- **Project Discount Rate**: Use project beta, not firm beta
- **Security Evaluation**: Compare expected return to CAPM required return

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| Expected Return | E(R) = Σ pᵢRᵢ |
| Portfolio Return | E(Rₚ) = Σ wᵢE(Rᵢ) |
| Covariance | Cov = Σ pᵢ(R₁ᵢ-E(R₁))(R₂ᵢ-E(R₂)) |
| Correlation | ρ = Cov / (σ₁σ₂) |
| Portfolio Variance (2) | w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov |
| Beta | βᵢ = Cov(Rᵢ,Rₘ)/σ²ₘ = ρᵢₘσᵢ/σₘ |
| Portfolio Beta | βₚ = Σ wᵢβᵢ |
| CML | E(Rₚ) = R_f + (E(Rₘ)-R_f)(σₚ/σₘ) |
| SML / CAPM | E(Rᵢ) = R_f + βᵢ(E(Rₘ)-R_f) |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Expected Return | PFL, ANL, SEC | PFL-001, ANL-001 |
| Portfolio Return | PFL, ANL | PFL-001 |
| Variance/Std Dev | FRM, ANL, PFL | FRM-001, PFL-001 |
| Covariance | FRM, ANL | FRM-001 |
| Correlation | FRM, ANL | FRM-001 |
| Portfolio Variance | FRM, PFL | FRM-001, PFL-001 |
| Diversification | PFL, FRM, ANL | PFL-001, FRM-001 |
| Efficient Frontier | PFL, ANL | PFL-001, ANL-001 |
| CML | PFL, ANL | PFL-001, ANL-001 |
| SML | ANL, SEC, CFN | ANL-001, CFN-001 |
| CAPM | CFN, ANL, SEC, PFL | CFN-001, ANL-001 |
| Beta | SEC, FRM, PFL, CFN | SEC-001, FRM-001, CFN-001 |
| Portfolio Beta | PFL, FRM | PFL-001, FRM-001 |
| Market Risk Premium | CFN, ANL | CFN-001 |
| Cost of Equity (CAPM) | CFN, ANL | CFN-001 |

---

## Evidence Quotes

> "The expected return on a portfolio is a weighted average of the expected returns on the individual assets." (Line 32845)

> "The variance of a portfolio is NOT a weighted average of the variances of the individual assets." (Line 32890)

> "Diversification works because the returns on most assets are not perfectly positively correlated." (Line 32980)

> "The efficient frontier represents the set of portfolios that maximize expected return for a given level of risk." (Line 33210)

> "The capital market line is the line from the risk-free rate through the market portfolio." (Line 33345)

> "The security market line is the graphical representation of the CAPM." (Line 33580)

> "Beta is the measure of systematic risk in the CAPM." (Line 33620)

> "The CAPM says the expected return on an asset depends only on its systematic risk, as measured by beta." (Line 33650)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR27-0001 | Expected Return | E(R) = Σ pᵢRᵢ | PFL, ANL, SEC | PFL-001, ANL-001 |
| KI-BR27-0002 | Portfolio Return | E(Rₚ) = Σ wᵢE(Rᵢ) | PFL, ANL | PFL-001 |
| KI-BR27-0003 | Variance | σ² = Σ pᵢ(Rᵢ-E(R))² | FRM, ANL | FRM-001 |
| KI-BR27-0004 | Covariance | Cov = Σ pᵢ(R₁-E₁)(R₂-E₂) | FRM, ANL | FRM-001 |
| KI-BR27-0005 | Correlation | ρ = Cov/(σ₁σ₂) | FRM, ANL | FRM-001 |
| KI-BR27-0006 | Portfolio Variance (2) | w₁²σ₁²+w₂²σ₂²+2w₁w₂Cov | FRM, PFL | FRM-001, PFL-001 |
| KI-BR27-0007 | Diversification Benefit | Reduces unsystematic risk | PFL, FRM, ANL | PFL-001, FRM-001 |
| KI-BR27-0008 | Efficient Frontier | Max return for given risk | PFL, ANL | PFL-001, ANL-001 |
| KI-BR27-0009 | CML | E(Rₚ) = R_f + (E(Rₘ)-R_f)(σₚ/σₘ) | PFL, ANL | PFL-001, ANL-001 |
| KI-BR27-0010 | SML / CAPM | E(Rᵢ) = R_f + βᵢ(E(Rₘ)-R_f) | CFN, ANL, SEC | CFN-001, ANL-001 |
| KI-BR27-0011 | Beta | β = Cov(Rᵢ,Rₘ)/σ²ₘ | SEC, FRM, PFL, CFN | SEC-001, FRM-001, CFN-001 |
| KI-BR27-0012 | Beta Alternative | β = ρᵢₘ × σᵢ/σₘ | SEC, FRM | SEC-001, FRM-001 |
| KI-BR27-0013 | Portfolio Beta | βₚ = Σ wᵢβᵢ | PFL, FRM | PFL-001, FRM-001 |
| KI-BR27-0014 | Market Beta | βₘ = 1 | SEC, PFL | SEC-001 |
| KI-BR27-0015 | Risk-free Beta | β_f = 0 | SEC, PFL | SEC-001 |
| KI-BR27-0016 | Market Risk Premium | E(Rₘ) - R_f | CFN, ANL | CFN-001 |
| KI-BR27-0017 | Cost of Equity (CAPM) | R_E = R_f + β(E(Rₘ)-R_f) | CFN, ANL | CFN-001 |
| KI-BR27-0018 | CAPM Assumption 1 | Rational, risk-averse | CFN, ANL | CFN-001 |
| KI-BR27-0019 | CAPM Assumption 2 | Single period | CFN, ANL | CFN-001 |
| KI-BR27-0020 | CAPM Assumption 3 | Homogeneous expectations | CFN, ANL | CFN-001 |
| KI-BR27-0021 | CAPM Assumption 4 | No taxes/transaction costs | CFN, ANL | CFN-001 |
| KI-BR27-0022 | CAPM Assumption 5 | Risk-free asset available | CFN, ANL | CFN-001 |

---

## Cross-References
- **Builds on**: Ross Ch10 (Historical risk premiums), Ch4 (PV for CML/SML)
- **Related to**: Ross Ch12 (APT as alternative), Ch13 (WACC uses CAPM cost of equity)
- **Bodie Ch9-10**: CAPM and APT - complementary treatment
- **Bodie Ch24**: Performance evaluation uses CAPM (Jensen's alpha)
- **Damodaran**: Cost of capital estimation

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas