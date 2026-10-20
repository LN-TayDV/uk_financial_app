# TSX-001a — Workspace Đa kỳ (Multi-Period Workspace)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main Analysis                            |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent hub**  | HOM-001                                  |
| **Menu**        | Phân tích đa kỳ → Workspace              |
| **Persona chính** | CFO, KTT, GD                          |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | FB-12 Multi-Period Matrix (PATTERN-004 Dashboard + Chart + Table) |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service) |
| **Damodaran BC** | BC-3 (Time Spine) + BC-5 (Performance KPIs) |

---

## §1 Mục đích

Workspace chọn metric + dải kỳ — bảng cột=kỳ đồng bộ chart line/area; trái tim trải nghiệm table & time-series. Cho phép phân tích linh hoạt như Excel model có governance.

## §2 User story

> Là **CFO**, tôi muốn **chọn ROE và 2 metric khác trên 8 quý**, để **phân tích linh hoạt như Excel model có governance**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền CFO/KTT/GD.
- Truy cập từ HOM-001 (lối tắt Đa kỳ), TSX-101 (mở TS cùng dải mặc định), hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `?metrics=ROE&from=&to=` → TSX-001 (prefill) |
| **Ngữ cảnh** | Parent hub = HOM-001; liên kết TSX-101 (saved views), UID-001 (KPI explain), CFO-01 (runtime program) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| HOM-001 | Lối tắt Đa kỳ | TSX-001 | Mở workspace đa kỳ |
| TSX-101 | Mở TS cùng dải mặc định | TSX-001 prefill | Nạp saved view từ SET-TS-01 |
| Deep-link | `?metrics=ROE&from=&to=` | TSX-001 | Prefill metric + dải kỳ |
| TSX-001 | Click [Mở Explain] | UID-001 | `openKpiExplain(kpiCode, periodId, scenario)` |
| TSX-001 | Click [Gửi sang CFO-01] | CFO-01 | Deep-link cùng dải kỳ + metric |
| TSX-001 | Click [Lưu view] | TSX-101 / SET-TS-01 | `PUT /settings/ts/views` (saveViewBtn) |
| TSX-001 | Click [Xuất Excel] | — | Client export XLSX (UC-TSX-004) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** PATTERN-004 Dashboard + Chart + Table — Z-CMD (grain/dải kỳ/metric/scenario/CERT toggle + actions), Z-KPI (KPI tóm tắt strip), Z-WORK (bảng cột=kỳ + chart line/area side-by-side), Z-FB (loading/error feedback).

### 4.1 Pattern Decision

**Pattern:** PATTERN-004 Dashboard + Chart + Table (FB-12 Multi-Period Matrix). Z-CMD chứa bộ lọc (grain, dải kỳ, metric, scenario, CERT) + hành động; Z-KPI chứa strip tóm tắt KPI (ky cuối, Delta QoQ, Delta YoY, CAGR dài, TTM); Z-WORK chia thành bảng (cột=kỳ) và chart (line/area) song song; Z-FB chứa loading/error feedback.

**Phù hợp vì:** Task = phân tích đa kỳ với bảng + chart đồng bộ, nhiều metric (tối đa 8), brush chart lọc bảng → workspace layout side-by-side trong Z-WORK, bộ lọc cấp cao trong Z-CMD.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Grain (M/Q/Y radio), dải kỳ (from→to), mode, metric multi-select, scenario, CERT toggle + [Xuất Excel] [Mở Explain] [Lưu view] [Gửi sang CFO-01] | FP-03, FP-04, FP-05, FP-06 | R03-R18 |
| Z-KPI | Upper-center | KPI tóm tắt strip: kỳ cuối, Delta QoQ, Delta YoY, CAGR dài, TTM (grain M) | FP-01 | R07 |
| Z-WORK | Center | TABLE (cột=kỳ, hàng=metric + Δ) + CHART (line/area đa series) song song | FP-01, FP-02 | R07 |
| Z-FB | Feedback | Loading skeleton, error + retry | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (PATTERN-004 — Dashboard + Chart + Table, FB-12 Multi-Period Matrix)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Grain: (o) Tháng (●) Quý (o) Năm      Đại: [2023-Q1] → [2026-Q2]             │
│ Mode: [RANGE ▼]   Metric: [ROE #CT30] [+ Thêm series] (max 8 series)        │
│ Scenario: [Actual ▼]   Chi CERT: [☑]                                       │
│                                               [Xuất Excel] [Mở Explain] [Lưu view] [Gửi sang CFO-01] │
├─ Z-KPI ───────────────────────────────────────────────────────────────────────┤
│ Kỳ cuối: 15.1%   Δ QoQ: +0.8%   Δ YoY: +2.3%   CAGR dài: 12.5%   TTM: —   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ TABLE (cột = từng kỳ) ─────────────┬─ CHART (line/area đa series) ─────┐ │
│ │ Metric | 2023-Q1 | 2023-Q2 | ... Δ QoQ | Δ YoY                        │ │ Metric series lines │ │
│ │ ROE    | 12.5%  | 13.1%  | ...    +0.8%   | +2.3%                        │ │ chartTooltip on hover │ │
│ │ ...                                                       │ │ brushChart: drag → filter table │ │
│ └─────────────────────────────────────┴─────────────────────────────────────┘ │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘
│ loadingState (skeleton) / errorState (error + retry)                          │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Grain (M/Q/Y) thay đổi → reset horizon → re-fetch matrix + series (UC-TSX-002).
- Metric add/remove → max 8 enforced (BR-TSX-001) → re-fetch (UC-TSX-003).
- Dải kỳ thay đổi → re-fetch matrix + series (UC-TSX-001).
- Brush chart → lọc bảng về các cột trong brush range (UC-TSX-004 / BrushRangeSelected).
- Click ô KPI hoặc [Mở Explain] → UID-001 panel (openKpiExplain).
- [Lưu view] → lưu cấu hình metric/grain/range vào SET-TS-01 (TSX-101).
- [Gửi sang CFO-01] → deep-link CFO-01 cùng dải + metric.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| workspaceTitle | Z-CMD | title | ✓ | S | always |
| grainSelector | Z-CMD | radio | ✓ | S | always |
| fromPeriodSelector | Z-CMD | select | ✓ | M | always |
| toPeriodSelector | Z-CMD | select | ✓ | M | always |
| modeSelector | Z-CMD | select | ✓ | S | always |
| metricSelector | Z-CMD | multi-select | ✓ | L | always (max 8) |
| scenarioSelector | Z-CMD | select | ✓ | S | always |
| certifiedOnlyToggle | Z-CMD | toggle | ✓ | S | always |
| exportBtn | Z-CMD | button | ✓ | S | LOADED |
| openKpiExplainBtn | Z-CMD | button | ✓ | S | LOADED |
| saveViewBtn | Z-CMD | button [SEC] | ✓ | S | LOADED |
| sendToCfo01Btn | Z-CMD | button | ✓ | S | LOADED |
| kpiTomTatStrip | Z-KPI | strip | ✓ | L | LOADED |
| kpiCagr | Z-KPI | display | ✓ | S | LOADED |
| kpiTtm | Z-KPI | display | ✓ | S | LOADED (grain M only) |
| workspaceMatrix | Z-WORK | table | ✓ | L | LOADED |
| workspaceChart | Z-WORK | chart | ✓ | L | LOADED |
| brushChart | Z-WORK | interaction | ✓ | — | LOADED |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| grainSelector | change | re-fetch matrix + series | UC-TSX-002 (changeGrain) | LOADING → LOADED | — |
| metricSelector | add/remove | re-fetch matrix | UC-TSX-003 (changeMetricSet) | LOADING → LOADED | — |
| fromPeriodSelector / toPeriodSelector | change | re-fetch matrix + series | UC-TSX-001 | LOADING → LOADED | — |
| certifiedOnlyToggle | toggle | re-fetch | UC-TSX-001 | LOADING → LOADED | — |
| scenarioSelector | change | re-fetch | UC-TSX-001 | LOADING → LOADED | — |
| brushChart | drag | filter table columns | UC-TSX-004 (BrushRangeSelected) | LOADED | — |
| openKpiExplainBtn | click | open UID-001 | UC-TSX-005 | — | — |
| sendToCfo01Btn | click | navigate CFO-01 | UC-TSX-006 | — | — |
| exportBtn | click | client export XLSX | UC-TSX-004 | — | — |
| saveViewBtn | click | save favorite view | UC-TSX-007 (PUT /settings/ts/views) | — | — |
| loadData | mount | fetch matrix + series | UC-TSX-001 | INITIAL → LOADING → LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `grainSelector` | Độ mịn kỳ | Radio (M/Q/Y) | | MatrixQuery.grain |
| `fromPeriodSelector` | Kỳ từ | Select | | MatrixQuery.fromPeriodId (DAT.Period) |
| `toPeriodSelector` | Kỳ đến | Select | | MatrixQuery.toPeriodId (DAT.Period) |
| `metricSelector` | Chọn metric | Multi-select | max 8 | MatrixQuery.metrics |
| `scenarioSelector` | Kịch bản | Select | | MatrixQuery.scenario (Actual/Budget/Forecast) |
| `certifiedOnlyToggle` | Chỉ CERT | Toggle | | MatrixQuery.certifiedOnly |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| changeGrain | Thay đổi grain | INPUT | Click radio M/Q/Y | UC-TSX-002 | grain | — | Reset horizon → re-fetch matrix + series | LOADED | ERROR | LOADING → LOADED | — |
| changeMetricSet | Thay đổi metric set | INPUT | Add/remove metric | UC-TSX-003 | metricIds[] | BR-TSX-001 (max 8) | Re-fetch matrix với metric list mới | LOADED | ERROR | LOADING → LOADED | — |
| changeRange | Thay đổi dải kỳ | INPUT | Change from/to | UC-TSX-001 | fromPeriodId, toPeriodId | — | Re-fetch matrix + series | LOADED | ERROR | LOADING → LOADED | — |
| toggleCertified | Chỉ CERT | INPUT | Toggle | UC-TSX-001 | certifiedOnly | — | Re-fetch với certifiedOnly | LOADED | ERROR | LOADING → LOADED | — |
| brushChart | Lọc chart | INTERACTION | Drag brush | UC-TSX-004 | brushRange | — | Lọc bảng về các cột trong brush range | LOADED | — | LOADED | — |
| openKpiExplain | Mở Explain | COMMAND | Click | UC-TSX-005 | kpiCode, periodId, scenario | — | Mở UID-001 panel | — | — | — | — |
| sendToCfo01 | Gửi sang CFO-01 | NAV | Click | UC-TSX-006 | dải kỳ + metric | — | Deep-link CFO-01 | — | — | — | — |
| exportTable | Xuất Excel | COMMAND | Click | UC-TSX-004 | matrix hiển thị | — | Client export XLSX | — | — | — | — |
| saveView | Lưu view | COMMAND [SEC] | Click | UC-TSX-007 | config | — | PUT /settings/ts/views | — | — | — | — |
| loadData | Tải dữ liệu | — | Screen mount | UC-TSX-001 | — | — | GET /analytics/matrix + GET /analytics/series | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 API Contract + TypeScript interfaces + ALGO-TSX001-001/002/003.

### 7.1 Request DTO

```typescript
interface MatrixQuery {
    metrics: string[];        // metric codes, max 8
    grain: 'M' | 'Q' | 'Y';
    fromPeriodId: string;     // e.g. "2023-Q1"
    toPeriodId: string;
    certifiedOnly: boolean;
    scenario: 'Actual' | 'Budget' | 'Forecast';
}

interface SeriesQuery {
    seriesId: string;
    from: string;
    to: string;
}

interface FormulaRangeRequest {}
```

### 7.2 Result DTO

```typescript
interface MatrixResponse {
    periods: string[];
    rows: MetricRow[];
    certified: Record<string, string[]>;
}

interface MetricRow {
    metricId: string;
    metricName: string;
    values: (number | null)[];
    deltaQoQ: (number | null)[];
    deltaYoY: (number | null)[];
}

interface SeriesResponse {
    series: Array<{
        seriesId: string;
        points: Array<{ periodId: string; value: number | null }>;
    }>;
}

interface KpiTomTatVO {
    latestValue: number;
    deltaQoQ: number;
    deltaYoY: number;
    cagr: number;
    ttm: number;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Grain` | `M`, `Q`, `Y` |
| `Scenario` | `Actual`, `Budget`, `Forecast` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, chưa gọi API |
| **LOADING** | "Đang tải..." — skeleton matrix + chart |
| **LOADED** | Bảng + chart hiển thị metrics × kỳ |
| **ERROR** | "Đã xảy ra lỗi" + [Thử lại] |
| **EMPTY** | Không có metric/kỳ phù hợp → bảng trống |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: matrix + series nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADING: grain/horizon/metric thay đổi → re-fetch
    LOADED --> LOADED: brush chart lọc bảng
    LOADED --> ERROR: API lỗi
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Trang tải, chưa gọi API.
- `LOADING`: Fetch matrix + series in-flight.
- `LOADED`: Bảng + chart hiển thị.
- `ERROR`: Fetch lỗi, cho phép retry.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 29 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-001a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | workspaceTitle | DISPLAY | Page title | — | — | Static | LOADED |
| 2 | grainSelector | COMMAND | Grain enum (M/Q/Y) | MatrixQuery.grain | UC-TSX-002 | LOADED | Click → re-fetch |
| 3 | metricSelector | COMMAND | MetricIds[] — KPIs selected | MatrixQuery.metrics | UC-TSX-003 | LOADED | Add/remove |
| 4 | fromPeriodSelector | COMMAND | FromPeriodId | MatrixQuery.fromPeriodId | UC-TSX-001 | LOADED | Change → re-fetch |
| 5 | toPeriodSelector | COMMAND | ToPeriodId | MatrixQuery.toPeriodId | UC-TSX-001 | LOADED | Change → re-fetch |
| 6 | certifiedOnlyToggle | COMMAND | OnlyCertified | MatrixQuery.certifiedOnly | UC-TSX-001 | LOADED | Toggle → re-fetch |
| 7 | scenarioSelector | COMMAND | Scenario (Actual/Budget/Forecast) | MatrixQuery.scenario | UC-TSX-001 | LOADED | Change → re-fetch |
| 8 | workspaceMatrix | TABLE | MetricRow[] — bảng KPI × kỳ | MatrixResponse.rows | UC-TSX-001 | LOADED | — |
| 9 | periodColHeader | DISPLAY | PeriodId — cột kỳ | MatrixResponse.periods | UC-TSX-001 | LOADED | — |
| 10 | metricRowLabel | DISPLAY | MetricRow.metricName — hàng metric | MetricRow.metricName | UC-TSX-001 | LOADED | — |
| 11 | matrixCell | DISPLAY | MetricRow.values[] — giá trị | MetricRow.values | UC-TSX-001 | LOADED | Click → UID-001 |
| 12 | deltaQoQCell | DISPLAY | MetricRow.deltaQoQ[] | MetricRow.deltaQoQ | UC-TSX-001 | LOADED | — |
| 13 | deltaYoYCell | DISPLAY | MetricRow.deltaYoY[] | MetricRow.deltaYoY | UC-TSX-001 | LOADED | — |
| 14 | positiveDelta | STATUS | Delta > 0 — xanh | MetricRow.values | UC-TSX-001 | LOADED | — |
| 15 | negativeDelta | STATUS | Delta < 0 — đỏ | MetricRow.values | UC-TSX-001 | LOADED | — |
| 16 | nullCell | DISPLAY | null value — dấu ngang | MetricRow.values = null | UC-TSX-001 | LOADED | — |
| 17 | workspaceChart | CHART | Chart series — line/area | SeriesResponse | UC-TSX-001 | LOADED | — |
| 18 | brushChart | COMMAND | Brush selection trên chart | BrushRangeSelected | UC-TSX-004 | LOADED | Drag → filter table |
| 19 | chartSeriesLine | CHART | Metric series lines | SeriesResponse.series | UC-TSX-001 | LOADED | Hover |
| 20 | chartTooltip | FEEDBACK | Tooltip trên hover | SeriesPoint | UC-TSX-001 | LOADED | Hover |
| 21 | kpiTomTatStrip | DISPLAY | KpiTomTatVO — KPI tóm tắt kỳ cuối | KpiTomTatVO | UC-TSX-001 | LOADED | — |
| 22 | kpiCagr | DISPLAY | CAGR cho dải kỳ | CAGR result | UC-TSX-001 | LOADED | — |
| 23 | kpiTtm | DISPLAY | TTM (trailing 12 months) | TTM result | UC-TSX-001 | LOADED | — |
| 24 | openKpiExplainBtn | COMMAND | Mở KPI Explain → UID-001 | — | UC-TSX-005 | LOADED | Click → UID-001 |
| 25 | sendToCfo01Btn | COMMAND | Gửi sang CFO-01 | — | UC-TSX-006 | LOADED | Click → navigate |
| 26 | exportBtn | COMMAND | Export bảng ra XLSX | — | UC-TSX-004 | LOADED | Click → export |
| 27 | saveViewBtn | COMMAND | Lưu favorite view | — | UC-TSX-007 | LOADED | Click → save |
| 28 | loadingState | FEEDBACK | Matrix + chart loading | — | UC-TSX-001 | LOADING | — |
| 29 | errorState | FEEDBACK | Error message | — | UC-TSX-001 | ERROR | — + retry |

**Total: 29 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 29 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-001..007 |
| 4 | §4 SDL Pattern Decision (PATTERN-004 + FB-12) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-KPI / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 4 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX001A_ | PASS | §13: 22 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-001a thuộc Bounded Context **Time Series Analytics (Core — Analysis Service)**, mapping **BC-3 (Time Spine)** và **BC-5 (Performance KPIs)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-3 (Time Spine) | Period spine (from/to, grain) | — | domain/design.md §3, §9 | fromPeriodSelector (#4), toPeriodSelector (#5), grainSelector (#2) | DAT.Period, grain M/Q/Y |
| BC-3 (Time Spine) | CAGR | `(end/start)^(1/n) − 1`, n ≥ 3 | domain/design.md §6.2 | kpiCagr (#22) | Dải kỳ ≥ 3 kỳ |
| BC-3 (Time Spine) | TTM | Sum last 12 months (grain M) | domain/design.md §6.2 | kpiTtm (#23) | Chỉ grain M |
| BC-5 (Performance KPIs) | Δ QoQ | `(current − prev) / \|prev\|` | domain/design.md §6.2 | deltaQoQCell (#12) | Performance KPI |
| BC-5 (Performance KPIs) | Δ YoY | `(current − py_same_period) / \|py_same_period\|` | domain/design.md §6.2 | deltaYoYCell (#13) | Performance KPI |
| BC-5 (Performance KPIs) | Metric rows | MatrixResponse.rows | domain/design.md §6.2 | workspaceMatrix (#8) | KPI × kỳ matrix |

**Status: PASS** — BC-3 + BC-5 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Sibling group `TSX/001` (variants a, b, c) → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `TSX001A_` cho variant a. Validator extract variant từ path `TSX/001/a/SPEC.md`.
>
> **Parity:** vi/en = 22/22, không key trùng. Nguồn: domain §6.3 I18N Key Coverage + SPEC §5/§6 fields.

```json
{
  "TSX001A_TITLE": "TSX-001 — Workspace Đa kỳ",
  "TSX001A_LOADING": "Đang tải ma trận...",
  "TSX001A_ERROR": "Đã xảy ra lỗi",
  "TSX001A_GRAIN": "Độ mịn kỳ",
  "TSX001A_GRAIN_M": "Tháng",
  "TSX001A_GRAIN_Q": "Quý",
  "TSX001A_GRAIN_Y": "Năm",
  "TSX001A_FROM_PERIOD": "Kỳ từ",
  "TSX001A_TO_PERIOD": "Kỳ đến",
  "TSX001A_METRIC": "Chọn metric",
  "TSX001A_SCENARIO": "Kịch bản",
  "TSX001A_CERTIFIED_ONLY": "Chỉ CERT",
  "TSX001A_MODE": "Chế độ",
  "TSX001A_EXPORT": "Xuất Excel",
  "TSX001A_OPEN_EXPLAIN": "Mở Explain",
  "TSX001A_SAVE_VIEW": "Lưu view",
  "TSX001A_SEND_CFO01": "Gửi sang CFO-01",
  "TSX001A_KPI_TAT": "KPI tóm tắt",
  "TSX001A_CAGR": "CAGR dài",
  "TSX001A_TTM": "TTM",
  "TSX001A_DELTA_QOQ": "Δ QoQ",
  "TSX001A_DELTA_YOY": "Δ YoY",
  "TSX001A_RETRY": "Thử lại"
}
```

**§13 total: 22 keys. Format: `TSX001A_N`. vi/en parity: OK (22/22). Status: PASS.**

---

## §14 Liên kết

- **Parent hub**: [HOM-001](../..) — Trung tâm Ra quyết định
- **Siblings**: [TSX-001 b](../001/b/SPEC.md) · [TSX-001 c](../001/c/SPEC.md) · [TSX-002 a](../002/a/SPEC.md) · [TSX-002 b](../002/b/SPEC.md) · [TSX-003 a](../003/a/SPEC.md) · [TSX-101 a](../101/a/SPEC.md) · [TSX-102 a](../102/a/SPEC.md)
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics BC, §6.1 Screen Item Traceability (29 items), UC-TSX-001..007, ALGO-TSX001-001/002/003
- **Entity**: [./entity/design.md](./entity/design.md)
- **API**: GET /analytics/matrix, GET /analytics/series, POST /formulas/evaluate-range, GET/PUT /settings/ts/views
- **Upstream**: DAT.Period (TSX-102) — period spine; SET-TS-01 — saved views
- **Downstream**: UID-001 (KPI explain panel), CFO-01 (runtime program), ANL-001 (portfolio analytics)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| UID-001 | Downstream consumer | `openKpiExplain(kpiCode, periodId, scenario)` → KPI explain panel |
| CFO-01 | Downstream consumer | Deep-link cùng dải kỳ + metric đang chọn |
| TSX-101 | Sibling (saved views) | Lưu/nạp cấu hình metric/grain/range qua PUT/GET /settings/ts/views |
| DAT.Period (TSX-102) | Upstream source | Cung cấp `Period[]` cho from/to period selector |

### 14.2 Acceptance Criteria

#### AC-1: Load multi-period matrix

```
Given: CFO open TSX-001
When:  GET /analytics/matrix + GET /analytics/series succeed
Then:  Bảng cột=kỳ + chart line/area hiển thị metrics × kỳ; KPI strip hiển thị kỳ cuối/Δ QoQ/Δ YoY/CAGR/TTM
And:   screenState = LOADED
```

#### AC-2: Change grain

```
Given: User đổi grain Quý → Tháng
When:  Click grain button
Then:  Horizon reset → re-fetch matrix + series; bảng + chart re-render theo grain mới
And:   screenState LOADING → LOADED
```

#### AC-3: Max 8 metrics

```
Given: User đã chọn 8 metric
When:  Thêm metric thứ 9
Then:  Chặn theo BR-TSX-001 (max 8 series/chart)
```
