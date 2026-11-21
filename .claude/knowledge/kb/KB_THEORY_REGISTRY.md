# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3b: Theory Registry (tổng hợp 16 cuốn sách)

> **Nguồn:** `.claude/knowledge/books/` + `.claude/work/bookresearch/extract/` + `evidence-registry.md`.
> **Quy tắc bằng chứng:** Mỗi theory cần `theory_id`, `name`, `purpose`, `theoretical_foundation`, `assumptions`, `scope`, `limitations`, `related_theories`, `alternative_approaches`, `source_traceability` (cuốn/chapter/trang + evidence_id). KHÔNG bịa.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_THEORY_REGISTRY.md`.

---

## 1. Schema của mỗi theory record

| Trường | Ý nghĩa |
|--------|---------|
| `theory_id` | ID ổn định, dạng `THY-<NNN>` |
| `name` | Tên lý thuyết |
| `purpose` | Mục đích lý thuyết giải quyết vấn đề gì |
| `theoretical_foundation` | Nền tảng học định lý xây dựng |
| `assumptions` | Giả định cốt lõi |
| `scope` | Phạm vi áp dụng |
| `limitations` | Giới hạn / điều kiện thất bại |
| `related_theories` | Danh sách theory_id liên kết |
| `alternative_approaches` | Phương pháp thay thế (liên kết Method Registry) |
| `source_traceability` | `{book | chapter | section | page | evidence_id}` |

---

## 2. Theory Registry

### THY-001 Modern Portfolio Theory / Mean-Variance Optimization (Markowitz)
- **name:** Modern Portfolio Theory (Mean-Variance Optimization)
- **purpose:** Xây dựng danh mục hiệu quả (efficient frontier) bằng cách tối ưu hóa trade-off giữa lợi nhuận kỳ vọng và rủi ro (phương sai/dộ lệch chuẩn); chọn danh mục tối ưu theo hàm tiện ích nhà đầu tư.
- **theoretical_foundation:** Lợi nhuận kỳ vọng & phương sai chứa đủ thông tin về phân phối lợi nhuận (giả định chuẩn hoặc mean-variance sufficient); investor risk-averse; fully invested (tổng trọng số = 1).
- **assumptions:**
  - Lợi nhuận phân phối chính quy (mean & variance chứa đủ thông tin).
  - Nhà đầu tư chỉ quan tâm expected return và variance (hoặc độ lệch chuẩn).
  - Tổng trọng số = 1 (fully invested), khoảng thời gian giữ một kỳ.
  - Cho phép hoặc không cho phép short sale (hai trường hợp được phân tích riêng).
- **scope:** Xây dựng efficient frontier, chọn danh mục tối ưu, asset allocation cơ bản.
- **limitations:** Giả định phân phối chuẩn không thành thục với dữ liệu thực (heavy tails, asymmetry); covariance matrix mẫu ổn định yếu khi số tài sản lớn so với số quan sát; sensitive đến input estimation error.
- **related_theories:** THY-002 (CAPM), THY-003 (Single-Index Model), THY-006 (Fundamental Law of Active Management)
- **alternative_approaches:** Risk Parity (MTH-008), Alternative Risk Measures (downside/CVaR/drawdown), Black-Litterman
- **source_traceability:**
  - `Elton/Gruber/Brown/Goetzmann, MPT 9th, Ch.4-9, pp.42-204 (PDF), VERIFIED` — mean-variance, efficient frontier, two-asset portfolio, correlation.
  - `Benninga, Financial Modeling 4th, Ch.8-10, pp.197-267, VERIFIED` — efficient frontier, CML, GMVP, covariance matrix, shrinkage.
- **evidence_ids:** `BR-02-benninga-ch08-Portfolio-*`, `BR-02-benninga-ch09-Efficient-*`, `BR-02-benninga-ch10-VarCov-*`

### THY-002 Capital Asset Pricing Model (CAPM)
- **name:** Capital Asset Pricing Model (CAPM)
- **purpose:** Ước lượng chi phí cổ phần (expected return) của một tài sản dựa trên beta (rủi ro hệ thống so với thị trường); xây dựng Security Market Line (SML).
- **theoretical_foundation:** Khoản cổ phần trong danh mục đa dạng hóa tốt chỉ mang rủi ro hệ thống (beta); rủi ro không hệ thống được loại bỏ bằng diversification và không đòi hỏi bồi thường; thị trường cân bằng, nhà đầu tư là price taker.
- **assumptions:**
  - Nhà đầu tư đa dạng hóa hoàn toàn (market portfolio).
  - Rủi ro không hệ thống không được bồi thường.
  - Beta hệ số của tài sản so với thị trường có thể ước lượng ổn định.
  - Lãi suất không rủi ro rf có thể vay/mua không giới hạn.
- **scope:** Ước lượng rE cho WACC, SML, đánh giá hiệu suất (Jensen's alpha ngầm định).
- **limitations:** Beta không ổn định theo thời gian; thực nghiệm CAPM có nhiều preserve; không giải thích được các anomaly (size, value, momentum); giả định rational expectation mạnh.
- **related_theories:** THY-001 (MPT), THY-003 (Single-Index), THY-004 (APT)
- **alternative_approaches:** APT (multifactor), Consumption CAPM, Multi-beta CAPM
- **source_traceability:**
  - `Benninga 5th, Ch.3 §3.7-3.8, PDF p111, VERIFIED` — CAPM Ke = Rf + β·MRP.
  - `Benninga 4th, Ch.9 §9.8-9.9, pp.243-250, VERIFIED` — test SML, first-pass/second-pass regression.
  - `Elton … Ch.13 Standard CAPM, VERIFIED (TOC)`.
- **evidence_ids:** `BR-02-benninga5-CAPM-001`, `BR-02-benninga-ch09-Efficient-003`

### THY-003 Single-Index & Multi-Index Model
- **name:** Single-Index & Multi-Index Model
- **purpose:** Giảm kích thước ước lượng covariance matrix từ N(N+1)/2 xuống N tham số (single-index) hoặc ít hơn (multi-index); ước lượng beta thông qua hồi quy lợi nhuận tài sản lên lợi nhuận thị trường.
- **theoretical_foundation:** Lợi nhuận tài sản = thành phần hệ thống (liên quan đến chỉ số thị trường) + thành phần riêng (idiosyncratic); thành phần riêng không tương quan với nhau và với thị trường.
- **assumptions:**
  - Lợi nhuận phụ thuộc tuyến tính vào chỉ số thị trường (một hoặc nhiều chỉ số).
  - Thành phần riêng không tương quan nhau và không tương quan với thị trường.
  - Beta ổn định trong khoảng thời gian ước lượng.
- **scope:** Ước lượng beta, xây dựng covariance matrix khi dữ liệu ít, factor model cơ bản.
- **limitations:** Chỉ một số ít chỉ số không thể bắt hết cấu trúc covariance thực tế; giả định thành phần riêng không tương quan có thể vi phạm (ngành, macro).
- **related_theories:** THY-001 (MPT), THY-002 (CAPM), THY-004 (APT)
- **alternative_approaches:** Factor models (fundamental/statistical/macroeconomic), PCA
- **source_traceability:**
  - `Elton, Gruber, Brown & Goetzmann, Modern Portfolio Theory (9th), Ch.7, book pp.126-129, VERIFIED (content 2026-11-14)` — single-index model Ri = αi + βi·Rm; βi = sensitivity of Ri to Rm; idiosyncratic (αi) component independent of market; correlation input N(N−1)/2; used for correlation estimation, EMH tests, equilibrium (return-generating process). Multi-index/grouping: Ch.8 (TOC pending).
- **evidence_ids:** `BR-02-elton9-ch07-SingleIndex-001`
- **confidence:** VERIFIED

### THY-004 Arbitrage Pricing Theory (APT)
- **name:** Arbitrage Pricing Theory (APT)
- **purpose:** Định nghĩa tài sản bằng nhiều yếu tố rủi ro (multifactor) thay vì duy nhất beta thị trường như CAPM; mỗi yếu tố có risk premium riêng.
- **theoretical_foundation:** Lợi nhuận dự kiến của tài sản là hàm tuyến tính của các factor betas với các factor risk premium; arbitrage loại bỏ chênh lệch định giá.
- **assumptions:**
  - Có nhiều yếu tố宏 quan hệ ảnh hưởng lợi nhuận.
  - Không có cơ hội arbitrage (no-arbitrage).
  - Thành phần idiosyncratic bị đa dạng hóa biến mất.
- **scope:** Đánh giá tài sản đa yếu tố, xây dựng danh mục theo nhiều rủi ro nguồn.
- **limitations:** Không chỉ định rõ các yếu tố nào (cần xác định thực nghiệm); yếu tố có thể thay đổi theo thời gian; ước lượng factor premium khó khăn.
- **related_theories:** THY-002 (CAPM), THY-003 (Single-Index)
- **alternative_approaches:** CAPM (single factor), Consumption CAPM
- **source_traceability:**
  - `Elton, Gruber, Brown & Goetzmann, Modern Portfolio Theory (9th), Ch.16, book pp.364-367, VERIFIED (content 2026-11-14)` — Ross (1976,1977) multifactor APT; law of one price; return-generating process Ri = ai + Σ bij·Ij + ei (16.1) (a multi-index model, Ch.8); equilibrium plane (16.3); factor risk premia λj; zero-beta portfolio. Factor list (term structure, credit risk, FX carry, value, size, momentum, volatility, liquidity, inflation, GDP, equity risk premium) per text.
- **evidence_ids:** `BR-02-elton9-ch16-APT-001`
- **confidence:** VERIFIED

### THY-005 Efficient Market Hypothesis (EMH)
- **name:** Efficient Market Hypothesis (EMH)
- **purpose:** Khẳng định giá thị trường phản ánh tất cả thông tin khả dụng; không thể liên tục vượt qua thị trường sau chi phí giao dịch.
- **theoretical_foundation:** Giá = giá trị nội tại; thông tin mới được phản ánh ngay lập tức vào giá; lợi nhuận dư bất thường = 0 ex-ante.
- **assumptions:**
  - Nhà đầu tư hợp lý, xử lý thông tin hiệu quả.
  - Thông tin mới lan truyền nhanh và giá điều chỉnh ngay.
  - Không có rào cản giao dịch lớn.
- **scope:** Chiến lược active vs passive, sự cần thiết của quản lý chủ động.
- **limitations:** Thực nghiệm có nhiều anomaly (size, value, momentum, post-earnings announcement drift); hành vi nhà đầu tư không hoàn toàn hợp lý (behavioral finance).
- **related_theories:** THY-006 (Fundamental Law), THY-002 (CAPM)
- **alternative_approaches:** Behavioral Finance, Technical Analysis
- **source_traceability:**
  - `Elton … Ch.17 Efficient Markets, VERIFIED (TOC)` — EMH, event studies, strong-form efficiency.
- **evidence_ids:** Elton Ch.17 extraction (evidence pending)
- **confidence:** TOC_ONLY

### THY-006 Fundamental Law of Active Management (Grinold & Kahn)
- **name:** Fundamental Law of Active Management
- **purpose:** Định lượng cơ hội của quản lý chủ động thông qua Information Ratio; IR = IC × Breadth; giá trị cao nhất đạt được ∝ IR².
- **theoretical_foundation:** Quản lý chủ động tạo giá trị thông qua khả năng dự báo (IC) và tần suất áp dụng kỹ năng (Breadth); giá trị tăng theo bình phương IR.
- **assumptions:**
  - Dự báo residual return có tương quan với lợi nhuận thực tế (IC > 0).
  - Breadth = số lần độc lập sử dụng kỹ năng trong năm.
  - Residual return không tương quan với benchmark return.
- **scope:** Phân tích cơ hội quản lý chủ động, phân bổ rủi ro chủ động, hiệu suất vs benchmark.
- **limitations:** IC khó ước lượng chính xác; Breadth thường overestimated; giả định residual uncorrelated với benchmark có thể sai; không model chi phí giao dịch.
- **related_theories:** THY-001 (MPT), THY-002 (CAPM)
- **alternative_approaches:** Passive indexing, factor tilting
- **source_traceability:**
  - `Grinold & Kahn, Active Portfolio Management (notes Yan), Ch.5-6, pp.6-10, VERIFIED` — IR = IC × BR; IR² = TDC × IC².
- **evidence_ids:** `BR-02-gt-IR-001`, `BR-02-gt-Fundamental-001`

### THY-007 Conditional Heteroscedasticity / GARCH Family (Tsay)
- **name:** Conditional Heteroscedasticity (ARCH/GARCH Family)
- **purpose:** Mô hình sự biến động của biến động điều kiện theo thời gian (volatility clustering); dự báo biến động tương lai dựa trên biến động quá khứ và shocks.
- **theoretical_foundation:** Lợi nhuận tài chính có heteroscedasticity điều kiện (biến động tập trung); biến động điều kiện là hàm của shocks quá khứ và biến động quá khứ.
- **assumptions:**
  - Returns có mean zero (hoặc mean mô hình riêng), biến động điều kiện thay đổi theo thời gian.
  - ARCH effect tồn tại (squared returns có serial correlation).
  - α0 > 0, α1 ≥ 0 (ARCH(1)); GARCH mở rộng với các độ trễ của variance.
- **scope:** Dự báo biến động, VaR với biến động thay đổi theo thời gian, định giá options.
- **limitations:** Giả định innovations phân phối chuẩn (nhân thực tế heavy tails); overfitting khi số độ trễ lớn; không bắt được leverage effect (EGARCH/GJR cải tiến phần này).
- **related_theories:** THY-007 (liên kết nội bộ), THY-008 (VaR/Extreme Value)
- **alternative_approaches:** Stochastic volatility, Exponentially weighted moving average (EWMA), RiskMetrics
- **source_traceability:**
  - `Tsay, Analysis of Financial Time Series 2nd, Ch.3 §3.4-3.5, pp.102-122 (PDF), VERIFIED` — ARCH(1), GARCH model, properties.
- **evidence_ids:** `BR-02-tsay-GARCH-001`

### THY-008 Value at Risk / Extreme Value Theory (VaR/EVT)
- **name:** Value at Risk & Extreme Value Theory
- **purpose:** Định lượng rủi ro tối đa khả thi trong một khoảng tin cậy; phân biệt cách tham số (GARCH/RiskMetrics) và phi tham số (empirical quantile, extreme value theory).
- **theoretical_foundation:** VaR là quantile lower-tail của phân phối lợi nhuận/lỗ; empirical quantile không đặt giả định phân phối; EVT mô hình tails đặc biệt.
- **assumptions:**
  - Lịch sử quan sát đại diện cho phân phối tương lai (phi tham số).
  - Lower-tail order statistic r(np) ước lượng p-th quantile nhất quán.
  - Đối với EVT: excesses qua ngưỡng tuân theo Generalized Pareto Distribution.
- **scope:** Giới hạn rủi ro, monitoring rủi ro danh mục, stress testing.
- **limitations:** VaR không subadditive (không khuyến khích diversification); không mô tả độ severity của lỗ vượt quá VaR (cần CVaR/ES); phụ thuộc vào khoảng lịch sử chọn.
- **related_theories:** THY-007 (GARCH), THY-009 (CVaR)
- **alternative_approaches:** CVaR/Expected Shortfall (subadditive), historical simulation, Monte Carlo VaR
- **source_traceability:**
  - `Tsay … Ch.7 §7.4, book pp.298-299 = PDF pp.323-324, VERIFIED` — empirical quantile VaR, lower-tail order statistic.
- **evidence_ids:** `BR-02-tsay-empVaR-001`

### THY-009 Kelly Criterion (Optimal Leverage)
- **name:** Kelly Criterion (Optimal Leverage)
- **purpose:** Xác định đòn bẩy tối đa để tối đa hóa tỷ lệ tăng trưởng chक्र hợp kép của vốn, cân bằng lợi nhuận vs rủi ro; f = m/s².
- **theoretical_foundation:** Tỷ lệ tăng trưởng kỳ hợp kép logarit của vốn; định lý Kelly từ lý thuyết thông tin (Shannon) ứng dụng vào giao dịch.
- **assumptions:**
  - Phân phối lợi nhuận Gaussian (cho công thức đóng f = m/s²).
  - Lãi suất excess có mean m và variance s² ổn định.
  - Tất cả lợi nhuận được thuê tục lại (reinvested).
- **scope:** Vị thế đòn bẩy, phân bổ vốn giữa các chiến lược/danh mục (F = C⁻¹M cho nhiều danh mục).
- **limitations:** Rất nhạy với estimation error (mean overestimated hoặc variance underestimated → đòn bẩy quá cao → rủi rơi); Gaussian assumption thường sai (heavy tails, black swans); Kelly là upper bound, không phải mức phải dùng; half-Kelly khuyên dùng.
- **related_theories:** THY-001 (MPT), THY-008 (VaR)
- **alternative_approaches:** Half-Kelly, drift-based sizing (Finora hiện tại), CPPI, stop loss
- **source_traceability:**
  - `Chan, Algorithmic Trading, Ch.8 §Kelly, book p172 = PDF p190, VERIFIED` — f = m/s² (8.1), half-Kelly, upper bound; F = C⁻¹M (8.2).
- **evidence_ids:** `BR-02-chan-Kelly-001`

### THY-010 DCF / Gordon Growth Terminal Value
- **name:** Discounted Cash Flow (DCF) & Gordon Growth Terminal Value
- **purpose:** Định giá doanh nghiệp bằng giá trị hiện tại của dòng tiền tự do tương lai chiết khấu theo WACC; ước lượng giá trị cuối bằng mô hình Gordon tăng trưởng constant.
- **theoretical_foundation:** Giá trị tài sản = giá trị hiện tại của dòng tiền tự do tương lai; WACC là tỷ lệ chiết khấu rủi ro phù hợp với rủi ro của FCF; terminal value mô hình tăng trưởng vĩnh viễn g.
- **assumptions:**
  - FCF có thể ước lượng từ consolidated statement of cash flows hoặc pro forma statements.
  - WACC ổn định trong khoảng dự báo.
  - Tốc độ tăng trưởng vĩnh viễn g < WACC (để denominators dương).
- **scope:** Đánh giá doanh nghiệp, DCF model, terminal value.
- **limitations:** Rất nhạy với WACC và g (giá trị cuối chiếm phần lớn tổng giá trị); pro forma statements cần nhất quán; không bắt được sự thay đổi cấu trúc vốn.
- **related_theories:** THY-002 (CAPM/WACC), THY-001 (MPT)
- **alternative_approaches:** Multiples valuation, book value approach, efficient markets approach
- **source_traceability:**
  - `Benninga 5th, Ch.2 §2.5-2.6, PDF pp.89-90, 102-103, VERIFIED` — EV = PV of FCFs @ WACC, FCF từ consolidated CFS.
  - `Benninga 5th, Ch.3 §3.6 + Abnormal Growth, PDF pp.110, 123, VERIFIED` — Gordon TV, rE = D/P0 + g.
- **evidence_ids:** `BR-02-benninga5-DCF-001`, `BR-02-benninga5-GordonTV-001`

---

## 3. Thống kê theory

| Chỉ số | Số lượng |
|--------|----------|
| Total theory đã đăng ký | 10 |
| VERIFIED | 9 (THY-001, THY-002, THY-003, THY-004, THY-006, THY-007, THY-008, THY-009, THY-010) |
| TOC_ONLY | 1 (THY-005 EMH — Elton Ch.17, content chưa đọc) |
| UNVERIFIED | 0 |

> 2026-11-14: THY-003 (Single-Index, Elton Ch.7 pp.126-129) và THY-004 (APT, Elton Ch.16 pp.364-367) đã đọc nội dung trực tiếp → VERIFIED. THY-005 (EMH, Elton Ch.17) vẫn TOC_ONLY vì chưa đọc nội dung chương (không flip khi chưa đọc — chống fabrication).
