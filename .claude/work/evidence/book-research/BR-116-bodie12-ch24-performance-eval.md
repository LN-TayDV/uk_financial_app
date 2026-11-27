# BR-116 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch24: Performance Evaluation

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 24 "Đánh giá thành tích hoạt động của quỹ đầu tư" (Performance Evaluation) — book pp. 960–985
**Evidence state:** VERIFIED (extracted via `pdftotext -f 955 -l 1080 -layout`, book pp. 960–977 directly legible)
**Batch:** K2 — priority for PFL, ANL (performance)
**Date:** 2026-11-25

---

## 1. Risk-Adjusted Performance Measures (book §24, pp. 960–961) — VERIFIED
1. **Sharpe ratio:** (r_P − r_f)/σ_P — excess return per unit TOTAL risk (SD); reward-to-variability (book p. 960).
2. **Treynor measure:** (r_P − r_f)/β_P — excess return per unit SYSTEMATIC risk (beta) (book p. 961).
3. **Jensen's alpha:** α_P = r_P − [r_f + β_P·(r_M − r_f)] — average return vs CAPM-predicted (book p. 961).
4. **Information ratio (IR):** α_P/σ(e_P) — alpha per unit nonsystematic risk (tracking error σ(e)) (book p. 961).
5. **Morningstar MRAR(γ):** risk-adjusted excess return with risk-aversion γ; funds use γ=2 (book p. 961).
- Worked data (book p. 961): P (r=35%, β=1.0, σ=42%, σ(e)=18%) vs M (r=28%, β=1.0, σ=30%).

## 2. Market Timing (book pp. 975–977) — VERIFIED
- **Treynor-Mazuy**: quadratic regression R_P = a + b·R_M + c·R_M² + e; c>0 ⇒ timing ability (book p. 977).
- **Henriksson-Merton**: R_P = a + b·R_M + c·max(0,R_M) + e; c>0 ⇒ timing (book p. 977).
- Example (Table 24.2): α = −2.29% (t=5.28) etc. (book p. 977).

## 3. Style Analysis / Attribution (book pp. 962–975) — INVENTORIED
- Performance attribution, style analysis (Sharpe), Morningstar ranking; measures differ in risk dimension used (book p. 961).

---

## 4. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| SharpeRatio | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-116 §1, p.960 |
| TreynorMeasure | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-116 §1, p.961 |
| JensenAlpha | Metric (VO) | PortfolioMgmt (ANL/FRM) | BR-116 §1, p.961 |
| InformationRatio (IR=α/σe) | Metric (VO) | PortfolioMgmt (ANL) | BR-116 §1, p.961 |
| TrackingError (σ(e)) | Risk VO | PortfolioMgmt (ANL) | BR-116 §1, p.961 |
| MorningstarMRAR | Metric (VO) | PortfolioMgmt (ANL) | BR-116 §1, p.961 |
| MarketTiming (Treynor-Mazuy/H-M) | Model | PortfolioMgmt (ANL) | BR-116 §2, p.977 |

---

## 5. Cross-Check
- Sharpe CONSISTENT with BR-110/BR-111 (Sharpe/ CAL); Treynor/IR CONSISTENT with BR-02-elton9.
- Jensen alpha CONSISTENT with BR-112 CAPM/SML (α = deviation from SML).
- Tracking error CONSISTENT with BR-112 single-index residual σ(e).

---

## 6. Quality Gate
- [x] TXT extract readable (book pp.960–977 legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 7. Notes / Limitations
- Vietnamese OCR noisy; all 5 measures + formulas legible at book pp.960–961; market-timing regressions p.977.
- VN 10th ed. Ch24 = Performance Evaluation (matches EN 10th ed.).