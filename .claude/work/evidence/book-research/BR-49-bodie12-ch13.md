# BR-49-bodie12-ch13 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 13: Empirical Evidence on Security Returns

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 13 spans lines ~24872–26510 (pages ~395–424)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-49-bodie12-ch13-001 — Tests of the CAPM (Two-Stage Procedure, Lintner/Miller-Scholes)

| Field | Value |
|-------|-------|
| evidence_id | BR-49-bodie12-ch13-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 13 |
| section | Tests of the CAPM |
| page | ~397–398 |
| content_supported | Two-stage test: first-pass time-series regression estimates betas (characteristic line); second-pass cross-sectional regression tests SML: **r̄i − rf = α0 + β1·bi + β2·σ²(ei)** (Eq 13.3). CAPM predicts α0=0, β1 = r̄M−rf, β2=0. Early tests (Lintner 1965; Miller-Scholes 1972) on 631 NYSE stocks 1954-1963: estimated α0=.127 (vs 0), β1=.042 (vs .165), β2=.310 — SML "too flat" (slope ~20× SE too low, intercept ~20× SE too high); results inconsistent with CAPM. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001 (CAPM testing), FRM-002 (factor models), SEC-030 |
| linked_test | none-yet |
| source_file | `BR-49-bodie12-ch13.md` |

---

## BR-49-bodie12-ch13-002 — Roll's Critique, Measurement Error, and Portfolio Tests

| Field | Value |
|-------|-------|
| evidence_id | BR-49-bodie12-ch13-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 13 |
| section | Roll's Critique; Measurement Error; BJS/Fama-MacBeth |
| page | ~399–401 |
| content_supported | **Roll's critique:** only testable CAPM hypothesis = market portfolio mean-variance efficiency; SML relation holds "if and only if" market efficient; CAPM not testable without true market portfolio (includes all assets); using S&P 500 proxy = **benchmark error**. **Measurement error in beta:** RHS variable measured with error → slope biased downward (β1 too low), intercept biased upward (α0 too high); Miller-Scholes simulation confirms. **Black-Jensen-Scholes:** use portfolios (diversify firm-specific) to improve beta precision; rank stocks by beta → portfolios with max beta dispersion. **Fama-MacBeth:** Eq 13.4 r̄i−rf = α0 + β1·bi + β2·bi² + β3·σ(ei); α0, β2, β3 should =0; results favorable 1935-1968 but deteriorate later / value-weighted index. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001, ANL-010, FRM-002 |
| linked_test | none-yet |
| source_file | `BR-49-bodie12-ch13.md` |

---

## BR-49-bodie12-ch13-003 — Multifactor Models: Labor Income, Private Business, Size, Credit

| Field | Value |
|-------|-------|
| evidence_id | BR-49-bodie12-ch13-003 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 13 |
| section | Multifactor Models (ICAPM, APT) |
| page | ~401–405 |
| content_supported | Three factor candidates: (1) consumption-hedging (housing/energy/inflation), (2) investment-opportunity hedging (interest rates, volatility, MRP), (3) missing-asset hedging (labor income, private business). **Labor income (Mayers; Jagannathan-Wang):** human capital risk → flatter SML; Eq 13.5 E(Ri)=c0+csize·log(ME)+cvw·βvw+ccredit·βcredit+clabor·βlabor; size explains returns (R² 1.35%→57.56%) while β negative. **Private business (Heaton-Lucas):** private-business owners reduce equity demand; covariance with noncorporate income → higher risk premium. **Credit spread** (low- vs high-grade bonds) proxies business cycle. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001, ANL-010, FRM-002 |
| linked_test | none-yet |
| source_file | `BR-49-bodie12-ch13.md` |

---

## Chapter Summary

Chapter 13 examines empirical tests of the CAPM/APT: two-stage regression tests (SML too flat), Roll's critique (only market efficiency testable; benchmark error), measurement error in beta (biased estimates), portfolio-based tests (BJS, Fama-MacBeth), and multifactor extensions (labor income, private business, size, credit spread). Core lesson: the simple CAPM is hard to test directly; multifactor models better explain the cross-section of returns.

**Related evidence:** BR-18-bodie12-ch09 (CAPM); BR-19-bodie12-ch10 (APT/multifactor); BR-54-cfinv5-ch09 (Pike portfolio theory); BR-45-ross13-ch13 (CAPM cost of equity)