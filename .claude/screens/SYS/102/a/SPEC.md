# SYS-102 — Thuế suất mô hình (TNDN / VAT tham chiếu)

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Thuế suất mô hình                            |
| **Persona chính** | KTT, QTV                                               |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | C                                                      |

---

## 1. Mục đích (1–2 câu)

Thuế TNDN cho mô hình WACC `(1−T)` và meta VAT tham chiếu — **không** build tờ khai thuế.

## 2. User story

> Là **KTT**, tôi muốn **đặt thuế suất TNDN 20%**, để **WACC và NPV dùng cùng T với thực tế DN**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện     | Đến tiếp |
|------------|---------------|----------|
| Triển khai | Sau SYS-01    | SYS-102  |
| SET-CFO-01 | Thuế readonly | SYS-102  |

## 4. Bố cục (wire)

```
┌─ Thuế suất cho mô hình phân tích ────────────────────────────────────────────────┐
│ Thuế TNDN (%) * | Phương pháp VAT (tham chiếu) | Kỳ kê khai VAT (tham chiếu)     │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã              | Nhãn VN        | Kiểu     | BB | Nguồn / Ghi chú |
|-----------------|----------------|----------|:--:|-----------------|
| `ThueSuatTNDN`  | Thuế TNDN      | %        | ✓  | Mặc định 20%    |
| `PhuongPhapVAT` | PP VAT         | Dropdown |    | Meta only       |
| `KyKeKhaiVAT`   | Kỳ kê khai VAT | Dropdown |    | Tuỳ chọn        |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút     | Kết quả         | Quyền    |
|---------|-----------------|----------|
| **Lưu** | Feed SET-CFO-01 | KTT, QTV |
| **Hủy** | Discard         |          |

## 8. Quy tắc & validation

1. ThueSuatTNDN 0–50% hợp lý.
2. Căn cứ tham chiếu Luật TNDN — không tờ khai.

## 9. API / dữ liệu

| Method  | Resource                  |
|---------|---------------------------|
| GET/PUT | `/settings/sys/tax-model` |

## 10. Empty / Error / Stale

| State    | Copy VN          |
|----------|------------------|
| Mặc định | 20% nếu chưa lưu |

## 11. UAT tối thiểu

| ID              | Given     | When            | Then             |
|-----------------|-----------|-----------------|------------------|
| UAT-SETSYS02-01 | TNDN 20%  | SET-CFO-01 WACC | Rd sau thuế đúng |
| UAT-SETSYS02-02 | Đổi T 15% | Lưu             | WACC recalc      |

## 12. Cần bổ sung? (review)

| # | Thiếu           | Mức | Đề xuất     |
|---|-----------------|:---:|-------------|
| 1 | **Form layout** | P0  | §4 invented |

## 13. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
