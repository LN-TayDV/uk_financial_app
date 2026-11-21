# WP2 — Book → Business → Formula → Screen Mapping (4-domain ANL / TSX / DAT / CFN)

**Ngày:** 2026-11-12 · **WP:** WP2 (chương trình "4 domain" tái cấu trúc theo nguồn sách + Damodaran)
**Mục đích:** bằng chứng nghiệp vụ để các domain ANL/TSX/DAT/CFN thêm/cô cải chỉ tiêu tài chính được **xác nhận từ sách** (không bịa). WP2 là lớp evidence — các domain dùng bảng này để justify việc thêm/mượt chỉ tiêu.

**Nguồn trích (READ-ONLY):** `.claude/knowledge/books/` → extract sẵn `.claude/work/bookresearch/extract/*.txt`.
**Trang = PDF page**, đã cross-check từng trang bằng `pdftotext -f N -l N` (khớp page marker in sách). Không kế thừa page chưa kiểm trong wave này.

## Quy ước status (không nâng cấp tùy tiện)

| Status | Ý nghĩa |
|--------|---------|
| **VERIFIED** | Công thức/định nghĩa **có explicit trong sách** và **khớp** Finora (trace-only, không đổi logic) |
| **FINANCIAL_REFERENCE** | Sách có nêu chủ đề/định nghĩa nhưng Finora dùng **variant** (hàng hóa / funded vs operating / thống kê vs rule-based) → reference, không trace công thức |
| **UNVERIFIED** | Finora có nhưng **không tìm được book evidence** trong corpus (trị số/hệ số là policy nội bộ) → giữ, ghi rõ |
| **NO_EVIDENCE** (do-not-trace) | Concept **không có trong bất kỳ cuốn nào** của corpus → **cấm** claim book evidence |

> BODIE (190MB scan) = OCR-NEEDED, không trích trong WP2 (nhất quán addendum).

---

## A. Bảng mapping (Book → Chapter/Page → Concept → Formula → Domain → Screen → Status)

### A1. TSX — báo cáo tài chính · variance · DuPont · ROE/ROIC · WACC · EVA · Z-score · working capital

| evidence_id | Book (PDF p) | Concept | Formula theo sách | Domain | Screen | Status | Ghi chú / mismatch |
|---|---|---|---|---|---|---|---|
| `BR-02-wp5-EXCEL-Statements-001` | EXCEL p74 | IS/BS/CF purpose + depreciation non-cash | "Cash flow is the number one concern"; NI ≠ cash (đưa depreciation add-back) | TSX | TSX-001 | FINANCIAL_REFERENCE | Framework 3 BCTC; depreciation = non-cash, add-back (khớp `ALGO-002_calculate-FCFF`) |
| `BR-02-wp5-EXCEL-CashStatement-001` | EXCEL p84 | Cash statement 3 sections + ending cash | `Beginning Cash + inflows − outflows = Ending Cash`; O/I/F sections | TSX·DAT | TSX-001, DAT-002 | VERIFIED | Cash budget/CFS build khớp import BCTC |
| `BR-02-wp5-EXCEL-YoY-001` | EXCEL p523 | Period-over-period % change (YoY growth) | Pivot "Show Values As **% Difference From** (Previous)"; Qtr1'10 = +22.98% vs Qtr1'09 | TSX | TSX-002b, TSX-003 | FINANCIAL_REFERENCE | Cơ chế "pop % change" có trong sách; **công thức Δ% (BR-TSX-006) là nội bộ Finora** → không trace công thức, chỉ concept |
| `BR-02-wp5-EXCEL-DuPont-001` | EXCEL p150–152 | DuPont decomposition | eq 4-29 `ROE = NPM × TAT × (Assets/Equity)`; eq 4-33 extended (op margin × interest × tax burden) | TSX·CFN | TSX-002, CFN-001 | VERIFIED | Re-anchor wave 4; khớp `ALGO-001_get-profitability-analysis` step 6a–6c |
| `BR-02-wp5-EXCEL-RatioCat-001` | EXCEL p164–165 | 5 ratio categories (liquidity/efficiency/leverage/coverage/profitability) + formulas | **Table 4-1 SUMMARY OF FINANCIAL RATIOS** | CFN | CFN-002, CFN-003 | VERIFIED | Checklist đầy đủ 5 nhóm ratio cho CFN; formula từng ratio khớp định nghĩa |
| `BR-02-wp5-EXCEL-IndustryAvg-001` | EXCEL p156 | Comparative vs industry averages | So EPI ratios vs RMA/S&P industry avg; nên dùng **3–5 đối thủ** chứ không phải SIC 4-digit | CFN | CFN-002 (comparative), TSX-002 | FINANCIAL_REFERENCE | "Comparative analysis" nghiệp vụ; threshold/peer-set là policy nội bộ |
| `BR-02-wp5-EXCEL-Trend-001` | EXCEL p526 | Trend (YoY profitability) | Pivot chart YoY NOPM; "year-over-year operating profitability appears to be declining" | TSX·ANL | TSX-003, ANL-001 (sparkline) | VERIFIED | Trend = so ratio qua thời gian; seasonality caveat (p155) |
| `BR-02-wp5-BEN5-ROIC-001` | BENNINGA5 p172 §4.7 | ROIC consistency check | `ROIC = NOPAT / Invested capital`; IC = NFA + NWC + Intangibles; `NOPAT = Net profit + Interest×(1−T)` | CFN | CFN-001 ALGO-003 | FINANCIAL_REFERENCE | **Variant:** sách IC = **operational assets**; Finora `investedCapital = totalDebt + bookEquity` (funded). Ghi variant, không đổi logic |
| `BR-02-wp5-EXCEL-EVA-001` | EXCEL p161–162 (eq 4-36/4-37) | Economic profit / EVA | `EP = NOPAT − Total Net Operating Capital × WACC`; `NOPAT = EBIT×(1−tax)`; operating capital = non-interest-bearing CA + NFA − non-interest-bearing CL (footnote: Stern Stewart's EVA) | CFN | CFN-001 ALGO-003 | FINANCIAL_REFERENCE | **Variant:** sách “total net operating capital” (operational) vs Finora `investedCapital = totalDebt + bookEquity` (funded). NOPAT/EVA form khớp (eq 4-36/4-37); ghi variant, không đổi logic |
| `BR-02-wp5-EXCEL-ZCutoff-001` | EXCEL p155 | Altman Z′ private cutoffs | `Z′ < 1.21` phá sản · `1.23 < Z′ < 2.90` distress · `Z′ > 2.90` an toàn | CFN | CFN-002 (zones) | UNVERIFIED | Finora zone = SAFE >**2.99** · GREY **1.81**–2.99 · DISTRESS <1.81 → **không khớp** cutoff book (public 1.81/2.675 · private 1.21/2.90). Hiệu chuẩn zone là **VN firm-specific policy nội bộ** (vm.ts đã label "UNVERIFIED (VN calibration)") |
| `BR-02-wp5-EXCEL-WorkingCap-001` | EXCEL p135 | Net operating working capital | NOWC = operating CA − operating CL (bỏ interest-bearing items) | CFN·APA | APA-101, CFN-002 | VERIFIED | Khớp DSO/DIO (wave 4). **CCC = DSO+DIO−DPO vẫn NO_EVIDENCE** (`BR-02-CCC-NOEVID-001`) |
| `BR-02-wp5-ELTON9-FX-001` | ELTON9 p273 | Multi-currency return (FX) | Return ngoại = asset return + ΔFX; quote trực tiếp/gián tiếp | TSX | TSX-001b | FINANCIAL_REFERENCE | FX conversion concept; tỷ giá/quote convention là nghiệp vụ nội bộ |

> **WACC, DCF/FCF, Gordon TV, IRR** (TSX/CFN) đã VERIFIED ở wave 1–3 (`BR-02-benninga5-*`, `BR-03-wacc-*`) → không lập lại record mới, chỉ nhắc trong bảng "đã có".

### A2. CFN — assumption · revenue · cost · capex/dep · discount rate · DCF/Gordon/FCF · scenario · sensitivity

| evidence_id | Book (PDF p) | Concept | Formula theo sách | Domain | Screen | Status | Ghi chú / mismatch |
|---|---|---|---|---|---|---|---|
| `BR-02-wp5-EXCEL-AssumptionArea-001` | EXCEL p98–99 | Assumption management (input area) | "input area… separate… easy to change the assumptions"; cells formula bị bảo vệ; sales/collections/payments tách assumptions | CFN·DAT | CFN-001, DAT-005 | VERIFIED | Nguyên tắc design DAT-005 (inputs tách formulas) được sách xác nhận |
| `BR-02-wp5-EXCEL-RevenueModel-001` | EXCEL p99 | Revenue model (sales budget) | expected sales + collections on AR + payments for materials (inventory) | CFN·DAT | DAT-005, CFN-002 | VERIFIED | Revenue-driver trong CFN/DAT assumptions |
| `BR-02-wp5-EXCEL-CapexDep-001` | EXCEL p357–374 | Capex & depreciation (NPV) | `IO = price+shipping+install+training − (salvage − tax on salvage) + ΔNOWC`; ATCF add-back depreciation (p365–370) | CFN | CFN-102, CFN-001 | VERIFIED | Khớp FCFF build (`NOPAT + D&A − CapEx − ΔNWC`, ben5 p101–102) |
| `BR-02-wp5-EXCEL-Sensitivity-001` | EXCEL p407–411 | Sensitivity analysis (one-variable) | One-variable data table (−30%…+30%) + `SLOPE` (tornado) | CFN | CFN-102 ALGO-001 | VERIFIED | OAT/tornado của Finora = book's one-variable data table; khớp `TABLE = Sensitivity` (fn-formula §11b) |
| `BR-02-wp5-EXCEL-Scenario-001` | EXCEL p412–414 | Scenario analysis (nhiều biến + xác suất) | 3 scenarios (best/base/worst) + probability distribution + expected NPV | CFN·CAS | CFN-102, CAS-002 | VERIFIED | Re-anchor wave 4 (`BR-02-fnamslx7-Scenario-001` p126); đây là version cap-budgeting p412–414 |
| `BR-02-wp5-EXCEL-ProbNegNPV-001` | EXCEL p417 | Probability of a negative NPV | Expected NPV + Variance/Std dev của distribution scenarios | CFN·CAS | CFN-102, CAS-002 | VERIFIED | Re-anchor wave 4 (`BR-02-fnamslx7-NegNPV-001`); probability 20/60/20% (book example) vs Finora hard-coded 80/50/20% (đã trace, MATCH-descriptive) |
| `BR-02-wp5-EXCEL-MonteCarlo-001` | EXCEL p418–419 | Monte Carlo simulation | Distribution + correlation structure → expected NPV | CFN | CFN-102 | FINANCIAL_REFERENCE | MC là extension scenario; **Finora chưa có MC** → reference, không thêm |
| `BR-02-wp5-EXCEL-RADRCE-001` | EXCEL p425–427 | Discount-rate uncertainty | **RADR** = WACC + risk premium (p425); **CE** = cash flow × certainty-equivalent coefficient (p426–427) | CFN | CFN-101 | FINANCIAL_REFERENCE | Finora dùng WACC trực tiếp (wave 1); RADR/CE là phương án risk-adjustment khác → reference |

### A3. ANL — profitability · liquidity · solvency · efficiency · growth · risk (VaR/drawdown/downside) · comparative · trend · correlation

| evidence_id | Book (PDF p) | Concept | Formula theo sách | Domain | Screen | Status | Ghi chú / mismatch |
|---|---|---|---|---|---|---|---|
| `BR-02-wp5-CHAN-Drawdown-001` | CHAN p197–198 §8.2 | Maximum Drawdown (risk constraint) | "Maximum Drawdown… they dictate what the maximum drawdown can be"; CPPI cap DD tại −D | ANL | ANL-001 | VERIFIED | Sách xác nhận max-DD là risk metric tiêu chuẩn; ANL-001 đã có `maxDrawdown` (trace-only) |
| `BR-02-wp5-EXCEL-Correlation-001` | EXCEL p439 | Correlation coefficient | `r ∈ [−1,+1]`; perfect ±1; industry/company factors lower r | ANL | ANL-001, PFL | VERIFIED | Khớp fn-formula §7 `Correlation = Cov/σiσj` (portfolio.domain.ts `correlation-times-stddev`) |
| `BR-02-wp5-EXCEL-RatioCat-CrossRef` | EXCEL p164–165 | profitability/liquidity/solvency/efficiency (ratio groups) | Table 4-1 (5 nhóm) | ANL·CFN | ANL-001 (KPIs), CFN-002/003 | VERIFIED | Ratio category mapping (dùng lại `BR-02-wp5-EXCEL-RatioCat-001`) |

> **VaR (empirical/parametric), downside (semivariance), Sharpe, Sortino, IR, Treynor (gap), covariance/GMVP** đã VERIFIED/DOMAIN_GAP ở wave 1–2 (`BR-02-tsay-*`, `BR-02-elton9-*`, `BR-02-ELTON9-TREYNOR-001`). Drawdown + correlation ở đây là trace bổ sung.

### A4. DAT — data quality metrics · coverage · reconciliation · normalization (source/dataset/observation/provenance)

| evidence_id | Book (PDF p) | Concept | Formula theo sách | Domain | Screen | Status | Ghi chú / mismatch |
|---|---|---|---|---|---|---|---|
| `BR-02-wp5-TSAY-MissOut-001` | TSAY p583–589 §12.6 | Missing values & outlier detection | Additive outlier `y_h = ω + x_h`; detection qua conditional distribution (MCMC) | DAT | DAT-001, DAT-002 | FINANCIAL_REFERENCE | Sách = **statistical** outlier/missing (MCMC); Finora = **rule-based** CRITICAL/WARNING/INFO → reference, không trace công thức |
| `BR-02-wp5-CHAN-DataQual-001` | CHAN p101–102 | Data quality (vendor/intraday) | "data quality is particularly important for intraday data… vendors took care in cancel/erroneous records" | DAT | DAT-001, DAT-002 | FINANCIAL_REFERENCE | Book nói quality ở mức **vendor/intraday**; Finora `dataQualityScore` = completeness % (import) → reference |
| `BR-02-wp5-BEN5-CashRecon-001` | BENNINGA5 p165–166 | CFS reconciliation (cash tie-out) | "Reconciling the Cash Balances" (consolidated CFS: O/I/F → begin/ending cash) | CFN·DAT | CFN-001 ALGO-002, DAT-005 | VERIFIED | CFS→BS cash tie là reconciliation chuẩn (khác working-capital recon của DAT-005) |
| `BR-02-wp5-EXCEL-CashReconBudget-001` | EXCEL p98 | Cash-budget reconciliation | "reconciling actual after-the-fact cash flows with those from the forecast" | DAT | DAT-005 | VERIFIED | Budget-vs-actual cash reconciliation (nghiệp vụ DAT-005) |
| `BR-02-wp5-Coverage-NOEVID-001` | (all 13 books, none) | Data **coverage** metric | — | DAT | DAT-001, DAT-002 | **NO_EVIDENCE** | "data coverage" không có trong corpus → **do-not-trace** (DAT coverage là metric nội bộ) |
| `BR-02-wp5-DQMetric-NOEVID-001` | (all 13 books, none) | Data quality **scoring** (completeness/consistency/timeliness/accuracy) | — | DAT | DAT-002 | **NO_EVIDENCE** | 4-dim quality score là Finora-internal; book chỉ backing "data quality matters" (Tsay/Chan), không có scoring formula → do-not-trace |
| `BR-02-wp5-RowRecon-NOEVID-001` | (all 13 books, none) | Row-level **match/mismatch** reconciliation (matchRate) | — | DAT | DAT-005 | **NO_EVIDENCE** | Book reconciliation = cash-balance tie-out (ben5 p165, excel p98), **không phải** row-match → do-not-trace matchRate |
| `BR-02-wp5-ProvNorm-NOEVID-001` | (all 13 books, none) | **Provenance / normalization** (source/dataset/observation) | — | DAT | DAT-001…007 | **NO_EVIDENCE** | "provenance" không tồn tại trong corpus; "normalization" chỉ hiện ra trong pandas/ML (không phải data-engineering normalization) → do-not-trace |

---

## B. Bằng chứng đã có từ wave 1–4 (re-anchor, không lập record mới)

| Chủ đề | evidence_id hiện có | Page |
|---|---|---|
| WACC (mkt-value weights, after-tax debt) + CAPM | `BR-02-benninga5-WACC-001`, `BR-02-benninga5-CAPM-001` | Benninga5 p109, p111 |
| DCF/FCF @ WACC + FCF from consolidated CFS | `BR-02-benninga5-DCF-001` | Benninga5 p89–90, p102–103 |
| Gordon TV (constant-g) | `BR-02-benninga5-GordonTV-001` | Benninga5 p110, p123 |
| IRR = rate where NPV=0 | `BR-02-benninga5-IRR-001` | Benninga5 p58 |
| CAGR = (end/begin)^(1/n)−1 | `BR-02-benninga5-CAGR-001` | Benninga5 p186 |
| Leverage / interest-coverage (risk descriptors) | `BR-02-elton9-Leverage-001` | Elton9 p164 |
| DuPont 3-factor + extended | `BR-02-fnamslx7-DuPont-001` | EXCEL p149–153 |
| DSO / ACP (eq 4-5) | `BR-02-fnamslx7-DSO-001` | EXCEL p138–139 |
| Cash-budget scenario/what-if | `BR-02-fnamslx7-Scenario-001` | EXCEL p126 |
| Probability of negative outcome | `BR-02-fnamslx7-NegNPV-001` | EXCEL p417 |
| Empirical quantile VaR + Semivariance (downside) | `BR-02-tsay-empVaR-001`, `BR-02-elton9-SemiVar-001` | Tsay p298–299, Elton9 p62 |
| **Treynor** (DOMAIN_GAP — thêm `treynorRatio`) | `BR-02-elton9-Treynor-001` | Elton9 p684 |
| **CCC** (NO_EVIDENCE — do-not-trace) | `BR-02-CCC-NOEVID-001` | (none) |
| Kelly f=m/s² (DOMAIN_GAP — drift-sizing ≠ Kelly) | `BR-02-chan-Kelly-001` | Chan p172/190 |

---

## C. Change records sinh ra (WP2 wave 5 — **ghi nhận / trace-only, không đổi logic**)

| change_id | Screen | Thay đổi | Evidence | Scope |
|---|---|---|---|---|
| `CC-W5-CFN-001-03` | CFN-001 | Trace EVA (eq 4-36/4-37) + ROIC (ben5 §4.7) vào `ALGO-003_calculate-EVA`; **ghi variant** "Finora IC = funded (debt+equity) vs book operational (NFA+NWC)" — không đổi logic | `wp5-BEN5-ROIC-001`, `wp5-EXCEL-EVA-001` | evidence-gated, validation-only |
| `CC-W5-CFN-002-02` | CFN-002 | Ghi **UNVERIFIED** cho zone cutoffs 2.99/1.81 (không khớp book public 1.81/2.675 hay private 1.21/2.90) + note Z′ weights khớp eq 4-35 — không đổi logic | `wp5-EXCEL-ZCutoff-001`, `wp5-EXCEL-Zscore-*` (wave 4) | evidence-gated, ghi nhận |
| `CC-W5-TSX-002-01` | TSX-002 | Trace pop % change (concept YoY % Difference From) vào `BR-TSX-006`; **không trace công thức Δ%** (nội bộ) | `wp5-EXCEL-YoY-001` | evidence-gated, ghi nhận |
| `CC-W5-ANL-001-03` | ANL-001 | Gắn trace max drawdown (chan §8.2) + correlation (fn §7) vào `ALGO-ANL-003` — không đổi logic | `wp5-CHAN-Drawdown-001`, `wp5-EXCEL-Correlation-001` | evidence-gated |
| `CC-W5-DAT-005-01` | DAT-005 | Gắn trace cash-budget reconciliation (excel p98) + CFS cash tie (ben5 p165) vào `runReconciliation`; **ghi NO_EVIDENCE** cho row-matchRate (do-not-trace) | `wp5-EXCEL-CashReconBudget-001`, `wp5-BEN5-CashRecon-001`, `wp5-RowRecon-NOEVID-001` | evidence-gated |
| `CC-W5-DAT-002-01` | DAT-002 | Ghi **FINANCIAL_REFERENCE** (statistical outlier Tsay §12.6 + vendor-quality Chan p101) + **NO_EVIDENCE** cho quality-scoring 4-dim & coverage (do-not-trace) | `wp5-TSAY-MissOut-001`, `wp5-CHAN-DataQual-001`, `wp5-Coverage-NOEVID-001`, `wp5-DQMetric-NOEVID-001` | evidence-gated |
| `CC-W5-ANL-001-04` | ANL-001 | **DOMAIN_GAP: Treynor** (cũ, từ wave 1) — nhắc lại để không mất follow-up `treynorRatio` | `BR-02-elton9-Treynor-001` | giữ, chờ quyết |

---

## D. Các điểm cần user / business decision (không tự quyết)

1. ~~**CFN-002 zone cutoffs** (2.99/1.81)~~ — **ĐÃ QUYẾT (user 2026-11-12): giữ cutoff hiện tại 2.99/1.81, đánh dấu UNVERIFIED** (không đổi logic). Label đã ghi tại `CFN/002/a/SPEC.md`, `domain/design.md`, `entity/design.md`, `domain/service/ALGO-001_get-z-score.md` với ref `BR-02-wp5-EXCEL-ZCutoff-001`. Lưu ý: cutoff sách (public 1.81/2.675 · private 1.21/2.90) **không** được dùng cho tới khi có evidence calibration mới.
2. **CFN-001 EVA/ROIC Invested Capital**: book (operational: NFA+NWC+intangibles) vs Finora (funded: debt+equity). Giữ variant (ghi FINANCIAL_REFERENCE) hay đổi? (Wave-3 guardrail "không đổi logic" vẫn áp dụng — ghi nhận, không sửa.)
3. **CFN-102 Monte Carlo**: sách có, Finora chưa → có mở DOMAIN_GAP MC (kể cả) không? (Hiện: reference, không thêm.)
4. **Treynor (ANL-001)**: gap từ wave 1 vẫn open (thêm `treynorRatio`) — cần user approve (evidence-gated).

## E. Tổng kết (số liệu cho report)

- **Concept đã map:** 31 evidence rows (A1: 12 · A2: 8 · A3: 3 · A4: 8; gồm re-anchor wave 1–4 và cross-ref).
- **VERIFIED:** 16 · **FINANCIAL_REFERENCE:** 10 · **UNVERIFIED (policy nội bộ, giữ):** 1 (Z-cutoffs) · **NO_EVIDENCE (do-not-trace):** 4 (coverage, DQ-scoring, row-matchRate, provenance/normalization). TTM: không có trong corpus — ghi nhận, không bịa.
- **Mismatch Finora↔sách chính:** ① Z-score zone cutoffs (2.99/1.81 vs book 2.675/1.81·2.90/1.21) ② EVA/ROIC invested-capital definition (funded vs operational) ③ CCC & DAT quality/coverage/provenance = nội bộ (do-not-trace).
- **Không bịa:** mọi NO_EVIDENCE đã grep xác nhận "không có trong corpus"; mọi page đã `pdftotext -f N -l N` cross-check.
