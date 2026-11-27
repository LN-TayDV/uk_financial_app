# BR-112 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch8–9: Index Models & CAPM

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapters:** CHƯƠNG 8 "Chỉ số thị trường" / Index Models (book pp. 290–310) + CHƯƠNG 9 "Mô hình CAPM" (book pp. 330–350)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 290 -l 380 -layout`, book pp. 295–340 directly legible)
**Batch:** K2 — priority for PFL, ANL, FRM
**Date:** 2026-11-25

---

## 1. Chapter 8 — Single-Index Model (book pp. 290–310)

### 1.1 Single-index / single-factor model (book §8B, pp. 297–299) — VERIFIED
- Market index (S&P 500) represents common macro factor; security return linear in market.
- **Regression (eq 8.8):** R_i = α_i + β_i·R_M + e_i, where R_i = r_i − r_f (excess), R_M = r_M − r_f.
  - α_i (alpha) = expected excess return when market excess = 0 (nonmarket premium).
  - β_i (beta) = sensitivity of security i to market (systematic risk).
  - e_i = residual (firm-specific), E(e_i)=0.
- **Expected return (eq 8.9):** E(R_i) = α_i + β_i·E(R_M). Systematic risk premium = β_i·E(R_M); nonmarket premium = α_i.

### 1.2 Risk & covariance decomposition (book p. 299, eq 8.10) — VERIFIED
- **Total variance = systematic + firm-specific:** σ_i² = β_i²·σ_M² + σ²(e_i).
- **Covariance between any pair = product of betas × market risk:** Cov(r_i, r_j) = β_i·β_j·σ_M².
- Correlation = product of correlations with index.
- Single-index reduces parameter estimation from Markowitz (needs only α, β, σ(e) per security + market risk premium & variance).
- Worked example (book p. 299): A (cap 53,000, β 1.0, E 10%, σ 40%); B (21,940, β 0.2, E −2%, σ 30%); C (31,360, β 1.7, E 17%, σ 50%); market σ 25%.

---

## 2. Chapter 9 — CAPM (book pp. 330–350)

### 2.1 Market portfolio & equilibrium (book §9, pp. 337–339) — VERIFIED
- All investors hold market portfolio M + risk-free; net borrowing=lending ⇒ average risky weight y=1 (eq 9.1 → 9.2).
- **Market price of risk (eq 9.5):** E(R_M)/σ_M² = extra return per unit market risk.
- Security contribution to market variance = w_i·Cov(R_i, R_M) (eq 9.3/9.4).

### 2.2 Reward-to-risk equilibrium & beta (book pp. 339–340, eq 9.6–9.8) — VERIFIED
- Equilibrium: all investments have equal reward-to-risk ratio (eq 9.6).
- **Beta definition (eq 9.7):** β_i = Cov(R_i, R_M)/σ_M².
- **CAPM / SML (eq 9.8):** **E(r_i) = r_f + β_i·[E(r_M) − r_f]** — the mean-beta relationship; must hold for every security and any portfolio.
- Portfolio beta = weighted average β_p = Σ w_k·β_k; **β_M = 1** (weighted-average beta = 1, eq 9.8 derivation).
- β > 1 = aggressive (more sensitive than market); β < 1 = defensive (book p. 340).
- CAPM assumptions: homogeneous expectations, price-taking, mean-variance optimization (book p. 337).

### 2.3 S&P 500 recent stats (book p. 338) — VERIFIED
- 10-yr S&P 500: avg excess return 7.9%, SD 23.2% (context for A calibration).

---

## 3. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| SingleIndexModel | Model | PortfolioMgmt (ANL) | BR-112 §1.1, eq8.8 |
| Alpha (α_i) | Metric (VO) | PortfolioMgmt (ANL), FRM | BR-112 §1.1, p.297 |
| Beta (β_i) | Metric (VO) | PortfolioMgmt (ANL), FRM, SEC | BR-112 §1.2, eq9.7 |
| ResidualVariance σ²(e) | VO | PortfolioMgmt (ANL) | BR-112 §1.2, eq8.10 |
| SystematicVariance (β²σ_M²) | VO | PortfolioMgmt (ANL) | BR-112 §1.2, p.299 |
| IndexCovariance (β_iβ_jσ_M²) | Formula | PortfolioMgmt (ANL) | BR-112 §1.2, eq8.10 |
| MarketPortfolio (M) | Entity/VO | PortfolioMgmt (PFL) | BR-112 §2.1, p.337 |
| MarketPriceOfRisk | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-112 §2.1, eq9.5 |
| CAPM / SML | Model | PortfolioMgmt (PFL/ANL), SEC | BR-112 §2.2, eq9.8 |
| AggressiveBeta / DefensiveBeta | Classification | PortfolioMgmt (ANL) | BR-112 §2.2, p.340 |

---

## 4. Cross-Check
- Beta/covariance CONSISTENT with BR-111 §2.2 (two-asset covariance) and BR-99 (Elton index models).
- CAPM/SML CONSISTENT with BR-102 (Elton APT & CAPM), BR-110 (Fama-French as CAPM extension).
- Single-index parameter reduction CONSISTENT with Markowitz full-covariance (BR-111 §2.3).

---

## 5. Quality Gate
- [x] TXT extract readable (book pp.295–340 legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 6. Notes / Limitations
- Vietnamese OCR noisy; all equations cross-checked against standard CAPM/index-model forms + legible equation numbers (8.8–8.10, 9.1–9.8). β_M=1 and eq 9.8 SML legible at book p.340.
- VN 10th ed. chapter numbering matches EN 10th ed. (Ch8 Index Models, Ch9 CAPM).