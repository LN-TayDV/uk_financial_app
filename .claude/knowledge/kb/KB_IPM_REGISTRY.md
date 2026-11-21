# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3h: IPM Registry — Investment Portfolio Management (tổng hợp xuyên sách)

> **Nguồn:** `.claude/knowledge/books/` (PDF gốc READ-ONLY, TXT là bản trích xuất phục vụ tra cứu) + `.claude/knowledge/kb/` (KB_CONCEPT_REGISTRY.md, KB_THEORY_REGISTRY.md, KB_FORMULA_REGISTRY.md, KB_METHOD_REGISTRY.md, KB_KNOWLEDGE_GRAPH.md, KB_FINORA_DOMAIN_MAPPING.md).
> **Quy tắc:** SÁCH LÀ SÁCH – TEXT LÀ TEXT – KIẾN THỨC LÀ KIẾN THỨC. PDF là nguồn sách gốc, TXT là bản trích xuất văn bản phục vụ tra cứu, không tính TXT thành sách độc lập. Mỗi kiến thức phải có `knowledge_id`, `concept_name`, `definition`, `theory`, `assumptions`, `methodology`, `formula`, `variables`, `data_requirements`, `calculation_logic`, `interpretation`, `business_application`, `decision_support`, `limitations`, `source_traceability` (cuốn/chapter/trang + evidence_id). Khai báo rõ mức xác minh: VERIFIED / DERIVED / FINANCIAL_REFERENCE / MOCK / UNVERIFIED / DOMAIN_GAP / UNKNOWN.
> **Phân loại:** IPM-A1 Investment Theory, IPM-A2 Portfolio Construction, IPM-A3 Portfolio Risk Management, IPM-A4 Active Portfolio Management, IPM-A5 Quantitative & Algorithmic Investment, IPM-A6 Portfolio Performance & Monitoring.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_IPM_REGISTRY.md`.

---

## 1. IPM-A1: Investment Theory

### IPM-A1-001 Risk and Return (Rủi ro và lợi nhuận)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A1-001 |
| `concept_name` | Risk and Return / Rủi ro và lợi nhuận |
| `definition` | Lợi nhuận là mức tăng của tài sản theo thời gian; rủi ro là độ phân tán (độ lệch chuẩn) của lợi nhuận về giá trị kỳ vọng. Mối quan hệ: kỳ vọng lợi nhuận cao hơn đi kèm rủi ro cao hơn. |
| `theory` | Modern Portfolio Theory (Markowitz); Capital Asset Pricing Model (CAPM) |
| `assumptions` | Lợi nhuận có phân phối known; nhà đầu tư hated rủi ro (risk-averse); rủi ro đo bằng độ lệch chuẩn hoặc variance |
| `methodology` | Tính E(R) = Σ p_j·R_j; Var(R) = Σ p_j·(R_j − E(R))²; σ = √Var(R) |
| `formula` | E(R_i) = Σ p_j × R_ij ; σ²_i = Σ p_j × (R_ij − E(R_i))² ; σ_i = √σ²_i |
| `variables` | p_j (xác suất của kết quả j, không đơn vị); R_ij (lợi nhuận của tài sản i trong kết quả j, %); E(R_i) (lợi nhuận kỳ vọng, %); σ²_i (phương sai, %²); σ_i (độ lệch chuẩn, %) |
| `data_requirements` | Lịch sử lợi nhuận của tài sản; xác suất hoặc trọng số của từng kịch bản |
| `calculation_logic` | Trung bình cộng có trọng số của các kết quả khả thi; phương sai tính từ độ lệch từng kết quả so với trung bình |
| `interpretation` | E(R) cao hơn = hứa hẹn lợi hơn; σ cao hơn = rủi ro cao hơn; nhà đầu tư cân bằng hai chiều thông qua hàm tiện ích |
| `business_application` | Xây dựng danh mục đầu tư; chọn tài sản phù hợp với ngưỡng rủi ro chấp nhận được |
| `decision_support` | Hỗ trợ quyết định giao dịch mua/bán dựa trên tỷ lệ lợi nhuận/rủi ro |
| `limitations` | Giả định phân phối known có thể sai (heavy tails); σ không bắt được rủi ro tails (cần VaR/CVaR bổ sung) |
| `source_traceability` | Elton/Gruber/Brown/Goetzmann, MPT 9th, Ch.4 (pp.42-45, TOC); Theory_and_Practice_06_01, p.10-11 (Risk); VERIFIED (TOC) |

### IPM-A1-002 Modern Portfolio Theory / Mean-Variance Framework

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A1-002 |
| `concept_name` | Modern Portfolio Theory / Mean-Variance Framework / Lý thuyết danh mục hiện đại |
| `definition` | Lý thuyết xây dựng danh mục hiệu quả (efficient frontier) bằng cách tối ưu hóa trade-off giữa lợi nhuận kỳ vọng và rủi ro (phương sai/dộ lệch chuẩn); cho phép diversification giảm rủi ro danh mục khi tài sản không tương quan hoàn toàn. |
| `theory` | Markowitz (1952) Mean-Variance Optimization |
| `assumptions` | Lợi nhuận phân phối chuẩn (mean & variance chứa đủ thông tin); nhà đầu tư fully invested (tổng trọng số = 1); khoảng thời gian giữ một kỳ; tham số known & ổn định |
| `methodology` | Xác định efficient frontier qua tối ưu hóa phương sai với ràng buộc return mục tiêu; chọn danh mục tối ưu theo hàm tiện ích/CML |
| `formula` | E(R_P) = X_A·E(R_A) + X_B·E(R_B) ; σ²_P = X_A²·σ²_A + X_B²·σ²_B + 2·X_A·X_B·σ_AB ; σ_AB = ρ_AB·σ_A·σ_B ; X_A + X_B = 1 |
| `variables` | X_A, X_B (trọng số, %); E(R_A), E(R_B) (lợi nhuận kỳ vọng, %); σ_A, σ_B (độ lệch chuẩn, %); ρ_AB (hệ số tương quan, [-1,+1]); σ_AB (đồng phương sai, %²) |
| `data_requirements` | Lợi nhuận kỳ vọng μ; ma trận covariance Σ; ràng buộc trọng số |
| `calculation_logic` | Min Var(r_p) = xᵀSx subject to xᵀμ = target return, 1ᵀx = 1; GMVP x = S⁻¹1/(1ᵀS⁻¹1) |
| `interpretation` | Mỗi điểm trên frontier là danh mục không bị chi phối; CML cho danh mục kết hợp với tài sản không rủi ro |
| `business_application` | Tối ưu hóa danh mục đầu tư; asset allocation; chọn danh mục theo ngưỡng rủi ro |
| `decision_support` | Hỗ trợ quyết định phân bổ vốn giữa các tài sản |
| `limitations` | Nhạy với estimation error của μ & Σ; Σ mẫu ổn định yếu khi N lớn; Gaussian assumption |
| `source_traceability` | Elton … MPT 9th, Ch.4-9 (pp.42-204, VERIFIED parts); Benninga 4th, Ch.8-10 (pp.197-267, VERIFIED); Palomar, Ch.7 (MVP, Max Sharpe, Utility-Based, TOC) |

### IPM-A1-003 CAPM (Capital Asset Pricing Model)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A1-003 |
| `concept_name` | Capital Asset Pricing Model / CAPM / Mô hình định giá tài sản thanh khoản |
| `definition` | r_E = rf + β·(E(r_M) − rf), chi phí cổ phần = lãi suất không rủi ro + beta × thị phần rủi ro thị trường. Beta đo rủi ro hệ thống so với thị trường. |
| `theory` | CAPM (Sharpe, Lintner, Mossin) |
| `assumptions` | Nhà đầu tư đa dạng hóa hoàn toàn (market portfolio); rủi ro không hệ thống không được bồi thường; beta ổn định ước lượng được; lãi suất không rủi ro có thể vay/mua không giới hạn |
| `methodology` | Ước lượng beta bằng hồi quy lợi nhuận tài sản lên lợi nhuận thị trường; tính r_E bằng CAPM |
| `formula` | r_E = rf + β·(E(r_M) − rf) = rf + β·MRP |
| `variables` | r_E (chi phí cổ phần, %); rf (lãi suất không rủi ro, %); β (hệ số beta, không đơn vị); E(r_M) (lợi nhuận kỳ vọng thị trường, %); MRP = E(r_M) − rf (thị phần rủi ro thị trường, %) |
| `data_requirements` | Lịch sử lợi nhuận tài sản và thị trường; lãi suất không rủi ro; thị phần rủi ro thị trường |
| `calculation_logic` | Hồi quy r_i = α + β·r_M + ε; lấy slope làm β; áp dụng công thức CAPM |
| `interpretation` | Beta = 1 → r_E = E(r_M); Beta = 0 → r_E = rf; Beta > 1 → r_E > E(r_M) (tài sản đòi hỏi lợi nhuận cao hơn thị trường) |
| `business_application` | Ước lượng chi phí cổ phần cho WACC; SML; đánh giá hiệu suất (Jensen's alpha ngầm định) |
| `decision_support` | Hỗ trợ quyết định đầu tư dựa trên So sánh expected return vs CAPM required return |
| `limitations` | Beta không ổn định theo thời gian; thực nghiệm CAPM có preserve; không giải thích anomaly (size, value, momentum) |
| `source_traceability` | Elton … Ch.13 (TOC); Benninga 5th, Ch.3 §3.7-3.8 (PDF p111, VERIFIED); Active Portfolio Management (notes Yan), Ch.2 (CAPM expected returns, VERIFIED) |

### IPM-A1-004 APT (Arbitrage Pricing Theory)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A1-004 |
| `concept_name` | Arbitrage Pricing Theory / APT / Lý thuyết định giá chênh lệch khớp lệnh |
| `definition` | Mô hình định giá đa yếu tố: lợi nhuận dự kiến của tài sản là hàm tuyến tính của các factor betas với các factor risk premium; mỗi yếu tố có risk premium riêng. |
| `theory` | APT (Ross, 1976) |
| `assumptions` | Có nhiều yếu tố宏 quan hệ ảnh hưởng lợi nhuận; không có cơ hội arbitrage; thành phần idiosyncratic bị đa dạng hóa biến mất |
| `methodology` | Xác định các yếu tố rủi ro (term structure, credit risk, FX carry, value, size, momentum, volatility, liquidity, inflation, GDP, equity risk premium); ước lượng factor betas và premiums |
| `formula` | E(R_i) = rf + Σ β_ik·λ_k (k = 1..K yếu tố) |
| `variables` | E(R_i) (lợi nhuận kỳ vọng tài sản i, %); rf (lãi suất không rủi ro, %); β_ik (beta của tài sản i đối với yếu tố k, không đơn vị); λ_k (risk premium của yếu tố k, %) |
| `data_requirements` | Lịch sử lợi nhuận tài sản; dữ liệu các yếu tố rủi ro (macro, fundamental, statistical) |
| `calculation_logic` | Hồi quy đa yếu tố: r_i = α + Σ β_ik·f_k + ε; ước lượng λ_k từ factor returns |
| `interpretation` | Mỗi factor beta đo độ nhạy của tài sản đối với một nguồn rủi ro hệ thống; premium là bồi thường cho rủi ro đó |
| `business_application` | Đánh giá tài sản đa yếu tố; xây dựng danh mục theo nhiều nguồn rủi ro |
| `decision_support` | Hỗ trợ quyết định định giá tài sản khi CAPM đơn yếu tố không đủ |
| `limitations` | Không chỉ định rõ các yếu tố nào (cần xác định thực nghiệm); yếu tố có thể thay đổi theo thời gian; ước lượng factor premium khó khăn |
| `source_traceability` | Elton … Ch.16 (TOC); Active Portfolio Management (notes Yan), Ch.7 (APT expected returns, TOC) |

---

## 2. IPM-A2: Portfolio Construction

### IPM-A2-001 Asset Allocation (Phân bổ tài sản)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A2-001 |
| `concept_name` | Asset Allocation / Phân bổ tài sản |
| `definition` | Quyết định tỷ trọng vốn phân bổ vào các lớp tài sản (cổ phiếu, trái phiếu, tiền tệ, bất động sản, hàng hóa, v.v.) để đạt được mục tiêu lợi nhuận/rủi ro của danh mục. |
| `theory` | Modern Portfolio Theory; Prudent Investor Rule; Merton's intertemporal portfolio choice |
| `assumptions` | Các lớp tài sản có đặc tính lợi nhuận/rủi ro khác nhau; tương quan giữa các lớp < 1 (có lợi từ diversification); mục tiêu và ràng buộc của nhà đầu tư known |
| `methodology` | Xác định mục tiêu đầu tư; phân loại ràng buộc; chọn các lớp tài sản; xác định trọng số mục tiêu; tái cân bằng định kỳ |
| `formula` | Σ w_i = 1 ; R_p = Σ w_i·R_i ; σ²_p = Σ Σ w_i·w_j·σ_ij |
| `variables` | w_i (trọng số của tài sản/i lớp tài sản i, %, tổng = 100%); R_i (lợi nhuận của tài sản i, %); σ_ij (covariance giữa i và j, %²) |
| `data_requirements` | Lịch sử lợi nhuận các lớp tài sản; ma trận covariance; mục tiêu và ràng buộc nhà đầu tư |
| `calculation_logic` | Tối ưu hóa Sharpe ratio hoặc hàm tiện ích under ràng buộc trọng số; tái cân bằng khi trọng số thực tế lệch vượt ngưỡng |
| `interpretation` | Phân bổ tài sản quyết định phần lớn biến động lợi nhuaran danh mục (Brinson, Hood, Beebower findings) |
| `business_application` | Xây dựng danh mục đầu tư theo mục tiêu và ràng buộc của khách hàng |
| `decision_support` | Hỗ trợ quyết định phân bổ vốn giữa các lớp tài sản; theo dõi phân bổ thực tế vs mục tiêu |
| `limitations` | Cần dữ liệu lịch sử đủ dài; tương quan có thể thay đổi trong khủng hoảng (correlation breakdown) |
| `source_traceability` | Theory_and_Practice_06_01, p.15 (Asset Allocation); Elton … Ch.4-9; Palomar, Ch.6 (Portfolio Basics, TOC) |

### IPM-A2-002 Portfolio Optimization (Tối ưu hóa danh mục)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A2-002 |
| `concept_name` | Portfolio Optimization / Tối ưu hóa danh mục |
| `definition` | Quy trình chọn trọng số danh mục để tối đa hóa hàm mục tiêu (lợi nhuận, Sharpe ratio, tiện ích) under các ràng buộc (trọng số tổng = 1, short sale, giới hạn tập trung, rủi ro tối đa). |
| `theory` | Markowitz Mean-Variance Optimization; Palomar convex/nonconvex formulations |
| `assumptions` | μ và Σ known hoặc estimable; ràng buộc known; hàm mục tiêu known |
| `methodology` | Formulize bài toán tối ưu hóa (convex nếu mục tiêu là variance và ràng buộc tuyến tính); dùng solver mature (interior-point, gradient, v.v.) |
| `formula` | Max wᵀμ − (λ/2)·wᵀΣw subject to 1ᵀw = 1, w ≥ 0 (long-only); hoặc Min wᵀΣw subject to wᵀμ = target, 1ᵀw = 1 |
| `variables` | w (vector trọng số, %); μ (vector lợi nhuận kỳ vọng, %); Σ (ma trận covariance, %²); λ (hệ số thục rủi ro, không đơn vị) |
| `data_requirements` | μ, Σ; ràng buộc (short sale allowed/not, min/max weight, concentration limits) |
| `calculation_logic` | Giải bài toán QP (quadratic programming) hoặc convex optimization; ra trọng số tối ưu w* |
| `interpretation` | w* là danh mục hiệu quả trên frontier; λ cao hơn → danh mục bảo thủ hơn (ít rủi ro hơn) |
| `business_application` | Tối ưu hóa danh mục đầu tư; rebalancing;构建 danh mục theo mục tiêu rủi ro/lợi nhuận |
| `decision_support` | Hỗ trợ quyết định trọng số từng tài sản trong danh mục |
| `limitations` | Nhạy với estimation error của μ & Σ; Σ mẫu ổn định yếu; cần shrinkage/alternative covariance khi N lớn |
| `source_traceability` | Elton … Ch.6 (computational procedures, TOC); Benninga 4th, Ch.9-10; Palomar, Ch.7 (MVP, Max Sharpe, Utility-Based, Universal Algorithm, TOC) |

### IPM-A2-003 Risk Parity Portfolio (Danh mục cân bằng rủi ro)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A2-003 |
| `concept_name` | Risk Parity Portfolio / Danh mục cân bằng rủi ro |
| `definition` | Thiết kế phân bổ sao cho mỗi tài sản/lớp tài sản đóng góp cùng mức rủi ro vào tổng danh mục (phân bổ theo rủi ro, không phải theo tiền). |
| `theory` | Risk diversification (khác dollar diversification) |
| `assumptions` | Covariance matrix known và ổn định; optimization feasible |
| `methodology` | Tối ưu hóa sao cho risk contribution_i = total risk / N (hoặc mục tiêu); dùng solver convex/nonconvex |
| `formula` | Risk contribution_i = x_i · (Σx)_i / σ_p ; đáp ứng risk contribution_i = target |
| `variables` | x_i (trọng số tài sản i, %); (Σx)_i (phần tử i của Σx, %); σ_p (độ lệch chuẩn danh mục, %); risk contribution_i (đóng góp rủi ro của i, %) |
| `data_requirements` | Covariance matrix Σ; target risk contribution per asset |
| `calculation_logic` | Tính risk contribution từ Σ và w; điều chỉnh w sao cho các risk contribution bằng nhau |
| `interpretation` | Mỗi tài sản chịu cùng mức rủi ro, giảm sự trị đo của tài sản biến động cao trong tổng rủi ro |
| `business_application` | Asset allocation theo rủi ro; PFL-002f/001 chưa model → reference only |
| `decision_support` | Hỗ trợ quyết định phân bổ vốn dựa trên đóng góp rủi ro |
| `limitations` | Cần covariance matrix ổn định; Finora chưa model risk allocation (value-based, Σ=100% → NOT_APPLICABLE) |
| `source_traceability` | Palomar, Ch.11 §11.2 (book p292 = PDF p308, VERIFIED) |

---

## 3. IPM-A3: Portfolio Risk Management

### IPM-A3-001 Value at Risk (VaR)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A3-001 |
| `concept_name` | Value at Risk / VaR / Giá trị rủi ro |
| `definition` | VaR là ngưỡng lỗ xuống dưới mức tin cậy α; cách phi tham số dùng lower-tail order statistic r(np) ước lượng p-th quantile của phân phối lợi nhuận thực nghiệm, không đặt giả định phân phối cụ thể. |
| `theory` | VaR theory; Extreme Value Theory |
| `assumptions` | Lịch sử quan sát đại diện cho tương lai; lower-tail order statistic r(np) ước lượng p-th quantile nhất quán |
| `methodology` | Sắp xếp lợi nhuaran tăng dần; lấy lower-tail order statistic r(np) làm VaR; CVaR = trung bình các giá trị dưới VaR (tail mean) |
| `formula` | VaR = lower-tail order statistic r(np) ; CVaR = E[lỗ | lỗ > VaR] |
| `variables` | r(np) (order statistic, %); p (mức tin cậy, %); n (số quan sát); VaR (ngưỡng lỗ, %); CVaR (giá trị kỳ vọng lỗ tail, %) |
| `data_requirements` | Lịch sử lợi nhuaran/lỗ của danh mục (T quan sát); mức tin cậy p (ví dụ 95%, 99%) |
| `calculation_logic` | Sắp xếp lợi nhuaran; lấy giá trị ở vị trí np từ dưới; CVaR = trung bình các giá trị dưới VaR |
| `interpretation` | VaR là ngưỡng lỗ không vượt qua với xác suất p; CVaR mô tả severity lỗ vượt quá VaR |
| `business_application` | Giới hạn rủi ro; monitoring rủi ro danh mục; risk limit setting |
| `decision_support` | Hỗ trợ quyết định giới hạn rủi ro cho danh mục; cảnh báo khi breach |
| `limitations` | VaR không subadditive (không khuyến khích diversification); không mô tả severity (cần CVaR); phụ thuộc vào khoảng lịch sử |
| `source_traceability` | Tsay … Ch.7 §7.4 (book pp.298-299 = PDF pp.323-324, VERIFIED); Palomar Ch.6 §6.3.10 (CVaR, VERIFIED) |

### IPM-A3-002 Maximum Drawdown (Max-DD)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A3-002 |
| `concept_name` | Maximum Drawdown / Max-DD / Lãi sụt tối đa |
| `definition` | Suy giảm tối đa từ đỉnh lịch sử (high-water mark) của NAV tích lũy; path-dependent measure. |
| `theory` | Drawdown theory; path-dependent risk measure |
| `assumptions` | Lịch sử NAV known |
| `methodology` | Tính D(t) = HWM(t) − NAV(t), HWM(t) = max{NAV(τ), τ∈[0,t]}; Max-DD = max{normalized D(t), t} |
| `formula` | D(t) = HWM(t) − NAV(t) ; HWM(t) = max{NAV(τ), τ∈[0,t]} ; Max-DD = max{normalized D(t), t} |
| `variables` | NAV(t) (giá trị danh mục tại t, đơn vị tiền tệ); HWM (high-water mark, đơn vị tiền tệ); D(t) (drawdown tại t, đơn vị tiền tệ); Max-DD (lãi sụt tối đa, %) |
| `data_requirements` | Lịch sử NAV của danh mục |
| `calculation_logic` | Cập nhật HWM khi NAV đạt đỉnh mới; tính D(t) mỗi kỳ; lấy max của D(t) |
| `interpretation` | Max-DD là rủi ro tuyệt đối (suy giảm từ đỉnh lịch sử), path-dependent (thứ tự kết quả quan trọng) |
| `business_application` | Ràng buộc rủi ro; đánh giá hiệu suất; CPPI cap |
| `decision_support` | Hỗ trợ quyết định giới hạn đòn bẩy; dừng giao dịch khi Max-DD vượt ngưỡng |
| `limitations` | Path-dependent; backward-looking; không phân biệt thời gian hồi phục (calmar ratio cần thêm) |
| `source_traceability` | Chan … Ch.8 §8.2 (book pp.197-198, VERIFIED); Palomar Ch.6 §6.3.11 (book pp.161-162 = PDF pp.177-178, VERIFIED) |

### IPM-A3-003 Sharpe Ratio & Treynor Measure

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A3-003 |
| `concept_name` | Sharpe Ratio & Treynor Measure / Tỷ lệ Sharpe và Chỉ số Treynor |
| `definition` | Sharpe = (E(R_p) − rf) / σ_p (excess return chia độ lệch chuẩn tổng quát); Treynor = (E(R_p) − rf) / β (excess return chia beta). Sharpe dùng total σ, Treynor dùng β (rủi ro hệ thống). |
| `theory` | Performance evaluation; risk-adjusted return |
| `assumptions` | rf known; σ_p hoặc β estimable; danh mục known |
| `methodology` | Tính excess return của danh mục; chia cho σ_p (Sharpe) hoặc β (Treynor); annualized dùng √n scaling |
| `formula` | SR = (wᵀμ − rf) / √(wᵀΣw) ; SR_annual = SR × √n ; Treynor = (E(R_p) − Rf) / β |
| `variables` | w (trọng số, %); μ (mean returns, %); rf (lãi suất không rủi ro, %); Σ (covariance matrix, %²); β (beta, không đơn vị); n (số kỳ trên năm) |
| `data_requirements` | Lợi nhuaran danh mục; rf; σ_p hoặc β |
| `calculation_logic` | Tính excess return; chia cho volatility (Sharpe) hoặc beta (Treynor); annualize nếu cần |
| `interpretation` | Sharpe cao hơn = hiệu quả rủi ro-lợi nhuận tốt hơn (theo total risk); Treynor cao hơn = hiệu quả tốt hơn (theo systematic risk, chỉ ý nghĩa khi đa dạng hóa tốt) |
| `business_application` | Đánh giá hiệu suất theo rủi ro; so sánh các danh mục/quản lý |
| `decision_support` | Hỗ trợ quyết định chọn quản lý/danh mục dựa trên risk-adjusted performance |
| `limitations` | Sharpe không phân biệt upside/downside volatility (Sortino/CVaR cải thiện); Treynor chỉ ý nghĩa khi đa dạng hóa tốt |
| `source_traceability` | Elton … Ch.26 (Sharpe p682, Treynor p684, VERIFIED); Palomar Ch.6 §6.3.4 (Sharpe, book p158 = PDF p174, VERIFIED) |

---

## 4. IPM-A4: Active Portfolio Management

### IPM-A4-001 Information Ratio (IR)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A4-001 |
| `concept_name` | Information Ratio / IR / Tỷ lệ thông tin |
| `definition` | IR = expected annual residual return / annual volatility of residual return (active risk); đo cơ hội quản lý chủ động; ex-ante IR xác định residual frontier của quản lý so với benchmark. |
| `theory` | Fundamental Law of Active Management (Grinold & Kahn) |
| `assumptions` | Benchmark known; residual return calculable; residual return not correlated with benchmark |
| `methodology` | Tính residual return = r_p − r_B; tính active risk = Std(residual return); IR = E(residual return) / active risk |
| `formula` | IR = expected annual residual return / annual volatility of residual return ; IR increases with √time |
| `variables` | IR (không đơn vị); residual return (lợi nhuaran dư so với benchmark, %); active risk (độ lệch chuẩn của active return, %) |
| `data_requirements` | Lợi nhuaran danh mục và benchmark; benchmark known |
| `calculation_logic` | Tính active return; tính độ lệch chuẩn của active return; chia expected annual residual return cho annual volatility |
| `interpretation` | IR lớn hơn = cơ hội quản lý chủ động lớn hơn; ex-ante IR xác định residual frontier; reasonable ex-ante IR từ 0.5 đến 1.0 |
| `business_application` | Đánh giá hiệu quả chủ động; phân bổ rủi ro chủ động |
| `decision_support` | Hỗ trợ quyết định phân bổ vốn cho các chiến lược chủ động |
| `limitations` | IR có thể âm (ex-post); IC khó ước lượng chính xác; không model chi phí giao dịch |
| `source_traceability` | Grinold & Kahn, Active Portfolio Management (notes Yan), Ch.5 (pp.6-8, VERIFIED) |

### IPM-A4-002 Fundamental Law of Active Management

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A4-002 |
| `concept_name` | Fundamental Law of Active Management / Luật cơ bản quản lý chủ động |
| `definition` | IR = IC × BR (Information Coefficient × Breadth); IR² = TDC × IC² (additive in square IR); giá trị cao nhất ∝ IR². |
| `theory` | Grinold & Kahn Fundamental Law |
| `assumptions` | IC > 0 (kỹ năng dự báo); Breadth ≥ 1 (số lần độc lập sử dụng kỹ năng trong năm) |
| `methodology` | Tính IC = tương quan giữa dự báo và lợi nhuaran thực tế; Breadth = số lần độc lập sử dụng kỹ năng/năm; IR = IC × BR |
| `formula` | IR = IC × BR ; IR² = TDC × IC² |
| `variables` | IR (không đơn vị); IC (tương quan dự báo vs thực tế, [-1,+1]); Breadth (số lần, không đơn vị); TDC (transfer coefficient, [-1,+1]) |
| `data_requirements` | Dự báo residual return; actual residual return (cho IC); số lần áp dụng kỹ năng (Breadth) |
| `calculation_logic` | Tính IC từ tương quan dự báo-thực tế; tính Breadth; tính IR = IC × BR |
| `interpretation` | Hai nguồn của IR: IC (kỹ năng dự báo) và Breadth (tần suất áp dụng); giá trị tăng theo bình phương IR |
| `business_application` | Phân tích cơ hội quản lý chủ động; hiệu suất vs benchmark |
| `decision_support` | Hỗ trợ quyết định độ aggressiveness của quản lý chủ động |
| `limitations` | IC khó ước lượng chính xác; Breadth thường overestimated; residual uncorrelated với benchmark có thể sai |
| `source_traceability` | Grinold & Kahn … Ch.6 (pp.9-10, VERIFIED) |

---

## 5. IPM-A5: Quantitative & Algorithmic Investment

### IPM-A5-001 Kelly Formula / Optimal Leverage

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A5-001 |
| `concept_name` | Kelly Formula / Công thức Kelly / Đòn bẩy tối đa |
| `definition` | f = m/s² (Gaussian), where m = mean excess return, s² = variance of excess returns; gives highest compounded growth rate; best viewed as upper bound; half-Kelly khuyên dùng; multi-portfolio F = C⁻¹M. |
| `theory` | Kelly Criterion (Shannon information theory applied to gambling/trading) |
| `assumptions` | Phân phối Gaussian; mean & variance ổn định ước lượng được; tất cả lợi nhuaran được thuê tục lại |
| `methodology` | Tính f = m/s²; nếu f > Fmax → giới hạn tại Fmax; half-Kelly (f/2) khuyên dùng; multi-portfolio F = C⁻¹M |
| `formula` | f = m/s² ; F = C⁻¹M (multi-portfolio) |
| `variables` | f (đòn bẩy tối đa, không đơn vị); m (mean excess return, %); s² (variance of excess returns, %²); C (covariance matrix, %²); M (mean excess returns vector, %) |
| `data_requirements` | Mean và variance của excess returns (hoặc covariance matrix và mean excess returns vector cho multi-portfolio) |
| `calculation_logic` | Tính f = m/s²; kiểm tra Fmax; áp dụng half-Kelly nếu cần |
| `interpretation` | Kelly tạo highest compounded growth rate nhưng rất nhạy với estimation error; overestimated mean hoặc underestimated variance → ruin; nên dùng làm upper bound hoặc half-Kelly |
| `business_application` | Vị thế đòn bẩy; phân bổ vốn giữa các chiến lược/danh mục |
| `decision_support` | Hỗ trợ quyết định đòn bẩy và phân bổ vốn |
| `limitations` | Gaussian assumption thường sai (heavy tails, black swans); estimation error khốc liệt; Finora dùng drift-based (không phải Kelly → DOMAIN_GAP) |
| `source_traceability` | Chan, Algorithmic Trading, Ch.8 §Kelly (book p172 = PDF p190, VERIFIED) |

### IPM-A5-002 Backtesting & Automated Execution

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A5-002 |
| `concept_name` | Backtesting & Automated Execution / Backtest và thực thi tự động |
| `definition` | Kiểm tra chiến thuật giao dịch trên dữ liệu lịch sử trước khi triển khai thực tế, tránh các sai lầm backtest (look-ahead bias, survivorship bias, data-snooping bias). |
| `theory` | Backtesting theory; statistical significance testing |
| `assumptions` | Không look-ahead bias; không survivorship bias; không data-snooping; primary vs consolidated prices rõ ràng |
| `methodology` | Chạy chiến thuật trên dữ liệu lịch sử; tính các chỉ số hiệu suất (return, Sharpe, drawdown); kiểm định ý nghĩa thống kê; sensitivity với chi phí & slippage |
| `formula` | Return danh mục; Sharpe; Max-DD; t-stat, p-value |
| `variables` | Return (lợi nhuaran, %); Sharpe (không đơn vị); Max-DD (%); t-stat, p-value (không đơn vị) |
| `data_requirements` | Lịch sử giá (tick/bar); quy tắc sinh tín hiệu; chi phí giao dịch; ràng buộc short sale |
| `calculation_logic` | Chạy backtest; tính các chỉ số; kiểm định ý nghĩa thống kê |
| `interpretation` | Backtest tốt không đảm bảo thực tế tốt (overfitting, regime shift); cần out-of-sample & walk-forward validation |
| `business_application` | Xác thực chiến thuật giao dịch; backtest engine |
| `decision_support` | Hỗ trợ quyết định triển khai chiến thuật giao dịch |
| `limitations` | Look-ahead/survivorship/data-snooping bias có thể làm lợi nhuaran ảo; regime shift làm lịch sử không đại diện tương lai |
| `source_traceability` | Chan … Ch.1 (book pp.1-38, VERIFIED) |

---

## 6. IPM-A6: Portfolio Performance & Monitoring

### IPM-A6-001 Performance Attribution (Phân rã hiệu quả)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | IPM-A6-001 |
| `concept_name` | Performance Attribution / Phân rã hiệu quả |
| `definition` | Phân rã lợi nhuaran thành các thành phần: allocation effect, selection effect, interaction effect; so sánh với benchmark. |
| `theory` | Brinson, Hood, Beebower (1986); performance attribution theory |
| `assumptions` | Benchmark known; weights and returns known for portfolio and benchmark |
| `methodology` | Tính attribution effects dựa trên trọng số và lợi nhuaran của portfolio vs benchmark |
| `formula` | Allocation Effect = Σ (w_p,i − w_b,i)·R_b,i ; Selection Effect = Σ w_b,i·(R_p,i − R_b,i) ; Interaction = Σ (w_p,i − w_b,i)·(R_p,i − R_b,i) |
| `variables` | w_p,i, w_b,i (trọng số portfolio và benchmark của tài sản i, %); R_p,i, R_b,i (lợi nhuaran portfolio và benchmark của tài sản i, %) |
| `data_requirements` | Trọng số và lợi nhuaran của portfolio và benchmark theo từng tài sản |
| `calculation_logic` | Tính từng hiệu ứng cho mỗi tài sản; tổng các hiệu ứng = excess return của portfolio so với benchmark |
| `interpretation` | Allocation effect =价值 của phân bổ tài sản; Selection effect =价值 của chọn mã; Interaction = sự tương tác giữa hai |
| `business_application` | Đánh giá hiệu quả quản lý chủ động; phân tích đóng góp của từng tài sản |
| `decision_support` | Hỗ trợ quyết định điều chỉnh phân bổ và chọn mã |
| `limitations` | Cần dữ liệu chi tiết theo từng tài sản; benchmark phải phù hợp |
| `source_traceability` | Elton … Ch.26 (performance evaluation, TOC); Theory_and_Practice_06_01 (evaluating active manager performance, TOC) |

---

## 7. IPM Knowledge Gap Register

| Gap ID | Mô tả | Knowledge ID | Domain | Hành động |
|--------|-------|--------------|--------|-----------|
| IPM-GAP-001 | Kelly vs Drift-based position sizing | IPM-A5-001 | `trading`/`risk` | DOMAIN_GAP, không ép Kelly vào Finora (drift-based đã triển khai) |
| IPM-GAP-002 | Risk Parity allocation | IPM-A2-003 | `portfolio` | Reference only, Finora value-based (Σ=100%) |
| IPM-GAP-003 | CVaR optimization | IPM-A3-001 | `risk` | Tham chiếu, chưa triển khai |
