# BR-115 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch18: Equity Valuation

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 18 "Các mô hình định giá cổ phần" (Equity Valuation) — book pp. 680–715
**Evidence state:** VERIFIED (extracted via `pdftotext -f 690 -l 760 -layout`, book pp. 685–690 directly legible)
**Batch:** K2 — priority for SEC, PFL (equity valuation)
**Date:** 2026-11-25
**NOTE:** In the VN 10th ed., Equity Valuation is **Ch18** (not Ch16 as the EN 12th numbering). Recorded under actual chapter.

---

## 1. Dividend Discount Model (DDM) (book §18, pp. 685–686, eq 18.3) — VERIFIED
- **Stock price = PV of all expected future dividends to perpetuity** (eq 18.3): V0 = Σ D_t/(1+k)^t.
- DDM focuses on dividends; capital gains reflect future dividends at sale horizon (book p. 685).
- Multi-period DDM practical only with simplifying growth assumptions (book p. 686).

## 2. Constant-Growth DDM / Gordon Model (book p. 686, eq 18.4) — VERIFIED
- **Gordon growth model:** **V0 = D1/(k−g)**, where D1 = D0·(1+g), g = constant dividend growth (eq 18.4).
- Special case g=0: V0 = D1/k (perpetuity) (book p. 686).
- Worked examples:
  - Steady State: D0=$3.81, g=5%, k=12% → V0 = $4.00/(0.12−0.05) = **$57.14** (book p. 686).
  - High Flyer: D0=$3, g=8%, β=1.0, r_f=6%, market premium 8% → k=14% → V0 = $3.24/(0.14−0.08) = **$54** (book p. 687).
  - Blue chip: D=$2, g=0, k=8% → V0 = $2/0.08 = **$25** (book p. 687).

## 3. Growth, Plowback & ROE (book pp. 688–689) — VERIFIED
- **Sustainable growth g = ROE × b** (plowback ratio b), book p. 689.
- ROE > k ⇒ growth creates value (PVGO>0); ROE = k ⇒ PVGO=0 (Cash Cow, book p. 690); ROE < k ⇒ PVGO<0 (destroys value).
- Example: ROE 15%, b=0.60 → g=9% (book p. 688); Cash Cow ROE 12.5%, b=0.60 → g=7.5% (book p. 689).

## 4. Present Value of Growth Opportunities (PVGO) (book pp. 689–690, eq 18.6) — VERIFIED
- **P0 = E1/k + PVGO** (eq 18.6): price = no-growth value + PV of future investment NPVs.
- PVGO = P0 − E1/k; negative PVGO = value destruction from negative-NPV investments (book p. 690).
- Cash Cow PVGO = 0 (ROE=k) (book p. 690).

## 5. P/E Ratio (book pp. 690–691, eq 18.7) — VERIFIED
- **P0/E1 = 1/k + PVGO/(E1/k)** (eq 18.7): P/E decomposes into no-growth multiple 1/k plus PVGO contribution.
- When PVGO=0, P0 = E1/k; high PVGO ⇒ high P/E (growth stocks) (book p. 691).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| DividendDiscountModel (DDM) | Model | Equity (SEC/PFL) | BR-115 §1, eq18.3 |
| GordonGrowthModel (V0=D1/(k−g)) | Formula (domain service) | Equity (SEC/PFL) | BR-115 §2, eq18.4 |
| DividendGrowthRate (g) | Parameter (VO) | Equity (SEC) | BR-115 §2, p.686 |
| PlowbackRatio (b) / ROE | VO | Equity (SEC) | BR-115 §3, p.689 |
| SustainableGrowth (g=ROE×b) | Formula | Equity (SEC) | BR-115 §3, p.689 |
| PVGO | Metric (VO) | Equity (SEC/PFL) | BR-115 §4, eq18.6 |
| PERatio (P/E) | Metric (VO) | Equity (SEC/PFL) | BR-115 §5, eq18.7 |
| IntrinsicValue (V0) | VO | Equity (SEC/PFL) | BR-115 §1–2, p.686 |

---

## 7. Cross-Check
- DDM/Gordon CONSISTENT with Damodaran equity-valuation extraction and Benninga DCF.
- g=ROE×b CONSISTENT with Ross cfinv5 sustainable growth (BR-50).
- P/E & PVGO CONSISTENT with Elton 9th Ch18–19 valuation (BR-104).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.685–691 legible)
- [x] Concepts mapped to bounded context + screen (SEC/PFL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; eq 18.4 (Gordon) and worked values ($57.14, $54, $25) legible at book pp.686–687. PVGO/P-E eq 18.6/18.7 legible.
- VN 10th ed. Ch18 = Equity Valuation (EN 12th has it as Ch18 too; coverage doc had Ch16 placeholder — corrected to Ch18).
- FCF/residual-income models not in this extract range (separate section/chapter); recorded as gap.