# BR-114 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch14: Bond Prices & Yields

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 14 "Giá và lợi suất trái phiếu" (book pp. 515–545)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 490 -l 620 -layout`, book pp. 517–541 directly legible)
**Batch:** K2 — priority for FRM, SEC, PFL (fixed income)
**Date:** 2026-11-25

---

## 1. Bond Pricing (book §14, pp. 524–526, eq 14.3) — VERIFIED
- **Bond price = PV(coupons) + PV(face value):**
  - **Price = Σ_{t=1}^{n} C/(1+y)^t + F/(1+y)^n** (eq 14.3, book p. 525).
  - Worked example: 8% coupon, 30-yr, F=$1,000, semiannual $40 × 60 periods; at y=8% (4%/period) → price = $1,000 (par). At y=10% (5%/period) → **$810.71** = $757.17 (annuity) + $553.54 (PV face) (book p. 525).
- Financial-calculator inputs: n (periods), i (rate/period), PV, FV (face), PMT (coupon) (book p. 525–526).
- **Inverse price-yield relation:** price falls as market yield rises (book p. 525).

## 2. Premium / Discount Bonds (book p. 532) — VERIFIED
- **Premium bond:** coupon rate > market yield → price > face value.
- **Discount bond:** coupon rate < market yield → price < face value.
- At issuance coupon = yield → price = par (book p. 525).

## 3. Yield to Maturity (YTM) (book pp. 519, 533) — VERIFIED
- **YTM** = discount rate equating PV of cash flows to price (book p. 517/533); Excel `=YIELD(settlement,maturity,annual coupon,price,redemption,frequency)`.
- YTM vs current yield vs realized compound yield distinguished (book p. 533).
- Stated (promised) yield vs expected yield diverge under default/credit risk (book p. 541).

## 4. Convexity (book pp. 526–527, Fig 14.3) — VERIFIED
- Price-yield curve is **convex**: a given yield increase lowers price less than an equal yield decrease raises it (book p. 526).
- Curve flattens at higher yields; bond with lower coupon has more price sensitivity (book p. 527, Fig 14.6/14.7).
- Convexity revisited in Ch16 (risk management); duration formally defined in Ch16.

## 5. Bond Types (book pp. 532–541) — VERIFIED (inventory)
- Callable premium bond (callable), OID (original-issue discount), zero-coupon, high-yield/junk, convertible, investment-grade vs speculative (book pp. 532–541).
- Tax: OID accretion taxed annually (book p. 541, Example 14.10).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| BondPrice (PV of CF) | Formula (domain service) | FixedIncome (FRM/SEC) | BR-114 §1, eq14.3 |
| YieldToMaturity (YTM) | Metric (VO) | FixedIncome (FRM/SEC) | BR-114 §3, p.533 |
| CouponRate / CurrentYield | VO | FixedIncome (FRM) | BR-114 §2–3, p.532 |
| PremiumBond / DiscountBond | Classification | FixedIncome (SEC) | BR-114 §2, p.532 |
| Convexity | Risk metric (VO) | FixedIncome (FRM) | BR-114 §4, p.526 |
| FaceValue / Coupon / Periods (n,i) | VO | FixedIncome (FRM) | BR-114 §1, p.525 |
| ZeroCoupon / OID / Callable / Convertible | Bond types | FixedIncome (SEC) | BR-114 §5, p.532 |

---

## 7. Cross-Check
- Bond price PV CONSISTENT with BR-02-benninga (Excel PV, bond tables) and Damodaran bond valuation.
- Convexity/duration CONSISTENT with Elton 9th Ch20–21 (BR-105 bond pricing) — duration formal in Ch16.
- YTM CONSISTENT with TSX term-structure (BR-110 §2.4).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.517–541 legible)
- [x] Concepts mapped to bounded context + screen (FRM/SEC/PFL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; eq 14.3 and numeric examples ($810.71 = $757.17 + $553.54) legible at book p.525. Convexity definition legible p.526.
- VN 10th ed. Ch14 = EN 10th ed. Ch14 (Bond Prices and Yields). Duration is Ch16 (separate BR).