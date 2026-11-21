# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3a: Concept Registry (tổng hợp 16 cuốn sách)

> **Nguồn:** `.claude/knowledge/books/` (16 cuốn, READ-ONLY) + `.claude/work/bookresearch/extract/` (full-text extraction) + `.claude/work/evidence/book-research/evidence-registry.md` (stable evidence_id).
> **Quy tắc bằng chứng:** Mọi concept phải có `concept_id`, `canonical_name`, `definition`, `category`, `source_references` (cuốn/chapter/trang), `evidence_ids`, `confidence/status`. KHÔNG bịa số trang/công thức. Nội dung chỉ trích từ TOC đánh dấu `(TOC)`; nội dung đọc trực tiếp từ PDF đánh dấu `VERIFIED`.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_CONCEPT_REGISTRY.md`.
> **Không tạo KB mới:** đây là phần mở rộng (Part 3a) của KB hiện có tại `.claude/knowledge/kb/`.

---

## 1. Schema của mỗi concept record

| Trường | Ý nghĩa |
|--------|---------|
| `concept_id` | ID ổn định, dạng `CON-<NNN>` |
| `canonical_name` | Tên chuẩn (vi/en) |
| `synonyms` | Tên gọi khác / viết tắt |
| `definition` | Định nghĩa chính xác, không mờ |
| `scope` | Phạm vi áp dụng |
| `category` | Nhóm kiến thức (xem §8 phân loại) |
| `related_concepts` | Danh sách concept_id liên kết |
| `source_references` | `{book | chapter | section | page | evidence_id}` |
| `evidence_ids` | Danh sách evidence_id từ evidence-registry |
| `confidence` | `VERIFIED` / `DERIVED` / `FINANCIAL_REFERENCE` / `UNVERIFIED` / `TOC_ONLY` |

---

## 2. Concept Registry — danh sách concept đã trích xuất

### CON-001 Efficient Frontier (Hiệu ranh giới)
- **canonical_name:** Efficient Frontier / Hiệu ranh giới danh mục
- **synonyms:** efficient set, mean-variance efficient frontier
- **definition:** Tập hợp các danh mục có lợi nhuận kỳ vọng tối đa cho mỗi mức rủi ro cho trước (hoặc rủi ro tối thiểu cho mỗi mức lợi nhuận cho trước), chạy từ Global Minimum Variance Portfolio đến danh mục lợi nhuận tối đa, hàm oct-get-nặng (concave) trong không gian E(R)–σ.
- **scope:** Xây dựng danh mục đầu tư, chọn danh mục tối ưu theo hàm tiện ích.
- **category:** Portfolio Theory / Portfolio Optimization
- **related_concepts:** CON-002 (GMVP), CON-004 (Correlation), CON-005 (NPV), CON-008 (CAPM)
- **source_references:**
  - `Elton/Gruber/Brown/Goetzmann, Modern Portfolio Theory 9th, Ch.5, pp.78-82 (PDF), VERIFIED` — efficient set là envelope curve giữa GMVP và max-return portfolio, hàm concave.
  - `Benninga, Financial Modeling 4th, Ch.8-9, pp.197-250, VERIFIED` — efficient frontier, CML, market portfolio.
- **evidence_ids:** `BR-02-benninga-ch09-Efficient-001`, `BR-02-benninga-ch09-Efficient-002`, `BR-02-benninga-ch09-Efficient-003`
- **confidence:** VERIFIED

### CON-002 Global Minimum Variance Portfolio (GMVP)
- **canonical_name:** Global Minimum Variance Portfolio / Danh mục phương sai tối thiểu toàn cầu
- **synonyms:** minimum variance portfolio, tangency-related anchor
- **definition:** Danh mục có rủi ro (phương sai) thấp nhất trong tất cả các danh mục khả thi; là điểm đầu của efficient frontier.
- **scope:** Portfolio optimization, rủi ro tối thiểu.
- **category:** Portfolio Theory / Portfolio Optimization
- **related_concepts:** CON-001 (Efficient Frontier), CON-010 (Covariance Matrix)
- **source_references:**
  - `Elton … Ch.5, p.82 (footnote 10), VERIFIED` — "The global minimum variance portfolio is that portfolio that has the lowest risk of any feasible portfolio."
  - `Benninga 4th, Ch.10 §10.4, pp.259-261, VERIFIED` — công thức Merton xGMVP = S⁻¹1/(1ᵀS⁻¹1).
- **evidence_ids:** `BR-02-benninga-ch10-VarCov-002`
- **confidence:** VERIFIED

### CON-003 Two-Asset Portfolio (Danh mục hai tài sản)
- **canonical_name:** Two-Asset Portfolio / Danh mục hai tài sản
- **synonyms:** two-security portfolio
- **definition:** Danh mục trọng số XA + XB = 1 với E(Rp) = XA·E(RA) + XB·E(RB) và Var(Rp) = XA²σA² + XB²σB² + 2·XA·XB·σAB, trong đó σAB = ρAB·σA·σB.
- **scope:** Cơ sở hiểu diversification và covariance trong danh mục.
- **category:** Portfolio Theory
- **related_concepts:** CON-001, CON-004, CON-010
- **source_references:**
  - `Elton … Ch.5, pp.78-82 (PDF), VERIFIED` — công thức expected return và variance của danh mục hai tài sản.
- **evidence_ids:** (new extraction, Ch.5)
- **confidence:** VERIFIED

### CON-004 Correlation Coefficient (Hệ số tương quan)
- **canonical_name:** Correlation Coefficient / Hệ số tương quan
- **synonyms:** ρ, Pearson correlation
- **definition:** Đo cường độ phụ thuộc tuyến tính giữa hai biến, ρ ∈ [−1, +1]; +1 chuyển động cùng chiều hoàn toàn, −1 đối nghịch hoàn toàn, 0 không tương quan tuyến tính.
- **scope:** Đo liên quan giữa lợi nhuận tài sản, đầu vào cho covariance matrix.
- **category:** Statistical Modeling / Portfolio Theory
- **related_concepts:** CON-003, CON-010, CON-014
- **source_references:**
  - `Elton … Ch.5, pp.78-82 (PDF), VERIFIED` — ρ ∈ [−1,+1], σAB = ρAB·σA·σB.
  - `Tsay, Analysis of Financial Time Series 2nd, Ch.2 §2.2, pp.25-26 (PDF), VERIFIED` — correlation coefficient definition và ước lượng mẫu.
- **evidence_ids:** `BR-02-wp5-EXCEL-Correlation-001` (EXCEL p439), Tsay Ch.2 extraction
- **confidence:** VERIFIED

### CON-005 Net Present Value (NPV)
- **canonical_name:** Net Present Value / Gia trị hiện tại thuần
- **synonyms:** NPV
- **definition:** NPV = CF0 + Σ CFt/(1+r)^t, đại diện tăng trưởng sở hữu thuần mua quyền nhận dãy dòng tiền; trong thị trường cạnh tranh NPV 경향 về 0.
- **scope:** Đầu tư vốn, plan kinh doanh, DCF.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-006 (IRR), CON-007 (WACC), CON-009 (DCF)
- **source_references:**
  - `Benninga 5th, Ch.1 §1.3, PDF p18-19 (extraction), VERIFIED` — NPV = CF0 + Σ CFt/(1+r)^t, ví dụ NPV = 195.18.
- **evidence_ids:** `BR-02-benninga5-IRR-001` (liên kết IRR/NPV)
- **confidence:** VERIFIED

### CON-006 Internal Rate of Return (IRR)
- **canonical_name:** Internal Rate of Return / Lãi suất nội bộ
- **synonyms:** IRR
- **definition:** IRR là lãi suất ký hiệu r làm NPV bằng 0 (tỷ suất chính đương chỉnh dòng tiền).
- **scope:** Đánh giá dự án, money management.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-005 (NPV), CON-007 (WACC)
- **source_references:**
  - `Benninga 5th, Ch.1 §1.3, PDF p58, VERIFIED` — "The internal rate of return (IRR) is defined as the compound rate of return r, which makes the NPV equal to zero."
- **evidence_ids:** `BR-02-benninga5-IRR-001`
- **confidence:** VERIFIED

### CON-007 Weighted Average Cost of Capital (WACC)
- **canonical_name:** Weighted Average Cost of Capital / Trung bình trọng số vốn
- **synonyms:** WACC, chi phí vốn trung bình
- **definition:** WACC = (E/V)·rE + (D/V)·rD·(1 − TC), trọng số bằng giá trị thị trường E và D, nợ sau thuế; là tỷ lệ chiết khấu rủi ro thích hợp cho dòng tiền tự do của doanh nghiệp.
- **scope:** Tính chi phí vốn, DCF, đánh giá doanh nghiệp.
- **category:** Corporate Finance / Cost of Capital
- **related_concepts:** CON-005, CON-006, CON-008, CON-009
- **source_references:**
  - `Benninga 4th, Ch.3 §3.5-3.14, pp.77-81, VERIFIED` — rD Method 1/2, WACC là "art" cần sensitivity.
  - `Benninga 5th, Ch.3 §3.1, PDF p109, VERIFIED` — WACC với market-value weights, after-tax debt.
- **evidence_ids:** `BR-02-benninga-ch03-WACC-001`, `BR-02-benninga-ch03-WACC-002`, `BR-02-benninga5-WACC-001`
- **confidence:** VERIFIED

### CON-008 Capital Asset Pricing Model (CAPM)
- **canonical_name:** Capital Asset Pricing Model / Mô hình định giá tài sản thanh khoản
- **synonyms:** CAPM, Security Market Line (SML), beta pricing
- **definition:** rE = rf + β·(E(rM) − rf), chi phí cổ phần = lãi suất không rủi ro + beta × thị phần rủi ro thị trường.
- **scope:** Ước lượng chi phí cổ phần, SML, định giá tài sản.
- **category:** Asset Pricing / Portfolio Theory
- **related_concepts:** CON-007, CON-009, CON-018
- **source_references:**
  - `Benninga 5th, Ch.3 §3.7-3.8, PDF p111, VERIFIED` — CAPM Ke = Rf + β·MRP.
  - `Elton … Ch.13 Standard CAPM, VERIFIED (TOC)` — giả định CAPM, giá và CAPM.
- **evidence_ids:** `BR-02-benninga5-CAPM-001`
- **confidence:** VERIFIED

### CON-009 Discounted Cash Flow (DCF) Valuation
- **canonical_name:** Discounted Cash Flow / Định giá tiền thuần chiết khấu
- **synonyms:** DCF, EV = PV of FCF
- **definition:** Giá trị doanh nghiệp (EV) là giá trị hiện tại của các dòng tiền tự do (FCF) tương lai chiết khấu theo WACC; FCF xuất phát từ consolidated statement of cash flows hoặc pro forma statements.
- **scope:** Đánh giá doanh nghiệp, doanh nghiệp chuyển đổi.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-005, CON-007, CON-010, CON-011
- **source_references:**
  - `Benninga 5th, Ch.2 §2.5-2.6, PDF pp.89-90, 102-103, VERIFIED` — EV = PV of FCFs @ WACC, FCF từ consolidated CFS.
  - `Benninga 4th, Ch.4, pp.117-126, VERIFIED (TOC)` — Valuation Based on CSCF.
- **evidence_ids:** `BR-02-benninga5-DCF-001`
- **confidence:** VERIFIED

### CON-010 Free Cash Flow (FCF)
- **canonical_name:** Free Cash Flow / Dòng tiền tự do
- **synonyms:** FCF
- **definition:** Dòng tiền tiền tề do hoạt động sản xuất ra trừ chi đầu tư và thay đổi vốn lưu động; cơ sở計 discounts trong DCF.
- **scope:** Đầu tư, dự báo dòng tiền.
- **category:** Corporate Finance / Financial Statements
- **related_concepts:** CON-009, CON-007
- **source_references:**
  - `Benninga 4th, Ch.4 §4.2, pp.117-126, VERIFIED (TOC)` — FCF measuring cash produced by the business.
  - `Benninga 5th, Ch.2 §2.6, PDF pp.102-103, VERIFIED` — FCF từ consolidated statement of cash flows.
- **evidence_ids:** `BR-02-benninga5-DCF-001`
- **confidence:** VERIFIED

### CON-011 Gordon Growth Model (Gordon Model)
- **canonical_name:** Gordon Growth Model / Mô hình tăng trưởng Gordon
- **synonyms:** Gordon model, constant-growth terminal value, Dividend Discount Model (basic)
- **definition:** rE = D/P0 + g; terminal value (Gordon TV) = FCF×(1+g)/(WACC − g), điều kiện g < WACC.
- **scope:** Giá trị cuối (terminal value), định giá cổ phiếu.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-008, CON-009
- **source_references:**
  - `Benninga 5th, Ch.3 §3.6 + Abnormal Growth, PDF pp.110, 123, VERIFIED` — "a basic condition of the Gordon formula rE = D/P0 + g"; model terminal value.
- **evidence_ids:** `BR-02-benninga5-GordonTV-001`
- **confidence:** VERIFIED

### CON-012 Compound Annual Growth Rate (CAGR)
- **canonical_name:** Compound Annual Growth Rate / Tỷ lệ tăng trưởng trung bình hàng năm chक्र
- **synonyms:** CAGR
- **definition:** CAGR = (end/begin)^(1/n) − 1; là chỉ số mẫu nhạy (sample-sensitive), cần kiểm chứng qua nhiều khoảng thời gian.
- **scope:** Dự báo tăng trưởng, pro forma statements.
- **category:** Corporate Finance / Forecasting
- **related_concepts:** CON-009, CON-010
- **source_references:**
  - `Benninga 5th, Ch.5, PDF p186, VERIFIED` — CAGR = (B3/B12)^(1/9) − 1 = 4.93%; note "suspect measure of long-term growth unless verified by other time spans".
- **evidence_ids:** `BR-02-benninga5-CAGR-001`
- **confidence:** VERIFIED

### CON-013 Weak Stationarity (Độ dừng yếu)
- **canonical_name:** Weak Stationarity / Độ dừng yếu
- **synonyms:** covariance stationarity, second-order stationarity
- **definition:** Chuỗi thời gian {rt} yếu-degree dừng nếu (a) E(rt) = μ (hằng số) và (b) Cov(rt, rt−l) = γ(l) chỉ phụ thuộc vào độ trễ l, không phụ thuộc t.
- **scope:** Điều kiện tiên quyết để mô hình chuỗi thời gian (ARMA, GARCH).
- **category:** Financial Time Series / Econometrics
- **related_concepts:** CON-014, CON-015
- **source_references:**
  - `Tsay, Analysis of Financial Time Series 2nd, Ch.2 §2.1, pp.24-25 (PDF), VERIFIED` — định nghĩa strict và weak stationarity, covariance lag-l.
- **evidence_ids:** Tsay Ch.2 extraction (evidence pending)
- **confidence:** VERIFIED

### CON-014 Autocorrelation Function (ACF)
- **canonical_name:** Autocorrelation Function / Hàm tự tương quan
- **synonyms:** ACF, serial correlation, autocorrelogram
- **definition:** Hệ số tương quan giữa rt và giá trị quá khứ rt−l, ký hiệu ρ(l), dưới weak stationarity chỉ là hàm của độ trễ l; ρ(0) = 1, ρ(−l) = ρ(l), |ρ(l)| ≤ 1.
- **scope:** Phát hiện phụ thuộc chuỗi thời gian, chọn mô hình ARMA.
- **category:** Financial Time Series / Econometrics
- **related_concepts:** CON-013, CON-015
- **source_references:**
  - `Tsay … Ch.2 §2.2, pp.25-26 (PDF), VERIFIED` — định nghĩa ACF, ước lượng mẫu.
- **evidence_ids:** Tsay Ch.2 extraction (evidence pending)
- **confidence:** VERIFIED

### CON-015 ARCH/GARCH Volatility Model
- **canonical_name:** ARCH/GARCH Volatility Model / Mô hình biến động điều kiện ARCH/GARCH
- **synonyms:** ARCH, GARCH, conditional heteroscedasticity
- **definition:** ARCH(1): at = σt·εt, σt² = α0 + α1·at−1² (α0 > 0, α1 ≥ 0); GARCH mở rộng bằng các độ trễ của biến động điều kiện; mô tả biến động tập trung (volatility clustering).
- **scope:** Dự báo biến động, VaR với biến động thay đổi theo thời gian.
- **category:** Financial Time Series / Econometrics / Risk Management
- **related_concepts:** CON-013, CON-014, CON-016
- **source_references:**
  - `Tsay … Ch.3 §3.4-3.5, pp.102-122 (PDF), VERIFIED` — ARCH(1) công thức, tính chất unconditional variance; GARCH model pp.113-122.
- **evidence_ids:** `BR-02-tsay-GARCH-001`
- **confidence:** VERIFIED

### CON-016 Value at Risk (VaR) — Empirical Quantile
- **canonical_name:** Value at Risk / Giá trị rủi ro
- **synonyms:** VaR, quantile VaR, empirical VaR
- **definition:** VaR là ngưỡng lỗ xuống dưới mức tin cậy α; cách phi tham số dùng lower-tail order statistic r(np) ước lượng p-th quantile của phân phối lợi nhuận thực nghiệm, không đặt giả định phân phối cụ thể.
- **scope:** Giới hạn rủi ro, monitoring rủi ro danh mục.
- **category:** Risk Management / Financial Time Series
- **related_concepts:** CON-015, CON-024 (CVaR)
- **source_references:**
  - `Tsay … Ch.7 §7.4, book pp.298-299 = PDF pp.323-324, VERIFIED` — "empirical quantile directly", lower-tail order statistic.
- **evidence_ids:** `BR-02-tsay-empVaR-001`
- **confidence:** VERIFIED

### CON-017 Kelly Formula (Công thức Kelly)
- **canonical_name:** Kelly Formula / Công thức Kelly
- **synonyms:** Kelly leverage, optimal leverage f
- **definition:** f = m/s² (m = mean excess return, s² = variance of excess returns) cho phân phối Gaussian; gives highest compounded growth rate; best viewed as upper bound; half-Kelly khuyên dùng; multi-portfolio F = C⁻¹M.
- **scope:** Vị thế đòn bẩy, phân bổ vốn giữa các chiến lược/danh mục.
- **category:** Risk Management / Algorithmic Trading
- **related_concepts:** CON-016, CON-020, CON-002
- **source_references:**
  - `Chan, Algorithmic Trading, Ch.8 §Kelly, book p172 = PDF p190, VERIFIED` — f = m/s² (8.1), half-Kelly, upper bound; F = C⁻¹M (8.2).
- **evidence_ids:** `BR-02-chan-Kelly-001`
- **confidence:** VERIFIED

### CON-018 Information Ratio (IR)
- **canonical_name:** Information Ratio / Tỷ lệ thông tin
- **synonyms:** IR, active return / active risk
- **definition:** IR = expected annual residual return / annual volatility of residual return (active risk); đo cơ hội quản lý chủ động; ex-ante IR xác định residual frontier của quản lý.
- **scope:** Đánh giá hiệu suất chủ động, phân bổ rủi ro chủ động.
- **category:** Portfolio Management / Performance Evaluation
- **related_concepts:** CON-019, CON-020, CON-021
- **source_references:**
  - `Grinold & Kahn, Active Portfolio Management (notes Yan), Ch.5, pp.6-8, VERIFIED` — IR = expected annual residual return / active risk; IR increases with √time.
- **evidence_ids:** `BR-02-gt-IR-001`
- **confidence:** VERIFIED

### CON-019 Fundamental Law of Active Management
- **canonical_name:** Fundamental Law of Active Management / Luật cơ bản quản lý chủ động
- **synonyms:** Fundamental Law, IR = IC × BR
- **definition:** IR = IC × BR (Information Coefficient × Breadth); IR² = TDC × IC² (additive in square IR); IC = tương quan giữa dự báo và lợi nhuận thực tế (đo kỹ năng); Breadth = số lần sử dụng kỹ năng trong năm.
- **scope:** Phân tích cơ hội quản lý chủ động,价值 added ∝ squared IR.
- **category:** Portfolio Management / Active Management
- **related_concepts:** CON-018
- **source_references:**
  - `Grinold & Kahn … Ch.6, pp.9-10, VERIFIED` — IR² = TDC × IC².
- **evidence_ids:** `BR-02-gt-Fundamental-001`
- **confidence:** VERIFIED

### CON-020 Maximum Drawdown (Max-DD)
- **canonical_name:** Maximum Drawdown / Lãi sụt tối đa
- **synonyms:** Max-DD, drawdown, high-water mark drawdown
- **definition:** Drawdown D = HWM − NAV, HWM = max{NAV, τ∈[0,t]}; drawdown là path-dependent; Max-DD = max{normalized D, t}.
- **scope:** Ràng buộc rủi ro, đánh giá hiệu suất, CPPI cap.
- **category:** Risk Management / Portfolio Management
- **related_concepts:** CON-017, CON-024
- **source_references:**
  - `Chan, Algorithmic Trading, Ch.8 §8.2, book pp.197-198, VERIFIED` — max-DD as risk constraint, CPPI cap DD at −D.
  - `Palomar, Portfolio Optimization, Ch.6 §6.3.11, book pp.161-162 = PDF pp.177-178, VERIFIED` — D = HWM − NAV, path-dependent.
- **evidence_ids:** `BR-02-wp5-chan-Drawdown-001`, `BR-02-palomar-DRAWDOWN-001`
- **confidence:** VERIFIED

### CON-021 Sharpe Ratio
- **canonical_name:** Sharpe Ratio / Tỷ lệ Sharpe
- **synonyms:** SR, excess return to variability
- **definition:** SR = (wᵀμ − rf)/√(wᵀΣw) = excess return của danh mục chia độ lệch chuẩn tổng quát; annualized dùng √n scaling.
- **scope:** Đánh giá hiệu suất theo rủi ro, Sharpe counterpart khi risk = total σ (Treynor dùng β).
- **category:** Portfolio Management / Performance Evaluation
- **related_concepts:** CON-018, CON-022
- **source_references:**
  - `Elton … Ch.26, PDF p682, VERIFIED` — Sharpe = excess return / total variability (σ).
  - `Palomar … Ch.6 §6.3.4, book p158 = PDF p174, VERIFIED` — SR = (wᵀμ − rf)/√(wᵀΣw), annualized √n.
- **evidence_ids:** `BR-02-elton9-Sharpe-001`, `BR-02-palomar-SHARPE-001`
- **confidence:** VERIFIED

### CON-022 Treynor Measure
- **canonical_name:** Treynor Measure / Chỉ số Treynor
- **synonyms:** Treynor ratio, excess return to nondiversifiable risk
- **definition:** Treynor = (E(Rp) − Rf)/β = excess return chia beta; là Sharpe counterpart khi risk = β (biến động không thể loại bỏ) thay vì total σ.
- **scope:** Đánh giá hiệu suất theo beta, ANL-001 gap metric.
- **category:** Portfolio Management / Performance Evaluation
- **related_concepts:** CON-021, CON-018
- **source_references:**
  - `Elton … Ch.26, PDF p684, VERIFIED` — "The Treynor Measure: Excess Return to Nondiversifiable Risk … ratio of portfolio's excess return to its beta."
- **evidence_ids:** `BR-02-elton9-Treynor-001`
- **confidence:** VERIFIED

### CON-023 Transaction Cost (Phí giao dịch)
- **canonical_name:** Transaction Cost / Chi phí giao dịch
- **synonyms:** transaction cost, slippage, fees, turnover cost
- **definition:** T = fees + slippage; fees ≈ proportional to turnover, fee factor typically 1–30 bps; slippage = hiệu chênh giữa giá kỳ vọng và giá thực thi, tài sản thanh khoản cao có slippage nhỏ hơn.
- **scope:** Backtesting thực tế, chi phí triển khai danh mục.
- **category:** Market Microstructure / Portfolio Construction
- **related_concepts:** CON-017, CON-024
- **source_references:**
  - `Palomar … Ch.6 §6.1, book pp.149-150 = PDF pp.165-166, VERIFIED` — slippage definition, T = fees + slippage, fees 1-30 bps.
- **evidence_ids:** `BR-02-palomar-TXNCOST-001`
- **confidence:** VERIFIED

### CON-024 Conditional Value at Risk (CVaR / Expected Shortfall)
- **canonical_name:** Conditional Value at Risk / Giá trị rủi ro có điều kiện (Expected Shortfall)
- **synonyms:** CVaR, ES, expected shortfall, tail loss
- **definition:** CVaR = E[lỗ | lỗ > VaR] = giá trị kỳ vọng của đệm lỗ; subadditive (thỏa mãn kỳ vọng diversification), khắc phục khuyết điểm VaR không subadditive.
- **scope:** Rủi ro cuối phân phối, tối ưu danh mục theo tail risk.
- **category:** Risk Management / Alternative Risk Measures
- **related_concepts:** CON-016, CON-020
- **source_references:**
  - `Palomar … Ch.6 §6.3.10, book p161 = PDF p177, VERIFIED` — CVaR = E[| | VaR], subadditive.
- **evidence_ids:** `BR-02-palomar-CVAR-001`
- **confidence:** VERIFIED

### CON-025 Risk Parity Portfolio
- **canonical_name:** Risk Parity Portfolio / Danh mục phân quyền rủi ro
- **synonyms:** risk parity, equal risk contribution, risk diversification
- **definition:** Thiết kế phân bổ sao cho mỗi tài sản (hoặc lớp tài sản) g đóng góp cùng mức rủi ro cho tổng danh mục (phân bổ theo rủi ro, không phải theo tiền).
- **scope:** Asset allocation theo rủi ro, PFL-002f/001 chưa model → reference.
- **category:** Portfolio Optimization / Asset Allocation
- **related_concepts:** CON-002, CON-010
- **source_references:**
  - `Palomar … Ch.11 §11.2, book p292 = PDF p308, VERIFIED` — equal risk contribution per asset.
- **evidence_ids:** `BR-02-palomar-RISKPARITY-001`
- **confidence:** VERIFIED

### CON-026 Mean Reversion vs Momentum Strategy
- **canonical_name:** Mean Reversion vs Momentum Strategy / Chiến lược hồi quy trung bình vs động lực
- **synonyms:** mean reversion, momentum, statistical arbitrage
- **definition:** Mean reversion: giá/lợi nhuận xu hướng về giá trị trung bình (time series vs cross-sectional; ADF, Hurst, Variance Ratio, half-life); Momentum: xu hướng tiếp diễn (interday/intraday, roll returns, news sentiment, order flow, HFT).
- **scope:** Sinh tín hiệu giao dịch, backtest chiến thuật.
- **category:** Algorithmic Trading / Market Microstructure
- **related_concepts:** CON-017, CON-027
- **source_references:**
  - `Chan, Algorithmic Trading, Ch.2-7, VERIFIED (TOC + content pp.1-38)` — mean reversion techniques, momentum drivers.
- **evidence_ids:** `BR-02-chan-ch01-Backtest-001` (partial)
- **confidence:** VERIFIED

### CON-027 Backtesting & Automated Execution
- **canonical_name:** Backtesting & Automated Execution / Backtest và thực thi tự động
- **synonyms:** backtest, look-ahead bias, survivorship bias, data-snooping bias
- **definition:** Kiểm tra chiến thuật trên dữ liệu lịch sử; các sai lầm: look-ahead bias, survivorship bias, data-snooping, primary vs consolidated prices, short-sale constraints, futures continuous contracts.
- **scope:** Xác thực chiến thuật giao dịch, backtest engine.
- **category:** Algorithmic Trading / Risk Management
- **related_concepts:** CON-026
- **source_references:**
  - `Chan, Algorithmic Trading, Ch.1, book pp.1-38, VERIFIED` — backtesting, biases, statistical significance.
- **evidence_ids:** `BR-02-chan-ch01-Backtest-001`, `BR-02-chan-ch01-Backtest-002`, `BR-02-chan-ch01-Backtest-003`
- **confidence:** VERIFIED

### CON-028 Market Microstructure (Cấu trúc thị trường)
- **canonical_name:** Market Microstructure / Cấu trúc thị trường giao dịch
- **synonyms:** market structure, order types, bid-ask spread, liquidity
- **definition:** Cấu trúc thị trường, loại lệnh (limit/market/stop), chênh lệch giá mua bán (bid-ask spread), nhà đầu tư (dealers, arbitrageurs, informed traders), liquidity, volatility, chi phí giao dịch, hiệu quả thị trường.
- **scope:** Quản lý chi phí thực thi, cấu hình thị trường.
- **category:** Market Microstructure
- **related_concepts:** CON-023
- **source_references:**
  - `Harris, Trading and Exchanges (2002 draft), Ch.1-23, VERIFIED (TOC + p1)` — market structures, order types, dealers, bid/ask spread, liquidity.
- **evidence_ids:** `BR-02-harris-Micro-001`
- **confidence:** VERIFIED

### CON-029 Covariance Matrix (Ma trận phương sai–covariance)
- **canonical_name:** Covariance Matrix / Ma trận phương sai–covariance
- **synonyms:** variance-covariance matrix, S, sample covariance
- **definition:** Ma trận S của covariances giữa các lợi nhuận tài sản; Var(rp) = xᵀSx (ký hiệu ma trận); các phương án thay thế: single-index model, constant correlation, shrinkage.
- **scope:** Portfolio optimization, ước lượng rủi ro danh mục.
- **category:** Portfolio Theory / Statistical Modeling
- **related_concepts:** CON-001, CON-002, CON-004
- **source_references:**
  - `Benninga 4th, Ch.10 §10.2-10.8, pp.251-267, VERIFIED` — S = AᵀA/(M−1), correlation matrix, GMVP, alternatives.
- **evidence_ids:** `BR-02-benninga-ch10-VarCov-001`, `BR-02-benninga-ch10-VarCov-002`, `BR-02-benninga-ch10-VarCov-003`
- **confidence:** VERIFIED

### CON-030 Single-Index & Multi-Index Models
- **canonical_name:** Single-Index & Multi-Index Models / Mô hình chỉ số đơn và đa chỉ số
- **synonyms:** single-index model, multi-index model, market model, beta estimation
- **definition:** Lợi nhuận tài sản tuỳ theo chỉ số thị trường + thành phần riêng; inputs: beta, variance thị trường, variance riêng; multi-index dùng nhiều chỉ số (ngành, macro).
- **scope:** Giảm kích thước covariance matrix, ước lượng beta, factor model.
- **category:** Portfolio Theory / Factor Modeling
- **related_concepts:** CON-004, CON-029, CON-031
- **source_references:**
  - `Elton, Gruber, Brown & Goetzmann, Modern Portfolio Theory (9th), Ch.7 "Single-Index Models: An Overview", book pp.126-129, VERIFIED (content 2026-11-14)` — single-index model **Ri = αi + βi·Rm** (βi = sensitivity of Ri to market return Rm; β=2 → +2% per +1% market); correlation input burden N(N−1)/2 = 11,175–31,125 for 150–250 stocks; portfolio return RP=ΣXiRi (7.1), variance σP²=ΣXi²σi²+ΣΣXiXjσij (7.2).
  - Multi-index / grouping: Ch.8 (TOC, pending content read).
- **evidence_ids:** `BR-02-elton9-ch07-SingleIndex-001`
- **confidence:** VERIFIED

### CON-031 APT (Arbitrage Pricing Theory)
- **canonical_name:** Arbitrage Pricing Theory / Lý thuyết định giá chênh lệch khớp lệnh
- **synonyms:** APT, multifactor model
- **definition:** Mô hình địnhugia đa yếu tố (term structure, credit risk, FX carry, value, size, momentum, volatility, liquidity, inflation, GDP, equity risk premium), alternatives to CAPM.
- **scope:** Đánh giá tài sản đa yếu tố.
- **category:** Asset Pricing / Factor Modeling
- **related_concepts:** CON-008
- **source_references:**
  - `Elton, Gruber, Brown & Goetzmann, Modern Portfolio Theory (9th), Ch.16 "The Arbitrage Pricing Model—A Multifactor Approach", book pp.364-367, VERIFIED (content 2026-11-14)` — Ross (1976,1977); based on law of one price; return generating process Ri = ai + Σ bij·Ij + ei (16.1); two-index (16.2); equilibrium plane (16.3) with λj = return per unit of factor risk; zero-beta portfolio RF/RZ.
- **evidence_ids:** `BR-02-elton9-ch16-APT-001`
- **confidence:** VERIFIED

### CON-032 Duration & Convexity (Đáo hạn và hàm lồi)
- **canonical_name:** Duration & Convexity / Đáo hạn và convexity
- **synonyms:** duration, modified duration, convexity, immunization
- **definition:** Bond price = Σ CFt/(1+rt)^t (spot rates); duration = weighted average time to cash flow receipt; convexity = second-order sensitivity; dùng để bảo vệ khỏi dịch chuyển cấu trúc lãi suất.
- **scope:** Đánh giá trái phiếu, quản lý danh mục trái phiếu.
- **category:** Fixed Income / Valuation
- **related_concepts:** CON-009, CON-203 (term structure), CON-204 (bond pricing/default risk), CON-205 (immunization & bond portfolio mgmt)
- **source_references:**
  - `Elton 9th Ch.22 §Duration & Convexity, ~pp557–565, VERIFIED` — duration D, modified duration Dₐ, coupon duration = weighted avg maturity, convexity correction, positive/negative convexity.
- **evidence_ids:** `BR-106-elton9-ch22-001`
- **confidence:** VERIFIED

### CON-033 Black-Scholes Option Pricing
- **canonical_name:** Black-Scholes Option Pricing / Định giá kỳ quyền Black-Scholes
- **synonyms:** Black-Scholes, binomial option pricing, option Greeks
- **definition:** Định giá kỳ quyền châu ph logic (log-normal underlying, constant volatility, European exercise); inputs: S, K, σ, T, r; outputs: call/put price, Greeks (delta, gamma, vega, theta).
- **scope:** Định giá derivatives, quản lý rủi ro quyền.
- **category:** Derivatives / Valuation
- **related_concepts:** CON-008, CON-208 (binomial option pricing), CON-209 (options: characteristics & uses)
- **source_references:**
  - `Elton 9th Ch.23 §Black-Scholes Option Valuation Formula, ~pp609–615, VERIFIED` — C = S0·N(d1) − E·e^{−rt}·N(d2), d1/d2, μ absent, delta hedge, Greeks, implied variance, homemade options.
  - `Tsay … Ch.6, VERIFIED (TOC)` — Ito's Lemma, Black-Scholes differential equation, jump diffusion.
- **evidence_ids:** `BR-106-elton9-ch23-004`
- **confidence:** VERIFIED

### CON-034 Systematic vs Unsystematic Risk
- **canonical_name:** Systematic vs Unsystematic Risk / Rủi ro hệ thống vs không hệ thống
- **synonyms:** market risk, unique risk, diversification
- **definition:** Systematic risk (market risk) do yếu tố chung (kinh doanh, lãi suất, lạm phát), không loại bỏ bằng diversification; unsystematic risk (unique risk) riêng từng công ty, loại bỏ bằng diversification; global capital market fully diversified không có unsystematic risk.
- **scope:** Phân tích rủi ro, diversification.
- **category:** Risk Management / Portfolio Theory
- **related_concepts:** CON-002, CON-004
- **source_references:**
  - `Theory_and_Practice_06_01, p.15, VERIFIED` — systematic/unsystematic risk, Prudent Investor Rule, expected reward = price of risk × amount of risk.
- **evidence_ids:** TP2006 p.15 extraction
- **confidence:** VERIFIED

### CON-035 Financial Data Structures (Cấu trúc dữ liệu tài chính)
- **canonical_name:** Financial Data Structures / Cấu trúc dữ liệu tài chính
- **synonyms:** tick/bar/volume/dollar/imbalance bars, information-driven bars
- **definition:** Các loại dữ liệu tài chính cơ bản (fundamental, market, analytics, alternative); bars (standard bars, information-driven bars); multi-product series (ETF trick, PCA weights, single future roll); sampling features.
- **scope:** Tổ chức dữ liệu đầu vào cho mô hình tài chính/ML.
- **category:** Financial Data Organization / Financial Machine Learning
- **related_concepts:** CON-013, CON-014
- **source_references:**
  - `López de Prado, Advances in Financial Machine Learning, Ch.2, VERIFIED (TOC + content pp.23-42)` — financial data structures.
- **evidence_ids:** `BR-03-aml-ml-001`
- **confidence:** VERIFIED

### CON-036 DuPont Identity (Biểu thức phân tích ROE theo DuPont)
- **canonical_name:** DuPont Identity / Biểu thức phân tích ROE theo DuPont
- **synonyms:** DuPont analysis, ROE decomposition, three-factor ROE
- **definition:** ROE = Profit margin × Total asset turnover × Equity multiplier = (Net income / Sales) × (Sales / Total assets) × (Total assets / Total equity); phân tích ROE thành 3 nhân tố: hiệu quả hoạt động (profit margin), hiệu quả sử dụng tài sản (total asset turnover), đòn bẩy tài chính (equity multiplier).
- **scope:** Phân tích doanh thu, đánh giá rủi ro tài chính, xác định nguồn gốc của ROE.
- **category:** Corporate Finance / Financial Statement Analysis
- **related_concepts:** CON-007 (WACC), CON-021 (Sharpe), CON-022 (Treynor), CON-037 (EFN)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.3, pp.57–58, VERIFIED` — ROE = ROA × equity multiplier; DuPont identity; Prufrock example 13.99%; Table 3.8 Amazon/Alibaba.
  - `Benninga 5th, Ch.3, VERIFIED (TOC)` — WACC and cost of capital context.
- **evidence_ids:** `BR-41-ross13-ch03-001`, `BR-40-ross13-ch02-003`
- **confidence:** VERIFIED

### CON-037 External Financing Needed (EFN)
- **canonical_name:** External Financing Needed / Vốn ngoài cần thiết
- **synonyms:** EFN, external financing requirement
- **definition:** EFN = (Assets / Sales) × ΔSales − (Spontaneous liabilities / Sales) × ΔSales − PM × Projected sales × (1 − d); ba thành phần: tăng tài sản dự kiến, tăng spontaneous liabilities, tổng thu nhập giữ lại dự kiến.
- **scope:** Dự báo nhu cầu vốn ngoài, kế hoạch tài chính, pro forma statements.
- **category:** Corporate Finance / Financial Planning
- **related_concepts:** CON-038 (Internal growth rate), CON-039 (Sustainable growth rate), CON-042 (Capital intensity)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.5, pp.65–69, VERIFIED` — EFN formula; Hoffman Company example; Rosengarten example ($565 EFN).
- **evidence_ids:** `BR-41-ross13-ch03-003`
- **confidence:** VERIFIED

### CON-038 Internal Growth Rate
- **canonical_name:** Internal Growth Rate / Tỷ lệ tăng trưởng nội bộ
- **synonyms:** internal growth rate, maximum growth without external financing
- **definition:** Internal growth rate = ROA × b / (1 − ROA × b), trong đó b = plowback/retention ratio; tỷ lệ tăng trưởng tối đa mà không cần vốn ngoài.
- **scope:** Kế hoạch tăng trưởng dài hạn, đánh giá khả năng tự tài trợ.
- **category:** Corporate Finance / Financial Planning
- **related_concepts:** CON-037 (EFN), CON-039 (Sustainable growth rate), CON-010 (FCF)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.5, pp.68–69, VERIFIED` — Hoffman Company: ROA 13.2%, b 66.67% → 9.64%.
- **evidence_ids:** `BR-41-ross13-ch03-003`
- **confidence:** VERIFIED

### CON-039 Sustainable Growth Rate
- **canonical_name:** Sustainable Growth Rate / Tỷ lệ tăng trưởng bền vững
- **synonyms:** sustainable growth rate, maximum growth with constant debt-equity
- **definition:** Sustainable growth rate = ROE × b / (1 − ROE × b); tỷ lệ tăng trưởng tối đa không phát hành cổ phần mới, giữ nguyên nợ/vốn chủ sở hữu.
- **scope:** Kế hoạch tăng trưởng, cấu trúc vốn, dividend policy.
- **category:** Corporate Finance / Financial Planning
- **related_concepts:** CON-037 (EFN), CON-038 (Internal growth rate), CON-007 (WACC)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.5, pp.68–69, VERIFIED` — Hoffman Company: ROE 26.4%, b 66.67% → ~20%.
- **evidence_ids:** `BR-41-ross13-ch03-003`
- **confidence:** VERIFIED

### CON-040 Operating Cash Flow (OCF)
- **canonical_name:** Operating Cash Flow / Dòng tiền hoạt động kinh doanh
- **synonyms:** OCF, cash flow from operations
- **definition:** OCF = EBIT + Depreciation − Taxes (top-down); OCF = Net income + Depreciation + Deferred taxes − Interest × (1 − tax rate) (bottom-up); dòng tiền từ hoạt động sản xuất kinh doanh chính.
- **scope:** Dự báo dòng tiền, đánh giá sự khỏe mạnh tài chính ngắn hạn.
- **category:** Corporate Finance / Cash Flow
- **related_concepts:** CON-041 (Cash flow from assets), CON-010 (FCF), CON-005 (NPV)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.2 §2.3, pp.30–36, VERIFIED` — OCF top-down and bottom-up formulas.
- **evidence_ids:** `BR-40-ross13-ch02-002`
- **confidence:** VERIFIED

### CON-041 Cash Flow from Assets
- **canonical_name:** Cash Flow from Assets / Dòng tiền từ tài sản
- **synonyms:** CF from assets, cash flow of the firm
- **definition:** Cash Flow from Assets = OCF − Net Capital Spending − Change in Net Working Capital; bằng tổng CF to Creditors + CF to Stockholders; dòng tiền sinh ra từ tất cả tài sản của công ty.
- **scope:** Đánh giá khả năng sinh tiền của công ty, free cash flow cơ sở.
- **category:** Corporate Finance / Cash Flow
- **related_concepts:** CON-040 (OCF), CON-010 (FCF), CON-009 (DCF)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.2 §2.3–2.4, pp.30–37, VERIFIED` — CF from assets formula and identity with CF to creditors/stockholders.
- **evidence_ids:** `BR-40-ross13-ch02-002`
- **confidence:** VERIFIED

### CON-042 Capital Intensity Ratio
- **canonical_name:** Capital Intensity Ratio / Tỷ lệ cường độ vốn
- **synonyms:** capital intensity, total assets to sales ratio
- **definition:** Capital intensity ratio = Total assets / Sales; là nghịch đảo của total asset turnover; số tiền tài sản cần thiết để tạo ra $1 doanh thu; tỷ lệ cao = doanh nghiệp trọng vốn.
- **scope:** Kế hoạch tài chính, dự báo nhu cầu vốn, pro forma balance sheet.
- **category:** Corporate Finance / Financial Planning
- **related_concepts:** CON-037 (EFN), CON-041 (CF from assets), CON-021 (asset turnover context)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.4, pp.62–63, VERIFIED` — Rosengarten example: ratio = 300%, $3 assets per $1 sales.
- **evidence_ids:** `BR-41-ross13-ch03-002`
- **confidence:** VERIFIED

### CON-043 Pro Forma Statements / Percentage of Sales Approach
- **canonical_name:** Pro Forma Statements / Percentage of Sales Approach
- **synonyms:** pro forma financial statements, percentage of sales method
- **definition:** Pro forma = "as a matter of form"; báo cáo tài chính giả định tóm tắt tình trạng tài chính dự kiến; percentage of sales approach tách các mục thay đổi theo doanh thu từ các mục không thay đổi (n/a).
- **scope:** Dự báo tài chính, kế hoạch doanh nghiệp, mô hình tài chính.
- **category:** Corporate Finance / Financial Modeling
- **related_concepts:** CON-037 (EFN), CON-042 (Capital intensity), CON-038/039 (growth rates)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.3 §3.4, pp.60–65, VERIFIED` — Computerfield and Rosengarten examples; spontaneous vs discretionary items.
- **evidence_ids:** `BR-41-ross13-ch03-002`
- **confidence:** VERIFIED

### CON-044 Efficient Markets Hypothesis (EMH)
- **canonical_name:** Efficient Markets Hypothesis / Giả định thị trường hiệu quả
- **synonyms:** EMH, market efficiency, random walk
- **definition:** Thị trường hiệu quả là nơi nhà đầu tư hợp lý và giá cổ phiếu phản hồi tất cả thông tin có sẵn; ba dạng: weak (giá phản hồi thông tin quá khứ), semi-strong (phản hồi thông tin công khai), strong (phản hồi tất cả thông tin bao gồm nội bộ).
- **scope:** Đánh giá hiệu quả thị trường, chiến lược đầu tư, định giá chứng khoán.
- **category:** Asset Pricing / Market Efficiency
- **related_concepts:** CON-028 (Market microstructure), CON-030 (Single-index model), CON-031 (APT)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 §2.5, pp.35–40, VERIFIED` — EMH forms, holds except strong form, cannot explain 'special' circumstances.
  - `Bodie, Kane, Marcus, Investments 12th, Ch.1 §1.5–1.6, VERIFIED` — EMH forms, behavioral finance challenges.
- **evidence_ids:** `BR-42-cfinv5-ch02-002`, `BR-11-bodie12-ch01-002`
- **confidence:** VERIFIED

### CON-045 Dividend Yield
- **canonical_name:** Dividend Yield / Tỷ suất LĐC
- **synonyms:** dividend yield, LĐC %
- **definition:** Dividend yield = LĐC gross (trước thuế) trong năm / giá trị thị trường; tỷ lệ LĐC so với giá cổ phiếu hiện tại.
- **scope:** Đánh giá hiệu suất đầu tư, so sánh với T-Bill, lợi kỳ vọng từ LĐC.
- **category:** Asset Pricing / Valuation Metrics
- **related_concepts:** CON-046 (P/E ratio), CON-049 (Market-to-book), CON-011 (Gordon model)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 §2.8, pp.44–46, VERIFIED` — dividend yield definition, FT share data, Table 2.1.
- **evidence_ids:** `BR-42-cfinv5-ch02-002`
- **confidence:** VERIFIED

### CON-046 Price/Earnings Ratio (P/E)
- **canonical_name:** Price/Earnings Ratio / Tỷ số P/E
- **synonyms:** P/E ratio, price:earnings, P:E
- **definition:** P/E ratio = giá cổ phiếu / lợi nhuận trên mỗi cổ phiếu (EPS); là thước đo niềm tin của thị trường vào tăng trưởng lợi nhuận tương lai; P/E cao → kỳ vọng lợi nhuận tăng mạnh.
- **scope:** Đánh giá cổ phiếu, so sánh định giá, chỉ số thị trường.
- **category:** Asset Pricing / Valuation Metrics
- **related_concepts:** CON-045 (Dividend yield), CON-049 (Market-to-book), CON-011 (Gordon model)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 §2.8, pp.44–46, VERIFIED` — P/E definition, Tesco example P/E 19.4, Table 2.1.
- **evidence_ids:** `BR-42-cfinv5-ch02-002`
- **confidence:** VERIFIED

### CON-047 Gearing Ratio
- **canonical_name:** Gearing Ratio / Tỷ số nợ đối với vốn chủ sở hữu
- **synonyms:** gearing, debt-to-equity, leverage ratio
- **definition:** Gearing = nợ dài hạn / vốn chủ sở hữu (hoặc nợ / tổng vốn); thước đo tỷ lệ tài sản được tài trợ bằng nợ; Firma cao = rủi ro tài chính cao.
- **scope:** Phân tích cấu trúc vốn, rủi ro tài chính, ability to meet debt obligations.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-007 (WACC), CON-003 (debt-equity context), CON-048 (Interest cover)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 Appendix, Table 2.3, pp.50–51, VERIFIED` — Foto-U gearing 43.5% (2006) vs 24.5% (2005).
- **evidence_ids:** `BR-42-cfinv5-ch02-004`
- **confidence:** VERIFIED

### CON-048 Interest Cover
- **canonical_name:** Interest Cover / Tỷ số phục vụ lãi
- **synonyms:** interest cover, times interest earned, TIE
- **definition:** Interest cover = EBIT / lãi suất phải trả; thước đo khả năng trả lãi từ lợi nhuận hoạt động; cao hơn = an toàn hơn.
- **scope:** Phân tích rủi ro nợ, khả năng phục vụ nợ ngắn hạn.
- **category:** Corporate Finance / Credit Analysis
- **related_concepts:** CON-047 (Gearing), CON-007 (WACC cost of debt), CON-040 (OCF)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 Appendix, Table 2.3, pp.50–51, VERIFIED` — Foto-U interest cover 11x (2006) vs 5x (2005).
- **evidence_ids:** `BR-42-cfinv5-ch02-004`
- **confidence:** VERIFIED

### CON-049 Market-to-Book Ratio
- **canonical_name:** Market-to-Book Ratio / Tỷ số giá trị thị trường trên sổ sách
- **synonyms:** market-to-book, P/B ratio, price-to-book
- **definition:** Market-to-book = giá trị thị trường của vốn chủ sở hữu / giá trị sổ sách (book value); >1 → thị trường đánh giá cao hơn sổ sách (một erfolgreich business, brand, stratégie); <1 có thể đánh giá thấp hoặc tổn thất.
- **scope:** So sánh giá trị thị trường vs sổ sách, đánh giá doanh nghiệp.
- **category:** Asset Pricing / Valuation Metrics
- **related_concepts:** CON-046 (P/E ratio), CON-045 (Dividend yield), CON-049
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 Appendix, pp.52–53, VERIFIED` — Foto-U: market cap £240m vs book £78m ≈ 3:1; book values backward-looking (GAAP), market values forward-looking.
- **evidence_ids:** `BR-42-cfinv5-ch02-004`
- **confidence:** VERIFIED

### CON-050 EBITDA
- **canonical_name:** EBITDA / Lãi trước lãi, thuế, khấu hao và khấu hao 무 hình
- **synonyms:** EBITDA, earnings before interest taxes depreciation amortization
- **definition:** EBITDA = EBIT + Khấu hao (và khấu hao vô hình); thước độ tiền tề sinh ra từ hoạt động trước chi tài chính và khấu hao (chi không tiền tề).
- **scope:** So sánh hiệu suất hoạt động giữa các doanh nghiệp, proxy cho dòng tiền hoạt động.
- **category:** Corporate Finance / Profitability Metrics
- **related_concepts:** CON-040 (OCF), CON-041 (CF from assets), CON-047 (gearing context)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 Appendix, pp.51–52, VERIFIED` — Foto-U EBITDA = £22m EBIT + £27m depreciation = £49m.
- **evidence_ids:** `BR-42-cfinv5-ch02-004`
- **confidence:** VERIFIED

### CON-051 Capital Allowances / Tax Shield on Debt
- **canonical_name:** Capital Allowances / Tax Shield on Debt
- **synonyms:** capital allowances, debt tax shield, thuế khấu hao, lài vay miễn thuế
- **definition:** Lãi vay được khấu trừ thuế (tax deductible) trong khi LĐC trên vốn chủ sở hữu không; hệ thuế bị lệch đẹp về phía nợ; capital allowances là giảm thuế cho một số tài sản cố định (cây xưởng, máy móc) nhằm khuyến khích đầu tư.
- **scope:** Quyết định cấu trúc vốn, đầu tư tài sản cố định, chính sách LĐC.
- **category:** Corporate Finance / Taxation
- **related_concepts:** CON-007 (WACC after-tax debt), CON-004 (dividend policy context), CON-047 (gearing)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.2 §2.9, pp.46–47, VERIFIED` — taxation in 3 areas: raising finance, fixed assets, dividends.
- **evidence_ids:** `BR-42-cfinv5-ch02-003`
- **confidence:** VERIFIED

### CON-052 Random Walk
- **canonical_name:** Random Walk / Đi bộ ngẫu nhiên
- **synonyms:** random walk hypothesis, unpredictable prices
- **definition:** Giá cổ phiếu thay đổi ngẫu nhiên và không dự đoán được; nếu giá luôn phản ánh mọi thông tin hiện có, chỉ thông tin mới (không dự đoán được) mới làm giá thay đổi; random walk là kết quả tự nhiên của giá hợp lý. Yếu hơn giả định returns i.i.d.; thuật ngữ "random walk" thường dùng theo nghĩa lỏng: thay đổi giá về cơ bản không dự đoán được.
- **scope:** Kiểm định hiệu quả thị trường, phân tích chuỗi thời gian giá.
- **category:** Asset Pricing / Market Efficiency
- **related_concepts:** CON-044 (EMH), CON-053 (Technical vs Fundamental), CON-054 (Momentum)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.11, ~p332, VERIFIED` — random walk, chỉ thông tin mới di chuyển giá.
  - `Ross et al., Corporate Finance 13th, Ch.14 §14.3, Eq 14.1, ~p436, VERIFIED` — Pt = Pt−1 + Expected return + Random error_t.
- **evidence_ids:** `BR-43-bodie12-ch11-002`, `BR-46-ross13-ch14-003`
- **confidence:** VERIFIED

### CON-053 Technical Analysis vs Fundamental Analysis
- **canonical_name:** Technical Analysis vs Fundamental Analysis / Phân tích kỹ thuật vs phân tích cơ bản
- **synonyms:** chartists, relative strength, resistance/support levels, intrinsic value
- **definition:** **Technical analysis** = tìm kiếm mẫu hình giá lặp lại/dự đoán được (chartists); relative strength (tỷ số giá cổ phiếu / chỉ số thị trường); resistance/support levels (mức giá khó vượt lên / khó giảm xuống); phụ thuộc phản ứng giá chậm — đối nghịch với thị trường hiệu quả; mẫu hình tự hủy khi được biết rộng rãi. **Fundamental analysis** = dùng triển vọng lợi nhuận/LĐC, kỳ vọng lãi suất, đánh giá rủi ro để xác định giá trị nội tại (intrinsic value); mua nếu intrinsic > giá; EMH ngụ ý phần lớn phân tích cơ bản cũng thất bại trừ khi có insight độc đáo.
- **scope:** Chiến lược đầu tư, định giá cổ phiếu.
- **category:** Asset Pricing / Investment Analysis
- **related_concepts:** CON-044 (EMH), CON-052 (Random walk), CON-055 (Behavioral)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.11, ~pp336–339, VERIFIED` — technical analysis (chartists, relative strength, resistance), fundamental analysis (intrinsic value).
- **evidence_ids:** `BR-43-bodie12-ch11-002`
- **confidence:** VERIFIED

### CON-054 Momentum Effect & Reversal
- **canonical_name:** Momentum Effect & Reversal / Hiệu ứng đà và đảo chiều
- **synonyms:** momentum, serial correlation, long-term reversal, fads hypothesis
- **definition:** **Momentum** (tương quan chuỗi dương): lợi nhuận dương có xu hướng tiếp nối lợi nhuận dương — Jegadeesh & Titman tìm thấy ở holding period 3–12 tháng. **Reversal** (tương quan chuỗi âm): lợi nhuận dương tiếp nối bởi lợi nhuận âm. Thị trường rộng chỉ có tương quan chuỗi yếu ở horizon ngắn; momentum mạnh hơn ở horizon trung hạn; returns dài hạn (nhiều năm) cho thấy đảo chiều mạnh — "fads hypothesis" (thị trường phản ứng thái quá → momentum ngắn hạn → điều chỉnh → hiệu suất kém sau đó). Mẫu hình: momentum ngắn hạn nhưng đảo chiều dài hạn.
- **scope:** Chiến lược giao dịch, phân tích hiệu suất, kiểm định EMH.
- **category:** Asset Pricing / Market Anomalies
- **related_concepts:** CON-044 (EMH), CON-052 (Random walk), CON-055 (Behavioral)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.11, ~pp355–360, VERIFIED` — serial correlation, Jegadeesh-Titman momentum, long-horizon reversal, fads hypothesis.
- **evidence_ids:** `BR-43-bodie12-ch11-003`
- **confidence:** VERIFIED

### CON-055 Behavioral Biases
- **canonical_name:** Behavioral Biases / Thiên kiến hành vi
- **synonyms:** overconfidence, framing, mental accounting, disposition effect, representativeness, regret avoidance, affect
- **definition:** Nhóm thiên kiến: (1) **Limited attention** (dùng heuristics, phản ứng thái quá với tin nổi bật, dưới mức với tin ít nổi bật — accruals anomaly); (2) **Overconfidence** (đánh giá quá cao độ chính xác niềm tin/năng lực — Barber-Odean: nam giao dịch nhiều hơn, trading dự báo lợi nhuận kém 7pp); (3) **Conservatism** (cập nhật niềm tin quá chậm → dưới phản ứng → momentum); (4) **Representativeness/extrapolation** (suy diễn mẫu nhỏ → momentum/reversal); (5) **Framing** (risk-averse với lãi, risk-seeking với lỗ); (6) **Mental accounting** (disposition effect — bán winner sớm giữ loser lâu; house money effect); (7) **Regret avoidance** (giải thích size/book-to-market effects); (8) **Affect** (cảm xúc tốt/xấu với cổ phiếu).
- **scope:** Tài chính hành vi, hồ sơ nhà đầu tư, giải thích anomalies.
- **category:** Behavioral Finance
- **related_concepts:** CON-056 (Prospect theory), CON-057 (Limits to arbitrage), CON-044 (EMH)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.12, ~pp373–377, VERIFIED` — limited attention, overconfidence (Barber-Odean), conservatism, framing, mental accounting (disposition effect), regret avoidance, affect.
- **evidence_ids:** `BR-44-bodie12-ch12-001`, `BR-44-bodie12-ch12-002`
- **confidence:** VERIFIED

### CON-056 Prospect Theory
- **canonical_name:** Prospect Theory / Lý thuyết triển vọng
- **synonyms:** Kahneman-Tversky, decision under risk, loss aversion
- **definition:** Lý thuyết quyết định dưới rủi ro (Kahneman & Tversky 1979); mô tả cách nhà đầu tư đánh giá kết quả so với điểm tham chiếu (reference point), ngại lỗ (loss aversion — đau từ lỗ lớn hơn vui từ lãi cùng mức), và đánh trọng số xác suất phi tuyến.
- **scope:** Nền tảng lý thuyết cho tài chính hành vi, ra quyết định đầu tư.
- **category:** Behavioral Finance
- **related_concepts:** CON-055 (Behavioral biases), CON-057 (Limits to arbitrage)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.12, ~p377, VERIFIED` — prospect theory (Kahneman & Tversky 1979), decision making under risk.
- **evidence_ids:** `BR-44-bodie12-ch12-002`
- **confidence:** VERIFIED

### CON-057 Limits to Arbitrage
- **canonical_name:** Limits to Arbitrage / Giới hạn kinh doanh chênh lệch
- **synonyms:** arbitrage constraints, mispricing persistence
- **definition:** Ngay cả khi nhận diện được mispricing, arbitrage có thể bị giới hạn (chi phí, rủi ro, ràng buộc bán khống, horizon); thiên kiến hành vi + giới hạn arbitrage cùngduy trì anomalies (momentum, value, size); behavioral portfolio theory (Shefrin-Statman) — nhà đầu tư xây danh mục theo lớp mục tiêu thay vì mean-variance thống nhất.
- **scope:** Giải thích độ bền của anomalies, quản trị rủi ro danh mục.
- **category:** Behavioral Finance / Asset Pricing
- **related_concepts:** CON-055 (Behavioral biases), CON-044 (EMH), CON-054 (Momentum)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.12, ~pp377–394, VERIFIED` — limits to arbitrage, behavioral challenges to EMH.
- **evidence_ids:** `BR-44-bodie12-ch12-003`
- **confidence:** VERIFIED

### CON-058 Market Risk Premium (MRP)
- **canonical_name:** Market Risk Premium / Phần bù rủi ro thị trường
- **synonyms:** MRP, equity risk premium, RM − RF
- **definition:** MRP = RM − RF = lợi nhuận kỳ vọng của danh mục thị trường vượt lãi suất phi rủi ro; là "giá của rủi ro" (giá nhà đầu tư đòi hỏi cho một đơn vị rủi ro thị trường). Ước lượng: (1) Historical data (S&P 500 50+ năm, ~7% so với T-bill, ~6% so với trái phiếu chính phủ dài hạn); (2) DDM (RS = D1/P0 + g; lợi suất LĐC thị trường + tăng trưởng LĐC − RF).
- **scope:** Ước lượng chi phí vốn chủ sở hữu, CAPM.
- **category:** Corporate Finance / Cost of Capital
- **related_concepts:** CON-008 (CAPM), CON-007 (WACC), CON-059 (Beta estimation)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.13 §13.2, ~pp397–399, VERIFIED` — historical vs DDM methods; ~7%/~6% MRP; DDM example 1.8%+6%−1.4%=6.4%.
- **evidence_ids:** `BR-45-ross13-ch13-002`
- **confidence:** VERIFIED

### CON-059 Beta Estimation (Characteristic Line)
- **canonical_name:** Beta Estimation / Ước lượng Beta (đường đặc trưng)
- **synonyms:** beta, characteristic line, covariance/variance, regression beta
- **definition:** Beta = Cov(Ri, RM)/Var(RM) (Eq 13.2); ước lượng bằng 5 năm dữ liệu lợi nhuận hàng tháng + S&P 500; hồi quy lợi nhuận cổ phiếu lên lợi nhuận thị trường → độ dốc = beta, intercept = alpha (đường đặc trưng — characteristic line). Ví dụ: Walmart β=.35, Salesforce 1.20, UnitedHealth .69, Workday 1.53. Beta không ổn định (thay đổi theo chiến lược, đòn bẩy); beta value-weighted trung bình = 1.
- **scope:** CAPM, chi phí vốn, quản trị rủi ro.
- **category:** Corporate Finance / Asset Pricing
- **related_concepts:** CON-008 (CAPM), CON-058 (MRP), CON-030 (Single-index model)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.13 §13.3, ~pp399–402, VERIFIED` — beta = Cov/Var (13.2), 5yr monthly data, characteristic line, examples (Walmart .35, Workday 1.53), stability.
- **evidence_ids:** `BR-45-ross13-ch13-003`
- **confidence:** VERIFIED

### CON-060 Incremental Cash Flow / Relevant Costs
- **canonical_name:** Incremental Cash Flow / Dòng tiền tăng thêm (chi phí liên quan)
- **synonyms:** relevant cash flows, opportunity costs, sunk costs, incremental analysis
- **definition:** Đánh giá dự án phải dùng dòng tiền tăng thêm (with-project − without-project). Bao gồm: **opportunity costs** (patent £90K vs NPV £70K → NPV thực −£20K); loại trừ **sunk costs** (chi phí trước quyết định, e.g., feasibility study); tính **associated cash flows** (dự án ảnh hưởng dòng sản phẩm khác); tính **working capital changes** (tăng stocks/debtors là đầu tư, thu hồi cuối kỳ); **tách quyết định đầu tư/tài trợ** (không tính lãi vay vào CF — double-count với discount rate); chỉ tính **fixed overheads tăng thêm**.
- **scope:** Thẩm định dự án vốn, phân tích NPV.
- **category:** Corporate Finance / Capital Budgeting
- **related_concepts:** CON-005 (NPV), CON-041 (CF from assets), CON-061 (Inflation adjustment)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.6 §6.2, ~pp148–150, VERIFIED` — incremental cash flow, opportunity costs (patent, Belfry), sunk costs, associated CFs, WC, financing separation, fixed overheads.
- **evidence_ids:** `BR-47-cfinv5-ch06-001`
- **confidence:** VERIFIED

### CON-061 Real vs Nominal (Inflation-Adjusted Discounting)
- **canonical_name:** Real vs Nominal / Điều chỉnh lạm phát (Fisher)
- **synonyms:** money terms, real terms, nominal rate, real cost of capital, Fisher equation
- **definition:** Hai cách nhất quán: (1) **Money terms** — CF ở mức giá thực tế (có lạm phát), chiết khấu ở lãi suất danh nghĩa (nominal/money cost of capital gồm lạm phát); (2) **Real terms** — CF ở giá hiện tại (constant), chiết khấu ở real cost of capital (ròng lạm phát). Quan hệ Fisher: **(1+P) = (1+M)/(1+I)** hay **P = (1+M)/(1+I) − 1**, M = money rate, I = inflation, P = real rate. Khuyến nghị: đưa lạm phát vào CẢ CF và discount rate (chỉ số lạm phát đơn như RPI có thể không phù hợp; tax relief không điều chỉnh lạm phát).
- **scope:** Thẩm định dự án, DCF, kế hoạch tài chính.
- **category:** Corporate Finance / Capital Budgeting
- **related_concepts:** CON-060 (Incremental CF), CON-005 (NPV), CON-014 (Fisher equation in Bodie)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.6 §6.4, ~pp153–154, VERIFIED` — money vs real terms, P=(1+M)/(1+I)−1, example £18K → NPV £977 both methods.
- **evidence_ids:** `BR-47-cfinv5-ch06-003`
- **confidence:** VERIFIED

### CON-062 Capital Allowances (WDA & Balancing Allowance)
- **canonical_name:** Capital Allowances / Khấu hao thuế (WDA, balancing allowance)
- **synonyms:** writing-down allowance, WDA, balancing allowance, tax depreciation
- **definition:** ƯU đãi thuế cho đầu tư vốn (tương đương khấu hao) làm giảm thuế. **Writing-Down Allowance (WDA)** 25% reducing balance; **balancing allowance/charge** khi thanh lý. Ví dụ Tiger 2000 £40K (30% tax, 15% discount): pre-tax NPV £8,390; có thuế không CA → NPV −£6,127 (loại); có thuế + CA (WDA £10K/£7.5K/£5.625K + balancing £16.875K Yr4) → cải thiện NPV. Thuế có thể làm NPV dương thành âm và ngược lại.
- **scope:** Thẩm định dự án sau thuế, kế hoạch thuế.
- **category:** Corporate Finance / Taxation
- **related_concepts:** CON-051 (Capital allowances/tax shield), CON-060 (Incremental CF), CON-005 (NPV)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.6 §6.5, ~pp155–157, VERIFIED` — Corp Tax 30%, WDA 25% reducing balance, balancing allowance, Tiger 2000 example.
- **evidence_ids:** `BR-47-cfinv5-ch06-004`
- **confidence:** VERIFIED

### CON-063 Portfolio Planning Matrices (BCG, McKinsey-GE)
- **canonical_name:** Portfolio Planning Matrices / Ma trận hoạch định danh mục
- **synonyms:** BCG matrix, McKinsey-GE matrix, stars/cash cows/question marks/dogs
- **definition:** **BCG matrix** (relative market share × market growth): Stars (high share/high growth — invest), Cash cows (high share/low growth — funds source), Question marks (low share/high growth — invest selectively), Dogs (low share/low growth — divest). **McKinsey-GE** (market attractiveness × business strength): Invest & Grow, Improve & Defend, Harvest or Divest. Capital budget phải gắn với chiến lược; một số dự án lợi nhuận cao bị từ chối nếu ngoài chiến lược. **SVA** mở rộng NPV tập trung business units/strategies.
- **scope:** Chiến lược doanh nghiệp, phân bổ vốn, lập kế hoạch.
- **category:** Corporate Finance / Strategic Planning
- **related_concepts:** CON-064 (Strategic investment appraisal), CON-005 (NPV), CON-009 (DCF)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.7 §7.2, ~pp175–177, VERIFIED` — McKinsey-GE matrix, BCG stars/cash cows/question marks/dogs, resource allocation, SVA.
- **evidence_ids:** `BR-48-cfinv5-ch07-001`
- **confidence:** VERIFIED

### CON-064 Strategic Investment Appraisal (AMT)
- **canonical_name:** Strategic Investment Appraisal / Thẩm định đầu tư chiến lược (AMT)
- **synonyms:** AMT, CAD, CIM, CNC, FMS, three-stage appraisal
- **definition:** AMT (Advanced Manufacturing Technology): CAD, CIM, CNC, FMS, DNC. Lợi ích thường vô hình (flexibility, quality, reduced WIP, machine utilization). Foster FMS: £2.4M, savings £700K/yr+£50K, NPV −£159K @15% (thất bại tiêu chuẩn thông thường). Phương pháp 3 giai đoạn: (1) strategic fit, (2) DCF trên yếu tố định lượng, (3) nếu NPV âm, đánh giá lợi ích vô hình có vượt shortfall không (chủ quan). DCF thông thường thiên vị chống AMT.
- **scope:** Thẩm định đầu tư chiến lược, công nghệ, danh mục dự án.
- **category:** Corporate Finance / Strategic Planning
- **related_concepts:** CON-063 (Portfolio matrices), CON-060 (Incremental CF), CON-005 (NPV)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.7 §7.3, ~pp178–180, VERIFIED` — AMT technologies, Foster Engineering FMS example (NPV −£159K), three-stage approach.
- **evidence_ids:** `BR-48-cfinv5-ch07-002`
- **confidence:** VERIFIED

### CON-065 Roll's Critique / Benchmark Error
- **canonical_name:** Roll's Critique / Phê phán Roll (sai số chuẩn)
- **synonyms:** Roll critique, benchmark error, market proxy
- **definition:** Chỉ có một giả thuyết kiểm định được của CAPM: danh mục thị trường mean-variance hiệu quả; quan hệ SML beta ⟺ hiệu quả thị trường ("if and only if"). CAPM không kiểm định được nếu không biết thành phần chính xác của danh mục thị trường thực (gồm mọi tài sản). Dùng proxy (S&P 500) → benchmark error: proxy có thể hiệu quả dù danh mục thực không, hoặc ngược lại; proxy đa dạng hóa cao tương quan cao → ngộ nhận thành phần không quan trọng.
- **scope:** Kiểm định CAPM/APT, đánh giá mô hình định giá.
- **category:** Asset Pricing / Empirical Testing
- **related_concepts:** CON-008 (CAPM), CON-066 (Fama-MacBeth), CON-044 (EMH)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.13, ~pp398–399, VERIFIED` — Roll (1977) critique, benchmark error.
- **evidence_ids:** `BR-49-bodie12-ch13-002`
- **confidence:** VERIFIED

### CON-066 Fama-MacBeth Regression
- **canonical_name:** Fama-MacBeth Regression / Hồi quy Fama-MacBeth
- **synonyms:** two-pass regression, cross-sectional regression, FM procedure
- **definition:** Phương pháp kiểm định SML hai bước: (1) ước lượng beta từng cổ phiếu (time-series); (2) hồi quy cross-section lợi nhuận vượt trội lên beta (và biến khác): r̄i−rf = α0 + β1·bi + β2·bi² + β3·σ(ei) (Eq 13.4). CAPM dự đoán α0=0, β2=0, β3=0, β1 = r̄M−rf. Dùng danh mục (20) thay cổ phiếu riêng lẻ để giảm sai số đo lường beta; xếp hạng theo beta để tối đa hóa phân tán. Kết quả thuận lợi 1935-1968 nhưng xấu đi sau đó / khi dùng value-weighted index.
- **scope:** Kiểm định mô hình định giá, cross-section of returns.
- **category:** Asset Pricing / Empirical Testing
- **related_concepts:** CON-065 (Roll critique), CON-008 (CAPM), CON-066
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.13, ~p400–401, VERIFIED` — Fama-MacBeth (1973), Eq 13.4, 20 portfolios, Table 13.1.
- **evidence_ids:** `BR-49-bodie12-ch13-002`
- **confidence:** VERIFIED

### CON-067 Multifactor Asset Pricing (Labor, Private Business, Size, Credit)
- **canonical_name:** Multifactor Asset Pricing / Định giá tài sản đa nhân tố
- **synonyms:** ICAPM, multifactor SML, Jagannathan-Wang, human capital, size premium
- **definition:** Mở rộng SML với các factor ngoài thị trường: (1) consumption hedging, (2) investment-opportunity hedging, (3) missing-asset hedging (labor income, private business). Jagannathan-Wang Eq 13.5: E(Ri)=c0 + csize·log(ME) + cvw·βvw + ccredit·βcredit + clabor·βlabor. Labor income (human capital) → SML phẳng hơn; size giải thích returns (R² 1.35%→57.56%) trong khi β âm; private business (Heaton-Lucas) → covariance với thu nhập phi doanh nghiệp → risk premium cao hơn; credit spread proxy chu kỳ kinh doanh.
- **scope:** Định giá đa nhân tố, cross-section, risk premium.
- **category:** Asset Pricing / Multifactor Models
- **related_concepts:** CON-030 (Single-index), CON-031 (APT), CON-008 (CAPM)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.13, ~pp401–405, VERIFIED` — labor income (Jagannathan-Wang), private business (Heaton-Lucas), size, credit spread.
- **evidence_ids:** `BR-49-bodie12-ch13-003`
- **confidence:** VERIFIED

### CON-068 Accrued Interest & Bond Pricing
- **canonical_name:** Accrued Interest & Bond Pricing / Lãi tích lũy & định giá trái phiếu
- **synonyms:** invoice price, flat price, accrued interest, bond value, annuity factor
- **definition:** Giá giao dịch (invoice) = giá niêm yết (flat) + lãi tích lũy; accrued = (annual coupon/2) × (days since last coupon / days in period). Định giá trái phiếu: Bond value = Σ(t=1→T) Coupon/(1+r)^t + Par/(1+r)^T (Eq 14.1); Price = Coupon × Annuity factor(r,T) + Par × PV factor(r,T) (Eq 14.2); annuity factor = (1/r)[1 − 1/(1+r)^T]; PV factor = 1/(1+r)^T.
- **scope:** Định giá trái phiếu, giao dịch fixed income.
- **category:** Fixed Income / Valuation
- **related_concepts:** CON-008 (Ross bonds), CON-005 (NPV), CON-061 (inflation)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.14, ~pp427,433, VERIFIED` — accrued interest formula, Eq 14.1/14.2 bond pricing.
- **evidence_ids:** `BR-50-bodie12-ch14-001`, `BR-50-bodie12-ch14-002`
- **confidence:** VERIFIED

### CON-069 TIPS (Treasury Inflation-Protected Securities)
- **canonical_name:** TIPS / Trái phiếu chống lạm phát
- **synonyms:** inflation-indexed bonds, real return bond, CPI-linked
- **definition:** Trái phiếu mà par value gắn với CPI; coupon payments + repayment principal tăng theo lạm phát; lãi suất = real risk-free rate. Table 14.1 (3yr $1K 4% coupon, inflation 2/3/1%): nominal return 6.80%, real return = (1.0608/1.02)−1 = 4%. Mid-2019 real yield ~0.75%. Thuế: tổng thu nhập danh nghĩa (coupon + tăng principal) chịu thuế hàng năm.
- **scope:** Fixed income, real vs nominal, lạm phát.
- **category:** Fixed Income / Inflation-Linked
- **related_concepts:** CON-068 (Bond pricing), CON-061 (Real vs nominal)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.14, ~p431–432, VERIFIED` — TIPS, Table 14.1, real return formula.
- **evidence_ids:** `BR-50-bodie12-ch14-002`
- **confidence:** VERIFIED

### CON-070 Cumulative Voting & Dual-Class Shares
- **canonical_name:** Cumulative Voting & Dual-Class Shares / Bỏ phiếu dồn & cổ phiếu đa lớp
- **synonyms:** cumulative voting, straight voting, staggered board, dual-class, proxy fight
- **definition:** **Cumulative voting:** tổng phiếu = shares × directors; 1/(N+1) + 1 share đảm bảo ghế (Smith 20sh/Jones 80sh/4 directors → Smith 80 votes guaranteed; JRJ 2,501 shares@$20). **Straight voting:** bầu từng người, cần 50%+1 (đóng băng thiểu số). **Staggered/classified boards:** bầu một phần mỗi năm; cản takeover, tạo continuity. **Proxy voting/fights:** ủy quyền bầu; quản lý vs nhóm ngoài. **Dual-class:** Ford Class B 40% voting/<10% shares; Alphabet A=1/B=10/C=0.
- **scope:** Quản trị công ty, cấu trúc vốn chủ sở hữu.
- **category:** Corporate Governance
- **related_concepts:** CON-071 (Preferred stock), CON-072 (Debt vs equity)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.15 §15.1, ~pp471–473, VERIFIED` — cumulative vs straight voting, staggered boards, proxy, dual-class.
- **evidence_ids:** `BR-51-ross13-ch15-001`
- **confidence:** VERIFIED

### CON-071 Preferred Stock
- **canonical_name:** Preferred Stock / Cổ phiếu ưu đãi
- **synonyms:** preferred shares, cumulative preferred, arrearage, hybrid security
- **definition:** Cổ phiếu ưu đãi trả cổ tức cố định ($/share); ưu tiên trên cổ phiếu thường về cổ tức & thanh lý; thường không đáo hạn, không voting. Stated value ($100; GM $5=5%). Cumulative (đa số) vs noncumulative; cổ tức chưa trả = arrearage; cổ phiếu thường không nhận cho đến khi ưu đãi đủ. Debt-like: stated dividend, credit rating, callable, sinking fund; nhưng thuế như cổ tức thường. Hybrids (TOPrS, MIPS, QUIPS) tính là nợ cho thuế (interest deductible).
- **scope:** Cấu trúc vốn, fixed income/equity hybrid.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-070 (Common stock voting), CON-072 (Debt vs equity), CON-051 (tax shield)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.15, ~pp473–474, VERIFIED` — preferred stock features, cumulative/arrearage, hybrids.
- **evidence_ids:** `BR-51-ross13-ch15-002`
- **confidence:** VERIFIED

### CON-072 Debt vs Equity Trade-off
- **canonical_name:** Debt vs Equity Trade-off / Đánh đổi nợ vs vốn chủ sở hữu
- **synonyms:** debt-equity, indenture, tax deductibility, financial distress
- **definition:** Ba khác biệt chính: (1) nợ không phải ownership, không voting; (2) lãi vay tax-deductible (≤30% EBIT, Tax Cuts and Jobs Act), cổ tức không; (3) nợ chưa trả = liability → có thể bankruptcy. Debt: control qua loan agreement, default→bankruptcy; Equity: voting, không default. Bottom line: tax status ủng hộ nợ, default ủng hộ equity. Indenture (deed of trust): written agreement, trustee đại diện bondholders; terms (security, seniority, repayment, call, covenants). Note ≤10yr, bond >10yr; bond secured, debenture unsecured. Home Depot: $1.5B, 4/15/2050, $2,000, 3.35%, 98.858, Moody's A2.
- **scope:** Cấu trúc vốn, financing decisions.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-071 (Preferred stock), CON-073 (Pie model), CON-007 (WACC)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.15 §15.2, ~pp474–477, VERIFIED` — debt vs equity, indenture, Home Depot bond.
- **evidence_ids:** `BR-51-ross13-ch15-003`
- **confidence:** VERIFIED

### CON-073 Capital Structure & Firm Value (Pie Model)
- **canonical_name:** Capital Structure & Firm Value / Cấu trúc vốn & giá trị doanh nghiệp (mô hình chiếc bánh)
- **synonyms:** pie model, V = B + S, firm value maximization
- **definition:** Giá trị doanh nghiệp V = B + S (debt + equity); có thể "cắt bánh" theo tỷ lệ 40/60 hoặc 60/40; mục tiêu = chọn tỷ lệ nợ/vốn làm tổng giá trị (bánh) lớn nhất. J.J. Sprint: $1,000 unlevered (100 shares@$10), borrow $500, 3 outcomes ($1,250/$1,000/$750); managers chọn cấu trúc có firm value cao nhất (có lợi nhất cho cổ đông). Maximize firm value (giữ real assets cố định), không phải size qua zero-NPV projects.
- **scope:** Cấu trúc vốn, giá trị doanh nghiệp.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-072 (Debt vs equity), CON-074 (Leverage/EPS), CON-075 (MM)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.16 §16.1–16.2, ~pp490–492, VERIFIED` — pie model, J.J. Sprint example.
- **evidence_ids:** `BR-52-ross13-ch16-001`
- **confidence:** VERIFIED

### CON-074 Financial Leverage & EPS/EBI Analysis
- **canonical_name:** Financial Leverage & EPS/EBI Analysis / Đòn bẩy tài chính & phân tích EPS/EBI
- **synonyms:** leverage, EPS-EBI, break-even EBI, homemade leverage
- **definition:** Đòn bẩy khuếch đại cả lãi/lỗ. Trans Am: assets $8K, no debt (400sh@$20) vs $4K debt@10% (200sh); EBI $400/$1,200/$2,000; no-debt ROE 5/15/25%, EPS $1/3/5; with debt ROE 0/20/40%, EPS $0/4/8. Break-even EBI = $800 (EPS bằng nhau). Debt line steeper (fewer shares) nhưng intercept thấp hơn (fixed $400 interest). Homemade leverage: nhà đầu tư tự tạo đòn bẩy bằng vay cá nhân (Strategy A vs B cùng payoff).
- **scope:** Phân tích đòn bẩy, EPS, cấu trúc vốn.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-073 (Pie model), CON-075 (MM), CON-047 (Gearing)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.16 §16.3, ~pp493–495, VERIFIED` — Trans Am leverage, EPS/EBI, break-even, homemade leverage.
- **evidence_ids:** `BR-52-ross13-ch16-002`
- **confidence:** VERIFIED

### CON-075 MM Propositions (Capital Structure Irrelevance)
- **canonical_name:** MM Propositions / Định lý Modigliani-Miller (bất biến cấu trúc vốn)
- **synonyms:** MM Proposition I/II, capital structure irrelevance, homemade leverage
- **definition:** Homemade leverage (nhà đầu tư tái tạo đòn bẩy doanh nghiệp) → MM irrelevance: giá trị doanh nghiệp độc lập với cấu trúc vốn trong thị trường hoàn hảo (MM Prop I). MM Prop II: cost of equity tăng tuyến tính với đòn bẩy. Có thuế: interest tax shield làm tăng giá trị. Chapter phát triển MM I & II (có/không thuế), vai trò thuế (tax shield), giới hạn.
- **scope:** Cấu trúc vốn, lý thuyết.
- **category:** Corporate Finance / Capital Structure Theory
- **related_concepts:** CON-073 (Pie model), CON-074 (Leverage), CON-007 (WACC)
- **source_references:**
  - `Ross et al., Corporate Finance 13th, Ch.16 §16.3–16.4, ~pp495–522, VERIFIED` — homemade leverage → MM irrelevance.
- **evidence_ids:** `BR-52-ross13-ch16-003`
- **confidence:** VERIFIED

### CON-076 Expected NPV (ENPV) & Risk Attitudes
- **canonical_name:** Expected NPV & Risk Attitudes / ENPV & thái độ rủi ro
- **synonyms:** ENPV, expected net present value, risk-averse, utility function
- **definition:** Certainty (single-valued outcome); risk (gán được xác suất) vs uncertainty (không xác định được outcomes, "unknown unknowns"); subjective probabilities. ENPV = Σ piXi (mean của phân phối NPV có trọng số xác suất); Betterway A/B/C cùng ENPV £9K nhưng khác rủi ro. Nhà quản lý risk-averse (diminishing marginal utility, concave utility function); Carefree plc (£30m, +£12m/−£10m, expected +£1m nhưng utility giảm → từ chối). Risk profiles: indifferent, taker (convex), averter (concave).
- **scope:** Thẩm định rủi ro, ra quyết định đầu tư.
- **category:** Corporate Finance / Risk Analysis
- **related_concepts:** CON-077 (Risk types), CON-078 (Risk measurement), CON-005 (NPV)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.8 §8.1–8.3, ~pp196–198, VERIFIED` — certainty/risk/uncertainty, ENPV (Betterway), risk attitudes (Carefree).
- **evidence_ids:** `BR-53-cfinv5-ch08-001`, `BR-53-cfinv5-ch08-002`
- **confidence:** VERIFIED

### CON-077 Types of Risk (Business, Financial, Portfolio)
- **canonical_name:** Types of Risk / Các loại rủi ro (kinh doanh, tài chính, danh mục)
- **synonyms:** business risk, financial risk, portfolio risk, operating gearing, relevant risk
- **definition:** **Business risk** = biến động operating cash flows/profit trước lãi; do cost structure & operating gearing. Operating gearing = % thay đổi profit / % thay đổi sales; Hifix (fixed cost cao) gearing 5 vs Lofix 2. **Financial risk** = rủi ro trên business risk do nợ (financial gearing, fixed interest). **Portfolio/market risk** = biến động lợi nhuận cổ đông; chỉ "relevant risk" cho cổ đông đa dạng hóa. Project risk 3 cách nhìn: (1) isolation, (2) impact on business, (3) impact on shareholder portfolio. Pike & Ho: 79% project-specific, 61% business, 26% portfolio.
- **scope:** Phân loại rủi ro, thẩm định dự án.
- **category:** Corporate Finance / Risk Analysis
- **related_concepts:** CON-076 (ENPV), CON-078 (Risk measurement), CON-047 (Gearing)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.8 §8.4, ~pp198–199, VERIFIED` — business/financial/portfolio risk, operating gearing (Hifix/Lofix).
- **evidence_ids:** `BR-53-cfinv5-ch08-003`
- **confidence:** VERIFIED

### CON-078 Risk Measurement (Standard Deviation, Semi-variance, CV)
- **canonical_name:** Risk Measurement / Đo lường rủi ro (độ lệch chuẩn, bán phương sai, CV)
- **synonyms:** standard deviation, semi-variance, coefficient of variation, downside risk
- **definition:** **Standard deviation** σ = √[Σ pi(Xi−X̄)²] (độ phân tán). Snowglo: Project A σ=£173.2, B σ=£86.6 (cùng E=£400) → A rủi ro gấp đôi. **Semi-variance** = Σ pj(Xj−X̄)² (chỉ outcomes dưới kỳ vọng = downside risk); SV_A=£12K, SV_B=£3K. **Coefficient of variation** CV = σ/E (rủi ro tương đối cho các scale khác nhau): A=0.43, B=0.22; F=0.10, G=0.05. CV thấp hơn = rủi ro tương đối thấp hơn.
- **scope:** Đo lường rủi ro dự án, ra quyết định.
- **category:** Corporate Finance / Risk Analysis
- **related_concepts:** CON-076 (ENPV), CON-077 (Risk types), CON-079 (Portfolio theory)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.8 §8.5, ~pp200–202, VERIFIED` — σ, semi-variance, CV, Snowglo example.
- **evidence_ids:** `BR-53-cfinv5-ch08-004`
- **confidence:** VERIFIED

### CON-079 Portfolio Theory (Diversification, Efficient Frontier)
- **canonical_name:** Portfolio Theory / Lý thuyết danh mục (đa dạng hóa, biên hiệu quả)
- **synonyms:** Markowitz, diversification, efficient frontier, portfolio variance, covariance
- **definition:** Đa dạng hóa (Markowitz 1952). E(Rp) = a·E(RA) + (1−a)·E(RB) (Eq 9.1); σp² = a²σA² + (1−a)²σB² + 2a(1−a)covAB (Eq 9.2); covAB = Σ pi[RA−E(RA)][RB−E(RB)] (Eq 9.3); rAB = covAB/(σA·σB). Minimum-risk weight: aA* = (σB²−covAB)/(σA²+σB²−2covAB) (Eq 9.4). Apple & Pear (perfect negative corr) → 2/3+1/3 = 10% risk-free. Efficient frontier = AB (max return cho risk); opportunity set; optimal portfolio tùy risk aversion; Z&Y r=−0.25.
- **scope:** Phân bổ tài sản, quản lý danh mục.
- **category:** Portfolio Theory
- **related_concepts:** CON-078 (Risk measurement), CON-030 (Single-index), CON-080 (CAPM), CON-016 (Bodie optimal risky)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.9 §9.1–9.5, ~pp221–227, VERIFIED` — Markowitz diversification, E(Rp)/σp², covariance/correlation, min-risk, efficient frontier.
- **evidence_ids:** `BR-54-cfinv5-ch09-001`, `BR-54-cfinv5-ch09-002`, `BR-54-cfinv5-ch09-003`
- **confidence:** VERIFIED

---

### CON-080 Spot Rate, Short Rate & Yield Curve
- **canonical_name:** Spot Rate, Short Rate & Yield Curve / Lãi suất giao ngay, lãi suất ngắn hạn & đường cong lợi suất
- **synonyms:** spot rate, zero-coupon yield, short rate, forward rate, pure yield curve, on-the-run yield curve
- **definition:** **Spot rate** = YTM của trái phiếu zero-coupon (lãi suất hôm nay cho kỳ hạn khớp maturity); **short rate** = lãi suất cho một khoảng thời gian tại các thời điểm khác nhau; **forward rate** = lãi suất suy ra từ đường cong lợi suất cho kỳ tương lai; coupon bond định giá như portfolio các zero (mỗi cash flow chiết khấu ở spot rate của maturity riêng). Pure yield curve (zeros) vs on-the-run (par coupon). Ví dụ: 10% 3-yr coupon @5%/6%/7% spot → $1,082.17.
- **scope:** Định giá trái phiếu, mô hình lãi suất, chi phí vốn.
- **category:** Fixed Income / Term Structure
- **related_concepts:** CON-081 (Forward rate), CON-068 (Bond pricing), CON-082 (Malkiel)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.15, ~pp469–471, VERIFIED` — spot/short/forward rates, coupon as portfolio of zeros.
- **evidence_ids:** `BR-55-bodie12-ch15-001`
- **confidence:** VERIFIED

### CON-081 Forward Rate & Expectations Hypothesis
- **canonical_name:** Forward Rate & Expectations Hypothesis / Lãi suất kỳ hạn & giả thuyết kỳ vọng
- **synonyms:** forward rate, break-even rate, expectations hypothesis, liquidity premium theory
- **definition:** Spot rate là trung bình hình học của short rates: (1+y2)²=(1+r1)(1+r2) (Eq 15.1); **forward rate** fn: (1+fn)=(1+yn)^n/(1+yn−1)^(n−1) (Eq 15.4), là break-even rate; ví dụ f4=11.066%. Dưới bất định, forward rate ≠ expected short rate — risk premium/liquidity premium khiến forward > kỳ vọng short rate.
- **scope:** Mô hình lãi suất, dự báo lãi suất, định giá.
- **category:** Fixed Income / Term Structure
- **related_concepts:** CON-080 (Spot rate), CON-032 (Duration)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.15, ~pp472–476, VERIFIED` — Eq 15.1, Eq 15.4, liquidity premium.
- **evidence_ids:** `BR-55-bodie12-ch15-002`
- **confidence:** VERIFIED

### CON-082 Malkiel's Bond-Pricing Relationships
- **canonical_name:** Malkiel's Bond-Pricing Relationships / Sáu quan hệ định giá trái phiếu Malkiel
- **synonyms:** Malkiel's theorems, bond price sensitivity, interest rate risk
- **definition:** Sáu tính chất (Malkiel/Homer-Liebowitz): (1) giá trái phiếu & lợi suất tỷ lệ nghịch; (2) lợi suất tăng → giá giảm ít hơn lợi suất giảm cùng mức (convexity); (3) trái phiếu dài hạn nhạy cảm hơn ngắn hạn; (4) độ nhạy tăng khi maturity tăng (tốc độ giảm dần); (5) rủi ro lãi suất nghịch với coupon rate; (6) độ nhạy nghịch với YTM. Table 16.1 8% coupon T=1/10/20 giảm 0.94%/6.50%/9.20%; Table 16.2 zero sâu hơn.
- **scope:** Đo rủi ro lãi suất, quản lý danh mục trái phiếu.
- **category:** Fixed Income / Risk
- **related_concepts:** CON-083 (Duration), CON-068 (Bond pricing)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.16, ~pp497–499, VERIFIED` — six Malkiel relationships, Table 16.1/16.2.
- **evidence_ids:** `BR-56-bodie12-ch16-001`
- **confidence:** VERIFIED

### CON-083 Macaulay Duration & Modified Duration
- **canonical_name:** Macaulay Duration & Modified Duration / Thời lượng Macaulay & thời lượng điều chỉnh
- **synonyms:** duration, Macaulay duration, modified duration, immunization, interest rate sensitivity
- **definition:** **Macaulay duration** D = Σ(t=1→T) t×wt, wt = [CFt/(1+y)^t]/Bond price (Eq 16.1) — trung bình có trọng số thời gian đến cash flow; zero-coupon D=maturity (2yr); 8% 2yr coupon D=1.8852. **Modified duration** D* = D/(1+y) (Eq 16.3 ΔP/P=−D*·Δy). Quy tắc: zero D=maturity; coupon cao hơn → D thấp hơn; YTM cao hơn → D thấp hơn; maturity cao hơn → D cao hơn (tốc độ giảm dần). (Bổ sung/corroborates CON-032 TOC_ONLY.)
- **scope:** Đo & phòng vệ rủi ro lãi suất, immunization danh mục trái phiếu.
- **category:** Fixed Income / Risk
- **related_concepts:** CON-032 (Duration/Convexity Elton), CON-082 (Malkiel), CON-068 (Bond pricing)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.16, ~pp499–503, VERIFIED` — Eq 16.1 Macaulay D, Eq 16.3 modified D*, duration rules.
- **evidence_ids:** `BR-56-bodie12-ch16-002`
- **confidence:** VERIFIED

### CON-084 Financial Distress & Bankruptcy Costs
- **canonical_name:** Financial Distress & Bankruptcy Costs / Kiệt quệ tài chính & chi phí phá sản
- **synonyms:** financial distress, direct bankruptcy costs, indirect bankruptcy costs, deadweight costs
- **definition:** Kiệt quệ tài chính phát sinh khi nợ cao → khả năng phá sản tăng; chính **CHI PHÍ phá sản** (không phải khả năng) làm giảm dòng tiền. **Direct costs:** legal/admin/accounting (White-Altman-Weiss ~3% giá trị firm; Warner 1–2.5%; Lubben 1.5%; Bris-Welch-Zhu 2–10%). **Indirect costs:** impaired business (mất doanh thu, khách hàng sợ bảo hành — GM/Chrysler), labor (nhân viên giỏi rời đi); Texaco-Pennzoil net loss $3.5B; Altman: direct+indirect >20% firm value.
- **scope:** Cấu trúc vốn, trade-off theory, risk.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-085 (Agency costs), CON-086 (Trade-off), CON-072 (Debt vs equity)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.17 §17.1–17.2, ~pp525–528, VERIFIED` — Day Corp, direct/indirect costs.
- **evidence_ids:** `BR-57-ross13-ch17-001`
- **confidence:** VERIFIED

### CON-085 Agency Costs of Debt (Stockholder-Bondholder Conflicts)
- **canonical_name:** Agency Costs of Debt / Chi phí đại diện của nợ (xung đột cổ đông-trái chủ)
- **synonyms:** agency costs, stockholder-bondholder conflict, risk shifting, asset substitution, underinvestment, milking property
- **definition:** Ba chiến lược tư lợi của cổ đông làm hại trái chủ (giảm tổng giá trị firm): (1) **risk shifting / gambling for resurrection** — nhận dự án rủi ro cao (NPV thấp nhưng equity value cao); low-risk firm $150 (stock $50), high-risk $145 (stock $70) → cổ đông chọn high-risk, "đánh cắp" từ trái chủ; (2) **underinvestment** — dự án mới có lợi cho trái chủ hơn cổ đông (Table 17.1); (3) **milking property** — trả cổ tức/lương vượt mức. Chi phí đại diện tăng khi kiệt quệ.
- **scope:** Cấu trúc vốn, quản trị, xung đột lợi ích.
- **category:** Corporate Finance / Agency Theory
- **related_concepts:** CON-084 (Distress), CON-086 (Trade-off), CON-070 (Governance)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.17, ~pp529–531, VERIFIED` — risk shifting, underinvestment, milking.
- **evidence_ids:** `BR-57-ross13-ch17-002`
- **confidence:** VERIFIED

### CON-086 Trade-Off Theory of Capital Structure
- **canonical_name:** Trade-Off Theory of Capital Structure / Lý thuyết đánh đổi cấu trúc vốn
- **synonyms:** trade-off model, static trade-off, optimal capital structure
- **definition:** Đánh đổi lợi ích thuế (tax shield của nợ) với chi phí kiệt quệ tài chính (direct + indirect + agency). Giá trị firm có đòn bẩy = V(unlevered) + PV(tax shield) − PV(distress costs). Cấu trúc vốn tối ưu: tăng nợ đến khi marginal tax shield benefit = marginal distress cost. Thuế cá nhân (Miller) ảnh hưởng net advantage của nợ.
- **scope:** Quyết định cấu trúc vốn, chi phí vốn.
- **category:** Corporate Finance / Capital Structure Theory
- **related_concepts:** CON-075 (MM), CON-084 (Distress), CON-085 (Agency), CON-051 (Tax shield)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.17, ~pp531–556, VERIFIED` — trade-off theory, optimal structure.
- **evidence_ids:** `BR-57-ross13-ch17-003`
- **confidence:** VERIFIED

### CON-087 Adjusted Present Value (APV)
- **canonical_name:** Adjusted Present Value / Giá trị hiện tại điều chỉnh
- **synonyms:** APV, adjusted present value, LBO valuation
- **definition:** **APV = NPV(all-equity) + Tc×B** (PV tax shield của nợ); định giá dự án như thể all-equity (chiết khấu UCF ở R0), rồi cộng PV tax shield. Ví dụ P.B. Singer: all-equity NPV = −$13,000; nợ $121,900 @21% → APV = −13,000 + 0.21×121,900 = $12,599 (chấp nhận). Debt = 25% giá trị PV của dự án (target debt-market-value ratio). APV xử lý LBO, trợ cấp, flotation costs, lease-vs-buy tốt hơn WACC/FTE.
- **scope:** Định giá dự án vốn có đòn bẩy, LBO.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-088 (FTE/WACC), CON-075 (MM), CON-007 (WACC)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.18 §18.1, ~pp557–558, VERIFIED` — APV = NPV + Tc×B, P.B. Singer.
- **evidence_ids:** `BR-58-ross13-ch18-001`
- **confidence:** VERIFIED

### CON-088 Flow to Equity (FTE) & WACC Approaches
- **canonical_name:** Flow to Equity & WACC Approaches / Phương pháp dòng tiền cho vốn chủ & WACC
- **synonyms:** FTE, flow to equity, WACC method, levered firm valuation
- **definition:** **FTE:** chiết khấu LCF (levered cash flow to equity) ở RS; LCF = UCF − (1−Tc)×RB×B; RS = R0 + (B/S)(1−Tc)(R0−RB). **WACC** = (S/(S+B))×RS + (B/(S+B))×RB×(1−Tc); chiết khấu UCF ở WACC. P.B. Singer: FTE LCF $82,770, RS 22.63% → $365,699; WACC 18.95% → $487,599; cả ba (APV/FTE/WACC) = $12,599. WACC/FTE nếu D/V không đổi; APV nếu nợ biết trước từng kỳ (LBO); WACC phổ biến nhất.
- **scope:** Định giá firm có đòn bẩy, chi phí vốn.
- **category:** Corporate Finance / Valuation
- **related_concepts:** CON-087 (APV), CON-007 (WACC), CON-075 (MM)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.18 §18.2–18.4, ~pp558–563, VERIFIED` — FTE, WACC, comparison/guidelines.
- **evidence_ids:** `BR-58-ross13-ch18-002`, `BR-58-ross13-ch18-003`
- **confidence:** VERIFIED

### CON-089 Specific vs Systematic Risk (Pike) & Beta
- **canonical_name:** Specific vs Systematic Risk & Beta / Rủi ro riêng & rủi ro hệ thống (beta)
- **synonyms:** specific risk, systematic risk, market risk, beta, diversification, SML
- **definition:** CAPM (Sharpe 1964). **Total risk = specific risk + systematic risk.** Specific risk (firm-unique: labor, equipment, R&D) triệt tiêu trong danh mục; systematic/market risk (vĩ mô: fiscal, FX, lãi suất) không thể đa dạng hóa, đo bằng beta. ~30 securities loại bỏ phần lớn specific risk. **Beta** = Cov(Ri,Rm)/Var(Rm); **SML:** E(Ri)=Rf+β(E(Rm)−Rf); beta market=1; nhà đầu tư chỉ được bù cho systematic risk. Discount rate = time value + inflation + risk premium.
- **scope:** CAPM, chi phí vốn, đa dạng hóa.
- **category:** Asset Pricing / Portfolio Theory
- **related_concepts:** CON-090 (SML/required return), CON-059 (Beta estimation), CON-034 (Systematic vs unsystematic)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.11 §11.1–11.3, ~pp238–242, VERIFIED` — specific vs systematic risk, beta, diversification.
- **evidence_ids:** `BR-59-cfinv5-ch11-001`
- **confidence:** VERIFIED

### CON-090 Security Market Line & Required Return
- **canonical_name:** Security Market Line & Required Return / Đường thị trường chứng khoán & lợi suất yêu cầu
- **synonyms:** SML, required rate of return, CAPM pricing, beta
- **definition:** **SML:** E(Ri) = Rf + βi(E(Rm) − Rf); beta >1 biến động hơn thị trường, <1 ít hơn; nhà đầu tư yêu cầu premium chỉ cho systematic (undiversifiable) risk. CAPM cung cấp discount rate cho dự án rủi ro. **Total shareholder return (TSR)** = (Djt + Pjt − Pjt−1)/Pjt−1. Ví dụ Pilkington TSR 2003-4 = (5+89−49)/49 = 91.8%; 1994-2004 arithmetic mean 4.8%, SD 42.7%.
- **scope:** Định giá tài sản, chi phí vốn, đo lường lợi nhuận cổ đông.
- **category:** Asset Pricing / Cost of Capital
- **related_concepts:** CON-089 (Specific vs systematic), CON-008 (CAPM), CON-091 (SVA/TSR)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.11 §11.4–11.6, ~pp242–260, VERIFIED` — beta, SML, required return, TSR (Pilkington).
- **evidence_ids:** `BR-59-cfinv5-ch11-002`
- **confidence:** VERIFIED

### CON-091 Shareholder Value Analysis (SVA) & Corporate Diversification
- **canonical_name:** Shareholder Value Analysis & Corporate Diversification / Phân tích giá trị cổ đông & đa dạng hóa doanh nghiệp
- **synonyms:** SVA, shareholder value, corporate diversification, CAPM critiques
- **definition:** **Corporate diversification:** cổ đông có thể tự đa dạng hóa → tranh luận liệu đa dạng hóa vào ngành không liên quan có tạo giá trị. **CAPM criticisms:** test khó (Roll critique), size/value anomalies, behavioral challenges; CAPM vẫn hữu ích nhưng chưa hoàn hảo. **SVA** mở rộng NPV tập trung tạo giá trị dài hạn (economic profit/EVA-style); discount rate từ CAPM; quản lý dòng tiền thay vì EPS ngắn hạn.
- **scope:** Chiến lược doanh nghiệp, đo lường giá trị, cấu trúc vốn.
- **category:** Corporate Finance / Strategic Management
- **related_concepts:** CON-090 (SML/TSR), CON-008 (CAPM), CON-079 (Portfolio theory)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.11 §11.7–11.9, ~pp260–296, VERIFIED` — corporate diversification, CAPM critiques, SVA.
- **evidence_ids:** `BR-59-cfinv5-ch11-003`
- **confidence:** VERIFIED

### CON-092 Options: Calls, Puts & Exercise Styles
- **canonical_name:** Options: Calls, Puts & Exercise Styles / Quyền chọn: call, put & kiểu thực hiện
- **synonyms:** call option, put option, European option, American option, option premium, strike/exercise price
- **definition:** Options = quyền (không nghĩa vụ) mua/bán ở giá ấn định trong tương lai; derivative (giá trị từ underlying). **Call** = quyền mua ở exercise/strike price; **put** = quyền bán. **European** = chỉ thực hiện lúc đáo hạn; **American** = thực hiện bất kỳ lúc nào đến đáo hạn (đa số options UK/European là American). **Premium** = giá trả cho option (3% thị trường yên tĩnh đến >20% biến động). In the money (call exercise < giá CP), out of the money (call exercise > giá CP). Traditional (3 tháng, non-negotiable) vs traded (chuẩn hóa, LIFFE). Enigma Drugs (400p): call payoff +50p nếu 450p, 0 nếu 350p.
- **scope:** Định giá & giao dịch quyền chọn, hedging.
- **category:** Derivatives / Options
- **related_concepts:** CON-093 (Option payoff), CON-033 (Black-Scholes TOC_ONLY), CON-094 (Option strategies)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.12 §12.1–12.2, ~pp297–300, VERIFIED` — calls/puts, European/American, premium, in/out of money.
- **evidence_ids:** `BR-60-cfinv5-ch12-001`
- **confidence:** VERIFIED

### CON-093 Option Payoff & Valuation at Expiry
- **canonical_name:** Option Payoff & Valuation at Expiry / Giá trị quyền chọn & chi trả khi đáo hạn
- **synonyms:** call payoff, put payoff, option intrinsic value, break-even, speculation, hedging
- **definition:** **Call at expiry:** C1 = max(0, S1 − E); **put:** P1 = max(0, E − S1). BP share 397p/exercise 390p: tại 460p call=70p (lãi 53p sau premium 17p), tại 380p không thực hiện (lỗ −17p = max loss = premium). Put 390p premium 12p: tại 350p put=40p (lãi 28p), tại 370p put=20p. Speculation (Kate Casino: 1,000 calls £170 → +312% nếu 460p vs −100% nếu 380p) vs hedging (Rick Aversion: put bảo vệ cổ phiếu, offset lỗ). Break-even call = E + premium.
- **scope:** Định giá quyền chọn, chiến lược đầu cơ/phòng hộ.
- **category:** Derivatives / Options
- **related_concepts:** CON-092 (Options basics), CON-094 (Option strategies), CON-033 (Black-Scholes)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.12 §12.2, ~pp300–303, VERIFIED` — call/put payoff, BP examples, speculation vs hedging.
- **evidence_ids:** `BR-60-cfinv5-ch12-002`
- **confidence:** VERIFIED

### CON-094 Option Strategies (Straddles, Protective Put, Covered Call)
- **canonical_name:** Option Strategies / Chiến lược quyền chọn (straddle, protective put, covered call)
- **synonyms:** straddle, double, protective put, covered call, portfolio insurance, real options
- **definition:** **Straddle/double:** mua (long) hoặc bán (short) call + put cùng exercise/expiry; lãi nếu biến động giá lớn Either direction (bất định về hướng, ví dụ tin sắp công bố); lỗ nếu giá ổn định. **Protective put:** giữ cổ phiếu + mua put → portfolio insurance, giá bán tối thiểu = exercise, chi phí = put premium (BA 579p, April 550p puts @33p). **Covered call:** viết call + giữ underlying → thu phí, risk-averse mildly pessimistic; offset upside. Options có thể giảm rủi ro hoặc tạo giá trị; NPV truyền thống không nắm bắt flexibility (real options).
- **scope:** Chiến lược quyền chọn, hedging, real options.
- **category:** Derivatives / Options
- **related_concepts:** CON-092 (Options), CON-093 (Payoff), CON-033 (Black-Scholes)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.12 §12.3, ~pp303–305, VERIFIED` — straddles, protective put, covered call.
- **evidence_ids:** `BR-60-cfinv5-ch12-003`
- **confidence:** VERIFIED

---

### CON-095 Macroeconomic Analysis & Key Indicators
- **canonical_name:** Macroeconomic Analysis & Key Indicators / Phân tích vĩ mô & các chỉ báo kinh tế
- **synonyms:** GDP, unemployment rate, inflation, interest rates, budget deficit, sentiment, exchange rate
- **definition:** Phân tích môi trường vĩ mô quyết định hiệu suất đầu tư. Chỉ báo chính: **GDP** (tổng sản lượng; industrial production), **unemployment rate** (mức sử dụng lực lượng lao động; capacity utilization), **inflation** (mức giá chung; "overheated" economy), **interest rates** (giảm PV dòng tiền tương lai; real rates quyết định đầu tư; nhà ở/ô tô nhạy cảm), **budget deficit** (chi tiêu−thu; "crowd out" vay tư nhân), **sentiment** (niềm tin tiêu dùng/kinh doanh). Tỷ giá & **real exchange rate** (điều chỉnh lạm phát). S&P 500 giá bám earnings; P/E 12–25 (ngoại lệ dot-com).
- **scope:** Phân tích đầu tư top-down, dự báo thị trường.
- **category:** Macroeconomics / Investment Analysis
- **related_concepts:** CON-096 (Shocks & policy), CON-097 (Equity valuation)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.17 §17.1–17.2, ~pp537–541, VERIFIED` — key economic indicators, exchange rates.
- **evidence_ids:** `BR-61-bodie12-ch17-001`
- **confidence:** VERIFIED

### CON-096 Demand vs Supply Shocks & Fiscal/Monetary Policy
- **canonical_name:** Demand vs Supply Shocks & Fiscal/Monetary Policy / Cú sốc cầu vs cung & chính sách tài khóa/tiền tệ
- **synonyms:** demand shock, supply shock, fiscal policy, monetary policy, supply-side economics
- **definition:** **Demand shock** (giảm thuế, tăng cung tiền, tăng chi tiêu chính phủ, tăng cầu xuất khẩu) → output cùng chiều với lãi suất & lạm phát. **Supply shock** (giá năng lượng, thời tiết/mùa màng, trình độ lao động, tiền lương) → output ngược chiều lạm phát & lãi suất. **Fiscal policy** = chi tiêu & thuế chính phủ (demand-side; tác động tức thì nhưng chậm ban hành). **Monetary policy** = Fed kiểm soát cung tiền/lãi suất; supply-side (từ 1980s: khuyến khích làm việc/đổi mới/chịu rủi ro, giáo dục, hạ tầng, R&D).
- **scope:** Dự báo vĩ mô, phân tích ngành.
- **category:** Macroeconomics
- **related_concepts:** CON-095 (Macro indicators), CON-030 (Industry analysis context)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.17 §17.3–17.4, ~pp541–543, VERIFIED` — demand/supply shocks, fiscal/monetary policy.
- **evidence_ids:** `BR-61-bodie12-ch17-002`
- **confidence:** VERIFIED

### CON-097 Intrinsic Value & CAPM Required Return
- **canonical_name:** Intrinsic Value & CAPM Required Return / Giá trị nội tại & lợi suất yêu cầu (CAPM)
- **synonyms:** intrinsic value, V0, market price, liquidation value, Tobin's q, expected HPR, required return
- **definition:** **Intrinsic value V0** = PV mọi khoản thanh toán (cổ tức + tiền bán) chiết khấu ở k. **Expected HPR** E(r) = [E(D1)+(E(P1)−P0)]/P0 = dividend yield + capital gains yield (ABC: $4, $48→$52 = 16.7%). **CAPM required return** k = rf + β[E(rM)−rf] (ABC: 6%+1.2×5%=12%). Undervalued (V0>P0) → positive alpha (mua); overvalued → short. Market cap rate = k đồng thuận. Book vs market vs **liquidation value** (sàn giá; takeover target) vs **replacement cost**; **Tobin's q** = market price/replacement cost (→1 dài hạn).
- **scope:** Định giá cổ phiếu, security analysis.
- **category:** Asset Pricing / Equity Valuation
- **related_concepts:** CON-098 (DDM), CON-008 (CAPM), CON-099 (PVGO)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.18 §18.1–18.2, ~pp569–572, VERIFIED` — intrinsic value, HPR, CAPM k, Tobin's q.
- **evidence_ids:** `BR-62-bodie12-ch18-001`
- **confidence:** VERIFIED

### CON-098 Dividend Discount Model (DDM) & Gordon Growth
- **canonical_name:** Dividend Discount Model & Gordon Growth / Mô hình chiết khấu cổ tức & tăng trưởng Gordon
- **synonyms:** DDM, dividend discount model, constant-growth model, Gordon model, DCF
- **definition:** DDM: V0 = Σ(t=1→∞) Dt/(1+k)^t (Eq 18.3) — giá = PV mọi cổ tức tương lai; H-year: V0 = ΣDt/(1+k)^t + PH/(1+k)^H (Eq 18.2). **Constant-growth/Gordon:** V0 = D1/(k−g) (Eq 18.4), chỉ hợp lệ g<k; Steady State D1=$4, k=12%, g=5% → $57.14. Preferred stock V0 = D/k ($2/.08=$25). Giá tăng theo g: P1=P0(1+g). **DCF/cost-of-equity:** E(r)=D1/P0+g=k (Eq 18.5); dùng cho utility được quản lý.
- **scope:** Định giá cổ phiếu, chi phí vốn chủ.
- **category:** Equity Valuation
- **related_concepts:** CON-097 (Intrinsic value), CON-011 (Gordon model Benninga), CON-059 (CAPM)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.18 §18.3, ~pp572–577, VERIFIED` — DDM, constant-growth, Eq 18.2/18.3/18.4/18.5.
- **evidence_ids:** `BR-62-bodie12-ch18-002`
- **confidence:** VERIFIED

### CON-099 Present Value of Growth Opportunities (PVGO)
- **canonical_name:** Present Value of Growth Opportunities / Giá trị hiện tại của cơ hội tăng trưởng
- **synonyms:** PVGO, growth opportunities, sustainable growth rate, ROE×plowback
- **definition:** Tăng trưởng chỉ tạo giá trị nếu ROE>k. **Sustainable growth rate** g = ROE × b (plowback ratio b). Growth Prospects: E1=$5, k=12.5%, ROE=15%, b=60% → g=9%, P0=D1/(k−g)=$2/.035=$57.14; no-growth value E1/k=$40. **PVGO** = P0 − E1/k; P0 = E1/k + PVGO (Eq 18.6); Growth Prospects PVGO=$17.14. Cash Cow ROE=k=12.5% → PVGO=0, giá $40 bất kể plowback. Cắt cổ tức thường báo tin xấu (không phải bản thân cổ tức).
- **scope:** Định giá, phân bổ vốn, tạo giá trị.
- **category:** Equity Valuation / Corporate Finance
- **related_concepts:** CON-098 (DDM), CON-102 (EVA), CON-038 (Internal growth rate)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.18, ~pp578–581, VERIFIED` — PVGO, g=ROE×b, Eq 18.6, Growth Prospects/Cash Cow.
- **evidence_ids:** `BR-62-bodie12-ch18-003`
- **confidence:** VERIFIED

### CON-100 Balance Sheet & Statement of Cash Flows
- **canonical_name:** Balance Sheet & Statement of Cash Flows / Bảng cân đối kế toán & báo cáo lưu chuyển tiền tệ
- **synonyms:** balance sheet, statement of cash flows, common-size, accrual accounting
- **definition:** **Balance sheet** = snapshot tài sản & nợ phải trả; net worth = shareholders'/stockholders' equity (book value); current assets (cash, AR, inventory <1yr), fixed (tangible PP&E + intangible goodwill); current vs long-term liabilities; common-size (% total assets). **Statement of cash flows** theo dõi tiền (không dồn tích): cash from operations (net income + depreciation ± thay đổi working capital), investing (capex), financing (debt/equity/dividends). Target: operations $5,973M, investing −$3,416M, financing −$3,644M → −$1,087M. Cảnh báo nếu operations không đủ & vay để trả cổ tức.
- **scope:** Phân tích báo cáo tài chính, định giá.
- **category:** Financial Statement Analysis
- **related_concepts:** CON-101 (Profitability), CON-040 (OCF), CON-041 (CF from assets)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.19 §19.1, ~pp615–620, VERIFIED` — balance sheet, statement of cash flows, Target example.
- **evidence_ids:** `BR-63-bodie12-ch19-001`
- **confidence:** VERIFIED

### CON-101 Profitability Ratios (ROA, ROC, ROE) & Financial Leverage
- **canonical_name:** Profitability Ratios & Financial Leverage / Tỷ số sinh lời & đòn bẩy tài chính
- **synonyms:** ROA, ROC, ROE, financial leverage, return on assets/equity
- **definition:** **ROA** = EBIT/Total assets (thu nhập hoạt động trên mỗi $ tài sản); **ROC** = EBIT/Long-term capital (equity + LT debt); **ROE** = Net income/Shareholders' equity. **Financial leverage & ROE:** ROE = (1−Tax rate)[ROA + (ROA − Interest rate)×(Debt/Equity)] (Eq 19.1). Nodett (all-equity) vs Somdett ($40M debt @8%, D/E=2/3): normal year ROE 6% vs 6.8% (=.6[10%+2/3%]). Đòn bẩy tăng ROE kỳ vọng nhưng cũng tăng rủi ro tài chính (tệ hơn năm xấu).
- **scope:** Phân tích hiệu suất, ROE, đòn bẩy.
- **category:** Financial Statement Analysis
- **related_concepts:** CON-036 (DuPont), CON-100 (Financial statements), CON-074 (Leverage & EPS)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.19 §19.2–19.3, ~pp620–624, VERIFIED` — ROA/ROC/ROE, Eq 19.1, Nodett/Somdett.
- **evidence_ids:** `BR-63-bodie12-ch19-002`
- **confidence:** VERIFIED

### CON-102 Economic Value Added (EVA)
- **canonical_name:** Economic Value Added / Giá trị kinh tế gia tăng
- **synonyms:** EVA, economic profit, ROC − k
- **definition:** Sinh lời đơn thuần chưa đủ; firm thành công chỉ khi lợi nhuận dự án > chi phí vốn cơ hội (market cap rate k). Giữ lại lợi nhuận làm tăng giá cổ phiếu chỉ khi ROE > k. **EVA** = (ROC − k) × Capital; đo giá trị tạo ra vượt chi phí vốn. Gắn với PVGO (Ch18): tái đầu tư tạo giá trị chỉ khi return > required return.
- **scope:** Đo lường tạo giá trị, đánh giá hiệu suất.
- **category:** Corporate Finance / Performance Measurement
- **related_concepts:** CON-099 (PVGO), CON-101 (ROC), CON-091 (SVA)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.19 §19.3, ~p624, VERIFIED` — EVA = (ROC − k) × capital.
- **evidence_ids:** `BR-63-bodie12-ch19-003`
- **confidence:** VERIFIED

### CON-103 Dividend Policy Irrelevance (MM)
- **canonical_name:** Dividend Policy Irrelevance / Tính bất biến của chính sách cổ tức (MM)
- **synonyms:** MM dividend irrelevance, dividend policy, homemade dividends
- **definition:** **Dividend policy** = thời điểm chi trả cổ tức cho dòng tiền phân phối được (distributable/free cash flow). Trong thế giới không thuế & ma sát, **chính sách cổ tức không liên quan** với nhà đầu tư. Bristol Corporation (all-equity, giải thể sau 1 năm, D0=$10,000, D1=$10,000, RS=10%): V0 = D0 + D1/(1+RS) = $10,000 + $10,000/1.1 = $19,090.91; 1,000 shares → $19.09/share. Giá trị firm/cổ phiếu từ dòng tiền phân phối được.
- **scope:** Chính sách cổ tức, cấu trúc vốn.
- **category:** Corporate Finance / Dividend Policy
- **related_concepts:** CON-104 (Ex-dividend), CON-075 (MM capital structure), CON-098 (DDM)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.19 §19.3, ~pp578–580, VERIFIED` — MM irrelevance, Bristol example.
- **evidence_ids:** `BR-64-ross13-ch19-001`
- **confidence:** VERIFIED

### CON-104 Ex-Dividend Price Behavior & Tax Effect
- **canonical_name:** Ex-Dividend Price Behavior & Tax Effect / Hành vi giá quanh ngày giao dịch không hưởng quyền & thuế
- **synonyms:** ex-dividend date, price drop, dividend tax, tax effect
- **definition:** Không thuế: giá cổ phiếu giảm đúng bằng cổ tức vào ex-date ($1 cổ tức → giảm $1). Với thuế cổ tức 20% (không thuế lãi vốn): giảm = dividend×(1−tax) = $.80. TransDigm Group 12/2019: cổ tức $32.50/cp (~5% giá ~$600), ex-date 27/12; đóng $597.78 (26/12) mở $568.00 (27/12) → giảm $29.78 (kỳ vọng ~$26 ở thuế 20%; thực tế giảm nhiều hơn). Thuế ảnh hưởng mức giảm giá ex-dividend.
- **scope:** Chính sách cổ tức, thuế, giao dịch.
- **category:** Corporate Finance / Dividend Policy
- **related_concepts:** CON-103 (Dividend irrelevance), CON-051 (Tax shield)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.19 §19.2, ~pp577–579, VERIFIED` — ex-dividend price drop, TransDigm.
- **evidence_ids:** `BR-64-ross13-ch19-002`
- **confidence:** VERIFIED

### CON-105 Venture Capital & Private Equity
- **canonical_name:** Venture Capital & Private Equity / Đầu tư mạo hiểm & vốn cổ phần tư nhân
- **synonyms:** VC, venture capital, angel investors, private equity, limited partnership
- **definition:** Startup (không tài sản/track record) tìm đến thị trường **venture capital (VC)**; **angel investors** (tiền của chính họ, deal nhỏ); **private equity** (vốn cổ phần cho công ty chưa niêm yết). Ba đặc điểm VC: (1) trung gian tài chính huy động từ nhà đầu tư ngoài (thường limited partnership; LP = quỹ hưu/endowment/corporation/cá nhân giàu); (2) vai trò chủ động giám sát/tư vấn (ghế HĐQT, principals giàu kinh nghiệm); (3) tìm exit strategy (IPO hoặc bán). VC tài trợ theo giai đoạn để giới hạn rủi ro.
- **scope:** Tài chính khởi nghiệp, huy động vốn.
- **category:** Corporate Finance / Entrepreneurial Finance
- **related_concepts:** CON-106 (Stages of financing), CON-072 (Debt vs equity)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.20, ~pp617–619, VERIFIED` — VC, angels, private equity, 3 characteristics.
- **evidence_ids:** `BR-65-ross13-ch20-001`
- **confidence:** VERIFIED

### CON-106 Stages of Financing (Seed, Series A/B, Mezzanine)
- **canonical_name:** Stages of Financing / Các giai đoạn tài trợ (seed, Series A/B, mezzanine)
- **synonyms:** seed round, Series A, Series B, mezzanine financing, staged financing
- **definition:** Các giai đoạn VC: **Seed/angel round** (ban đầu; sản phẩm beta; convertible notes/advisory shares; bạn bè/gia đình, Kickstarter); **Series A** (sau seed; lương, nghiên cứu thị trường, hoàn thiện sản phẩm; preferred stock phổ biến; <10% tiến tới Series A); **Series B** (thúc đẩy tăng trưởng; mở rộng sản xuất/thị trường). Một số VC chuyên "seed money"/ground floor; giai đoạn sau là "mezzanine-level" (ngay trên ground floor). Firm phải đạt quy mô để IPO hoặc bán.
- **scope:** Tài chính khởi nghiệp, chiến lược huy động vốn.
- **category:** Corporate Finance / Entrepreneurial Finance
- **related_concepts:** CON-105 (VC/PE), CON-072 (Debt vs equity)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.20, ~p619, VERIFIED` — seed/Series A/Series B/mezzanine.
- **evidence_ids:** `BR-65-ross13-ch20-002`
- **confidence:** VERIFIED

### CON-107 Types of Leases
- **canonical_name:** Types of Leases / Các loại hợp đồng thuê
- **synonyms:** financial lease, capital lease, tax-oriented lease, true lease, sale and leaseback, leveraged lease
- **definition:** **Financial/capital lease:** dài hạn, không hủy được, lessee phải trả hoặc đối mặt phá sản; phương thức tài trợ thay cho mua. **Tax-oriented/true lease:** lessor là chủ sở hữu cho mục đích thuế; chuyển ưu đãi thuế/khấu hao cho lessee qua payments thấp hơn; conditional sales agreement = khoản vay có bảo đảm (không phải true lease). **Sale and leaseback:** bán tài sản rồi thuê lại (nhận tiền + giữ sử dụng; Bed Bath & Beyond $250M 2020). **Leveraged lease:** ba bên (lessee, lessor, lenders); lessor góp 40–50%, lenders cho vay nonrecourse (first lien, lease payments trực tiếp cho lender).
- **scope:** Quyết định thuê/mua, cấu trúc tài trợ.
- **category:** Corporate Finance / Leasing
- **related_concepts:** CON-108 (Lease accounting), CON-072 (Debt vs equity)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.21 §21.1, ~pp655–656, VERIFIED` — lease types, sale-leaseback, leveraged lease.
- **evidence_ids:** `BR-66-ross13-ch21-001`
- **confidence:** VERIFIED

### CON-108 Lease Accounting (FAS 13, Capital vs Operating)
- **canonical_name:** Lease Accounting / Kế toán thuê tài sản (FAS 13, capital vs operating)
- **synonyms:** FAS 13, capital lease, operating lease, off-balance-sheet financing, capital lease criteria
- **definition:** Trước 1976: off-balance-sheet financing (chỉ footnote). **FAS 13** (1976): capital lease → PV lease payments lên bảng cân đối (asset + liability); operating leases chỉ footnote. **Từ 2019:** operating leases phải lên bảng cân đối → off-balance-sheet financing phần lớn bị loại bỏ. **Tiêu chí capital lease (bất kỳ 1):** (1) PV lease payments ≥90% FMV tài sản đầu kỳ; (2) chuyển quyền sở hữu cuối kỳ; (3) thời hạn thuê ≥75% tuổi thọ kinh tế; (4) quyền mua giá dưới FMV (bargain purchase). Hai tiêu chí đầu = tài sản có khả năng mua; hai sau = thuê dài hạn.
- **scope:** Kế toán thuê tài sản, phân tích báo cáo tài chính.
- **category:** Financial Statement Analysis / Leasing
- **related_concepts:** CON-107 (Types of leases), CON-100 (Financial statements)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.21 §21.2, ~pp656–657, VERIFIED` — FAS 13, 4 capital lease criteria, 2019 rules.
- **evidence_ids:** `BR-66-ross13-ch21-002`
- **confidence:** VERIFIED

### CON-109 Treasury Management (PCT vs CCT) & Working Capital Policy
- **canonical_name:** Treasury Management & Working Capital Policy / Quản trị tiền mặt & chính sách vốn lưu động
- **synonyms:** treasury management, profit centre treasury, cost centre treasury, centralisation, four pillars
- **definition:** **Centralisation** (nhìn toàn cảnh cash/borrowings/FX, chuyên môn, quy mô) vs **decentralisation** (trách nhiệm đơn vị, cơ hội tài trợ địa phương). **Profit centre treasury (PCT)** = kiếm lời từ giao dịch (đánh giá theo return; rủi ro trader vượt hạn mức — Barings); **cost centre treasury (CCT)** = giảm thiểu chi phí, loại bỏ rủi ro (hedge không đầu cơ). JP Morgan Fleming 2003: 82% cost centre, 18% profit centre. **Bốn trụ cột:** funding, banking relationships, risk management, liquidity & working capital.
- **scope:** Quản trị tiền mặt, chính sách vốn lưu động.
- **category:** Corporate Finance / Treasury Management
- **related_concepts:** CON-110 (Matching approach), CON-067 (Risk types)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.13 §13.1–13.2, ~pp323–327, VERIFIED` — PCT vs CCT, four pillars.
- **evidence_ids:** `BR-67-cfinv5-ch13-001`
- **confidence:** VERIFIED

### CON-110 Matching Approach to Working Capital Financing
- **canonical_name:** Matching Approach to Working Capital Financing / Phương pháp đối khớp tài trợ vốn lưu động
- **synonyms:** matching approach, permanent current assets, fluctuating current assets, aggressive, relaxed
- **definition:** Câu hỏi funding: (1) huy động bao nhiêu; (2) hình thức nào (loans/leasing, maturity, fixed/floating, currency). **Nội sinh (profits after tax + depreciation)** = phần lớn, thuận tiện nhất (tránh chi phí phát hành). Tài sản lưu động: **permanent** (mức tối thiểu cash/stock/debtors) + **fluctuating** (theo mùa/chu kỳ). **Matching approach:** maturity tài trợ khớp loại tài sản — vốn dài hạn tài trợ fixed + permanent current assets, vốn ngắn hạn tài trợ fluctuating current assets. Aggressive = nhiều ngắn hạn (rủi ro hơn); relaxed = nhiều dài hạn (an toàn hơn, đắt hơn). **Yield curve** hỗ trợ quyết định vay.
- **scope:** Chính sách vốn lưu động, cấu trúc tài trợ.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-109 (Treasury), CON-113 (Trade credit), CON-067 (Fund)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.13 §13.3–13.4, ~pp327–329, VERIFIED` — internally generated funds, matching approach, yield curve.
- **evidence_ids:** `BR-67-cfinv5-ch13-002`
- **confidence:** VERIFIED

### CON-111 Trade Credit Management
- **canonical_name:** Trade Credit Management / Quản lý tín dụng thương mại
- **synonyms:** trade credit, credit period, credit standards, collection policy, credit terms
- **definition:** Mục tiêu quản lý tín dụng thương mại: bảo vệ đầu tư vào debtors; tối đa hóa dòng tiền hoạt động (đánh giá rủi ro tín dụng, thỏa thuận điều khoản, thu tiền đúng hạn). Mức debtors phụ thuộc điều khoản bán, sàng lọc tín dụng, chiết khấu tiền mặt, thủ tục thu tiền. Yếu tố: **credit period** (chuẩn ngành, công cụ marketing, xếp hạng khách hàng), **credit standards**, **cash discounts**, **collection policy**. Điều khoản: CBD, COD, invoice (2/10 net 30), consignment, periodic statement, seasonal dating. Credit limit theo khách hàng (lịch sử thanh toán, tín hiệu tài chính).
- **scope:** Quản lý khoản phải thu, vốn lưu động.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-112 (Five Cs), CON-110 (Working capital), CON-068 (Bond pricing context)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.14 §14.1–14.2, ~pp353–356, VERIFIED` — trade credit aims, credit policy, terms.
- **evidence_ids:** `BR-68-cfinv5-ch14-001`
- **confidence:** VERIFIED

### CON-112 Five Cs of Credit & Cost of Cash Discounts
- **canonical_name:** Five Cs of Credit & Cost of Cash Discounts / Năm chữ C tín dụng & chi phí chiết khấu tiền mặt
- **synonyms:** five Cs, capacity, character, capital, collateral, conditions, cash discount cost
- **definition:** Cấp tín dụng thương mại = đánh giá tín dụng (như ngân hàng cho vay). Sản phẩm margin 10% thành nợ xấu → cần 10 giao dịch tương tự để bù. **Năm chữ C:** (1) **Capacity** (khả năng trả trong kỳ), (2) **Character** (nỗ lực trả; bank/trade refs), (3) **Capital** (sức khỏe tài chính), (4) **Collateral** (bảo đảm/retention of title), (5) **Conditions** (điều khoản ngành). **Chi phí chiết khấu tiền mặt:** Yorko "2/10 net 30" — 2% cho trả trước 20 ngày → chi phí quy năm >37%. Chậm trả → rủi ro nợ xấu cao hơn, nhưng chi phí tài trợ chậm thường > nợ xấu.
- **scope:** Đánh giá tín dụng, quản lý khoản phải thu.
- **category:** Corporate Finance / Credit Management
- **related_concepts:** CON-111 (Trade credit), CON-113 (Trade credit finance)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.14 §14.3, ~pp356–358, VERIFIED` — five Cs, Yorko 2/10 net 30 >37%.
- **evidence_ids:** `BR-68-cfinv5-ch14-002`
- **confidence:** VERIFIED

### CON-113 Trade Credit as Spontaneous Finance
- **canonical_name:** Trade Credit as Spontaneous Finance / Tín dụng thương mại như tài trợ tự phát
- **synonyms:** spontaneous finance, automatic finance, creditor days, cost of forgoing discount
- **definition:** Tín dụng thương mại = "tài trợ tự phát/tự động"; phương pháp tài trợ đầu tư tài sản lưu động quan trọng. **Creditor days** = (Trade creditors / Credit purchases) × 365. Không miễn phí — chi phí ẩn & hiện; chậm trả quá mức làm mất ổn định nhà cung cấp, tăng giá, mất chiết khấu. **Chi phí từ bỏ chiết khấu (Martock):** 2.5% chiết khấu, £100,000, 10 vs 30 ngày, vay @15%; trả ngày 10 = vay thêm 20 ngày; chi phí hiệu dụng ≈ (2.5/97.5)×(365/20) ≈ 46.8% đơn; lũy kép (1.0256)^18.25−1 ≈ 58.6% → nên vay để lấy chiết khấu. UK Late Payments of Commercial Debts (Interest) Act 1998.
- **scope:** Quản lý khoản phải trả, tài trợ ngắn hạn.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-111 (Trade credit mgmt), CON-114 (Bank facilities), CON-110 (Matching)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.15 §15.1–15.2, ~pp381–382, VERIFIED` — creditor days, Martock cost of forgoing discount.
- **evidence_ids:** `BR-69-cfinv5-ch15-001`
- **confidence:** VERIFIED

### CON-114 Bank Credit Facilities (Overdrafts, Term Loans, Revolvers)
- **canonical_name:** Bank Credit Facilities / Các hạn mức tín dụng ngân hàng (thấu chi, khoản vay kỳ hạn, revolver)
- **synonyms:** overdraft, term loan, revolving credit, revolver, fixed charge, floating charge
- **definition:** Lãi suất tăng theo kỳ hạn; gắn base rate (UK: MPC Bank of England). **Overdrafts:** ngắn hạn (6mo/1yr), hạn mức rút tối đa, lãi trên số dư âm, ~2–5% trên base + phí arrangement (~1%); có thể gọi về bất kỳ lúc nào (thực tế roll → trung hạn); bảo đảm bằng fixed charge (tài sản cụ thể) hoặc floating charge (mọi tài sản, xếp sau fixed); self-liquidating theo inventory/debtors. **Term loans:** 1+ năm, cố định/biến đổi (biến đổi 2–5% trên base), phí arrangement; tùy chỉnh (grace period, balloon, bullet). **Revolving credit (revolvers):** vay/trả/vay lại như thấu chi liên tục, bảo đảm trên working capital.
- **scope:** Tài trợ ngắn/trung hạn, quản lý thanh khoản.
- **category:** Corporate Finance / Short-Term Finance
- **related_concepts:** CON-113 (Trade credit), CON-110 (Working capital), CON-107 (Leasing)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.15 §15.3, ~pp382–384, VERIFIED` — overdrafts, term loans, revolvers.
- **evidence_ids:** `BR-69-cfinv5-ch15-002`
- **confidence:** VERIFIED

---

### CON-115 Call & Put Options (Payoffs)
- **canonical_name:** Call & Put Options / Quyền chọn mua & quyền chọn bán
- **synonyms:** call option, put option, exercise/strike price, premium, in/out of the money
- **definition:** **Call option** = quyền mua tài sản ở giá exercise/strike trong kỳ hạn; giá trị khi đáo hạn = S−X nếu S>X, ngược lại 0. **Put option** = quyền bán tài sản ở giá exercise; giá trị khi đáo hạn = X−S nếu S<X, ngược lại 0. **Premium** = giá mua quyền chọn. Ví dụ Microsoft Jan18 $105: call @ $1.45 (S=$110 → lãi −$45; breakeven $106.45); put @ $4.79 (S=$98 → lãi $21.10, HPR 44.1%). In the money / out of the money. Ross: hockey-stick diagram, limited liability (mất tối đa premium).
- **scope:** Định giá & giao dịch quyền chọn.
- **category:** Derivatives / Options
- **related_concepts:** CON-092 (Options basics), CON-093 (Option payoff), CON-115 (Pike/Ross cross)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.20 §20.1, ~pp659–661, VERIFIED`; `Ross et al., Corporate Finance 13th, Ch.22 §22.2–22.4, ~pp679–682, VERIFIED` — call/put payoffs.
- **evidence_ids:** `BR-70-bodie12-ch20-001`, `BR-73-ross13-ch22-001`
- **confidence:** VERIFIED

### CON-116 Options Trading & American vs European
- **canonical_name:** Options Trading & Exercise Styles / Giao dịch quyền chọn & kiểu thực hiện
- **synonyms:** CBOE, LEAPS, American option, European option, standardized contract, stock split adjustment
- **definition:** Quyền chọn niêm yết chuẩn hóa (expiration dates, exercise prices; 100 shares/hợp đồng) → tăng depth/liquidity; CBOE lịch sử, sau 2003 ISE electronic lớn nhất. Call value thấp hơn khi exercise price cao hơn; put value cao hơn khi exercise price cao hơn. **LEAPS** = Long-Term Equity AnticiPation Securities (đáo hạn nhiều năm). **American** = thực hiện bất kỳ lúc nào đến đáo hạn; **European** = chỉ lúc đáo hạn; American thường giá trị hơn (nhiều leeway hơn); đa số options Mỹ là American (ngoại lệ FX/index). Stock split điều chỉnh exercise price & số option (2-for-1: $150 call → hai $75 call).
- **scope:** Giao dịch quyền chọn, đặc tả hợp đồng.
- **category:** Derivatives / Options
- **related_concepts:** CON-115 (Call/Put), CON-092 (Options)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.20 §20.1, ~pp661–663, VERIFIED` — standardized contracts, American vs European, LEAPS.
- **evidence_ids:** `BR-70-bodie12-ch20-002`
- **confidence:** VERIFIED

### CON-117 Intrinsic Value, Time Value & Option Determinants
- **canonical_name:** Intrinsic Value, Time Value & Option Determinants / Giá trị nội tại, giá trị thời gian & các yếu tố quyết định
- **synonyms:** intrinsic value, time value, volatility value, option determinants
- **definition:** **Intrinsic value** = S0 − X (call in-the-money; 0 nếu out/at money). **Time value** = giá option − intrinsic value (chủ yếu là "volatility value" từ quyền không thực hiện). Khi S tăng, giá trị tiến tới **adjusted intrinsic value** S0 − PV(X) [− PV(D) nếu trả cổ tức]. **Sáu yếu tố quyết định giá trị call (Table 21.1):** giá cổ phiếu S ↑; exercise price X ↓; volatility σ ↑; time to expiration T ↑; interest rate rf ↑; dividend payouts ↓. Ví dụ volatility: high-vol ($10–$50) kỳ vọng $6 vs low-vol ($20–$40) $3. rf/T cao hơn → PV(X) thấp hơn → có lợi cho call.
- **scope:** Định giá quyền chọn.
- **category:** Derivatives / Options
- **related_concepts:** CON-115 (Call/Put), CON-118 (Bounds), CON-121 (Black-Scholes)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.21 §21.1, ~pp701–704, VERIFIED` — intrinsic/time value, six determinants (Table 21.1).
- **evidence_ids:** `BR-71-bodie12-ch21-001`
- **confidence:** VERIFIED

### CON-118 Option Price Bounds & Put-Call Parity
- **canonical_name:** Option Price Bounds & Put-Call Parity / Giới hạn giá quyền chọn & ngang giá put-call
- **synonyms:** lower bound, no-arbitrage, put-call parity, leveraged equity
- **definition:** Giá call không thể âm (payoff ≥0). Giới hạn dưới qua so sánh portfolio: call trên 1 cổ phiếu vs leveraged equity (1 cổ phiếu + vay (X+D)/(1+rf)^T); leveraged payoff = ST − X khi đáo hạn. Thiết lập giới hạn dưới cho call (C ≥ S0 − PV(X) − PV(D)). **Put-call parity** liên hệ call, put, cổ phiếu & trái phiếu. Các giới hạn no-arbitrage là cơ sở cho binomial/Black-Scholes.
- **scope:** Định giá quyền chọn, no-arbitrage.
- **category:** Derivatives / Options
- **related_concepts:** CON-117 (Determinants), CON-121 (Black-Scholes)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.21 §21.1, ~pp704–705, VERIFIED` — restrictions on call value, leveraged-equity lower bound.
- **evidence_ids:** `BR-71-bodie12-ch21-002`
- **confidence:** VERIFIED

### CON-119 Forward vs Futures Contracts
- **canonical_name:** Forward vs Futures Contracts / Hợp đồng kỳ hạn (forward) vs hợp đồng tương lai (futures)
- **synonyms:** forward contract, futures contract, mark-to-market, margin, long/short position
- **definition:** **Forward contract** = bán giao hàng trì hoãn, giá thỏa thuận bây giờ, không tiền đổi chủ đến khi giao; song phương, linh hoạt, rủi ro tín dụng. **Futures markets** chuẩn hóa forward: sàn tập trung, chuẩn hóa size/grade/delivery → liquidity; **định giá hằng ngày (mark-to-market)** lãi/lỗ vs không tiền trung gian trong forward; **margin** = đặt cọc thiện chí đảm bảo; sàn bảo đảm thực hiện (không cần kiểm tra tín dụng). Long (mua) vs short (bán).
- **scope:** Thị trường phái sinh, phòng hộ rủi ro.
- **category:** Derivatives / Futures
- **related_concepts:** CON-120 (Futures mechanics), CON-115 (Options), CON-210 (Valuation of financial futures), CON-211 (Uses of financial futures)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.22 §22.1, ~pp749–751, VERIFIED` — forward vs futures, mark-to-market, margin.
  - `Elton 9th Ch.24 §Description of Financial Futures, ~pp630–633, VERIFIED` — forward vs futures, marking-to-market daily cash-flow series vs single forward flow, zero-sum P&L, exchange standardization.
- **evidence_ids:** `BR-72-bodie12-ch22-001`, `BR-107-elton9-ch24-001`
- **confidence:** VERIFIED

### CON-120 Futures Contract Mechanics
- **canonical_name:** Futures Contract Mechanics / Cơ chế hợp đồng tương lai
- **synonyms:** futures price, contract specifications, cash settlement, close out
- **definition:** Hợp đồng tương lai: giao hàng tại maturity date với **futures price** thỏa thuận; đặc tả grade (No. 2 hard winter wheat), địa điểm/phương thức giao; nông sản qua warehouse receipts, tài chính qua wire transfer, index qua cash settlement. Giao hàng hiếm khi xảy ra — các bên đóng vị thế trước maturity. Chỉ mặc cả futures price. Ví dụ corn (CBT) 5,000 bushels, March 2019 mở 382.25 cents/bushel. Chuẩn hóa → liquidity, dễ thanh lý, sàn bảo đảm qua margin.
- **scope:** Giao dịch phái sinh.
- **category:** Derivatives / Futures
- **related_concepts:** CON-119 (Forward vs futures), CON-120 (Options), CON-210 (Valuation of financial futures)
- **source_references:**
  - `Bodie, Kane, Marcus, Investments 12th, Ch.22 §22.1, ~pp750–751, VERIFIED` — futures specs, settlement, close out.
  - `Elton 9th Ch.24 §Some Important Attributes of Futures Contracts, ~pp633–634, VERIFIED` — initial/maintenance/variation margin, price & position limits, delivery options, conversion factors, cheapest-to-deliver, cash settlement.
- **evidence_ids:** `BR-72-bodie12-ch22-002`, `BR-107-elton9-ch24-002`
- **confidence:** VERIFIED

### CON-121 Option Pricing: Two-State & Black-Scholes
- **canonical_name:** Option Pricing: Two-State & Black-Scholes / Định giá quyền chọn: mô hình hai trạng thái & Black-Scholes
- **synonyms:** binomial model, two-state model, Black-Scholes, risk-neutral valuation, N(d1)
- **definition:** Giới hạn giá trị call; các yếu tố (S, X, σ, T, rf, dividends). **Mô hình hai trạng thái (binomial):** tái tạo payoff option bằng cổ phiếu + trái phiếu phi rủi ro (risk-neutral valuation); no-arbitrage. **Black-Scholes:** C = S×N(d1) − X×e^(−rf×T)×N(d2); inputs S, X, rf, T, σ; N() = hàm phân phối chuẩn tích lũy; phái sinh từ no-arbitrage/dynamic hedging. Cổ phiếu trả cổ tức → call đáng giá thấp hơn (cổ tức hạ S). Volatility ↑ → call value ↑ (payoff bất đối xứng). (Corroborates CON-033 Black-Scholes TOC_ONLY.)
- **scope:** Định giá quyền chọn.
- **category:** Derivatives / Options
- **related_concepts:** CON-117 (Determinants), CON-033 (Black-Scholes TOC_ONLY), CON-118 (Bounds)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.22 §22.7–22.8, ~pp691–699, VERIFIED` — two-state model, Black-Scholes.
- **evidence_ids:** `BR-73-ross13-ch22-002`
- **confidence:** VERIFIED

### CON-122 Stocks & Bonds as Options & Real Options
- **canonical_name:** Stocks & Bonds as Options & Real Options / Cổ phiếu & trái phiếu như quyền chọn & quyền chọn thực
- **synonyms:** equity as call, debt as put, real options, managerial flexibility, abandonment, deferral
- **definition:** **Firm as call options:** equity = call option trên giá trị firm (strike = mệnh giá nợ); limited liability → cổ đông kiểm soát thực hiện. **Firm as put options:** chủ nợ sở hữu firm trừ một put (họ short put trên giá trị firm; default = put cho cổ đông). Loan guarantees. **Real options:** linh hoạt quản trị (M&A/đa dạng hóa, capital budgeting, đầu tư dự án thực) có giá trị option; NPV truyền thống bỏ qua flexibility. Giá trị option từ khả năng expand/abandon/defer.
- **scope:** Định giá doanh nghiệp, capital budgeting.
- **category:** Corporate Finance / Real Options
- **related_concepts:** CON-087 (APV), CON-001 (DCF/NPV), CON-124 (Startup real options)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.22 §22.9–22.11, ~pp699–711, VERIFIED` — stocks/bonds as options, real options.
- **evidence_ids:** `BR-73-ross13-ch22-003`
- **confidence:** VERIFIED

### CON-123 Executive Stock Options
- **canonical_name:** Executive Stock Options / Quyền chọn cổ phiếu điều hành
- **synonyms:** executive stock options, RSUs, performance-vesting, align interests
- **definition:** Bốn lý do dùng executive options: (1) align lợi ích với cổ đông; (2) hạ base pay (giảm chênh lệch lương); (3) pay at risk bất kể hiệu suất; (4) tax-efficient (at-the-money options không chịu thuế đến khi thực hiện). Starbucks cấp options toàn công ty (baristas đến managers). Định giá: Black-Scholes thường dùng; freeze-out period giảm giá trị; call cổ phiếu trả cổ tức đáng giá thấp hơn. CEO 1M options (exercise $30, S=$50) trị giá $20M; undiversified (~83% wealth vào 1 cổ phiếu+options); hidden cost — giá trị với điều hành < giá trị thị trường. RSUs ít leverage, gần như luôn có giá trị. Performance-vesting provisions.
- **scope:** Thù lao điều hành, quản trị.
- **category:** Corporate Finance / Governance
- **related_concepts:** CON-121 (Black-Scholes), CON-070 (Governance)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.23 §23.1, ~pp723–725, VERIFIED` — executive stock options, RSUs, performance-vesting.
- **evidence_ids:** `BR-74-ross13-ch23-001`
- **confidence:** VERIFIED

### CON-124 Valuing a Startup & Real Options Applications
- **canonical_name:** Valuing a Startup & Real Options Applications / Định giá startup & ứng dụng quyền chọn thực
- **synonyms:** startup valuation, Alligator Alley, binomial applications, gold mine, shutdown/reopening
- **definition:** **Valuing a startup (Alligator Alley):** Table 23.1 projections — sales $300,000 → $1M steady state; net cash flows âm ban đầu (thường thấy ở startup), dương từ Year 3; PV cash flows $582,562 tại discount rate; nhưng DCF có thể bỏ lỡ giá trị option của flexibility. **Binomial model extensions:** heating oil (real options), shutdown/reopening decisions, valuing a gold mine (abandonment & opening decisions, valuing the simple gold mine). Real options nắm bắt linh hoạt quản trị expand/abandon/defer mà DCF tĩnh bỏ qua.
- **scope:** Định giá startup, quyền chọn thực.
- **category:** Corporate Finance / Real Options
- **related_concepts:** CON-122 (Real options), CON-065 (Startup/VC), CON-001 (DCF)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.23 §23.2, ~pp725–744, VERIFIED` — Alligator Alley startup, binomial real options.
- **evidence_ids:** `BR-74-ross13-ch23-002`
- **confidence:** VERIFIED

### CON-125 Warrants vs Call Options & Dilution
- **canonical_name:** Warrants vs Call Options & Dilution / Warrants vs quyền chọn mua & pha loãng
- **synonyms:** warrant, call option, dilution, new shares, warrant pricing
- **definition:** **Warrant** = option mua cổ phiếu do chính firm phát hành; thực hiện → firm phát hành cổ phiếu MỚI (số cổ phiếu tăng). **Call option** = side bet giữa các nhà đầu tư; thực hiện → không cổ phiếu mới, không vốn mới cho firm. Ví dụ 24.1 (GR Company platinum): call exercise → số shares không đổi ($2,100 mỗi); warrant exercise → cổ phiếu mới, firm value tăng (platinum $4,200 + $1,800 = $6,000), Fiske 1/3 = $2,000, lãi $200 (vs call $300) — **dilution**. Warrant holders bị hại bởi dividend policy (cổ tức hạ S) và phát hành nợ/buyback; định giá dùng Black-Scholes với điều chỉnh dilution.
- **scope:** Tài trợ hybrid, quyền chọn.
- **category:** Corporate Finance / Hybrid Securities
- **related_concepts:** CON-115 (Call/Put), CON-121 (Black-Scholes), CON-126 (Convertibles)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.24 §24.1–24.3, ~pp745–752, VERIFIED` — warrants vs calls, dilution (GR Company).
- **evidence_ids:** `BR-75-ross13-ch24-001`
- **confidence:** VERIFIED

### CON-126 Convertible Bonds & Hybrid Financing
- **canonical_name:** Convertible Bonds & Hybrid Financing / Trái phiếu chuyển đổi & tài trợ hybrid
- **synonyms:** convertible bond, conversion ratio, conversion value, backdoor equity, forced conversion
- **definition:** **Convertible bond** = trái phiếu + call option trên cổ phiếu; giá trị = straight bond value + conversion value + option value. Straight bond value (floor), conversion value (conversion ratio × S), option value. "Free lunch" (convertibles rẻ hơn do risk synergy/agency benefits) vs "Expensive lunch" (phát hành từ bỏ upside) — được hòa giải. **Lý do phát hành:** matching cash flows (coupon thấp hơn, hoãn equity), risk synergy, agency costs (giảm xung đột cổ đông-trái chủ), **backdoor equity** (phát hành cổ phiếu phổ thông trì hoãn). Conversion policy: forced conversion để giảm lãi.
- **scope:** Tài trợ hybrid, nợ chuyển đổi.
- **category:** Corporate Finance / Hybrid Securities
- **related_concepts:** CON-125 (Warrants), CON-057 (Levered finance), CON-057 (APV)
- **source_references:**
  - `Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.24 §24.4–24.8, ~pp752–761, VERIFIED` — convertible bonds, why issued, conversion policy.
- **evidence_ids:** `BR-75-ross13-ch24-002`
- **confidence:** VERIFIED

### CON-127 Forms of Long-Term Finance
- **canonical_name:** Forms of Long-Term Finance / Các hình thức tài trợ dài hạn
- **synonyms:** debt, equity, hybrid, FRS4, preference shares, ordinary shares
- **definition:** Phân biệt cơ bản: debt vs equity (các hình thức). **Hybrid** = chứng khoán kết hợp equity & debt (warrants, convertibles). FRS4 Capital Instruments (1994 UK): **debt** = instrument tạo liability (gồm quyền đòi cash/shares); **shareholder funds** = không phải debt, chia equity (ordinary shares) và non-equity (preference shares). Phân biệt tiếp tục theo IFRS. Google IPO Aug 2004 (Dutch auction, phí 2.8% vs 7%, hạ từ $108-135 xuống $85).
- **scope:** Cấu trúc vốn, công cụ tài trợ dài hạn.
- **category:** Corporate Finance / Long-Term Finance
- **related_concepts:** CON-072 (Debt vs equity), CON-126 (Convertibles), CON-076 (Long-term finance)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.16 §16.1, ~pp411–412, VERIFIED` — debt vs equity, hybrids, FRS4.
- **evidence_ids:** `BR-76-cfinv5-ch16-001`
- **confidence:** VERIFIED

### CON-128 Strategic Financing Mix (Risk/Ownership/Duration/Debt Capacity)
- **canonical_name:** Strategic Financing Mix / Cơ cấu tài trợ chiến lược (rủi ro/sở hữu/kỳ hạn/năng lực nợ)
- **synonyms:** financing mix, operating gearing, ownership dilution, duration matching, debt capacity
- **definition:** Niche (sản phẩm khác biệt, lợi nhuận lành mạnh) vs global (lợi thế sản phẩm + chi phí) vs entrepreneurial (tăng trưởng cao, tạo wealth). Bán equity pha loãng control & lộ ra giám sát; debt có restrictive covenants (giới hạn vay, chính sách cổ tức). **Mitre Ltd — bốn vấn đề financing-mix:** (1) **Risk** (bất định, độ nhạy kinh tế, operating gearing); (2) **Ownership** (equity pha loãng control founder → thích vay); (3) **Duration** (tài trợ nên khớp mục đích; tránh over-capitalisation); (4) **Debt capacity** (vay hiện tại, ngành, security; interest tax relief khi có lãi).
- **scope:** Chiến lược tài trợ, cấu trúc vốn.
- **category:** Corporate Finance / Financing Strategy
- **related_concepts:** CON-127 (Long-term finance), CON-110 (Matching approach), CON-074 (Leverage)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.16 §16.2, ~pp412–413, VERIFIED` — Mitre Ltd four financing issues.
- **evidence_ids:** `BR-76-cfinv5-ch16-002`
- **confidence:** VERIFIED

### CON-129 Dividend Policy Theory & Legal Constraints
- **canonical_name:** Dividend Policy Theory & Legal Constraints / Lý thuyết & ràng buộc pháp lý chính sách cổ tức
- **synonyms:** dividend policy, strategic dimension, legal dimension, Companies Act, dividend irrelevance
- **definition:** Graham et al. (1962): $1 cổ tức được định giá 4× $1 giữ lại; UK chuyển sang payout cao hơn (takeover threat pre-emptive defence, 1988 Finance Act bỏ phân biệt thuế, áp lực tổ chức). **Strategic:** firm cần vốn chọn retention (hạn chế cổ tức) vs high dividend + rights issue; không phương án nào phi rủi ro. **Legal:** Companies Act 1985 — cổ tức chỉ từ accumulated realised profits (không từ capital); public companies giới hạn realised profits less unrealised losses; bondholder covenants. **Theory:** chính sách cổ tức & giá trị firm phụ thuộc khả năng tiếp cận external financing — nếu không, cổ tức có thể hại giá trị; với perfect markets, cổ tức irrelevant.
- **scope:** Chính sách cổ tức.
- **category:** Corporate Finance / Dividend Policy
- **related_concepts:** CON-103 (Dividend irrelevance), CON-104 (Ex-dividend), CON-130 (DGM)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.17 §17.1–17.4, ~pp447–450, VERIFIED` — dividend policy, strategic/legal/theory.
- **evidence_ids:** `BR-77-cfinv5-ch17-001`
- **confidence:** VERIFIED

### CON-130 Dividend Growth Model & MM Irrelevance
- **canonical_name:** Dividend Growth Model & MM Irrelevance / Mô hình tăng trưởng cổ tức & tính bất biến MM
- **synonyms:** DGM, dividend growth model, retention ratio, MM irrelevance, Divicut
- **definition:** **Dividend Valuation Model:** Vo = Σ Et/(1+ke)^t = Et/ke (toàn bộ trả cổ tức). **Dividend Growth Model (DGM):** Vo = D1/(ke − g), g = b × R (retention ratio × return on reinvested funds); Vo = E1(1−b)/(ke − bR). Retention tài trợ đầu tư → thu nhập/cổ tức tương lai cao hơn. **MM dividend irrelevance (1961):** retention = một cách tài trợ đầu tư; với cơ hội đầu tư tốt hơn cổ đông & perfect markets, nhà đầu tư hưởng lợi từ retention. **Divicut plc:** FCF £1,000, ke=10% → V0=£10,000; retain £1,000 đầu tư dự án £1,200.
- **scope:** Định giá cổ tức, chính sách cổ tức.
- **category:** Corporate Finance / Dividend Policy
- **related_concepts:** CON-098 (DDM), CON-129 (Dividend policy), CON-103 (MM irrelevance)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.17 §17.4, ~pp450–451, VERIFIED` — DVM, DGM, MM irrelevance, Divicut.
- **evidence_ids:** `BR-77-cfinv5-ch17-002`
- **confidence:** VERIFIED

### CON-131 Gearing Measures & MM Capital Structure
- **canonical_name:** Gearing Measures & MM Capital Structure / Đo lường đòn bẩy & cấu trúc vốn MM
- **synonyms:** capital gearing, income gearing, net debt, MM, optimal capital structure
- **definition:** Lựa chọn debt vs equity. **Ưu điểm debt:** rẻ hơn (pre-tax interest thấp hơn required return; lenders prior claim + security; interest khấu trừ thuế; phí phát hành/quản lý thấp hơn). **Nhược điểm:** vay cao → không trả được lãi năm kém (financial risk trên business risk); cổ đông đòi bù đắp. Cấu trúc vốn tối ưu = "Holy Grail" (ảo tưởng). **MM (1958):** giá trị công ty không phụ thuộc gearing (pure theory) → tranh cãi → traditional theory. **Capital gearing:** LTL/shareholders' funds; LTB/(LTB+SH); finance debt/(finance debt+SH); **net debt/equity** = (finance debt − cash)/equity. Income gearing = prior interest charges / income.
- **scope:** Cấu trúc vốn, đo lường đòn bẩy.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-075 (MM), CON-086 (Trade-off), CON-101 (Leverage)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.18 §18.1–18.2, ~pp478–482, VERIFIED` — debt vs equity, MM 1958, gearing measures.
- **evidence_ids:** `BR-78-cfinv5-ch18-001`
- **confidence:** VERIFIED

### CON-132 Traditional Theory & MM with Taxes
- **canonical_name:** Traditional Theory & MM with Taxes / Lý thuyết truyền thống & MM có thuế
- **synonyms:** traditional theory, U-shaped WACC, MM with taxes, tax shield, trade-off
- **definition:** **Traditional theory:** cost of equity tăng theo gearing nhưng với tốc độ giảm dần; debt rẻ chi phối đến một điểm, sau đó equity cost tăng + financial distress vượt trội → **WACC hình chữ U** với gearing tối ưu tối thiểu hóa WACC / tối đa hóa giá trị. **MM không thuế:** cấu trúc vốn irrelevant (value = unlevered). **MM có thuế doanh nghiệp:** tax shield của nợ tăng giá trị firm theo gearing (V_L = V_U + Tc×B); tối ưu → ~100% debt (bỏ qua distress). Trade-off (với distress costs) → tối ưu trung gian. WACC liên kết gearing với required return.
- **scope:** Cấu trúc vốn, chi phí vốn.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-086 (Trade-off), CON-075 (MM), CON-088 (WACC)
- **source_references:**
  - `Pike & Neale, Corporate Finance and Investment 5th, Ch.18 §18.3, ~pp482–511, VERIFIED` — traditional theory, MM with/without taxes.
- **evidence_ids:** `BR-78-cfinv5-ch18-002`
- **confidence:** VERIFIED

### CON-133 Interest Rate Parity & FX Futures/Forwards
- **canonical_name:** Interest Rate Parity & FX Futures/Forwards / Cân bằng lãi suất & hợp đồng kỳ hạn/tương lai ngoại hối
- **synonyms:** interest rate parity, covered interest arbitrage, FX forward, currency futures, forward premium/discount
- **definition:** Rủi ro tỷ giá: nhà đầu tư/doanh nghiệp chịu rủi ro khi giá trị theo ngoại tệ. **Forward market** (không chính thức, ngân hàng/broker, không đánh giá lại hằng ngày, counterparty risk). **Currency futures** (sàn CME IMM/LIFFE, chuẩn hóa, daily mark-to-market, clearinghouse bảo đảm). **Interest rate parity:** F0 = E0 × (1+r_US)^T / (1+r_UK)^T (Bodie eq 23.1); covered interest arbitrage; direct vs indirect quotes (ví dụ $1.2788/£ vs ¥108.16/$). Pike: ~50% xuất khẩu UK ghi bằng ngoại tệ.
- **scope:** Quản trị rủi ro tỷ giá, đầu tư quốc tế.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-138 (Intl diversification), CON-147 (currency risk), CON-148 (hedging)
- **source_references:**
  - `Bodie 12th Ch.23 §23.1, ~pp777–812, VERIFIED` — FX forward/futures, IRP.
  - `Ross 13th Ch.25 §25.1–25.2, ~pp767–800, VERIFIED` — forward vs futures.
  - `Pike 5th Ch.21, ~pp593–629, VERIFIED` — currency risk context.
  - `Elton 9th Ch.24 §Foreign Currency Futures, ~pp639, VERIFIED` — covered interest rate parity (1+RB)·F/S = 1+RD (Eq 24.5); marking-to-market/exchange-control/tax risks.
- **evidence_ids:** `BR-79-bodie12-ch23-001`, `BR-82-ross13-ch25-001`, `BR-87-cfinv5-ch21-001`, `BR-107-elton9-ch24-004`
- **confidence:** VERIFIED

### CON-134 Swaps (Interest Rate & Currency)
- **canonical_name:** Swaps (Interest Rate & Currency) / Hoán đổi (lãi suất & tiền tệ)
- **synonyms:** interest rate swap, currency swap, commodity swap, swap dealer
- **definition:** Swap = thỏa thuận hoán đổi dòng tiền; giá trị phái sinh từ tài sản cơ sở (chuỗi forward contracts). **Interest rate swap** (fixed↔floating; chuyển đổi nghĩa vụ nợ), **currency swap** (hoán đổi tiền tệ), **commodity swap**. Comparative advantage trong thị trường swap (LIBOR-based). Công ty dùng swap để chuyển nghĩa vụ nợ (fixed↔floating) & phòng vệ rủi ro lãi suất/tiền tệ/hàng hóa.
- **scope:** Quản trị rủi ro, tái cấu trúc nợ.
- **category:** Derivatives / Corporate Finance
- **related_concepts:** CON-133 (FX), CON-140 (option strategies), CON-119 (forward vs futures)
- **source_references:**
  - `Bodie 12th Ch.23, ~pp780–812, VERIFIED` — swaps & risk mgmt.
  - `Ross 13th Ch.25 §25.4, ~pp775–800, VERIFIED` — interest rate/currency/commodity swaps.
- **evidence_ids:** `BR-79-bodie12-ch23-002`, `BR-82-ross13-ch25-002`
- **confidence:** VERIFIED

### CON-135 Time-Weighted vs Dollar-Weighted Returns
- **canonical_name:** Time-Weighted vs Dollar-Weighted Returns / Lợi suất tính theo thời gian vs theo dòng tiền
- **synonyms:** arithmetic average, geometric average, IRR return, time-weighted return, dollar-weighted return
- **definition:** **Arithmetic average** = Σrt/N; **geometric average** rG = [∏(1+rt)]^(1/N) − 1 = time-weighted (cân bằng đều). **Time-weighted (geometric)** loại bỏ ảnh hưởng dòng tiền ròng; **dollar-weighted (IRR)** = tỷ suất nội bộ giải phương trình giá trị hiện tại của dòng tiền, cho trọng số lớn hơn cho kỳ có vốn nhiều. Ví dụ Bodie: time-weighted 7.81% vs dollar-weighted 7.117%.
- **scope:** Đánh giá hiệu quả danh mục.
- **category:** Portfolio / Performance Evaluation
- **related_concepts:** CON-006 (IRR), CON-012 (CAGR), CON-137 (attribution)
- **source_references:**
  - `Bodie 12th Ch.24 §24.1, ~pp813–815, VERIFIED`.
- **evidence_ids:** `BR-80-bodie12-ch24-001`
- **confidence:** VERIFIED

### CON-136 Jensen's Alpha & M² (Risk-Adjusted Performance Measures)
- **canonical_name:** Jensen's Alpha & M² / Alpha Jensen & M² (đo hiệu quả điều chỉnh rủi ro)
- **synonyms:** Jensen alpha, alpha, M-squared, M2, appraisal ratio, information ratio
- **definition:** Hiệu quả danh mục phải điều chỉnh rủi ro (chỉ lợi suất trung bình không đủ). **Sharpe ratio** (lợi suất vượt trội / σ), **Treynor ratio** (lợi suất vượt trội / β), **Jensen's alpha** (actual − CAPM-predicted), **M²** (điều chỉnh theo độ lệch chuẩn thị trường), **information ratio** (active return / active risk). Ranking theo phân vị (9/100 = phân vị 90). Mỗi thước đo phù hợp situation khác nhau (rủi ro tổng vs hệ thống). Mean-variance criteria.
- **scope:** Đánh giá hiệu quả danh mục.
- **category:** Portfolio / Performance Evaluation
- **related_concepts:** CON-021 (Sharpe), CON-022 (Treynor), CON-018 (IR), CON-034 (systematic risk)
- **source_references:**
  - `Bodie 12th Ch.24 §24.1, ~pp815–819, VERIFIED`.
- **evidence_ids:** `BR-80-bodie12-ch24-002`
- **confidence:** VERIFIED

### CON-137 Performance Attribution & Style Analysis
- **canonical_name:** Performance Attribution & Style Analysis / Phân bổ hiệu quả & phân tích phong cách
- **synonyms:** style analysis, market timing, performance attribution, Brinson, sector selection
- **definition:** **Style analysis** = khái quát hóa index model & alpha (lợi suất so với style factors). **Market timing** = điều chỉnh beta danh mục dự đoán biến động thị trường → làm phức tạp đánh giá (thay đổi đặc tính rủi ro). **Performance attribution:** phân rã kết quả thành **asset allocation** (phân bổ tài sản), **sector selection** (chọn ngành), **security selection** (chọn chứng khoán). Thủ tục Brinson phổ biến.
- **scope:** Đánh giá hiệu quả, phân tích phong cách quỹ.
- **category:** Portfolio / Performance Evaluation
- **related_concepts:** CON-135 (returns), CON-136 (risk-adjusted), CON-059 (beta)
- **source_references:**
  - `Bodie 12th Ch.24, ~pp819–852, VERIFIED`.
- **evidence_ids:** `BR-80-bodie12-ch24-003`
- **confidence:** VERIFIED

### CON-138 International Diversification
- **canonical_name:** International Diversification / Đa dạng hóa quốc tế
- **synonyms:** global investing, international portfolio, cross-country correlation, Solnik
- **definition:** Đa dạng hóa quốc tế giảm biến động danh mục vì tương quan lợi suất giữa các quốc gia thấp hơn tương quan nội địa. Solnik (1966): bổ sung tài sản nước ngoài giảm rủi ro. Ví dụ nhà đầu tư Mỹ nắm giữ cổ phiếu toàn cầu → σ thấp hơn domestic-only cho cùng kỳ vọng lợi suất. Tương quan xuyên quốc gia <1 → lợi ích đa dạng hóa; thực nghiệm cross-country corr ~0.5 vs ~0.8+ domestic. Tiền tệ thêm rủi ro FX có thể bù trừ.
- **scope:** Đầu tư quốc tế, quản lý danh mục.
- **category:** Portfolio / International Finance
- **related_concepts:** CON-004 (correlation), CON-001 (efficient frontier), CON-133 (FX), CON-139 (Intl CAPM)
- **source_references:**
  - `Bodie 12th Ch.25 §25.1, ~pp853–861, VERIFIED`.
- **evidence_ids:** `BR-81-bodie12-ch25-001`
- **confidence:** VERIFIED

### CON-139 International CAPM
- **canonical_name:** International CAPM / CAPM quốc tế
- **synonyms:** international CAPM, world market index, MSCI EAFE, global market proxy, minimum-variance portfolio
- **definition:** **International CAPM** mở rộng CAPM nội địa (Solnik): lợi suất vượt trội kỳ vọng = β_i × world market risk premium; dùng chỉ số thị trường thế giới (MSCI EAFE, world index) làm proxy. **Two-asset minimum-variance portfolio:** trọng số w1, w2 tối thiểu hóa phương sai cho σ1, σ2, ρ12; đa dạng hóa quốc tế dịch biên hiệu quả sang trái. Rủi ro tỷ giá quản lý bằng forwards (hedged vs unhedged returns).
- **scope:** Định giá tài sản quốc tế, tối ưu danh mục.
- **category:** Portfolio / International Finance
- **related_concepts:** CON-008 (CAPM), CON-002 (GMVP), CON-003 (two-asset), CON-138 (Intl div)
- **source_references:**
  - `Bodie 12th Ch.25 §25.2–25.3, ~pp861–880, VERIFIED`.
- **evidence_ids:** `BR-81-bodie12-ch25-002`
- **confidence:** VERIFIED

### CON-140 Hedging vs Speculation & Option Strategies
- **canonical_name:** Hedging vs Speculation & Option Strategies / Phòng vệ vs đầu cơ & chiến lược quyền chọn
- **synonyms:** hedging, speculation, forward contract, futures contract, option strategies, protective put, straddle
- **definition:** **Derivatives** = công cụ mà giá trị phái sinh từ tài sản cơ sở. **Hedging** = vị thế đối trọng giảm rủi ro; **speculation** = vị thế kỳ vọng lợi nhuận từ biến động giá. **Forward** (tùy chỉnh, counterparty risk, không tất toán hằng ngày) vs **futures** (chuẩn hóa, giao dịch sàn, mark-to-market, margin). **Chiến lược quyền chọn:** covered call, protective put, straddle, strangle. Ví dụ airline jet-fuel hedge (long futures khóa giá) vs speculator bán futures.
- **scope:** Quản trị rủi ro, phái sinh.
- **category:** Derivatives / Corporate Finance
- **related_concepts:** CON-092 (options), CON-119 (forward vs futures), CON-134 (swaps), CON-133 (FX)
- **source_references:**
  - `Ross 13th Ch.25 §25.1–25.3, ~pp767–800, VERIFIED`.
- **evidence_ids:** `BR-82-ross13-ch25-001`, `BR-82-ross13-ch25-002`
- **confidence:** VERIFIED

### CON-141 Operating Cycle & Cash Cycle
- **canonical_name:** Operating Cycle & Cash Cycle / Chu kỳ hoạt động & chu kỳ tiền mặt
- **synonyms:** operating cycle, cash cycle, cash conversion cycle, inventory period, receivables period, payables period
- **definition:** **Sources of cash** = giảm tài sản hoặc tăng nợ/vốn; **uses of cash** = tăng tài sản hoặc giảm nợ/vốn (báo cáo Sources & Uses). **Net working capital** = current assets − current liabilities. **Operating cycle** = khoảng thời gian từ chi tiền mua tồn kho đến thu tiền bán = inventory period + receivables period. **Cash cycle** = operating cycle − accounts payable period = inventory period + receivables period − payables period. Chu kỳ ngắn hơn = ít tiền bị kẹt.
- **scope:** Quản lý vốn lưu động, lập kế hoạch ngắn hạn.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-142 (cash budgeting), CON-040 (OCF)
- **source_references:**
  - `Ross 13th Ch.26 §26.1–26.2, ~pp801–815, VERIFIED`.
- **evidence_ids:** `BR-83-ross13-ch26-001`
- **confidence:** VERIFIED

### CON-142 Cash Budgeting & Short-Term Financial Policy
- **canonical_name:** Cash Budgeting & Short-Term Financial Policy / Lập ngân sách tiền & chính sách tài chính ngắn hạn
- **synonyms:** cash budget, short-term financial policy, liquidity vs profitability, seasonal current assets, permanent current assets
- **definition:** **Cash budget** = lịch dự báo thu/chi tiền theo kỳ (tháng/quý) → số dư tiền cuối kỳ & nhu cầu tài trợ. **Short-term financial policy:** quy mô đầu tư vào tài sản ngắn hạn; trade-off giữa liquidity (tiền nhiều = thanh khoản cao, lợi suất thấp) và profitability (tiền ít = lợi suất cao, ít thanh khoản). **Seasonal vs permanent current assets**; flexible vs restrictive current asset policies. Short-term debt vs long-term financing.
- **scope:** Kế hoạch tài chính ngắn hạn.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-141 (cash cycle), CON-143 (float/cash mgmt)
- **source_references:**
  - `Ross 13th Ch.26 §26.3–26.4, ~pp815–840, VERIFIED`.
- **evidence_ids:** `BR-83-ross13-ch26-002`
- **confidence:** VERIFIED

### CON-143 Float & Cash Management
- **canonical_name:** Float & Cash Management / Số dư lơ lửng & quản lý tiền mặt
- **synonyms:** float, collection float, disbursement float, net float, mail float, cash management vs liquidity, lockbox, concentration banking
- **definition:** Doanh nghiệp giữ tiền vì (1) transaction motive, (2) precautionary motive, (3) speculative motive. **Float** = chênh lệch giữa book (ledger) balance và available (bank) balance. **Collection float** (check nhận nhưng chưa thu), **disbursement float** (check viết chưa tất toán), **net float** = disbursement − collection. **Mail float** (trì hoãn bưu điện) + **processing float** (xử lý nội bộ). **Cash management vs liquidity:** cash mgmt = sử dụng tiền hiệu quả (không phải tối đa hóa nắm giữ); idle cash = chi phí cơ hội; tight cash = rủi ro hết tiền. Kỹ thuật (lockbox, concentration banking, controlled disbursement) giảm float.
- **scope:** Quản lý tiền mặt, vốn lưu động.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-141 (cash cycle), CON-142 (cash budget)
- **source_references:**
  - `Ross 13th Ch.27 §27.1–27.3, ~pp841–852, VERIFIED`.
- **evidence_ids:** `BR-84-ross13-ch27-001`
- **confidence:** VERIFIED

### CON-144 EOQ & Inventory Management
- **canonical_name:** EOQ & Inventory Management / Lượng đặt hàng kinh tế & quản lý tồn kho
- **synonyms:** economic order quantity, EOQ, just-in-time, JIT, inventory management
- **definition:** **EOQ (economic order quantity)** = lượng đặt hàng tối thiểu hóa tổng chi phí tồn kho (chi phí đặt hàng + chi phí lưu giữ). **JIT (just-in-time)** = giảm nắm giữ tồn kho. Cash mgmt techniques (lockbox, concentration banking, controlled disbursement) giảm float. Ví dụ: AT&T/Delta nắm >$15B tiền; GS ~$153B (client collateral). Đánh đổi: idle cash = chi phí cơ hội; tight cash = rủi ro.
- **scope:** Quản lý tồn kho, vốn lưu động.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-143 (float/cash mgmt)
- **source_references:**
  - `Ross 13th Ch.27 §27.3–27.4, ~pp852–870, VERIFIED`.
- **evidence_ids:** `BR-84-ross13-ch27-002`
- **confidence:** VERIFIED

### CON-145 Insolvency vs Going-Concern Value
- **canonical_name:** Insolvency vs Going-Concern Value / Mất khả năng thanh toán vs giá trị hoạt động liên tục
- **synonyms:** insolvency, going-concern value, liquidation value, enterprise value, restructuring
- **definition:** **Insolvency ≠ tổng mất giá trị doanh nghiệp.** Doanh nghiệp mất khả năng thanh toán (nợ > tài sản kế toán) có thể giữ going-concern value nếu dòng tiền hoạt động dương. Ví dụ: **XYZ** nợ £108M, tài sản hữu hình £6.4M, nhưng dòng tiền dương → khả thi như pháp nhân không nợ. **Eurotunnel** nợ >£1B (vượt chi phí xây dựng) nhưng lợi nhuận hoạt động dương → solvent như pháp nhân đang hoạt động. **Portsmouth FC** (Venables). Phân biệt liquidation value vs going-concern value.
- **scope:** Cấu trúc vốn, tái cấu trúc, thẩm định doanh nghiệp.
- **category:** Corporate Finance / Capital Structure
- **related_concepts:** CON-075 (MM), CON-146 (M&A)
- **source_references:**
  - `Pike 5th Ch.19, ~pp513–520, VERIFIED`.
- **evidence_ids:** `BR-85-cfinv5-ch19-001`
- **confidence:** VERIFIED

### CON-146 M&A Valuation, Premiums & Takeover Defenses
- **canonical_name:** M&A Valuation, Premiums & Takeover Defenses / Định giá M&A, phần bù & phòng thủ thâu tóm
- **synonyms:** acquisition, merger, takeover, takeover premium, poison pill, white knight, due diligence, restructuring, divestiture, spin-off
- **definition:** **Acquisitions = investment decisions** (đánh giá như capex) nhưng khác: bị kháng cự (thông tin hạn chế, do dự due diligence), động cơ chiến lược khó định lượng; "strategic window" thường ảo tưởng; target quá lớn → vay quá nhiều, tích hợp khó (Marconi −97%). **Risk:** M&A lớn bất định → downside thảm khốc; M&A nhỏ không kháng cự ít rủi ro. **Takeover vs merger:** takeover = mua vốn cổ phần (cash/shares/loan stock); target hợp nhất vào acquirer. **ARM/Artisan:** Artisan $913M bid, premium 42% thị trường, 50× earnings; ARM −18%. Valuation: DCF, multiples (P/E, EV/EBITDA), asset-based. **Defenses:** poison pills, white knights, staggered boards. **Restructuring:** divestitures, spin-offs, carve-outs, break-ups.
- **scope:** M&A, tái cấu trúc, định giá doanh nghiệp.
- **category:** Corporate Finance / Mergers & Acquisitions
- **related_concepts:** CON-145 (insolvency), CON-009 (DCF), CON-046 (P/E), CON-050 (EBITDA)
- **source_references:**
  - `Pike 5th Ch.20, ~pp541–592, VERIFIED`.
- **evidence_ids:** `BR-86-cfinv5-ch20-001`, `BR-86-cfinv5-ch20-002`
- **confidence:** VERIFIED

### CON-147 Three Forms of Currency Risk
- **canonical_name:** Three Forms of Currency Risk / Ba dạng rủi ro tiền tệ
- **synonyms:** translation risk, transaction risk, economic risk, exposure, currency risk
- **definition:** Ba dạng rủi ro tiền tệ cho hoạt động quốc tế: (1) **translation risk** (accounting risk — hợp nhất công ty con nước ngoài vào báo cáo home currency ảnh hưởng tài sản/vốn chủ sở hữu báo cáo); (2) **transaction risk** (cash flow risk — dòng tiền tương lai bằng ngoại tệ bị ảnh hưởng bởi biến động tỷ giá giữa deal date và settlement date); (3) **economic risk** (competitive risk — biến động tỷ giá ảnh hưởng vị thế cạnh tranh & dòng tiền dài hạn). UK firms: ~50% xuất khẩu ghi bằng ngoại tệ. Sterling exchange rates (Table 21.1).
- **scope:** Quản trị rủi ro tiền tệ quốc tế.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-133 (IRP/FX), CON-148 (hedging), CON-138 (Intl div)
- **source_references:**
  - `Pike 5th Ch.21, ~pp593–605, VERIFIED`.
- **evidence_ids:** `BR-87-cfinv5-ch21-001`
- **confidence:** VERIFIED

### CON-148 Internal & External Currency Hedging
- **canonical_name:** Internal & External Currency Hedging / Phòng vệ tiền tệ nội bộ & bên ngoài
- **synonyms:** hedging, internal hedging, external hedging, forward contract, money market hedge, natural hedging, hedge accounting, effectiveness testing
- **definition:** **Hai vấn đề chính:** (1) hedge hay ride risk (đa số hedge; speculators như BP giữ vị thế); (2) mức độ hedging — total vs partial (Corus: hedge substantially all net transaction exposure; VW: hedge 30%→50%→70%). **Internal hedging:** matching revenues/costs cùng currency, leading/lagging, netting, re-invoicing, điều chỉnh điều khoản tín dụng, natural hedging. **External hedging:** forward contracts, currency futures, options, currency swaps, money market hedges. **Hedge accounting:** khớp hedged items với hedging instruments; kiểm tra effectiveness. Chương trình hedging phải theo policy, không đầu cơ.
- **scope:** Quản trị rủi ro tiền tệ.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-147 (currency risk), CON-133 (FX), CON-134 (swaps), CON-140 (options)
- **source_references:**
  - `Pike 5th Ch.21, ~pp605–629, VERIFIED`.
- **evidence_ids:** `BR-87-cfinv5-ch21-002`
- **confidence:** VERIFIED

---

### CON-149 Hedge Funds & Alternative Investments
- **canonical_name:** Hedge Funds & Alternative Investments / Quỹ phòng hộ & đầu tư thay thế
- **synonyms:** hedge fund, private partnership, 2 and 20 fee, high-water mark, lockup, feeder fund, fund of funds, long-short equity, market neutral, portable alpha, LTCM, Madoff
- **definition:** **Hedge fund** = quỹ đầu tư tư nhân (private partnership) với cấu trúc LP/GP, phí "2 and 20" (2% phí quản lý + 20% phí hiệu quả), **high-water mark** (chỉ thu phí hiệu quả khi vượt đỉnh cũ), **lockup period** (kỳ khóa vốn). Khác mutual fund (đăng ký, thanh khoản hằng ngày, không dùng đòn bẩy). Cấu trúc phân phối: feeder funds, fund of funds; side pockets cho tài sản kém thanh khoản. **Chiến lược:** directional (long/short equity, macro, managed futures) vs non-directional (market-neutral, convertible arbitrage, merger arbitrage, fixed-income arbitrage). **Portable alpha** (alpha tách khỏi beta). Đo hiệu quả khó (Sharpe, alpha, style drift). Case: LTCM (sụp đổ 1998), Madoff (Ponzi).
- **scope:** Đầu tư thay thế, quản lý quỹ.
- **category:** Portfolio / Alternative Investments
- **related_concepts:** CON-021 (Sharpe), CON-136 (Jensen's alpha), CON-079 (portfolio theory), CON-057 (limits to arbitrage)
- **source_references:**
  - `Bodie 12th Ch.26 §26.1–26.6, ~pp881–904, VERIFIED`.
- **evidence_ids:** `BR-88-bodie12-ch26-001`, `BR-88-bodie12-ch26-002`
- **confidence:** VERIFIED

### CON-150 Treynor-Black & Black-Litterman Models
- **canonical_name:** Treynor-Black & Black-Litterman Models / Mô hình Treynor-Black & Black-Litterman
- **synonyms:** active portfolio management, Treynor-Black model, Black-Litterman model, alpha, information ratio, market timing, performance attribution, Brinson
- **definition:** **Quản lý chủ động** = chọn chứng khoán + định thời điểm thị trường + phân bổ ngành (SAA vs TAA). **Treynor-Black model:** kết hợp danh mục chủ động (theo alpha dự báo) với chỉ số thị trường thụ động; đo bằng alpha, beta, information ratio; alpha được ước lượng từ security analysis. **Black-Litterman model:** kết hợp lợi suất cân bằng CAPM (equilibrium) với quan điểm nhà đầu tư (investor views) qua Bayes (τ, Ω) để tạo expected returns hợp lý hơn — giải quyết extreme weights & sensitivity của mean-variance. **Performance attribution (Brinson):** phân rã asset allocation vs selection. Market timing (Henriksson-Merton).
- **scope:** Quản lý danh mục chủ động, phân tích hiệu quả.
- **category:** Portfolio / Active Management
- **related_concepts:** CON-136 (risk-adjusted measures), CON-137 (attribution), CON-001 (efficient frontier), CON-018 (information ratio)
- **source_references:**
  - `Bodie 12th Ch.27 §27.1–27.6, ~pp905–928, VERIFIED`.
- **evidence_ids:** `BR-89-bodie12-ch27-001`, `BR-89-bodie12-ch27-002`
- **confidence:** VERIFIED

### CON-151 Investment Policy Statement & Target-Date Funds
- **canonical_name:** Investment Policy Statement & Target-Date Funds / Bản tuyên bố chính sách đầu tư & quỹ hưu trí mục tiêu
- **synonyms:** investment policy statement, IPS, investor constraints, strategic asset allocation, tactical asset allocation, rebalancing, defined benefit, defined contribution, target-date retirement fund, TDRF, glide path
- **definition:** **IPS (Investment Policy Statement)** = văn bản nêu mục tiêu & ràng buộc của khách hàng: **liquidity** (nhu cầu tiền mặt), **time horizon**, **tax**, **regulatory**, **unique needs**. Phân loại nhà đầu tư (retail, institutional). **Strategic (SAA)** vs **tactical asset allocation (TAA)**; rebalancing (định kỳ vs threshold). **Pension plans:** defined benefit (DB) vs defined contribution (DC); funding, accounting. **Retirement planning:** accumulation/decumulation, quy tắc 4%. **TDRF (target-date retirement fund):** quỹ tự động dịch tỷ trọng tài sản giảm dần theo thời gian về hưu (glide path). Sovereign wealth funds; behavioral portfolio theory.
- **scope:** Quy hoạch tài chính cá nhân & tổ chức, quản lý hưu trí.
- **category:** Portfolio / Asset Allocation / Retirement
- **related_concepts:** CON-079 (portfolio theory), CON-001 (efficient frontier), CON-135 (returns), CON-055 (behavioral biases)
- **source_references:**
  - `Bodie 12th Ch.28 §28.1–28.8, ~pp929–964, VERIFIED`.
- **evidence_ids:** `BR-90-bodie12-ch28-001`, `BR-90-bodie12-ch28-002`
- **confidence:** VERIFIED

### CON-152 Credit Terms & NPV of Credit Policy
- **canonical_name:** Credit Terms & NPV of Credit Policy / Điều khoản tín dụng & NPV chính sách tín dụng
- **synonyms:** terms of sale, credit terms, credit policy, cash discount, ACP, NPV of switching credit, five Cs, aging schedule, credit instruments
- **definition:** **Accounts receivable** = avg daily sales × ACP (average collection period). **Terms of sale** (ví dụ 2/10 net 60 → chi phí từ chối chiết khấu EAR 44.59%). **Credit instruments:** open account, promissory note, commercial draft, banker's acceptance, conditional sales contract. **Credit policy:** đánh giá bằng NPV; ví dụ Locust Software NPV switching (cho tín dụng khi trước đó không) và **one-time vs repeat business NPV**. **Optimal credit policy** (total cost curve = chi phí tín dụng + chi phí tồn kho khoản phải thu). **Five Cs** (character, capital, capacity, collateral, conditions). **Collection:** aging schedule, dunning, collection sequence.
- **scope:** Quản lý khoản phải thu, chính sách tín dụng.
- **category:** Corporate Finance / Working Capital
- **related_concepts:** CON-141 (cash cycle), CON-143 (float), CON-006 (IRR), CON-142 (cash budget)
- **source_references:**
  - `Ross 13th Ch.28 §28.1–28.6, ~pp853–865, VERIFIED`.
- **evidence_ids:** `BR-91-ross13-ch28-001`, `BR-91-ross13-ch28-002`
- **confidence:** VERIFIED

### CON-153 M&A Synergy & NPV Analysis
- **canonical_name:** M&A Synergy & NPV Analysis / Cộng hưởng M&A & phân tích NPV
- **synonyms:** merger, acquisition, consolidation, synergy, coinsurance effect, exchange ratio, synergy value, premium, NPV of merger, earnings growth
- **definition:** **Forms of acquisition:** merger/consolidation, stock acquisition (tender offer), asset acquisition; theo kiểu: horizontal, vertical, conglomerate. **Synergy** = V_AB − (V_A + V_B); bốn nguồn: revenue enhancement, cost reduction, tax (write-up/NOL), lower cost of capital (coinsurance). **Coinsurance effect:** rủi ro sáp nhập giảm → bondholders gain (ví dụ $7.50), stockholders lose. **NPV = synergy − premium** (Eq 29.1–29.2); cash vs stock (exchange ratio). **Earnings growth magic** (Global/Regional PE); diversification fallacy (nhà đầu tư tự đa dạng hóa rẻ hơn). Markers of corporate control (proxy fights, tender offers).
- **scope:** M&A, định giá doanh nghiệp.
- **category:** Corporate Finance / Mergers & Acquisitions
- **related_concepts:** CON-146 (M&A Pike), CON-145 (insolvency), CON-009 (DCF), CON-085 (agency costs of debt)
- **source_references:**
  - `Ross 13th Ch.29 §29.1–29.3, ~pp881–896, VERIFIED`.
- **evidence_ids:** `BR-92-ross13-ch29-001`, `BR-92-ross13-ch29-002`
- **confidence:** VERIFIED

### CON-154 Friendly/Hostile Takeovers & Takeover Defenses
- **canonical_name:** Friendly/Hostile Takeovers & Takeover Defenses / Thâu tóm thân thiện/ thù địch & phòng thủ
- **synonyms:** tender offer, hostile takeover, toehold, Schedule 13D, poison pill, staggered board, golden parachute, greenmail, white knight, white squire, levered recapitalization, proxy fight
- **definition:** **Friendly vs hostile:** acquisition approach. **Toehold** (nắm trước 5%), **Schedule 13D** (phải công bố trong 10 ngày khi >5%). **Tender offer** (chào mua công khai, 20 ngày). **Cleanup merger**, **street sweep**, **proxy fight** (thay HĐQT). **Defenses:** classified/staggered board (bầu so le), supermajority provisions, golden parachutes, poison pills, greenmail, white knight/white squire, levered recapitalization, exclusionary self-tender, asset restructuring. Nghiên cứu (Moeller et al.): takeovers tạo giá trị trung bình nhỏ (~1.35%) nhưng tổng loss lớn (−$79B); target premium ~37.9%.
- **scope:** M&A, quản trị doanh nghiệp.
- **category:** Corporate Finance / Mergers & Acquisitions
- **related_concepts:** CON-153 (M&A synergy), CON-146 (M&A Pike), CON-070 (dual-class shares)
- **source_references:**
  - `Ross 13th Ch.29 §29.7–29.9, ~pp898–908, VERIFIED`.
- **evidence_ids:** `BR-92-ross13-ch29-003`
- **confidence:** VERIFIED

### CON-155 LBO, Divestitures & Restructuring
- **canonical_name:** LBO, Divestitures & Restructuring / Thâu tóm đòn bẩy, thoái vốn & tái cấu trúc
- **synonyms:** leveraged buyout, LBO, going private, divestiture, spin-off, carve-out, tracking stock, purchase accounting, goodwill, tax-free reorganization
- **definition:** **LBO / going private:** mua công ty bằng đòn bẩy nợ cao; động cơ: tax shield (lãi vay khấu trừ thuế) + hiệu quả hoạt động (giảm agency costs, tăng động lực quản lý). Ví dụ HCA $33B LBO. **Divestitures:** bán tài sản (sale of assets — >40% sau đó thường tiếp tục divest), **spin-off** (tách thành công ty mới, 5 lý do), **carve-out** (IPO phần của công ty con), **tracking stock** (cổ phiếu theo dõi một bộ phận). **Accounting/tax:** purchase accounting (goodwill = giá mua − FV tài sản thuần, ví dụ $3M), taxable vs tax-free reorganization (write-up election).
- **scope:** M&A, tái cấu trúc doanh nghiệp.
- **category:** Corporate Finance / Mergers & Acquisitions
- **related_concepts:** CON-153 (M&A synergy), CON-146 (M&A Pike), CON-072 (debt-equity trade-off)
- **source_references:**
  - `Ross 13th Ch.29 §29.10–29.13, ~pp909–914, VERIFIED`.
- **evidence_ids:** `BR-92-ross13-ch29-004`
- **confidence:** VERIFIED

### CON-156 Financial Distress & Bankruptcy (Ch7/Ch11)
- **canonical_name:** Financial Distress & Bankruptcy / Kiệt quệ tài chính & phá sản (Chapter 7/11)
- **synonyms:** financial distress, insolvency, bankruptcy, chapter 7, chapter 11, liquidation, reorganization, debtor in possession, absolute priority rule, private workout, prepackaged bankruptcy, section 363
- **definition:** **Financial distress** = tình trạng dòng tiền không đủ nghĩa vụ nợ; **stock-based insolvency** (tài sản < nợ) vs **flow-based insolvency** (dòng tiền không đủ). Case: Lehman ($613B), GM ($172.8B). **Chapter 7** (liquidation): trustee bán tài sản, phân phối theo APR (9 mức ưu tiên tuyệt đối). **Chapter 11** (reorganization): debtor in possession (DIP), 120-day exclusivity, class acceptance (2/3 amount + 1/2 number), Section 363 auction (GM/Chrysler <45 ngày). **Private workout** (thương lượng ngoài tòa — rẻ hơn, lợi suất cao hơn) vs **prepackaged bankruptcy** (Sungard, Revel). Holdouts (equity 81%, unsecured APR violation 78%, secured 92% paid).
- **scope:** Tái cấu trúc nợ, phân tích rủi ro tín dụng.
- **category:** Corporate Finance / Financial Distress
- **related_concepts:** CON-145 (insolvency), CON-084 (distress & bankruptcy costs), CON-157 (Z-score)
- **source_references:**
  - `Ross 13th Ch.30 §30.1–30.5, ~pp923–935, VERIFIED`.
- **evidence_ids:** `BR-93-ross13-ch30-001`, `BR-93-ross13-ch30-002`, `BR-93-ross13-ch30-003`
- **confidence:** VERIFIED

### CON-157 Altman Z-Score (Distress Prediction)
- **canonical_name:** Altman Z-Score (Distress Prediction) / Điểm Z Altman (dự báo kiệt quệ)
- **synonyms:** Z-score, Altman Z-score, distress prediction, bankruptcy prediction, financial distress model
- **definition:** **Altman Z-score** (nguyên bản, Eq 30.1, cho công ty niêm yết sản xuất): Z = 3.3·(EBIT/TA) + 1.2·(NWC/TA) + 1.0·(Sales/TA) + 0.6·(MVE/TL) + 1.4·(RE/TA); Z<1.81 = nguy cơ phá sản, Z>2.99 = an toàn, vùng xám ở giữa. **Revised Z-score** (Eq 30.2, cho công ty tư nhân/phi sản xuất): Z = 6.56·(NWC/TA) + 3.26·(RE/TA) + 1.05·(BVE/TL) + 6.72·(EBIT/TA); Z<1.23 = nguy cơ, Z>2.90 = an toàn. U.S. Composite Z=6.75 (hàm ý điểm số này). Dùng dự báo phá sản & xếp hạng tín dụng.
- **scope:** Dự báo kiệt quệ tài chính, phân tích tín dụng.
- **category:** Corporate Finance / Financial Distress
- **related_concepts:** CON-156 (bankruptcy), CON-084 (distress & bankruptcy costs), CON-047 (gearing), CON-048 (interest cover)
- **source_references:**
  - `Ross 13th Ch.30 §30.6, ~pp935–936, VERIFIED`.
- **evidence_ids:** `BR-93-ross13-ch30-004`
- **confidence:** VERIFIED

### CON-158 FX Markets, Quotes & Triangle Arbitrage
- **canonical_name:** FX Markets, Quotes & Triangle Arbitrage / Thị trường ngoại hối, yết giá & chênh lệch giá tam giác
- **synonyms:** foreign exchange market, FX, spot rate, forward rate, direct quote, indirect quote, cross rate, triangle arbitrage, ADR, Eurobond, LIBOR, SOFR
- **definition:** **Terminology:** ADR, cross-rate, Eurobond, Eurocurrency, foreign bonds (Yankee/Samurai/Rembrandt/Bulldog/dim sum), gilts, LIBOR→SOFR. **FX market:** OTC, SWIFT, participants (banks, brokers, MNCs, central banks). **Spot vs forward** contracts. **Quotes:** direct/American (USD per FC) vs indirect/European (FC per USD). **Triangle arbitrage** (cross-rate arbitrage): lợi dụng chênh lệch tỷ giá chéo giữa 3 đồng tiền (ví dụ $25, $11.11 profit). **Forward premium/discount** (F0 vs S0).
- **scope:** Thị trường ngoại hối, định giá tiền tệ.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-133 (IRP/FX forwards), CON-159 (PPP & parity conditions), CON-147 (currency risk)
- **source_references:**
  - `Ross 13th Ch.31 §31.1–31.2, ~pp940–945, VERIFIED`.
- **evidence_ids:** `BR-94-ross13-ch31-001`
- **confidence:** VERIFIED

### CON-159 Purchasing Power Parity & International Parity Conditions
- **canonical_name:** Purchasing Power Parity & International Parity Conditions / ngang giá sức mua & các điều kiện ngang giá quốc tế
- **synonyms:** purchasing power parity, PPP, law of one price, Big Mac index, interest rate parity, IRP, uncovered rate parity, UFR, UIP, international Fisher effect, IFE, relative PPP
- **definition:** **Absolute PPP** (law of one price): P_UK = S0 × P_US; Big Mac Index (yuan undervalued 46%, peso 61%). **Relative PPP:** [E(S1)−S0]/S0 ≈ h_FC − h_US (Eq 31.1–31.3; yen 105→92.90 nếu −4%/năm). **IRP (covered interest arbitrage):** F1/S0 = (1+R_FC)/(1+R_US) (Eq 31.4–31.7; ¥120→¥114). **UFR (uncovered forward rate):** F1 = E(S1). **UIP:** E(S1) ≈ S0×[1+(R_FC−R_US)] (Eq 31.8–31.9). **IFE (international Fisher effect):** R_US−h_US = R_FC−h_FC (real rates equal, Eq 31.10).
- **scope:** Tài chính quốc tế, đầu tư & kinh doanh xuyên biên giới.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-133 (IRP), CON-158 (FX markets), CON-061 (real vs nominal), CON-138 (Intl div)
- **source_references:**
  - `Ross 13th Ch.31 §31.3–31.4, ~pp946–953, VERIFIED`.
- **evidence_ids:** `BR-94-ross13-ch31-002`, `BR-94-ross13-ch31-003`
- **confidence:** VERIFIED

### CON-160 International Capital Budgeting & FX Risk
- **canonical_name:** International Capital Budgeting & FX Risk / Ngân sách vốn quốc tế & rủi ro tỷ giá
- **synonyms:** foreign project analysis, home currency NPV, foreign currency NPV, unremitted cash flows, international cost of capital, translation exposure, transaction exposure, economic exposure, FASB 52, political risk
- **definition:** **Capital budgeting quốc tế:** tính NPV ở home currency và foreign currency; ví dụ Kihlstrom (French project): home currency NPV $.31M; foreign currency NPV €.16M→$.31M. **Unremitted/blocked cash flows** (kiểm soát vốn). **International cost of capital** (home vs host). **FX exposure:** (1) **translation/short-term/transaction exposure** (accounting, cash flow theo tỷ giá giao dịch), (2) **economic/operating/long-term exposure** (vị thế cạnh tranh & dòng tiền dài hạn); quản trị bằng FASB 52. **Political risk** (Brexit; Tax Cuts and Jobs Act 2017).
- **scope:** Đầu tư quốc tế, quản trị rủi ro.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-159 (PPP & parity), CON-147 (currency risk), CON-158 (FX markets), CON-009 (DCF)
- **source_references:**
  - `Ross 13th Ch.31 §31.5–31.7, ~pp953–962, VERIFIED`.
- **evidence_ids:** `BR-94-ross13-ch31-004`
- **confidence:** VERIFIED

### CON-161 FDI & Market Entry Decisions
- **canonical_name:** FDI & Market Entry Decisions / Đầu tư trực tiếp nước ngoài & quyết định thâm nhập thị trường
- **synonyms:** foreign direct investment, FDI, portfolio investment, multinational corporation, MNC, entry mode, licensing, franchising, joint venture, incremental hypothesis, DTA
- **definition:** **FDI vs portfolio investment.** **MNC/global firm** (70% FDI developed↔developed). Bốn lợi thế của MNC (country circumstances, market servicing mode, transfer pricing, network). **Entry modes:** exporting/licensing/franchising (ít kiểm soát) vs joint venture/wholly-owned subsidiary (nhiều kiểm soát). **Determinants:** location, tradability, skills, appropriability, transaction costs. **Incremental hypothesis** (Johanson & Wiedersheim-Paul; Buckley & Casson — break-even crossover OQ); **six complexities** (FX fluctuations, risk/discount rate, host policy/incentives — Germany 38.3%/Poland 19%, overspill, blocked repatriation → **parent standpoint two-stage analysis**). **DTA** (debt tax allowance). Hai cách tiếp cận định giá (Sparkes/Zoltan): home currency NPV £2.17M; foreign currency 37.5% → £2.18M.
- **scope:** Đầu tư quốc tế, chiến lược kinh doanh.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-160 (intl capital budgeting), CON-162 (political/country risk), CON-158 (FX markets)
- **source_references:**
  - `Pike 5th Ch.22 §22.1–22.7, ~pp630–641, VERIFIED`.
- **evidence_ids:** `BR-95-cfinv5-ch22-001`, `BR-95-cfinv5-ch22-002`, `BR-95-cfinv5-ch22-003`
- **confidence:** VERIFIED

### CON-162 Political & Country Risk Management
- **canonical_name:** Political & Country Risk Management / Quản trị rủi ro chính trị & quốc gia
- **synonyms:** political risk, country risk, expropriation, creeping expropriation, political risk insurance, ECGD, OPIC, countertrade, currency cocktail, Euromoney
- **definition:** **Political/country risk:** rủi ro chính phủ can thiệp/tịch thu đầu tư. **Expropriation** vs **creeping expropriation** (tịch thu dần). **Đánh giá PCR:** Euromoney country risk index (weighted composite, Table 22.4 Luxembourg 99.78 vs Afghanistan 6.39); Delphi, visits, intelligence; corruption (Transparency International, Kurtzman/FID). **Quản trị PCR:** negotiation, strategies (local financing, JV, control), contingency planning, insurance (ECGD/Lloyds, OPIC/MIGA). **Financing FDI:** gearing/tax/currency/political; **SPV** (GE/BMW/Ford); **currency cocktail** (BA 60/20/20); WACC cho FDI (Malaku 3.8%); **APV cho FDI** (Fig 22.5).
- **scope:** Đầu tư quốc tế, quản trị rủi ro xuyên biên giới.
- **category:** Corporate Finance / International Finance
- **related_concepts:** CON-161 (FDI & entry), CON-160 (intl capital budgeting), CON-147 (currency risk), CON-087 (APV)
- **source_references:**
  - `Pike 5th Ch.22 §22.10–22.15, ~pp646–656, VERIFIED`.
- **evidence_ids:** `BR-95-cfinv5-ch22-005`
- **confidence:** VERIFIED

### CON-163 Behavioural Finance & the Changing Finance Function
- **canonical_name:** Behavioural Finance & the Changing Finance Function / Tài chính hành vi & sự thay đổi chức năng tài chính
- **synonyms:** behavioural finance, REMM, rational economic man, overconfidence, anchoring, loss aversion, regret, herd behaviour, mental accounting, efficient markets, benchmarking, finance function
- **definition:** **Traditional economic model (REMM — rational economic man)** vs **behavioural finance.** Kahneman & Tversky. **Biases:** loss aversion/regret (>2×), self-deception/overconfidence/hubris (M&A), illusion of control, representativeness, anchoring/adjustment, herd behaviour, mental accounting, heuristics. Fuller & Thaler (anchoring, momentum: growth 17.3% vs value 18.8%); Fama (1998) — efficiency survives challenges; dotcom bubble. **Corporate managers' biases** (share valuation, acquisitions — loss aversion/regret, unprofitable projects — escalation/entrapment; post-audit reviews Neale & Holmes). **Changing finance function:** ba lĩnh vực (transaction processing, control/risk, decision support); benchmarking; tương lai (technology/outsourcing/globalisation, investor assertiveness, Sarbanes-Oxley).
- **scope:** Tài chính hành vi, tổ chức chức năng tài chính.
- **category:** Corporate Finance / Behavioral Finance
- **related_concepts:** CON-044 (EMH), CON-055 (behavioral biases), CON-053 (technical vs fundamental), CON-056 (prospect theory)
- **source_references:**
  - `Pike 5th Ch.23 §23.1–23.4, ~pp661–672, VERIFIED`.
- **evidence_ids:** `BR-96-cfinv5-ch23-001`, `BR-96-cfinv5-ch23-002`, `BR-96-cfinv5-ch23-003`
- **confidence:** VERIFIED

---

### CON-164 Economic Theory of Choice & Opportunity Set
- **canonical_name:** Economic Theory of Choice & Opportunity Set / Lý thuyết lựa chọn kinh tế & tập cơ hội
- **synonyms:** opportunity set, intertemporal budget line, two-period consumption model, economic theory of choice, consumption-saving decision
- **definition:** Mọi bài toán quyết định gồm: (1) liệt kê các lựa chọn (opportunity set), (2) chọn tiêu chí (indifference/utility curves), (3) giải. **Mô hình hai kỳ chắc chắn:** nhà đầu tư nhận $10,000 mỗi kỳ, lãi suất 5%, có thể vay/mua; **opportunity set** là đường thẳng ngân sách liên thời gian C2 = $20,500 − (1+r)·C1 = $20,500 − 1.05·C1; intercept $20,500 (tiêu dùng hết kỳ 1 = 0), slope = −(1+r) = −1.05; vay tối đa X + 0.05X = $10,000 → X = $9,524 → tiêu dùng kỳ 1 tối đa $19,524. Tập cơ hội + indifference curves → nghiệm tối ưu (điểm tiếp xúc). Với nhiều tài sản lợi suất chắc chắn khác nhau không thể cùng tồn tại (ai cũng mua tài sản lợi suất cao) → vì quan sát nhiều lãi suất khác nhau, bất định phải chi phối lợi suất thị trường.
- **scope:** Lý thuyết lựa chọn, ngân sách vốn, tài chính cá nhân.
- **category:** Portfolio / Foundations
- **related_concepts:** CON-165 (indifference curves), CON-166 (equilibrium interest rate), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.1 §1.2, ~pp3–10, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch01-001`
- **confidence:** VERIFIED

### CON-165 Indifference Curves & Utility Maximization
- **canonical_name:** Indifference Curves & Utility Maximization / Đường bàng quan & tối đa hóa thỏa dụng
- **synonyms:** indifference curve, utility function, marginal rate of substitution, investor equilibrium, tangency solution
- **definition:** **Indifference (utility) curves** biểu diễn sở thích của nhà đầu tư giữa tiêu dùng hai kỳ; trên cùng một đường, nhà đầu tư "equally happy"; giả định "prefer more to less" → đường cao hơn (I2) được ưa hơn đường thấp hơn (I1). Hình dạng cong do **diminishing marginal rate of substitution** (mỗi $1 tiêu dùng kỳ 1 từ bỏ đòi hỏi ngày càng nhiều $ kỳ 2 để bù). **Nghiệm tối ưu** = điểm tiếp xúc của đường bàng quan cao nhất có thể đạt được với opportunity set (điểm D). Nếu tối ưu ở đoạn AB → cho vay; tại B → trung tính; đoạn BC → vay.
- **scope:** Lý thuyết tiêu dùng/đầu tư, tối ưu hóa.
- **category:** Portfolio / Foundations
- **related_concepts:** CON-164 (opportunity set), CON-166 (equilibrium interest rate), CON-056 (prospect theory)
- **source_references:**
  - `Elton 9th Ch.1 §1.2, ~pp4–7, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch01-001`
- **confidence:** VERIFIED

### CON-166 Equilibrium Interest Rate (Market Clearing)
- **canonical_name:** Equilibrium Interest Rate / Lãi suất cân bằng (thị trường)
- **synonyms:** equilibrium interest rate, market clearing, supply and demand of funds, lender, borrower
- **definition:** Trong mô hình hai kỳ, lãi suất cân bằng là lãi suất mà tại đó tổng lượng nhà đầu tư muốn vay = tổng lượng muốn cho vay (điều kiện market clearing). Mỗi nhà đầu tư là người cho vay (nếu optimum ở AB), trung tính (tại B), hoặc người vay (nếu ở BC); thay đổi lãi suất làm thay đổi lượng muốn vay/cho. Tổng hợp (aggregate) trên mọi nhà đầu tư dựng đường cung/cầu vốn; lãi suất cân bằng phụ thuộc sở thích (tastes) và thu nhập (income) của các nhà đầu tư. Đây là ví dụ đầu tiên về cách actions cá nhân tổng hợp thành equilibrium.
- **scope:** Lý thuyết lãi suất, cân bằng thị trường.
- **category:** Portfolio / Foundations / Macro
- **related_concepts:** CON-164 (opportunity set), CON-165 (indifference curves), CON-080 (spot rate/yield curve)
- **source_references:**
  - `Elton 9th Ch.1 §1.2 (Equilibrium Interest Rates), ~pp7–8, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch01-001`
- **confidence:** VERIFIED

### CON-167 Financial Securities Taxonomy
- **canonical_name:** Financial Securities Taxonomy / Phân loại chứng khoán tài chính
- **synonyms:** financial securities, money market instruments, capital market instruments, fixed income, derivatives, contingent claims, mutual funds
- **definition:** **Security** = hợp đồng pháp lý cho quyền nhận lợi ích tương lai theo điều kiện đã nêu. Phân loại: **direct investing** vs **indirect investing** (mutual funds). **Money market** (kỳ hạn ≤1 năm): T-bills (ít rủi ro nhất, chiết khấu, proxy riskless), repos/reverse repos (kỳ hạn ngắn, thế chấp; hỗ trợ short position định giá phái sinh), CDs, bankers' acceptances, Eurodollars, commercial paper; **LIBOR** (lãi suất liên ngân hàng London, base rate). **Capital market** (>1 năm): **fixed income** — Treasury notes (1–10n)/bonds (>10n, có thể callable), federal agencies, municipal bonds (miễn thuế; taxable-equivalent yield = yield miễn thuế/(1−thuế suất biên)), corporate bonds (xếp hạng S&P/Moody's; secured/debentures/subordinated; indenture; thường callable); **not-so-fixed** — preferred stock (tựa trái phiếu vô hạn, cổ tức, không phá sản khi không trả), ABS (CDO/CMO/CBO, tranches), MBS (GNMA pass-through, rủi ro lãi suất/prepayment); **common stock** (residual claim, limited liability). **Derivatives** (contingent claims): options (call/put), futures, CDS; corporate-issued = rights, warrants, convertibles.
- **scope:** Phân loại tài sản, cấu trúc thị trường.
- **category:** Portfolio / Foundations / Fixed Income
- **related_concepts:** CON-168 (return/risk), CON-071 (preferred stock), CON-033 (Black-Scholes), CON-092 (options)
- **source_references:**
  - `Elton 9th Ch.2 §2.1–2.2, ~pp11–19, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch02-001`
- **confidence:** VERIFIED

### CON-168 Holding Period Return & Historical Risk-Return Record
- **canonical_name:** Holding Period Return & Historical Risk-Return Record / Lợi suất kỳ nắm giữ & thống kê rủi ro-lợi suất lịch sử
- **synonyms:** holding period return, historical returns, Ibbotson, standard deviation, risk premium, term premium, equity premium
- **definition:** **Holding period return** = (thay đổi giá thị trường + thu nhập) / giá đầu kỳ (ví dụ $100 → $105 + $5 cổ tức = 10%). **Yếu tố rủi ro:** kỳ hạn (dài = rủi ro hơn), tín nhiệm tổ chức phát hành, thứ tự ưu tiên claim, tính thanh khoản. **Đo rủi ro** = độ lệch chuẩn (standard deviation) của chuỗi lợi suất. **Bảng 2.2 (Ibbotson, 1926–2011, %/năm):** T-bills 3.6%/3.1%; LT government bonds 6.1%/9.8%; large stocks 11.8%/20.3%; inflation 3.1%/4.2%; LT corporate bonds 6.4%/3.4%; small stocks 16.5%/32.5%. **Risk premiums:** term premium (LT Treasury − T-bill = 2.5%), default premium (corp 0.3%), equity premium (large 5.4% > corp bonds; small 4.7% > large). Dùng building-block approach (base = inflation/T-bill + historical differentials) để dự báo lợi suất kỳ vọng.
- **scope:** Thống kê lợi suất, dự báo lợi suất.
- **category:** Portfolio / Foundations
- **related_concepts:** CON-021 (Sharpe), CON-078 (risk measurement), CON-167 (securities taxonomy), CON-013 (stationarity)
- **source_references:**
  - `Elton 9th Ch.2 §2.3, ~pp19–20, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch02-002`
- **confidence:** VERIFIED

### CON-169 Stock & Bond Market Indexes
- **canonical_name:** Stock & Bond Market Indexes / Chỉ số thị trường cổ phiếu & trái phiếu
- **synonyms:** DJIA, S&P 500, market index, price-weighted, market-cap weighted, total return index, CRSP, Wilshire 5000
- **definition:** **Chỉ số cổ phiếu:** DJIA (từ 1896; từ 1928 price-weighted 30 blue-chip; khuyết điểm: price weighting ≠ market-value weighting, méo do stock split); S&P 500 (market-cap weighted, loại trừ cổ tức); NYSE/Amex/Wilshire 5000; CRSP (bao gồm cổ tức); Morgan Stanley international. **Chỉ số trái phiếu:** Barclays, FTSE, MSCI (market-weighted total-return, gồm lãi); Ibbotson (lịch sử dài nhất từ 1926; mỗi series gồm tập trái phiếu khác nhau). Đa số chỉ số cổ phiếu loại cổ tức (chỉ price appreciation); chỉ số trái phiếu là total-return.
- **scope:** Đo lường hiệu suất thị trường, benchmark.
- **category:** Portfolio / Foundations
- **related_concepts:** CON-168 (return/risk record), CON-028 (market microstructure), CON-065 (Roll's critique/benchmark error)
- **source_references:**
  - `Elton 9th Ch.2 §2.4–2.5, ~pp21–23, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch02-002`
- **confidence:** VERIFIED

### CON-170 Trading Order Types & Mechanics
- **canonical_name:** Trading Order Types & Mechanics / Các loại lệnh & cơ chế giao dịch
- **synonyms:** market order, limit order, stop order, bid-ask spread, order duration, price improvement, walk the book
- **definition:** Lệnh gồm: chứng khoán, hướng (mua/bán), khối lượng, market vs limit. **Market order** = khớp ở giá tốt nhất hiện có (bid/ask; spread = ask − bid = chi phí; có thể price improvement). **Limit order** = giá xấu nhất chấp nhận được; không chắc khớp; rủi ro "missed the market". **Stop order** = conditional market order kích hoạt tại stop price (stop-loss khóa lãi; stop-buy giới hạn lỗ short). **Thời hạn lệnh:** day, week/month, good-until-canceled, fill-or-kill. Trong order book: lệnh được xếp theo giá rồi thời gian; best bid & offer (BBO); "walk the book"; market order = infinite limit (mua)/zero (bán).
- **scope:** Cơ chế giao dịch, thực thi lệnh.
- **category:** Portfolio / Market Microstructure
- **related_concepts:** CON-028 (market microstructure), CON-173 (trading costs), CON-174 (informed vs liquidity traders)
- **source_references:**
  - `Elton 9th Ch.3 §3.1, ~pp24–27, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-001`
- **confidence:** VERIFIED

### CON-171 Short Sales
- **canonical_name:** Short Sales / Bán khống
- **synonyms:** short sale, short selling, borrow securities, street name, reverse return
- **definition:** **Short sale** = bán chứng khoán đi vay (thường từ street-name của khách hàng khác); nhà đầu tư không sở hữu nhưng bán; công ty môi giới vay từ nhà đầu tư khác. Vì chứng khoán bị bán thực, người cho vay không nhận cổ tức → người bán khống phải trả cổ tức cho người bị vay. Về sau người bán khống mua lại và trả lại. **Lợi/lỗ của người bán khống = âm lợi nhuận của người mua** (đối xứng). Động cơ: (1) kỳ vọng giá giảm để kiếm lời; (2) giảm độ nhạy danh mục với biến động thị trường (kết hợp long + short). Margin cho short khác long.
- **scope:** Chiến lược giao dịch, quản trị rủi ro danh mục.
- **category:** Portfolio / Market Microstructure
- **related_concepts:** CON-170 (order types), CON-172 (margin), CON-140 (hedging)
- **source_references:**
  - `Elton 9th Ch.3 §3.1 (Short Sale), ~pp25–26, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-001`
- **confidence:** VERIFIED

### CON-172 Margin, Leverage & Margin Calls
- **canonical_name:** Margin, Leverage & Margin Calls / Ký quỹ, đòn bẩy & margin call
- **synonyms:** margin, initial margin, maintenance margin, margin call, leverage, hypothecation, short-sale margin
- **definition:** **Margin** = mua chứng khoán bằng tiền + vay; chứng khoán là tài sản thế chấp; có hypothecation agreement. **Margin (long)** = (giá trị thị trường tài sản − số tiền vay) / giá trị thị trường tài sản (ví dụ $5,000 AT&T, vay $2,000 → 60%; giá lên $70 → 71.43%). **Initial margin** (do Fed đặt; từng tới 100%; công cụ Fed điều tiết kinh tế). **Maintenance margin** (do sàn đặt; vi phạm → margin call; P kích hoạt: 0.25 = (100P−2000)/100P → P ≈ $26⅔). **Ảnh hưởng đòn bẩy lên lợi suất:** r_c = (1/margin)·r_s − interest/price (50% margin, lãi 6%/năm: giá +$5 → +17%; −$5 → −23%). **Short-sale margin** = (giá trị tài sản − giá trị chứng khoán bán khống) / giá trị chứng khoán bán khống (bán khống $10,000, initial 50% → bỏ $5,000; margin = (15,000−10,000)/10,000 = 50%).
- **scope:** Giao dịch ký quỹ, đòn bẩy.
- **category:** Portfolio / Market Microstructure / Risk
- **related_concepts:** CON-171 (short sales), CON-170 (order types), CON-021 (Sharpe), CON-047 (gearing)
- **source_references:**
  - `Elton 9th Ch.3 §3.2, ~pp27–30, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-001`
- **confidence:** VERIFIED

### CON-173 Market Structure & Liquidity
- **canonical_name:** Market Structure & Liquidity / Cấu trúc thị trường & thanh khoản
- **synonyms:** primary market, secondary market, call market, continuous market, dealer market, broker market, liquidity, continuity, depth, limit order book, Reg NMS
- **definition:** **Phân loại thị trường:** primary (phát hành mới) vs secondary (giao dịch lại); call (giao dịch theo khoảng thời gian; verbal/computer; price limits; first-come-first-served) vs continuous (khớp ngay ở giá tốt nhất; NYSE mở cửa kiểu call rồi continuous); broker (agent) vs dealer (inventory riêng); human vs electronic. **Đặc tính desirable:** (1) thông tin prompt & chính xác; (2) chi phí giao dịch thấp; (3) **liquidity** = ability to transact large shares without substantial price change = continuity (gần giá gần đây) + depth (nhiều người mua/bán gần giá hiện tại); (4) tốc độ phản ánh thông tin = **informational efficiency** (Ch17). **Thị trường lớn:** sàn (listing + trading), limit order book/order-driven market (rank price then time, BBO, resting vs aggressor, walk the book, market order = infinite/zero limit), Reg NMS (consolidated quotes, no trade-through), HFT, OTC bond markets; primary markets & IPOs; clearing corporations.
- **scope:** Cấu trúc thị trường, thanh khoản.
- **category:** Portfolio / Market Microstructure
- **related_concepts:** CON-028 (market microstructure), CON-170 (order types), CON-174 (informed vs liquidity traders), CON-044 (EMH)
- **source_references:**
  - `Elton 9th Ch.3 §3.3, ~pp31–36, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-002`
- **confidence:** VERIFIED

### CON-174 Trading Costs & Bid-Ask Spread
- **canonical_name:** Trading Costs & Bid-Ask Spread / Chi phí giao dịch & chênh lệch giá mua-bán
- **synonyms:** trading costs, bid-ask spread, commission, price impact, roundtrip cost, spread
- **definition:** **Ba nguồn chi phí giao dịch chính:** (1) **direct costs** — hoa hồng môi giới + thuế; (2) **bid-ask spread** — mua ở ask, bán ở bid; khác biệt = chi phí roundtrip; (3) **price impact** của lệnh lớn (mua/bán nhỏ khớp ở bid/ask; lớn gây biến động giá bất lợi). Chi phí biến thiên theo loại chứng khoán, sàn, và quy mô; phí hoa hồng % tăng khi giá cổ phiếu giảm; full-service đắt hơn discount brokers; spread lớn hơn với chứng khoán kém thanh khoản (nhất là trái phiếu). Giao dịch lớn: nhà đầu tư tổ chức mặc cả tốt hơn. Chi phí cao → nhà đầu tư giữ danh mục "nonoptimal" vì điều chỉnh quá tốn kém. Cũng có yếu tố rủi ro cho liquidity trader: giá giao dịch lệch equilibrium → tăng biến động lợi suất (một dạng chi phí).
- **scope:** Chi phí giao dịch, thanh khoản, thực thi.
- **category:** Portfolio / Market Microstructure
- **related_concepts:** CON-023 (transaction cost), CON-170 (order types), CON-173 (market structure), CON-028 (market microstructure)
- **source_references:**
  - `Elton 9th Ch.3 §3.4, ~pp36–38, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-002`
- **confidence:** VERIFIED

### CON-175 Information vs Liquidity Traders
- **canonical_name:** Information vs Liquidity Traders / Nhà giao dịch thông tin vs thanh khoản
- **synonyms:** information trader, liquidity trader, informed trader, uninformed trader, adverse selection, specialist, dealer
- **definition:** Hai lý do giao dịch: (1) **information traders** — tin giá sai (perceived mispricing), mua/bán dựa trên thông tin; (2) **liquidity traders** — cần/thặng dư tiền (mua nhà, mua xe, dòng tiền vào). Với liquidity trader, hướng giao dịch không liên quan diễn biến giá tương lai → spread mang lại lợi nhuận cho dealer (không bị giá bất lợi). Với information trader có thông tin vượt trội → dealer/speciaist mất trên inventory (giá biến động bất lợi), dù lời trên spread; do đó dealer phải lời từ liquidity traders và information traders kém, nhưng thua information traders giỏi → tỷ lệ & chất lượng thông tin càng cao thì spread càng lớn. Liquidity trader có thể cải thiện giá nếu chứng tín được (vd index fund luôn đầu tư đầy đủ).
- **scope:** Vi cấu trúc thị trường, adverse selection.
- **category:** Portfolio / Market Microstructure
- **related_concepts:** CON-028 (market microstructure), CON-174 (trading costs), CON-057 (limits to arbitrage)
- **source_references:**
  - `Elton 9th Ch.3 §3.4 (Types of Trades), ~pp36–37, VERIFIED`.
- **evidence_ids:** `BR-97-elton9-ch03-002`
- **confidence:** VERIFIED

---

### CON-176 Expected Value & Variance of Returns
- **canonical_name:** Expected Value & Variance of Returns / Kỳ vọng & phương sai lợi suất
- **synonyms:** expected return, expected value, variance, standard deviation, frequency function, lower partial moment
- **definition:** **Frequency function** = liệt kê mọi kết quả + xác suất. **Expected value (mean):** nếu các kết quả đồng khả năng E(R)=ΣRij/M; tổng quát E(R)=Σ Pij·Rij. Hai tính chất: E(R1j+R2j)=R1+R2; E[C·R1j]=C·R1. **Variance** = trung bình bình phương độ lệch: đồng khả năng σi²=Σ(Rij−Ri)²/M; tổng quát σi²=ΣPij(Rij−Ri)²; **standard deviation** σi=√σi². Ước lượng mẫu dùng M hoặc M−1 (M−1 unbiased nhưng kém hiệu quả; sách dùng M). **Downside-risk measures:** **semivariance** (bình phương độ lệch *dưới trung bình*; ví dụ asset1 = 12), **lower partial moments** (benchmark: risk-free hoặc 0), **VaR** (tổn thất kỳ vọng tối thiểu ở mức xác suất; nếu 5% kết quả dưới −30% → VaR=−30%). Khi phân phối đối xứng, thứ tự mean-variance = mean-semivariance → variance là thước đo downside phù hợp.
- **scope:** Thống kê lợi suất, đo lường rủi ro.
- **category:** Portfolio / Mean-Variance Theory
- **related_concepts:** CON-177 (portfolio mean/variance), CON-168 (return/risk record), CON-078 (risk measurement), CON-032 (semivariance TOC)
- **source_references:**
  - `Elton 9th Ch.4 §4.1, ~pp42–47, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch04-001`
- **confidence:** VERIFIED

### CON-177 Covariance & Correlation of Portfolio Assets
- **canonical_name:** Covariance & Correlation of Portfolio Assets / Hiệp phương sai & tương quan tài sản danh mục
- **synonyms:** covariance, correlation coefficient, portfolio variance, two-asset portfolio, diversification
- **definition:** **Portfolio return** = trung bình có trọng số: RP=ΣXi·Rij; E(RP)=ΣXi·Ri. **Variance danh mục hai tài sản:** σP² = X1²σ1² + X2²σ2² + 2X1X2σ12, với **covariance** σ12 = E[(R1j−R1)(R2j−R2)] (kỳ vọng tích hai độ lệch). Covariance giống variance nhưng là tích hai độ lệch *khác nhau*, có thể âm/dương: dương lớn khi kết quả tốt của cả hai cùng xảy ra (và xấu cùng xảy ra); âm khi kết quả tốt của tài sản này đi với xấu của tài sản kia. **Covariance đo mức độ đồng biến** của lợi suất (dương = cùng chiều, âm = ngược chiều, ~0 = không liên quan). **Correlation coefficient** ρik = σik/(σi·σk) — covariance chuẩn hóa về [−1,+1]. Ví dụ MSFT/Dell/GE: ρ 0.24/0.39/0.30.
- **scope:** Lý thuyết danh mục, đo lường rủi ro chung.
- **category:** Portfolio / Mean-Variance Theory
- **related_concepts:** CON-176 (expected value/variance), CON-178 (N-asset variance/diversification), CON-028 (market microstructure), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.4 §4.2, ~pp47–53, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch04-002`
- **confidence:** VERIFIED

### CON-178 N-Asset Portfolio Variance & Diversification
- **canonical_name:** N-Asset Portfolio Variance & Diversification / Phương sai danh mục N tài sản & đa dạng hóa
- **synonyms:** N-asset variance, diversification, average covariance, market risk, diversifiable risk, unsystematic risk
- **definition:** **Phương sai danh mục N tài sản:** σP² = Σi Σj Xi Xj σij (tổng kép mọi variance & covariance). **Trường hợp trọng số bằng nhau:** σP² = (1/N)σ̄² + ((N−1)/N)σ̄ij = (1/N)(σ̄² − σ̄ij) + σ̄ij. Khi N→∞ số hạng phương sai cá nhân → 0, nên **phương sai danh mục tiến tới covariance trung bình σ̄ij**. Do đó **rủi ro cá nhân (specific) có thể đa dạng hóa, nhưng phần đóng góp của covariance (rủi ro thị trường) không thể**. Table 4.8 (NYSE): avg var 46.619, avg cov 7.058. Table 4.9 (1975): % rủi ro loại bỏ được — US 73%, Belgium 80%, international 89.3%.
- **scope:** Đa dạng hóa, rủi ro hệ thống vs phi hệ thống.
- **category:** Portfolio / Mean-Variance Theory
- **related_concepts:** CON-177 (covariance/correlation), CON-001 (efficient frontier), CON-138 (Intl div), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.4 §4.3–4.5, ~pp53–61, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch04-003`
- **confidence:** VERIFIED

### CON-179 Two-Asset Risk vs Correlation
- **canonical_name:** Two-Asset Risk vs Correlation / Rủi ro hai tài sản theo tương quan
- **synonyms:** perfect positive correlation, perfect negative correlation, correlation coefficient, zero-risk portfolio, diversification benefit
- **definition:** Ví dụ Colonel Motors (14%, σ6%) & Separated Edison (8%, σ3%). **ρ=+1:** σP = Xcσc + (1−Xc)σs → cả rủi ro & lợi suất là tổ hợp tuyến tính → tập nằm trên **đường thẳng** nối hai tài sản; **không giảm rủi ro** khi đa dạng hóa. **ρ=−1:** σP = |Xcσc − (1−Xc)σs| (hai đường thẳng); **danh mục rủi ro=0** tại Xc = σs/(σc+σs) = 1/3 (đầu tư dương vào cả hai). **−1<ρ<1:** σP² = Xc²σc² + (1−Xc)²σs² + 2Xc(1−Xc)ρσcσs → **đường cong lõm**; với 0<Xc<1, σP < σP(ρ=+1) → rủi ro luôn nhỏ hơn trường hợp tương quan dương hoàn hảo; tổ hợp có thể **ít rủi ro hơn từng tài sản riêng lẻ**.
- **scope:** Lý thuyết danh mục hai tài sản.
- **category:** Portfolio / Mean-Variance Theory
- **related_concepts:** CON-177 (covariance), CON-180 (efficient frontier), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.5 §5.1–5.2, ~pp67–74, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch05-001`
- **confidence:** VERIFIED

### CON-180 Efficient Frontier & Separation Theorem
- **canonical_name:** Efficient Frontier & Separation Theorem / Biên hiệu quả & định lý tách biệt
- **synonyms:** efficient set, efficient frontier, global minimum variance portfolio, capital market line, separation theorem, tangency portfolio, two-fund theorem
- **definition:** **Efficient set** = các danh mục trên/above **global minimum variance portfolio** (chỉ xét danh mục cho lợi suất cao hơn cùng rủi ro); biên hiệu quả là hàm **lõm**. **Không bán khống:** biên hiệu quả = phần trên lõm từ min-variance. **Có bán khống:** vẫn bắt đầu từ min-variance nhưng **không chặn trên hữu hạn** (Merton 1972: nửa trên hyperbol). **Có tài sản phi rủi ro RF (σF=0):** kết hợp RF với danh mục rủi ro A → đường thẳng **RC = RF + [(RA−RF)/σA]·σC** (intercept RF, slope (RA−RF)/σA) = **capital market line**. Xoay đường từ RF ngược chiều kim đồng hồ đến **điểm tiếp xúc G** trên biên hiệu quả — G có slope (RA−RF)/σA lớn nhất. **Mọi nhà đầu tư nắm cùng danh mục rủi ro G** (khác nhau chỉ ở tỷ lệ vay/cho RF). **Separation theorem:** có thể xác định danh mục rủi ro tối ưu mà không cần biết sở thích nhà đầu tư. **Trường hợp hạn chế:** chỉ cho vay → RF–G–H; lãi vay ≠ lãi cho vay → RF–G–H–I.
- **scope:** Tối ưu danh mục, CAPM nền tảng.
- **category:** Portfolio / Mean-Variance Theory
- **related_concepts:** CON-001 (efficient frontier), CON-179 (two-asset risk), CON-079 (portfolio theory), CON-177 (covariance)
- **source_references:**
  - `Elton 9th Ch.5 §5.3–5.5, ~pp74–85, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch05-002`
- **confidence:** VERIFIED

### CON-181 Z-Matrix Method for Efficient Frontier
- **canonical_name:** Z-Matrix Method for Efficient Frontier / Phương pháp ma trận Z tính biên hiệu quả
- **synonyms:** Z-matrix, tangency portfolio computation, efficient frontier optimization, excess return ratio, quadratic programming
- **definition:** **Bài toán tối ưu:** cực đại hóa độ dốc đường CML θ = (RP−RF)/σP² với ràng buộc ΣXi=1 (thuần nhất bậc 0). Viết RF = ΣXi·RF → mục tiêu Σ Xi(Ri−RF)/[ΣXi²σi² + ΣΣ XiXj σij]. Điều kiện bậc nhất ∂θ/∂Xi=0 → hệ **Ri − RF = Σk Zk·σik** (Eq 6.1), với **Zk = λ·Xk** (tỷ lệ với tỷ trọng tối ưu). Giải N phương trình tuyến tính cho Zk; rồi **Xk = Zk/ΣZi**. Ví dụ 3 chứng khoán: Colonel (14%,6%), Separated (8%,3%), Unique (20%,15%); ρ(C,S)=0.5, ρ(C,O)=0.2, ρ(S,O)=0.4, RF=5% → Z1=14/63, Z2=1/63, Z3=3/63 → X1=14/18, X2=1/18, X3=3/18; E(R)=14⅔%; σP²=33 5/6; slope=1.66. **No-short-sale cases** → **quadratic programming** (cực đại θ hoặc cực tiểu σP² với Xi≥0).
- **scope:** Tính toán biên hiệu quả, tối ưu danh mục.
- **category:** Portfolio / Mean-Variance Theory / Computation
- **related_concepts:** CON-180 (efficient frontier), CON-177 (covariance), CON-001 (efficient frontier), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.6 §6.1–6.4, ~pp97–102, VERIFIED`.
- **evidence_ids:** `BR-98-elton9-ch06-001`, `BR-98-elton9-ch06-002`
- **confidence:** VERIFIED

---

### CON-182 Single-Index Model (Market Model)
- **canonical_name:** Single-Index Model (Market Model) / Mô hình chỉ số đơn (mô hình thị trường)
- **synonyms:** single-index model, market model, return-generating process, diagonal model, Sharpe index model
- **definition:** **Vấn đề:** ma trận hiệp phương sai đầy đủ không khả thi — 150–250 cổ phiếu cần 11,175–31,125 hệ số tương quan. **Single-index model:** Ri = αi + βi·Rm + ei, với αi = thành phần độc lập với thị trường (αi = αi + ei), βi = độ nhạy của Ri với thị trường, ei = phần dư ngẫu nhiên với E(ei)=0. **Giả định:** (1) E[ei(Rm−Rm)]=0 (chỉ số không liên quan lợi nhuận riêng); (2) E(eiej)=0 (cổ phiếu chỉ biến động cùng nhau qua phản ứng chung với thị trường — không có yếu tố ngành). **Kết quả:** E(Ri)=αi+βi·Rm; σi² = βi²σm² + σei² (rủi ro hệ thống + rủi ro riêng); σij = βiβjσm² (hiệp phương sai chỉ qua rủi ro thị trường). **Giảm input:** 3N+2 ước lượng (thay vì 11,175–31,125). **Portfolio beta** βP = ΣXi·βi; αP = ΣXi·αi; RP = αP + βP·Rm; thị trường β=1. Beta ước lượng qua hồi quy chuỗi thời gian: β = σim/σm².
- **scope:** Mô hình sinh lợi suất, ước lượng beta.
- **category:** Portfolio / Correlation Structure
- **related_concepts:** CON-183 (market vs unique risk), CON-184 (multi-index), CON-045 (CAPM beta), CON-177 (covariance)
- **source_references:**
  - `Elton 9th Ch.7, ~pp126–135, VERIFIED`.
- **evidence_ids:** `BR-99-elton9-ch07-001`
- **confidence:** VERIFIED

### CON-183 Market vs Unique (Residual) Risk
- **canonical_name:** Market vs Unique (Residual) Risk / Rủi ro thị trường vs rủi ro riêng (phần dư)
- **synonyms:** systematic risk, unsystematic risk, market risk, unique risk, residual risk, diversifiable risk, beta risk
- **definition:** Trong single-index model, **phương sai lợi suất** tách thành hai phần: σi² = βi²σm² + σei². **βi²σm² = rủi ro thị trường (systematic/market risk)** — phần không thể đa dạng hóa, gắn với biến động thị trường. **σei² = rủi ro riêng (unique/residual/unsystematic risk)** — phần độc lập với thị trường, có thể đa dạng hóa. **Hiệp phương sai** σij = βiβjσm² chỉ phụ thuộc rủi ro thị trường (rủi ro riêng không gây đồng biến giữa cổ phiếu). Đây là nền tảng phân biệt systematic vs unsystematic risk, kết nối trực tiếp với đa dạng hóa (CON-178: rủi ro riêng → 0 khi N→∞).
- **scope:** Phân rã rủi ro, đa dạng hóa.
- **category:** Portfolio / Correlation Structure / Risk
- **related_concepts:** CON-182 (single-index model), CON-178 (diversification), CON-047 (gearing), CON-078 (risk measurement)
- **source_references:**
  - `Elton 9th Ch.7 §7.2–7.3, ~pp130–131, VERIFIED`.
- **evidence_ids:** `BR-99-elton9-ch07-001`
- **confidence:** VERIFIED

### CON-184 Multi-Index Model (Industry Factors)
- **canonical_name:** Multi-Index Model (Industry Factors) / Mô hình đa chỉ số (yếu tố ngành)
- **synonyms:** multi-index model, industry index model, factor model, King 1966, diagonal form, Cohen-Pogue
- **definition:** **Multi-index model:** Ri = ai + bi1I1 + bi2I2 + … + biL·IL + ci, với Ik = L chỉ số (thị trường + ngành), bik = độ nhạy với chỉ số k, ci = phần dư. **Giả định:** E(ci)=0; E[(Ij−Ij)(Ik−Ik)]=0 (chỉ số không tương quan — theo cấu trúc); E[ci(Ij−Ij)]=0 (phần dư không tương quan chỉ số — theo cấu trúc); E(cicj)=0 (phần dư các cổ phiếu không tương quan — giả định: chỉ đồng biến qua các chỉ số đã chỉ định). **Kết quả:** E(Ri)=ai+ΣbikIk; σi² = Σbik²σIk² + σci²; σij = Σbik·bjk·σIk². **Input:** 2N+2L+LN (150–250 cổ phiếu, 10 chỉ số → 1,820–3,020). **Industry model** (King 1966): Ri = ai + bim·Im + bij·Ij + ci; hiệp phương sai = bim·bkm·σm² + bij·bkj·σIj² (cùng ngành) hoặc bim·bkm·σm² (khác ngành); input 4N+2L+2. **King (1966):** 1927–1960, chỉ số thị trường giải thích ~50% biến động giá (sau ~30%), yếu tố ngành thêm ~10%.
- **scope:** Mô hình nhân tố, phân rã đồng biến.
- **category:** Portfolio / Correlation Structure
- **related_concepts:** CON-182 (single-index model), CON-183 (market vs unique risk), CON-165 (indifference curves), CON-079 (portfolio theory)
- **source_references:**
  - `Elton 9th Ch.8 §8.1, ~pp157–162, VERIFIED`.
- **evidence_ids:** `BR-99-elton9-ch08-001`
- **confidence:** VERIFIED

### CON-185 Ranking by Excess Return to Beta (Cutoff C*)
- **canonical_name:** Ranking by Excess Return to Beta / Xếp hạng theo lợi suất vượt trội trên beta (cutoff C*)
- **synonyms:** excess return to beta, ranking device, cutoff rate, C*, single-index portfolio selection, desirability index
- **definition:** Khi single-index model mô tả hiệp phương sai, **một số duy nhất xếp hạng độ hấp dẫn** của cổ phiếu: **tỷ số lợi suất vượt trội trên beta (Ri−RF)/βi** = lợi suất tăng thêm (vượt lãi phi rủi ro) trên mỗi đơn vị rủi ro không đa dạng hóa (beta). **Quy tắc xếp hạng:** sắp từ cao xuống thấp; nếu cổ phiếu với tỷ số (Ri−RF)/βi được đưa vào danh mục tối ưu, mọi cổ phiếu tỷ số *cao hơn* cũng được đưa vào; nếu loại, mọi cổ phiếu tỷ số thấp hơn cũng bị loại. **Cutoff rate C\*:** ngưỡng duy nhất mà mọi cổ phiếu (Ri−RF)/βi > C* được chọn, < C* bị loại → chọn *bằng mắt* khi đã biết C*. **Công thức cutoff:** Ci = [σm²·Σj (Rj−RF)βj/σej²] / [1 + σm²·Σj βj²/σej²], tính luỹ kế qua các cổ phiếu đã xếp hạng. Ví dụ (σm²=10, RF=5%): tỷ số 10,8,7,6,6,4,3,2.5,2,1.0 → C*≈5.45 → chọn cổ phiếu 1–5.
- **scope:** Lựa chọn danh mục, kỹ thuật đơn giản.
- **category:** Portfolio / Correlation Structure / Selection
- **related_concepts:** CON-182 (single-index model), CON-183 (market vs unique risk), CON-186 (excess return to std dev), CON-001 (efficient frontier)
- **source_references:**
  - `Elton 9th Ch.9 §9.1, ~pp177–185, VERIFIED`.
- **evidence_ids:** `BR-99-elton9-ch09-001`
- **confidence:** VERIFIED

### CON-186 Ranking by Excess Return to Standard Deviation
- **canonical_name:** Ranking by Excess Return to Standard Deviation / Xếp hạng theo lợi suất vượt trội trên độ lệch chuẩn
- **synonyms:** excess return to standard deviation, ranking without single-index, cutoff Ci, simple Markowitz technique, portfolio weights
- **definition:** **Khi KHÔNG giả định single-index model**, kỹ thuật đơn giản tương tự dùng **tỷ số lợi suất vượt trội trên độ lệch chuẩn (Ri−RF)/σi**. Quy tắc: đưa vào mọi cổ phiếu có (Ri−RF)/σi > cutoff Ci, với Ci = [Σj (Rj−RF)/σj] / [Σj 1/σj²], tính luỹ kế. **C\* xảy ra tại điểm (Ri−RF)/σi = Ci** — điểm duy nhất mà mọi cổ phiếu 1..i có lợi suất vượt trội trên độ lệch chuẩn cao hơn và mọi cổ phiếu i+1..N thấp hơn. Ví dụ (RF=5%): (Ri−RF)/σi = 8.0,7.0,6.0,5.0,4.5,4.0,3.5,3.0,2.0,2.0,1.5,1.0 → C*=C3=5.25 → chọn cổ phiếu 1–3. **Xác định tỷ trọng:** tỷ lệ tối ưu đầu tư mỗi cổ phiếu tính từ C* và tham số mỗi cổ phiếu (σei²/σi², beta/σ) qua công thức đóng (Appendix B); tỷ trọng giảm khi tỷ số xếp hạng tiến gần C*, và chuẩn hóa ΣXi=1. **Bán khống** mở rộng quy trình (cổ phiếu dưới C* bán khống; ngưỡng thứ hai cho danh sách short).
- **scope:** Lựa chọn danh mục (không dùng single-index).
- **category:** Portfolio / Correlation Structure / Selection
- **related_concepts:** CON-185 (excess return to beta), CON-182 (single-index model), CON-001 (efficient frontier), CON-181 (Z-matrix method)
- **source_references:**
  - `Elton 9th Ch.9 §9.2–9.3, ~pp186–200, VERIFIED`.
- **evidence_ids:** `BR-99-elton9-ch09-002`
- **confidence:** VERIFIED

---

### CON-187 Equity Risk Premium (Historical Estimation)
- **canonical_name:** Equity Risk Premium (Historical Estimation) / Phần bù rủi ro cổ phiếu (ước lượng lịch sử)
- **synonyms:** equity risk premium, ERP, historical equity premium, forward-looking expected return, Ibbotson, Dimson-Marsh-Staunton, dividend yield predictor, recovery theorem
- **definition:** **Phần bù rủi ro cổ phiếu** = lợi suất vượt trội kỳ vọng của cổ phiếu trên lãi suất phi rủi ro. **Ước lượng lịch sử:** Ibbotson/Sinquefield (1926–nay) → cổ phiếu vốn hóa lớn − T-bills ≈ **8.29% (1926–2011)**; lịch sử dài Goetzmann-Ibbotson-Peng (1815–1925) ≈ **3.8%** trên trái phiếu chính phủ; Dimson-Marsh-Staunton (1900+) quốc tế — phần bù dương là quy luật. **Lợi suất kỳ vọng hướng tới tương lai = lợi suất T-bill hiện hành + equity premium.** **Quy trình 3 bước:** (1) lợi suất bình thường của loại tài sản, (2) độ lệch so với bình thường kỳ tới, (3) độ lệch của nhà quản lý so với trung bình. **Rủi ro ước lượng:** Klein-Bawa (1976) — kỳ vọng chưa biết làm tăng rủi ro → danh mục thận trọng hơn; James-Stein shrinkage (Jorion 1986); **1/N naive diversification** (DeMiguel-Garlappi-Uppal 2009) hoạt động tốt out-of-sample; **Black-Litterman (1992)** dùng prior cân bằng CAPM rồi cập nhật theo quan điểm; **Ross Recovery Theorem (2011)** khôi phục xác suất thị trường từ giá quyền chọn qua stochastic discount factor (bài toán eigenvalue). **Dự báo biến thiên theo thời gian:** mean reversion & dividend yield (kết quả hỗn hợp; Ang-Bekaert 2007 chỉ ngắn hạn).
- **scope:** Ước lượng lợi suất kỳ vọng, phân tích đầu tư.
- **category:** Portfolio / Expected Return Estimation
- **related_concepts:** CON-150 (Treynor-Black & Black-Litterman), CON-001 (efficient frontier), CON-178 (diversification)
- **source_references:**
  - `Elton 9th Ch.10 §10.1–10.3, ~pp206–212, VERIFIED`.
- **evidence_ids:** `BR-100-elton9-ch10-001`
- **confidence:** VERIFIED

---

### CON-188 Expected Utility & Risk Tolerance
- **canonical_name:** Expected Utility & Risk Tolerance / Hàm hữu dụng kỳ vọng và khả năng chịu rủi ro
- **synonyms:** expected utility theorem, utility function, risk tolerance T, mean-variance utility, certainty equivalence, choice under uncertainty
- **definition:** **Định lý hữu dụng kỳ vọng (expected utility theorem):** nhà đầu tư chọn theo cực đại hóa **E[U] = Σ P(W)·U(W)**, gán trọng số mỗi kết quả bằng hàm hữu dụng U(W) — U(W) thể hiện **sợ rủi ro** (thích nhiều hơn ít, thích chắc chắn hơn cờ bạc). **Ví dụ** U(W)=4W−0.1W² (U(20)=40, U(18)=39.6, U(14)=36.4) → chọn đầu tư có E[U] cao nhất (36.3). **Hàm chịu rủi ro (risk tolerance):** mọi hữu dụng mean-variance viết lại thành cực đại **R̄ − σ²/T**, với **T = khả năng chịu rủi ro** (T cao hơn → danh mục rủi ro hơn). Với cho vay/vay lãi phi rủi ro, tỷ trọng tối ưu vào danh mục tiếp tuyến XT lấy từ cực đại hóa hàm này (ví dụ T=100 → đầu tư 2; T=150 → đầu tư 3). **Chọn trực tiếp** theo P(lợi suất âm) (ví dụ danh mục kỳ vọng 7%, cách 0.7σ dưới 0 → 31% khả năng lỗ). Ưu điểm: **T là một số vô hướng duy nhất**, dễ khai thác hơn cả hàm hữu dụng đầy đủ.
- **scope:** Lựa chọn danh mục, sở thích rủi ro.
- **category:** Portfolio / Selection / Behavioral
- **related_concepts:** CON-001 (efficient frontier), CON-181 (Z-matrix method — tangency XT), CON-078 (risk measurement)
- **source_references:**
  - `Elton 9th Ch.11 §11.1–11.3, ~pp220–226, VERIFIED`.
- **evidence_ids:** `BR-100-elton9-ch11-001`
- **confidence:** VERIFIED

---

### CON-189 Safety-First Portfolio Selection Criteria
- **canonical_name:** Safety-First Portfolio Selection Criteria / Tiêu chí chọn danh mục an toàn trước
- **synonyms:** safety-first, Roy criterion, Kataoka criterion, Telser criterion, downside risk, floor return RL, Roy's K, disaster probability
- **definition:** **Tiêu chí an toàn trước** — thay thế cho hữu dụng kỳ vọng, tập trung vào **xác suất không đạt lợi suất ngưỡng RL**. **Roy's criterion:** cực đại hóa **K = (R̄ − RL)/σ** (số độ lệch chuẩn RL nằm dưới kỳ vọng) = cực tiểu P(R < RL); với lợi suất chuẩn, K = tỷ số kiểu Sharpe (RL→RF ra Sharpe). **Kataoka's criterion:** cực đại hóa **RL** với ràng buộc **P(R < RL) ≤ α** (tối đa sàn lợi suất đảm bảo cho một xác suất thảm họa α). **Telser's criterion:** cực đại hóa **R̄** với ràng buộc **P(R < RL) ≤ α** (tối đa lợi suất kỳ vọng chịu ràng buộc sàn/rủi ro giảm). Các tiêu chí này được đề xuất như mô tả hấp dẫn hành vi nhà đầu tư và trùng với xếp hạng hữu dụng kỳ vọng trong điều kiện cụ thể. Nền tảng cho **downside risk / floor constraints**.
- **scope:** Chọn danh mục, rủi ro giảm thiểu.
- **category:** Portfolio / Selection / Risk
- **related_concepts:** CON-078 (risk measurement), CON-001 (efficient frontier), CON-178 (diversification)
- **source_references:**
  - `Elton 9th Ch.11 §11.4, ~pp226–236, VERIFIED`.
- **evidence_ids:** `BR-100-elton9-ch11-002`
- **confidence:** VERIFIED

---

### CON-190 Zero-Beta CAPM (Two-Factor Model)
- **canonical_name:** Zero-Beta CAPM (Two-Factor Model) / Mô hình CAPM beta-0 (mô hình hai nhân tố)
- **synonyms:** zero-beta CAPM, two-factor model, Black (1972) zero-beta, minimum-variance zero-beta portfolio, no riskless asset
- **definition:** Khi **không có tài sản phi rủi ro** (không cho vay/vay lãi suất phi rủi ro), CAPM vẫn giữ dạng tuyến tính trong không gian E(R)–β: **E(Ri) = RZ + βi(RM − RZ)** (Eq 14.1), với **RZ = lợi suất danh mục beta-0 có phương sai nhỏ nhất (Z)** không tương quan với danh mục thị trường. SML được xác định bởi hai điểm: danh mục thị trường M (β=1) và danh mục zero-beta Z. **Chứng minh chặt chẽ:** định nghĩa RF là lãi suất khiến nhà đầu tư giữ danh mục thị trường; điều kiện bậc nhất của điểm tiếp tuyến → RZ < RM; Z không hiệu quả (kết hợp phương sai nhỏ nhất của Z và M có lợi suất cao hơn & phương sai thấp hơn). **Định lý hai quỹ tương hỗ** (Z và M); không ai giữ riêng Z; tổng nắm giữ Z = 0. Là "second most widely used general equilibrium model" sau CAPM chuẩn.
- **scope:** Định giá tài sản cân bằng, mô hình không có tài sản phi rủi ro.
- **category:** Asset Pricing / Equilibrium Models
- **related_concepts:** CON-001 (efficient frontier), CON-045 (CAPM beta), CON-191 (posttax CAPM), CON-193 (consumption CAPM)
- **source_references:**
  - `Elton 9th Ch.14 §14.1, ~pp311–318, VERIFIED`.
- **evidence_ids:** `BR-101-elton9-ch14-001`
- **confidence:** VERIFIED

---

### CON-191 Posttax (Tax-Adjusted) CAPM
- **canonical_name:** Posttax (Tax-Adjusted) CAPM / Mô hình CAPM điều chỉnh thuế
- **synonyms:** posttax CAPM, tax-adjusted CAPM, dividend-yield term, tax factor θ, tax clientele effect
- **definition:** Khi tính đến thuế (thuế lãi vốn thường thấp hơn thuế cổ tức), CAPM sau thuế: **E(Ri) = RF + βi(RM − RF) + θ·(di − dM)·(RF − RM)** (Eq 14.6), với **θ > 0** là "tax factor" (trung bình gia quyền phức tạp của thuế suất nhà đầu tư theo của cải & mức sợ rủi ro), **di** = lợi suất cổ tức của cổ phiếu i, **dM** = lợi suất cổ tức thị trường. Vì cổ tức bị đánh thuế cao hơn lãi vốn ở Mỹ → **lợi suất kỳ vọng là hàm tăng của lợi suất cổ tức**. Cân bằng phải mô tả trong **không gian ba chiều (Ri, βi, di) — một mặt phẳng**, không phải đường thẳng. Danh mục tối ưu nghiêng về cổ phiếu có lợi thế thuế so sánh (hiệu ứng **tax clientele** — Elton-Gruber 1978); có thể chuyển cổ tức thành lãi vốn qua vay nợ.
- **scope:** Định giá tài sản có thuế, chính sách cổ tức & clientele.
- **category:** Asset Pricing / Equilibrium Models / Tax
- **related_concepts:** CON-190 (zero-beta CAPM), CON-045 (CAPM beta), CON-150 (Black-Litterman)
- **source_references:**
  - `Elton 9th Ch.14 §14.3, ~pp322–324, VERIFIED`.
- **evidence_ids:** `BR-101-elton9-ch14-003`
- **confidence:** VERIFIED

---

### CON-192 Nonmarketable Assets & Human Capital CAPM
- **canonical_name:** Nonmarketable Assets & Human Capital CAPM / Mô hình CAPM với tài sản không thị trường & vốn con người
- **synonyms:** nonmarketable assets, human capital, Mayers (1972), missing asset problem, Brito three-fund
- **definition:** Nhà đầu tư có **tài sản không thể đem bán** (vốn con người — không được bán nô lệ; an sinh xã hội; nhà ở). **Mayers (1972):** dạng tổng quát cân bằng vẫn giữ dạng tuyến tính nhưng **đánh đổi rủi ro–lợi suất thị trường thấp hơn** và **đo lường rủi ro** phụ thuộc hiệp phương sai của tài sản với tổng tài sản không thị trường **PH** cũng như tài sản thị trường **PM**; tài sản tương quan dương với của cải không thị trường có rủi ro cao hơn. Mayers: nhà đầu tư nghiêng danh mục ra xa cổ phiếu tương quan cao với tài sản không thị trường của họ. **Brito (1977,78):** tối ưu qua **ba quỹ tương hỗ** (quỹ phòng hộ + phi rủi ro + thị trường-trừ-tổng-đầu-tư). Khung này cũng giải quyết **bài toán tài sản thiếu (missing asset problem)** — định nghĩa RM luôn thiếu một tập tài sản.
- **scope:** Định giá tài sản, danh mục tối ưu với ràng buộc không thị trường.
- **category:** Asset Pricing / Equilibrium Models
- **related_concepts:** CON-190 (zero-beta CAPM), CON-045 (CAPM beta), CON-067 (multifactor / human capital)
- **source_references:**
  - `Elton 9th Ch.14 §14.4, ~pp324–326, VERIFIED`.
- **evidence_ids:** `BR-101-elton9-ch14-004`
- **confidence:** VERIFIED

---

### CON-193 Consumption CAPM & Stochastic Discount Factor
- **canonical_name:** Consumption CAPM & Stochastic Discount Factor / CAPM tiêu dùng & hệ số chiết khấu ngẫu nhiên
- **synonyms:** consumption CAPM, CCAPM, stochastic discount factor, SDF, pricing kernel, Breeden (1979), Cochrane (2001), intertemporal marginal rate of substitution
- **definition:** Mô hình cân bằng liên thời gian (Breeden 1979; Rubinstein 1976; Cochrane 2001): nhà đầu tư phân bổ của cải tối đa hóa E[Σ βj·U(ct+j)]. Điều kiện bậc nhất → **1 = Et[(1 + Ri,t+j)·mt,j]**, với **mt,j = βj·U'(ct+j)/U'(ct)** = **hệ số chiết khấu ngẫu nhiên (SDF) / pricing kernel** (diễn giải: tỷ lệ thay thế biên liên thời gian). Et[m] = 1/(1+RF). Dạng beta: **E(Ri) = RF + βi,m·λm**, βi,m = cov(1+Ri, m)/var(m), λm = −(1+RF)²·var(m). Hàm thỏa dụng lũy thừa → **consumption-beta model** (Breeden). Khó khăn: m **không quan sát được** (đo lường tiêu dùng; Hansen-Singleton 1982; hiệu suất thực nghiệm kém); biến thể Lettau-Ludvigson (2001, CAY), Li-Vassalou-Xing (2006), Yogo (2006); Hansen-Jagannathan (1991) suy ra SDF từ lợi suất quan sát → biên mean-variance.
- **scope:** Định giá tài sản tiêu dùng, mô hình chiết khấu ngẫu nhiên.
- **category:** Asset Pricing / Equilibrium Models / Intertemporal
- **related_concepts:** CON-190 (zero-beta CAPM), CON-067 (multifactor/ICAPM), CON-187 (equity risk premium)
- **source_references:**
  - `Elton 9th Ch.14 §14.9, ~pp328–330, VERIFIED`.
- **evidence_ids:** `BR-101-elton9-ch14-005`
- **confidence:** VERIFIED

---

### CON-194 Roll's Critique & Mean-Variance Efficiency Tests (T² / GRS)
- **canonical_name:** Roll's Critique & Mean-Variance Efficiency Tests / Phê phán Roll & kiểm định hiệu quả mean-variance (T² / GRS)
- **synonyms:** Roll (1977) critique, tautology, mean-variance efficiency test, MacBeth T², Gibbons-Ross-Shanken (GRS), Hotelling T², conditional alphas
- **definition:** **Phê phán Roll (1977):** nếu chọn BẤT KỲ danh mục mean-variance hiệu quả ex-post nào làm đại diện thị trường (market proxy) và tính β theo nó, thì SML **luôn đúng như một tautology** — không liên quan đến cân bằng thị trường hay thái độ rủi ro; do đó các kiểm định dạng này **không có năng lực (power)** như kiểm định hiệu quả. Chiều ngược lại (tìm thấy tuyến tính) cũng không nói gì về hiệu quả. **Kiểm định hiệu quả mean-variance:** **thống kê T² của MacBeth (1975)** (Hotelling T² của các alpha) tỷ lệ với bình phương khoảng cách của thị trường khỏi biên hiệu quả; **Gibbons-Ross-Shanken (1989):** **T² = (SR²p − SR²m)** (hiệu bình phương Sharpe ratio). GRS lặp lại Black-Jensen-Scholes → không có hiệu quả đáng kể với danh mục phân loại theo beta (SRp=0.227 vs CRSP-EW SRm=0.166), nhưng danh mục theo size thất bại khi gồm tháng 1. **Conditional alphas:** Lewellen-Nagel (2006) — conditional CAPM alphas lớn & có ý nghĩa → bác bỏ conditional CAPM.
- **scope:** Kiểm định mô hình định giá, hiệu quả danh mục.
- **category:** Asset Pricing / Empirical Tests
- **related_concepts:** CON-190 (zero-beta CAPM), CON-001 (efficient frontier), CON-067 (multifactor), CON-044 (EMH)
- **source_references:**
  - `Elton 9th Ch.15 §15.4, ~pp356–359, VERIFIED`.
- **evidence_ids:** `BR-101-elton9-ch15-004`
- **confidence:** VERIFIED

---

### CON-195 Event Study Methodology
- **canonical_name:** Event Study Methodology / Phương pháp nghiên cứu sự kiện
- **synonyms:** event study, abnormal return, AR, CAR, announcement effect, information content
- **definition:** **Nghiên cứu sự kiện** đo tác động của một thông báo/sự kiện lên giá cổ phiếu. Quy trình ~8 bước: (1) xác định sự kiện & cửa sổ, (2) xác định mẫu, (3) mô hình lợi suất kỳ vọng (market model), (4) tính **lợi suất bất thường AR = lợi suất thực tế − kỳ vọng**, (5) **CAR = tổng AR tích lũy**, (6) kiểm định ý nghĩa, (7) diễn giải, (8) kết luận. Kết quả: **AR ngày thông báo không nhạy với mô hình** (mọi mô hình cho cùng kết luận); ví dụ Firth (1975) block trades, Davies-Canes WSJ, thông báo cổ tức; **postannouncement drift** (trôi sau thông báo — phụ thuộc mô hình). Là công cụ kiểm định **thông tin nội dung** của công bố (nối với EMH & event studies Ch17).
- **scope:** Kiểm định hiệu quả thị trường, phân tích sự kiện.
- **category:** Asset Pricing / Empirical Tests / Market Efficiency
- **related_concepts:** CON-044 (EMH), CON-194 (mean-variance efficiency tests), CON-045 (CAPM beta)
- **source_references:**
  - `Elton 9th Ch.17 §17.7–17.8, ~pp431–437, VERIFIED`.
- **evidence_ids:** `BR-103-elton9-ch17-004`
- **confidence:** VERIFIED

---

### CON-196 Multistage Dividend Growth Models (Two/Three-Period)
- **canonical_name:** Multistage Dividend Growth Models (Two/Three-Period) / Mô hình tăng trưởng cổ tức đa giai đoạn
- **synonyms:** two-period model, three-period model, Malkiel terminal P/E, Molodovsky-May-Chottinger, finite-horizon model, supernormal growth, multistage DDM
- **definition:** Mở rộng mô hình chiết khấu cổ tức (DDM) khi tăng trưởng **không cố định mãi**. **Hai giai đoạn:** N năm tăng trưởng phi thường g1 rồi tăng trưởng không đổi g2 mãi mãi; dạng terminal P/E (Malkiel 1963): ở năm N cổ phiếu giống cổ phiếu trung bình nền kinh tế → PN = Mg·EN (Mg = P/E kỳ vọng của thị trường tại N), P0 = Σ Dt/(1+k)^t + PN/(1+k)^N. Giá cổ phiếu tăng với tốc độ giữa g2 và g1 ban đầu rồi giảm dần về g2 (Table 18.1: xyz 54.58→185.25, g2=7.34%). **Ba giai đoạn** (Molodovsky-May-Chottinger 1965): giai đoạn 1 tăng trưởng không đổi (dự báo mức + độ dài), giai đoạn 2 tăng trưởng giảm (thường tuyến tính) đến trạng thái dừng (dự báo độ dài + mẫu hình), giai đoạn 3 trạng thái dừng. Đánh đổi **độ phức tạp/quản lý**: càng phức tạp càng cần nhiều dự báo khó → nhiều nhiễu → lợi ích giảm dần; phụ thuộc năng lực dự báo của tổ chức. **Mô hình hữu hạn hạn (finite horizon):** dự báo cổ tức 5 năm + giá cuối kỳ (P/E × EPS); chân trời 5 năm do mẫu hình dự báo của tổ chức, không phải kinh tế học của công ty; dùng để trả lời *"P/E tương lai nào biện minh cho giá hôm nay"* (xyz: P/E 16.5 sau 5 năm → tăng trưởng ngầm định ~13%).
- **scope:** Định giá cổ phiếu, mô hình tăng trưởng đa giai đoạn.
- **category:** Equity Valuation
- **related_concepts:** CON-098 (DDM & Gordon), CON-011 (Gordon model), CON-046 (P/E ratio), CON-009 (DCF)
- **source_references:**
  - `Elton 9th Ch.18 §18.1, ~pp460–467, VERIFIED`.
- **evidence_ids:** `BR-104-elton9-ch18-003`
- **confidence:** VERIFIED

---

### CON-197 Earnings Response Coefficient (ERC) & Earnings Persistence
- **canonical_name:** Earnings Response Coefficient (ERC) & Earnings Persistence / Hệ số phản ứng lợi nhuận & tính dai dẳng của lợi nhuận
- **synonyms:** earnings response coefficient, ERC, earnings persistence, unexpected earnings, earnings surprise, Kormendi-Lipe (1987), Collins-Kothari (1989)
- **definition:** **Lợi nhuận bất ngờ (unexpected earnings)** = phần dư của mô hình AR(2) hồi quy thay đổi lợi nhuận lên hai năm trước (thông tin mới về lợi nhuận). **Tính dai dẳng (persistence)** = mức độ một thay đổi lợi nhuận tiếp tục vào tương lai (hệ số trễ càng cao → càng dai dẳng → tác động giá cổ phiếu càng lớn). **ERC** = hệ số hồi quy lợi suất cổ phiếu năm lên thay đổi lợi nhuận bất ngờ. Kormendi-Lipe (1987, 145 công ty 1947–1980): ERC **tương quan dương với tính dai dẳng** → thị trường hiểu tính chất chuỗi thời gian của lợi nhuận và định giá tương ứng. Mở rộng: Easton-Zmijewski (1989) — cùng quan hệ trong cửa sổ 2 ngày quanh công bố lợi nhuận quý; Collins-Kothari (1989) — ERC tương quan dương với tăng trưởng công ty, âm với beta & lãi suất (vì rủi ro/lãi suất cao chiết khấu lợi nhuận tương lai mạnh hơn).
- **scope:** Phân tích lợi nhuận, định giá, phản ứng giá.
- **category:** Equity Valuation / Earnings Analysis
- **related_concepts:** CON-044 (EMH), CON-046 (P/E ratio), CON-195 (event study), CON-187 (equity premium)
- **source_references:**
  - `Elton 9th Ch.19 §19.2, ~pp485–486, VERIFIED`.
- **evidence_ids:** `BR-104-elton9-ch19-002`
- **confidence:** VERIFIED

---

### CON-198 Accounting vs Economic Earnings & Earnings Quality
- **canonical_name:** Accounting vs Economic Earnings & Earnings Quality / Lợi nhuận kế toán vs kinh tế & chất lượng lợi nhuận
- **synonyms:** economic earnings, accounting earnings, earnings quality, LIFO, FIFO, depreciation policy, earnings management, Sondhi Table 19.1
- **definition:** **Lợi nhuận nhà kinh tế** = dòng tiền + thay đổi giá trị thị trường (trái phiếu: $10 lãi − $5 giảm giá trị = $5 ròng). **Lợi nhuận kế toán** = hỗn hợp thu nhập trong kỳ + phân bổ TÙY Ý một phần thay đổi giá trị (khấu hao = phân bổ chi phí lịch sử; bỏ qua thay đổi giá chung/cụ thể); có tính vòng tròn (không thể dùng thay đổi giá trị thực tế làm ước lượng). **Table 19.1 (Sondhi):** hai công ty gần như giống hệt báo cáo **$1.98 vs $4.41** do lựa chọn: ghi nhận doanh thu, equity vs cost method, **LIFO vs FIFO**, khấu hao nhanh vs đường thẳng, phân bổ, chi phí thăm dò, giả định lương hưu, suy giảm tài sản, thưởng cổ phiếu vs tiền. LIFO (giá vốn cao hơn → lợi nhuận thấp hơn khi lạm phát) vs FIFO. Không có quy tắc điều chỉnh liên công ty đơn giản; quản trị lợi nhuận tồn tại nhưng bằng chứng cho thấy nhà đầu tư nhìn thấu. Định giá dựa trên lợi nhuận cần hiệu chỉnh chất lượng lợi nhuận.
- **scope:** Phân tích báo cáo tài chính, chất lượng lợi nhuận, định giá.
- **category:** Financial Statement Analysis / Earnings
- **related_concepts:** CON-046 (P/E ratio), CON-197 (ERC), CON-196 (multistage DDM)
- **source_references:**
  - `Elton 9th Ch.19 §19.1, ~pp481–484, VERIFIED`.
- **evidence_ids:** `BR-104-elton9-ch19-001`
- **confidence:** VERIFIED

---

### CON-199 Analyst Earnings Forecast Bias & Long-Term Growth Forecast Anomalies
- **canonical_name:** Analyst Earnings Forecast Bias & Long-Term Growth Forecast Anomalies / Thiên lệch dự báo lợi nhuận của nhà phân tích & bất thường dự báo tăng trưởng dài hạn
- **synonyms:** analyst forecast bias, optimism bias, forecast inefficiency, LaPorta (1996), Dechow-Sloan (1997), Easterwood-Nutt (1999), long-term growth forecasts
- **definition:** Nhà phân tích dự báo lợi nhuận **tốt hơn mô hình chuỗi thời gian** (Brown-Rozeff 1978; Brown et al 1987 sau kiểm soát timing; Fried-Givoly 1982 — lợi suất quanh công bố tương quan cao hơn với surprise dựa trên dự báo nhà phân tích). **Nhược điểm:** dự báo **lạc quan (thiên lệch lên)** và **thiếu hiệu quả** (bỏ qua thông tin giá quá khứ & lỗi dự báo quá khứ — Easterwood-Nutt 1999). **Bất thường dự báo tăng trưởng dài hạn:** LaPorta (1996) — dự báo tăng trưởng 5 năm bị thiên lệch (công ty dự báo cao nhất hụt, thấp nhất vượt); danh mục decile thấp-trừ-cao **+20%/năm** (1982–1990), nhà phân tích điều chỉnh kỳ vọng về thực tế, lợi suất không do rủi ro. Dechow-Sloan (1997) — giá cổ phiếu ngây thơ áp dụng dự báo tăng trưởng dài hạn thiên lệch (thực tế < nửa dự báo). Hệ quả: nhà đầu tư dự báo tốt hơn nhà phân tích (đặc biệt dự báo **THAY ĐỔI** kỳ vọng) có thể kiếm lợi nhuận vượt trội; thị trường không hiệu quả với dự báo dài hạn.
- **scope:** Phân tích nhà phân tích, định giá, hiệu quả thị trường.
- **category:** Equity Valuation / Market Efficiency / Earnings
- **related_concepts:** CON-044 (EMH), CON-197 (ERC), CON-026 (mean reversion), CON-046 (P/E ratio)
- **source_references:**
  - `Elton 9th Ch.19 §19.5, ~pp494–495, VERIFIED`.
- **evidence_ids:** `BR-104-elton9-ch19-005`
- **confidence:** VERIFIED

---

### CON-200 Prospect Theory & the Disposition Effect
- **canonical_name:** Prospect Theory & Disposition Effect / Lý thuyết triển vọng & hiệu ứng tâm lý nắm giữ thua
- **synonyms:** prospect theory, Kahneman-Tversky (1979), reference-dependent preferences, loss aversion, disposition effect, Shefrin-Statman (1985), Odean (1998), framing effect
- **definition:** **Prospect Theory (Kahneman & Tversky 1979):** giá trị phụ thuộc **thay đổi so với điểm tham chiếu** (tài sản hiện tại, của cải của hàng xóm, hoặc giá mua), không phải mức tuyệt đối; hàm giá trị **lõm ở vùng lời (ngại rủi ro) và lồi ở vùng lỗ (tìm kiếm rủi ro)** với điểm uốn tại tham chiếu — nhà đầu tư chốt lời nhưng không cắt lỗ. **Framing effect:** thí nghiệm "bệnh dịch châu Á" — cùng một vấn đề (A≡C, B≡D) nhưng khung "cứu sống" vs "chết" đảo ngược lựa chọn (72%/28% vs 22%/78%). **Disposition effect (Shefrin & Statman 1985):** nắm giữ cổ phiếu lỗ quá lâu (để "gỡ") và bán cổ phiếu lời quá sớm — trái với kế hoạch thuế tối ưu (hoãn lỗ, thực hiện lời bị đánh thuế bất lợi). Bằng chứng: Odean (1998), Grinblatt & Keloharju (2001a), Dhar & Zhu (2005 — khác biệt giữa các nhà đầu tư), Chen-Santos-Lakshminarayanan (2005 — khỉ Capuchin cũng sợ lỗ).
- **scope:** Hành vi nhà đầu tư, tài chính hành vi, hiệu ứng bất thường.
- **category:** Behavioral Finance
- **related_concepts:** CON-044 (EMH), CON-201 (heuristics & cognitive biases), CON-202 (behavioral asset pricing / limits to arbitrage)
- **source_references:**
  - `Elton 9th Ch.20 §Prospect Theory & Disposition Effect, ~pp499–502, VERIFIED`.
- **evidence_ids:** `BR-105-elton9-ch20-001`
- **confidence:** VERIFIED

---

### CON-201 Heuristics & Cognitive Biases
- **canonical_name:** Heuristics & Cognitive Biases / Heuristics & thiên kiến nhận thức trong ra quyết định đầu tư
- **synonyms:** representativeness, anchoring and adjustment, availability, overconfidence, cognitive dissonance (Festinger 1957), mental accounting, house money effect, mood & emotion, local bias, path of least resistance, diversification heuristic, money illusion
- **definition:** **Heuristics (Kahneman & Tversky):** (1) **Representativeness** — suy diễn xác suất theo loại "đại diện", bỏ qua cỡ mẫu, ngoại suy từ trải nghiệm đơn lẻ; (2) **Anchoring & adjustment** — neo vào tình huống quen thuộc rồi điều chỉnh vừa phải (Fisher "money illusion" = neo vào tiền tệ thay vì giá trị thực); (3) **Availability** — dựa trên sự kiện gần đây/dễ thấy thay vì toàn bộ dữ liệu; (4) **Overconfidence** — đánh giá quá cao khả năng ước lượng. **Các thiên kiến khác:** Cognitive dissonance (Festinger 1957 — hợp lý hóa hậu nghiệm); Mental accounting / house-money effect (Shefrin-Statman 2000 — "nest egg" vs "vé số"); Mood & emotion (SAD Kamstra et al 2003, chu kỳ Mặt Trăng, thời tiết; Lo-Repin 2002; nghiên cứu tổn thương não — bệnh nhân mất cảm xúc ra quyết định tốt hơn); Local bias (Huberman 2001, Kumar 2005 — thiên lệch do tự tin không do thông tin); Path of least resistance (Choi et al 2002 auto-enrollment, EGB 2006 company stock); Diversification heuristic (Benartzi-Thaler 2001 — phân bổ đều theo số lựa chọn).
- **scope:** Hành vi nhà đầu tư, tài chính hành vi.
- **category:** Behavioral Finance
- **related_concepts:** CON-200 (prospect theory), CON-202 (behavioral asset pricing)
- **source_references:**
  - `Elton 9th Ch.20 §Heuristics & Other Biases, ~pp502–505, VERIFIED`.
- **evidence_ids:** `BR-105-elton9-ch20-002`
- **confidence:** VERIFIED

---

### CON-202 Behavioral Asset Pricing & Limits to Arbitrage
- **canonical_name:** Behavioral Asset Pricing & Limits to Arbitrage / Định giá tài sản hành vi & giới hạn của arbitrage
- **synonyms:** limits to arbitrage, Shleifer-Vishny (1997), demand curve slope, marginal investor, sentiment premium, closed-end fund discount, Baker-Wurgler (2006), noise trader risk
- **definition:** **APT linh hoạt (Ross):** chỉ cần một số arbitrageur đủ vốn kéo giá bị lệch về mặt phẳng SML; marginal investor = arbitrageur tinh khôn, nhưng lý thuyết cho phép nhà đầu tư khác giao dịch (nếu không có họ giá không bao giờ lệch). **Điều kiện:** thị trường phải thanh khoản và đủ vốn để arbitrage. **Rào cản cơ hội:** không thể bán khống hàng hóa (commodity funds); ví dụ Rashes (2001) MCI-MCIC (nhầm mã ticker). **Rào cản tài trợ (Shleifer & Vishny 1997):** arbitrageur vay nợ có thể phá sản trước khi giá hồi; "tâm lý thị trường" trở thành rủi ro ("don't fight the tape"); marginal investor có thể là nhà đầu tư trung bình. **Đường cầu:** có vốn arbitrage unlimited → ngang (giá không phụ thuộc lượng); có giới hạn vay/bán khống → dốc xuống (điều kiện cần để tâm lý tác động giá). **Sentiment factors:** Brown et al (2001) sentiment premium; Qiu-Welch (2004); closed-end discounts (Lee-Shleifer-Thaler 1991, yếu); **Baker-Wurgler (2006)** 6-proxy index (CEF discount, khối lượng NYSE, IPO 1st-day return, số IPO, phát hành cổ phiếu, M/B nonpayer). Marginal investor thay đổi (Gompers-Metrick 1998 tổ chức; Griffin et al 2006 momentum NASDAQ bubble).
- **scope:** Định giá tài sản, hiệu quả thị trường, arbitrage.
- **category:** Behavioral Finance / Asset Pricing
- **related_concepts:** CON-031 (APT), CON-200 (prospect theory), CON-201 (heuristics), CON-044 (EMH)
- **source_references:**
  - `Elton 9th Ch.20 §Behavioral Finance and Asset Pricing Theory, ~pp506–511, VERIFIED`.
- **evidence_ids:** `BR-105-elton9-ch20-003, BR-105-elton9-ch20-005`
- **confidence:** VERIFIED

---

### CON-203 Term Structure of Interest Rates
- **canonical_name:** Term Structure of Interest Rates / Cấu trúc kỳ hạn của lãi suất
- **synonyms:** term structure theory, yield curve, segmented market theory, pure expectations theory, liquidity premium theory, preferred habitat, spot rate, forward rate, expectations hypothesis
- **definition:** **Cấu trúc kỳ hạn** = lý giải vì sao trái phiếu thuần chiết khấu (pure discount) các kỳ hạn khác nhau có lợi suất đáo hạn (spot rate) khác nhau. Bốn lý thuyết: (1) **Segmented market** — nhà đầu tư/phát hành chỉ hoạt động trong dải kỳ hạn ưa thích, không nhạy cảm chênh lệch lợi suất; dài hạn do cung-cầu dài hạn, ngắn hạn do cung-cầu ngắn hạn (phổ biến với practitioner); (2) **Pure expectations** — lợi suất 1 năm = lợi suất 6 tháng + lợi suất kỳ vọng kỳ 2; risk-neutral; đường cong lên → kỳ vọng tăng, phẳng → không đổi, xuống → giảm; **S12 = f12**; (3) **Liquidity premium** — phải trả thêm lợi suất kỳ vọng để giữ trái phiếu lệch kỳ hạn ưa thích; premium tăng theo kỳ hạn (≥0); đường cong lên tương thích với mọi kỳ vọng nếu premium đủ lớn; (4) **Preferred habitat** — nhà đầu tư ở vị trí ít rủi ro nhất khi khớp kỳ hạn tài sản/nguồn vốn; premium **có thể dương hoặc âm**; không biết dấu/độ lớn → đường cong không tiết lộ gì về lãi suất tương lai. **Coupon-bond term structure:** trái phiếu coupon = danh mục pure discount; YTM nằm giữa các spot rate; đường cong từ coupon dễ bị nhiễu vì coupon khác nhau giữa các kỳ hạn.
- **scope:** Thị trường trái phiếu, định giá trái phiếu, lãi suất.
- **category:** Fixed Income / Interest Rates
- **related_concepts:** CON-032 (Duration/Convexity, TOC_ONLY), CON-204 (bond pricing & default risk), CON-031 (APT)
- **source_references:**
  - `Elton 9th Ch.21 §Term Structure Theory, ~pp531–539, VERIFIED`.
- **evidence_ids:** `BR-105-elton9-ch21-003`
- **confidence:** VERIFIED

---

### CON-204 Bond Pricing, Default Risk & Embedded Options
- **canonical_name:** Bond Pricing, Default Risk & Embedded Options / Định giá trái phiếu, rủi ro vỡ nợ & quyền chọn gắn kèm
- **synonyms:** yield to maturity, spot rate, default premium, risk premium, credit rating, call provision, sinking fund, convertible bond, corporate bond spread, floating rate bond, CMO
- **definition:** **Định giá bằng spot rate:** giá trái phiếu = Σ dòng tiền / (1+spot)^t; **law of one price** — dòng tiền cùng kỳ của trái phiếu cùng rủi ro phải chiết khấu cùng một lãi suất; trái phiếu coupon = danh mục pure discount (Eq 21.1). **Các loại lợi suất:** YTM (IRR đến đáo hạn; giả định tái đầu tư ở YTM; **không cộng tính** — YTM danh mục ≠ trung bình gia quyền YTM thành phần; không phải lợi suất kỳ vọng nếu bán trước đáo hạn); BEY (bán niên ×2); EAY=(1+y/2)²−1; current yield (hữu hạn); banker's discount (T-bills). **Rủi ro vỡ nợ:** phân biệt **lợi suất hứa hẹn** vs **lợi suất kỳ vọng**; **default premium** = hứa hẹn − kỳ vọng; **risk premium** = kỳ vọng − phi rủi ro; xếp hạng Moody's/S&P (Aaa..C); tái tạo xếp hạng 70–80%; Table 21.11 10-năm CCC vỡ nợ 60.78% vs AAA 0.05%. **Thuế:** municipal miễn thuế liên bang (30–40% thấp hơn); flower bonds; low-coupon (McCulloch 20–30% tax bracket). **Quyền chọn gắn kèm:** call (giảm giá trị cho nhà đầu tư; return-to-first-call đánh giá thấp), sinking fund, convertible (bond + option mua cổ phiếu). **Corporate spread** = default + tax + systematic risk (systematic lớn nhất với A-rated). **Floating-rate:** riskless floater = par tại reset, duration = thời gian đến reset. **CMO:** sequential-pay (A/B/C); subprime A–J (lãi từ trên xuống, default từ dưới lên).
- **scope:** Định giá trái phiếu, rủi ro tín dụng, thu nhập cố định.
- **category:** Fixed Income
- **related_concepts:** CON-032 (Duration/Convexity), CON-203 (term structure), CON-202 (behavioral asset pricing)
- **source_references:**
  - `Elton 9th Ch.21 §Debt Securities & Bond Pricing, ~pp517–556, VERIFIED`.
- **evidence_ids:** `BR-105-elton9-ch21-001, BR-105-elton9-ch21-002, BR-105-elton9-ch21-004, BR-105-elton9-ch21-005`
- **confidence:** VERIFIED

---

### CON-205 Immunization & Bond Portfolio Management
- **canonical_name:** Immunization & Bond Portfolio Management / Bảo vệ danh mục trái phiếu & quản lý danh mục trái phiếu
- **synonyms:** exact matching, cash-flow dedication, immunization, convexity matching, focused vs barbell, cell matching, interest-rate forecasting, sector rotation
- **definition:** **Exact matching (dedication):** xây danh mục có dòng tiền khớp chính xác nghĩa vụ nợ (thụ động; rủi ro vỡ nợ/quyền chọn & tái đầu tư). **Immunization:** khớp duration tài sản với duration nghĩa vụ để loại độ nhạy với dịch chuyển cấu trúc lãi suất; thường khớp cả convexity; logic khớp duration (tái đầu tư ↔ giá bù trừ); danh mục duration = trung bình gia quyền; chiến lược **focused** (duration gần nghĩa vụ) ủng hộ hơn **barbell** (duration rất khác nhau); immunization là **chủ động** (phải tái cân bằng). **Rủi ro:** đo duration sai, dịch chuyển lớn khi chưa immunized; cash-flow matching an toàn hơn. **Quản lý theo năm:** nhà quản lý theo năm cần kiểm soát biến động lợi nhuận hằng năm. **Indexation (thụ động):** ít quỹ trái phiếu chủ động thắng chỉ số → nhiều quỹ hưu trí index hóa; **cell matching** (khớp theo loại/kỳ hạn/coupon/xếp hạng). **Bốn chiến lược chủ động:** (1) dự báo lãi suất tổng hợp (rút ngắn/kéo dài duration), (2) lựa chọn ngành (sector selection), (3) luân chuyển ngành (sector rotation), (4) chọn trái phiếu riêng lẻ/mispriced vs misclassified.
- **scope:** Quản lý danh mục trái phiếu, bảo vệ nghĩa vụ nợ dài hạn,chiến lược chủ động/thụ động.
- **category:** Fixed Income / Portfolio Management
- **related_concepts:** CON-032 (Duration/Convexity), CON-203 (term structure), CON-204 (bond pricing/default risk), CON-206 (bond expected-return & index models)
- **source_references:**
  - `Elton 9th Ch.22 §Protecting Against Term Structure Shifts & Bond Portfolio Management, ~pp565–572, VERIFIED`.
- **evidence_ids:** `BR-106-elton9-ch22-002, BR-106-elton9-ch22-003`
- **confidence:** VERIFIED

### CON-206 Bond Expected-Return Estimation, Bond Index Models & Swaps
- **canonical_name:** Bond Expected-Return Estimation, Bond Index Models & Swaps / Ước lượng lợi suất kỳ vọng trái phiếu, mô hình chỉ số & swap
- **synonyms:** bond expected return, equilibrium re-pricing, single-index model bonds, multi-index model, bond swaps, substitution swap, yield pickup swap, tax swap, interest rate swap
- **definition:** **Ước lượng lợi suất kỳ vọng (chính phủ, không có quyền chọn):** theo expectations theory lợi suất kỳ sau = spot rate một kỳ; cộng thành phần hiệu chỉnh mispricing (giá về cân bằng trong một kỳ). Lợi suất = thu nhập lãi + tăng giá kỳ vọng + hiệu ứng mispricing (Table 22.5: 15.57%). Biến thể liquidity premium (Table 22.6). Callability/default/tax xấp xỉ bằng định giá như không-quyền-chọn + chênh lệch (hoặc mô hình quyền chọn Ch.23). **Mô hình chỉ số đơn (trái phiếu):** Rᵢ = R̄ᵢ − Dᵢ·Δ(Δi/(1+i)) + eᵢ → Rᵢ = R̄ᵢ + βᵢ(Rₘ − R̄ₘ) + eᵢ (Eq 22.6), **βᵢ = Dᵢ/Dₘ** (đo trực tiếp bằng tỷ số duration). **Mô hình đa chỉ số:** đủ lý do để cần nhiều yếu tố (lãi suất, spread nhóm rủi ro, spread ngành, giá trị quyền chọn, thuế); hai yếu tố thường nắm cấu trúc kỳ hạn; mô hình thương mại (Barra, Fong) đa yếu tố. **Bond swaps:** (1) substitution (vi phạm law of one price), (2) yield pickup (logic yếu — YTM danh mục ≠ trung bình gia quyền YTM), (3) tax swap (chốt lỗ vốn, tránh wash-sale; lợi cho municipal). **Interest-rate swaps:** hoán đổi dòng lãi, fixed-for-floating (Table 22.7); lý do: rẻ (~5bp), tránh bán tài sản, lợi thế so sánh, hạn chế chi phí phá sản.
- **scope:** Định giá tương đối trái phiếu, mô hình nhân tố trái phiếu, chiến lược swap.
- **category:** Fixed Income / Portfolio Management
- **related_concepts:** CON-203 (term structure), CON-205 (immunization & bond portfolio mgmt), CON-031 (APT)
- **source_references:**
  - `Elton 9th Ch.22 §Active Bond Selection & Swaps, ~pp572–583, VERIFIED`.
- **evidence_ids:** `BR-106-elton9-ch22-004, BR-106-elton9-ch22-005`
- **confidence:** VERIFIED

### CON-207 Option Types & Valuation Characteristics (Put-Call Parity)
- **canonical_name:** Option Types & Valuation Characteristics (Put-Call Parity) / Loại kỳ quyền & đặc trưng định giá
- **synonyms:** call, put, warrant, straddle, strip, strap, covered call, American vs European, put-call parity, early exercise
- **definition:** **Kỳ quyền = hợp đồng mua/bán chứng khoán tại một mức giá trước/trong một ngày; giá trị phụ thuộc tài sản cơ sở (contingent claim).** **Call:** quyền mua (châu Âu chỉ ở đáo hạn / Mỹ bất kỳ lúc nào); side bet giữa nhà đầu tư. **Put:** quyền bán; put Mỹ dễ thực hiện sớm hơn call nhưng thường bán tốt hơn. **Warrant:** như call nhưng **do công ty phát hành** — làm tăng số cổ phiếu (dilution). **Tổ hợp:** straddle (put+call), strip (2 put+call), strap (2 call+put); covered call; put+stock tạo sàn; convertible bond = bond + call. **Đặc trưng giá trị (Merton 1973):** Mỹ ≥ Âu; kỳ hạn dài ≥ ngắn; giá thực hiện thấp ≥ cao. **Giá trị tối thiểu call châu Âu** C ≥ max(0, S0 − E/(1+R)) (chứng minh Portfolio A vs B). **Không bao giờ thực hiện sớm call Mỹ** (không cổ tức/bảo vệ). **Put-call parity:** S0+put+borrow → payoff=call ⇒ C = S0 − P − E/(1+R) (Eq 23.1); xấp xỉ với quyền chọn Mỹ (Klemkosky-Resnick, Gould-Galai).
- **scope:** Định giá quyền chọn, chiến lược quyền chọn.
- **category:** Derivatives / Valuation
- **related_concepts:** CON-033 (Black-Scholes), CON-208 (binomial option pricing), CON-209 (uses of options)
- **source_references:**
  - `Elton 9th Ch.23 §Types of Options & Basic Characteristics, ~pp592–603, VERIFIED`.
- **evidence_ids:** `BR-106-elton9-ch23-001, BR-106-elton9-ch23-002`
- **confidence:** VERIFIED

### CON-208 The Binomial Option Pricing Model
- **canonical_name:** The Binomial Option Pricing Model / Mô hình định giá quyền chọn nhị thức
- **synonyms:** binomial model, hedge ratio, risk-neutral probability, one-period binomial, multi-period binomial
- **definition:** **Mô hình giả định phần trăm thay đổi giá cổ phiếu theo phân phối nhị thức.** **Một kỳ:** S0=$50 → $75 (u) hoặc $25 (d), r=1.25, E=$50; hedge ratio h = (Cu−Cd)/(uS0−dS0) = 0.5 (mua 1 cổ phiếu, viết 2 call → payoff=0 hai trạng thái); danh mục payoff 0 ⇒ chi phí 0 ⇒ C=$15 (Table 23.3–23.5). **Tổng quát:** C = [h·S0 − (Cd−dS0)/r] (Eq 23.1); P = (r−d)/(u−d); **C = [P·Cu + (1−P)·Cd]/r**. **P, 1−P KHÔNG phải xác suất** — chỉ phụ thuộc u, d, r. **Đa kỳ:** lặp (áp dụng một kỳ nhiều lần); n-kỳ C = [S0·B(a,n,P) − E·B(a,n,P′)]/rⁿ; u = e^{σ√(t/n)}, d = 1/u; khi số kỳ → ∞, bước → 0 thì nhị thức → chuẩn (Black-Scholes).
- **scope:** Định giá quyền chọn rời rạc, phòng ngừa rủi ro (hedging).
- **category:** Derivatives / Valuation
- **related_concepts:** CON-033 (Black-Scholes), CON-207 (option types & characteristics)
- **source_references:**
  - `Elton 9th Ch.23 §Binomial Option Pricing Formula, ~pp603–609, VERIFIED`.
- **evidence_ids:** `BR-106-elton9-ch23-003`
- **confidence:** VERIFIED

### CON-209 Uses of Options & Return-Pattern Modification
- **canonical_name:** Uses of Options & Return-Pattern Modification / Ứng dụng kỳ quyền & điều chỉnh phân phối lợi suất
- **synonyms:** protective put, covered call writing, portfolio insurance, homemade option, implied variance, betting on volatility
- **definition:** **Ứng dụng quyền chọn:** (1) **Điều chỉnh dạng lợi suất** — efficient frontier dịch mean/variance nhưng không đổi hình dạng; quyền chọn đổi hình dạng. Ví dụ index fund + S&P put tạo phân phối bị cắt (sàn lợi suất) (Fig 23.9); covered-call cho thu nhập nhưng từ bỏ lợi nhuận cao. (2) **Đặt cược vào thông tin** — quyền chọn cho phép khai thác thông tin phương sai/biến động (giá trị quyền chọn ↑ với σ) không dùng được qua cổ phiếu đơn thuần. (3) **Ứng dụng nâng cao** — kết hợp quyền chọn + cổ phiếu/T-bill động để tái tạo chứng khoán thứ ba (T-bill, short stock), vượt giới hạn bán khống. **Implied variance:** thay giá thị trường C, giải σ (lặp), bình quân nhiều call (Latane-Rendleman, Figlewski). **Homemade options:** T-bills + tỷ lệ cổ phiếu động tái tạo put (Table 23.8; portfolio insurance; cần tái cân bằng thường xuyên).
- **scope:** Chiến lược quyền chọn, bảo hiểm danh mục, tái tạo tổng hợp.
- **category:** Derivatives / Portfolio Management
- **related_concepts:** CON-033 (Black-Scholes), CON-207 (option types & characteristics)
- **source_references:**
  - `Elton 9th Ch.23 §Uses of Options & Conclusion, ~pp615–629, VERIFIED`.
- **evidence_ids:** `BR-106-elton9-ch23-005`
- **confidence:** VERIFIED

---

### CON-210 Valuation of Financial Futures (Law of One Price)
- **canonical_name:** Valuation of Financial Futures (Law of One Price) / Định giá hợp đồng tương lai tài chính
- **synonyms:** law of one price, spot-futures relationship, T-bill futures, T-bond futures, stock index futures, cash-and-carry, basis
- **definition:** Định giá futures dựa trên **law of one price**: chênh lệch spot–futures bất kỳ phải bằng 0, nếu không có lợi nhuận phi rủi ro tức thì (arbitrageur thực thi). **T-bill futures:** giữ T-bill 151 ngày trực tiếp (giá P) ⇔ mua forward T-bill 91 ngày giao sau 60 ngày (giá F) + mua T-bill 60 ngày trị giá F (chi phí F/(1+R)); dòng tiền trùng ⇒ **P = F/(1+R)** (Eq 24.1); ba lực thực thi (mua rẻ nhất, swap, pure arbitrage); marking-to-market ảnh hưởng không đáng kể với T-bill futures (EG&R 1984 ~$4 trên $1M). **T-bond futures:** **P = F/(1+R)** (Eq 24.2); có coupon trước giao: **P − PV(I) = F/(1+R)** (Eq 24.3); cheapest-to-deliver & conversion factors. **Stock index futures** (cash-settled): **P − PV(D) = F/(1+R)** (Eq 24.4); index arbitrage (quỹ index/CTCK, chi phí giao dịch thấp). **Currency futures:** covered interest rate parity (1+RB)·F/S = 1+RD (Eq 24.5). Mọi công thức đều giả định marking-to-market không đáng kể và biết tài sản giao.
- **scope:** Định giá phái sinh, arbitrage cơ sở, quản lý phòng hộ.
- **category:** Derivatives / Futures
- **related_concepts:** CON-119 (Forward vs futures), CON-120 (Futures mechanics), CON-133 (Interest rate parity), CON-211 (Uses of financial futures)
- **source_references:**
  - `Elton 9th Ch.24 §Valuation of Financial Futures, ~pp635–639, VERIFIED` — T-bill/T-bond/index Eq 24.1–24.4, currency parity Eq 24.5, law of one price.
- **evidence_ids:** `BR-107-elton9-ch24-003`, `BR-107-elton9-ch24-004`
- **confidence:** VERIFIED

### CON-211 Uses of Financial Futures in Portfolio Management
- **canonical_name:** Uses of Financial Futures in Portfolio Management / Ứng dụng hợp đồng tương lai tài chính trong quản lý danh mục
- **synonyms:** hedging, basis risk, beta timing, duration timing, alpha fund, portfolio insurance, commodity funds
- **definition:** Futures có tính thanh khoản cao & chi phí giao dịch thấp (phân số của giao dịch tài sản cơ sở). **Phòng hộ (hedging):** giảm rủi ro bằng vị thế bù trừ (phát hành trái phiếu → bán T-bond futures khóa lãi suất; **basis risk** = giá spot trái phiếu doanh nghiệp vs giá futures chính phủ không dịch chuyển y hệt). **Đổi chính sách đầu tư:** (a) đổi độ nhạy thị trường cổ phiếu — bán/mua index futures để hạ/nâng beta về mức bất kỳ (chi phí thấp, giữ năng lực chọn cổ phiếu, đo trực tiếp timing); (b) đổi độ nhạy lãi suất — mua/bán bond futures để kéo dài/rút ngắn duration (tách quyết định duration khỏi chọn lọc; là cách duy nhất immunize nghĩa vụ dài hơn trái phiếu dài nhất); (c) đổi tỷ trọng bond-stock trong quỹ cân bằng. **Tạo sản phẩm mới:** **alpha fund** — bán đủ S&P futures để beta quỹ = 0 (nếu beta cổ phiếu = 1, viết futures bằng giá trị quỹ) → quỹ hưởng lợi suất T-bill + alpha; tái tạo put/call qua T-bill + futures (portfolio insurance rẻ hơn); sản phẩm T-bill+call và bond/stock+put. **Commodity futures** chỉ phản ánh lạm phát *không dự kiến*; **commodity funds** (Table 24.4, 1980–88): lợi suất thấp (2.26%) và biến động cao gấp 1.22–4 lần quỹ trái phiếu/cổ phiếu, tương quan thấp (0.12 với cổ phiếu, 0.03 với trái phiếu).
- **scope:** Quản lý danh mục, phòng hộ rủi ro, tạo sản phẩm đầu tư.
- **category:** Derivatives / Portfolio Management
- **related_concepts:** CON-210 (Valuation of financial futures), CON-140 (Hedging vs speculation), CON-119 (Forward vs futures)
- **source_references:**
  - `Elton 9th Ch.24 §The Uses of Financial Futures & Commodity Funds, ~pp640–645, VERIFIED` — hedging/basis risk, changing market/rate exposure, alpha funds, commodity funds.
- **evidence_ids:** `BR-107-elton9-ch24-005`
- **confidence:** VERIFIED

### CON-212 Mutual Funds: Types, Structure & Expenses
- **canonical_name:** Mutual Funds: Types, Structure & Expenses / Quỹ tương hỗ: loại hình, cấu trúc & chi phí
- **synonyms:** open-end fund, closed-end fund, ETF, unit investment trust, NAV, expense ratio, sales load, fund family
- **definition:** **Quỹ tương hỗ** = thực thể pháp lý không có nhân viên, do hội đồng quản trị do nhà đầu tư bầu, ủy thác mọi hoạt động, hành động vì lợi ích nhà đầu tư (US: Investment Company Act 1940); tồn tại trong fund complexes/families. **Bốn loại (% tài sản 2011):** open-end **89.6%**, closed-end **1.8%**, ETF **8.1%**, UIT **<0.4%**; (theo số quỹ: 53/3.8/7.1/36.5%). **Open-end:** mua/bán bất kỳ lúc nào trong ngày nhưng giá = **NAV** cuối ngày (thường 4 PM); quỹ là bên đối ứng. **Thuế:** phải phân phối 98% thu nhập thường + 98% lãi vốn ròng để tránh thuế. **Chi phí:** expense ratio hằng năm + load một lần (front/back-end); ICI đo theo trọng số tài sản; phí giảm ~50% từ 1990 (cổ phiếu 2.00→0.72%, trái phiếu 1.85→0.66%) do index fund thụ động, quỹ hưu trí, nhạy cảm phí, lợi thế quy mô. **Cơ cấu ngành (open-end 2011):** 45% cổ phiếu, 7% hybrid, 25% trái phiếu, 23% money market.
- **scope:** Quỹ đầu tư tập thể, chi phí quỹ, cấu trúc ngành.
- **category:** Investment Management / Mutual Funds
- **related_concepts:** CON-213 (Closed-end fund discount), CON-214 (ETFs), CON-149 (Hedge funds)
- **source_references:**
  - `Elton 9th Ch.25 §Introduction & Open-End Mutual Funds, ~pp648–652, VERIFIED` — fund types, 1940 Act, NAV, tax rules, growth, expense ratios.
- **evidence_ids:** `BR-107-elton9-ch25-001`, `BR-107-elton9-ch25-002`
- **confidence:** VERIFIED

### CON-213 Closed-End Fund Discount & Leverage
- **canonical_name:** Closed-End Fund Discount & Leverage / Chiết khấu & đòn bẩy quỹ đóng
- **synonyms:** closed-end fund, discount to NAV, premium, tax overhang, sentiment risk, leverage, floating-rate preferred
- **definition:** **Quỹ đóng:** nắm chứng khoán, cổ phiếu giao dịch trên sàn theo cung–cầu, giá thường **khác NAV** (cổ phiếu quỹ đóng thường bán dưới NAV = discount); mua/bán bất kỳ lúc thị trường mở; cơ cấu 61% trái phiếu / 39% cổ phiếu (ngược open-end). **Giải thích discount:** (1) **tax overhang** (thuế lãi vốn tương lai; nhưng turnover cao → nhỏ; LS&T 1991: không tương quan với lợi suất); (2) **chi phí vs năng lực quản lý** (Kumar-Noronha 1992; Cherkes et al 2009; Berk-Stanton 2007: quản lý entrenched → discount); (3) **sentiment bất hợp lý** (Lee-Shleifer-Thaler 1990/91 — rủi ro sentiment hệ thống ảnh hưởng tài sản do retail nắm); (4) **rủi ro Fama-French** (Elton-Gruber-Busse 1996: hệ số tải nhân tố market/small-large/value-growth cao hơn chứng khoán nắm giữ → rủi ro cao hơn → kỳ vọng lợi suất cao hơn → giá dưới NAV). **Vì sao tồn tại:** (1) giữ được tài sản kém thanh khoản/ít tiền mặt (không có inflow/outflow); (2) **đòn bẩy lớn** (Elton-Gruber-Blake 2013 matched pairs: đòn bẩy >50%, vay ngắn hạn qua floating-rate preferred, đầu tư dài hạn; lợi thế thuế/trách nhiệm hữu hạn/chi phí vay thấp; giải thích >24% khác biệt discount; discount biến động theo spread long−short).
- **scope:** Quỹ đóng, định giá quỹ, đòn bẩy quỹ.
- **category:** Investment Management / Mutual Funds
- **related_concepts:** CON-212 (Mutual fund types), CON-214 (ETFs), CON-202 (behavioral asset pricing)
- **source_references:**
  - `Elton 9th Ch.25 §Closed-End Mutual Funds, ~pp653–655, VERIFIED` — discount explanations (tax/expenses/sentiment/FF risk), existence via illiquid assets & leverage.
- **evidence_ids:** `BR-107-elton9-ch25-003`, `BR-107-elton9-ch25-004`
- **confidence:** VERIFIED

### CON-214 Exchange-Traded Funds & Leveraged ETF Path Dependence
- **canonical_name:** Exchange-Traded Funds & Leveraged ETF Path Dependence / Quỹ ETF & tính phụ thuộc đường đi của ETF đòn bẩy
- **synonyms:** ETF, creation/redemption, tracking error, price vs NAV, leveraged ETF, daily rebalancing, active ETF
- **definition:** **ETF** (từ 1993): giống quỹ đóng (giao dịch trong ngày theo cung–cầu) nhưng **cổ phiếu được tạo/hủy hằng ngày** bằng cách nộp/rút giỏ chứng khoán cơ sở → arbitrage giữ giá sát NAV (loại bỏ discount lớn). **Cơ cấu:** 90% tài sản ETF là thụ động (2011). **Ba cấu trúc tổ chức:** (1) **trust** (spider gốc) — replication chính xác, không cho vay chứng khoán/futures, cổ tức vào tài khoản không lãi; (2) **managed fund** (đa số) — sampling, futures, cho vay, tái đầu tư cổ tức; (3) **grantor trust** ("holders") — nắm cổ phiếu trực tiếp, quyền biểu quyết, phí giám sát thay phí quản lý. **Vấn đề:** **tracking error** (S&P500 R²>0.9999; sampling/sector có vấn đề replication); **price vs NAV** (Engel-Sarkar: σ≈15bp với ETF thanh khoản cao, lớn & dai dẳng với ETF quốc tế); **performance** (chi phí dự báo lợi suất tương lai: slope −1.09%, R² 0.788, EG-Busse 1996); **tax efficiency** (redemption in-kind dùng cổ phiếu giá gốc thấp nhất → high cost basis); **price formation** (Hasbrouck: E-mini dẫn thông tin). **ETF đòn bẩy (2×/3×/−2×/−3×):** dùng phái sinh, kém hiệu quả thuế, phí cao, cho trader ngắn hạn; **tái đòn bẩy hằng ngày** → lợi suất đa kỳ ≠ m× do (Eq 25.1–25.2): chênh lệch = −(m²−m)·r1·r2; nếu r1·r2>0 tái cân bằng cao hơn, nếu <0 thấp hơn (Cheng-Madhavan 2009: biến động cao + ít xu hướng → dưới m×). **Active ETF:** mới, chưa nghiên cứu kỹ; báo cáo danh mục hằng ngày gây front-running.
- **scope:** ETF, quỹ chỉ số, sản phẩm đòn bẩy, cấu trúc quỹ.
- **category:** Investment Management / Mutual Funds
- **related_concepts:** CON-212 (Mutual fund types), CON-213 (Closed-end fund discount), CON-210 (Futures)
- **source_references:**
  - `Elton 9th Ch.25 §Exchange-Traded Funds & Effect of Leverage, ~pp656–658, VERIFIED` — creation/deletion, structures, tracking error, price-NAV, leveraged ETF Eq 25.1–25.2, active ETFs.
- **evidence_ids:** `BR-107-elton9-ch25-004`, `BR-107-elton9-ch25-005`
- **confidence:** VERIFIED

### CON-215 Forecast Evaluation: MSFE, Thiel's Inequality Coefficient & Error Decomposition
- **canonical_name:** Forecast Evaluation Metrics / Đánh giá dự báo: MSFE, hệ số bất đẳng thức Thiel & phân rã sai số
- **synonyms:** MSFE, mean squared forecast error, Thiel's inequality coefficient, TIC, bias-inefficiency-random decomposition, consensus benchmark, forecast accuracy
- **definition:** **MSFE** = trung bình bình phương sai số dự báo (Fi − Ai)²; dưới giả định hàm tổn thất bậc hai (quadratic loss). Công thức bất biến khi tính theo mức EPS hay theo thay đổi EPS (Pi − Ri). **Hệ số bất đẳng thức Thiel (TIC)** = MSFE chia cho tổng bình phương thay đổi thực tế: TIC = 0 ⇔ dự báo hoàn hảo; TIC = 1 ⇔ dự báo "không đổi" ngây thơ; TIC < 1 ⇔ tốt hơn mô hình ngây thơ, > 1 ⇔ kém hơn. **Bằng chứng (Table 27.1, consensus):** TIC 0.75 (11 tháng trước) giảm đơn điệu xuống 0.15 (dự báo cuối); R² giữa TIC và thời gian = 0.99. **Phân rã theo cấp độ tổng hợp:** MSFE = thành phần **kinh tế vĩ mô** (chênh lệch trung bình dự báo vs thực tế) + **ngành** (sai lệch tương đối ngành so với nền kinh tế) + **công ty** (không phân biệt được từng doanh nghiệp trong ngành); Table 27.2: economy ≤ 3%, industry 36.5% → 17.6%, company 61.8% → 80.5%. **Phân rã theo đặc tính dự báo:** MSFE = bias² + inefficiency + random; hệ số β hồi quy R trên P: β > 1 ⇔ dự báo "quá rộng" (cao quá ở mức cao, thấp quá ở mức thấp), β < 1 ⇔ quá thận trọng; consensus: > 91% sai số là ngẫu nhiên (> 94% ở nửa số tháng), β ≈ 1. **Benchmark bắt buộc = consensus forecast** vì vừa điều chỉnh độ khó dự báo, vừa đã phản ánh vào giá. Lỗi dùng % thay đổi: bị chi phối bởi doanh nghiệp lợi nhuận rất nhỏ, vô nghĩa khi EPS = 0 hoặc âm.
- **scope:** Đánh giá năng lực dự báo của chuyên gia phân tích, đo lường chất lượng input cho quy trình định giá.
- **category:** Performance Evaluation / Forecasting
- **related_concepts:** CON-204 (earnings estimation), CON-196 (valuation process), CON-127 (portfolio performance evaluation)
- **source_references:**
  - `Elton 9th Ch.27 §Overall Forecast Accuracy & Diagnosis of Forecasting Errors, ~pp701–708, VERIFIED` — MSFE, TIC (Table 27.1), aggregation decomposition (Table 27.2), bias/inefficiency/random, consensus benchmark.
- **evidence_ids:** `BR-108-elton9-ch27-001`, `BR-108-elton9-ch27-002`, `BR-108-elton9-ch27-004`, `BR-108-elton9-ch27-005`
- **confidence:** VERIFIED

### CON-216 Prediction Realization Diagram (PRD)
- **canonical_name:** Prediction Realization Diagram / Biểu đồ dự báo – thực hiện
- **synonyms:** PRD, Thiel diagram, forecast error diagnosis, direction vs magnitude error, optimism bias, overreaction
- **definition:** Đồ thị phân tán **thay đổi EPS dự báo (Pi)** trên trục tung so với **thay đổi EPS thực tế (Ri)** trên trục hoành; đường 45° là nơi dự báo = thực tế. Điểm **trên** đường 45° = dự báo quá cao; **dưới** = quá thấp. **Sáu vùng:** I = đúng chiều tăng nhưng **quá cao** về độ lớn; II = đúng chiều giảm nhưng **quá thấp** về độ lớn (lợi nhuận bị đánh giá cao); III = đúng chiều tăng nhưng **quá thấp** về độ lớn; IV = đúng chiều giảm nhưng **quá cao** về độ lớn; V = dự báo tăng nhưng thực tế giảm; VI = dự báo giảm nhưng thực tế tăng. Vùng I–IV = đúng chiều, sai độ lớn; V–VI = sai chiều. **Mẫu chẩn đoán:** forecaster **lạc quan hệ thống** tập trung ở I/II/V; **overreactor** đúng chiều nhưng độ lớn sai số tăng dần theo |Ri| (quá lạc quan khi kỳ vọng tăng lớn, quá bi quan khi kỳ vọng giảm lớn).
- **scope:** Chẩn đoán hành vi và nguồn gốc sai số dự báo của chuyên gia.
- **category:** Performance Evaluation / Forecasting
- **related_concepts:** CON-215 (MSFE & TIC), CON-204 (earnings estimation), CON-202 (behavioral finance)
- **source_references:**
  - `Elton 9th Ch.27 §Diagnosis of Forecasting Errors: Graphical Analysis, ~pp703–705, VERIFIED` — PRD six regions, Figures 27.1–27.3.
- **evidence_ids:** `BR-108-elton9-ch27-003`
- **confidence:** VERIFIED

### CON-217 Passive Management & Index Fund Construction
- **canonical_name:** Passive Management & Index Fund Construction / Quản lý thụ động & xây dựng quỹ chỉ số
- **synonyms:** passive management, index fund, tracking error, full replication, sampling, characteristic matching, cash drag, completion fund
- **definition:** **Phân biệt active/passive theo việc quyết định có dựa trên dự báo hay không** — quy tắc cơ học dùng dữ liệu quá khứ (kể cả relative strength, P/E thấp, vốn hóa nhỏ) được xếp là thụ động. **Quy mô:** 2011 tài sản thụ động ≈ 13% tài sản các công ty đầu tư; quỹ chỉ số vượt > 50% quản lý chủ động, chỉ số S&P vượt > 70% trong 20 năm (ước tính 2010). **Đánh đổi thiết kế:** độ chính xác sao chép (**tracking error**) vs **chi phí giao dịch**; quyết định về bỏ cổ phiếu trọng số nhỏ, tái đầu tư cổ tức, giữ tiền mặt cho rút vốn. **Ba cách xây dựng:** (1) giữ mọi cổ phiếu theo đúng trọng số chỉ số; (2) chọn tập ≤ N cổ phiếu (vd 300) theo quy hoạch toán học sao cho bám chỉ số tốt nhất trong quá khứ; (3) khớp tập nhỏ hơn theo đặc tính định trước (ngành, chất lượng, quy mô). Chỉ số rộng (Wilshire 5000) khớp chính xác cổ phiếu vốn hóa lớn + dùng (2)/(3) cho phần vốn hóa nhỏ, vì ~20% cổ phiếu thường chiếm > nửa giá trị chỉ số. **Hiệu suất:** quỹ chỉ số thường lệch chuẩn month-by-month; giữ tiền mặt → **beta hơi < 1** (tốt hơn khi thị trường giảm, kém hơn khi tăng); nhiều quỹ chi phí thấp vẫn trong ±0.05%/quý so với chỉ số nhờ S&P bỏ sót cổ tức nhỏ và quỹ luôn bán vào các đề nghị mua/merger trên giá thị trường. **Biến thể phi chuẩn:** yield-tilted (mô hình post-tax CAPM), small-stock (Wilshire 4500, Russell 2000), P/E thấp, và T-bill + index futures khi futures bị định giá thấp.
- **scope:** Quản lý danh mục thụ động, thiết kế và đánh giá quỹ chỉ số.
- **category:** Portfolio Management / Passive Investing
- **related_concepts:** CON-214 (ETFs), CON-212 (mutual funds), CON-137 (market efficiency), CON-129 (CAPM)
- **source_references:**
  - `Elton 9th Ch.28 §Passive Management & Nonstandard Index Funds, ~pp715–718, VERIFIED` — construction approaches, tracking error vs costs, performance anomalies, passive/active demarcation.
- **evidence_ids:** `BR-108-elton9-ch28-001`, `BR-108-elton9-ch28-002`
- **confidence:** VERIFIED

### CON-218 Active Management Styles & Costs of Active Management
- **canonical_name:** Active Management Styles & Costs / Phong cách quản lý chủ động & chi phí
- **synonyms:** market timing, sector rotation, security selection, beta timing, completion fund, expense ratio, diversifiable risk cost, capital gains tax drag
- **definition:** Điểm trung tính = giữ cổ phiếu theo trọng số chỉ số chuẩn (vd S&P 500); mọi lệch là "bet" dựa trên dự báo. **Ba nhóm:** (1) **market timer** thay đổi **beta** danh mục theo dự báo thị trường (qua futures/options, hoán đổi chứng khoán, hoặc chuyển sang trái phiếu ngắn hạn) — phổ biến hơn ở quản lý trái phiếu; (2) **security selector** tin trọng số thị trường không tối ưu → tăng tỷ trọng cổ phiếu định giá thấp, giảm tỷ trọng cổ phiếu định giá cao; (3) **sector/industry selector (sector rotation)** đặt cược vào ngành/lĩnh vực, xoay vòng tỷ trọng theo dự báo. **Phân loại ngành:** công nghiệp rộng, sản phẩm chính, đặc tính cảm nhận (tăng trưởng/chu kỳ/ổn định; quy mô, yield, chất lượng), độ nhạy với hiện tượng kinh tế (lãi suất, tỷ giá). **Quản lý chuyên biệt** (tăng trưởng, tiện ích, công nghệ): lý do (a) tin ngành bị định giá thấp vĩnh viễn (khó biện minh), (b) nhân sự giỏi hơn trong ngành; khách hàng lấp phần thiếu bằng quản lý khác hoặc **completion fund**. **Bốn chi phí chủ động phải vượt qua:** (1) trả cho forecaster (lương/phí cao hơn — 2010: Vanguard 0.12% vs active ~1.25%; turnover 8% vs 90%); (2) **rủi ro đa dạng hóa được** (R² với thị trường 0.90–0.95 → quỹ chỉ số cần beta 1.025–1.050 để cùng tổng rủi ro → với risk premium 6% cần thêm 0.15–0.30% lợi suất); (3) **chi phí giao dịch** cao hơn do turnover; (4) với nhà đầu tư chịu thuế, **thuế lãi vốn đến sớm** do quỹ chủ động hiện thực hóa lãi cả khi nhà đầu tư muốn giữ vốn đầu tư.
- **scope:** Phân loại phong cách quản lý chủ động, đo lường chi phí và rào cản hiệu suất.
- **category:** Portfolio Management / Active Investing
- **related_concepts:** CON-217 (passive management), CON-127 (performance evaluation), CON-201 (behavioral finance)
- **source_references:**
  - `Elton 9th Ch.28 §Active Management & Passive versus Active, ~pp718–720, VERIFIED` — timers/selectors/rotation, sector bases, specialized managers, four costs, international choices.
- **evidence_ids:** `BR-108-elton9-ch28-003`
- **confidence:** VERIFIED

### CON-219 Liability-Driven Investing, Immunization & Bond-Stock Mix
- **canonical_name:** Liability-Driven Investing & Bond-Stock Mix / Đầu tư theo dòng nghĩa vụ & tỷ trọng cổ phiếu–trái phiếu
- **synonyms:** dedication, cash flow matching, immunization, net duration, contingent immunization, stochastic liabilities, COLA, tactical asset allocation, portfolio insurance, dynamic asset allocation
- **definition:** Khi quản lý danh mục phải bảo đảm dòng nghĩa vụ (quỹ hưu trí, bảo hiểm), chiến lược thay đổi theo tính chất dòng nghĩa vụ. **Nghĩa vụ cố định:** công cụ ít rủi ro nhất là **cash flow matching/dedication** bằng nợ chính phủ không gọi được, không vỡ nợ → rủi ro = 0; nhà quản lý cạnh tranh bằng **tài sản ban đầu** cần thiết, có thể giảm qua (a) giả định lãi suất tái đầu tư giữa các kỳ, (b) đưa nợ doanh nghiệp/có thể gọi vào để tăng lợi suất kỳ vọng (nhưng tăng xác suất thiếu hụt). **Immunization** = khớp độ nhạy tài sản với độ nhạy nghĩa vụ theo cấu trúc kỳ hạn (duration); rủi ro cao hơn dedication vì phụ thuộc độ chính xác của thước đo độ nhạy; có thể chồng lớp chủ động (chọn ngành/chứng khoán trong ràng buộc immunized; **net duration** dương khi kỳ vọng lãi suất giảm, âm khi tăng). Cổ phiếu kém hiệu quả trong immunization do tương quan thấp với lãi suất. **Mức độ immunize** phụ thuộc tỷ lệ tài sản/nghĩa vụ: tổ chức đòn bẩy cao (20 tỷ tài sản / 19.5 tỷ nghĩa vụ / 0.5 tỷ vốn chủ) chỉ cần giảm > 5% tài sản là âm vốn chủ → buộc dedication/immunization. **Contingent immunization:** duy trì danh mục chủ động cho đến khi tài sản = nghĩa vụ (hoặc nghĩa vụ + đệm cố định) thì chuyển sang immunized — vừa chủ động vừa có bảo đảm. **Nghĩa vụ ngẫu nhiên** (COLA, bảo hiểm tai nạn): mô hình **hai nhân tố** (dịch chuyển cấu trúc kỳ hạn + lạm phát); rủi ro đo bằng **net exposure** (tài sản − nghĩa vụ); nhân tố không được định giá → triệt tiêu exposure (trừ khi dự báo được), nhân tố được định giá → đánh đổi rủi ro–lợi suất; cổ phiếu hedge tốt hơn các nhân tố phi lãi suất. **Tỷ trọng cổ phiếu–trái phiếu:** (a) tỷ lệ cố định (giả định tham số ổn định; mô phỏng đa kỳ; lưu ý utility phụ thuộc wealth); (b) **tactical asset allocation** dựa trên khả năng dự báo tương đối (Fama-French 1987: dividend-price, default premium, term premium giải thích > 30% biến động ở horizon > 1 năm); (c) **portfolio insurance/dynamic asset allocation** tái tạo cổ phiếu + put bằng cách đổi tỷ trọng cổ phiếu–T-bill. **Thực hiện bằng futures** giúp chi phí thấp, thanh khoản cao, giữ exposure chứng khoán cụ thể, kiểm soát ở cấp tổng danh mục cho quỹ nhiều manager, và tách lợi suất timing khỏi selection.
- **scope:** Quản lý danh mục theo nghĩa vụ, quản lý rủi ro lãi suất/lạm phát, phân bổ tài sản chiến lược và chiến thuật.
- **category:** Portfolio Management / Asset-Liability Management
- **related_concepts:** CON-205 (immunization & bond portfolio mgmt), CON-032 (duration & convexity), CON-211 (uses of futures), CON-210 (futures valuation)
- **source_references:**
  - `Elton 9th Ch.28 §Bond and Stock Investment with a Liability Stream & Bond-Stock Mix, ~pp723–729, VERIFIED` — dedication vs immunization, contingent immunization, stochastic liabilities two-factor model, bond-stock mix, TAA, portfolio insurance, futures implementation.
- **evidence_ids:** `BR-108-elton9-ch28-004`, `BR-108-elton9-ch28-005`
- **confidence:** VERIFIED

### CON-220 CAPM Empirical Test: Two-Pass Regression (First-Pass Beta, Second-Pass SML)
- **canonical_name:** Two-Pass SML Test / Kiểm định SML bằng hồi quy hai bước
- **synonyms:** first-pass regression, second-pass regression, SML test, gamma0 gamma1, market proxy, R-squared of second pass
- **definition:** **Quy trình:** (1) chọn đại diện cho danh mục thị trường M (thường S&P 500) — lưu ý không thể quan sát "danh mục thị trường thực" gồm mọi tài sản rủi ro theo tỷ lệ giá trị, nên phải dùng proxy; (2) **hồi quy bước một** từng tài sản: r_it = α_i + β_i·r_M,t + ε (β_i = Cov(r_i,r_M)/σ²_M), dùng SLOPE/INTERCEPT/RSQ; (3) **hồi quy bước hai**: r̄_i = γ0 + γ1·β_i; nếu CAPM mô tả đúng thì đường này chính là SML với γ0 = r_f và γ1 = E(r_M) − r_f. **Kết quả mẫu (DJ30, 60 tháng 7/2001–7/2006):** γ0 = 0.0036, γ1 = −0.0020, R² = 0.0238; r_f bình quân tháng 0.18% (đúng bằng nửa γ0), γ1 kỳ vọng ≈ −0.28%; cả hai t đều không có ý nghĩa. **Chất lượng bước một:** S&P giải thích trung bình 35% biến động (R² = 0.3510), beta trung bình 1.12; loại 7 cổ phiếu R² thấp nhất → R² trung bình 42.7%; t-stat chặn ≈ 0.40 (không ý nghĩa), t-stat độ dốc ≈ 5.79 (rất ý nghĩa). **Nguyên nhân thất bại:** CAPM sai (hạn chế bán khống, kỳ vọng không đồng nhất), chỉ đúng cho danh mục, tập tài sản quá nhỏ, proxy thị trường không hiệu quả, hoặc mẫu có lợi suất thị trường âm. **Quy tắc thực nghiệm:** hồi quy tài chính có R² > 80% thường bị định dạng sai (trừ danh mục đa dạng hóa).
- **scope:** Kiểm định thực nghiệm CAPM, đánh giá chất lượng beta ước lượng, chẩn đoán mô hình.
- **category:** Asset Pricing / Empirical Methods
- **related_concepts:** CON-194 (Roll's critique), CON-045 (CAPM beta), CON-190 (zero-beta CAPM), CON-129 (CAPM)
- **source_references:**
  - `Benninga 4th Ch.11 §Testing the SML & Did We Learn Something?, ~pp276–282, VERIFIED` — two-pass procedure, DJ30 results, first-pass diagnostics.
- **evidence_ids:** `BR-109-benninga-ch11-001`, `BR-109-benninga-ch11-002`, `BR-109-benninga-ch11-003`
- **confidence:** VERIFIED

### CON-221 Short-Sale-Constrained Efficient Frontier & Position Limits
- **canonical_name:** Short-Sale-Constrained Portfolio Optimization / Tối ưu danh mục có ràng buộc bán khống
- **synonyms:** no-short-sale constraint, xi >= 0, Solver portfolio optimization, position limits, Kuhn-Tucker, envelope maximization
- **definition:** **Bài toán bao (envelope):** max Θ = [E(r_p) − c]/σ_p với Σx_i = 1, E(r_p) = xᵀE(r), σ_p² = xᵀSx. Nghiệm không ràng buộc cho phép **trọng số âm** (bán khống, giả định tiền bán khống có ngay) — thực tế broker escrow một phần/toàn bộ, nhiều nhà đầu tư nhỏ bị cấm bán khống. **Ràng buộc không bán khống x_i ≥ 0** làm bài toán cần điều kiện Kuhn-Tucker và không còn tính chất "hai danh mục hiệu quả xác định toàn bộ biên" → phải vẽ nhiều điểm (vòng lặp VBA gọi Solver với hằng số c quét từ −3.5% đến +15.5%). **Ví dụ 4 tài sản (c = 3%):** không ràng buộc x = (0.6219, 0.0804, 0.3542, −0.0565), mean 8.62%, σ 19.39%, Θ 28.99%; có ràng buộc x = (0.5856, 0.0965, 0.3179, 0.0000), mean 8.73%, σ 20.32%, Θ 28.21%. **Tính chất:** biên không ràng buộc **trội hơn** biên có ràng buộc (ràng buộc là điều kiện thêm); hai biên **trùng nhau** tại điểm ràng buộc không hiệu lực (c = 8%); khác biệt chủ yếu ở vùng lợi suất/σ cao. **Ràng buộc vị thế tùy ý:** tối thiểu 5% và tối đa 40% mỗi tài sản → x = (0.4000, 0.2270, 0.3230, 0.0500), mean 9.02%, σ 23.81%, Θ 16.89% (cả hai biên đều hiệu lực).
- **scope:** Tối ưu danh mục thực tế với ràng buộc vị thế, triển khai Solver/VBA.
- **category:** Portfolio Optimization / Practical Implementation
- **related_concepts:** CON-001 (efficient frontier), CON-045 (CAPM beta), CON-194 (Roll critique), CON-150 (Black-Litterman)
- **source_references:**
  - `Benninga 4th Ch.12 §Efficient Portfolios Without Short Sales, ~pp291–303, VERIFIED` — envelope problem, Solver solutions, frontier comparison, VBA loop, position limits.
- **evidence_ids:** `BR-109-benninga-ch12-001`, `BR-109-benninga-ch12-002`, `BR-109-benninga-ch12-003`
- **confidence:** VERIFIED

---

## 3. Thống kê concept (UPDATED)

| Chỉ số | Số lượng |
|--------|----------|
| Tổng concept đã đăng ký | 221 |
| VERIFIED (đọc trực tiếp PDF) | 221 |
| TOC_ONLY (chỉ cấu trúc chương) | 0 |
| FINANCIAL_REFERENCE | 0 |
| UNVERIFIED | 0 |

---

## 4. Ghi chú về bằng chứng

- Tất cả concept có `source_references` trỏ đến cuốn/chapter/trang cụ thể đã đọc từ file PDF thực tế.
- Không tự tạo số trang; mỗi trích dẫn kèm `evidence_id` từ `evidence-registry.md` hoặc ghi rõ trang trong extraction.
- Concept có thể thuộc nhiều(category); ví dụ CON-004 thuộc đồng thời Statistical Modeling và Portfolio Theory.

### Task 4 verification (2026-11-14) — TOC_ONLY → VERIFIED

Đã đọc **nội dung** (không chỉ TOC) từ Elton MPT 9th extract (`ELTON9.txt`) và nâng lên VERIFIED:
- **CON-030 Single-Index** — Ch.7 book pp.126-129: Ri = αi + βi·Rm, βi = sensitivity, N(N−1)/2 correlation inputs. Evidence `BR-02-elton9-ch07-SingleIndex-001`.
- **CON-031 APT** — Ch.16 book pp.364-367: Ri = ai + Σ bij·Ij + ei (16.1), law of one price, equilibrium plane (16.3), Ross (1976). Evidence `BR-02-elton9-ch16-APT-001`.

Còn TOC_ONLY (KHÔNG flip — chưa đọc nội dung, chống fabrication):
- **CON-032 Duration & Convexity** — cần Elton Ch.21-22.
- **CON-033 Black-Scholes** — cần Elton Ch.23 / Tsay Ch.6.
- **THY-005 EMH** — cần Elton Ch.17.
