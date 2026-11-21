# BR-50-bodie12-ch14 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 14: Bond Prices and Yields

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 14 spans lines ~26511–29024 (pages ~425–466)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-50-bodie12-ch14-001 — Bond Characteristics (Accrued Interest, Corporate, Convertible, Floating, Preferred, International)

| Field | Value |
|-------|-------|
| evidence_id | BR-50-bodie12-ch14-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 14 |
| section | Bond Characteristics |
| page | ~427–431 |
| content_supported | **Accrued interest:** invoice price = flat (quoted) price + accrued interest; accrued = (annual coupon/2) × (days since last coupon / days in period). **Corporate bonds:** ratings (Moody's/S&P/Fitch), call provisions (refunding, deferred call protection). **Convertible bonds:** conversion ratio, market conversion value, conversion premium; lower coupon. **Puttable/extendable bonds:** option to bondholder. **Floating-rate bonds:** coupon tied to market rate + spread; risk = firm credit deterioration. **Preferred stock:** perpetuity, cumulative/noncumulative, 50% dividend exclusion for corporate holders (21%×50%=10.5% effective). **Municipal (tax-free), agency, international:** foreign bonds (Yankee/Samurai/bulldog) vs Eurobonds. **Innovation:** inverse floaters, asset-backed, catastrophe bonds, indexed/TIPS. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (fixed income), SEC-030 (bond valuation) |
| linked_test | none-yet |
| source_file | `BR-50-bodie12-ch14.md` |

---

## BR-50-bodie12-ch14-002 — TIPS and Bond Pricing Formula

| Field | Value |
|-------|-------|
| evidence_id | BR-50-bodie12-ch14-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 14 |
| section | Indexed Bonds (TIPS); Bond Pricing |
| page | ~431–433 |
| content_supported | **TIPS:** par value tied to CPI; coupon payments + final principal rise with inflation; interest rate = risk-free real rate. Table 14.1 example (3-yr, $1,000, 4% coupon, inflation 2%/3%/1%): nominal return 6.80%, real return = (1.0608/1.02)−1 = 4%. Mid-2019 real yield on long-term TIPS ~0.75%. **Bond pricing:** Bond value = Σ(t=1→T) Coupon/(1+r)^t + Par/(1+r)^T (Eq 14.1); Price = Coupon × Annuity factor(r,T) + Par × PV factor(r,T) (Eq 14.2); annuity factor = (1/r)[1 − 1/(1+r)^T]; PV factor = 1/(1+r)^T. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030 (bond valuation), CFN-003 (real vs nominal) |
| linked_test | none-yet |
| source_file | `BR-50-bodie12-ch14.md` |

---

## Chapter Summary

Chapter 14 covers bond characteristics (accrued interest, corporate/convertible/puttable/floating-rate bonds, preferred stock, international/Eurobonds, innovative bonds like TIPS/catastrophe), and bond pricing (Eq 14.1/14.2: PV of coupons + PV of par; annuity & PV factors). TIPS link par to CPI giving a real risk-free return.

**Related evidence:** BR-08-ross13-ch08 (Ross bonds); BR-50 TIPS/real return; BR-45-ross13-ch13 (real vs nominal context); BR-47-cfinv5-ch06 (inflation P=(1+M)/(1+I)−1)