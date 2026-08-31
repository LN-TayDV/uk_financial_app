# MAIN-APAR-02 — Phân tích Phải trả & Lịch đến hạn

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | APAR |
| **Parent** | [APAR/README.md](../../APAR/README.md) |
| **Menu** | Công nợ → Phải trả & lịch đến hạn |
| **Persona chính** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích (1–2 câu)

Insight phải trả: lịch đến hạn tuần, DPO 24M, AP aging **5 bucket chuẩn**, tiết kiệm CK sớm mô phỏng — feed CF-02 chi, không lệnh chi.

## 2. User story

> Là **CFO**, tôi muốn **xem AP đến hạn 7 ngày, cấu nợ AP theo bucket, và DPO theo tháng**, để **lên kế hoạch thanh toán và tối ưu dòng tiền**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME AP 7N | Click | APAR-02 lọc tuần |
| CF-02 | Chi dự kiến | APAR-02 |
| Deep-link | `?week=` / `?bucket=` | Lịch tuần / aging filter |

## 4. Bố cục (wire)

```
┌─ asOf: [30/06/2026]  Mode: RANGE 24M ─────────────────────────────────────────────┐
│ KPI: Tổng AP | DPO #19 | Tiết kiệm CK sớm | Đến hạn 7 ngày                       │
│ Chip aging AP: [All] [Trong hạn] [1–30] [31–60] [61–90] [>90]                     │
├─ Danh sách NCC / lịch tuần (snapshot) ───────────────────────────────────────────┤
├─ BẢNG DPO 24M: Tháng | DPO | Δ | YoY | CERT ─────────────────────────────────────┤
├─ CHART: Line ap.dpo + stacked AP aging 5 bucket ─────────────────────────────────┤
└─ [Xuất lịch TT] [Đưa vào giả định CF-02] [? DPO] [Mở DATA] ─────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TongPhaiTra` | Tổng phải trả | Tiền | | |
| `DPO` | Kỳ trả nợ BQ | Ngày | | `#19` |
| `TietKiemCKSom` | Tiết kiệm CK sớm | Tiền | | Mô phỏng SET-APAR |
| `LichTuan` | Lịch tuần | Grid | | Feed CF-02 |
| `TuKy` / `DenKy` | Dải DPO | Period | ✓ | 24M |
| `days_past_due` | Quá hạn (ngày) | Số | | Giống APAR-01 |
| `bucket_id` | Bucket AP | Enum | | Cùng SSOT § G3 / APAR-01 §5.1 |
| NCC grid | Đối tác, HĐ, hạn… | Grid | | DATA-04 AP |

### 5.1 Bucket (đồng bộ APAR-01)

Cùng bảng `CURRENT` · `PD1_30` · `PD31_60` · `PD61_90` · `PD90P` — xem parent [03 § Bucket](../../03-phan-he-cong-no.md).

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 24M |
| Grain · Horizon | M · 24M |
| Bảng | Lịch tuần + DPO 24M |
| Chart | Line `ap.dso` + stacked **5-bucket** aging |
| series_id | `apar.dpo` · `ap.aging_snapshot` |
| TC-01…05 | Có |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất lịch thanh toán** | Excel/PDF | CFO |
| **Đưa vào giả định CF-02** | Deep-link / flag feed | CFO |
| **Chip bucket** | Lọc aging AP | CFO |
| **? DPO** | UI-EXPLAIN | Xem |
| **Mở DATA** | DATA-04 AP | KTT |

## 8. Quy tắc & validation

1. Không tạo lệnh chi / đề xuất EXP.
2. Tiết kiệm CK = mô phỏng nếu trả trước (SET-APAR-01 %).
3. Mode RANGE 24M; snapshot lịch tuần asOf.
4. Aging AP: cùng công thức dpd + 5 bucket như APAR-01; Σ = `TongPhaiTra` (±1₫).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/apar/ap/schedule?asOf=&week=` |
| GET | `/apar/ap/aging?asOf=&bucket=` |
| GET | `/analytics/series?series_id=apar.dpo&...` |
| POST | `/apar/ap/feed-cf-forecast` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa AP | *"Chưa nạp phải trả mở."* |
| Tuần không có HĐ | *"Không có khoản đến hạn tuần này."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-APAR02-01 | AP + 24M | Mở | DPO bảng + chart 5 bucket |
| UAT-APAR02-02 | Đưa vào CF-02 | Bấm | CF-02 chi có AP |
| UAT-APAR02-03 | CK sớm 2% | Hiển thị | Tiết kiệm mô phỏng |
| UAT-APAR02-04 | Xuất lịch | PDF | Có NCC + hạn |
| UAT-APAR02-05 | Σ AP aging | Validate | = Tổng AP ±1₫ |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | UX confirm *Đưa vào CF-02* | P1 | P1-6 gap |
| 2 | **Bug thật, đã sửa 20/07/2026:** thiếu hẳn Grid aging AP | ✅ Done | SPEC §4/§5.1 và README cam kết "Chip aging AP" filter + bảng 5-bucket, nhưng `index.html` **không hề có** — chỉ có bảng "Lịch thanh toán tuần" (mục đích khác, chỉ 5 NCC đến hạn gần). UAT-APAR02-05 ("Σ AP aging = Tổng AP ±1₫") không thể pass vì không có gì để verify. Đã thêm card "Grid aging phải trả (snapshot)" (stack-bar 5 bucket + chip filter + bảng 7 NCC), Σ 5 bucket = 19.680.000.000 = đúng `TongPhaiTra` (±0₫), cùng thang màu/JS filter với APAR-01 |
| 3 | **Enterprise Chart Standard, đã sửa 20/07/2026** | ✅ Done | Cùng lỗi legend/chart lệch nhau như APAR-01 (4 mục legend, 3 dải SVG) — sửa còn đúng 3 mục |
| 4 | **Time Series — CAGR, đã bổ sung 20/07/2026** | ✅ Done | Thêm CAGR 24 tháng DPO (38→42 ngày, +5,1%/năm) dưới bảng DPO 24M |

**Formula Coverage summary (khung 02 §5c):** Module `WORKING_CAPITAL` (DPO `#19`). Áp dụng & đã hiển
thị: DPO 24M bảng+line, aging AP 5-bucket (bổ sung hôm nay), tiết kiệm CK sớm mô phỏng. Không áp dụng
(có lý do): "Tiết kiệm CK sớm" **không thuộc catalog `#1–510`** (đã grep
`finance-formula-full-catalog.ts` — không có entry "cash discount"/"trade credit cost") — đây là logic
nghiệp vụ thuần (Số tiền × %CK từ SET-APAR-01), giữ nguyên không gắn `#CT` giả.

**Data Source Classification (bước 4b):** Grid aging AP/lịch tuần = `Import` (DATA-04 AP). `DPO`/Tiết
kiệm CK sớm chuỗi 24M = `Tính tự động`. `%CK sớm` áp dụng = `Kế thừa màn khác` (SET-APAR-01). Checkbox
"Feed CF-02" = tương tác chọn, không phải nhập dữ liệu mới. Không có field nào cần nguồn ngoài
`product/10 §0`.

**Time-series evaluation record (khung 02 §6b):** MoM/YoY (#4) — áp dụng. CAGR (#5) — áp dụng, bổ
sung hôm nay. Rolling (#3) — không áp dụng, cùng lý do APAR-01 (chuỗi đã mượt). Seasonality (#7) —
không áp dụng, thanh toán NCC B2B không thấy mùa vụ trong 24 tháng. Budget vs Actual (#9) — không áp
dụng, chưa có DPO target được duyệt. Time Drill Down (#13) — áp dụng qua `? DPO` (UI-EXPLAIN).

**Đã đóng:** G3 bucket aging AP (đồng bộ AR).

## 13. Liên kết

- Parent: [APAR/README.md](../../APAR/README.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)
