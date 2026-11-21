# Evidence File: Ross 13th Edition - Chapter 10: Lessons from Market History

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 10 - Lessons from Market History
**Source Location**: CF_ROSS13.txt lines 29818-32458
**Evidence ID**: BR-26
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 10 presents historical returns data from Ibbotson & Sinquefield (SBBI) for U.S. capital markets 1926-2020, covering five asset classes: large stocks, small stocks, long-term corporate bonds, long-term government bonds, and T-bills. It covers return calculation, holding period returns, average returns, variability, risk premiums, and capital market efficiency.

---

## Key Concepts and Data

### 10.1 Returns
- **Dollar Return**: Dividend Income + Capital Gain/Loss
- **Percentage Return**: R = (D₁ + P₁ - P₀) / P₀ = Dividend Yield + Capital Gains Yield
- **Dividend Yield**: D₁/P₀
- **Capital Gains Yield**: (P₁ - P₀)/P₀

### 10.2 Holding Period Returns
- **Wealth Index**: $1 invested in 1926 → year-end value
- **Holding Period Return**: (1+R₁)×(1+R₂)×...×(1+Rₜ) - 1
- **SBBI Data**: 1926-2020 for 5 asset classes + inflation

### 10.3 Average Returns (1926-2020)
| Asset Class | Arithmetic Mean | Geometric Mean | Std Dev |
|-------------|-----------------|----------------|---------|
| Large Company Stocks | 12.3% | 10.3% | 20.2% |
| Small Company Stocks | 17.4% | 12.3% | 32.5% |
| Long-Term Corp Bonds | 6.2% | 5.9% | 8.2% |
| Long-Term Gov Bonds | 5.8% | 5.5% | 9.3% |
| U.S. Treasury Bills | 3.1% | 3.1% | 3.1% |
| Inflation | 2.9% | 2.9% | 4.0% |

### 10.4 Return Variability
- **Variance**: σ² = Σ(Rᵢ - R̄)² / (T-1)
- **Standard Deviation**: σ = √Variance
- **Normal Distribution**: 68% within 1σ, 95% within 2σ, 99.7% within 3σ
- **Small stocks**: Highest return, highest risk
- **T-bills**: Lowest risk, lowest return

### 10.5 Risk Premiums
- **Risk Premium**: R_asset - R_tbill
- **Equity Risk Premium (Large Stocks)**: ~9.2% arithmetic, ~7.2% geometric
- **Small Stock Premium**: ~14.3% arithmetic, ~9.2% geometric
- **Bond Risk Premiums**: 2-3% over T-bills

### 10.6 Capital Market Efficiency
- **Efficient Market Hypothesis (EMH)**: Prices reflect all available information
- **Three Forms**:
  - **Weak**: Past prices reflected → technical analysis ineffective
  - **Semi-strong**: All public info reflected → fundamental analysis ineffective
  - **Strong**: All info (including private) reflected → insider trading ineffective
- **Implications**: Passive indexing, no consistent outperformance

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| Dollar Return | Div Income + Capital Gain |
| Percentage Return | (D₁ + P₁ - P₀) / P₀ |
| Dividend Yield | D₁ / P₀ |
| Capital Gains Yield | (P₁ - P₀) / P₀ |
| HPR (T periods) | ∏(1+Rₜ) - 1 |
| Variance | Σ(Rᵢ - R̄)² / (T-1) |
| Standard Deviation | √Variance |
| Risk Premium | R_asset - R_tbill |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Return Calculation | PFL, ANL, SEC | PFL-001, ANL-001 |
| Dividend Yield | PFL, SEC | PFL-001 |
| Capital Gains Yield | PFL, SEC | PFL-001 |
| HPR | PFL, ANL, DAT | PFL-001, ANL-001, DAT-001 |
| Historical Returns Data | ANL, DAT, FRM | ANL-001, DAT-001 |
| Arithmetic Mean | ANL, DAT | ANL-001, DAT-001 |
| Geometric Mean | ANL, DAT | ANL-001, DAT-001 |
| Variance/Std Dev | FRM, ANL, DAT | FRM-001, ANL-001 |
| Normal Distribution | FRM, ANL | FRM-001 |
| Risk Premium | CFN, ANL, FRM | CFN-001, ANL-001 |
| Equity Risk Premium | CFN, ANL | CFN-001, ANL-001 |
| EMH Forms | ANL, SEC | ANL-001 |

---

## Evidence Quotes

> "The return you get on an investment in stocks comes in two forms: dividend income and capital gain." (Lines 29833-29836)

> "Total dollar return = Dividend income + Capital gain (or loss)" (Line 29896)

> "The total return on the investment... Rₜ₊₁ = Dₜ₊₁/Pₜ + (Pₜ₊₁ - Pₜ)/Pₜ" (Lines 29949-29951)

> "If $1 was invested in large-company common stocks and all dividends were reinvested, the dollar would have grown to $10,944.66 by the end of 2020." (Lines 30174-30176)

> "The biggest growth was in the small stock portfolio. If $1 was invested in small stocks in 1926, the investment would have grown to $41,977.83." (Lines 30176-30178)

> "The efficient market hypothesis implies that, on average, the difference between the market price and the true value of a security is zero." (Line 32280)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR26-0001 | Dollar Return | Div Income + Capital Gain | PFL, ANL | PFL-001 |
| KI-BR26-0002 | Percentage Return | (D₁+P₁-P₀)/P₀ | PFL, SEC | PFL-001 |
| KI-BR26-0003 | Dividend Yield | D₁/P₀ | PFL, SEC | PFL-001 |
| KI-BR26-0004 | Capital Gains Yield | (P₁-P₀)/P₀ | PFL, SEC | PFL-001 |
| KI-BR26-0005 | HPR Multi-period | ∏(1+Rₜ) - 1 | PFL, ANL, DAT | PFL-001, DAT-001 |
| KI-BR26-0006 | Large Stock Arithmetic | 12.3% | ANL, DAT | ANL-001 |
| KI-BR26-0007 | Large Stock Geometric | 10.3% | ANL, DAT | ANL-001 |
| KI-BR26-0008 | Large Stock Std Dev | 20.2% | FRM, ANL | FRM-001 |
| KI-BR26-0009 | Small Stock Arithmetic | 17.4% | ANL, DAT | ANL-001 |
| KI-BR26-0010 | Small Stock Geometric | 12.3% | ANL, DAT | ANL-001 |
| KI-BR26-0011 | Small Stock Std Dev | 32.5% | FRM, ANL | FRM-001 |
| KI-BR26-0012 | LT Corp Bond Arithmetic | 6.2% | ANL, DAT | ANL-001 |
| KI-BR26-0013 | LT Gov Bond Arithmetic | 5.8% | ANL, DAT | ANL-001 |
| KI-BR26-0014 | T-bill Arithmetic | 3.1% | ANL, DAT | ANL-001 |
| KI-BR26-0015 | Inflation Arithmetic | 2.9% | ANL, DAT | ANL-001 |
| KI-BR26-0016 | Equity Risk Premium (Arith) | ~9.2% | CFN, ANL | CFN-001 |
| KI-BR26-0017 | Equity Risk Premium (Geom) | ~7.2% | CFN, ANL | CFN-001 |
| KI-BR26-0018 | Small Stock Premium (Arith) | ~14.3% | CFN, ANL | CFN-001 |
| KI-BR26-0019 | Small Stock Premium (Geom) | ~9.2% | CFN, ANL | CFN-001 |
| KI-BR26-0020 | Variance Formula | Σ(Rᵢ-R̄)²/(T-1) | FRM, ANL, DAT | FRM-001, DAT-001 |
| KI-BR26-0021 | Std Dev Formula | √Variance | FRM, ANL, DAT | FRM-001, DAT-001 |
| KI-BR26-0022 | EMH Weak Form | Past prices reflected | ANL, SEC | ANL-001 |
| KI-BR26-0023 | EMH Semi-strong | All public info reflected | ANL, SEC | ANL-001 |
| KI-BR26-0024 | EMH Strong | All info reflected | ANL, SEC | ANL-001 |

---

## Cross-References
- **Builds on**: Ross Ch4 (Return concepts), Ch8-9 (Bond/Stock valuation)
- **Related to**: Ross Ch11 (CAPM uses equity risk premium)
- **Bodie Ch4-5**: Mutual funds, Risk/Return - complementary
- **Bodie Ch24**: Performance evaluation uses historical benchmarks
- **Damodaran**: Risk premium data

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Historical data accurately extracted from SBBI 2021 Yearbook
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas