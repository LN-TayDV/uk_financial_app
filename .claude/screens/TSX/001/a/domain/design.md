# TSX-001 — Domain Design

**Screen:** TSX-001 — Workspace Đa kỳ (bảng × chart)
**Bounded Context:** Time Series Analytics (Core — Analysis Service)
**Parent screen:** TS Hub (09-phan-he-phan-tich-da-ky.md)
**Damodaran Refs:** BC-3 (Time Spine), BC-5 (Performance KPIs)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `Grain` | Độ mịn kỳ: Tháng (M), Quý (Q), Năm (Y) |
| `TuKy` / `DenKy` | Khoảng thời gian phân tích: kỳ bắt đầu → kỳ kết thúc |
| `AnalysisMode` | Chế độ phân tích: RANGE (dải), YTD, QTD, MTD, CAGR, SINGLE |
| `MetricIds[]` | Danh sách mã KPI đã chọn, format `#CT30` hoặc `kpiCode` |
| `OnlyCertified` | Chỉ hiển thị kỳ đã CERT (trạng thái chốt số liệu) |
| `Scenario` | Kịch bản dữ liệu: Actual, Budget, Forecast |
| `KpiTomTat` | KPI tóm tắt: giá trị kỳ cuối, Δ QoQ, Δ YoY, CAGR dải, TTM |
| `TablePivot` | Chế độ pivot bảng: Kỳ=cột (default), Metric=cột |
| `BrushChart` | Tương tác brush trên chart để lọc bảng |

## Use Cases

### UC-TSX-001: View Multi-Period Analysis
**Actor:** CFO, KTT, GD
**Trigger:** Open TS-01 from menu or deep-link
**Postconditions:** Bảng × chart hiển thị metrics × kỳ

#### Flow
1. Load default grain/horizon từ SET-TS-01
2. Fetch matrix: `GET /analytics/matrix?metrics=&grain=&from=&to=&certifiedOnly=`
3. Fetch chart series: `GET /analytics/series?series_id=&from=&to=`
4. Render bảng (cột=kỳ, hàng=metric + Δ) + chart line/area
5. Brush chart → lọc bảng về các cột trong brush range

### UC-TSX-002: Change Grain
**Trigger:** Click M/Q/Y grain button
**Flow:** Reset horizon → re-fetch matrix + series → re-render bảng + chart

### UC-TSX-003: Change Metric Set
**Trigger:** Add/remove metric from multi-select
**Flow:**
1. Max 8 metrics enforced (BR-TSX-001)
2. Re-fetch matrix với metric list mới
3. Update bảng + chart

### UC-TSX-004: Export Multi-Period Table
**Actor:** CFO
**Trigger:** Click "Xuất Excel"
**Flow:** Client export bảng hiển thị ra XLSX, khớp dữ liệu trên screen

### UC-TSX-005: Open KPI Explain
**Trigger:** Click "Mở Explain" button hoặc click vào ô KPI
**Flow:** `openKpiExplain(kpiCode, periodId, scenario)` → UID-001 panel

### UC-TSX-006: Send to CFO-01
**Trigger:** Click "Gửi sang CFO-01"
**Flow:** Deep-link CFO-01 cùng dải kỳ và metric đang chọn

## Key Calculations / Business Rules

| Rule | Formula | BC |
|------|---------|-----|
| Δ QoQ | `(current − prev) / |prev|` | BC-5 |
| Δ YoY | `(current − py_same_period) / |py_same_period|` | BC-5 |
| CAGR | `(end_value / start_value)^(1/n) − 1` (dải ≥ 3 kỳ) | BC-3 |
| TTM | Sum of last 12 months (grain M only) | BC-3 |
| Gap handling | Kỳ thiếu: `—` trong bảng; chart vẽ gap | BC-3 |
| Max series | BR-TSX-001: Max 8 series/chart | — |

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `AnalysisRangeChanged` | User thay đổi grain/horizon/metric | ANL-001 (portfolio analytics) |
| `MetricAdded` | Thêm metric vào workspace | UID-001 (KPI explain cache) |
| `ViewSaved` | Lưu favorite view → SET-TS-01 | TSX-101 |
| `BrushRangeSelected` | Brush chart filter | Bảng (lọc cột) |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/analytics/matrix` | `MatrixQuery` → `MatrixResponse` |
| GET | `/analytics/series` | `SeriesQuery` → `SeriesResponse` |
| POST | `/formulas/evaluate-range` | `FormulaRangeRequest` → `FormulaRangeResponse` |
| GET | `/settings/ts/views` | `SavedViewDTO[]` |
| PUT | `/settings/ts/views` | `SaveViewRequest` |

```typescript
// Matrix query
interface MatrixQuery {
  metrics: string[];        // metric codes, max 8
  grain: 'M' | 'Q' | 'Y';
  fromPeriodId: string;     // e.g. "2023-Q1"
  toPeriodId: string;
  certifiedOnly: boolean;
  scenario: 'Actual' | 'Budget' | 'Forecast';
}

// Matrix response
interface MatrixResponse {
  periods: PeriodId[];
  rows: MetricRow[];
  certified: Record<string, string[]>; // periodId → certIds
}

interface MetricRow {
  metricId: string;
  metricName: string;
  values: (number | null)[];
  deltaQoQ: (number | null)[];
  deltaYoY: (number | null)[];
}
```
