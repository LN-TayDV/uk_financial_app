# BR-113 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch10: Arbitrage Pricing Theory (APT) & Multifactor Models

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 10 "Lý thuyết kinh doanh chênh lệch giá và mô hình đa nhân tố của tỷ suất sinh lợi rủi ro" (book pp. 371–400)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 355 -l 420 -layout`, book pp. 365–382 directly legible)
**Batch:** K2 — priority for PFL, ANL, FRM
**Date:** 2026-11-25

---

## 1. Arbitrage & No-Arbitrage Condition (book pp. 371–372) — VERIFIED
- **Arbitrage**: riskless, zero-net-investment profit from mispricing (buy underpriced, sell overpriced offsetting securities).
- **No-arbitrage condition**: market prices eliminate arbitrage opportunities; APT derives return-risk relation from this condition (book p. 371–372).
- APT generalizes CAPM: with only market factor, APT reduces to CAPM relation; with multiple systematic factors, APT gives multifactor SML (book p. 372).

## 2. Factor Models (book pp. 372–375, eq 10.1–10.3) — VERIFIED
- **Single-factor model (eq 10.1):** R_i = E(R_i) + β_i·F + e_i, where F = deviation of macro factor from expected value (E(F)=0), e_i = firm-specific (uncorrelated, E(e_i)=0).
  - Example: F = GDP surprise; expected GDP +4%, β_i=1.2; if GDP +3% (F=−1%) → return 1.2% below expected (book p. 373).
- **Multifactor model (eq 10.2):** R_i = E(R_i) + β_i,GDP·F_GDP + β_i,IR·F_IR + e_i (+ inflation, etc.).
- **Well-diversified portfolio (eq 10.3):** R_P = a_P + β_P·F + e_P, with e_P≈0 (residual diversified away); β_P = Σ w_i·β_i.

## 3. APT Equilibrium & Pricing (book pp. 380–382, eq 10.4–10.9) — VERIFIED
- Well-diversified single-factor: R_P = a_P + β_P·R_M (eq 10.4); E(R_P) = a_P + β_P·E(R_M) (eq 10.5).
- **Zero-beta portfolio Z** from P & M: w_P = 1/(1−β_P), w_M = −β_P/(1−β_P) (eq 10.6); α_Z = w_P·α_P (eq 10.7).
- **Arbitrage return (eq 10.8):** E(R_Z) = α_P/(1−β_P) → zero-net-investment arbitrage portfolio yields riskless profit if α_P≠0.
- **No-arbitrage APT pricing (eq 10.9):** for any well-diversified P, **E(R_P) = β_P·E(R_M)** ⇒ α_P=0; expected excess return = beta × factor risk premium. Reduces to CAPM SML under no-arbitrage (book p. 382).
- Multifactor generalization: E(R_i) = R_f + Σ_k β_ik·λ_k (factor risk premiums λ_k); each systematic factor adds one SML dimension (multifactor SML, eq 9.14 context).
- APT vs CAPM: APT needs fewer assumptions (no homogeneous expectations/quadratic utility), only no-arbitrage + well-diversified (book p. 382).

---

## 4. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| ArbitragePortfolio (zero-net-investment) | VO | PortfolioMgmt (ANL) | BR-113 §1/§3, p.381 |
| NoArbitrageCondition | Domain rule | PortfolioMgmt (ANL/FRM) | BR-113 §1, p.372 |
| FactorModel (single/multifactor) | Model | PortfolioMgmt (ANL) | BR-113 §2, eq10.1/10.2 |
| FactorBeta (β_ik) | Metric (VO) | PortfolioMgmt (ANL), FRM | BR-113 §2, eq10.2 |
| FactorRiskPremium (λ_k) | Metric (VO) | PortfolioMgmt (ANL/FRM) | BR-113 §3, p.382 |
| WellDiversifiedPortfolio | VO | PortfolioMgmt (ANL) | BR-113 §2, eq10.3 |
| ZeroBetaPortfolio (Z) | VO | PortfolioMgmt (ANL) | BR-113 §3, eq10.6 |
| APT (Arbitrage Pricing Theory) | Model | PortfolioMgmt (ANL), SEC | BR-113 §3, eq10.9 |
| MultifactorSML | Model | PortfolioMgmt (PFL/ANL) | BR-113 §3, p.382 |

---

## 5. Cross-Check
- APT/CAPM equivalence CONSISTENT with BR-112 (CAPM/SML eq9.8) and BR-102 (Elton APT Ch16).
- Single-factor eq10.1 CONSISTENT with BR-112 single-index eq8.8.
- Factor betas CONSISTENT with BR-110 Fama-French (size/B/M as factors).

---

## 6. Quality Gate
- [x] TXT extract readable (book pp.365–382 legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 7. Notes / Limitations
- Vietnamese OCR noisy; equations cross-checked against standard APT forms + legible eq numbers (10.1–10.9). APT pricing eq10.9 (E(R_P)=β_P·E(R_M)) legible at book p.382.
- VN 10th ed. chapter numbering matches EN 10th ed. (Ch10 APT).