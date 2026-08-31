# SET-SYS-03 — Tài khoản ngân hàng (nguồn thanh khoản)

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | SYS |
| **Parent** | [SYS/README.md](../../SYS/README.md) |
| **Menu** | Cài đặt → Ngân hàng |
| **Persona chính** | KTT, QTV |
| **Priority MVP** | P0 → **Merge** |
| **Độ chín** | C |
| **Portfolio** | **MERGE → SET-CF-01** (TK mặc định CF) |

---

## 1. Mục đích (1–2 câu)

Điểm vào cấu hình thanh khoản — link tới SET-CF-01 chi tiết và TK mặc định hiển thị CF-01.

## 2. User story

> Là **KTT**, tôi muốn **chọn TK mặc định trên dashboard dòng tiền**, để **mở CF-01 đúng tài khoản chính**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Triển khai | Sau SYS-04/05 | SET-SYS-03 |
| SET-CF-01 | Quay lại SYS | SET-SYS-03 |

## 4. Bố cục (wire)

```
┌─ Ngân hàng — nguồn thanh khoản ──────────────────────────────────────────────────┐
│ [Mở cấu hình chi tiết SET-CF-01]                                                 │
│ Tài khoản hiển thị mặc định trên CF-01: [VCB 1234… ▼]                            │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent mô tả link + 1 field).*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `LinkSetCf01` | Cấu hình chi tiết | Link | | → SET-CF-01 |
| `TaiKhoanHienThiMacDinh` | TK mặc định CF-01 | Dropdown | ✓ | Từ SET-CF-01 list |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Mở SET-CF-01** | Navigate chi tiết TK | KTT, QTV |
| **Lưu** | Lưu TK mặc định | KTT, QTV |
| **Hủy** | Discard | |

## 8. Quy tắc & validation

1. TK mặc định phải tồn tại trong SET-CF-01.
2. **Đã bỏ:** hạn mức CK, lệnh chi hàng loạt.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/bank-default` |
| GET | `/settings/cf/accounts` (read) |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa SET-CF-01 | *"Chưa có tài khoản — [Cấu hình CF]"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS03-01 | Chọn TK TCB | Mở CF-01 | Tab TCB active |
| UAT-SETSYS03-02 | Link SET-CF-01 | Click | Navigate đúng |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | ~~Portfolio: MERGE~~ | ✅ Done | Đã xác nhận 16/07/2026 — mock hiện tại đúng là stub (1 field TK mặc định + link SET-CF-01); CRUD đầy đủ chỉ còn ở SET-CF-01. Dòng này trước đó ghi sai là “chưa làm” |
| 2 | Xóa menu SYS riêng sau merge | P1 | IA — vẫn còn 2 mục menu riêng biệt (Cài đặt·SYS→Ngân hàng và Cài đặt·CF→Nguồn dữ liệu) trỏ 2 màn khác nhau cho cùng 1 khái niệm, có thể gây rối điều hướng dù nội dung đã đúng |

## 13. Liên kết

- Parent: [SYS/README.md](../../SYS/README.md)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
