# MAIN-APAR-01 — Phân tích Phải thu & Tuổi nợ

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | APAR |
| **Parent** | [APAR/README.md](../../APAR/README.md) |
| **Menu** | Công nợ → Phải thu & tuổi nợ |
| **Persona chính** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Phân tích WC phải thu: aging snapshot theo **5 bucket chuẩn** (days past due), DSO 24 tháng bảng+line — insight quyết định, không nhắc nợ ops.

## 2. User story

> Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất lượng thu và rủi ro tín dụng KH**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME PT quá hạn | Click | APAR-01 (lọc PD*) |
| TS Hub | metric DSO | APAR-01 RANGE |
| Deep-link | `?asOf=` / `?bucket=` | Snapshot + filter |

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

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `asOf` | Ngày snapshot | Date | ✓ | |
| `TongPhaiThu` | Tổng phải thu | Tiền | | Σ còn nợ |
| `TyLeNoXau` | Tỷ lệ quá hạn | % | | Σ PD* / Tổng |
| `DSO` | Kỳ thu tiền BQ | Ngày | | `#17` |
| `CCC` | Chu kỳ tiền mặt | Ngày | | `#97` strip (DSO+DIO−DPO) |
| `TuKy` / `DenKy` | Dải DSO | Period | ✓ | 24M |
| `AnalysisMode` | Mode | Enum | ✓ | RANGE |
| `days_past_due` | Quá hạn (ngày) | Số | | max(0, asOf−Hạn); NULL nếu Trong hạn → hiển thị "—" |
| `bucket_id` | Bucket | Enum | | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P |
| `PhanTramHanMuc` | % hạn mức | % | | SET-APAR-01 |

### 5.1 Bucket aging chuẩn (SSOT — đóng G3)

| `bucket_id` | Nhãn VN | `days_past_due` |
|-------------|---------|-----------------|
| `CURRENT` | Trong hạn | ≤ 0 |
| `PD1_30` | Quá hạn 1–30 ngày | 1–30 |
| `PD31_60` | Quá hạn 31–60 ngày | 31–60 |
| `PD61_90` | Quá hạn 61–90 ngày | 61–90 |
| `PD90P` | Quá hạn >90 ngày | > 90 |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 24M |
| Grain · Horizon | M · 24M |
| Bảng | Aging snapshot + DSO 24M |
| Chart | Stacked **5 bucket** + line `ar.dso` |
| series_id | `apar.dso` · snapshot `ar.aging_snapshot` |
| TC-01…05 | Có trên DSO bảng |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Aging + cột bucket | CFO, KTT |
| **Lọc quá hạn** | Chip = 4 bucket PD* | CFO |
| **Chip bucket** | Filter 1 bucket | CFO |
| **Mở nguồn dữ liệu** | DATA-04 AR | KTT |
| **? DSO** | UI-EXPLAIN `#17` | Xem |
| **→ CF-02** | Feed thu (deep-link) | CFO |

## 8. Quy tắc & validation

1. `dpd = asOf − HanThanhToan` (ngày dương lịch); map bucket theo §5.1.
2. Σ 5 bucket = `TongPhaiThu` (±1₫).
3. Vượt hạn mức SET-APAR-01 (≥ `CanhBaoDatPhanTram`) → hàng đỏ.
4. DSO tooltip `#17`.
5. **Đã bỏ:** gửi nhắc nợ, ghi nhận thu KT.
6. Cutoffs bucket **cố định MVP** (không cấu hình UI).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/apar/ar/aging?asOf=&bucket=` → `{ rows[], buckets: { CURRENT, PD1_30, … amounts } }` |
| GET | `/analytics/series?series_id=apar.dso&from=&to=` |
| GET | `/analytics/matrix?metrics=DSO&grain=M&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa AR | *"Chưa nạp phải thu mở. [Nguồn dữ liệu]"* |
| Stale snapshot | Badge *Stale* |
| Σ lệch | *"Tổng bucket không khớp tổng phải thu — kiểm tra import."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-APAR01-01 | AR open + 24M history | Mở | Aging 5 bucket + DSO bảng/chart |
| UAT-APAR01-02 | KH vượt HM | Grid | Ô đỏ |
| UAT-APAR01-03 | ? DSO | Explain | `#17` lineage |
| UAT-APAR01-04 | Σ bucket | Validate | Khớp tổng ±1₫ |
| UAT-APAR01-05 | HĐ dpd=45 | Map | Badge `31–60` |
| UAT-APAR01-06 | Chip `>90` | Lọc | Chỉ dòng PD90P |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Peer IND trên chart | P1 | SET-IND P1 |
| 2 | Đổi cutoffs bucket theo ngành | Out | P2 — giữ chuẩn cố định MVP |
| 3 | **Enterprise Chart Standard, đã sửa 20/07/2026** | ✅ Done | KPI stack-bar 5-bucket dùng CÙNG màu `#f79009` cho `PD31_60` và `PD61_90` — mất khả năng phân biệt trực quan 2 mức rủi ro khác nhau (README: PD31_60="rủi ro tín dụng tăng", PD61_90="cần hành động thu/đàm phán"). Đổi `PD61_90` sang `#dc6803` (cam đậm hơn, giữa warn/danger) — đồng bộ badge Grid aging. Đồng thời chart "Cơ cấu tuổi nợ 12 kỳ" legend liệt 4 mục (kể cả dot `#54a889` "1–30") nhưng SVG chỉ vẽ 3 dải màu — legend/chart lệch nhau, đã sửa legend còn đúng 3 mục khớp SVG thực tế |
| 4 | **Time Series — CAGR, đã bổ sung 20/07/2026** | ✅ Done | Bảng DSO 24M đủ ≥3 kỳ nhưng chưa có chỉ báo tốc độ cải thiện gộp — thêm CAGR 24 tháng (44→37 ngày, −8,3%/năm) |

**Formula Coverage summary (khung 02 §5c):** Module `WORKING_CAPITAL` (DSO `#17`, CCC `#97`). Áp dụng &
đã hiển thị: DSO 24M bảng+line, CCC strip, aging 5-bucket. Không áp dụng (có lý do): EOQ/ROP/Baumol
(#103–105) — thuộc CF module (SET-CF-02), APAR không sở hữu tồn kho/thu mua; Safety stock — gap thật
toàn hệ thống (`formulas-map.md §9.2` WORKING_CAPITAL), chưa có công thức nào viết, không riêng màn
này. "Tỷ lệ quá hạn"/aging bucket là logic UI thuần (Σ PD*/Tổng), không thuộc catalog `#1–510`.

**Data Source Classification (bước 4b):** `days_past_due`/`bucket_id`/Grid aging = `Import` (DATA-04
AR). `DSO`/`CCC` chuỗi 24M = `Tính tự động` (suy từ BCTC theo kỳ đã import, không nhập tay). `%HanMuc`
= `Kế thừa màn khác` (SET-APAR-01, không nhập lại ở đây). Không có field nào cần nguồn ngoài phạm vi
sản phẩm (`product/10 §0`) — toàn bộ dữ liệu AR đã nằm trong chuỗi Import BCTC/AR-AP đã chốt.

**Time-series evaluation record (khung 02 §6b):** MoM/YoY (#4) — áp dụng, cột Δ/YoY bảng DSO. CAGR
(#5) — áp dụng, bổ sung hôm nay. Rolling/Moving Average (#3/#11) — không áp dụng, chuỗi tháng đã đủ
mượt (22 tháng ổn định 27–31% trước khi có 2 khoản lớn mới quá hạn), MA sẽ làm mờ đúng tín hiệu cần
thấy. Seasonality (#7) — không áp dụng, 24 tháng không thấy chu kỳ mùa vụ rõ rệt (xu hướng đơn điệu
cải thiện). Budget vs Actual (#9) — không áp dụng, chưa có DSO target/budget được CFO duyệt. Forecast
(#8) — không áp dụng, chưa có trong SPEC (new-logic).

**Đã đóng:** G3 bucket aging chuẩn (5 bucket days past due).

## 13. Liên kết

- Parent: [APAR/README.md](../../APAR/README.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
