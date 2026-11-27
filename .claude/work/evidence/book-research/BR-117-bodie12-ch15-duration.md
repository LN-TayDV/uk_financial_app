# BR-117 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch15: The Term Structure & Bond Portfolio Management (Duration)

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 15 "Cấu trúc kỳ hạn & quản lý danh mục trái phiếu" (book pp. 600–635)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 575 -l 690 -layout`, book pp. 600–629 directly legible)
**Batch:** K2 — priority for FRM, SEC (fixed income)
**Date:** 2026-11-25

---

## 1. Macaulay Duration (book p. 628, eq at L1041) — VERIFIED
- **Macaulay's duration D = Σ_{t=1}^{n} t · w_t**, where w_t = PV(CF_t)/Price (weight = PV of each payment / price) (book p. 628).
- Definition: weighted-average time to each payment, weights = PV of payment (book p. 628).
- **Modified duration = D/(1+y)** (book p. 629, problem ref L1639); measures % price sensitivity.
- **%ΔPrice ≈ −D · %Δ(1+y)** (book p. 628): duration is direct measure of price sensitivity to yield.

## 2. Duration Properties (book pp. 628–629) — VERIFIED
- Zero-coupon bond duration = maturity (book p. 629).
- Perpetuity duration = (1+y)/y (book p. 629, L405).
- Portfolio duration = weighted average of component durations (weights = investment amounts) (book p. 629).
- Longer-maturity bonds generally more sensitive to rate changes (book p. 628).

## 3. Convexity (book p. 628) — VERIFIED
- Convexity = curvature of price-yield curve; accounting for convexity improves duration estimate accuracy for large rate changes (book p. 628).

## 4. Immunization & Dedication (book pp. 628–629) — VERIFIED
- **Immunization**: match asset duration to liability duration → net worth immunized against parallel yield shifts (book p. 628–629).
- Requires periodic rebalancing; relies on flat/parallel yield-curve shifts (book p. 629).
- **Dedication / cash-flow matching**: match portfolio cash flows to obligations; no rebalancing needed (book p. 629).
- **Effective duration**: for bonds with embedded options (callable), where cash flows change with rates (book p. 628).

## 5. Active Bond Management / Swaps (book p. 629) — VERIFIED (taxonomy)
- Rate anticipation, intermarket spread swap, substitution swap, pure yield pickup swap, tax swap (book p. 629).
- **Horizon analysis**: forecast yield curve at horizon, compute total expected return (book p. 629).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| MacaulayDuration (D=Σt·w_t) | Formula (domain service) | FixedIncome (FRM) | BR-117 §1, p.628 |
| ModifiedDuration (D/(1+y)) | Formula | FixedIncome (FRM) | BR-117 §1, p.629 |
| EffectiveDuration | Metric (VO) | FixedIncome (FRM) | BR-117 §4, p.628 |
| Convexity | Risk metric (VO) | FixedIncome (FRM) | BR-117 §3, p.628 |
| Immunization | Strategy | FixedIncome (FRM) | BR-117 §4, p.628 |
| Dedication / CashFlowMatching | Strategy | FixedIncome (FRM) | BR-117 §4, p.629 |
| PortfolioDuration (weighted avg) | Formula | FixedIncome (FRM) | BR-117 §2, p.629 |
| SwapTaxonomy (rate anticipation etc.) | Classification | FixedIncome (SEC) | BR-117 §5, p.629 |
| HorizonAnalysis | Model | FixedIncome (FRM) | BR-117 §5, p.629 |

---

## 7. Cross-Check
- Duration/convexity CONSISTENT with BR-114 (Ch14 convexity) and BR-105 (Elton bond portfolio Ch22).
- Immunization CONSISTENT with FRM fixed-income risk management; Damodaran duration extraction.
- Modified duration D/(1+y) standard; verified against L1639 problem statement.

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.600–629 legible)
- [x] Concepts mapped to bounded context + screen (FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; Macaulay D=Σt·w_t (L1041), modified D/(1+y) (L1639), perpetuity (1+y)/y (L405) legible.
- VN 10th ed. Ch15 = Term Structure & Bond Portfolio Management (matches EN 10th ed.).