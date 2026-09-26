# FRM-101 — Quản lý Biến số Hệ thống

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Cài đặt → Biến số                            |
| **Persona chính** | CFO, QTV                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | C                                                        |

---

## 1. Mục đích (1–2 câu)

Định nghĩa biến `{DoanhThu}`, `{LNST}`… — kiểu, nguồn BCTC hoặc nhập tay — dùng trong engine công thức.

## 2. User story

> Là **QTV**, tôi muốn **map biến DoanhThu tới B02 dòng DT**, để **công thức tự lấy số từ DATA khi evaluate**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện  | Đến tiếp |
|---------------|------------|----------|
| FORM-02       | Thiếu biến | FRM-101  |
| FORM settings | —          | FRM-101  |

## 4. Bố cục (wire)

```
┌─ Grid biến: Mã | Tên hiển thị | Kiểu | Nguồn | Chỉ tiêu BCTC | Mô tả | [Sửa] ────┐
├─ Form thêm/sửa ───────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy] [Thêm biến]                                                          │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã             | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú     |
|----------------|---------------|----------|:--:|---------------------|
| `MaBien`       | Mã biến       | Text     | ✓  | `{DoanhThu}` unique |
| `TenBien`      | Tên hiển thị  | Text     | ✓  |                     |
| `KieuDuLieu`   | Kiểu          | Dropdown | ✓  | Số/Tiền/%/Ngày      |
| `NguonDuLieu`  | Nguồn         | Dropdown | ✓  | BCTC/Nhập tay/API   |
| `DuongDanBCTC` | Chỉ tiêu BCTC | Text     |    | B02 dòng 01         |
| `MoTa`         | Mô tả         | Text     |    |                     |

**Biến chuẩn:** `{DoanhThu}`, `{CA}`, `{CL}`, `{LNST}`…

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút           | Kết quả  | Quyền    |
|---------------|----------|----------|
| **Lưu**       | Persist  | QTV, CFO |
| **Hủy**       | Discard  |          |
| **Thêm biến** | Form mới | QTV      |

## 8. Quy tắc & validation

1. MaBien format `{Name}` unique.
2. Nguồn BCTC → bắt buộc DuongDanBCTC.
3. Không xóa biến đang dùng công thức Hoạt động.

## 9. API / dữ liệu

| Method  | Resource                   |
|---------|----------------------------|
| GET/PUT | `/settings/form/variables` |

## 10. Empty / Error / Stale

| State           | Copy VN                                  |
|-----------------|------------------------------------------|
| Xóa biến in-use | *"Biến đang được công thức #n sử dụng."* |

## 11. UAT tối thiểu

| ID               | Given             | When         | Then          |
|------------------|-------------------|--------------|---------------|
| UAT-SETFORM01-01 | Map {DoanhThu}→DT | Evaluate #30 | Lấy đúng BCTC |
| UAT-SETFORM01-02 | Trùng MaBien      | Lưu          | Lỗi unique    |

## 12. Cần bổ sung? (review)

| # | Thiếu                  | Mức | Đề xuất               |
|---|------------------------|:---:|-----------------------|
| 1 | **Grid CRUD layout**   | P0  | §4 invented           |
| 2 | Catalog biến seed 510+ | P1  | Migration script (BE) |

## 13. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- DATA-02: [MAIN-DATA-02.md](../MAIN-DATA-02/)
