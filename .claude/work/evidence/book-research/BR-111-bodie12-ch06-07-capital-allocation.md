# BR-111 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch6–7: Capital Allocation & Optimal Risky Portfolios

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapters:** CHƯƠNG 6 "Phân bổ vốn cho các tài sản rủi ro" (book pp. 193–225) + CHƯƠNG 7 "Danh mục rủi ro, hiệu quả kỳ vọng với ghi lý St. Petersburg" (book pp. 226–250)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 235 -l 330 -layout`, book pp. 223–245 directly legible)
**Batch:** K2 — priority chapter for PFL, ANL
**Date:** 2026-11-25

---

## 1. Chapter 6 — Capital Allocation Line & Utility (book pp. 193–225)

### 1.1 Utility, Certainty Equivalent, Risk Aversion (book pp. 226–229 / §6 App) — VERIFIED
- **St. Petersburg paradox** (Bernoulli 1738): expected monetary value infinite, but willingness-to-pay finite → marginal utility of wealth decreases.
- **Log utility** U(W)=ln(W): certainty equivalent of equal-probability $50k/$150k gamble = **$86,681.87**; risk penalty Y = E(W) − W_CE = $100,000 − $86,681.87 = **$13,318.13** (book p. 229).
- Concave utility ⇒ risk-averse ⇒ reject fair gambles (book p. 228).
- **Mean-variance utility:** U = E(r) − ½·A·σ² (A = risk-aversion coefficient), book p. 224. Higher A ⇒ shallower indifference curve, requires larger E(r) per unit σ.

### 1.2 Capital Allocation Line (CAL) (book pp. 224–225) — VERIFIED
- Risky portfolio P combined with risk-free asset (weight y in P):
  - **E(r_C) = r_f + y·[E(r_P) − r_f]** (book p. 224, eq. after L95)
  - **σ_C = y·σ_P** (book p. 224)
  - **Slope (reward-to-variability / Sharpe) = [E(r_P) − r_f]/σ_P**, independent of y (book p. 224).
- **Optimal y for mean-variance investor:** y* = [E(r_P) − r_f] / (A·σ_P²) (book p. 225, worked A=3 → y=0.41; A=4 → y=0.31).
- **Borrowing vs lending rate** (r_fB > r_fL): CAL kinked at P; borrowing region uses r_fB, lending region uses r_fL (book p. 225). Cutoff A where y=1: A = [E(r_P)−r_f]/σ_P² (book p. 225, A=1.65 example).

### 1.3 Dominance & efficient portfolios (book p. 223–224) — VERIFIED
- All portfolios built from same P + r_f lie on one CAL ⇒ same reward/variability ratio; dominance by Sharpe.

---

## 2. Chapter 7 — Optimal Risky Portfolios (book pp. 226–250)

### 2.1 Diversification: systematic vs unsystematic risk (book pp. 236–238, Fig 7.1/7.2) — VERIFIED
- Portfolio SD decreases as #securities rises; firm-specific (unique/nonsystematic/diversifiable) risk → 0; **systematic (market/nondiversifiable) risk remains** (book p. 237).
- Empirical (Statman 1987, NYSE): single-stock avg SD 49.2%; portfolio SD falls to floor **19.2%** (book p. 238, Fig 7.2).
- Insurance principle: combining independent risks reduces aggregate risk (book p. 237).

### 2.2 Two-asset portfolio math (book pp. 238–239, eq. 7.1–7.5) — VERIFIED
- Weights w_D (bond), w_E (equity), w_D + w_E = 1 (book p. 238).
- **E(r_p) = w_D·E(r_D) + w_E·E(r_E)** (eq. 7.2, book p. 238).
- **σ_p² = w_D²σ_D² + w_E²σ_E² + 2·w_D·w_E·Cov(r_D,r_E)** (eq. 7.3/7.5, book p. 238–239).
- **Cov(r_D,r_E) = ρ_DE·σ_D·σ_E** (correlation form).
- Portfolio variance = weighted sum of all covariances (incl. self-cov = variance) (book p. 239).
- Worked example (Table 7.1/7.2, book p. 239): bond E(r)=8%, σ=12%; equity E(r)=13%, σ=20%; Cov=72; ρ=0.30.

### 2.3 Efficient frontier / diversification benefit (book pp. 240–245) — VERIFIED
- Diversification benefit rises as correlation ↓ (book p. 241, L831).
- Efficient frontier = set of portfolios with lowest σ for each E(r) (book p. 234, L674).
- CAL tangent to efficient frontier from r_f defines the **optimal risky portfolio (Capital Market Line when P = market)**.

---

## 3. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| UtilityFunction (log / mean-variance) | VO | PortfolioMgmt (ANL) | BR-111 §1.1, p.228 |
| CertaintyEquivalent | Metric (VO) | PortfolioMgmt (ANL) | BR-111 §1.1, p.229 |
| RiskAversionCoefficient (A) | Parameter (VO) | PortfolioMgmt (ANL/PFL) | BR-111 §1.2, p.224 |
| CapitalAllocationLine (CAL) | Model | PortfolioMgmt (PFL) | BR-111 §1.2, p.224 |
| RewardToVariabilityRatio (Sharpe) | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-111 §1.2, p.224 |
| OptimalCompletePortfolio (y*) | Entity/VO | PortfolioMgmt (PFL) | BR-111 §1.2, p.225 |
| SystematicRisk / MarketRisk | Risk concept | PortfolioMgmt (ANL), TSX | BR-111 §2.1, p.237 |
| UnsystematicRisk / Diversifiable | Risk concept | PortfolioMgmt (ANL) | BR-111 §2.1, p.237 |
| TwoAssetPortfolioVariance | Formula (domain service) | PortfolioMgmt (ANL) | BR-111 §2.2, eq.7.3 |
| Covariance / Correlation (ρ) | VO | PortfolioMgmt (ANL), FRM | BR-111 §2.2, p.239 |
| EfficientFrontier | Model | PortfolioMgmt (PFL/ANL) | BR-111 §2.3, p.234 |
| OptimalRiskyPortfolio (CML tangent) | Entity/VO | PortfolioMgmt (PFL) | BR-111 §2.3, p.245 |

---

## 4. Cross-Check

- CAL/Sharpe CONSISTENT with BR-110 (Sharpe) and BR-02-elton9 (Treynor/Sharpe).
- Two-asset variance CONSISTENT with BR-02-benninga-ch08 (2-asset portfolio) and ch10 (var-cov matrix).
- Systematic/unsystematic split CONSISTENT with Elton 9th index models (BR-99) and CAPM beta (BR-102).
- Utility/CE CONSISTENT with Elton 9th Ch7–9 utility & portfolio selection (BR-99).

---

## 5. Quality Gate
- [x] TXT extract readable (book pp.223–245 legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM/TSX)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 6. Notes / Limitations
- Vietnamese OCR noisy; all formulas cross-checked against standard definitions + legible equation numbers (7.1–7.5). Numeric examples (y*, CE, Statman 49.2%→19.2%) legible in source.
- VN 10th ed. chapter numbering matches EN 10th ed. (Ch6 Capital Allocation, Ch7 Optimal Risky Portfolios).