# TSX-001 — Workspace Đa kỳ (bảng × chart)

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Workspace                                          |
| **Persona chính** | CFO, KTT, GD                                                         |
| **Priority MVP**  | P0                                                                   |
| **Độ chín**       | A                                                                    |

---

## 1. Mục đích (1–2 câu)

Workspace chọn metric + dải kỳ — bảng cột=kỳ đồng bộ chart line/area; trái tim trải nghiệm table & time-series.

## 2. User story

> Là **CFO**, tôi muốn **chọn ROE và 2 metric khác trên 8 quý**, để **phân tích linh hoạt như Excel model có governance
**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp      |
|-----------|--------------------------|---------------|
| CFO-01    | Mở TS cùng dải           | TS-01 prefill |
| HOME      | Lối tắt Đa kỳ            | TS-01         |
| Deep-link | `?metrics=ROE&from=&to=` | Prefill       |

## 4. Bố cục (wire)

```
┌─ Grain: ( ) Tháng (•) Quý ( ) Năm   Dải: [2023-Q1] → [2026-Q2]   Mode: RANGE ▼ ─┐
│ Metric: [ROE #30 ▼] [+ Thêm series]   Scenario: Actual ▼   Chỉ CERT: ☑          │
├─ KPI tóm tắt: Kỳ cuối | Δ QoQ | Δ YoY | CAGR dải | TTM (nếu M) ────────────────┤
├────────────────────────────┬────────────────────────────────────────────────────┤
│ BẢNG (cột = từng kỳ)       │ CHART line/area đa series                          │
├────────────────────────────┴────────────────────────────────────────────────────┤
│ [Xuất Excel] [Mở Explain] [Lưu view] [Gửi sang CFO-01]                          │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN       | Kiểu        | BB | Nguồn / Ghi chú |
|------------------|---------------|-------------|:--:|-----------------|
| `Grain`          | Tháng/Quý/Năm | Radio       | ✓  |                 |
| `TuKy` / `DenKy` | Dải           | Period      | ✓  | SET-TS-02 max   |
| `AnalysisMode`   | Mode          | Enum        | ✓  | RANGE default   |
| `MetricIds[]`    | Metric        | Multi       | ✓  | `#CT` / kpiCode |
| `OnlyCertified`  | Chỉ CERT      | Checkbox    |    |                 |
| `Scenario`       | Kịch bản      | Dropdown    |    | Actual          |
| `TablePivot`     | Pivot         | Enum        |    | Kỳ=cột default  |
| `KpiTomTat`      | KPI tóm tắt   | Label group |    | Cuối, Δ, CAGR   |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                |
|-----------------------|----------------------------------------|
| AnalysisMode mặc định | RANGE                                  |
| Grain · Horizon       | Q · SET-TS-01 default 12Q              |
| Bảng                  | Cột=kỳ, hàng=metric + Δ/CERT           |
| Chart                 | Line/area max 8 series; brush lọc bảng |
| series_id             | Dynamic per metric                     |
| TC-01…05              | Có                                     |

## 7. API / DTO

### Request DTOs

```typescript
// GET /analytics/matrix
interface MatrixQuery {
  metrics: string[];          // KPI codes e.g. ['ROE', 'DSO']
  grain: 'M' | 'Q' | 'Y';    // Độ phân giải
  fromPeriodId: string;       // e.g. "2025-Q1"
  toPeriodId: string;         // e.g. "2026-Q2"
  certifiedOnly: boolean;      // Chỉ kỳ đã CERT
  scenario: 'Actual' | 'Budget' | 'Forecast';
}

// GET /analytics/series
interface SeriesQuery {
  series_id: string[];         // Dynamic per metric
  fromPeriodId: string;
  toPeriodId: string;
}

// POST /formulas/evaluate-range
interface FormulaRangeRequest {
  formulaId: string;
  fromPeriodId: string;
  toPeriodId: string;
}

// PUT /settings/ts/views
interface SaveViewRequest {
  workspace: AnalysisWorkspaceConfig;
}

interface AnalysisWorkspaceConfig {
  grain: 'M' | 'Q' | 'Y';
  fromPeriodId: string;
  toPeriodId: string;
  analysisMode: 'RANGE' | 'YTD' | 'QTD' | 'CAGR';
  metricIds: string[];
  onlyCertified: boolean;
  scenario: 'Actual' | 'Budget' | 'Forecast';
}
```

### Result DTOs

```typescript
interface MatrixResponse {
  periods: PeriodInfo[];
  rows: MetricRowDTO[];
  certified: Record<string, boolean>;  // periodId -> certified flag
}

interface PeriodInfo {
  periodId: string;          // "2026-Q2"
  label: string;             // "Q2/2026"
  year: number;
  grain: 'M' | 'Q' | 'Y';
}

interface MetricRowDTO {
  metricId: string;           // e.g. "ROE"
  metricName: string;        // e.g. "Tỷ suất lợi nhuận"
  values: (number | null)[]; // Giá trị từng kỳ
  deltaQoQ: (number | null)[];  // Δ quarter-over-quarter
  deltaYoY: (number | null)[];  // Δ year-over-year
}

interface SeriesResponse {
  seriesId: string;
  points: SeriesPoint[];
}

interface SeriesPoint {
  periodId: string;
  value: number | null;
}

interface FormulaRangeResponse {
  formulaId: string;
  values: (number | null)[];
}
```

---

## 8. Hành động

| Nút                 | Kết quả            | Quyền |
|---------------------|--------------------|-------|
| **Xuất Excel**      | = bảng hiển thị    | CFO   |
| **Mở Explain**      | UI-EXPLAIN ô chọn  | Xem   |
| **Lưu view**        | SET-TS-01 favorite | CFO   |
| **Gửi sang CFO-01** | Deep-link cùng dải | CFO   |

## 9. Quy tắc & validation

1. Max 8 series/chart.
2. Kỳ thiếu: `—`; chart gap.
3. Brush chart → lọc cột bảng.

## 10. API / dữ liệu

| Method | Resource                                                     |
|--------|--------------------------------------------------------------|
| GET    | `/analytics/matrix?metrics=&grain=&from=&to=&certifiedOnly=` |
| GET    | `/analytics/series?series_id=&from=&to=`                     |
| POST   | `/formulas/evaluate-range`                                   |

## 11. Empty / Error / Stale

| State        | Copy VN                                       |
|--------------|-----------------------------------------------|
| Không metric | *"Chọn ít nhất một chỉ tiêu."*                |
| Dải trống    | *"Không có dữ liệu trên dải — [Nạp lịch sử]"* |

## 12. UAT tối thiểu

| ID        | Given       | When   | Then                     |
|-----------|-------------|--------|--------------------------|
| UAT-TS-01 | 8Q ROE CERT | RANGE  | Bảng 8 cột + line 8 điểm |
| UAT-TS-05 | Brush 4 quý | Chart  | Bảng lọc 4 cột           |
| UAT-TS-06 | Only CERT   | Toggle | Ẩn quý nháp              |
| UAT-TS-07 | Export      | Excel  | Khớp bảng                |

## 13. Cần bổ sung? (review)

| # | Thiếu                | Mức | Đề xuất |
|---|----------------------|:---:|---------|
| 1 | UI-PERIOD-BAR shared | P0  | G1      |

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | workspaceTitle | "Phân tích đa kỳ" | Tiêu đề trang workspace đa kỳ |
| 2 | grainSelector | Grain (M/Q/Y) | Độ mịn kỳ — Tháng, Quý, hoặc Năm |
| 3 | metricSelector | MetricIds[] — KPI đã chọn | Danh sách chỉ tiêu phân tích (tối đa 8) |
| 4 | fromPeriodSelector | FromPeriodId — kỳ bắt đầu | Ngày bắt đầu dải phân tích |
| 5 | toPeriodSelector | ToPeriodId — kỳ kết thúc | Ngày kết thúc dải phân tích |
| 6 | certifiedOnlyToggle | OnlyCertified | Chỉ hiển thị kỳ đã CERT (trạng thái chốt số liệu) |
| 7 | scenarioSelector | Scenario (Actual/Budget/Forecast) | Kịch bản dữ liệu hiển thị |
| 8 | analysisModeSelector | AnalysisMode (RANGE/YTD/QTD/MTD/CAGR) | Chế độ phân tích |
| 9 | workspaceMatrix | MetricRow[] — bảng KPI × kỳ | Ma trận dữ liệu: hàng = metric, cột = kỳ |
| 10 | periodColHeader | PeriodId — cột kỳ | Tiêu đề cột mỗi kỳ trên bảng |
| 11 | metricRowLabel | MetricRow.metricName — tên metric | Tên chỉ tiêu ở đầu mỗi hàng |
| 12 | matrixCell | MetricRow.values[] — giá trị | Giá trị KPI tại mỗi ô bảng |
| 13 | deltaQoQCell | MetricRow.deltaQoQ[] — Δ QoQ | Thay đổi quarter-over-quarter |
| 14 | deltaYoYCell | MetricRow.deltaYoY[] — Δ YoY | Thay đổi year-over-year |
| 15 | positiveDelta | Delta > 0 | Giá trị dương — tô xanh (trend tốt) |
| 16 | negativeDelta | Delta < 0 | Giá trị âm — tô đỏ (trend xấu) |
| 17 | nullCell | Giá trị null — kỳ thiếu | Kỳ không có dữ liệu — hiển thị "—" |
| 18 | workspaceChart | SeriesResponse — chart line/area | Biểu đồ đa series theo thời gian |
| 19 | brushChart | BrushRangeSelected — lọc chart | Kéo brush trên chart để lọc bảng |
| 20 | chartTooltip | SeriesPoint — tooltip chart | Hover hiển thị giá trị + kỳ |
| 21 | kpiTomTatStrip | KpiTomTatVO — KPI tóm tắt | Giá trị kỳ cuối, Δ QoQ, Δ YoY, CAGR, TTM |
| 22 | kpiCagr | CAGR dải kỳ | Tốc độ tăng trưởng kép theo dải |
| 23 | kpiTtm | TTM (Trailing 12 Months) | Tổng 12 tháng gần nhất (grain M) |
| 24 | openKpiExplainBtn | UID-001 KPI Explain | Mở bảng giải thích công thức KPI |
| 25 | sendToCfo01Btn | Deep-link CFO-01 | Gửi dải kỳ + metric sang CFO-01 |
| 26 | exportBtn | Xuất bảng XLSX | Export matrix ra Excel giữ nguyên format |
| 27 | saveViewBtn | Lưu view SET-TS-01 | Lưu grain/horizon/metric vào favorite |
| 28 | loadingState | Matrix + chart loading | Skeleton loading khi fetch dữ liệu |
| 29 | errorState | Error message | Thông báo lỗi + retry |

**§36A total: 29 rows. Status: PASS (>= 20).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 29 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 29 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 29 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 29 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-3, BC-5 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 29 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-001/a Mapping | Notes |
|---|---|---|
| BC-3: Time Spine | TuKy/DenKy, Grain, PeriodId, CertifiedOnly | Dải kỳ + grain quản lý period spine |
| BC-5: Performance KPIs | MetricIds[], MetricRow, deltaQoQ, deltaYoY | KPI × kỳ matrix + Δ calculations |

**TSX-001/a is the core multi-period analysis workspace. Primary Damodaran BCs: BC-3 (time spine) and BC-5 (performance KPIs).**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX001_1 | Workspace phân tích đa kỳ |
| TSX001_2 | Tháng |
| TSX001_3 | Quý |
| TSX001_4 | Năm |
| TSX001_5 | Từ kỳ |
| TSX001_6 | Đến kỳ |
| TSX001_7 | Chế độ |
| TSX001_8 | Dải |
| TSX001_9 | YTD |
| TSX001_10 | QTD |
| TSX001_11 | CAGR |
| TSX001_12 | Chỉ tiêu |
| TSX001_13 | Kịch bản |
|TSX001_14|Chỉ kỳ đã chứng thực|
| TSX001_15 | Kỳ cuối |
| TSX001_16 | Biến động quý (QoQ) |
| TSX001_17 | Biến động năm (YoY) |
|TSX001_18|Tăng trưởng kép dải|
| TSX001_19 | TTM |
| TSX001_20 | Xuất Excel |
|TSX001_21|Mở giải thích KPI|
| TSX001_22 | Lưu view |
| TSX001_23 | Gửi sang phân tích CFO |
| TSX001_24 | Chọn ít nhất một chỉ tiêu. |
| TSX001_25 | Không có dữ liệu trên dải — [Nạp lịch sử] |
| TSX001_26 | Đang tải dữ liệu... |
| TSX001_27 | Đã xảy ra lỗi khi tải dữ liệu. |
| TSX001_28 | Thử lại |
| TSX001_29 | Xu hướng chỉ tiêu theo thời gian |

**§13 total: 29 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
