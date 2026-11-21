# BR-55-bodie12-ch15 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 15: The Term Structure of Interest Rates

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 15 spans lines ~29025–30440 (pages ~467–494)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-55-bodie12-ch15-001 — Spot Rates, Short Rates, and the Yield Curve

| Field | Value |
|-------|-------|
| evidence_id | BR-55-bodie12-ch15-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 15 |
| section | The Yield Curve |
| page | ~469–471 |
| content_supported | **Spot rate** = yield to maturity on zero-coupon bond (rate today for period matching maturity). **Short rate** = interest rate for a given interval available at different points in time. **Forward rate** = rate inferred from yield curve for a future period. Coupon bond valued as portfolio of zeros (each cash flow discounted at its own maturity yield): 10% 3-yr coupon @ 5%/6%/7% spot → $1,082.17. Pure yield curve (zeros) vs on-the-run yield curve (par coupon bonds). Yield curve reflects market's assessment of coming interest rates. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030 (bond valuation), CFN-003 (term structure) |
| linked_test | none-yet |
| source_file | `BR-55-bodie12-ch15.md` |

---

## BR-55-bodie12-ch15-002 — Forward Rates and the Expectations Framework

| Field | Value |
|-------|-------|
| evidence_id | BR-55-bodie12-ch15-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 15 |
| section | Forward Rates; Interest Rate Uncertainty |
| page | ~472–476 |
| content_supported | Spot rate = geometric average of short rates: (1+y2)² = (1+r1)(1+r2) (Eq 15.1). **Forward rate** fn defined by (1+fn) = (1+yn)^n / (1+yn−1)^(n−1) (Eq 15.4); "break-even" rate equating n-period zero return to (n−1)-period zero rolled into 1-year. Example: f4 = 1.0864/1.0763 − 1 = 11.066%. Under uncertainty, forward rate ≠ expected future short rate; risk premium causes forward rate to exceed expected short rate (liquidity premium). Expectations hypothesis vs liquidity premium theory. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030, CFN-003 (interest rate modeling) |
| linked_test | none-yet |
| source_file | `BR-55-bodie12-ch15.md` |

---

## Chapter Summary

Chapter 15 defines spot rates (zero YTM), short rates, and forward rates (Eq 15.4: (1+fn)=(1+yn)^n/(1+yn−1)^(n−1)); coupon bonds valued as portfolios of zeros; yield curve reflects expected interest rate path; under uncertainty forward rates embed a liquidity/risk premium (forward ≠ expected short rate).

**Related evidence:** BR-50-bodie12-ch14 (bond pricing); BR-56-bodie12-ch16 (duration/managing portfolios); BR-08-ross13-ch08 (Ross bonds)