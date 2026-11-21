# BR-56-bodie12-ch16 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 16: Managing Bond Portfolios

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 16 spans lines ~30441–32732 (pages ~495–536)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-56-bodie12-ch16-001 — Malkiel's Bond-Pricing Relationships & Interest Rate Sensitivity

| Field | Value |
|-------|-------|
| evidence_id | BR-56-bodie12-ch16-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 16 |
| section | Interest Rate Sensitivity |
| page | ~497–499 |
| content_supported | Six Malkiel/Homer-Liebowitz properties: (1) bond prices & yields inversely related; (2) yield increase → smaller price change than equal yield decrease (convexity); (3) long-term bonds more sensitive than short-term; (4) sensitivity increases at decreasing rate as maturity increases; (5) interest rate risk inversely related to coupon rate (low-coupon more sensitive); (6) sensitivity inversely related to YTM. Table 16.1: 8% coupon bond, T=1/10/20yr, yield 8%→9% → fall 0.94%/6.50%/9.20%. Table 16.2: zero-coupon falls more (0.96%/9.15%/17.46%). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | FRM-002 (interest rate risk), SEC-030 |
| linked_test | none-yet |
| source_file | `BR-56-bodie12-ch16.md` |

---

## BR-56-bodie12-ch16-002 — Macaulay Duration and Modified Duration

| Field | Value |
|-------|-------|
| evidence_id | BR-56-bodie12-ch16-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 16 |
| section | Duration |
| page | ~499–503 |
| content_supported | **Macaulay duration:** D = Σ(t=1→T) t × wt, where wt = [CFt/(1+y)^t] / Bond price (Eq 16.1); weighted average time to cash flows. Zero-coupon duration = maturity (2 yrs); 8% 2-yr coupon duration = 1.8852 yrs. **Modified duration:** D* = D/(1+y) (D/(1+yBEY/n) for n payments); ΔP/P = −D × [Δ(1+y)/(1+y)] (Eq 16.2) = −D* × Δy (Eq 16.3). Example: D*=3.5914 semiannual periods, Δy=0.1% → price falls 0.3591%. Duration rules: (1) zero duration=maturity; (2) higher coupon → lower duration; (3) higher YTM → lower duration; (4) higher maturity → higher duration (at decreasing rate). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | FRM-002 (duration), SEC-030 (bond risk) |
| linked_test | none-yet |
| source_file | `BR-56-bodie12-ch16.md` |

---

## Chapter Summary

Chapter 16 covers interest rate sensitivity (Malkiel's 6 relationships: inverse price/yield, convexity, maturity, coupon, YTM effects) and duration (Macaulay D = Σ t×wt, Eq 16.1; modified D* = D/(1+y), ΔP/P = −D*×Δy, Eq 16.3). Duration is the key tool for measuring and immunizing bond portfolios against interest rate risk.

**Related evidence:** BR-55-bodie12-ch15 (term structure); BR-50-bodie12-ch14 (bond pricing); BR-53-cfinv5-ch08 (risk)