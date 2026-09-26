# DAT-103 — Ngưỡng stale & cảnh báo thiếu field

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Stale & cảnh báo       |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## 1. Mục đích (1–2 câu)

Định nghĩa số ngày coi là stale theo loại nguồn và ngưỡng lệch tiền BCTC–NH; email cảnh báo.

## 2. User story

> Là **KTT**, tôi muốn **nhận cảnh báo khi sao kê quá 2 ngày hoặc lệch BCTC**, để **HOME và CF không hiển thị số cũ im
lặng**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện | Đến tiếp |
|---------------|-----------|----------|
| DATA settings | —         | DAT-103  |

## 4. Bố cục (wire)

```
┌─ Ngưỡng stale & cảnh báo ───────────────────────────────────────────────────────┐
│ BCTC (ngày) * | NH (ngày) * | AR/AP (ngày) * | Lệch BCTC–NH (%) * | Email *     │
│ [Lưu] [Hủy] [Gửi email thử]                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                     | Nhãn VN            | Kiểu        | BB | Nguồn / Ghi chú           |
|------------------------|--------------------|-------------|:--:|---------------------------|
| `SoNgayStale_BCTC`     | Stale BCTC (ngày)  | Số          | ✓  | Mặc định 30 quý / 7 tháng |
| `SoNgayStale_BANK`     | Stale NH (ngày)    | Số          | ✓  | Mặc định 2                |
| `SoNgayStale_ARAP`     | Stale AR/AP (ngày) | Số          | ✓  | Mặc định 3                |
| `NguongLechTienBctcNh` | Lệch BCTC–NH       | % hoặc tiền | ✓  | Warn                      |
| `EmailCanhBao`         | Email cảnh báo     | Email       | ✓  |                           |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút               | Kết quả           | Quyền    |
|-------------------|-------------------|----------|
| **Lưu**           | Áp dụng ngưỡng    | QTV, KTT |
| **Hủy**           | Discard           | QTV      |
| **Gửi email thử** | Test notification | QTV      |

## 8. Quy tắc & validation

1. Số ngày stale ≥ 1.
2. Email hợp lệ format.
3. Thay đổi → re-evaluate ma trận DATA-01.

## 9. API / dữ liệu

| Method  | Resource                          |
|---------|-----------------------------------|
| GET/PUT | `/settings/data/stale-thresholds` |

## 10. Empty / Error / Stale

| State             | Copy VN                          |
|-------------------|----------------------------------|
| Mặc định hệ thống | Hiển thị gợi ý trong placeholder |

## 11. UAT tối thiểu

| ID               | Given                   | When    | Then         |
|------------------|-------------------------|---------|--------------|
| UAT-SETDATA03-01 | NH stale=2, asOf+3 ngày | DATA-01 | Ô NH = Stale |
| UAT-SETDATA03-02 | Lệch 5% > ngưỡng 2%     | CF-01   | Banner warn  |

## 12. Cần bổ sung? (review)

| # | Thiếu                       | Mức | Đề xuất       |
|---|-----------------------------|:---:|---------------|
| 1 | Khác biệt stale M vs Q BCTC | P1  | Logic backend |
| 2 | **Form layout**             | P0  | §4 invented   |

## 13. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- HOME stale: [HOME-00.md](../HOME-00/)
