# fn-rpt — Nhóm Báo cáo & Dòng tiền

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) trước. File này là PHẦN 2.

## PHẦN 1 — Văn bản liên quan (tham chiếu)

| Mã | Vai trò trong nhóm này |
|---|---|
| VB-01 / VB-02 | Quyết định mã số dòng B01/B02/B03/B09 → mọi tỷ số tham chiếu đúng biểu mẫu; DN chọn 1 trong 2 |
| VB-03 | Tính hợp lệ dữ liệu nhập (audit trail, phê duyệt kỳ) |
| VB-07 | GTGT ảnh hưởng dòng tiền thực thu/chi (CFO) |

Chi tiết: PHẦN 1 tổng.

---

## PHẦN 2 — Thiết kế màn

## frp001 — Báo cáo tài chính

### `frp001/a` (MAIN)

| Tab | Nội dung / Công thức | Chương RWJ | Tham chiếu |
|---|---|---|---|
| Bảng cân đối kế toán | Mẫu B01-DN (hoặc B01a/b-DNN) | Ch.2 | VB-01/02 |
| Báo cáo KQKD | Mẫu B02-DN | Ch.2 | VB-01 |
| Báo cáo LCTT | Mẫu B03-DN | Ch.2 | VB-01 |
| Thuyết minh BCTC | Mẫu B09-DN | Ch.2 | VB-01 |
| Chỉ số cơ bản | 5 nhóm: thanh khoản, hiệu quả, đòn bẩy, sinh lời, giá trị thị trường | Ch.3 | — |
| DuPont mở rộng | ROE = Biên LN × Vòng quay TS × Đòn bẩy; bản 5 nhân tố = Gánh nặng thuế × Gánh nặng lãi vay × Biên LN HĐ × Vòng quay TS × Đòn bẩy | Ch.3 | — |
| Báo cáo quy mô chung | % trên Tổng tài sản (CĐKT) / % trên Doanh thu (KQKD) | Ch.3 | — |

**Ràng buộc:** mã số dòng phụ thuộc chế độ kế toán đang chọn (fse001/b · frp001/b). Đổi TT200↔TT133 → **map lại mã số** trước khi tính tỷ số, nếu không tỷ số sai gốc.

### `frp001/b` — Setting: Chế độ kế toán
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Chọn **TT200 / TT133** | Toàn bộ mã số dòng của tab `a` | `nts-combo-box` (TT200-DN \| TT133-DNN) — mặc định: đọc từ `fse001/b`, **readonly** nếu đã chốt ở onboarding | required |
| Bảng map mã số dòng ↔ biến công thức | Chỉ số, DuPont | `nts-grid` read-only — tự sinh theo biểu mẫu đã chọn, không edit tay | — |

> Đây là bản sao thao tác nhanh của SSOT `fse001/b`. Nếu DN đã chọn chế độ ở onboarding, màn này chỉ hiển thị/khóa.

### `frp001/c` — Setting: Kết nối dữ liệu
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Import Excel B01/B02/B03 | Nguồn số liệu tab `a` | `nts-file-upload` (.xlsx) | đúng template mẫu B01/B02/B03 |
| Kết nối API phần mềm kế toán/ngân hàng | Số liệu BCTC & sao kê | `nts-combo-box` chọn provider + `nts-text-editor` API key (masked) | VB-03: giữ audit trail nguồn nhập |
| Lịch đồng bộ | Tần suất kéo số | `nts-combo-box` (Thủ công \| Hàng ngày \| Hàng tuần) — mặc định: **Thủ công** | — |

---

## frp002 — Dòng tiền

### `frp002/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Dòng tiền thực tế | CFO / CFI / CFF (từ B03) | Ch.2 | VB-07 (GTGT tác động CFO) |
| Dự báo dòng tiền | 13 tuần / theo tháng | Ch.26-27 | — |
| Dòng tiền tự do (FCF) | FCF = CFO − CapEx | Ch.2 | — |
| Số dư tiền mặt tối ưu | Mô hình **Miller-Orr**: giới hạn trên/dưới, điểm quay về mục tiêu | Ch.27 | — |

### `frp002/b` — Setting: Tham số tiền mặt
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Chi phí giao dịch mua/bán CK ngắn hạn | Điểm quay về Miller-Orr | `nts-number-editor` (VNĐ/lần) | > 0 |
| Phương sai dòng tiền ngày | Khoảng cách giới hạn trên–dưới | `nts-number-editor` (VNĐ²) | > 0 |
| Giới hạn dưới tiền mặt (min) | Miller-Orr | `nts-number-editor` (VNĐ) — chính sách DN | ≥ 0 |
| Kết nối dữ liệu | Nguồn CFO | *(không field riêng)* — dùng chung `frp001/c` | — |

---

## frp003 — Vốn lưu động

### `frp003/a` (MAIN)

| Tab | Nội dung / Công thức | Chương |
|---|---|---|
| Chu kỳ chuyển đổi tiền mặt | CCC = Kỳ tồn kho + Kỳ thu tiền − Kỳ trả tiền | Ch.28 |
| Công nợ tổng hợp | DSO, DPO | Ch.28 |
| Tồn kho | Vòng quay tồn kho | Ch.28 |
| Hạn mức tín dụng ngắn hạn | Theo tồn kho/công nợ | Ch.26 |
| Mô hình đặt hàng kinh tế (EOQ) | EOQ = √(2 × Nhu cầu × Chi phí đặt hàng / Chi phí lưu kho) | Ch.28 |
| Tồn kho an toàn & điểm đặt hàng lại | ROP = Nhu cầu bình quân × Thời gian giao hàng + Tồn kho an toàn | Ch.28 |

### `frp003/b` — Setting: Tham số vốn lưu động
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Chi phí đặt hàng / lần | EOQ | `nts-number-editor` (VNĐ/lần) | > 0 |
| Chi phí lưu kho / đơn vị / kỳ | EOQ | `nts-number-editor` (VNĐ/đv/kỳ) | > 0 |
| Thời gian giao hàng (lead time) | ROP | `nts-number-editor` (ngày, số nguyên) | ≥ 0 |
| Mức phục vụ (service level) → tồn kho an toàn | ROP | `nts-combo-box` (90% \| 95% \| 99%) — mặc định: **95%** | 0–100% |

> Nhóm này **không có ràng buộc pháp lý cứng** — thuần công thức quản trị. Không cần Setting theo ngày hiệu lực.
