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
| **Pattern**       | PATTERN-004 (Dashboard + Chart + Table) · FB-12 Multi-Period Matrix                              |
| **Density**       | D1 · **Anchor**: workspaceMatrix                                     |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service)                    |
| **Damodaran BC**  | BC-3 (Time Spine) + BC-5 (Performance KPIs)                          |

---

## §1 Mục đích (1–2 câu)

Workspace chọn metric + dải kỳ — bảng cột=kỳ đồng bộ chart line/area; trái tim trải nghiệm table & time-series.

## §2 User story

> Là **CFO**, tôi muốn **chọn ROE và 2 metric khác trên 8 quý**, để **phân tích linh hoạt như Excel model có governance**.

## §3 Điều kiện vào / Deep-link

| Từ        | Điều kiện                | Đến tiếp      |
|-----------|--------------------------|---------------|
| HOM-001   | Lối tắt Đa kỳ            | TSX-001       |
| TSX-101   | Mở TS cùng dải mặc định  | TSX-001 prefill |
| Deep-link | `?metrics=ROE&from=&to=` | Prefill       |

> **LINK-PENDING**: old SPEC §3 referenced "CFO-01" as entry source — CFO-01 is a runtime `cfo` program (15 programs), **no docs screen exists** in `.claude/screens/` → deep-link target pending step-2/step-5 confirmation.

## §4 Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: `PATTERN-004 (Dashboard + Chart + Table)` · **FB-12 Multi-Period Matrix** per domain §6.1 header.

### 4.1 Pattern Decision

**PATTERN-004 — Dashboard + Chart + Table** · **FB-12 Multi-Period Matrix** (KPI strip + side-by-side table/chart workspace).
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

### 4.3 ASCII wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- multi-period analysis workspace, D1 density)
Domain grain: MatrixQuery (metric × period matrix, one value per cell)
BC: Analytics (BC-5/BC-6) -- Time Series Multi-Period Workspace
VPs: MetricRow, SeriesData, PeriodId, Grain, KPIHeadline, DeltaQoQ, DeltaYoY, CAGR
Time spine: DAT.Period (TSX-102) -- grain (M/Q/Y) + from/to bounds

Z-CMD:
  Grain: (o) Thang (●) Quy (o) Nam          (radio, Q default)
  Dai: [2023-Q1] -> [2026-Q2]                (period spine, from TSX-102)
  Mode: [RANGE ▼]                            (RANGE | SINGLE | COMPARE_2)
  Metric: [ROE #CT30 ▼]  [+ Them series]    (max 8 series per BR-TSX-001)
  Scenario: [Actual ▼]                       (Actual | Budget | Forecast)
  Chi CERT: [☑]                              (Only certified periods)

  [Xuat Excel]  [Mo Explain]  [Luu view]  [Gui sang CFO-01]
  Luu view = [SEC] -- save current metric/grain/range config
  Gui sang CFO-01 = [NAV] -- deep-link to CFN-001 with same dải + metric

Z-SUB: KPI tom tat strip
  Ky cuoi    Delta QoQ    Delta YoY    CAGR dai
  15.1%       +0.8%        +2.3%      12.5%
  Ky cuoi = metric value at DenKy (latest selected period)
  Delta QoQ = (current - prev) / |prev| per BC-5 Performance KPIs
  Delta YoY = (current - py_same_period) / |py_same_period| per BC-5 Performance KPIs
  CAGR = (end_value / start_value)^(1/n) - 1, requires n >= 3 periods
  TTM (Trailing 12 Months) shown when grain = M -- sum of last 12 months

Z-WORK:
  TABLE + CHART side by side (Z-WORK split layout)
  ┌─ TABLE (cot = tung ky) ─────────┬─ CHART (line/area da series) ─────────┐
  │                                     │                                                │
  │ Chi tieu │ Q1/23 │ ... │ Q2/26  │   [ROE]   [DSO]   [Quick Ratio]          │
  │ ROE       │ 12.3%  │ ... │ 15.1%  │   ████     ████       ████            │
  │ DSO       │  45 ng │ ... │  38 ng │   ----     ----        ----            │
  │ QR         │   1.2  │ ... │   1.4  │   [brush selection area]              │
  │                                    │                                                │
  │   [BRUSH: kéo chọn để lọc bảng]  │   X-axis: periods  Y-axis: metric values │
  └─────────────────────────────────────┴────────────────────────────────────────┘
  Table: rows=metrics, cols=periods (matching time spine from TSX-102)
  Brush on chart = filter table to selected period range (drag to select)
  Delta columns: Delta QoQ and Delta YoY shown per row
  Chart: line/area, max 8 series, matching table range

  Brush interaction:
  Drag brush on chart -> update table columns to selected subrange
  Double-click brush -> reset to full range
  Click column header in table -> scroll chart to that period

  Null/missing period: "--" in table cell, gap in chart line
  Positive delta: green text; Negative delta: red text

  CERT badge: [●] = certified period, [⏳] = draft, [--] = no data
  Chi CERT filter: when enabled, hide rows/cols without certified data
```

### Domain alignment notes (§ 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Grain selector (Q/M/Y) | Grain | Time resolution; Q = quarters, M = months, Y = years |
| Dai: from/to period | PeriodId range | Bounds from time spine (TSX-102); from <= to; from > to invalid |
| Metric selector | kpiCode | KPI metric code (e.g., ROE #CT30); max 8 series per BR-TSX-001 |
| Scenario: Actual/Budget/Forecast | Scenario enum | Data scenario for what-if analysis |
| Chi CERT toggle | MatrixQuery.certifiedOnly | GOV-001 KPI freeze -- only show certified period data |
| Ky cuoi (15.1%) | KPI value at DenKy | Metric value at latest selected period |
| Delta QoQ | DeltaQoQ | (current - previous) / |previous| -- QoQ % change |
| Delta YoY | DeltaYoY | (current - prior_year_same_period) / |prior| -- YoY % change |
| CAGR | CAGR | (end/start)^(1/n) - 1 -- requires n >= 3 periods |
| TTM | TTM | Sum of last 12 months -- grain M only per BC-3 Time Spine |
| Table: rows x cols | MatrixRowDTO.values[] | One value per metric x period cell |
| Brush selection | BrushRangeSelected event | Drag -> filter table cols to selected subrange |
| Null cell (--) | BC-3 Time Spine | Period not in spine -> "--" in table; gap in chart |
| CERT badge [●] | GOV-001 | Certified period from KPI freeze status |
| Luu view | AnalysisWorkspaceConfig | Save current metric/grain/range/scenario as named view |
| Gui sang CFO-01 | Deep-link | cùng dải kỳ + cùng metric -> CFN-001 |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| Grain selector | Grain | MatrixQuery.grain (Q/M/Y) |
| Dai from/to | TuKy / DenKy | MatrixQuery.from / to |
| Metric selector | metrics[] | MatrixQuery.metrics (kpiCode array) |
| Scenario | scenario | MatrixQuery.scenario (Actual/Budget/Forecast) |
| Chi CERT | certifiedOnly | MatrixQuery.certifiedOnly |
| Ky cuoi KPI | KPI value at to period | MatrixRowDTO.values[last] |
| Delta QoQ | deltaQoQ | MatrixDTO.deltaQoQ[][] |
| Delta YoY | deltaYoY | MatrixDTO.deltaYoY[][] |
| CAGR | cagr | MatrixDTO.cagr[] |
| TTM | TTM | sum(last 12 months), grain M only |
| Table | MatrixDTO.rows[] | MatrixRowDTO.values[] per metric x period |
| Chart | SeriesDTO.values[] | series_id: metric code; same range as table |
| Brush | BrushRangeSelected | drag -> filter table columns |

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

### 4.6 Exceptions


### 4.7 ALGO Mapping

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





## §13 §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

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

## §14 Liên kết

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

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 1 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | FAIL | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TSX001_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
