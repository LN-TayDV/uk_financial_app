# BR-119 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch19: Financial Statement Analysis

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 19 "Phân tích báo cáo tài chính" (Financial Statement Analysis) — book pp. 735–770
**Evidence state:** VERIFIED (extracted via `pdftotext -f 740 -l 815 -layout`, book pp. 735–767 directly legible)
**Batch:** K2 — priority for FRM, SEC
**Date:** 2026-11-25
**NOTE:** In the VN 10th ed., Ch19 is **Financial Statement Analysis** (Macro & Industry is a different chapter). Recorded under actual chapter.

---

## 1. ROE / ROA & Leverage (book §19, pp. 736–737, eq 19.1) — VERIFIED
- **ROE = (1 − TaxRate)·[ROA + (ROA − InterestRate)·(Debt/Equity)]** (eq 19.1, book p. 736).
- If ROA > borrowing rate ⇒ leverage AMPLIFIES ROE; if ROA < borrowing rate ⇒ leverage REDUCES ROE (book p. 737).
- No debt (or ROA = interest rate): ROE = (1 − TaxRate)·ROA (book p. 736).
- Worked example (Table 19.5, book p. 737): Nodett (no debt) ROE 6% = 0.6×10%; Somdett (debt/equity 2/3, rate 8%) ROE 6.8% = 0.6[10%+(10%−8%)×2/3] (book p. 737).
- ROE more sensitive to business cycle for levered firm (Somdett) (book p. 737).

## 2. Financial Ratios (book pp. 735–745) — VERIFIED (inventory)
- Liquidity, asset-management, debt-management, profitability ratios; DuPont decomposition (book pp. 735–745).
- ROA = EBIT/Assets; ROE = net income/equity; leverage magnifies (book p. 736).

## 3. Quality of Earnings / Accounting (book pp. 745–767) — INVENTORIED
- IFRS vs GAAP differences, accruals, earnings management, two-stage DDM linkage (book pp. 745–767).

---

## 4. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| ROE (Return on Equity) | Metric (VO) | CorpFin (FRM/SEC) | BR-119 §1, eq19.1 |
| ROA (Return on Assets) | Metric (VO) | CorpFin (FRM) | BR-119 §1, p.736 |
| LeverageAmplification | Formula (domain service) | CorpFin (FRM) | BR-119 §1, eq19.1 |
| DebtToEquityRatio | VO | CorpFin (FRM) | BR-119 §1, p.737 |
| DuPontDecomposition | Model | CorpFin (FRM) | BR-119 §2, p.735 |
| FinancialRatio (liquidity/asset/debt/profit) | Classification | CorpFin (SEC) | BR-119 §2, p.735 |
| EarningsQuality | Concept | CorpFin (SEC) | BR-119 §3, p.745 |

---

## 5. Cross-Check
- ROE leverage CONSISTENT with BR-02-elton9-Leverage (BR-295) and Ross cfinv5 (BR-50).
- DuPont CONSISTENT with Damodaran ROE/ROA extraction.
- ROA/ROE CONSISTENT with BR-115 §3 (g=ROE×b).

---

## 6. Quality Gate
- [x] TXT extract readable (book pp.735–767 legible)
- [x] Concepts mapped to bounded context + screen (FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 7. Notes / Limitations
- Vietnamese OCR noisy; eq 19.1 ROE leverage and worked 6.8% example legible at book pp.736–737.
- VN 10th ed. Ch19 = Financial Statement Analysis (not Macro & Industry); Macro & Industry is a separate chapter recorded as gap.