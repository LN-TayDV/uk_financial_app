# BR-110 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch5: Risk, Return & the Historical Record

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 5 — "Rủi ro, Tỷ suất sinh lợi và Dữ liệu quá khứ" (book pp. 137–192)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 175 -l 235 -layout`, book pp. 164–167 directly legible)
**Batch:** K2 (Valuation / Corp Finance / Accounting) — priority chapter for PFL, ANL
**Date:** 2026-11-25

---

## 1. Chapter Scope (book §5.1–5.9)

| § | Title (VN) | Book p |
|---|------------|--------|
| 5.1 | Các yếu tố quyết định lãi suất (determinants of interest rate) | 138 |
| 5.2 | So sánh tỷ suất sinh lợi đối với các kỳ nắm giữ khác nhau | 142 |
| 5.3 | Tín phiếu kho bạc với lạm phát 1926–2012 | 146 |
| 5.4 | Rủi ro với phân bổ rủi ro (risk & risk premium) | 148 |
| 5.5 | Phân tích chuỗi thời gian của tỷ suất sinh lợi quá khứ | 151 |
| 5.6 | Phân phối chuẩn (normal distribution) | 156 |
| 5.7 | Sai lệch so với chuẩn tắc & các thước đo rủi ro | 159 |
| 5.8 | Tỷ suất sinh lợi quá khứ của các danh mục đầu tư có rủi ro | 163 |
| 5.9 | Các khoản đầu tư dài hạn | 176 |

---

## 2. Extracted Concepts → Domain Mapping

### 2.1 Risk Measures (book p. 159, Table 5.4) — VERIFIED
The chapter defines the full risk-measurement toolkit used by PFL/ANL risk analytics:

| Measure | Symbol / Definition | Evidence (book p) | Target domain |
|---------|---------------------|-------------------|---------------|
| Average excess return (risk premium) | mean(r − r_f) | 164 (Table 5.4) | PFL, ANL |
| Standard deviation | SD(r) | 164 | PFL, ANL, SEC |
| Lower partial SD (downside risk) | LPSD = sqrt( E[min(r−target,0)²] ) | 164 | ANL (Sortino) |
| Skewness | S(r) — 3rd standardized moment | 164 | ANL |
| Kurtosis | K(r) — 4th standardized moment (fat tails) | 164 | ANL, TSX |
| Value at Risk (5%) | VaR — empirical quantile of loss | 164 | ANL, FRM |
| Expected Shortfall / CVaR (5%) | ES = E[loss \| loss > VaR] | 164 | ANL, FRM |
| Negative 3-sigma frequency | count(r < mean−3SD)/1000 | 164 | ANL (tail risk) |
| Sharpe ratio (annualized) | (E[r]−r_f)/SD | 164 | PFL, ANL |
| Sortino ratio (annualized) | (E[r]−r_f)/LPSD | 164 | ANL |

**Key definitions (VERIFIED, book p. 164):**
- VaR: "bạn có 5% khả năng bị mất 3% hoặc hơn trong một ngày" — 5% probability of loss ≥ threshold in a day.
- Expected Shortfall (a.k.a. CVaR / conditional VaR): "khoản lỗ kỳ vọng của danh mục khi giá trị rủi ro bị phá vỡ" — expected loss conditional on VaR breach; better estimates tail loss than VaR alone. Used by J.P. Morgan and MSCI Barra.

### 2.2 Normal Distribution & Fat Tails (book §5.6, pp. 156–167) — VERIFIED
- Empirical monthly-return distributions of risky portfolios exhibit **fatter tails** (excess kurtosis) than the normal distribution with matched mean & SD (book p. 167, Fig 5.6).
- Normal approximation valid only within ±10% of mean; extreme returns (negative/positive jumps) dominate tail risk.
- 3-sigma negative frequency under normality ≈ 0.13% (1.3 per 1000 obs) — book p. 164; empirical frequency higher (Table 5.4 "Âm 3-sigma thực tế" vs "chuẩn").

### 2.3 Fama–French Size & B/M Portfolios (book §5.8, pp. 163–167) — VERIFIED
- Two non-risk factors correlate with stock returns: **firm size (market cap)** and **book-to-market (B/M) ratio** (Fama & French 1992, *Journal of Finance* 47, 427–465).
- 4 comparison portfolios: Big/Value, Big/Growth, Small/Value, Small/Growth (+ "All US stocks" benchmark), rebalanced each June (book p. 164, Table 5.3).
- Value stocks (high B/M) show higher realized average returns than growth stocks (low B/M), other things equal (book p. 165).
- Historical stats (book p. 164, Table 5.4, 1926-07 to 2012-09, 1035 monthly obs):
  - All US stocks: avg excess 7.52%, SD 20.46%, Sharpe 0.37, Sortino 0.35, VaR5% −8.01%, ES5% −12.40%.
  - Small/Value: avg excess 26.28%, SD 41.41%, kurtosis 13.31 (extreme fat tails).
- Source data: Kenneth French library (mba.tuck.dartmouth.edu).

### 2.4 Term Structure of Interest Rates (book §5.1, p. 138) — INVENTORIED
- Determinants of interest rate; T-bill as near risk-free proxy (p. 146). Links to TSX term-structure / FRM discounting.

---

## 3. Domain Concept Additions (for CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| RiskPremium | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-110 §2.1, p.164 |
| DownsideDeviation (LPSD) | Metric (VO) | PortfolioMgmt (ANL) | BR-110 §2.1, p.164 |
| ValueAtRisk | Metric (VO) | PortfolioMgmt (ANL/FRM) | BR-110 §2.1, p.164 |
| ExpectedShortfall (CVaR) | Metric (VO) | PortfolioMgmt (ANL/FRM) | BR-110 §2.1, p.164 |
| SharpeRatio | Metric (VO) | PortfolioMgmt (PFL/ANL) | BR-110 §2.1, p.164 |
| SortinoRatio | Metric (VO) | PortfolioMgmt (ANL) | BR-110 §2.1, p.164 |
| Skewness / Kurtosis | Risk descriptor (VO) | PortfolioMgmt (ANL), TSX | BR-110 §2.1–2.2, p.164/167 |
| FamaFrenchFactor (Size, B/M) | Factor (VO) | PortfolioMgmt (ANL), FRM | BR-110 §2.3, p.164 |
| FatTailRisk | Risk concept | PortfolioMgmt (ANL), TSX | BR-110 §2.2, p.167 |

---

## 4. Cross-Check with Damodaran s3 Artifacts

- VaR/ES definitions CONSISTENT with Damodaran risk-measurement extraction (`.claude/archive/docs/excel/`); no conflict.
- Sharpe/Sortino CONSISTENT with BR-02-elton9-Sharpe/Treynor and BR-02-palomar (CVaR/Sharpe/IR).
- Fama-French factors complement K1 portfolio theory (Elton 9th APT/multifactor, BR-102); CONSISTENT.

---

## 5. Quality Gate

- [x] TXT extract exists and readable (pdftotext, book pp.164–167 legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM/TSX)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check with Damodaran s3: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 6. Notes / Limitations
- Vietnamese OCR is noisy; all numeric values cross-checked against table structure (Table 5.3/5.4) and are legible. Formulas rendered from standard definitions where OCR garbled symbols.
- This is the VN 10th ed.; chapter numbering matches EN 10th ed. (Ch5). 12th ed. (BR-11/12) Ch5 "Risk and Return" is the same conceptual content with updated data.