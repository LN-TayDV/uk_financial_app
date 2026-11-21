# BR-19: Bodie/Kane/Marcus 12th Edition — Chapter 10: Arbitrage Pricing Theory & Multifactor Models

**Source**: Vietnamese 10th Edition translation (BODIE_VN_utf8.txt, lines ~25511-27039) as proxy for 12th Edition
**Pages**: 371-394 (Vietnamese edition page numbers)
**Date Extracted**: 2026-11-15
**Status**: RESEARCHED

---

## 10.1 Factor Models Overview (Mô hình nhân tố - cái nhìn tổng quan)

### Single-Factor Model (Mô hình một nhân tố)
```
R_i = E(R_i) + β_i F + e_i          (Eq 10.1)
```
- F = deviation of common factor from expected value (E[F]=0)
- β_i = sensitivity of security i to factor
- e_i = firm-specific residual (E[e_i]=0, uncorrelated across securities & with F)

### Two-Factor Model (Mô hình hai nhân tố)
```
R_i = E(R_i) + β_i1 F_1 + β_i2 F_2 + e_i    (Eq 10.2)
```
- F_1 = unexpected GDP growth (business cycle)
- F_2 = unexpected interest rate change
- β_i1, β_i2 = factor loadings / factor betas
- Example: Utility (low GDP beta, high IR beta) vs Airline (high GDP beta, low IR beta) → same "macro news" has opposite effects

### Multifactor Models: Description vs. Theory
- Factor models describe factor sensitivities but **lack theoretical framework** for E(R_i)
- Question: Where do risk premiums E(R) come from?
- Need equilibrium theory → **Arbitrage Pricing Theory (APT)**

---

## 10.2 Arbitrage Pricing Theory (APT) — Lý thuyết kinh doanh chênh lệch giá

### Three Core Propositions (Ba mệnh đề chính - Stephen Ross, 1976)
1. Security returns explained by factor model
2. Sufficient securities exist for diversification to eliminate firm-specific risk
3. No risk-free arbitrage opportunities (efficient markets)

### Arbitrage vs. Risk-Return Dominance
| Aspect | CAPM (Dominance) | APT (Arbitrage) |
|--------|------------------|-----------------|
| Equilibrium restoration | Many investors, small adjustments each | Few sophisticated arbitrageurs, large positions |
| Key assumption | All investors mean-variance optimizers | Only need few "sophisticated arbitrageurs" |
| Price pressure | Aggregate limited adjustments | Unlimited positions until opportunity vanishes |
| Strength of implication | Weaker | Stronger |

### Well-Diversified Portfolios (Danh mục đa dạng hóa tốt)
- Portfolio with n securities, weights w_i = 1/n
- Residual variance: σ²(e_p) = (1/n)·avg[σ²(e_i)] → 0 as n→∞
- **Definition**: Any portfolio where each w_i → 0 as n grows → residual variance negligible
- For well-diversified portfolio: R_p = E(R_p) + β_p F (residual ≈ 0)

---

## 10.3 APT Derivation of SML (Phân tích APT cho đường SML)

### Single-Factor APT
1. Well-diversified portfolio A: E(R_A), β_A
2. Well-diversified portfolio P: E(R_P), β_P, with α_P > 0
3. Construct zero-beta portfolio Z: w_P = β_M/(β_M-β_P), w_M = 1-w_P
4. Z is risk-free (β=0) with return = r_f + w_P·α_P
5. If α_P ≠ 0 → risk-free arbitrage profit → prices adjust until α_P = 0
6. **Result**: E(R_P) = β_P·E(R_M) for ALL well-diversified portfolios → SML holds

### Graphical Proof
- Two well-diversified portfolios with same β, different E(R) → risk-free arbitrage (long high-alpha, short low-alpha)
- Portfolios with different β → risk premium must be proportional to β
- Combination of risk-free asset and market portfolio → linear SML

---

## 10.4 APT vs CAPM vs Index Model (So sánh ba mô hình)

| Aspect | CAPM | APT | Index Model / Treynor-Black |
|--------|------|-----|----------------------------|
| **Assumptions** | Mean-variance optimizers, unobservable market portfolio | Few arbitrageurs, well-diversified portfolios observable | No equilibrium theory; uses index as proxy |
| **Testability** | Nearly impossible (Roll's critique) | Testable: uses observable index portfolios | Practical implementation |
| **Scope** | All assets, all times | Well-diversified portfolios; approximate for individual assets | Active portfolio with residual risk |
| **Residual risk** | Idiosyncratic not priced | Ignored (assumed diversified away) | Explicitly managed via T-B optimization |
| **Alpha ≠ 0** | Dominance argument | Arbitrage eliminated for well-diversified | T-B: optimal weight w_A* = α_A/σ²(e_A) / (1 + ...) |

### Key Insight: APT & Treynor-Black Convergence
- As residual risk → 0: T-B weight w_A* → ∞ (same as APT unlimited arbitrage)
- When residual risk > 0: T-B balances alpha-seeking vs. diversification
- **Practitioner view**: T-B more flexible for real-world diversification limits

### Example 10.3 (Table 10.2) — APT vs T-B Comparison
| Residual SD | Alpha | Beta | APT w(β=0) | T-B w(β) | Sharpe gain |
|-------------|-------|------|------------|----------|-------------|
| 0.5% | 1% | 0.5 | 0.25 | 0.33 | 0.18 |
| 2% | 1% | 2.0 | 0.50 | 0.75 | 0.08 |
| 4% | 3% | 2.0 | 0.75 | 1.00 | 0.06 |

- T-B Sharpe improvement > APT when residual risk significant
- As Information Ratio (IR = α/σ(e)) ↑, APT & T-B converge

---

## 10.5 Multifactor APT (Mô hình APT đa nhân tố)

### General K-Factor Model
```
R_i = E(R_i) + Σ_{k=1..K} β_ik F_k + e_i      (Eq 10.10)
```
- Each F_k: surprise in macroeconomic variable (E[F_k]=0)
- β_ik: factor loading / factor beta for factor k

### Factor Portfolios (Danh mục nhân tố)
- Well-diversified portfolio with β=1 for one factor, β=0 for all others
- Also called **tracking portfolios** — track specific macro risk
- Constructable because many securities, few systematic factors

### Multifactor SML (Đường SML đa chiều)
For well-diversified portfolio A with betas β_A1, β_A2:
```
E(R_A) = r_f + β_A1[E(R_1)-r_f] + β_A2[E(R_2)-r_f] + ...   (Eq 10.11)
```
- Total risk premium = Σ β_Ak × (factor portfolio risk premium)
- **Arbitrage proof**: Construct Q from factor portfolios + T-bills matching A's betas → must have same E(R)

### Example 10.4: Two-Factor SML
- Factor portfolio 1: E(R_1)=10%, Factor portfolio 2: E(R_2)=12%, r_f=4%
- Portfolio A: β_A1=0.5, β_A2=0.75
- Risk premium: 0.5×(10%-4%) + 0.75×(12%-4%) = 3% + 6% = 9%
- E(R_A) = 4% + 9% = 13%

### Example 10.5: Mispricing & Arbitrage
- If E(R_A)=12% not 13% → construct Q with same betas (0.5 in F1, 0.75 in F2, -0.25 in T-bill)
- Long $1 Q, short $1 A → zero net investment, risk-free $0.01 profit
- Arbitrage forces E(R_A) to 13%

---

## 10.6 Application: APT for Cost of Capital (Sử dụng APT tìm chi phí vốn)

### Elton, Gruber, Mei (1994) — Nine NY Utilities
**Step 1**: Estimate factor loadings (betas) for 100 stocks via 60-month time-series regression per stock
**Step 2**: Estimate factor risk premiums via cross-sectional regression each month, average over 12 months

**Factors & Premiums**:
| Factor | Risk Premium | Niagara Mohawk Beta |
|--------|--------------|---------------------|
| Term structure | +0.425% | 1.0615 |
| Interest rate | -0.051% | -2.4167 |
| Exchange rate | -0.049% | 1.3235 |
| Business cycle (GDP) | +0.041% | 0.1292 |
| Inflation | -0.069% | -0.5220 |
| Other macro | +0.530% | 0.3046 |

**Cost of Capital Calculation**:
```
k = r_f + 0.425(1.0615) - 0.051(-2.4167) - 0.049(1.3235)
    + 0.041(0.1292) - 0.069(-0.5220) + 0.530(0.3046)
  = r_f + 0.72% monthly
  = r_f + 8.64% annually
```

**Key insight**: Some risk premiums negative (investors *want* exposure to inflation, interest rate risk → accept lower return)

---

## 10.7 Fama-French Three-Factor Model (Mô hình ba nhân tố Fama-French)

### Specification (Eq 10.12)
```
R_i = α_i + β_iM R_M + s_i SMB + h_i HML + e_i
```

| Factor | Definition | Economic Interpretation |
|--------|------------|------------------------|
| **R_M** | Market excess return | Systematic macro risk |
| **SMB** | Small Minus Big | Size effect: small firms more sensitive to macro conditions |
| **HML** | High Minus Low (B/M) | Value effect: high B/M firms closer to financial distress |

### Key Characteristics
- **Empirically driven**: Fama-French defend on empirical grounds, not theoretical
- **Not obviously hedge portfolios**: SMB/HML may proxy for unknown state variables (Black, 1993)
- **Data-snooping concern**: Patterns may be spurious
- **Out-of-sample evidence**: Size & B/M predict returns across periods & markets → reduces data-snooping concern
- **Unresolved debate**: 
  - Are they ICAPM hedge portfolios? (rational risk premiums)
  - Or behavioral anomalies? (mispricing)
- **Chapter 13**: More empirical evidence

---

## 10.8 Summary of Key Formulas

| Concept | Formula |
|---------|---------|
| Single-factor model | R_i = E(R_i) + β_i F + e_i |
| Two-factor model | R_i = E(R_i) + β_i1 F_1 + β_i2 F_2 + e_i |
| Well-diversified portfolio | R_p = E(R_p) + β_p F |
| Zero-beta arb portfolio | w_P = β_M/(β_M-β_P), E(R_Z) = r_f + w_P·α_P |
| Single-factor APT SML | E(R_P) = β_P·E(R_M) |
| Multifactor model | R_i = E(R_i) + Σ β_ik F_k + e_i |
| Factor portfolio | β=1 for one factor, β=0 for others |
| Multifactor SML | E(R_A) = r_f + Σ β_Ak[E(R_k)-r_f] |
| Fama-French 3-factor | R_i = α_i + β_iM R_M + s_i SMB + h_i HML + e_i |
| APT cost of capital | k = r_f + Σ β_k × (factor risk premium)_k |

---

## 10.9 Key Terms (Thuật ngữ chính)

- **Single-factor model** (Mô hình nhân tố đơn)
- **Multifactor model** (Mô hình đa nhân tố)
- **Factor loading / Factor beta** (Tải trọng nhân tố / Beta nhân tố)
- **Arbitrage Pricing Theory (APT)** (Lý thuyết kinh doanh chênh lệch giá)
- **Arbitrage** (Kinh doanh chênh lệch giá)
- **Law of One Price** (Luật một giá)
- **Well-diversified portfolio** (Danh mục đa dạng hóa tốt)
- **Factor portfolio / Tracking portfolio** (Danh mục nhân tố / Danh mục theo dõi)
- **SMB (Small Minus Big)** (Nhỏ trừ Lớn)
- **HML (High Minus Low)** (Cao trừ Thấp)
- **Data-snooping** (Đào xới dữ liệu)
- **Information ratio** (Tỷ số thông tin) = α/σ(e)
- **Treynor-Black optimization** (Tối ưu hóa Treynor-Black)

---

## 10.10 Domain Mapping (Ánh xạ Domain)

| Knowledge Area | Target Domain(s) | Application |
|----------------|------------------|-------------|
| Factor models (single/multi) | ANL, SEC, FRM | Return decomposition, risk attribution |
| APT theory & arbitrage | ANL, FRM, SEC | Equilibrium pricing, mispricing detection |
| Well-diversified portfolio definition | PFL, ORD | Portfolio construction, diversification metrics |
| Multifactor SML | ANL, CFN, SEC | Multi-factor cost of capital, valuation |
| Factor portfolios / tracking | ANL, DAT, ORD | Factor investing, hedge construction |
| APT cost of capital (Elton et al.) | CFN, ANL | Utility regulation, project discount rates |
| Fama-French 3-factor | ANL, SEC, FRM | Style analysis, performance attribution |
| APT vs T-B comparison | PFL, ANL, APA | Active management, alpha allocation |
| Negative risk premiums | CFN, ANL | Investor hedging demand interpretation |
| Data-snooping / robustness | ANL, FRM | Model validation, research methodology |

---

## 10.11 Evidence Traceability

| Section | Source Location (BODIE_VN_utf8.txt) |
|---------|-------------------------------------|
| Factor models overview | Lines 25546-25706 (Page 381-383) |
| Single/two-factor examples | Lines 25651-25765 (Page 383-385) |
| APT theory (Ross 1976) | Lines 25801-25893 (Page 385-387) |
| Well-diversified portfolios | Lines 25920-25999 (Page 387-389) |
| APT arbitrage derivation | Lines 26139-26315 (Page 391-393) |
| APT vs CAPM vs T-B | Lines 26316-26517 (Page 393-397) |
| Example 10.3 (Table 10.2) | Lines 26529-26625 (Page 397-399) |
| Multifactor APT | Lines 26627-26745 (Page 399-401) |
| APT cost of capital | Lines 26754-26885 (Page 401-402) |
| Fama-French 3-factor | Lines 26767-26952 (Page 401-403) |
| Summary / Key terms | Lines 26960-27039 (Page 403-404) |

---

## 10.12 Knowledge Items for Disposition Register

| KI ID | Concept | Target Domain | Disposition |
|-------|---------|---------------|-------------|
| KI-BR19-0001 | Single-factor return decomposition: R = E(R) + βF + e | ANL, SEC | UPDATE SecurityReturn model, add factorSensitivity |
| KI-BR19-0002 | Two-factor model: GDP growth + interest rate surprises | ANL, FRM | NEW VO MacroFactor {GDP, InterestRate}, betaGDP, betaIR |
| KI-BR19-0003 | APT three propositions (factor model, diversification, no-arb) | ANL, FRM | NEW entity APTEquilibrium, domain service |
| KI-BR19-0004 | Arbitrage vs dominance: few arb vs many optimizers | FRM, ANL | UPDATE PricingEngine, arbitrage detection |
| KI-BR19-0005 | Well-diversified portfolio: w_i→0, σ²(e_p)→0 | PFL, ORD | UPDATE Portfolio.wellDiversified predicate |
| KI-BR19-0006 | Single-factor APT → SML for well-diversified | ANL, SEC | NEW service APTSecurityMarketLine |
| KI-BR19-0007 | Multifactor APT SML: E(R)=r_f+Σβ_k[E(R_k)-r_f] | ANL, CFN, SEC | NEW entity MultiFactorSML, factor risk premiums |
| KI-BR19-0008 | Factor portfolio (tracking portfolio): β=1 for one factor | ANL, DAT, ORD | NEW entity FactorPortfolio, construction service |
| KI-BR19-0009 | APT cost of capital (Elton-Gruber-Mei 2-step) | CFN, ANL | NEW service APTCostOfCapital, two-step estimation |
| KI-BR19-0010 | Negative risk premiums (inflation, IR hedging demand) | CFN, ANL | UPDATE RiskPremium.sign, hedging interpretation |
| KI-BR19-0011 | Fama-French 3-factor: R_M, SMB, HML | ANL, SEC, FRM | NEW entity FamaFrenchModel, style factors |
| KI-BR19-0012 | SMB/HML as proxy for unknown state variables | ANL, FRM | UPDATE FactorInterpretation, ICAPM vs anomaly debate |
| KI-BR19-0013 | Data-snooping concern & out-of-sample evidence | ANL, FRM | NEW ValidationRule, robustness checks |
| KI-BR19-0014 | APT vs Treynor-Black: residual risk handling | PFL, ANL, APA | UPDATE ActiveManagementService, T-B vs APT logic |
| KI-BR19-0015 | Information Ratio IR = α/σ(e) as T-B objective | ANL, APA | UPDATE PerformanceMetric, IR optimization |