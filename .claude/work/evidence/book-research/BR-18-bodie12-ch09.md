# BR-18: Bodie/Kane/Marcus 12th Edition — Chapter 9: Capital Asset Pricing Model (CAPM)

**Source**: Vietnamese 10th Edition translation (BODIE_VN_utf8.txt, lines ~23051-25426) as proxy for 12th Edition
**Pages**: 347-373 (Vietnamese edition page numbers)
**Date Extracted**: 2026-11-15
**Status**: RESEARCHED

---

## 9.1 CAPM Assumptions (Giả định của CAPM)

### Core Assumptions (Giả định cốt lõi)
1. **Investors are rational mean-variance optimizers** — single-period horizon, homogeneous expectations
2. **Ideal market conditions**:
   a. Large market, price-taking investors
   b. No taxes or transaction costs
   c. All risky assets publicly traded
   d. Unlimited borrowing/lending at risk-free rate

### Implications
- All investors hold identical risky portfolios (market portfolio)
- Market portfolio = tangency portfolio = mean-variance efficient
- Passive strategy is optimal
- Market portfolio is value-weighted

---

## 9.2 Key Equations (Các phương trình chính)

### Market Risk Premium
```
E(r_M) - r_f = A · σ²_M
```
Where A = average risk aversion across investors

### CAPM Expected Return-Beta Relationship (SML)
```
E(r_i) = r_f + β_i [E(r_M) - r_f]
```
Where β_i = Cov(r_i, r_M) / σ²_M

### Zero-Beta CAPM (SML with restricted borrowing)
```
E(r_i) = E(r_z) + β_i [E(r_M) - E(r_z)]
```
Where r_z = expected return of zero-beta portfolio (companion portfolio on lower inefficient frontier)

---

## 9.3 CAPM Extensions & Challenges (Mở rộng và thách thức)

### 1. Zero-Beta Model (Mô hình Beta bằng không)
- When borrowing restricted (Fischer Black, 1972)
- Risk-free rate replaced by zero-beta portfolio return
- SML becomes flatter: lower market risk premium, lower reward for beta risk
- High-beta stocks bid up, low-beta avoided → compression of risk premiums

### 2. Human Capital & Non-Traded Assets (Thu nhập lao động & tài sản không giao dịch)
- Human capital (PV of future labor income) > total market value of traded assets
- Private business ownership similar magnitude
- **Private business**: Can hedge by reducing exposure to similar traded assets → CAPM may hold approximately
- **Labor income**: Larger concern — not easily hedged, creates systematic deviation from CAPM
  - Mayers (1973) adjusted beta: β_adj = β_CAPM + (H/P_M) · Cov(R_i, R_H) / σ²_M
  - Where H = human capital value, P_M = market portfolio value
  - H/P_M can exceed 1 → adjusted beta > CAPM beta for β<1, < for β>1
  - Predicts flatter SML, explains low-beta positive alpha / high-beta negative alpha

### 3. Multi-Period & Hedging Portfolios (Mô hình đa kỳ & danh mục phòng ngừa)
- **Merton ICAPM (Intertemporal CAPM)**: Continuous-time, lifetime optimization
  - If only risk = investment return volatility & opportunities constant → single-period SML holds
  - Additional risks: changes in risk-free rate, expected returns, market volatility
  - **Hedging demand**: Investors sacrifice expected return for assets that hedge adverse shifts
  - **Consumption risk**: Inflation risk, energy price risk, etc.
  - General K-factor ICAPM: E(R) = Σ β_k E(R_k) for k=1..K (market + K-1 hedge portfolios)

### 4. Consumption-Based CAPM (CCAPM)
- Rubinstein, Lucas, Breeden (1976-1979)
- Replace market portfolio with **consumption-mimicking portfolio (C)**
- Risk measured by covariance with consumption growth
- E(R_i) = β_iC · RP_C where RP_C = E(R_C) = E(r_C) - r_f
- Market portfolio beta to consumption factor ≠ 1 (empirically > 1)
- **Advantage**: Integrates consumption hedging & changing investment opportunities
- **Cost**: Consumption data monthly at best, measured with error

### 5. Liquidity & CAPM
- **Expected liquidity**: Illiquidity discount capitalized into prices → higher expected returns for illiquid assets
  - Amihud & Mendelson (1986): bid-ask spread → clientele effects (long-horizon investors hold illiquid)
  - Present value of future transaction costs: 1% spread → 10.5% discount if traded annually forever at 5% discount
- **Liquidity risk (unexpected liquidity changes)**: Systematic component across stocks
  - Pastor & Stambaugh (2003), Acharya & Pedersen (2005): liquidity beta
  - Stocks with high liquidity beta (do well when market liquidity falls) → lower expected returns
  - Liquidity premium magnitude comparable to market risk premium

---

## 9.4 CAPM in Academic World vs. Investment Field

### Academic Perspective
- **Roll's Critique**: True market portfolio unobservable → CAPM untestable
- **Testing methodology**: Regression R_it = α_i + β_i R_Mt + ε_it
  - CAPM predicts: (1) α=0, (2) slope = market risk premium, (3) no idiosyncratic risk premium
- **Measurement error problems**: Miller & Scholes (1972) showed econometric issues can reject true CAPM
- **Time-varying parameters**: Conditional CAPM (Jagannathan & Wang), Campbell & Vuolteenaho (bad beta/good beta)
- **Fama-French**: Size & B/M as proxy for hedge portfolios → multifactor models
- **Academic consensus**: Single-factor CAPM "obsolete" but no successful replacement yet

### Investment Practice
- **Index funds hard to beat**: Malkiel (1995) — mutual fund alphas bell-shaped, mean slightly negative, indistinguishable from 0
- **Survivorship bias**: Failed funds excluded → true average worse
- **Practical uses of index portfolio**:
  1. Diversification complement to active portfolio (Treynor-Black, Ch.8)
  2. Benchmark for performance evaluation & compensation (Ch.24)
  3. Fair risk premium for regulated utilities
  4. Fair price in regulated industries

---

## 9.5 Summary of Key Formulas (Tóm tắt các công thức chính)

| Concept | Formula |
|---------|---------|
| Market risk premium | E(r_M) - r_f = A·σ²_M |
| SML (CAPM) | E(r_i) - r_f = β_i[E(r_M) - r_f] |
| Beta | β_i = Cov(r_i, r_M) / σ²_M |
| Zero-beta SML | E(r_i) = E(r_z) + β_i[E(r_M) - E(r_z)] |
| Multi-factor ICAPM | E(R) = Σ β_k E(R_k) |
| CCAPM | E(R_i) = β_iC · RP_C |
| Human capital adjusted beta | β_adj = β_CAPM + (H/P_M)·Cov(R_i,R_H)/σ²_M |

---

## 9.6 Key Terms (Thuật ngữ chính)

- **Market portfolio** (Danh mục thị trường)
- **Expected return-beta / mean-beta relationship** (Mối quan hệ tỷ suất sinh lợi kỳ vọng - beta)
- **Homogeneous expectations** (Kỳ vọng thuần nhất)
- **Mutual fund theorem** (Định lý quỹ tương hỗ)
- **Market price of risk** (Giá thị trường của rủi ro)
- **Security Market Line (SML)** (Đường thị trường chứng khoán)
- **Zero-beta portfolio** (Danh mục có beta bằng 0)
- **Liquidity** (Tính thanh khoản) / **Illiquidity** (Tính kém thanh khoản)
- **Alpha** (Alpha)
- **Human capital** (Nguồn vốn con người)
- **Consumption-mimicking portfolio** (Danh mục mô phỏng tiêu dùng)
- **Conditional CAPM** (CAPM có điều kiện)
- **Roll's Critique** (Phản biện của Roll)

---

## 9.7 Domain Mapping (Ánh xạ Domain)

| Knowledge Area | Target Domain(s) | Application |
|----------------|------------------|-------------|
| CAPM SML / beta pricing | ANL, SEC, PFL | Cost of capital, security valuation, portfolio optimization |
| Zero-beta CAPM | FRM, ANL | Constrained borrowing, restricted markets |
| Human capital / labor income | CFN, PFL, TAX | Household finance, lifecycle investing, tax optimization |
| ICAPM / multi-factor | ANL, FRM, CFN | Dynamic asset allocation, hedging demands |
| CCAPM | CFN, ANL | Consumption-based risk measurement |
| Liquidity risk / premium | SEC, FRM, ORD, DAT | Trading costs, market microstructure, execution |
| CAPM testing / Roll's critique | ANL, FRM | Model validation, benchmark selection |
| Index fund applications | PFL, ORD, APA | Passive investing, benchmarking, performance evaluation |

---

## 9.8 Evidence Traceability

| Section | Source Location (BODIE_VN_utf8.txt) |
|---------|-------------------------------------|
| CAPM Assumptions | Lines 23970-24000 (Page 347-348) |
| Zero-Beta Model | Lines 24154-24203 (Page 359-360) |
| Human Capital | Lines 24205-24300 (Page 361-362) |
| ICAPM / Multi-period | Lines 24300-24386 (Page 362-363) |
| CCAPM | Lines 24388-24481 (Page 363-365) |
| Liquidity | Lines 24483-24732 (Page 365-367) |
| Academic Testing | Lines 24737-24837 (Page 368-370) |
| Investment Practice | Lines 24857-24928 (Page 370-372) |
| Summary / Key Formulas | Lines 24930-25039 (Page 373-374) |

---

## 9.9 Knowledge Items for Disposition Register

| KI ID | Concept | Target Domain | Disposition |
|-------|---------|---------------|-------------|
| KI-BR18-0001 | CAPM SML equation: E(r)=r_f+β[E(r_M)-r_f] | ANL, SEC, PFL | UPDATE entity Security.beta, Service.CostOfCapital |
| KI-BR18-0002 | Zero-beta CAPM (restricted borrowing) | FRM, ANL | NEW entity ZeroBetaPortfolio, extends SML |
| KI-BR18-0003 | Human capital adjusted beta (Mayers) | CFN, PFL, TAX | NEW VO HumanCapitalAdjustment, factor in beta |
| KI-BR18-0004 | ICAPM multi-factor: E(R)=Σβ_k·E(R_k) | ANL, FRM, CFN | NEW entity MultiFactorModel, hedge portfolios |
| KI-BR18-0005 | CCAPM consumption-mimicking portfolio | CFN, ANL | NEW VO ConsumptionBeta, factor model |
| KI-BR18-0006 | Liquidity premium (Amihud-Mendelson) | SEC, FRM, ORD, DAT | NEW VO LiquidityCost, bid-ask spread capitalization |
| KI-BR18-0007 | Liquidity risk / liquidity beta | SEC, FRM, ANL | NEW factor LiquidityBeta, systematic liquidity |
| KI-BR18-0008 | Roll's critique: unobservable market portfolio | ANL, FRM | UPDATE BenchmarkSelection, index proxy |
| KI-BR18-0009 | Survivorship bias in fund performance | ANL, PFL | UPDATE PerformanceEvaluation, bias correction |
| KI-BR18-0010 | Index fund practical uses (4 applications) | PFL, ORD, APA, CFN | UPDATE Screen SPECs: PFL-001, CFN-001, APA screens |