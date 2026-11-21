# Evidence File: Ross 13th Edition - Chapter 12: An Alternative View of Risk and Return (APT)

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 12 - An Alternative View of Risk and Return (APT/Multifactor Models)
**Source Location**: CF_ROSS13.txt lines 35939-37449
**Evidence ID**: BR-28
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 12 presents the Arbitrage Pricing Theory (APT) as an alternative to CAPM, along with multifactor models. It covers factor models, arbitrage, APT assumptions, empirical factor models (Fama-French), and comparison with CAPM.

---

## Key Concepts and Formulas

### 12.1 Factor Models
- **Single-Factor Model**: Rᵢ = E(Rᵢ) + βᵢF + εᵢ
  - F = macroeconomic factor surprise
  - βᵢ = factor sensitivity
  - εᵢ = idiosyncratic (firm-specific) shock
- **Multi-Factor Model**: Rᵢ = E(Rᵢ) + βᵢ₁F₁ + βᵢ₂F₂ + ... + βᵢₖFₖ + εᵢ
- **Systematic Risk**: Factor-related variation
- **Unsystematic Risk**: Idiosyncratic (εᵢ), diversifiable

### 12.2 Arbitrage Pricing Theory (APT)
- **Key Idea**: No arbitrage opportunities → linear risk-return relationship
- **APT Equation**: E(Rᵢ) = R_f + βᵢ₁λ₁ + βᵢ₂λ₂ + ... + βᵢₖλₖ
  - λₖ = risk premium for factor k
- **APT Assumptions**:
  1. Returns follow K-factor model
  2. No arbitrage opportunities
  3. Many assets → diversification eliminates idiosyncratic risk
- **Fewer assumptions than CAPM**: No single period, no homogeneous expectations, no risk-free asset required (but helps)

### 12.3 APT vs CAPM
| CAPM | APT |
|------|-----|
| Single factor (market) | Multiple factors |
| Requires market portfolio | No market portfolio needed |
| Strong assumptions | Weaker assumptions |
| Testable only jointly | More flexible |
| β measured vs market | β measured vs factors |

### 12.4 Empirical Factor Models

#### Fama-French Three-Factor Model
- **E(Rᵢ) - R_f = βᵢₘ(Rₘ - R_f) + βᵢₛSMB + βᵢₕHML**
- **SMB (Small Minus Big)**: Small cap premium
- **HML (High Minus Low)**: Value premium (book-to-market)

#### Carhart Four-Factor Model
- Adds **MOM (Momentum)**: Winner minus loser

#### Fama-French Five-Factor Model (2015)
- Adds **RMW (Robust Minus Weak)**: Profitability
- Adds **CMA (Conservative Minus Aggressive)**: Investment

### 12.5 Factor Model Applications
- **Performance Evaluation**: Factor-adjusted alpha
- **Risk Management**: Factor exposure analysis
- **Portfolio Construction**: Factor tilts
- **Cost of Capital**: Factor betas × factor premiums

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| Single-Factor Model | Rᵢ = E(Rᵢ) + βᵢF + εᵢ |
| Multi-Factor Model | Rᵢ = E(Rᵢ) + Σ βᵢₖFₖ + εᵢ |
| APT Expected Return | E(Rᵢ) = R_f + Σ βᵢₖλₖ |
| Fama-French 3-Factor | E(R)-R_f = βₘ(Rₘ-R_f) + βₛSMB + βₕHML |
| Carhart 4-Factor | + βₘₒₘMOM |
| FF 5-Factor | + βᵣₘᵢRMW + βcₘₐCMA |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Single-Factor Model | ANL, FRM, PFL | ANL-001, FRM-001 |
| Multi-Factor Model | ANL, FRM, PFL | ANL-001, FRM-001 |
| APT | ANL, CFN, FRM | ANL-001, CFN-001 |
| APT vs CAPM | ANL, CFN | ANL-001 |
| Fama-French 3-Factor | ANL, SEC, PFL | ANL-001, PFL-001 |
| SMB Factor | ANL, SEC | ANL-001 |
| HML Factor | ANL, SEC | ANL-001 |
| Carhart 4-Factor (MOM) | ANL, SEC | ANL-001 |
| FF 5-Factor (RMW, CMA) | ANL, SEC | ANL-001 |
| Factor Alpha | ANL, PFL | ANL-001, PFL-001 |
| Factor Exposure | FRM, PFL | FRM-001, PFL-001 |
| Factor-Based Cost of Capital | CFN, ANL | CFN-001 |

---

## Evidence Quotes

> "The APT is based on the idea that if two portfolios have the same factor exposures, they must have the same expected return, otherwise arbitrage would exist." (Line 36120)

> "The APT makes no assumption about the existence of a risk-free asset, though it is convenient." (Line 36185)

> "The Fama-French three-factor model: E(Rᵢ) - R_f = βᵢₘ(Rₘ - R_f) + βᵢₛSMB + βᵢₕHML" (Line 36450)

> "SMB = Small Minus Big: the return difference between small-cap and large-cap portfolios." (Line 36455)

> "HML = High Minus Low: the return difference between high book-to-market (value) and low book-to-market (growth) portfolios." (Line 36460)

> "The Carhart four-factor model adds momentum (MOM) to the Fama-French three-factor model." (Line 36620)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR28-0001 | Single-Factor Model | Rᵢ = E(Rᵢ) + βᵢF + εᵢ | ANL, FRM, PFL | ANL-001, FRM-001 |
| KI-BR28-0002 | Multi-Factor Model | Rᵢ = E(Rᵢ) + Σ βᵢₖFₖ + εᵢ | ANL, FRM, PFL | ANL-001, FRM-001 |
| KI-BR28-0003 | Systematic Risk | Factor-related variation | FRM, ANL | FRM-001 |
| KI-BR28-0004 | Unsystematic Risk | Idiosyncratic (ε), diversifiable | FRM, ANL, PFL | FRM-001, PFL-001 |
| KI-BR28-0005 | APT Expected Return | E(Rᵢ) = R_f + Σ βᵢₖλₖ | ANL, CFN, FRM | ANL-001, CFN-001 |
| KI-BR28-0006 | APT Assumption 1 | K-factor model | ANL, CFN | ANL-001 |
| KI-BR28-0007 | APT Assumption 2 | No arbitrage | ANL, CFN | ANL-001 |
| KI-BR28-0008 | APT Assumption 3 | Many assets, diversify ε | ANL, PFL | ANL-001, PFL-001 |
| KI-BR28-0009 | Fama-French 3-Factor | E(R)-R_f = βₘ(Rₘ-R_f)+βₛSMB+βₕHML | ANL, SEC, PFL | ANL-001, PFL-001 |
| KI-BR28-0010 | SMB Factor | Small minus Big cap premium | ANL, SEC | ANL-001 |
| KI-BR28-0011 | HML Factor | High minus Low B/M (value) premium | ANL, SEC | ANL-001 |
| KI-BR28-0012 | Carhart 4-Factor | FF3 + βₘₒₘMOM | ANL, SEC | ANL-001 |
| KI-BR28-0013 | Momentum (MOM) | Winner minus loser | ANL, SEC | ANL-001 |
| KI-BR28-0014 | FF 5-Factor (2015) | FF3 + βᵣₘᵢRMW + βcₘₐCMA | ANL, SEC | ANL-001 |
| KI-BR28-0015 | RMW Factor | Robust minus Weak profitability | ANL, SEC | ANL-001 |
| KI-BR28-0016 | CMA Factor | Conservative minus Aggressive investment | ANL, SEC | ANL-001 |
| KI-BR28-0017 | Factor Alpha | Intercept in factor regression | ANL, PFL | ANL-001, PFL-001 |
| KI-BR28-0018 | Factor Exposure | βᵢₖ sensitivities | FRM, PFL | FRM-001, PFL-001 |
| KI-BR28-0019 | Factor Cost of Capital | Σ βᵢₖ × λₖ | CFN, ANL | CFN-001 |

---

## Cross-References
- **Alternative to**: Ross Ch11 (CAPM)
- **Related to**: Ross Ch13 (WACC - factor models for cost of equity)
- **Bodie Ch10**: APT and Multifactor Models - complementary
- **Bodie Ch24**: Performance Evaluation - factor alphas (Jensen's alpha, etc.)
- **Damodaran**: Cost of capital with multifactor models

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas