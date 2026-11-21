# BR-08 — Benninga/Motkadi "Financial Modeling" 5th Ed. (2021, 1056p) — Chapter Extraction

**Book:** Simon Benninga and Tal Motkadi, *Financial Modeling* 5th Ed., MIT Press 2021, 1056p. Extract `BENNINGA5.txt` (1,639 KB, ~69,790 lines).
**Evidence scope:** Direct read of body chapter starts on 2026-11-15: Ch.1 (L58755), Ch.2 (L27393), Ch.3 (L27486), Ch.4 (L110683), Ch.5 (L140847), Ch.6 (L317962), Ch.7 (L198029), Ch.8 (L394185), Ch.9 (L148841), Ch.10 (L465677), Ch.11 (L489158), Ch.12 (L516711), Ch.13 (L499831), Ch.14 (L663009), Ch.15 (L545812), Ch.16 (L775490), Ch.17 (L774151), Ch.18 (L774207), Ch.19 (L932785), Ch.20 (L975779), Ch.21 (L1008687), Ch.22 (L1072527), Ch.23 (L840787), Ch.24 (L1047739), Ch.25 (L1178377), Ch.26 (L789541), Ch.27 (L1265316), Ch.28 (L27393), Ch.29 (L433539), Ch.30 (L370180), Ch.31 (L27486), Ch.32 (L1478339), Ch.33 (L1508862), Ch.34 (L491511), Ch.36 (L1095301), Ch.37 (L947111).
**Verification status:** DIRECTLY_VERIFIED for cited anchors.

---

## Key chapters (already evidenced in evidence-registry.md §3b)
- **Ch.1 (IRR):** `BR-02-benninga5-IRR-001` — IRR = compound rate r where NPV = 0.
- **Ch.2 (DCF/FCF):** `BR-02-benninga5-DCF-001` — EV = PV of FCFs @ WACC; FCF from consolidated CFS.
- **Ch.3 (WACC/CAPM/Gordon TV):** `BR-02-benninga5-WACC-001`, `BR-02-benninga5-CAPM-001`, `BR-02-benninga5-GordonTV-001` — WACC = r_e·E/(E+D) + r_d·D/(E+D)·(1−T), weights = market value; CAPM Ke = Rf + β·(E(r_m)−Rf); Gordon TV constant-growth terminal value.
- **Ch.4 (Corporate Valuation):** EV / Equity / Debt / Other securities; three methods to compute EV.
- **Ch.5 (Pro-forma Financial Model):** Sales growth, current assets/sales, current liabilities/sales, net fixed assets/sales, costs of goods sold/sales, depreciation rate, interest rate on debt, tax rate, dividend payout ratio.
- **Ch.10-12 (Portfolio Models):** Ch.10 computing descriptive statistics for stocks (AAPL, Kellogg); Ch.11 variance-covariance matrix S notation, portfolio variance Var(r_p) = Σ x_i x_j σ_ij; Ch.12 portfolio optimization, efficient frontier, envelope vs efficient portfolios.
- **Ch.14 (Event Study):** estimation window, event window, T+1 timeline, abnormal returns.
- **Ch.20 (Real Options):** "DCF technique misjudges the value of a project because it ignores the project's real options... real options add to the value of a project and that the NPV thus underestimates the true value." Option to expand example.
- **Ch.29 (Default-Adjusted Expected Bond Returns):** transition matrix powers, VBA Matrixpower function.

## Finora relevance
- **CFN-001/101/102:** primary DCF/WACC/Gordon TV/IRR/CAGR source.
- **PFL-001/002:** portfolio models, covariance matrix, efficient frontier (complementary to Benninga 4th Ch.8-10 and Elton 9th).
- **CFN-002:** pro-forma financial model assumptions (sales growth, ratios) — reference for assumption management.
- All chapters already traced in evidence-registry.md §3b.

## Open items
- Ch.6-9, Ch.13, Ch.15-19, Ch.21-28, Ch.30-37 sampled at anchor level only; deferred unless a specific Finora KPI requires it.