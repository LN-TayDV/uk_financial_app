# BR-45-ross13-ch13 — Ross, Westerfield, Jaffe & Jordan: Corporate Finance 13th Ed — Chapter 13: Risk, Cost of Capital, and Valuation

**Source:** Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed.
**Extraction:** CF_ROSS13.txt — Chapter 13 spans lines ~37526–40298 (pages ~393–429)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-45-ross13-ch13-001 — Cost of Equity via CAPM (SML)

| Field | Value |
|-------|-------|
| evidence_id | BR-45-ross13-ch13-001 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 13 |
| section | 13.1–13.2 Cost of Equity Capital |
| page | ~395–397 |
| content_supported | CAPM expected return: **RS = RF + β × (RM − RF)** (Eq 13.1), where (RM − RF) = market risk premium = "price of risk" and β = "units of market risk". This expected return = required return = firm's cost of equity capital. Example 13.1 Quatram: β=1.3, RF=5%, MRP=8.4% → RS = .05 + 1.3×.084 = 15.92%. ~73.49% of US companies use CAPM in capital budgeting (Graham & Harvey 2001). Need 3 inputs: risk-free rate, market risk premium, stock beta. Project evaluation uses Security Market Line (SML): accept if project IRR > cost of equity, reject if <; Figure 13.2 Alpha Air Freight (β=1.21, RS=16.495%). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-003 (cost of capital), ANL-001 (CAPM), CFN-002 |
| linked_test | none-yet |
| source_file | `BR-45-ross13-ch13.md` |

---

## BR-45-ross13-ch13-002 — Estimating the Market Risk Premium

| Field | Value |
|-------|-------|
| evidence_id | BR-45-ross13-ch13-002 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 13 |
| section | 13.2 Estimating the Market Risk Premium |
| page | ~397–399 |
| content_supported | **Method 1 (Historical data):** estimate MRP as historical average difference between market portfolio returns and risk-free security; use market-value-weighted/large-company portfolio (S&P 500) over past 50+ years; ~7% MRP relative to 1-yr T-bill, ~6% relative to long-term government bonds (Table 10.2); first RF = current prevailing yield, second RF = historical average (part of MRP). **Method 2 (Dividend Discount Model):** RS = D1/P0 + g (dividend yield + growth rate); estimate market expected return then subtract RF; e.g., S&P 500 dividend yield 1.8% + VL 5-yr growth 6% = 7.8% expected market return; minus current 30-yr Treasury 1.4% → MRP = 6.4%; DDM is forward-looking. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-003 (MRP estimation), ANL-001 |
| linked_test | none-yet |
| source_file | `BR-45-ross13-ch13.md` |

---

## BR-45-ross13-ch13-003 — Estimating Beta (Characteristic Line, Stability)

| Field | Value |
|-------|-------|
| evidence_id | BR-45-ross13-ch13-003 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 13 |
| section | 13.3 Estimation of Beta |
| page | ~399–402 |
| content_supported | Beta of security i = **Cov(Ri, RM) / Var(RM)** (Eq 13.2) = standardized covariance with market. Standard practice: 5 years of monthly total returns for stock + S&P 500; alternatively weekly returns over 1-2 years (better for recently traded / changing beta). Estimate via (a) direct covariance/variance computation or (b) regress stock returns on market returns (slope = beta). Characteristic line from regression; slope = beta estimate, intercept = alpha. Example Figure 13.3: Walmart β=.35, Salesforce β=1.20, UnitedHealth β=.69, Workday β=1.53. **Stability of beta:** beta changes over time (business strategy, product line, technology, market, leverage); Microsoft beta varied across periods (1.31 → ~.88). Average value-weighted beta = 1. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001 (beta estimation), CFN-003, FRM-002 |
| linked_test | none-yet |
| source_file | `BR-45-ross13-ch13.md` |

---

## Chapter Summary

Chapter 13 applies CAPM to estimate cost of equity (RS = RF + β(RM−RF)), estimates the market risk premium (historical vs DDM methods), and estimates beta (Cov/Var, regression, 5-yr monthly data, characteristic line, stability concerns). This provides the discount rate for capital budgeting and firm valuation.

**Related evidence:** BR-41-ross13-ch03 (Ch3 financial models); BR-46-ross13-ch14 (Ch14 efficient markets); BR-02-benninga5-CAPM-001 (CAPM); BR-32-cfinv5-ch03 (Pike Ch3 — NPV/DCF)