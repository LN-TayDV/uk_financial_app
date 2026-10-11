# TSX-001 — Workspace Đa kỳ (bảng × chart)

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                      |
| **Parent hub**    | HOM-001 (Trung tâm Ra quyết định — lối tắt Đa kỳ)                    |
| **Menu**          | Phân tích đa kỳ → Workspace                                          |
| **Persona chính** | CFO, KTT, GD                                                         |
| **Priority MVP**  | P0                                                                   |
| **Độ chín**       | A                                                                    |
| **Screen Type**   | S1 Analysis                                                          |
| **Pattern**       | PATTERN-004 (Dashboard + Chart + Table)                              |
| **Density**       | D1 · **Anchor**: workspaceMatrix                                     |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service)                    |
| **Damodaran BC**  | BC-3 (Time Spine) + BC-5 (Performance KPIs)                          |

---

## 1. Mục đích (1–2 câu)

Workspace chọn metric + dải kỳ — bảng cột=kỳ đồng bộ chart line/area; trái tim trải nghiệm table & time-series.

## 2. User story

> Là **CFO**, tôi muốn **chọn ROE và 2 metric khác trên 8 quý**, để **phân tích linh hoạt như Excel model có governance**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp      |
|-----------|--------------------------|---------------|
| HOM-001   | Lối tắt Đa kỳ            | TSX-001       |
| TSX-101   | Mở TS cùng dải mặc định  | TSX-001 prefill |
| Deep-link | `?metrics=ROE&from=&to=` | Prefill       |

> **LINK-PENDING**: old SPEC §3 referenced "CFO-01" as entry source — CFO-01 is a runtime `cfo` program (15 programs), **no docs screen exists** in `.claude/screens/` → deep-link target pending step-2/step-5 confirmation.

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: `PATTERN-004 (Dashboard + Chart + Table)` per domain §6.1 header.

### 4.1 Pattern Decision

**PATTERN-004 — Dashboard + Chart + Table** (KPI strip + side-by-side table/chart workspace).
- S1 Analysis / D1 density / anchor workspaceMatrix (domain §6.1 header).
- Transaction Script: fetch matrix + series on every filter change (UC-TSX-001/002/003). Không có stateful form editing — workspace config chỉ lưu qua saveViewBtn (PUT /settings/ts/views).
- Pattern matches domain §6.1 header — no mismatch.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Grain + dải kỳ + metric + scenario + CERT toggle | grainSelector, fromPeriodSelector, toPeriodSelector, metricSelector, scenarioSelector, certifiedOnlyToggle |
| Z-KPI | KPI tóm tắt strip | kpiTomTatStrip, kpiCagr, kpiTtm |
| Z-WORK | BẢNG (cột=kỳ) + CHART line/area song song | workspaceMatrix, periodColHeader, metricRowLabel, matrixCell, deltaQoQCell, deltaYoYCell, positiveDelta, negativeDelta, nullCell, workspaceChart, brushChart, chartSeriesLine, chartTooltip |
| Z-FB | Loading / error feedback | loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Grain: ( ) Tháng (•) Quý ( ) Năm   Dải: [2023-Q1] → [2026-Q2]   Mode: RANGE ▼ ─┐
│ Metric: [ROE #CT30 ▼] [+ Thêm series]   Scenario: Actual ▼   Chỉ CERT: ☑          │
├─ KPI tóm tắt: Kỳ cuối | Δ QoQ | Δ YoY | CAGR dải | TTM (nếu grain M) ────────┤
├────────────────────────────────┬──────────────────────────────────────────────┤
│ BẢNG (cột = từng kỳ)          │ CHART line/area đa series (max 8)           │
│ Chỉ tiêu │ Q1/23 │ … │ Q2/26  │  ── ROE ── ── DSO ──  (brush lọc bảng)    │
│ ROE      │ 12.3%  │ … │ 15.1%  │                                           │
├────────────────────────────────┴──────────────────────────────────────────────┤
│ [Xuất Excel] [Mở Explain] [Lưu view] [Gửi sang CFO-01]                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (29 slots — matches domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | workspaceTitle | DISPLAY | Z-CMD |
| 2 | grainSelector | COMMAND | Z-CMD |
| 3 | metricSelector | COMMAND | Z-CMD |
| 4 | fromPeriodSelector | COMMAND | Z-CMD |
| 5 | toPeriodSelector | COMMAND | Z-CMD |
| 6 | certifiedOnlyToggle | COMMAND | Z-CMD |
| 7 | scenarioSelector | COMMAND | Z-CMD |
| 8 | workspaceMatrix | TABLE | Z-WORK |
| 9 | periodColHeader | DISPLAY | Z-WORK |
| 10 | metricRowLabel | DISPLAY | Z-WORK |
| 11 | matrixCell | DISPLAY | Z-WORK |
| 12 | deltaQoQCell | DISPLAY | Z-WORK |
| 13 | deltaYoYCell | DISPLAY | Z-WORK |
| 14 | positiveDelta | STATUS | Z-WORK |
| 15 | negativeDelta | STATUS | Z-WORK |
| 16 | nullCell | DISPLAY | Z-WORK |
| 17 | workspaceChart | CHART | Z-WORK |
| 18 | brushChart | COMMAND | Z-WORK |
| 19 | chartSeriesLine | CHART | Z-WORK |
| 20 | chartTooltip | FEEDBACK | Z-WORK |
| 21 | kpiTomTatStrip | DISPLAY | Z-KPI |
| 22 | kpiCagr | DISPLAY | Z-KPI |
| 23 | kpiTtm | DISPLAY | Z-KPI |
| 24 | openKpiExplainBtn | COMMAND | Z-CMD |
| 25 | sendToCfo01Btn | COMMAND | Z-CMD |
| 26 | exportBtn | COMMAND | Z-CMD |
| 27 | saveViewBtn | COMMAND | Z-CMD |
| 28 | loadingState | FEEDBACK | Z-FB |
| 29 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| grainSelector | MatrixQuery.grain | ↕ | M/Q/Y radio — UC-TSX-002 re-fetch |
| metricSelector | MatrixQuery.metrics | ↕ | #CT30 / kpiCode multi-select, max 8 (BR-TSX-001) — UC-TSX-003 |
| fromPeriodSelector | MatrixQuery.fromPeriodId | ↕ | Period spine (TSX-102) — UC-TSX-001 |
| toPeriodSelector | MatrixQuery.toPeriodId | ↕ | Period spine (TSX-102) — UC-TSX-001 |
| certifiedOnlyToggle | MatrixQuery.certifiedOnly | ↕ | GOV-001 KPI freeze — UC-TSX-001 |
| scenarioSelector | MatrixQuery.scenario | ↕ | Actual/Budget/Forecast — UC-TSX-001 |
| workspaceMatrix | MatrixResponse.rows | ← | GET /analytics/matrix |
| periodColHeader | MatrixResponse.periods | ← | GET /analytics/matrix |
| matrixCell | MetricRow.values[] | ← | click → UID-001 (UC-TSX-005) |
| deltaQoQCell | MetricRow.deltaQoQ[] | ← | (current − prev) / \|prev\| |
| deltaYoYCell | MetricRow.deltaYoY[] | ← | (current − py_same_period) / \|py_same_period\| |
| workspaceChart | SeriesResponse | ← | GET /analytics/series |
| brushChart | BrushRangeSelected event | → | drag → lọc cột bảng (UC-TSX-001 flow step 5) |
| kpiTomTatStrip | KPIHeadline VM | ← | latest + Δ QoQ + Δ YoY |
| kpiCagr | CAGR result | ← | (end/start)^(1/n) − 1, n ≥ 3 |
| kpiTtm | TTM result | ← | Σ last 12 months (grain M only) |
| openKpiExplainBtn | UID-001 panel | → | openKpiExplain(kpiCode, periodId, scenario) — UC-TSX-005 |
| sendToCfo01Btn | CFO-01 deep-link | → | cùng dải kỳ + metric — UC-TSX-006 |
| exportBtn | Client XLSX | → | bảng hiển thị — UC-TSX-004 |
| saveViewBtn | PUT /settings/ts/views | → | AnalysisWorkspaceConfig — UC-TSX-007* |

> *UC-TSX-007 referenced by domain §6.1 #27 but **not defined** in domain Use Cases section (only UC-TSX-001..006 exist) — domain gap flagged for step-2.

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| No metric selected | MetricIds[] rỗng | "Chọn ít nhất một chỉ tiêu." | — |
| Empty range | Không có dữ liệu trên dải | "Không có dữ liệu trên dải — [Nạp lịch sử]" | — |
| Missing period | Kỳ thiếu dữ liệu | nullCell "—" + chart vẽ gap | BC-3 gap handling |
| Max metrics | > 8 metrics | Chặn thêm series | BR-TSX-001 |
| CAGR < 3 kỳ | Dải < 3 kỳ | kpiCagr không hiển thị | BC-3 (dải ≥ 3 kỳ) |
| TTM grain ≠ M | Grain Q/Y | kpiTtm không hiển thị | BC-3 (grain M only) |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX001-001 | getMatrix — fetch MetricRow[] × PeriodId[] | UC-TSX-001 |
| ALGO-TSX001-002 | getSeries — fetch SeriesPoint[] per series | UC-TSX-001 |
| ALGO-TSX001-003 | evaluateFormulaRange — formula over period range | UC-TSX-001 |

> **ALGO index**: domain §10 lists ALGO-TSX001-001..003, but `domain/service/` currently contains `ALGO-001_get-tax-summary.md` + `ALGO-002_generate-tax-report.md` which belong to TAX-002, **not** time-series — mismatch flagged, ALGO files pending step-5.

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `grainSelector` | Tháng/Quý/Năm | Radio (M/Q/Y) | ✓ | Grain VO — UC-TSX-002 |
| `fromPeriodSelector` | Từ kỳ | Period | ✓ | MatrixQuery.fromPeriodId — spine TSX-102 |
| `toPeriodSelector` | Đến kỳ | Period | ✓ | MatrixQuery.toPeriodId — spine TSX-102 |
| `metricSelector` | Chỉ tiêu | Multi-select (#CT30/kpiCode) | ✓ | MatrixQuery.metrics — max 8 (BR-TSX-001) |
| `certifiedOnlyToggle` | Chỉ kỳ đã chứng thực | Checkbox | | MatrixQuery.certifiedOnly — GOV-001 KPI freeze |
| `scenarioSelector` | Kịch bản | Dropdown (Actual/Budget/Forecast) | | MatrixQuery.scenario — default Actual |
| `analysisMode` | Chế độ | Enum (RANGE/YTD/QTD/CAGR) | | AnalysisWorkspaceConfig.analysisMode — **saved-view config only, không phải query param** (MatrixQuery không có analysisMode) |

> Legacy codes replaced: `Grain`→grainSelector, `TuKy`/`DenKy`→fromPeriodSelector/toPeriodSelector, `MetricIds[]`→metricSelector, `OnlyCertified`→certifiedOnlyToggle, `Scenario`→scenarioSelector, `TablePivot`→(không có trong domain §6.1 — TablePivot pivot mode không được domain §6.1 support, loại khỏi SPEC), `KpiTomTat`→kpiTomTatStrip.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Xuất Excel** | Client export bảng hiển thị ra XLSX | CFO | UC-TSX-004 |
| **Mở Explain** | openKpiExplain(kpiCode, periodId, scenario) → UID-001 | Xem | UC-TSX-005 |
| **Lưu view** | PUT /settings/ts/views → ViewSaved → TSX-101 | CFO | UC-TSX-007* |
| **Gửi sang CFO-01** | Deep-link CFO-01 cùng dải kỳ + metric | CFO | UC-TSX-006 |

Domain events (domain §2): AnalysisRangeChanged, MetricAdded, ViewSaved, BrushRangeSelected.

> *UC-TSX-007 pending step-2 backfill (referenced in domain §6.1 #27, not defined in domain Use Cases).

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO | UC |
|---|---|---|---|
| GET | `/analytics/matrix?metrics=&grain=&from=&to=&certifiedOnly=&scenario=` | MatrixQuery → MatrixResponse | UC-TSX-001 |
| GET | `/analytics/series?series_id=&from=&to=` | SeriesQuery → SeriesResponse | UC-TSX-001 |
| POST | `/formulas/evaluate-range` | FormulaRangeRequest → FormulaRangeResponse | UC-TSX-001 |
| GET | `/settings/ts/views` | SavedViewDTO[] | UC-TSX-007* |
| PUT | `/settings/ts/views` | SaveViewRequest | UC-TSX-007* |

### 7.1 Request DTOs

```typescript
// GET /analytics/matrix
interface MatrixQuery {
    metrics: string[];        // KPI codes, max 8 (BR-TSX-001)
    grain: 'M' | 'Q' | 'Y';
    fromPeriodId: string;     // e.g. "2023-Q1"
    toPeriodId: string;       // e.g. "2026-Q2"
    certifiedOnly: boolean;   // GOV-001 KPI freeze
    scenario: 'Actual' | 'Budget' | 'Forecast';
}

// GET /analytics/series
interface SeriesQuery {
    series_id: string[];      // Dynamic per metric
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

### 7.2 Result DTOs

```typescript
interface MatrixResponse {
    periods: PeriodInfo[];
    rows: MetricRowDTO[];
    certified: Record<string, string[]>;  // periodId → certIds (domain §8 SoT — NOT boolean)
}

interface PeriodInfo {
    periodId: string;          // "2026-Q2"
    label: string;             // "Q2/2026"
    year: number;
    grain: 'M' | 'Q' | 'Y';
}

interface MetricRowDTO {
    metricId: string;          // e.g. "ROE" / "#CT30"
    metricName: string;        // e.g. "Tỷ suất lợi nhuận"
    values: (number | null)[]; // Giá trị từng kỳ — null = kỳ thiếu
    deltaQoQ: (number | null)[];  // (current − prev) / |prev| — BC-5
    deltaYoY: (number | null)[];  // (current − py_same_period) / |py_same_period| — BC-5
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

// KPI tóm tắt — entity KPIHeadline VM (domain §6.1 #21 calls it KpiTomTatVO — VO not defined in domain; KPIHeadline is the entity-level match)
interface KPIHeadline {
    latest: number;            // Giá trị kỳ cuối
    deltaQoQ: number;          // Δ so với kỳ trước — BC-5
    deltaYoY: number;          // Δ so với cùng kỳ năm trước — BC-5
    cagr: number;              // CAGR dải (n ≥ 3 kỳ) — BC-3
    ttm: number;               // Trailing 12M (grain M only) — BC-3
}
```

## 8. Empty / Error / Stale states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| No metric | MetricIds[] rỗng | "Chọn ít nhất một chỉ tiêu." | — |
| Empty range | Không có dữ liệu trên dải | "Không có dữ liệu trên dải — [Nạp lịch sử]" | — |
| Missing period | Kỳ thiếu dữ liệu | nullCell "—" + chart gap | BC-3 gap handling |
| Loading | Đang fetch matrix + series | "Đang tải..." | — |
| Error | API error | "Đã xảy ra lỗi" + Thử lại | — |

## 9. State Machine

> **DOMAIN_GAP**: domain/design.md có NO §7 Domain State section — states DERIVED từ domain §6.1 State column (LOADED/LOADING/ERROR) + INITIAL. Pending step-2 backfill §7 vào domain/design.md.

| State | Description |
|---|---|
| `INITIAL` | Page loaded, default grain/horizon từ TSX-101 chưa apply |
| `LOADING` | Đang fetch matrix + series |
| `LOADED` | Bảng × chart hiển thị metrics × kỳ |
| `ERROR` | API error |

```
INITIAL ──open/prefill──→ LOADING ──success──→ LOADED ──grain/metric/period/scenario/CERT change──→ LOADING
                                                        │                                            (UC-TSX-001/002/003)
                                                        ├──brush drag──→ BrushRangeSelected (lọc cột bảng, vẫn LOADED)
                                                   failure│
                                                        →
                                                      ERROR ──retry──→ LOADING
```

## 10. §36A — Domain Traceability (mirror domain §6.1 — 29 items)

> Canonical traceability table = `domain/design.md` §6.1. Mirror nguyên trạng, không thêm/bớt item.

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | workspaceTitle | DISPLAY | Page title | — | — | Static | — | BC-3 |
| 2 | grainSelector | COMMAND | Grain enum (M/Q/Y) | MatrixQuery.grain | UC-TSX-002 | LOADED | Click → re-fetch | BC-3 |
| 3 | metricSelector | COMMAND | MetricIds[] — KPIs selected | MatrixQuery.metrics | UC-TSX-003 | LOADED | Add/remove | BC-5 |
| 4 | fromPeriodSelector | COMMAND | FromPeriodId | MatrixQuery.fromPeriodId | UC-TSX-001 | LOADED | Change → re-fetch | BC-3 |
| 5 | toPeriodSelector | COMMAND | ToPeriodId | MatrixQuery.toPeriodId | UC-TSX-001 | LOADED | Change → re-fetch | BC-3 |
| 6 | certifiedOnlyToggle | COMMAND | OnlyCertified | MatrixQuery.certifiedOnly | UC-TSX-001 | LOADED | Toggle → re-fetch | BC-3 |
| 7 | scenarioSelector | COMMAND | Scenario (Actual/Budget/Forecast) | MatrixQuery.scenario | UC-TSX-001 | LOADED | Change → re-fetch | — |
| 8 | workspaceMatrix | TABLE | MetricRow[] — bảng KPI × kỳ | MatrixResponse.rows | UC-TSX-001 | LOADED | — | BC-5 |
| 9 | periodColHeader | DISPLAY | PeriodId — cột kỳ | MatrixResponse.periods | UC-TSX-001 | LOADED | — | BC-3 |
| 10 | metricRowLabel | DISPLAY | MetricRow.metricName — dòng metric | MetricRow.metricName | UC-TSX-001 | LOADED | — | BC-5 |
| 11 | matrixCell | DISPLAY | MetricRow.values[] — giá trị | MetricRow.values | UC-TSX-001 | LOADED | Click → UID-001 | BC-5 |
| 12 | deltaQoQCell | DISPLAY | MetricRow.deltaQoQ[] | MetricRow.deltaQoQ | UC-TSX-001 | LOADED | — | BC-5 |
| 13 | deltaYoYCell | DISPLAY | MetricRow.deltaYoY[] | MetricRow.deltaYoY | UC-TSX-001 | LOADED | — | BC-5 |
| 14 | positiveDelta | STATUS | Delta > 0 — xanh | MetricRow.values | UC-TSX-001 | LOADED | — | BC-5 |
| 15 | negativeDelta | STATUS | Delta < 0 — đỏ | MetricRow.values | UC-TSX-001 | LOADED | — | BC-5 |
| 16 | nullCell | DISPLAY | null value — chấm ngang | MetricRow.values = null | UC-TSX-001 | LOADED | — | BC-3 |
| 17 | workspaceChart | CHART | Chart series — line/area chart | SeriesResponse | UC-TSX-001 | LOADED | — | BC-5 |
| 18 | brushChart | COMMAND | Brush selection on chart | BrushRangeSelected | UC-TSX-004* | LOADED | Drag → filter table | BC-5 |
| 19 | chartSeriesLine | CHART | Metric series lines | SeriesResponse.series | UC-TSX-001 | LOADED | Hover | BC-5 |
| 20 | chartTooltip | FEEDBACK | Tooltip on hover | SeriesPoint | UC-TSX-001 | LOADED | Hover | BC-5 |
| 21 | kpiTomTatStrip | DISPLAY | KpiTomTatVO — KPI tóm tắt kỳ cuối | KpiTomTatVO | UC-TSX-001 | LOADED | — | BC-5 |
| 22 | kpiCagr | DISPLAY | CAGR cho dải kỳ | CAGR result | UC-TSX-001 | LOADED | — | BC-5 |
| 23 | kpiTtm | DISPLAY | TTM (trailing 12 months) | TTM result | UC-TSX-001 | LOADED | — | BC-3 |
| 24 | openKpiExplainBtn | COMMAND | Open KPI Explain — mở UID-001 | — | UC-TSX-005 | LOADED | Click → UID-001 | BC-5 |
| 25 | sendToCfo01Btn | COMMAND | Send to CFO-01 — gửi sang CFO-01 | — | UC-TSX-006 | LOADED | Click → navigate | BC-5 |
| 26 | exportBtn | COMMAND | Export table to XLSX | — | UC-TSX-004 | LOADED | Click → export | — |
| 27 | saveViewBtn | COMMAND | Save favorite view | — | UC-TSX-007* | LOADED | Click → save | — |
| 28 | loadingState | FEEDBACK | Matrix + chart loading | — | UC-TSX-001 | LOADING | — | — |
| 29 | errorState | FEEDBACK | Error message | — | UC-TSX-001 | ERROR | — + retry | — |

**Total: 29 screen items. Target: ≥ 10. Status: PASS.**

> *Domain inconsistency flagged for step-2: (1) #18 brushChart mapped to UC-TSX-004 (export) — flow description "Drag → filter table" belongs to UC-TSX-001 flow step 5; mirrored as domain SoT. (2) #27 saveViewBtn → UC-TSX-007 not defined in domain Use Cases (only UC-TSX-001..006). (3) #21 KpiTomTatVO referenced but not defined in domain — entity KPIHeadline VM is the closest match.

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (HOM-001, TSX-101, ?metrics=&from=&to=) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-KPI/Z-WORK/Z-FB, 29 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 7 fields → MatrixQuery + AnalysisWorkspaceConfig |
| 5 | §6 Actions mapped to UC | PASS | 4 actions → UC-TSX-004/005/006/007* |
| 6 | §7 API + DTOs defined | PASS | 5 endpoints, MatrixQuery/MatrixResponse/SeriesQuery/SeriesResponse/FormulaRange*/SaveViewRequest + KPIHeadline |
| 7 | §8 Empty/Error states | PASS | 5 states |
| 8 | §9 State machine | PASS | 4 states (DOMAIN_GAP: derived from §6.1 State column) + ASCII |
| 9 | §36A traceability ≥10 items | PASS | 29 items (domain §6.1 mirror) |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-3 ×6 + BC-5 ×6 + internal policy ×4 |
| 12 | §13 I18N keys match files | PASS | 21 actual keys side-by-side + defects flagged |
| 13 | §14 Liên kết verified | PASS | HOM-001/TSX-101/TSX-102/UID-001/siblings verified; CFO-01 LINK-PENDING |
| 14 | Pattern consistency | PASS | SPEC PATTERN-004 = domain §6.1 header PATTERN-004 |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | fromPeriodSelector #4 + toPeriodSelector #5 | BC-3 Time Spine | Period spine selection — DAT.Period, range bounds cho mọi query |
| 2 | grainSelector #2 | BC-3 Time Spine | Grain resolution M/Q/Y trên time spine |
| 3 | periodColHeader #9 | BC-3 Time Spine | Period columns rendered from spine (PeriodInfo[]) |
| 4 | nullCell #16 | BC-3 Time Spine | Gap handling — kỳ thiếu → "—" trong bảng, chart vẽ gap |
| 5 | kpiTtm #23 | BC-3 Time Spine | TTM = Σ last 12 months (grain M only) |
| 6 | kpiCagr #22 | BC-3 Time Spine | CAGR = (end_value / start_value)^(1/n) − 1, dải ≥ 3 kỳ |
| 7 | workspaceMatrix #8 + matrixCell #11 | BC-5 Performance KPIs | Metric × period value grid — MetricRow.values[] |
| 8 | metricRowLabel #10 + metricSelector #3 | BC-5 Performance KPIs | KPI selection & labeling (#CT30 / kpiCode) |
| 9 | deltaQoQCell #12 + deltaYoYCell #13 | BC-5 Performance KPIs | Δ QoQ = (current − prev)/\|prev\|; Δ YoY = (current − py_same_period)/\|py_same_period\| |
| 10 | positiveDelta #14 + negativeDelta #15 | BC-5 Performance KPIs | Delta sign coloring (xanh/đỏ) |
| 11 | workspaceChart #17 + chartSeriesLine #19 + chartTooltip #20 | BC-5 Performance KPIs | Time-series chart line/area max 8 series (BR-TSX-001) |
| 12 | kpiTomTatStrip #21 | BC-5 Performance KPIs | KPIHeadline VM — latest + Δ QoQ + Δ YoY |
| 13 | certifiedOnlyToggle #6 | Internal policy + GOV-001 | Only certified periods (GOV-001 KPI freeze — entity design.md Data Source) |
| 14 | metricSelector #3 | Internal policy | BR-TSX-001: max 8 metrics/series |
| 15 | scenarioSelector #7 | Internal policy | Scenario Actual/Budget/Forecast |
| 16 | brushChart #18 | Internal policy | BrushRangeSelected event → lọc cột bảng |
| 17 | exportBtn #26 | Internal policy | UC-TSX-004 — client export bảng hiển thị |
| 18 | saveViewBtn #27 | Internal policy | ViewSaved event → favorite view cho TSX-101 (UC-TSX-007 pending step-2) |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TSX-001 | TSX-001 |
| screenName | TSX-001 — Workspace Đa kỳ (bảng × chart) | TSX-001 |
| fields.Grain | Tháng/Quý/Năm | Tháng/Quý/Năm |
| fields.AnalysisMode | Mode | Mode |
| fields.OnlyCertified | Chỉ CERT | Chỉ CERT |
| fields.Scenario | Kịch bản | Kịch bản |
| fields.TablePivot | Pivot | Pivot |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete |
| messages.edit | Sửa | Edit |
| messages.add | Thêm | Add |
| messages.export | Xuất Excel | Export Excel |
| messages.refresh | Làm mới | Refresh |
| messages.search | Tìm kiếm | Search |
| messages.filter | Lọc | Filter |
| messages.confirm | Xác nhận | Confirm |
| messages.success | Thành công | Success |
| messages.required | Bắt buộc | Required |
| messages.invalid | Không hợp lệ | Invalid |

**vi/en key parity: OK** (both files 21 keys, identical structure).

**Defects flagged (pending step-5 correction):**
1. `en.json screenName` = "TSX-001" — untranslated (vi has full "TSX-001 — Workspace Đa kỳ (bảng × chart)").
2. `en.json fields.*` values are **Vietnamese** (Tháng/Quý/Năm, Chỉ CERT, Kịch bản, Pivot) — 5 fields untranslated in en.json.
3. Legacy field keys `Grain`/`AnalysisMode`/`OnlyCertified`/`Scenario`/`TablePivot` ≠ canonical §36A screen-item IDs (grainSelector/metricSelector/fromPeriodSelector/toPeriodSelector/certifiedOnlyToggle/scenarioSelector). `TablePivot` not in domain §6.1 at all (pivot mode unsupported by domain).
4. `fields.OnlyCertified` = "Chỉ CERT" — dev shorthand "CERT"; domain definition = "chỉ hiển thị kỳ đã CERT (trạng thái chốt số liệu)" → should be "Chỉ kỳ đã chứng thực".
5. Missing keys for ~24 §36A items (period labels, metric label, table headers, delta labels, KPI summary labels, chart/brush labels, buttons, errors) — 28 planned keys below.
6. 12/15 `messages.*` are dead boilerplate unused by this screen (cancel/delete/edit/add/refresh/search/filter/confirm/success/required/invalid; only loading/error/noData/save/export are used).

**Planned keys (28, design SoT for step-5):** fields.grainMonth (Tháng), fields.grainQuarter (Quý), fields.grainYear (Năm), fields.fromPeriod (Từ kỳ), fields.toPeriod (Đến kỳ), fields.metric (Chỉ tiêu), fields.certifiedOnly (Chỉ kỳ đã chứng thực), fields.scenario (Kịch bản), fields.analysisMode (Chế độ), fields.modeRange (Dải), fields.modeYTD (YTD), fields.modeQTD (QTD), fields.modeCAGR (CAGR), fields.kpiLatest (Kỳ cuối), fields.kpiDeltaQoQ (Biến động quý — QoQ), fields.kpiDeltaYoY (Biến động năm — YoY), fields.kpiCagr (Tăng trưởng kép dải), fields.kpiTtm (TTM), fields.tableMetricHeader (Chỉ tiêu), fields.chartTitle (Xu hướng chỉ tiêu theo thời gian), fields.brushHint (Kéo trên chart để lọc bảng), messages.exportExcel (Xuất Excel), messages.openKpiExplain (Mở giải thích KPI), messages.saveView (Lưu view), messages.sendToCfo01 (Gửi sang phân tích CFO), messages.noMetricSelected (Chọn ít nhất một chỉ tiêu.), messages.noDataOnRange (Không có dữ liệu trên dải — [Nạp lịch sử]), messages.loadHistory (Nạp lịch sử), messages.retry (Thử lại).

**§13 total: 21 actual keys + 28 planned = 49 keys.**

## 14. Liên kết

- **Parent hub**: [HOM-001](../HOM/001/a/SPEC.md) — Trung tâm Ra quyết định Tài chính (lối tắt Đa kỳ)
- **Domain**: [./domain/design.md](./domain/design.md) — BC Time Series Analytics (Core — Analysis Service)
- **Entity**: [./entity/design.md](./entity/design.md) — AnalysisWorkspace AR, MetricRow VM, KPIHeadline VM
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Upstream**: [TSX-101](../TSX/101/a/SPEC.md) — Bộ metric yêu thích & dải kỳ mặc định (default grain/horizon + favorite metrics; domain legacy name "SET-TS-01") · [TSX-102](../TSX/102/a/SPEC.md) — Period spine & horizon hệ thống (spine bounds, horizon max 60M/20Q/10Y; domain legacy name "SET-TS-02") · [GOV-001](../GOV/001/a/SPEC.md) — Chốt kỳ báo cáo (KPI freeze → certifiedOnlyToggle)
- **Downstream**: [UID-001](../UID/001/a/SPEC.md) — KPI Explain Panel (openKpiExplainBtn → openKpiExplain(kpiCode, periodId, scenario)) · CFO-01 — runtime `cfo` program, **no docs screen exists** → LINK-PENDING (sendToCfo01Btn deep-link)
- **Siblings**: [TSX-001/b](./b/SPEC.md) — Workspace Multi-Currency Tab · [TSX-001/c](./c/SPEC.md) — Workspace Export Tab
- **Broken links removed**: old §14 linked `../../09-phan-he-phan-tich-da-ky.md` (TS Hub) + `../../00-quy-tac-bang-time-series-da-ky.md` (time-series rule) — **both files do not exist** in `.claude/screens/` → LINK-PENDING for step-2
- **ALGO index note**: domain §10 lists ALGO-TSX001-001..003 but domain/service/ contains ALGO-001_get-tax-summary.md + ALGO-002_generate-tax-report.md (TAX-002 ALGOs — mismatch) — ALGO files pending step-5
- **Stale usecase note**: domain/usecase/ contains only UC-TSX-001.md + UC-TSX-002.md; UC-TSX-003..007 files missing; UC-TSX-007 referenced in domain §6.1 #27 but not defined in domain Use Cases section — pending step-2 backfill
- **Domain inconsistency notes** (flagged for step-2, mirrored as SoT): (1) domain §6.1 #18 brushChart → UC-TSX-004 (export) but interaction is brush-filter belonging to UC-TSX-001 flow step 5; (2) KpiTomTatVO referenced in §6.1 #21 but not defined in domain — entity KPIHeadline VM is the match; (3) domain Ubiquitous Language AnalysisMode lists MTD/SINGLE but entity enum has only RANGE/YTD/QTD/CAGR
- **Data source** (entity design.md): Metrics from BCTC (B01..B05) + VAS 10/2006-BTC + manual entries; GOV-001 KPI freeze
