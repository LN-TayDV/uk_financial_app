# FRM-002 — Soạn thảo Công thức

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | FORM                                                             |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)         |
| **Menu**          | Công thức → Soạn thảo                                            |
| **Persona chính** | CFO, QTV                                                         |
| **Priority MVP**  | P1 → **Defer authoring**                                         |
| **Độ chín**       | B                                                                |
| **Portfolio**     | **THIN/DEFER P2** — MVP = clone nhẹ; prioritize FORM-01 evaluate |

---

## 1. Mục đích (1–2 câu)

Tạo/sửa công thức tùy chỉnh với editor biểu thức và thư viện biến kéo-thả.

## 2. User story

> Là **QTV**, tôi muốn **nhân bản #30 và điều chỉnh cho DN**, để **dùng công thức nội bộ trên phân tích**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện | Đến tiếp      |
|---------|-----------|---------------|
| FORM-01 | Nhân bản  | FORM-02 edit  |
| Menu    | Tạo mới   | FORM-02 blank |

## 4. Bố cục (wire)

```
┌─ Tên * | Mã (auto) | Nhóm * | Trạng thái ────────────────────────────────────────┐
├─ Trái: Thư viện biến ────┬─ Phải: Editor biểu thức ────────────────────────────┤
│ {DoanhThu} {LNST}…        │  ROE = (LNST / DoanhThu) × …  [Kiểm tra cú pháp]     │
├─ Mô tả nghiệp vụ (textarea) ────────────────────────────────────────────────────┤
└─ [Hủy] [Lưu nháp] [Lưu & Kích hoạt] [Chạy thử → SET-FORM-02] ───────────────────┘
```

## 5. Trường & control

| Mã             | Nhãn VN    | Kiểu     | BB | Nguồn / Ghi chú |
|----------------|------------|----------|:--:|-----------------|
| `TenCongThuc`  | Tên        | Text     | ✓  | Tiếng Việt      |
| `MaCongThuc`   | Mã         | Text     |    | Auto/custom     |
| `NhomCongThuc` | Nhóm       | Dropdown | ✓  |                 |
| `BieuThuc`     | Biểu thức  | Editor   | ✓  | Engine syntax   |
| `BienSuDung`   | Biến dùng  | List     |    | SET-FORM-01     |
| `MoTa`         | Mô tả      | Textarea |    |                 |
| `TrangThai`    | Trạng thái | Dropdown |    | Nháp/Hoạt động  |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút                  | Kết quả          | Quyền    |
|----------------------|------------------|----------|
| **Kiểm tra cú pháp** | Báo lỗi          | CFO, QTV |
| **Lưu nháp**         | Chưa lên FORM-01 | QTV      |
| **Lưu & Kích hoạt**  | Hiện thư viện    | QTV      |
| **Chạy thử**         | SET-FORM-02      | CFO, QTV |
| **Hủy**              | Quay FORM-01     |          |

## 8. Quy tắc & validation

1. Biến phải tồn tại SET-FORM-01.
2. Cú pháp hợp lệ trước Kích hoạt.
3. Công thức đóng băng → read-only.

## 9. API / dữ liệu

| Method       | Resource                    |
|--------------|-----------------------------|
| GET/POST/PUT | `/formulas/custom`          |
| POST         | `/formulas/validate-syntax` |

## 10. Empty / Error / Stale

| State       | Copy VN                                        |
|-------------|------------------------------------------------|
| Lỗi cú pháp | *"Biến {X} không tồn tại / ngoặc không khớp."* |
| Đóng băng   | Chỉ xem — không Lưu                            |

## 11. UAT tối thiểu

| ID            | Given            | When             | Then              |
|---------------|------------------|------------------|-------------------|
| UAT-FORM02-01 | Biểu thức hợp lệ | Kích hoạt        | Xuất hiện FORM-01 |
| UAT-FORM02-02 | Biến sai         | Kiểm tra cú pháp | Lỗi hiển thị      |
| UAT-FORM02-03 | Lưu nháp         | FORM-01 lọc      | Trạng thái Nháp   |

## 12. Cần bổ sung? (review)

| # | Thiếu                              | Mức | Đề xuất                                            |
|---|------------------------------------|:---:|----------------------------------------------------|
| 1 | **Portfolio: DEFER** editor đầy đủ | P2  | MVP chỉ nhân bản + đổi nhãn; evaluate trên FORM-01 |
| 2 | Versioning custom                  | P2  | Audit khi mở authoring                             |

## 13. Liên kết

- Parent: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- SET-FORM-02: [SET-FORM-02.md](../SET-FORM-02/)
