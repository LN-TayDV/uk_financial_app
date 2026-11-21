# Evidence File: Ross 13th Edition - Chapter 9: Stock Valuation

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 9 - Stock Valuation
**Source Location**: CF_ROSS13.txt lines 27710-29817
**Evidence ID**: BR-25
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 9 covers stock valuation models: zero growth (perpetuity), constant growth (Gordon model), two-stage growth, parameter estimation, and market efficiency implications.

---

## Key Concepts and Formulas

### 9.1 Common Stock Valuation
- **Cash flows to stockholders**: Dividends + Capital gains
- **Price today**: PV of all future dividends
- **General formula**: P₀ = Σ Dₜ/(1+R)ᵗ + P_T/(1+R)ᵀ

### 9.2 Zero Growth (Perpetuity)
- **P₀ = D / R** (constant dividend forever)
- Equivalent to perpetuity formula from Ch4

### 9.3 Constant Growth (Gordon Growth Model)
- **P₀ = D₁ / (R - g)** where D₁ = D₀(1+g)
- **Requirements**: R > g, g constant forever
- **Dividend Yield**: D₁/P₀ = R - g
- **Capital Gains Yield**: g
- **Total Return**: R = Dividend Yield + Capital Gains Yield

### 9.4 Two-Stage Growth
- **Phase 1**: High growth g₁ for N years
- **Phase 2**: Constant growth g₂ forever
- **Valuation**: 
  - PV of Phase 1 dividends
  - Terminal value at end of Phase 1: P_N = D_{N+1}/(R - g₂)
  - Discount terminal value to present

### 9.5 Parameter Estimation
- **Required Return (R)**: CAPM, dividend yield + growth, or APT
- **Growth Rate (g)**: 
  - Historical dividend growth
  - Analyst forecasts
  - ROE × Retention Ratio (sustainable growth)
- **Sustainable Growth Rate**: g = ROE × b (b = retention ratio)

### 9.6 Stock Market Reporting
- **P/E Ratio**: Price / EPS
- **Earnings Yield**: EPS / Price
- **PEG Ratio**: P/E / g
- **Market efficiency**: Prices reflect available information

---

## Key Formulas

| Model | Formula | Conditions |
|-------|---------|------------|
| Zero Growth | P₀ = D / R | Constant D |
| Constant Growth | P₀ = D₁ / (R - g) | R > g, g constant |
| Two-Stage | P₀ = Σ Dₜ/(1+R)ᵗ + P_N/(1+R)ᴺ | g₁ for N years, then g₂ |
| Terminal Value | P_N = D_{N+1} / (R - g₂) | g₂ constant forever |
| Dividend Yield | D₁/P₀ = R - g | Constant growth |
| Capital Gains Yield | g | Constant growth |
| Total Return | R = D₁/P₀ + g | Constant growth |
| Sustainable Growth | g = ROE × b | b = retention ratio |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Zero Growth | SEC, CFN | SEC-001, CFN-002 |
| Constant Growth (Gordon) | SEC, CFN, ANL | SEC-001, CFN-002, ANL-001 |
| Two-Stage Growth | SEC, CFN, ANL | SEC-001, ANL-001 |
| Terminal Value | SEC, CFN, ANL | SEC-001, ANL-001 |
| Required Return | SEC, CFN, ANL | ANL-001 |
| Dividend Yield | SEC, PFL | PFL-001 |
| Capital Gains Yield | SEC, PFL | PFL-001 |
| Total Return Decomposition | SEC, PFL, ANL | PFL-001, ANL-001 |
| Sustainable Growth | SEC, CFN | SEC-001 |
| P/E Ratio | SEC, ANL | ANL-001 |
| PEG Ratio | SEC, ANL | ANL-001 |

---

## Evidence Quotes

> "The price of a share of stock today is the present value of all future dividends." (Line 27758)

> "The constant growth model is also called the Gordon Growth Model." (Line 27915)

> "The formula for the present value of a stock with constant growth: P₀ = D₁/(R - g)" (Line 27930)

> "The dividend yield plus the capital gains yield equals the required return." (Line 28012)

> "The sustainable growth rate is the maximum growth rate a firm can achieve without external equity financing." (Line 28420)

> "Under the constant growth model, the price of a stock grows at the same rate as dividends." (Line 27985)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR25-0001 | Zero Growth Stock | P₀ = D/R | SEC, CFN | SEC-001 |
| KI-BR25-0002 | Constant Growth (Gordon) | P₀ = D₁/(R-g) | SEC, CFN, ANL | SEC-001 |
| KI-BR25-0003 | Gordon Model Condition | R > g | SEC, CFN | SEC-001 |
| KI-BR25-0004 | Dividend Yield | D₁/P₀ = R-g | SEC, PFL | PFL-001 |
| KI-BR25-0005 | Capital Gains Yield | g | SEC, PFL | PFL-001 |
| KI-BR25-0006 | Total Return Decomposition | R = D₁/P₀ + g | SEC, PFL, ANL | PFL-001, ANL-001 |
| KI-BR25-0007 | Two-Stage Valuation | PV(Phase 1) + PV(Terminal) | SEC, CFN, ANL | SEC-001, ANL-001 |
| KI-BR25-0008 | Terminal Value | P_N = D_{N+1}/(R-g₂) | SEC, CFN, ANL | SEC-001, ANL-001 |
| KI-BR25-0009 | Required Return (CAPM) | R = R_f + β(R_m - R_f) | SEC, CFN, ANL | ANL-001 |
| KI-BR25-0010 | Required Return (DY+g) | R = D₁/P₀ + g | SEC, CFN | SEC-001 |
| KI-BR25-0011 | Sustainable Growth | g = ROE × b | SEC, CFN | SEC-001 |
| KI-BR25-0012 | P/E Ratio | Price/EPS | SEC, ANL | ANL-001 |
| KI-BR25-0013 | Earnings Yield | EPS/Price | SEC, ANL | ANL-001 |
| KI-BR25-0014 | PEG Ratio | P/E ÷ g | SEC, ANL | ANL-001 |
| KI-BR25-0015 | Stock Price Grows at g | P_t = P₀(1+g)ᵗ | SEC, PFL | PFL-001 |

---

## Cross-References
- **Builds on**: Ross Ch4 (Growing Perpetuity), Ch8 (YTM as discount rate proxy)
- **Related to**: Ross Ch11 (CAPM for required return)
- **Bodie Ch9-10**: CAPM and APT for required return estimation
- **Damodaran**: Equity valuation templates

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas