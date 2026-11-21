# FINORA — UI/UX REDESIGN (Part 6 of Knowledge Work)

> Mục đích: Thiết kế lại toàn bộ màn hình theo Financial UI/UX Design Patterns (A-H), dựa trên Domain redesign (KB_DOMAIN_REDESIGN), Screen Mapping (KB_SCREEN_MAPPING), và IA redesign (KB_IA_REDESIGN).
> Không lấy prototype hiện tại làm chuẩn để tiếp tục chỉnh sửa nhỏ. Đánh giá lại từng màn hình từ góc nhìn sản phẩm tài chính chuyên nghiệp.
> Ràng buộc: Không sửa `uk.fn`/`uk.vue`/`uk.core`. Chỉ chỉnh sửa SPEC.md và tài liệu screen design trong `.claude/screens/` (được phép). Không triển khai backend/database/API.
> Bằng chứng: MOCK = dữ liệu giả lập đã đánh dấu rõ; UNVERIFIED = chưa có runtime SoT; VERIFIED = có runtime. Không bịa công thức/KPI.
> Visual design (III.3): thứ bậc thông tin rõ ràng, typography dễ đọc dữ liệu số lượng lớn, căn chỉnh số liệu nhất quán, phân biệt đơn vị/tiền tệ/precision, màu sắc có ý nghĩa nghiệp vụ, mật độ hợp lý, khoảng trắng phân nhóm, responsive nhưng không làm mất khả năng đọc bảng, tooltip giải thích thuật ngữ, empty/loading/error/no-result states.
> Encoding: UTF-8. File lưu tại `.claude\knowledge\kb\KB_UI_UX_REDESIGN.md`.

---

## 0. NGUYÊN TẮC VISUAL DESIGN ÁP DỤNG TOÀN CỤC

| Nguyên tắc | Yêu cầu chi tiết |
|---|---|
| Thứ bậc thông tin | Thông tin quan trọng nhất (tổng trị giá, KPI chính) ở trên cùng, bên trái (đọc từ trái sang phải). Phân cấp rõ: H1 tiêu đề màn, H2 nhóm dữ liệu, H3 bảng/biểu đồ, body chi tiết. |
| Typography | Sử dụng font mono/semi-mono cho cột số (căn lề phải, số chữ số cố định), font sans-serif cho nhãn. Kích thước số liệu ≥12px để đọc dễ. |
| Căn chỉnh số liệu | Tất cả cột tiền tệ/số liệu căn lề phải; số âm hiển thị trong ngoặc đơn (ví dụ: (1.234.567)) hoặc màu đỏ, không dùng dấu minus đơn lẻ ở cột tài chính. |
| Đơn vị / tiền tệ / precision | Mỗi cột số phải có header kèm đơn vị (ví dụ: "Tổng trị giá (tỷ VND)"). Precision nhất quán trong cùng một cột (ví dụ: 2 chữ số thập phân cho tỷ giá, 4 chữ số cho lãi suất %). |
| Màu sắc có ý nghĩa | Xanh lá = tăng/duyệt/không rủi ro; Đỏ = giảm/cảnh báo/rủi ro cao; Vàng = chờ xử lý/partial; Xám = không hoạt động/disabled. KHÔNG dùng màu trang trí tùy tiện. |
| Mật độ dữ liệu | Không nhồi nhét quá nhiều cột vào một bảng. Nếu >8 cột số, tách thành các nhóm hoặc dùng drill-down. |
| Khoảng trắng | Dùng khoảng trắng để phân nhóm thông tin liên quan (ví dụ: nhóm Assumptions, Inputs, Outputs cách nhau bởi khoảng trắng và đường viền nhẹ). |
| Responsive | Bảng có thể cuộn ngang trên màn hình nhỏ, nhưng không làm mất header cột. Không dùng card thay thế bảng khi dữ liệu có cấu trúc bảng. |
| Tooltip | Mỗi thuật ngữ tài chính (VaR, WACC, IR, Duration, Beta, v.v.) và mỗi con số có tính toán phức tạp phải có tooltip giải thích. |
| Empty/Loading/Error | Mọi màn hình phải có 4 state: empty (không có dữ liệu), loading (đang tải), error (lỗi), no-result (lọc không có kết quả). |

---

## 1. PATTERN A — FINANCIAL DATA TABLE / LEDGER

Áp dụng cho: ACC/002, ACC/102, CAS/002, CAS/102, DAT/002, DAT/004, DAT/101, DAT/102, PFL/001, PFL/002c, PFL/002d, SEC/001, SEC/003, TAX/001, TSX/001, TSX/003.

### 1.1 Cấu trúc bảng
- **Header**: Code (mã), Name (tên), Status (trạng thái), và các cột nghiệp vụ cần thiết (ví dụ: Total Value, Return %, Risk, Currency).
- **Cột số liệu**: mỗi cột có đơn vị, tiền tệ, precision. Số âm trong ngoặc đơn.
- **Subtotal/Total**: dòng tổng kết ở cuối hoặc khi group theo nhóm (ví dụ: group theo asset class).
- **Negative/positive**: giá trị âm dùng màu đỏ và ngoặc đơn; giá trị dương màu xanh lá hoặc màu văn bản mặc định.
- **Drill-down**: chọn một dòng mở phần chi tiết đầy đủ (Table–Detail pattern B).
- **Không nhồi quá nhiều thông tin**: nếu >8 cột số, tách nhóm hoặc dùng drill-down.

### 1.2 Áp dụng từng màn

**PFL/001 — Danh sách danh mục đầu tư** (DOMAIN_GAP, MOCK)
| Cột | Đơn vị | Màu | Ý nghĩa |
|---|---|---|---|
| Mã danh mục | — | xanh dương | Mã danh mục |
| Tên danh mục | — | xám đậm | Tên |
| Tổng trị giá | tỷ VND | xám đậm | Tổng giá trị danh mục |
| Lãi nhuận | % | xanh lá/đỏ | Lãi nhuận kỳ |
| Rủi ro (VaR) | tỷ VND | đỏ nếu cao | Rủi ro danh mục |
| Trạng thái | — | xanh lá/đỏ | ACTIVE/ARCHIVED/CLOSED |
| Hành động | — | — | Xem chi tiết |

**ACC/002 — Sổ chi tiết giao dịch kế toán** (PARTIAL)
| Cột | Đơn vị | Ý nghĩa |
|---|---|---|
| Ngày | — | Ngày ghi sổ |
| Mã TK | — | Mã tài khoản |
| D/C | — | Nợ/Có |
| Số tiền | tỷ VND | Số tiền ghi sổ |
| Đối tượng | — | Khách hàng/ncc |
| Chứng từ | — | Số chứng từ |

### 1.3 Empty/Loading/Error
- Empty: "Chưa có danh mục đầu tư. Thêm danh mục đầu tư đầu tiên." + nút Thêm.
- Loading: skeleton bảng (các dòng trống với sóng mờ).
- Error: "Không thể tải danh sách danh mục. Mã lỗi: ..." + nút Thử lại.

---

## 2. PATTERN B — TABLE–DETAIL

Áp dụng cho: ACC/003, PFL/002a, SEC/002a, TSX/003, ORD/002b, UID/001, UID/002, DAT/003, DAT/102, DAT/103, DAT/007, DAT/200, DAT/201.

### 2.1 Cấu trúc
- **Phần trên**: bảng danh sách (cột cơ bản: Code, Name, Status, và các trường nghiệp vụ).
- **Phần dưới**: panel chi tiết xuất hiện khi chọn một dòng, chứa: thông tin, thuộc tính, quan hệ, trạng thái, cấu hình, lịch sử (nếu hỗ trợ).
- **Checkbox**: chỉ xuất hiện khi có nghiệp vụ multi-select thực sự (ví dụ: xóa nhiều dòng, xuất nhiều báo cáo).
- **Hành động**: Add, Edit, Delete, View và các nghiệp vụ tương ứng.
- **Phân biệt trạng thái xem và chỉnh sửa**: chế độ View chỉ đọc; chế độ Edit cho phép chỉnh form, có Save/Cancel.

### 2.2 Áp dụng từng màn

**PFL/002a — Chi tiết danh mục**
- Bảng trên: danh sách holdings (mã công cụ, tên, loại, số lượng, giá, trị giá, weight).
- Panel dưới khi chọn holding: thông tin công cụ (mã, ISIN, loại, sàn), thuộc tính (số lượng, giá trung bình, giá hiện tại), quan hệ (danh mục cha), trạng thái (active), cấu hình (không), lịch sử giá (liên kết TSX).
- Hành động: Chỉnh số lượng, Xóa holding, Thêm holding mới.

**SEC/002a — Chi tiết công cụ tài chính**
- Bảng trên: danh sách công ty/công cụ.
- Panel dưới: thông tin công ty (mã, ISIN, tên, loại, sàn, tiền tệ, ngành), giá hiện tại, bid/ask, spread, biểu đồ giá ngắn (sparkline).
- Hành động: Chỉnh thông tin công cụ, Xem lịch sử giá (→ TSX/003).

**ORD/002b — Chi tiết lệnh giao dịch**
- Bảng trên: danh sách lệnh.
- Panel dưới: thông tin lệnh (mã, công cụ, loại, phía, số lượng, giá, trạng thái), danh sách execution/fill, giá thực thi, lệch giá (slippage).
- Hành động: Hủy lệnh (nếu DRAFT), Xem chi tiết fill.

---

## 3. PATTERN C — FINANCIAL PERIOD MATRIX

Áp dụng cho: CAS/001, CFN/101, TSX/001b, TSX/101, TSX/002a/b, PFL/002e.

### 3.1 Cấu trúc ma trận
- **Cột**: kỳ (tháng, quý, năm).
- **Hàng**: chỉ số tài chính (doanh thu, chi phí, dòng tiền, v.v.).
- **Chế độ dữ liệu**: Actual, Budget, Forecast, Benchmark (chuyển đổi bằng toggle/tab, KHÔNG tạo route mới).
- **So sánh**: kỳ trước và cùng kỳ (Năm trước).
- **Variance và Variance %**: khi có định nghĩa hợp lệ (Variance = Kỳ này − Kỳ trước; Variance % = Variance / Kỳ trước × 100).
- **Tổng hợp và drill-down**: dòng tổng hợp, click ô ma trận → drill-down đến nguồn dữ liệu.

### 3.2 Áp dụng từng màn

**CAS/001 — Dự báo tiền tệ**
- Hàng: Tiền thu, Tiền chi, Dòng tiền ròng, Số dư đầu kỳ, Số dư cuối kỳ.
- Cột: Tháng 1…12, Quý 1…4, Năm.
- Chế độ: Actual (thực tế), Budget (kế hoạch), Forecast (dự báo).
- Variance: Forecast − Budget, Variance %.
- Drill-down: click ô "Tiền thu tháng 3" → chi tiết các giao dịch tiền thu (CAS/002).

**TSX/001b — Multi-currency**
- Hàng: mã tiền tệ (USD, EUR, VND, v.v.).
- Cột: kỳ.
- Ô: tỷ giá cho kỳ đó.
- So sánh: kỳ trước, cùng kỳ.

**TSX/002a — Ma trận tương quan**
- Hàng và cột: mã công cụ.
- Ô: hệ số tương quan (−1 đến +1).
- Màu: xanh lá = tương quan dương cao, đỏ = tương quan âm, xám = trung tính.
- Click ô → biểu đồ so sánh hai công cụ.

### 3.3 Không tạo ma trận chỉ để trang trí
Mỗi chiều dữ liệu phải có ý nghĩa nghiệp vụ (ví dụ: ma trận tương quan phục vụ câu hỏi "các cổ phiếu trong danh mục có dịch chuyển cùng hướng không?").

---

## 4. PATTERN D — FINANCIAL STATEMENT / BRIDGE

Áp dụng cho: ACC/001, CAS/003, APA/101.

### 4.1 Cấu trúc báo cáo
- **Income Statement**: Doanh thu − Chi phí hàng hóa bán = Lãi gộp − Chi phí vận hành = Lãi vận hành ± Lãi/lỗ tài chính = Lãi trước thuế − Thuế = Lãi sau thuế.
- **Balance Sheet**: Tài sản = Nợ + Vốn chủ sở hữu. Các khoản mục có quan hệ nhau (không chỉ là tập hợp KPI).
- **Cash Flow Statement**: Dòng tiền từ hoạt động sản xuất/KD + Đầu tư + Tài chính = Dòng tiền ròng.
- **Financial Bridge**: Waterfall từ số đầu kỳ đến số cuối kỳ (ví dụ: bridge từ Lãi gộp đến Lãi sau thuế).
- **Reconciliation**: đối chiếu các khoản mục (ví dụ: đối chiếu số sổ với số ngân hàng).

### 4.2 Áp dụng từng màn

**ACC/001 — Báo cáo tài chính**
- Hiển thị ba báo cáo: Income Statement, Balance Sheet, Cash Flow Statement.
- Mỗi báo cáo có các khoản mục có quan hệ (ví dụ: Tài sản ngắn hạn + Tài sản dài hạn = Tổng tài sản).
- Có 선택 kỳ (tháng/quý/năm).
- Có drill-down từ mỗi khoản mục đến giao dịch chi tiết (ACC/002).

**CAS/003 — Phân tích lưu ket**
- Báo cáo lưu ket: dòng tiền từ sản xuất/KD, đầu tư, tài chính.
- Bridge từ số dư đầu kỳ đến số dư cuối kỳ.
- Reconciliation với ngân hàng.

### 4.3 Không chỉ là tập hợp KPI
Cấu trúc phải phản ánh mối quan hệ giữa các khoản mục (ví dụ: Income Statement có chuỗi tính toán rõ ràng, không hiển thị các KPI rời rạc).

---

## 5. PATTERN E — PORTFOLIO / INVESTMENT ANALYSIS

Áp dụng cho: PFL/002e, PFL/002f, SEC/002b, FRM/002, TSX/002a/b.

### 5.1 Các thành phần
- **Asset Allocation**: biểu đồ tròn/bar phân bổ theo asset class, sector, geographic.
- **Portfolio Composition**: bảng danh sách holdings với weight, market value, unrealized PnL.
- **Performance Attribution**: phân bổ hiệu quả theo asset class, sector, security selection vs allocation.
- **Risk Decomposition**: phân rã rủi ro thành systematic/unsystematic, theta factor contribution.
- **Benchmark Comparison**: so sánh danh mục với benchmark (lãi nhuận, rủi ro, IR).
- **Portfolio Optimization**: efficient frontier, trọng số tối ưu.
- **Scenario Analysis**: mô tả các kịch bản (tăng trưởng mंदा, suy thoái, v.v.).
- **Sensitivity Analysis**: độ nhạy của danh mục đối với thay đổi lãi suất, tỷ giá, giá cổ phiếu.
- **Correlation Matrix**: ma trận tương quan giữa các holding.
- **Return và Risk Analysis**: báo cáo return, volatility, Sharpe ratio, Sortino, max drawdown.

### 5.2 Áp dụng từng màn

**PFL/002e — Phân bổ tài sản**
- Biểu đồ tròn: phân bổ theo asset class (Cổ phiếu, Trái phiếu, Quỹ, Tiền gửi).
- Bảng bên cạnh: asset class, weight mục tiêu, weight thực tế, chênh lệch.
- Hành động: điều chỉnh trọng số mục tiêu.

**FRM/002 — Phân tích rủi ro danh mục**
- KPI: VaR (95%, 1 ngày), Expected Shortfall, Volatility, Beta.
- Biểu đồ: phân rã rủi ro (systematic vs unsystematic), theta factor contribution.
- Bảng: top 5 holdings đóng góp rủi ro nhất.

**TSX/002b — Variance heatmap**
- Heatmap màu: xanh lá = phương sai thấp, đỏ = phương sai cao.
- Click ô → chi tiết hai công cụ.

### 5.3 Mỗi biểu đồ/ma trận phải phục vụ một câu hỏi đầu tư
- "Danh mục của tôi bị tập trung vào ngành nào quá nhiều?" → Asset Allocation.
- "Rủi ro của danh mục đến từ đâu?" → Risk Decomposition.
- "Danh mục hiệu quả hơn benchmark bao nhiêu?" → Benchmark Comparison + IR.

---

## 6. PATTERN F — FINANCIAL MODELING

Áp dụng cho: CFN/001-004, CFN/101-102, PFL/002f.

### 6.1 Phân biệt rõ Assumptions / Inputs / Outputs / Scenarios / Sensitivity / Formula Dependencies / Model Versions / Validation / Calculation Traceability

**Assumptions (Giả định)**: lãi suất không rủi ro, премии rủi ro, beta, tỷ lệ tăng trưởng, thuế. Có nguồn, độ tin cậy.
**Inputs (Đầu vào)**: dòng tiền tự do, chi phí vốn, số liệu báo cáo tài chính.
**Outputs (Kết quả)**: giá trị doanh nghiệp, giá trị cổ phần, WACC, IRR, NPV.
**Scenarios (Kịch bản)**:-Baseline, Upside, Downside.
**Sensitivity (Độ nhạy)**: tornado chart, độ nhạy của kết quả đối với từng giả định.
**Formula Dependencies (Phụ thuộc công thức)**: xem công thức dùng để tính từng ô kết quả.
**Model Versions (Phiên bản mô hình)**: lịch sử thay đổi mô hình.
**Validation (Xác thực)**: kiểm tra tính nhất quán (ví dụ: tổng weight = 100%).
**Calculation Traceability (Khả năng truy xuất tính toán)**: mỗi con số kết quả có thể xem nguồn, kỳ, phương pháp.

### 6.2 Áp dụng từng màn

**CFN/001 — Mô hình định giá**
- Panel trái: Assumptions (lãi suất không rủi ro, премии, beta, tỷ tăng trưởng).
- Panel giữa: Inputs (dòng tiền tự do theo kỳ, chi phí vốn).
- Panel phải: Outputs (giá trị doanh nghiệp, giá trị cổ phần, WACC).
- Tab dưới: Scenarios (Baseline/Upside/Downside), Sensitivity (tornado chart).
- Mỗi ô output có công thức hiển thị khi hover (traceability).
- Đánh dấu MOCK nếu chưa có ValuationModel runtime.

**CFN/003 — WACC**
- Inputs: E (giá trị vốn chủ sở hữu), D (giá trị nợ), T_C (thuế), r_D (chi phí nợ), r_E (chi phí vốn chủ sở hữu), beta, r_f (lãi suất không rủi ro), E(r_M) (lãi nhuận thị trường kỳ vọng).
- Output: WACC.
- Công thức: WACC = (E/V)·r_E + (D/V)·r_D·(1−T_C).

**CFN/004 — Đối với trái phiếu**
- Inputs: giá trị mặt, tỷ lệ coupon, ngày đáo hạn, yield, spot rate.
- Output: giá trái phiếu, duration, modified duration, convexity.
- Công thức: Bond price = Σ CF_t / (1+r_t)^t.

### 6.3 Không hiển thị kết quả như dữ liệu thực nếu là MOCK
Mọi màn hình CFN hiện tại chạy MOCK → phải có nhãn "MOCK" rõ ràng trên mỗi kết quả.

---

## 7. PATTERN G — SETTINGS / CONFIGURATION

Áp dụng cho: SET/001(a-d), SET/002, SET/003, SET/004, SYS/101-106, ACC/005, ACC/101, CAS/101, DAT/005, TAX/002, FRM/101.

### 7.1 Cấu trúc mỗi cấu hình
- **Mục đích**: câu trả lời "cài này dùng để làm gì?".
- **Phạm vi ảnh hưởng**: USER / ENTERPRISE / SYSTEM.
- **Giá trị hiện tại**: giá trị đang được áp dụng.
- **Trạng thái**: ACTIVE / INACTIVE / PENDING.
- **View/Edit**: chế độ xem (chỉ đọc) và chế độ chỉnh sửa.
- **Save/Cancel**: nút lưu và hủy.
- **Validation**: kiểm tra giá trị trước khi lưu (ví dụ: tỷ lệ phải 0-100%).
- **Confirmation**: khi cần (ví dụ: thay đổi cấu hình ảnh hưởng enterprise).

### 7.2 Tổ chức theo Domain
- **settings/profile, notification, security, display**: USER scope.
- **settings/enterprise, rbac**: ENTERPRISE scope (cần confirmation).
- **SYS/101 (enterprise), SYS/102 (tax), SYS/103 (COA), SYS/104 (RBAC), SYS/105 (period), SYS/106 (locale)**: SYSTEM scope (runtime VERIFIED).
- **CAS/101 (cashflow setting), DAT/005 (data import config), TAX/002 (tax rules), FRM/101 (risk limits)**: theo Domain nghiệp vụ.

### 7.3 Không gom tất cả vào một màn nhiều tab không rõ trách nhiệm
Mỗi cấu hình có màn riêng hoặc group chặt theo Domain. Không dùng một màn "Settings" với 10 tab chung chung.

---

## 8. PATTERN H — WORKFLOW / FORM

Áp dụng cho: ORD/002a, GOV/001, GOV/002, DAT/001, AUTH/001, PFL/002b.

### 8.1 Trạng thái và hànhビور thực tế
```
INITIAL → VIEW → (Create|Edit) → VALIDATION → SAVING → SUCCESS → (back to VIEW)
              ↘____________→ ERROR ↙____________→ DISABLED (nếu không có quyền)
                        ↘ CONFIRMATION (nếu tác vụ ảnh hưởng lớn: xóa, certify, submit lệnh)
```

- **Initial**: màn hình ban đầu, chưa có hành động.
- **View**: chỉ đọc, xem thông tin chi tiết.
- **Create**: form trống, nhập liệu mới.
- **Edit**: form đã có dữ liệu, chỉnh sửa.
- **Validation**: kiểm tra lỗi trước khi lưu, hiển thị lỗi từng trường.
- **Saving**: nút lưu bị disabled, hiển thị loading spinner.
- **Success**: thông báo thành công, tự về View hoặc người dùng nhấn OK.
- **Error**: banner lỗi, giữ dữ liệu đã nhập, nút Thử lại.
- **Disabled**: màn hình/phiên bản không có quyền truy cập.
- **Confirmation**: modal xác nhận trước khi thực thi tác vụ quay lui.

### 8.2 Áp dụng từng màn

**ORD/002a — Tạo lệnh giao dịch**
- Form: mã công cụ, loại lệnh (Limit/Market/Stop), phía (Buy/Sell), số lượng, giá (nếu Limit), hạn hiệu lệnh.
- Validation: số lượng > 0, giá > 0 (nếu Limit), đủ tài khoản.
- Saving: gửi lệnh, chờ phản hồi.
- Success: hiển thị mã lệnh, trạng thái SUBMITTED.
- Error: "Không thể gửi lệnh: không đủ tài khoản" + giữ form.

**GOV/002 — Chứng thực kỳ**
- Form: mã kỳ, các chỉ số Dupont, trạng thái provenance.
- Confirmation: modal "Bạn có chắc muốn chứng thực kỳ này? Dữ liệu sẽ bị khóa." trước khi certify.
- Invariant: certify() yêu cầu full Dupont pack.

**DAT/001 — Nạp dữ liệu**
- Form: nguồn, loại dữ liệu, file, kỳ.
- Validation: file đúng định dạng, kỳ hợp lệ.
- Saving: nạp dữ liệu, hiển thị tiến độ.
- Success: hiển thị số bản ghi đã nạp, trạng thái provenance.

---

## 9. TÓM TẮT PATTERN ÁP DỤNG THEO MÀN (CHI TIẾT)

| Screen | Pattern chính | Pattern phụ | Trạng thái dữ liệu | MOCK/UNVERIFIED? |
|---|---|---|---|---|
| HOM/001 | KPI Strip | Table–Detail | VERIFIED | Không |
| PFL/001 | Financial Data Table | — | DOMAIN_GAP | MOCK |
| PFL/002a | Table–Detail | Portfolio Composition | DOMAIN_GAP | MOCK |
| PFL/002e | Financial Period Matrix | Correlation Matrix | DOMAIN_GAP | MOCK |
| PFL/002f | Financial Modeling | Scenario/Sensitivity | DOMAIN_GAP | MOCK |
| SEC/001 | Financial Data Table | — | DOMAIN_GAP | MOCK |
| SEC/002a | Table–Detail | Time-Series Chart | DOMAIN_GAP | MOCK |
| SEC/002b | Price Chart | — | DOMAIN_GAP | MOCK |
| SEC/003 | Financial Data Table | Watchlist | DOMAIN_GAP | MOCK |
| ORD/001 | Financial Data Table (Ledger) | — | DOMAIN_GAP | MOCK |
| ORD/002a | Workflow / Form | — | DOMAIN_GAP | MOCK |
| ORD/002b | Table–Detail | — | DOMAIN_GAP | MOCK |
| ACC/001 | Financial Statement / Bridge | — | PARTIAL | MOCK phần |
| ACC/002 | Financial Data Table (Ledger) | — | PARTIAL | MOCK phần |
| ACC/003 | Table–Detail | — | PARTIAL | MOCK phần |
| CAS/001 | Financial Period Matrix | — | VERIFIED | Không |
| CAS/002 | Financial Data Table (Ledger) | — | VERIFIED | Không |
| CAS/003 | Financial Statement / Bridge | — | VERIFIED | Không |
| CFN/001-004 | Financial Modeling | — | DOMAIN_GAP | MOCK |
| CFN/101-102 | Financial Modeling | Period Matrix | DOMAIN_GAP | MOCK |
| FRM/001 | Financial Data Table | KPI | PARTIAL | MOCK phần |
| FRM/002 | Risk Decomposition | — | PARTIAL | MOCK phần |
| FRM/101 | Settings / Configuration | — | UNVERIFIED | MOCK |
| FRM/102 | Financial Modeling | Scenario | UNVERIFIED | MOCK |
| TSX/001a | Financial Data Table | — | VERIFIED | Không |
| TSX/001b/c | Financial Period Matrix | Tab (không route) | VERIFIED | Không |
| TSX/002a | Correlation Matrix | — | VERIFIED | Không |
| TSX/002b | Correlation Matrix (heatmap) | — | VERIFIED | Không |
| TSX/003 | Table–Detail | — | VERIFIED | Không |
| TSX/101 | Financial Period Matrix | — | VERIFIED | Không |
| TSX/102 | KPI | Table–Detail | VERIFIED | Không |
| DAT/* | Financial Data Table / Workflow | — | VERIFIED | Không |
| GOV/001 | Workflow / Form | Table–Detail | VERIFIED | Không |
| GOV/002 | Workflow / Form | Confirmation | VERIFIED | Không |
| TAX/001 | Financial Data Table | — | DOMAIN_GAP | MOCK |
| TAX/002 | Settings / Configuration | — | PARTIAL | MOCK phần |
| SET/* | Settings / Configuration | — | DESIGN-INTENT | MOCK |
| SYS/* | Settings / Configuration | — | VERIFIED | Không |
| UID/001 | Table–Detail | Explanation | VERIFIED | Không |
| UID/002 | KPI | Table–Detail | VERIFIED | Không |
| APA/* | Financial Data Table / Ledger | — | VERIFIED | Không |
| AUTH/001 | Workflow / Form (Login) | — | VERIFIED | Không |

---

## 10. MÀN HÌNH CẦN THIẾT KẾ LẠI ƯU TIÊN CAO (THEO PATTERN)

| Độ ưu tiên | Screen | Pattern cần thiết kế lại | Lý do |
|---|---|---|---|
| Cao | PFL/001, PFL/002(a-f) | Financial Data Table, Table–Detail, Financial Modeling, Period Matrix | Core domain, DOMAIN_GAP, toàn bộ TODO/FAIL |
| Cao | SEC/001, SEC/002(a,b), SEC/003 | Financial Data Table, Table–Detail, Time-Series Chart | Core domain, DOMAIN_GAP, toàn bộ TODO/FAIL |
| Cao | CFN/001-004, CFN/101-102 | Financial Modeling | Core domain, DOMAIN_GAP ValuationModel, TODO/FAIL |
| Cao | FRM/001-002, FRM/101-102 | Financial Data Table, Risk Decomposition, Settings | Core domain, entity gap, TODO/FAIL |
| Trung bình | ORD/001, ORD/002(a,b) | Financial Data Table, Workflow/Form | Trade-order intent (resolved Option A), TODO/FAIL |
| Trung bình | ACC/001-003, ACC/005, ACC/101-102 | Financial Statement, Ledger, Table–Detail | PARTIAL, M-07 dup, phân biệt Statement vs Ledger |
| Trung bình | TAX/001-002 | Financial Data Table, Settings | PARTIAL, 0 TaxLot, TODO/FAIL |
| Trung bình | SET/001(a-d)/002/003/004 | Settings / Configuration | DESIGN-INTENT, §36A/B ❌, cần Settings Pattern |
| Thấp | CAS/*, GOV/*, SYS/*, DAT/*, TSX/*, UID/*, APA/*, HOM/001 | Duy trì pattern đúng | RUNTIME-VERIFIED, chỉ cần kiểm tra nhất quán |

---

## 11. CHECKPOINT UI/UX (2026-11-08)

- ✅ Pattern A (Financial Data Table / Ledger): cấu trúc bảng, cột số liệu, subtotal/total, negative/positive, drill-down.
- ✅ Pattern B (Table–Detail): bảng + panel chi tiết, checkbox chỉ khi multi-select, hành động Add/Edit/Delete/View.
- ✅ Pattern C (Financial Period Matrix): tháng/quý/năm, Actual/Budget/Forecast/Benchmark, variance, drill-down.
- ✅ Pattern D (Financial Statement / Bridge): Income/Balance/Cash Flow, quan hệ khoản mục, reconciliation.
- ✅ Pattern E (Portfolio / Investment Analysis): asset allocation, composition, performance attribution, risk decomposition, benchmark, optimization, scenario, sensitivity, correlation.
- ✅ Pattern F (Financial Modeling): Assumptions/Inputs/Outputs/Scenarios/Sensitivity/Dependencies/Versions/Validation/Traceability, MOCK đánh dấu.
- ✅ Pattern G (Settings / Configuration): mục đích, phạm vi, giá trị, trạng thái, view/edit, save/cancel, validation, confirmation, theo Domain.
- ✅ Pattern H (Workflow / Form): INITIAL→VIEW→CREATE/EDIT→VALIDATION→SAVING→SUCCESS→ERROR→DISABLED→CONFIRMATION.
- ✅ Visual design: thứ bậc, typography, căn chỉnh số liệu, đơn vị/tiền tệ/precision, màu ý nghĩa, mật độ, khoảng trắng, responsive, tooltip, 4 state.
- ⬜ Tiếp theo: Chỉnh sửa SPEC.md và HTML mock cho màn hình cần thiết kế lại (PFL, SEC, CFN, FRM, ORD, ACC, TAX, SET ưu tiên cao).
- ⬜ Sau đó: Kiểm tra tương tác, điều hướng, trạng thái, truy xuất dữ liệu; lưu checkpoint cuối.

---
*File lưu tại: `.claude\knowledge\kb\KB_UI_UX_REDESIGN.md`*
