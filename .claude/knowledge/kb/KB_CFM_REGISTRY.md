# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3i: CFM Registry — Corporate Financial Management (tổng hợp xuyên sách)

> **Nguồn:** `.claude/knowledge/books/` (PDF gốc READ-ONLY, TXT là bản trích xuất phục vụ tra cứu) + `.claude/knowledge/kb/` (KB_CONCEPT_REGISTRY.md, KB_THEORY_REGISTRY.md, KB_FORMULA_REGISTRY.md, KB_METHOD_REGISTRY.md, KB_KNOWLEDGE_GRAPH.md, KB_FINORA_DOMAIN_MAPPING.md).
> **Quy tắc:** SÁCH LÀ SÁCH – TEXT LÀ TEXT – KIẾN THỨC LÀ KIẾN THỨC. PDF là nguồn sách gốc, TXT là bản trích xuất văn bản phục vụ tra cứu, không tính TXT thành sách độc lập. Mỗi kiến thức phải có `knowledge_id`, `concept_name`, `definition`, `theory`, `assumptions`, `methodology`, `formula`, `variables`, `data_requirements`, `calculation_logic`, `interpretation`, `business_application`, `decision_support`, `limitations`, `source_traceability` (cuốn/chapter/trang + evidence_id). Khai báo rõ mức xác minh: VERIFIED / DERIVED / FINANCIAL_REFERENCE / MOCK / UNVERIFIED / DOMAIN_GAP / UNKNOWN.
> **Phân loại:** CFM-B1 Financial Statement Analysis, CFM-B2 Corporate Finance Theory, CFM-B3 Financial Planning & Analysis, CFM-B4 Corporate Valuation, CFM-B5 Treasury & Working Capital Management, CFM-B6 Corporate Risk Management, CFM-B7 Corporate Financial Decision Making.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_CFM_REGISTRY.md`.

---

## 1. CFM-B1: Financial Statement Analysis

### CFM-B1-001 Financial Statements (Báo cáo tài chính)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B1-001 |
| `concept_name` | Financial Statements / Báo cáo tài chính |
| `definition` | Bao gồm Income Statement (báo cáo kết quả kinh doanh), Balance Sheet (báo cáo tài sản), Cash Flow Statement (báo cáo dòng tiền). Là cơ sở phân tích tình hình tài chính của doanh nghiệp. |
| `theory` | Accounting theory; financial reporting standards (VAS/IFRS) |
| `assumptions` | Các báo cáo được lập theo nguyên tắc kế toán chính xác; dữ liệu nhất quán giữa các báo cáo |
| `methodology` | Lập các báo cáo từ sổ sách; chuẩn hóa (common-size statements); tính các tỷ số tài chính |
| `formula` | Common-size: Item_i / Total (hoặc Revenue cho Income Statement, Total Assets cho Balance Sheet) |
| `variables` | Item_i (giá trị của mục i, đơn vị tiền tệ); Total (giá trị tổng, đơn vị tiền tệ) |
| `data_requirements` | Dữ liệu sổ kế toán; báo cáo tài chính chính xác |
| `calculation_logic` | Tính tỷ lệ mỗi mục so với tổng; so sánh qua các kỳ |
| `interpretation` | Common-size giúp so sánh cấu trúc tài chính giữa các doanh nghiệp khác quy mô |
| `business_application` | Phân tích tình hình tài chính; lập báo cáo quản trị |
| `decision_support` | Hỗ trợ quyết định tài chính dựa trên tình hình báo cáo |
| `limitations` | Chỉ phản ảnh lịch sử; không bắt được hiện tại/tương lai; phụ thuộc vào chất lượng kế toán |
| `source_traceability` | Mayes & Shank, Financial Analysis with Microsoft Excel 7th, Ch.2 (basic financial statements, TOC); Benninga 5th, Ch.1 (basic financial analysis, TOC) |

### CFM-B1-002 DuPont ROE Analysis (Phân tích ROE theo DuPont)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B1-002 |
| `concept_name` | DuPont ROE Analysis / Phân tích ROE theo DuPont |
| `definition` | Phân rã ROE thành ba thành phần: Profit Margin × Asset Turnover × Equity Multiplier, giúp xác định nguồn gốc của ROE (lãi nhuận, hiệu quả sử dụng tài sản, đòn bẩy tài chính). |
| `theory` | DuPont analysis; extended DuPont method |
| `assumptions` | Dữ liệu báo cáo tài chính chính xác; các thành phần có thể tính riêng |
| `methodology` | Tính ROE = Net Income / Equity; phân rã thành Profit Margin × Asset Turnover × Equity Multiplier |
| `formula` | ROE = NI / Equity = (NI / Sales) × (Sales / Assets) × (Assets / Equity) = Profit Margin × Asset Turnover × Equity Multiplier |
| `variables` | NI (lợi nhuận sau thuế, đơn vị tiền tệ); Equity (vốn chủ sở hữu, đơn vị tiền tệ); Sales (doanh thu, đơn vị tiền tệ); Assets (tài sản, đơn vị tiền tệ); ROE (không đơn vị, %) |
| `data_requirements` | Income Statement (NI, Sales); Balance Sheet (Equity, Assets) |
| `calculation_logic` | Tính ba tỷ số riêng biệt; nhân chúng để có ROE; phân tích từng thành phần |
| `interpretation` | ROE cao có thể từ Profit Margin cao (lãi nhuận), Asset Turnover cao (hiệu quả sử dụng tài sản), hoặc Equity Multiplier cao (đòn bẩy tài chính) |
| `business_application` | Phân tích hiệu quả kinh doanh; so sánh doanh nghiệp; quản trị ROE |
| `decision_support` | Hỗ trợ quyết định cải thiện hiệu quả kinh doanh hoặc cấu trúc vốn |
| `limitations` | Không bắt được chi tiết của từng thành phần; phụ thuộc vào chất lượng báo cáo tài chính |
| `source_traceability` | Mayes & Shank, Financial Analysis with Microsoft Excel 7th, Ch.4 (Extended DuPont method, TOC, VERIFIED formula) |

---

## 2. CFM-B2: Corporate Finance Theory

### CFM-B2-001 Time Value of Money (TGI - Time Value of Money)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B2-001 |
| `concept_name` | Time Value of Money / TGI / Giá trị thời gian của tiền |
| `definition` | Một đơn vị tiền tệ hiện tại có giá trị hơn một đơn vị tiền tệ tương lai do khả năng sinh lời (triển vọng đầu tư) và lạm phát. |
| `theory` | Time value of money theory; opportunity cost |
| `assumptions` | Lãi suất discount known & constant (hoặc có cấu trúc kỳ); cash flows dated |
| `methodology` | Chiết khấu dòng tiền tương lai về hiện tại; hoặc đưa dòng tiền hiện tại về tương lai |
| `formula` | PV = FV / (1+r)^n ; FV = PV × (1+r)^n ; Continuous compounding: FV = PV × e^(r×t) |
| `variables` | PV (giá trị hiện tại, đơn vị tiền tệ); FV (giá trị tương lai, đơn vị tiền tệ); r (tỷ lệ chiết khấu/lãi suất, %/kỳ); n (số kỳ); t (thời gian, năm); e (cơ số của logarit tự nhiên) |
| `data_requirements` | Dòng tiền; lãi suất chiết khấu; số kỳ |
| `calculation_logic` | Chiết khấu từng dòng tiền về kỳ 0 bằng công thức PV; hoặc tính FV từ PV |
| `interpretation` | PV cao hơn khi r thấp hơn hoặc n ngắn hơn; FV cao hơn khi r cao hơn hoặc n dài hơn |
| `business_application` | Tính PV/FV cho đầu tư, vay nợ, lập bảng TGTG; cơ sở cho NPV, IRR, DCF |
| `decision_support` | Hỗ trợ quyết định so sánh các phương án đầu tư có dòng tiền khác nhau theo thời gian |
| `limitations` | Giả định r known & constant; không bắt được sự thay đổi lãi suất theo thời gian |
| `source_traceability` | Benninga 5th, Ch.1 (TVM, TOC); Mayes & Shank, Ch.7 (TVM, TOC); **Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.4 §4.1-4.4 — PV=FV₁/(1+r) eq (4.1) printed p.87; FV=PV×(1+r)^t eq (4.3) printed p.90; compounding/APR→EAR §4.4 (EAR=(1+r/m)^m) printed pp.99-101 (PDF pp.118-131, DIRECTLY_VERIFIED 2026-11-14)** |

### CFM-B2-002 NPV & IRR (Net Present Value & Internal Rate of Return)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B2-002 |
| `concept_name` | NPV & IRR / Gia trị hiện tại thuần và Lãi suất nội bộ |
| `definition` | NPV = CF0 + Σ CF_t/(1+r)^t, đại diện tăng trưởng sở hữu thuần mua quyền nhận dòng tiền; IRR là lãi suất làm NPV bằng 0. |
| `theory` | NPV rule; IRR rule; capital budgeting |
| `assumptions` | CF_t dated & known; r known (opportunity cost/WACC); ít nhất một dấu thay đổi trong CF (cho unique IRR) |
| `methodology` | Tính NPV = CF0 + Σ CF_t/(1+r)^t; tìm IRR làm NPV = 0 (solver Newton-Raphson/bisection hoặc Excel IRR()); chấp nhận nếu NPV > 0 (hoặc IRR > r) |
| `formula` | NPV = CF0 + Σ CF_t/(1+r)^t ; IRR = giá trị r sao cho NPV(r) = 0 |
| `variables` | CF_t (dòng tiền tại kỳ t, đơn vị tiền tệ); CF0 (dòng tiền kỳ 0, thường là chi đầu tư, âm); r (tỷ lệ chiết khấu, %/kỳ); n (số kỳ); NPV (đơn vị tiền tệ); IRR (%/kỳ) |
| `data_requirements` | Dãy dòng tiền CF_t; tỷ lệ chiết khấu r |
| `calculation_logic` | Tính từng CF_t/(1+r)^t; cộng với CF0 để có NPV; dùng solver để tìm IRR |
| `interpretation` | NPV > 0 → tạo giá trị sở hữu thuần; IRR > r → dự án sinh lời so với opportunity cost |
| `business_application` | Đánh giá dự án đầu tư; capital budgeting; quyết định chấp nhận/từ chối dự án |
| `decision_support` | Hỗ trợ quyết định đầu tư dựa trên NPV và IRR |
| `limitations` | Multiple IRR (nhiều dấu thay đổi); IRR giả định reinvest tại IRR (không thực tế); NPV trực tiếp cho giá trị tiền tệ (Ưu tiên NPV khi mâu thuẫn) |
| `source_traceability` | Benninga 5th, Ch.1 §1.3 (PDF pp.18-19, 58, VERIFIED); Benninga 4th, Ch.1 (NPV/IRR, TOC); **Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.4 — NPV=−Cost+PV eq (4.2) printed p.88; Ch.5 §5.1 NPV rule (printed p.135); §5.4 IRR — "IRR is the interest rate that causes the NPV of the project to be zero" + "Accept if IRR > discount rate" (printed p.141; PDF pp.166-172, DIRECTLY_VERIFIED 2026-11-14)** |

### CFM-B2-003 WACC (Weighted Average Cost of Capital)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B2-003 |
| `concept_name` | WACC / Weighted Average Cost of Capital / Trung bình trọng số vốn |
| `definition` | WACC = (E/V)·r_E + (D/V)·r_D·(1 − T_C), trọng số bằng giá trị thị trường E và D, nợ sau thuế; là tỷ lệ chiết khấu rủi ro thích hợp cho dòng tiền tự do của doanh nghiệp. |
| `theory` | Cost of capital theory; WACC theory |
| `assumptions` | Target capital structure known; corporate tax rate known; r_D sau thuế = r_D·(1−T_C) |
| `methodology` | Tính r_E bằng CAPM (rf + β·MRP); tính r_D (Method 1: báo cáo tài chính; Method 2: rating-adjusted yield); kết hợp theo WACC công thức; chạy sensitivity analysis |
| `formula` | WACC = (E/V)·r_E + (D/V)·r_D·(1 − T_C), where V = E + D |
| `variables` | E (giá trị thị trường cổ phần, đơn vị tiền tệ); D (giá trị thị trường nợ, đơn vị tiền tệ); V = E + D (giá trị tổng doanh nghiệp, đơn vị tiền tệ); r_E (chi phí cổ phần, %); r_D (chi phí nợ, %); T_C (thuế thu nhập doanh nghiệp, %) |
| `data_requirements` | Giá trị thị trường cổ phần và nợ; thuế; chi phí nợ; chi phí cổ phần (từ CAPM) |
| `calculation_logic` | Tính r_E (CAPM), r_D; kết hợp theo công thức WACC với trọng số thị trường |
| `interpretation` | WACC là hurdle rate cho đầu tư; giảm khi thuế tăng (thue shield); nhạy với cấu trúc vốn & r_D/r_E |
| `business_application` | Tỷ lệ chiết khấu cho DCF/FCF; hurdle rate cho dự án |
| `decision_support` | Hỗ trợ quyết định đầu tư dựa trên so sánh IRR vs WACC |
| `limitations` | Giả định target capital structure ổn định; r_D & r_E estimation noise; Benninga Method 1/2 vs Finora Damodaran-based Kd = Rf + Spread (variant, ghi nhận) |
| `source_traceability` | Benninga 4th, Ch.3 §3.5-3.14 (pp.77-81, VERIFIED); Benninga 5th, Ch.3 §3.1 (PDF p109, VERIFIED); Pike & Neale, Corporate Finance and Investment 5th, Ch.18 §18.5-18.7 (PDF pp.504-510, VERIFIED WACC formula: cost of equity × equity weighting + post-tax cost of debt × debt weighting); Pike & Neale, Ch.19 §19.9 (PDF pp.516-525, VERIFIED WACC as cut-off rate) |

### CFM-B2-004 Capital Structure (Cơ cấu vốn)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B2-004 |
| `concept_name` | Capital Structure / Cơ cấu vốn |
| `definition` | Tỷ trọng giữa nợ và cổ phần trong cấu trúc tài chính của doanh nghiệp; ảnh hưởng đến chi phí vốn và rủi ro tài chính. |
| `theory` | Trade-off theory; Pecking order theory; Modigliani-Miller (with/without taxes) |
| `assumptions` | Chi phí nợ < chi phí cổ phần (do thuế shield); chi tiết tài chính chịu chi phí khủng hoảng; doanh nghiệp có mục tiêu cấu trúc vốn |
| `methodology` | Tối ưu hóa WACC hoặc giá trị doanh nghiệp dưới ràng buộc rủi ro tài chính; phân tích đòn bẩy tài chính |
| `formula` | D/E ratio ; Debt/Equity ; Interest Coverage = EBIT / Interest Expense |
| `variables` | D (giá trị nợ, đơn vị tiền tệ); E (giá trị cổ phần, đơn vị tiền tệ); EBIT (lợi nhuận trước lãi và thuế, đơn vị tiền tệ); Interest Expense (chi lãi, đơn vị tiền tệ) |
| `data_requirements` | Giá trị nợ và cổ phần; báo cáo kết quả kinh doanh; chi lãi |
| `calculation_logic` | Tính D/E, Debt/Equity; tính Interest Coverage; phân tích ảnh hưởng đến WACC |
| `interpretation` | D/E cao hơn = đòn bẩy tài chính cao hơn = rủi ro tài chính cao hơn nhưng chi phí vốn có thể thấp hơn (thue shield) |
| `business_application` | Quyết định cấu trúc vốn; quản trị nợ và cổ phần |
| `decision_support` | Hỗ trợ quyết định tài trợ (nợ hay cổ phần) |
| `limitations` | Không có cấu trúc tối ưu duy nhất; phụ thuộc vào ngành, quy mô, tình trạng tài chính |
| `source_traceability` | Pike & Neale, Corporate Finance and Investment 5th, Ch.18 (PDF pp.435-503, VERIFIED: gearing, cost of debt, optimal capital structure); Ch.19 (PDF pp.504-537, VERIFIED: MM propositions, WACC, capital structure theory); CORPORATE-FINANCE-AND-INVESTMENT.pdf (file tồn tại, đã đọc Ch.18-19 → VERIFIED) |

---

## 3. CFM-B3: Financial Planning & Analysis

### CFM-B3-001 Financial Forecasting (Dự báo tài chính)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B3-001 |
| `concept_name` | Financial Forecasting / Dự báo tài chính |
| `definition` | Quy trình dự báo doanh thu, chi phí, dòng tiền và các chỉ số tài chính tương lai dựa trên dữ liệu lịch sử và các giả định về kinh doanh. |
| `theory` | Forecasting theory; time series analysis; judgmental forecasting |
| `assumptions` | Dữ liệu lịch sử đại diện cho tương lai; các giả định kinh doanh known; mối quan hệ giữa các biến known |
| `methodology` | Xây dựng pro forma financial statements; dự báo từng dòng mục trên Income Statement, Balance Sheet, Cash Flow Statement |
| `formula` | Pro forma Item_t = Item_{t-1} × (1 + growth_rate) ; hoặc dựa trên % của doanh thu |
| `variables` | growth_rate (tỷ lệ tăng trưởng, %); Item_t (giá trị mục tại kỳ t, đơn vị tiền tệ) |
| `data_requirements` | Báo cáo tài chính lịch sử; các giả định về tăng trưởng, biên lợi nhuận, vòng vốn |
| `calculation_logic` | Dự báo từng mục theo quy tắc (growth rate, % của doanh thu, v.v.); tính toán các mục kế toán (công nợ, hàng hóa, v.v.) |
| `interpretation` | Dự báo là cơ sở cho lập ngân sách, quyết định đầu tư, và đánh giá nhu cầu vốn |
| `business_application` | Lập kế hoạch tài chính; ngân sách; dự báo dòng tiền |
| `decision_support` | Hỗ trợ quyết định cấp vốn, đầu tư, và quản trị chi phí |
| `limitations` | Dự báo sai lệch khi giả định sai; không bắt được sự thay đổi cấu trúc kinh doanh |
| `source_traceability` | Benninga 5th, Ch.4 (Pro Forma Analysis, TOC); Mayes & Shank, Ch.3, 5 (Cash Budget & Forecasting, TOC) |

### CFM-B3-002 CAGR (Compound Annual Growth Rate)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B3-002 |
| `concept_name` | CAGR / Compound Annual Growth Rate / Tỷ lệ tăng trưởng trung bình hàng năm |
| `definition` | Tỷ lệ tăng trưởng trung bình hàng năm từ giá trị đầu đến cuối trong n kỳ; chỉ số mẫu nhạy (sample-sensitive). |
| `theory` | Growth rate theory |
| `assumptions` | begin > 0; end & begin cùng đơn vị; n ≥ 1 |
| `methodology` | Tính CAGR = (end/begin)^(1/n) − 1 |
| `formula` | CAGR = (end/begin)^(1/n) − 1 |
| `variables` | end (giá trị cuối, đơn vị tiền tệ); begin (giá trị đầu, đơn vị tiền tệ); n (số kỳ); CAGR (%) |
| `data_requirements` | Giá trị đầu và cuối của chuỗi; số kỳ |
| `calculation_logic` | Tính tỷ số end/begin; lũy thừa 1/n; trừ 1 |
| `interpretation` | CAGR = 0 khi end = begin; CAGR > 0 khi end > begin; sample-sensitive (suspect unless verified by other time spans) |
| `business_application` | Dự báo tăng trưởng doanh thu; đánh giá hiệu quả tăng trưởng lịch sử |
| `decision_support` | Hỗ trợ quyết định dự báo và lập kế hoạch |
| `limitations` | Sample-sensitive; không mô tả độ biến động giữa các kỳ; không phải trung bình cộng của các kỳ tăng trưởng hàng năm |
| `source_traceability` | Benninga 5th, Ch.5 (PDF p186, VERIFIED) |

---

## 4. CFM-B4: Corporate Valuation

### CFM-B4-001 DCF Valuation (Định giá tiền thuần chiết khấu)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B4-001 |
| `concept_name` | DCF Valuation / Định giá tiền thuần chiết khấu |
| `definition` | Giá trị doanh nghiệp (EV) là giá trị hiện tại của các dòng tiền tự do (FCF) tương lai chiết khấu theo WACC; FCF xuất phát từ consolidated statement of cash flows hoặc pro forma statements. |
| `theory` | DCF theory; enterprise value theory |
| `assumptions` | FCF có thể ước lượng từ CFS hoặc pro forma; WACC known; terminal growth g < WACC |
| `methodology` | Dự báo FCF n năm; tính terminal value (Gordon: TV = FCF×(1+g)/(WACC−g)); chiết khấu FCF và TV về hiện tại tại WACC; tổng = EV; trừ nợ, cộng tiền → equity value |
| `formula` | EV = Σ FCF_t/(1+WACC)^t + TV/(1+WACC)^n ; TV = FCF_n×(1+g)/(WACC−g) |
| `variables` | FCF_t (dòng tiền tự do kỳ t, đơn vị tiền tệ); WACC (tỷ lệ chiết khấu, %); TV (giá trị cuối, đơn vị tiền tệ); n (số kỳ dự báo); g (tốc độ tăng trưởng vĩnh viễn, %) |
| `data_requirements` | Dự báo FCF; WACC; g |
| `calculation_logic` | Chiết khấu từng FCF_t và TV về hiện tại; cộng để có EV |
| `interpretation` | EV là giá trị toàn bộ hoạt động kinh doanh; terminal value thường chiếm phần lớn tổng giá trị → nhạy với g & WACC |
| `business_application` | Đánh giá doanh nghiệp; DCF model; merger & acquisition |
| `decision_support` | Hỗ trợ quyết định mua bán doanh nghiệp; đầu tư stratégi |
| `limitations` | Rất nhạy với WACC & g; terminal value chiếm phần lớn tổng giá trị; pro forma cần nhất quán; không bắt thay đổi cấu trúc vốn |
| `source_traceability` | Benninga 5th, Ch.2 §2.5-2.6 (PDF pp.89-90, 102-103, VERIFIED); Benninga 4th, Ch.4 (pp.117-126, TOC) |

### CFM-B4-002 FCF (Free Cash Flow)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B4-002 |
| `concept_name` | Free Cash Flow / FCF / Dòng tiền tự do |
| `definition` | Dòng tiền tiền tệ do hoạt động sản xuất ra trừ chi đầu tư và thay đổi vốn lưu động; cơ sở chiết khấu trong DCF. |
| `theory` | FCF theory; corporate finance |
| `assumptions` | FCF có thể tính từ consolidated statement of cash flows hoặc pro forma statements |
| `methodology` | Tính FCF = Cash from operations − Capital expenditures − Change in working capital |
| `formula` | FCF = cash produced by the business (from operations − capital expenditures − change in working capital) |
| `variables` | FCF (dòng tiền tự do, đơn vị tiền tệ); Cash from operations (dòng tiền từ hoạt động sản xuất, đơn vị tiền tệ); Capital expenditures (chi đầu tư, đơn vị tiền tệ); Change in working capital (thay đổi vốn lưu động, đơn vị tiền tệ) |
| `data_requirements` | Consolidated statement of cash flows; hoặc pro forma financial statements |
| `calculation_logic` | Lấy cash from operations từ CFS; trừ CapEx; trừ thay đổi vốn lưu động |
| `interpretation` | FCF là tiền thực sự mà doanh nghiệp sinh ra sau khi đầu tư lại; cơ sở cho DCF |
| `business_application` | DCF valuation; đánh giá khả năng sinh tiền của doanh nghiệp |
| `decision_support` | Hỗ trợ quyết định đầu tư và tài trợ |
| `limitations` | Cần dữ liệu CFS chính xác; không bắt được sự thay đổi cấu trúc vốn |
| `source_traceability` | Benninga 4th, Ch.4 §4.2 (pp.117-126, TOC); Benninga 5th, Ch.2 §2.6 (PDF pp.102-103, VERIFIED) |

### CFM-B4-003 Gordon Growth Terminal Value (Giá trị cuối theo Gordon)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B4-003 |
| `concept_name` | Gordon Growth Terminal Value / Giá trị cuối theo mô hình Gordon |
| `definition` | Mô hình Gordon dùng để ước lượng giá trị cuối (terminal value) với tăng trưởng vĩnh viễn constant g; r_E = D/P_0 + g; TV = FCF×(1+g)/(WACC − g), điều kiện g < WACC. |
| `theory` | Gordon Growth Model; dividend discount model (basic) |
| `assumptions` | g < WACC; tăng trưởng constant vĩnh viễn |
| `methodology` | Áp dụng công thức Gordon TV = FCF×(1+g)/(WACC−g); chiết khấu về hiện tại tại WACC |
| `formula` | r_E = D/P_0 + g ; TV = FCF×(1+g)/(WACC − g), điều kiện g < WACC |
| `variables` | r_E (chi phí cổ phần, %); D (lợi stemming, đơn vị tiền tệ); P_0 (giá cổ phiếu hiện tại, đơn vị tiền tệ); g (tốc độ tăng trưởng vĩnh viễn, %); TV (giá trị cuối, đơn vị tiền tệ); WACC (tỷ lệ chiết khấu, %) |
| `data_requirements` | FCF năm cuối dự báo; WACC; g |
| `calculation_logic` | Tính TV = FCF×(1+g)/(WACC−g); PV(TV) = TV/(1+WACC)^n |
| `interpretation` | Terminal value chiếm phần lớn tổng giá trị doanh nghiệp → nhạy cực cao với g & WACC |
| `business_application` | Terminal value trong DCF; định giá cổ phiếu |
| `decision_support` | Hỗ trợ quyết định định giá doanh nghiệp |
| `limitations` | Giả định tăng trưởng vĩnh viễn constant (không thực tế); g < WACC bắt buộc; Finora áp dụng firm-level variant (FCFF/WACC) khác sách dividend/r_E (equity-level — ghi variant) |
| `source_traceability` | Benninga 5th, Ch.3 §3.6 + Abnormal Growth (PDF pp.110, 123, VERIFIED) |

---

## 5. CFM-B5: Treasury & Working Capital Management

### CFM-B5-001 Working Capital & Cash Conversion Cycle

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B5-001 |
| `concept_name` | Working Capital & Cash Conversion Cycle / Vốn lưu động và chu kỳ chuyển hóa tiền |
| `definition` | Vốn lưu động = Tài sản ngắn hạn − Nợ ngắn hạn; Cash Conversion Cycle = Days Inventory Outstanding + Days Sales Outstanding − Days Payable Outstanding, đo thời gian từ khi chi tiền mua hàng hóa đến khi thu tiền từ khách hàng. |
| `theory` | Working capital management theory; cash conversion cycle theory |
| `assumptions` | Dữ liệu báo cáo tài chính chính xác; các thành phần known |
| `methodology` | Tính CCC = DIO + DSO − DPO; phân tích từng thành phần |
| `formula` | CCC = DIO + DSO − DPO ; Working Capital = Current Assets − Current Liabilities |
| `variables` | DIO (ngày tồn kho, ngày); DSO (ngày thu tiền, ngày); DPO (ngày trả nợ, ngày); Current Assets, Current Liabilities (đơn vị tiền tệ) |
| `data_requirements` | Balance Sheet (Current Assets, Current Liabilities, Inventory, AR, AP); Income Statement (COGS, Revenue) |
| `calculation_logic` | Tính DIO, DSO, DPO từ dữ liệu báo cáo; cộng/trừ để có CCC |
| `interpretation` | CCC ngắn hơn = hiệu quả quản trị vốn lưu động tốt hơn; CCC âm = doanh nghiệp được tài trợ bởi nhà cung cấp |
| `business_application` | Quản trị vốn lưu động; quản trị tồn kho, ứng thu, ứng nợ |
| `decision_support` | Hỗ trợ quyết định quản trị thanh khoản ngắn hạn |
| `limitations` | Chỉ phản ảnh lịch sử; không bắt được biến động theo mùa |
| `source_traceability` | Pike & Neale, Corporate Finance and Investment 5th, Ch.13 §13.9 (PDF pp.366-367, VERIFIED: Cash operating cycle = stock period + customer credit period − supplier credit period; example CCC = 73 + 29 − 46 = 56 days); Mayes & Shank, Ch.3 (Cash Budget, TOC) |

---

## 6. CFM-B6: Corporate Risk Management

### CFM-B6-001 Systematic vs Unsystematic Risk

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B6-001 |
| `concept_name` | Systematic vs Unsystematic Risk / Rủi ro hệ thống vs không hệ thống |
| `definition` | Systematic risk (market risk) do yếu tố chung (kinh doanh, lãi suất, lạm phát), không loại bỏ bằng diversification; unsystematic risk (unique risk) riêng từng công ty, loại bỏ bằng diversification; global capital market fully diversified không có unsystematic risk. |
| `theory` | Portfolio theory; risk diversification |
| `assumptions` | Nhà đầu tư đa dạng hóa hoàn toàn; rủi ro không hệ thống có thể bị loại bỏ |
| `methodology` | Phân tích rủi ro thành systematic và unsystematic; ước lượng beta (systematic risk) |
| `formula` | σ²_P = β²σ²_B + σ²_residual (residual risk decomposition) |
| `variables` | σ²_P (phương sai danh mục, %²); β (beta, không đơn vị); σ²_B (phương sai benchmark, %²); σ²_residual (phương sai residual, %²) |
| `data_requirements` | Lợi nhuaran danh mục và benchmark; beta |
| `calculation_logic` | Hồi quy r_p = α + β·r_B + ε; Var(residual) = σ²_residual |
| `interpretation` | Rủi ro hệ thống không thể loại bỏ bằng diversification; rủi ro không hệ thống có thể loại bỏ |
| `business_application` | Phân tích rủi ro; diversification |
| `decision_support` | Hỗ trợ quyết định diversification và quản trị rủi ro |
| `limitations` | Giả định residual uncorrelated với benchmark có thể sai |
| `source_traceability` | Theory_and_Practice_06_01, p.15 (VERIFIED); Active Portfolio Management (notes Yan), Ch.3 (Risk, VERIFIED) |

---

## 7. CFM-B7: Corporate Financial Decision Making

### CFM-B7-001 Investment Decision (Quyết định đầu tư)

| Trường | Nội dung |
|--------|----------|
| `knowledge_id` | CFM-B7-001 |
| `concept_name` | Investment Decision / Quyết định đầu tư |
| `definition` | Quyết định chấp nhận hoặc từ chối một dự án đầu tư dựa trên NPV, IRR, payback period, và các chỉ số khác. |
| `theory` | Capital budgeting theory; NPV rule; IRR rule |
| `assumptions` | Dòng tiền known; r known (WACC); dự án độc lập hoặc mutually exclusive |
| `methodology` | Tính NPV và IRR; chấp nhận nếu NPV > 0 hoặc IRR > WACC; cho mutually exclusive chọn dự án NPV cao nhất |
| `formula` | NPV = CF0 + Σ CF_t/(1+r)^t ; Accept if NPV > 0 ; Accept if IRR > r |
| `variables` | CF_t, CF0 (dòng tiền, đơn vị tiền tệ); r (tỷ lệ chiết khấu, %/kỳ); NPV (đơn vị tiền tệ); IRR (%/kỳ) |
| `data_requirements` | Dãy dòng tiền dự án; WACC |
| `calculation_logic` | Tính NPV; tìm IRR; so sánh với r/WACC |
| `interpretation` | NPV > 0 → tạo giá trị sở hữu thuần; IRR > r → dự án sinh lời |
| `business_application` | Quyết định đầu tư vốn; capital budgeting |
| `decision_support` | Hỗ trợ quyết định chấp nhận/từ chối dự án |
| `limitations` | Multiple IRR; NPV ưu tiên khi mâu thuẫn với IRR |
| `source_traceability` | Benninga 5th, Ch.1 (NPV/IRR, VERIFIED); Pike & Neale, Corporate Finance and Investment 5th, Ch.5 (PDF pp.~121-146, investment appraisal: NPV, IRR, payback, ranking); **Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th, Ch.5 §5.1 NPV rule — "Accept a project if the NPV is greater than zero. Reject if less than zero. We refer to this as the NPV rule" (printed p.135); §5.4 IRR rule — "Accept if IRR > discount rate" (printed p.141; PDF pp.166-172, DIRECTLY_VERIFIED 2026-11-14)** |

---

## 8. CFM Knowledge Gap Register

| Gap ID | Mô tả | Knowledge ID | Domain | Hành động |
|--------|-------|--------------|--------|-----------|
| CFM-GAP-001 | Bodie (VN, 190MB scan, 1184 trang) — existing text layer bị lỗi font (mất dấu: "nh6ng"="nhưng"); **OCR pipeline thiết lập 2026-11-14** (Tesseract v5.4 + `vie.traineddata`, PyMuPDF render 200 DPI) | (không concept nào) | `cfm`/`all` | **IN_PROGRESS** — re-OCR toàn bộ 1184 trang đang chạy nền (`work/bookresearch/tools/ocr_bodie.py` → `extract/BODIE_VN_ocr.txt`); chất lượng mẫu tốt (hồi phục dấu tiếng Việt). Cần review công thức/bảng sau OCR |
| CFM-GAP-002 | ~~Corporate Finance-13th.pdf (Ross et al.) chưa đọc chi tiết~~ **RESOLVED 2026-11-14** — đã đọc trực tiếp Ch.4 (TVM) + Ch.5 (NPV/IRR/investment rules) | CFM-B2-001/002, CFM-B7-001 | `cfm`/`valuation` | **VERIFIED** — Ross, Westerfield, Jaffe & Jordan, Corporate Finance 13th (McGraw Hill 2022, ISBN 978-1-265-53319-9, 1057 PDF trang, text-based): Ch.4 §4.1-4.4 printed pp.87-101 (PV=FV/(1+r), FV=PV×(1+r)^t, APR/EAR) + Ch.5 §5.1 NPV rule p.135, §5.4 IRR rule p.141. PDF page = printed + 31 |
