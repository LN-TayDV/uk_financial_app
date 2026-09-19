# business-analysis — fn-sys-101 (SET-SYS-01 — Doanh nghiệp & chế độ BCTC)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nhập thông tin DN in báo cáo (tên, MST, địa chỉ, ngành, loại hình) và chọn thông tư kế toán
(TT200/133/99) để interpret BCTC import — **không** phải wizard kế toán đầy đủ. Đây là màn Setting
đầu tiên (bước 2, sau SYS-07) trong luồng triển khai.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock dữ liệu DN hard-code (nếu có) hoặc form trống
       → user điền 7 field
       → user đổi CheDoKeToan → modal cảnh báo remap (text tĩnh, không link thật)
       → user Lưu → cập nhật mock state cục bộ
       → user Hủy → khôi phục form ban đầu
(Chưa có API /settings/sys/company thật — chỉ mock UI)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `TenDoanhNghiep` | Tên DN | Text (BB) | Header báo cáo | Bỏ trống vẫn cho Lưu |
| `MaSoThue` | MST | Text (BB) | | Không validate định dạng |
| `DiaChiTruSo` | Địa chỉ | Text (BB) | | — |
| `NganhNghe` | Ngành / mã | Text | Không bắt buộc | — |
| `LoaiHinhDN` | Loại hình | Dropdown (BB) | Lớn/vừa/siêu nhỏ | Option mock thiếu |
| `CheDoKeToan` | Thông tư | Dropdown (BB) | TT200/133/99 | Đổi giá trị không hiện modal remap |
| `NamTaiChinhBatDau` | Tháng NT | Number 1–12 (BB) | `<input type="number" min="1" max="12">` (SPEC §12 mục 1) | Cho nhập ngoài 1–12 |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: đổi TT → bắt buộc hiện modal nhắc remap
trước khi Lưu; không xóa số liệu cũ.

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] `NamTaiChinhBatDau` dùng `<input type="number" min="1" max="12">`
- [ ] Đổi `CheDoKeToan` → hiện modal cảnh báo remap (text tĩnh, không navigate thật vì `SET-DATA-02` chưa bootstrap)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi form 7 field | TM-01-01, TM-01-02 | render + validate BB |
| Đổi modal remap | TM-02-01 | hiện đúng khi đổi TT |
| Đổi NamTaiChinhBatDau | TM-01-03 | chặn ngoài 1–12 |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Lưu | Không chặn field BB trống | TM-01-01 |
| OP-02 | Đổi CheDoKeToan | Không hiện modal remap | TM-02-01 |
| OP-03 | Nhập NamTaiChinhBatDau | Cho nhập ngoài 1–12 | TM-01-03 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS101-01 | Chưa cấu hình → block DATA import *"Thiết lập DN trước"* (mock message, DATA chưa xây) |
| 🟡 | E-SYS101-02 | Field BB trống vẫn cho Lưu |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: thiết kế `GET/PUT /settings/sys/company` — 7 field trong §2; PUT là full replace hay partial patch; có cần optimistic locking (version/etag) khi nhiều KTT sửa đồng thời không.
- (b) Đổi `CheDoKeToan` hiện chỉ cảnh báo tĩnh — cần user xác nhận quy trình remap dữ liệu thật (field nào bị ảnh hưởng, tự động hay thủ công) khi `SET-DATA-02` bootstrap.
- (d) Chốt danh sách chế độ kế toán hỗ trợ chính thức (TT200/133/99 đã đủ chưa, có cần TT202 hợp nhất); tiêu chí phân loại `LoaiHinhDN` (lớn/vừa/nhỏ/siêu nhỏ) theo văn bản pháp luật hiện hành (Nghị định 80/2021) để validate thay vì để dropdown tự do.
