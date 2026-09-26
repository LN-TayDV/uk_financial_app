# SYS-107 — Ngôn ngữ & định dạng

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Ngôn ngữ & định dạng                         |
| **Persona chính** | QTV                                                    |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | C                                                      |

---

## 1. Mục đích (1–2 câu)

Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫` — bước đầu tiên triển khai.

## 2. User story

> Là **QTV**, tôi muốn **xác nhận định dạng tiền và ngày chuẩn VN**, để **mọi báo cáo nhất quán không kiểu Mỹ**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện           | Đến tiếp |
|------------|---------------------|----------|
| Triển khai | **Bước 1** đầu tiên | SYS-107  |

## 4. Bố cục (wire)

```
┌─ Ngôn ngữ & định dạng ────────────────────────────────────────────────────────────┐
│ Ngôn ngữ: Tiếng Việt (readonly MVP)                                               │
│ Định dạng ngày: dd/MM/yyyy (readonly)                                              │
│ Định dạng tiền: #.### ₫ (readonly)                                                 │
│ Đơn vị tiền mặc định: [VND ▼]                                                      │
│ [Lưu] [Hủy]                                                                        │
└────────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent chỉ liệt kê giá trị).*

## 5. Trường & control

| Mã                 | Nhãn VN        | Kiểu     | BB | Nguồn / Ghi chú       |
|--------------------|----------------|----------|:--:|-----------------------|
| `NgonNgu`          | Ngôn ngữ       | Label    | ✓  | Tiếng Việt — MVP lock |
| `DinhDangNgay`     | Định dạng ngày | Label    |    | dd/MM/yyyy            |
| `DinhDangTien`     | Định dạng tiền | Label    |    | #.### ₫               |
| `DonViTienMacDinh` | Đơn vị tiền    | Dropdown | ✓  | VND default           |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút     | Kết quả        | Quyền |
|---------|----------------|-------|
| **Lưu** | Persist locale | QTV   |
| **Hủy** | Discard        | QTV   |

## 8. Quy tắc & validation

1. MVP: không cho đổi sang kiểu Mỹ / EN UI.
2. Ảnh hưởng hiển thị toàn app + PDF export.
3. HOME header tên DN từ SYS-01.

## 9. API / dữ liệu

| Method  | Resource               |
|---------|------------------------|
| GET/PUT | `/settings/sys/locale` |

## 10. Empty / Error / Stale

| State            | Copy VN               |
|------------------|-----------------------|
| Mặc định factory | VN / dd/MM/yyyy / VND |

## 11. UAT tối thiểu

| ID              | Given           | When          | Then                |
|-----------------|-----------------|---------------|---------------------|
| UAT-SETSYS07-01 | Số 154230000000 | Hiển thị HOME | `154.230.000.000 ₫` |
| UAT-SETSYS07-02 | Date field      | Nhập          | Mask dd/MM/yyyy     |

## 12. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất           |
|---|-----------------------------------|:---:|-------------------|
| 1 | Đa tiền tệ CF (USD tab) vs locale | P1  | CF-01 BoLocTienTe |
| 2 | **Form layout**                   | P0  | §4 invented       |

## 13. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- Nguyên tắc format: [00-nguyen-tac-chung.md](../../00-nguyen-tac-chung.md) §2
