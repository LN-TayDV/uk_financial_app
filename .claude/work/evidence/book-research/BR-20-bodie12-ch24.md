# BR-20: Bodie/Kane/Marcus 12th Edition — Chapter 24: Portfolio Performance Evaluation

**Source**: Vietnamese 10th Edition translation (BODIE_VN_utf8.txt, lines ~64380-67942) as proxy for 12th Edition
**Pages**: 957-995 (Vietnamese edition page numbers)
**Date Extracted**: 2026-11-15
**Status**: RESEARCHED

---

## 24.1 Return Measurement (Đo lường tỷ suất sinh lợi)

### Holding Period Return (HPR)
- Single period: HPR = (End Value + Income - Begin Value) / Begin Value

### Dollar-Weighted Return / IRR (Tỷ suất sinh lợi theo trọng số giá trị)
- Internal Rate of Return (IRR) of cash flows
- Weighted by amount invested each period
- Excel: `XIRR` function for irregular cash flows
- **Example**: Buy 1 share $50, buy 2nd share $53 at year-end, sell both $54 at year 2
  - Cash flows: t=0: -50, t=1: -53+2=-51, t=2: 4+108=112
  - 50 + 51/(1+r) = 112/(1+r)² → r = 7.117%
  - Higher weight on year 2 when more capital invested

### Time-Weighted Return / Geometric Mean (Tỷ suất sinh lợi theo trọng số thời gian)
- Compound per-period returns: (1+r_TW) = ∏(1+r_t)
- Equal weight to each period regardless of capital
- **Same example**: Year 1: (53+2-50)/50 = 10%, Year 2: (54+2-53)/53 = 5.66%
  - r_TW = (1.10 × 1.0566)^(1/2) - 1 = 7.81%
- Dollar-weighted < Time-weighted when later returns lower with more capital

### Practical Guidance
- Households: Track all cash flows in spreadsheet → use dollar-weighted (XIRR) for effective return
- **Key distinction**: Dollar-weighted reflects investor's actual experience; time-weighted reflects manager's skill

---

## 24.2 Risk-Adjusted Performance Measures (Các thước đo thành quả điều chỉnh rủi ro)

### Problem with Raw Returns
- Must adjust for risk before meaningful comparison
- Simplest: Peer group comparison (same style/risk) → percentile rankings
- **Issues**: Survivorship bias (failed funds excluded → benchmark inflated), style drift within peer group

### Five Key Measures

| # | Measure | Formula | Risk Measure | Interpretation |
|---|---------|---------|--------------|----------------|
| 1 | **Sharpe Ratio** | (r̄_P - r̄_f) / σ_P | Total SD (σ) | Reward per unit total risk |
| 2 | **Treynor Ratio** | (r̄_P - r̄_f) / β_P | Systematic (β) | Reward per unit systematic risk |
| 3 | **Jensen's Alpha** | α_P = r̄_P - [r̄_f + β_P(r̄_M - r̄_f)] | CAPM benchmark | Excess return vs CAPM prediction |
| 4 | **Information Ratio** | α_P / σ(e_P) | Residual SD (tracking error) | Active return per unit active risk |
| 5 | **Morningstar MRAR** | Harmonic mean of excess return with risk aversion γ | Utility-based | Risk-free equivalent excess return |

### Detailed Formulas

#### 1. Sharpe Ratio
```
S_P = (r̄_P - r̄_f) / σ_P
```
- Measures slope of Capital Allocation Line (CAL)
- Appropriate when portfolio = **entire risky investment**

#### 2. Treynor Ratio
```
T_P = (r̄_P - r̄_f) / β_P
```
- Measures slope of Security Market Line (SML) analog
- Appropriate when portfolio = **one of many sub-portfolios** (diversified away idiosyncratic risk)

#### 3. Jensen's Alpha
```
α_P = r̄_P - [r̄_f + β_P(r̄_M - r̄_f)]
```
- Average return vs CAPM-predicted return
- **Multifactor generalization**: α_P = r̄_P - r̄_f - Σ β_Pk(r̄_k - r̄_f)

#### 4. Information Ratio
```
IR_P = α_P / σ(e_P)
```
- From Treynor-Black (Ch.8): active return per unit residual risk
- Maximized by optimal active weights w_i ∝ α_i/σ²(e_i)
- IR² of portfolio = Σ IR²_i (if uncorrelated alphas)

#### 5. Morningstar Risk-Adjusted Return (MRAR)
```
MRAR(γ) = [ (1/T) Σ (1 + r_Pt - r_ft)^(1-γ) ]^(1/(1-γ)) - 1
```
- γ = risk aversion coefficient (γ=2 for mutual funds ≈ CRRA utility)
- γ=0 → simple average excess return
- **Manipulation-proof** (see §24.6)

---

## 24.3 M² Measure (Modigliani-Modigliani)

### Problem
- Sharpe ratio difference (e.g., 0.69 vs 0.73) hard to interpret economically

### Solution: M²
- Mix portfolio P with T-bills to match market index volatility
- If σ_P = 1.5 × σ_M → weight in P = σ_M/σ_P = 2/3, weight in T-bill = 1/3
- Adjusted portfolio P* has same σ as M → compare returns directly
```
M²_P = r_P* - r_M
```
- Graphically: shift CAL down (combine with T-bill) until σ matches market
- M² = vertical distance between P* and M
- M² > 0 ⇔ Sharpe(P) > Sharpe(M)

### Example 24.1
- P: r̄=35%, σ=42%; M: r̄=28%, σ=30%; r_f=6%
- w_P = 30/42 = 0.714, w_f = 0.286
- r_P* = 0.286×6% + 0.714×35% = 26.7%
- M² = 26.7% - 28% = -1.3% (underperformed)

---

## 24.4 Appropriate Measures for Different Scenarios

### Scenario 1: Portfolio = Entire Risky Investment
- **Measure**: Sharpe Ratio or M²
- **Benchmark**: Market index or best passive alternative
- **Criterion**: Maximize Sharpe → choose portfolio with highest CAL slope

### Scenario 2: Portfolio = One of Many Sub-Portfolios (e.g., CIO managing multiple managers)
- **Measure**: Treynor Ratio
- **Reason**: Idiosyncratic risk diversified away → systematic risk (β) is relevant
- **Analog**: Slope of "T-line" from origin through portfolio on E(r)-β plane
- **T² analog**: T²_P = T_P - (r_M - r_f) — difference from SML at β=1

### Scenario 3: Active Portfolio Combined with Index (Core-Satellite)
- **Measure**: Information Ratio (IR = α/σ(e))
- **Reason**: Active risk (tracking error) is relevant; index provides diversification
- **Optimal**: Maximize IR of active portfolio (Treynor-Black)
- **Sharpe gain**: S_P = √(S_M² + IR_A²)

### Summary Table

| Investor Role | Portfolio Role | Appropriate Measure |
|---------------|----------------|---------------------|
| Individual / Full portfolio | Entire risky assets | Sharpe, M² |
| CIO / Multi-manager | Sub-portfolio in diversified fund | Treynor, T² |
| Active manager / Core-satellite | Active sleeve + passive core | Information Ratio |

---

## 24.5 Illustrative Example (Bảng 24.2-24.3)

### Monthly Excess Returns (12 months)
| Month | Portfolio P | Portfolio Q | Market M |
|-------|-------------|-------------|----------|
| 1 | 3.58% | 2.81% | 2.20% |
| 2 | -4.91% | -1.15% | -8.41% |
| ... | ... | ... | ... |
| 12 | 0.78% | -1.77% | 1.41% |

### Performance Statistics (Bảng 24.3)

| Statistic | Portfolio P | Portfolio Q | Market M |
|-----------|-------------|-------------|----------|
| **Sharpe** | 0.43 | **0.49** | 0.19 |
| **M²** | 2.16% | **2.66%** | 0.00% |
| **Morningstar MRAR** | 0.30 | **0.80** | 0.07 |
| **Alpha (Jensen)** | 1.63% | **5.26%** | 0.00% |
| **Beta** | 0.70 | 1.40 | 1.00 |
| **Treynor** | 3.97 | **5.38** | 1.64 |
| **F-statistic** | 2.34 | 3.74 | 0.00 |
| **Residual SD σ(e)** | **2.02%** | 9.81% | 0.00% |
| **Information Ratio** | **0.81** | 0.54 | 0.00% |
| **R²** | 0.91 | 0.64 | 1.00 |

### Interpretation Depends on Role
- **Full portfolio**: Q preferred (higher Sharpe 0.49, M² 2.66%)
- **Sub-portfolio**: Q preferred (higher Treynor 5.38)
- **Active sleeve + index**: **P preferred** (higher IR 0.81, better diversified σ(e)=2.02%)

---

## 24.6 Performance Manipulation & Manipulation-Proof Measures

### The Problem
- Managers observe interim returns → adjust leverage/beta to manipulate measured performance
- **Strategy**: Bad first half → increase leverage (amplify 2nd half weight); Good first half → decrease leverage
- Creates negative correlation between sub-period returns
- **All measures manipulable EXCEPT Morningstar MRAR**

### Manipulation-Proof Performance Measure (MIPPM) Requirements
1. Single-valued score for ranking
2. Score independent of portfolio value
3. Uninformed investor cannot improve expected score by deviating from benchmark
4. Consistent with standard financial market equilibrium

### Ingersoll et al. (2007) Findings
- **Morningstar MRAR = MIPPM** (unintentionally designed)
- Simulation: 100 funds, 36 months, true Sharpe 0.23-0.70
  - Without manipulation: Sharpe & MRAR correlate 0.94
  - With mid-period leverage adjustment (avg 1.0→1.39):
    - Sharpe artificially improved (some negative→positive)
    - MRAR deteriorated from +0.7% to -2.74% annually
- **Practical implication**: Evaluate more frequently to reduce manipulation window (but reduces statistical precision)

---

## 24.7 Market Timing Evaluation

### Treynor-Mazuy Model
- Add quadratic term to capture timing: r_P - r_f = α + β(r_M - r_f) + γ(r_M - r_f)² + ε
- γ > 0 → successful timing (increase beta before up markets)
- **Limitation**: Hard to distinguish from nonlinear payoffs (options-like strategies)

### Henriksson-Merton Model
- Dummy variable for up/down markets: r_P - r_f = α + β(r_M - r_f) + γ·D·(r_M - r_f) + ε
- D = 1 if r_M > r_f, else 0
- γ > 0 → positive timing ability

### Empirical Evidence
- Most studies find **no consistent market timing ability**
- Apparent timing often due to:
  - Options-like strategies (writing covered calls)
  - Changing portfolio composition (style drift)
  - Benchmark misspecification

---

## 24.8 Style Analysis (Phân tích phong cách)

### Sharpe's Style Analysis (1992)
- Regress fund returns on passive asset class indices
- R_P = Σ w_j R_j + ε, subject to w_j ≥ 0, Σ w_j = 1
- **Style weights** w_j reveal effective asset allocation
- **Style benchmark** = Σ w_j R_j
- **Selection return** = R_P - Style benchmark
- **Advantage**: Doesn't require holding disclosure; captures dynamic style

### Application
- Detect style drift
- Construct appropriate benchmark
- Decompose return: Allocation + Selection + Timing

---

## 24.9 Component Attribution (Phân tích thành phần)

### Brinson-Hood-Beebower (BHB) Framework
For each asset class j:
- **Allocation effect**: (w_Pj - w_Bj) × (R_Bj - R_B)
- **Selection effect**: w_Pj × (R_Pj - R_Bj)
- **Interaction effect**: (w_Pj - w_Bj) × (R_Pj - R_Bj)
- **Total**: Σ (Allocation + Selection + Interaction)

### Fixed Income Attribution
- **Rate effect**: Duration × yield curve change
- **Spread effect**: Sector/spread changes
- **Security selection**: Individual bond choices

---

## 24.10 Summary of Key Formulas

| Measure | Formula | Best For |
|---------|---------|----------|
| Dollar-weighted (IRR) | Σ CF_t/(1+r)^t = 0 | Investor actual experience |
| Time-weighted | (1+r_TW) = ∏(1+r_t) | Manager skill |
| Sharpe Ratio | (r̄_P - r̄_f)/σ_P | Full portfolio |
| Treynor Ratio | (r̄_P - r̄_f)/β_P | Sub-portfolio |
| Jensen's Alpha | r̄_P - [r̄_f + β_P(r̄_M - r̄_f)] | CAPM benchmark |
| Information Ratio | α_P/σ(e_P) | Active sleeve |
| Morningstar MRAR | Harmonic mean utility | Manipulation-proof |
| M² | r_P* - r_M (σ_P* = σ_M) | Sharpe in return units |
| T² | T_P - (r_M - r_f) | Treynor in return units |
| Treynor-Mazuy | r_P-r_f = α+β(r_M-r_f)+γ(r_M-r_f)² | Timing (quadratic) |
| Henriksson-Merton | r_P-r_f = α+β(r_M-r_f)+γ·D·(r_M-r_f) | Timing (dummy) |

---

## 24.11 Key Terms (Thuật ngữ chính)

- **Dollar-weighted return / IRR** (Tỷ suất sinh lợi theo trọng số giá trị)
- **Time-weighted return** (Tỷ suất sinh lợi theo trọng số thời gian)
- **Sharpe Ratio** (Tỷ số Sharpe)
- **Treynor Ratio** (Thước đo Treynor)
- **Jensen's Alpha** (Alpha Jensen)
- **Information Ratio** (Tỷ số thông tin)
- **Morningstar MRAR** (Tỷ suất sinh lợi điều chỉnh rủi ro Morningstar)
- **M² Measure** (Phương pháp M² / Modigliani-squared)
- **Manipulation-Proof Performance Measure (MIPPM)** (Thước đo thành quả chống thao túng)
- **Market Timing** (Thời điểm thị trường)
- **Style Analysis** (Phân tích phong cách)
- **Attribution Analysis** (Phân tích quy kết)
- **Selection / Allocation / Interaction** (Lựa chọn / Phân bổ / Tương tác)
- **Survivorship Bias** (Thiên lệch sống sót)
- **Tracking Error** (Sai số theo dõi = σ(e))

---

## 24.12 Domain Mapping (Ánh xạ Domain)

| Knowledge Area | Target Domain(s) | Application |
|----------------|------------------|-------------|
| Return measurement (IRR vs TWR) | PFL, APA, CAS | Performance reporting, client statements |
| Sharpe / M² | PFL, ANL, APA | Full portfolio evaluation, fund selection |
| Treynor / T² | PFL, APA, FRM | Multi-manager, sub-portfolio evaluation |
| Jensen's Alpha (single/multi-factor) | ANL, SEC, CFN | Performance attribution, manager skill |
| Information Ratio / T-B | APA, ANL, PFL | Active management, core-satellite |
| Morningstar MRAR / MIPPM | ANL, FRM, APA | Regulatory reporting, manipulation resistance |
| Market timing models | ANL, APA | Manager evaluation, factor timing |
| Style analysis (Sharpe) | ANL, DAT, APA | Benchmark construction, style drift detection |
| BHB attribution | APA, ANL, CFN | Institutional performance reporting |
| Fixed income attribution | SEC, ANL, FRM | Bond portfolio analysis |
| Survivorship bias correction | ANL, DAT, FRM | Database construction, research validity |

---

## 24.13 Evidence Traceability

| Section | Source Location (BODIE_VN_utf8.txt) |
|---------|-------------------------------------|
| Return measurement (HPR, IRR, TWR) | Lines 64380-64456 (Page 957-959) |
| Dollar vs time-weighted example | Lines 64456-64470 (Page 960-961) |
| Risk-adjusted measures overview | Lines 64522-64743 (Page 961-963) |
| Five measures formulas | Lines 64695-64743 (Page 963-964) |
| M² measure | Lines 64785-64860 (Page 964-966) |
| Scenario-based measure selection | Lines 64885-65034 (Page 966-969) |
| Illustrative example (Tables 24.2-24.3) | Lines 65138-65227 (Page 970-971) |
| Performance manipulation | Lines 65235-65376 (Page 971-973) |
| Morningstar MRAR as MIPPM | Lines 65316-65376 (Page 973) |
| Market timing (Treynor-Mazuy, H-M) | Lines 65380+ (Page 974+) |
| Style analysis | Lines 65380+ (Page 974+) |
| Component attribution (BHB) | Lines 65380+ (Page 974+) |

---

## 24.14 Knowledge Items for Disposition Register

| KI ID | Concept | Target Domain | Disposition |
|-------|---------|---------------|-------------|
| KI-BR20-0001 | Dollar-weighted return (IRR/XIRR) for investor experience | PFL, APA, CAS | UPDATE PerformanceEngine, add DollarWeightedReturn service |
| KI-BR20-0002 | Time-weighted return (geometric mean) for manager skill | PFL, APA | UPDATE PerformanceEngine, add TimeWeightedReturn service |
| KI-BR20-0003 | Sharpe Ratio: (r̄-r_f)/σ — full portfolio measure | PFL, ANL, APA | UPDATE RiskAdjustedMeasure.Sharp, domain service |
| KI-BR20-0004 | Treynor Ratio: (r̄-r_f)/β — sub-portfolio measure | PFL, APA, FRM | UPDATE RiskAdjustedMeasure.Treynor, multi-manager context |
| KI-BR20-0005 | Jensen's Alpha: r̄ - [r_f + β(r_M-r_f)] — CAPM benchmark | ANL, SEC, CFN | UPDATE AlphaCalculation, single & multi-factor |
| KI-BR20-0006 | Information Ratio: α/σ(e) — active sleeve measure | APA, ANL, PFL | UPDATE ActiveManagementService, IR optimization |
| KI-BR20-0007 | Morningstar MRAR: harmonic mean utility (γ=2) | ANL, FRM, APA | NEW ManipulationProofMeasure.MRAR, γ parameter |
| KI-BR20-0008 | M²: risk-adjusted return in % units (match σ to market) | PFL, ANL, APA | NEW M2Measure service, Sharpe→return conversion |
| KI-BR20-0009 | T²: Treynor analog in return units | PFL, APA, FRM | NEW T2Measure service |
| KI-BR20-0010 | Scenario-based measure selection (3 scenarios) | PFL, APA, ANL | NEW PerformanceMeasureSelector service |
| KI-BR20-0011 | Performance manipulation via leverage timing | FRM, ANL, APA | NEW ManipulationDetection, leverage monitoring |
| KI-BR20-0012 | MIPPM requirements (4 criteria) | FRM, ANL | UPDATE ValidationRule.MIPPM |
| KI-BR20-0013 | Treynor-Mazuy quadratic timing model | ANL, APA | NEW TimingModel.TreynorMazuy, γ coefficient |
| KI-BR20-0014 | Henriksson-Merton dummy variable timing | ANL, APA | NEW TimingModel.HenrikssonMerton, up/down dummy |
| KI-BR20-0015 | Sharpe style analysis (constrained regression) | ANL, DAT, APA | NEW StyleAnalysis service, asset class indices |
| KI-BR20-0016 | BHB attribution (Allocation/Selection/Interaction) | APA, ANL, CFN | NEW AttributionEngine.BHB, component decomposition |
| KI-BR20-0017 | Fixed income attribution (Rate/Spread/Selection) | SEC, ANL, FRM | NEW AttributionEngine.FixedIncome |
| KI-BR20-0018 | Survivorship bias in peer groups & databases | ANL, DAT, FRM | UPDATE DataQuality.SurvivorshipBias, correction methods |
| KI-BR20-0019 | Tracking error σ(e) as active risk measure | APA, ANL, FRM | UPDATE ActiveRisk.TrackingError, IR denominator |