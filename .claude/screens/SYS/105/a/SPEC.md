# SYS-105 — Kỳ phân tích & báo cáo

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Kỳ phân tích                                 |
| **Persona chính** | KTT                                                    |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | C                                                      |

---

## 1. Mục đích (1–2 câu)

Đặt kỳ phân tích hiện tại (tháng/quý) và badge trạng thái dữ liệu — gắn snapshot mọi màn insight.

## 2. User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng periodId**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện   | Đến tiếp |
|------------|-------------|----------|
| Triển khai | Sau SYS-02  | SYS-105  |
| Header app | Đổi kỳ (P1) | SYS-105  |

## 4. Bố cục (wire)

```
┌─ Kỳ phân tích & báo cáo ─────────────────────────────────────────────────────────┐
│ Kỳ hiện tại *: [2026-Q2 ▼]   Trạng thái: [Có BCTC / Thiếu / Stale] (readonly)   │
│ Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn): [__/__/____]                           │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                  | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú  |
|---------------------|---------------|----------|:--:|------------------|
| `KyHienTai`         | Kỳ đang xem   | Dropdown | ✓  | Tháng/Quý        |
| `TrangThaiDuLieuKy` | Trạng thái DL | Badge    |    | readonly DATA-01 |
| `HanNopBCTCNam`     | Nhắc lịch nộp | Date     |    | Không = nộp BH   |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút     | Kết quả            | Quyền    |
|---------|--------------------|----------|
| **Lưu** | Cập nhật kỳ global | KTT, QTV |
| **Hủy** | Discard            | KTT      |

## 8. Quy tắc & validation

1. KyHienTai phải nằm trên period spine.
2. **Đã bỏ:** chốt khóa sổ bút toán KT.
3. Ảnh hưởng mọi màn phân tích + HOME header.

## 9. API / dữ liệu

| Method  | Resource                                    |
|---------|---------------------------------------------|
| GET/PUT | `/settings/sys/current-period`              |
| GET     | `/data/readiness/summary?periodId=` (badge) |

## 10. Empty / Error / Stale

| State                 | Copy VN                                                |
|-----------------------|--------------------------------------------------------|
| Kỳ chưa có trên spine | *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02"* |

## 11. UAT tối thiểu

| ID              | Given         | When  | Then                 |
|-----------------|---------------|-------|----------------------|
| UAT-SETSYS05-01 | Đổi kỳ Q1→Q2  | Lưu   | HOME/CFO periodId Q2 |
| UAT-SETSYS05-02 | Q2 thiếu BCTC | Badge | *Thiếu*              |

## 12. Cần bổ sung? (review)

| # | Thiếu                       | Mức | Đề xuất                       |
|---|-----------------------------|:---:|-------------------------------|
| 1 | UI-PERIOD-BAR global header | P0  | G1 — đổi kỳ không cần vào SET |
| 2 | **Form layout**             | P0  | §4 invented                   |

## 13. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- HOME: [HOME-00.md](../HOME-00/)
- GOV: [MAIN-GOV-01.md](../MAIN-GOV-01/)
