# APA-001 — Phân tích Phải thu & Tuổi nợ

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Main                                                 |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Phải thu & tuổi nợ                         |
| **Persona chính** | CFO, KTT, GD                                         |
| **Priority MVP**  | P0                                                   |
| **Độ chín**       | A                                                    |

---

## 1. Mục đích (1–2 câu)

Phân tích WC phải thu: aging snapshot theo **5 bucket chuẩn** (days past due), DSO 24 tháng bảng+line — insight quyết
định, không nhắc nợ ops.

## 2. User story

> Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất lượng thu và rủi
ro tín dụng KH**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện             | Đến tiếp          |
|-----------------|-----------------------|-------------------|
| HOME PT quá hạn | Click                 | APAR-01 (lọc PD*) |
| TS Hub          | metric DSO            | APAR-01 RANGE     |
| Deep-link       | `?asOf=` / `?bucket=` | Snapshot + filter |

## 4. Bố cục (wire)

```
┌─ asOf: [30/06/2026]  Mode: RANGE 24M  Dải DSO: [24 tháng ▼] ─────────────────────┐
│ KPI: Tổng PT | Tỷ lệ quá hạn | DSO #17 | Stack 5 bucket %                        │
│ Chip bucket: [All] [Trong hạn] [1–30] [31–60] [61–90] [>90]                       │
├─ Grid aging: KH | HĐ | Ngày PH | Hạn | Còn nợ | dpd | Bucket | % HM ─────────────┤
├─ BẢNG DSO 24M: Tháng | DSO | Δ | YoY | CERT ─────────────────────────────────────┤
├─ CHART: Stacked 5-bucket aging + Line ar.dso 24M ────────────────────────────────┤
└─ [Lọc quá hạn] [Xuất Excel] [? DSO] [Mở DATA-04] [→ CF-02 thu] ─────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN         | Kiểu   | BB | Nguồn / Ghi chú                                     |
|------------------|-----------------|--------|:--:|-----------------------------------------------------|
| `asOf`           | Ngày snapshot   | Date   | ✓  |                                                     |
| `TongPhaiThu`    | Tổng phải thu   | Tiền   |    | Σ còn nợ                                            |
| `TyLeNoXau`      | Tỷ lệ quá hạn   | %      |    | Σ PD* / Tổng                                        |
| `DSO`            | Kỳ thu tiền BQ  | Ngày   |    | `#17`                                               |
| `CCC`            | Chu kỳ tiền mặt | Ngày   |    | `#97` strip (DSO+DIO−DPO)                           |
| `TuKy` / `DenKy` | Dải DSO         | Period | ✓  | 24M                                                 |
| `AnalysisMode`   | Mode            | Enum   | ✓  | RANGE                                               |
| `days_past_due`  | Quá hạn (ngày)  | Số     |    | max(0, asOf−Hạn); NULL nếu Trong hạn → hiển thị "—" |
| `bucket_id`      | Bucket          | Enum   |    | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P        |
| `PhanTramHanMuc` | % hạn mức       | %      |    | SET-APAR-01                                         |

### 5.1 Bucket aging chuẩn (SSOT — đóng G3)

| `bucket_id` | Nhãn VN            | `days_past_due` |
|-------------|--------------------|-----------------|
| `CURRENT`   | Trong hạn          | ≤ 0             |
| `PD1_30`    | Quá hạn 1–30 ngày  | 1–30            |
| `PD31_60`   | Quá hạn 31–60 ngày | 31–60           |
| `PD61_90`   | Quá hạn 61–90 ngày | 61–90           |
| `PD90P`     | Quá hạn >90 ngày   | > 90            |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                   |
|-----------------------|-------------------------------------------|
| AnalysisMode mặc định | RANGE 24M                                 |
| Grain · Horizon       | M · 24M                                   |
| Bảng                  | Aging snapshot + DSO 24M                  |
| Chart                 | Stacked **5 bucket** + line `ar.dso`      |
| series_id             | `apar.dso` · snapshot `ar.aging_snapshot` |
| TC-01…05              | Có trên DSO bảng                          |

## 7. Hành động

| Nút                  | Kết quả              | Quyền    |
|----------------------|----------------------|----------|
| **Xuất Excel**       | Aging + cột bucket   | CFO, KTT |
| **Lọc quá hạn**      | Chip = 4 bucket PD*  | CFO      |
| **Chip bucket**      | Filter 1 bucket      | CFO      |
| **Mở nguồn dữ liệu** | DATA-04 AR           | KTT      |
| **? DSO**            | UI-EXPLAIN `#17`     | Xem      |
| **→ CF-02**          | Feed thu (deep-link) | CFO      |

## 8. Quy tắc & validation

1. `dpd = asOf − HanThanhToan` (ngày dương lịch); map bucket theo §5.1.
2. Σ 5 bucket = `TongPhaiThu` (±1₫).
3. Vượt hạn mức SET-APAR-01 (≥ `CanhBaoDatPhanTram`) → hàng đỏ.
4. DSO tooltip `#17`.
5. **Đã bỏ:** gửi nhắc nợ, ghi nhận thu KT.
6. Cutoffs bucket **cố định MVP** (không cấu hình UI).

## 9. API / dữ liệu

| Method | Resource                                                                               |
|--------|----------------------------------------------------------------------------------------|
| GET    | `/apar/ar/aging?asOf=&bucket=` → `{ rows[], buckets: { CURRENT, PD1_30, … amounts } }` |
| GET    | `/analytics/series?series_id=apar.dso&from=&to=`                                       |
| GET    | `/analytics/matrix?metrics=DSO&grain=M&...`                                            |

## 10. Empty / Error / Stale

| State          | Copy VN                                                     |
|----------------|-------------------------------------------------------------|
| Chưa AR        | *"Chưa nạp phải thu mở. [Nguồn dữ liệu]"*                   |
| Stale snapshot | Badge *Stale*                                               |
| Σ lệch         | *"Tổng bucket không khớp tổng phải thu — kiểm tra import."* |

## 11. UAT tối thiểu

| ID            | Given                 | When     | Then                            |
|---------------|-----------------------|----------|---------------------------------|
| UAT-APAR01-01 | AR open + 24M history | Mở       | Aging 5 bucket + DSO bảng/chart |
| UAT-APAR01-02 | KH vượt HM            | Grid     | Ô đỏ                            |
| UAT-APAR01-03 | ? DSO                 | Explain  | `#17` lineage                   |
| UAT-APAR01-04 | Σ bucket              | Validate | Khớp tổng ±1₫                   |
| UAT-APAR01-05 | HĐ dpd=45             | Map      | Badge `31–60`                   |
| UAT-APAR01-06 | Chip `>90`            | Lọc      | Chỉ dòng PD90P                  |

## 12. Cần bổ sung? (review)

| # | Thiếu                         | Mức | Đề xuất                    |
|---|-------------------------------|:---:|----------------------------|
| 1 | Peer IND trên chart           | P1  | SET-IND P1                 |
| 2 | Đổi cutoffs bucket theo ngành | Out | P2 — giữ chuẩn cố định MVP |

**Đã đóng:** G3 bucket aging chuẩn (5 bucket days past due).

## 13. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
