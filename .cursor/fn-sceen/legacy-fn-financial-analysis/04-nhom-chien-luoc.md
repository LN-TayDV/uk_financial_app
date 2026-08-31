# fn-str — Nhóm Chiến lược

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) trước. File này là PHẦN 2.

## PHẦN 1 — Văn bản liên quan (tham chiếu)

| Mã | Số hạng/ngưỡng bị chi phối |
|---|---|
| VB-05 | `Tc` (thuế suất, ưu đãi ngành) trong WACC, CAPM/Hamada, dòng tiền sau thuế NPV |
| VB-06 | Trần lãi vay 30% EBITDA — tính lại mỗi vòng Monte Carlo; Tc điều chỉnh trong WACC |
| VB-15 | Ngưỡng thông báo tập trung kinh tế → chi phí/độ trễ vào dòng tiền M&A |

---

## PHẦN 2 — Thiết kế màn

## fst001 — Hoạch định tăng trưởng

### `fst001/a` (MAIN)

| Tab | Nội dung / Công thức | Chương |
|---|---|---|
| Pro forma theo % doanh thu | Có lựa chọn **biến cân bằng (The Plug)** — vay ngắn hạn hoặc giảm tiền mặt để cân đối mô hình | Ch.4 |
| Nhu cầu vốn bổ sung (EFN) | EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) | Ch.4 |
| Tăng trưởng bền vững | g* = ROE·b / (1 − ROE·b) | Ch.4 |
| Mô hình tài chính quốc tế | Rủi ro tỷ giá dài hạn, đầu tư ra nước ngoài | Ch.31 |

### `fst001/b` — Setting: Giả định tăng trưởng
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Chọn biến cân bằng (plug): vay ngắn hạn / giảm tiền mặt | Pro forma | `nts-radio-box-group` — mặc định **Vay ngắn hạn** | required |
| Tỷ lệ chi trả cổ tức d (→ tỷ lệ giữ lại b) | EFN, g* bền vững | `nts-number-editor` (%) — mặc định **0%** (giữ lại toàn bộ LN) | 0–100% |
| Tỷ trọng VCSH mục tiêu | Cổ tức phần dư (liên kết frs002) | `nts-number-editor` (%) — mặc định **60%** | 0–100% |

> Nhóm tăng trưởng thuần công thức quản trị — **không ràng buộc pháp lý cứng**.

---

## fst002 — Thẩm định đầu tư

### `fst002/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Đòn bẩy hoạt động (DOL) | %ΔEBIT / %ΔDoanh thu | Ch.8 | — |
| NPV/IRR/Payback/PI | NPV = Σ CFt/(1+r)^t − Đầu tư. **Dòng tiền dự án KHÔNG trừ lãi vay** (đã nằm trong WACC → tránh tính kép) | Ch.4-7 | VB-05 |
| So sánh phương án đầu tư | Xếp hạng nhiều dự án | Ch.6-7 | — |
| Phân tích kịch bản | Best/base/worst + hòa vốn kế toán/tiền mặt/tài chính | Ch.8 | — |
| Mô phỏng Monte Carlo | Phân phối xác suất NPV; **tính lại trần khấu trừ lãi vay mỗi vòng lặp** | Ch.8 | **VB-06** |
| Cây quyết định | Backward induction; tùy chọn quyền chọn từ bỏ/mở rộng (Real Options) | Ch.8,23 | — |

**Ràng buộc pháp lý:** dòng tiền sau thuế dùng **Tc thực tế** (ưu đãi ngành, VB-05), không mặc định 20%. Monte Carlo phải **tính lại trần lãi vay 30% EBITDA từng vòng** (VB-06) vì EBITDA biến thiên theo kịch bản → lá chắn thuế thay đổi.

### `fst002/b` — Setting: Giả định tài chính
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| **Thuế suất theo ưu đãi ngành** (10–17–20%) | Tc trong NPV, WACC, Hamada | `nts-combo-box` (10% \| 17% \| 20%) — mặc định đọc từ `fse001/a` (ngành/địa bàn), **không tự set 20%** | required — **VB-05** |
| Lãi suất chiết khấu (r) | NPV/IRR | `nts-number-editor` (%) — mặc định = WACC tính từ frs001/fst003 | > 0 |
| Tăng trưởng kỳ vọng | Pro forma, định giá | `nts-number-editor` (%) — mặc định theo g* (fst001) | ≥ 0 |

### `fst002/c` — Setting: Cấu hình Monte Carlo
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Phân phối từng biến đầu vào | Mô phỏng NPV | `nts-grid` editable (cột: Biến, Loại phân phối — Chuẩn \| Đều \| Tam giác, Tham số) | mỗi biến ≥ 1 phân phối |
| Số vòng lặp | Độ ổn định kết quả | `nts-number-editor` (số nguyên) — mặc định **10.000** | 1.000–100.000 |
| Seed (tùy chọn) | Tái lập kết quả | `nts-number-editor` (số nguyên, tùy chọn) | — |
| **Tính lại trần lãi vay mỗi vòng** | Lá chắn thuế theo EBITDA ngẫu nhiên | `nts-checkbox` — mặc định **bật, khóa không cho tắt** | bắt buộc bật — **VB-06** |

---

## fst003 — Chi phí vốn & Định giá

### `fst003/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Chi phí vốn riêng lẻ | Chi phí nợ (Rd), chi phí vốn CP (Re) | Ch.12,14 | — |
| WACC đầy đủ | (E/V)·Re + (D/V)·Rd·(1−Tc); **Tc điều chỉnh nếu lãi vay vượt trần NĐ132** | Ch.12 | **VB-05, VB-06** |
| Beta & CAPM | Re = Rf + β(Rm−Rf); **Hamada** lever/unlever theo D/E; **đọc chéo DOL/DFL của chính DN** (Determinants of Beta) thay vì beta ngành thô; tùy chọn APT | Ch.9-12 | VB-05 (Tc trong Hamada) |
| Định giá trái phiếu & cổ phiếu phát hành | Chiết khấu dòng tiền cố định (TP) / cổ tức kỳ vọng (CP) | Ch.5 | — |

**Ràng buộc pháp lý:** trong WACC, phần lãi vay **vượt trần 30% EBITDA không được nhân (1−Tc)** — tính nguyên Rd (VB-06). Hamada dùng đúng Tc ưu đãi (VB-05).

### `fst003/b` — Setting: Tham số thị trường vốn
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Lãi suất phi rủi ro (Rf) | CAPM | `nts-number-editor` (%) — **lưu theo time-series** (lịch sử theo ngày, nguồn lãi suất TPCP kỳ hạn 10 năm) | > 0 |
| Phần bù rủi ro thị trường (Rm − Rf) | CAPM | `nts-number-editor` (%) — **lưu theo time-series** | > 0 |
| Beta ngành tham chiếu | Điểm khởi đầu unlever/relever (Hamada) | `nts-number-editor` — **lưu theo time-series** (cập nhật định kỳ theo nguồn tham chiếu ngoài) | > 0 |
| Tc (đồng bộ fst002/b) | WACC, Hamada | *(không field riêng)* — đọc từ `fst002/b` | — |

> Rf/ERP/beta biến động theo thị trường từng thời kỳ — lưu **nhiều điểm dữ liệu theo ngày** (không chỉ giá trị hiện tại) để: (1) tra đúng tham số tại thời điểm phân tích, (2) vẽ được biểu đồ xu hướng WACC/Re theo thời gian ở tab Chi phí vốn & Định giá.

---

## fst004 — M&A

### `fst004/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Định giá M&A (DCF) | Chiết khấu dòng tiền hợp nhất | Ch.29 | — |
| Phân tích cộng hưởng (Synergy) | Tách **4 nhóm**: Tăng doanh thu / Giảm chi phí / Lợi ích thuế / Giảm chi phí vốn — tránh định giá cộng hưởng trùng lặp | Ch.29 (29.4-29.5) | — |
| Cảnh báo hiệu ứng đồng bảo hiểm | Sáp nhập giảm rủi ro phá sản tổng thể **lợi cho trái chủ nhưng có thể bất lợi cho cổ đông** — cảnh báo trước khi chốt định giá | Ch.29 (29.7) | — |
| Theo dõi thương vụ M&A | Ngưỡng thông báo tập trung kinh tế | — | **VB-15** |

**Ràng buộc pháp lý:** nếu thương vụ **vượt ngưỡng tập trung kinh tế** (VB-15) → **cộng chi phí + độ trễ xin phép vào dòng tiền ra** của định giá DCF, không chỉ ghi chú định tính.

### `fst004/b` — Setting: Ngưỡng tập trung kinh tế
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Ngưỡng thị phần kết hợp | Kích hoạt cảnh báo thông báo M&A | `nts-number-editor` (%) — mặc định theo NĐ hướng dẫn Luật Cạnh tranh — **VB-15** | > 0 |
| Ngưỡng tổng tài sản / tổng doanh thu | Kích hoạt cảnh báo thông báo M&A | 2× `nts-number-editor` (tỷ VNĐ) — **VB-15** | > 0 |
| Chi phí ước tính & độ trễ xin phép | Cộng vào dòng tiền ra DCF | `nts-number-editor` (VNĐ) + `nts-number-editor` (tháng độ trễ) | ≥ 0 |
