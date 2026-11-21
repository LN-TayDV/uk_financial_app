# BR-54-cfinv5-ch09 — Pike & Neale: Corporate Finance and Investment 5th Ed — Chapter 9: Relationships Between Investments: Portfolio Theory

**Source:** CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed.
**Extraction:** PIKE5.txt — Chapter 9 spans lines ~13039–~13744 (pages ~221–236)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-54-cfinv5-ch09-001 — Diversification and Portfolio Return/Risk (Apple & Pear)

| Field | Value |
|-------|-------|
| evidence_id | BR-54-cfinv5-ch09-001 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 9 |
| section | 9.1–9.2 Diversification; Portfolio Analysis |
| page | ~221–223 |
| content_supported | Diversification (Markowitz 1952, "don't put all eggs in one basket"); >50% private investors hold single security (irrational). **Apple & Pear example:** Apple EV 10% (8%/12%), Pear EV 10% (6%/14%); perfectly negatively correlated → portfolio 2/3 Apple + 1/3 Pear = 10% guaranteed (zero risk). **Portfolio expected return:** E(Rp) = a·E(RA) + (1−a)·E(RB) (Eq 9.1). **Portfolio risk (variance):** σp² = a²σA² + (1−a)²σB² + 2a(1−a)covAB (Eq 9.2). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-002 (diversification), ANL-001 (portfolio) |
| linked_test | none-yet |
| source_file | `BR-54-cfinv5-ch09.md` |

---

## BR-54-cfinv5-ch09-002 — Covariance, Correlation, and Minimum-Risk Portfolio

| Field | Value |
|-------|-------|
| evidence_id | BR-54-cfinv5-ch09-002 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 9 |
| section | 9.3 Measuring Portfolio Risk |
| page | ~223–225 |
| content_supported | **Covariance** covAB = Σ pi[RA−E(RA)][RB−E(RB)] (Eq 9.3); measures co-movement (absolute). **Correlation coefficient** rAB = covAB/(σA·σB) (relative, −1 to +1). Zero covariance → σp² = a²σA²+(1−a)²σB². Negative covariance reduces risk further. **Minimum-risk portfolio weight:** aA* = (σB² − covAB)/(σA² + σB² − 2covAB) (Eq 9.4). Example (σA=30%, σB=40%, cov=0): aA*=1600/2500=0.64 (64% A, 36% B). Risk minimized when correlation lowest. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001 (portfolio risk), FRM-002 |
| linked_test | none-yet |
| source_file | `BR-54-cfinv5-ch09.md` |

---

## BR-54-cfinv5-ch09-003 — Efficient Frontier and Optimal Portfolio (Z & Y Example)

| Field | Value |
|-------|-------|
| evidence_id | BR-54-cfinv5-ch09-003 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 9 |
| section | 9.4–9.5 Different Returns/Risks; Efficient Frontier |
| page | ~226–227 |
| content_supported | When returns & risks differ, infinite combinations. **Z & Y example:** Z (E=15%, σ=20%), Y (E=35%, σ=40%), rZY=−0.25; combos (100/0→20σ, 75/25→16σ, 50/50→20σ, 25/75→29σ, 0/100→40σ). **Efficient frontier** = AB (maximizes return for given risk); BC inefficient (dominated). **Opportunity set** = full AC curve. Optimal portfolio depends on risk aversion (risk-minimizer at B, return-maximizer at A; risk-averse at P, less cautious at Q). Different degrees of correlation: perfect positive (r=+1) → straight line AB (no portfolio effect); negative/zero → risk reduction. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-002 (efficient frontier), ANL-001 |
| linked_test | none-yet |
| source_file | `BR-54-cfinv5-ch09.md` |

---

## Chapter Summary

Chapter 9 develops portfolio theory (Markowitz): diversification, portfolio return E(Rp)=a·E(RA)+(1−a)·E(RB), portfolio variance σp²=a²σA²+(1−a)²σB²+2a(1−a)covAB, covariance/correlation, minimum-risk weight aA*=(σB²−covAB)/(σA²+σB²−2covAB), and the efficient frontier (opportunity set; optimal portfolio depends on risk aversion). Apple & Pear shows perfect negative correlation → risk-free portfolio.

**Related evidence:** BR-53-cfinv5-ch08 (Ch8 risk); BR-10-cfinv5-ch10 (CAPM); BR-16-bodie12-ch07 (optimal risky portfolios); BR-49-bodie12-ch13 (empirical)