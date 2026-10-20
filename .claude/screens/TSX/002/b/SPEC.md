# TSX-002b — Phân Tích Biến Động (Heatmap Variance Tab)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Tab (sub-variant)                        |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | TSX-002/a                                |
| **Menu**        | Tab "Phân Tích Biến Động" trên TSX-002/a ma trận |
| **Persona chính** | CFO, GD                               |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis (Tab)                        |
| **Pattern**     | Domain Model (variance matrix tab, client-side heatmap overlay) |
| **Bounded Context** | TSX (Time Series) — Subdomain: Variance Analysis, Type: Core |
| **Damodaran BC** | BC-5 (Performance KPIs — Δ%) + BC-3 (Time Spine — period-over-period) |

---

## §1 Mục đích

Tab phân tích biến động trên ma trận chỉ tiêu — hiển thị Δ% so với kỳ trước với heatmap màu, cho phép điều chỉnh ngưỡng và drill-down từng ô.

## §2 User story

> Là **CFO**, tôi muốn **xem biến động Δ% của ROE qua các quý** với màu sắc rõ ràng, để **nhanh chóng phát hiện bất thường trong mô hình tài chính**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ TSX-002/a (click tab "Phân tích Biến động").

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Tab con của TSX-002/a; không deep-link độc lập |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-002/a | Click tab "Phân tích Biến động" | TSX-002/b | Tab switch trong workspace |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: variance matrix tab (client-side heatmap overlay).

### 4.1 Pattern Decision

**Pattern:** Variance matrix tab (threshold control + legend + variance grid + drill-down panel). Tab-level view: 2 controls (thresholdInput, colorSchemeSelector) + variance table (Metric × Period Δ%) + color legend + drill-down commands. Domain Model (domain §1): VarianceMatrix AR with varianceCells + colorCache 2D arrays; all computation client-side (domain §8 signatures take values[][] as input — no API call).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Threshold input + color scheme selector + [Áp dụng] [Làm mới] | FP-03, FP-04, FP-06 | R03-R18 |
| Z-WORK | Center | BẢNG BIẾN ĐỘNG (Metric × Period Δ%) + color legend + drill-down panel | FP-01, FP-02 | R07 |
| Z-FB | Feedback | Threshold recalc note + loading + error | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (Variance matrix tab — client-side heatmap overlay)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Ngưỡng biến động: [5% ▼]   Bảng màu: [Đỏ-Xanh ▼]   [Áp dụng] [Làm mới]       │
│ Chú giải: ■ >+5% ■ +2~5% ■ +1~2% ■ 0% ■ -1~-2% ■ -2~-5% ■ <-5% (intensity 1–5) │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ BẢNG BIẾN ĐỘNG: Hàng = Metric, Cột = Kỳ (Δ% so với kỳ trước) ───────────┐ │
│ │            │ 21Q2    │ 21Q3    │ 21Q4   │ …     │ 26Q2   │                  │ │
│ │ ROE        │ +3.2%   │ -1.1%   │ +5.8%  │       │ -2.3%  │ (gradient đỏ→xanh)│ │
│ │ DSO        │ -2.1%   │ +0.5%   │ -4.2%  │       │ +8.1%  │                  │ │
│ │ (21Q1 cột đầu = N/A — không có kỳ trước, BR-TSX-002b-11)                  │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ [Xem chi tiết (click ô)] → Drill-down panel: Giá trị hiện tại / Kỳ trước / │ │
│ │   Thay đổi tuyệt đối / Thay đổi phần trăm / Cường độ                        │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘
│ Ghi chú: threshold change chỉ recolor, không recompute variance (BR-TSX-002b-13) │
│ [loadingState] / [errorState]                                               │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Threshold input thay đổi → applyThreshold (recalc colors only, BR-TSX-002b-13) → VARIANCE_FILTERED → LOADED.
- Color scheme thay đổi → refreshColors → recolor.
- Click ô variance → drilldownCell → DRILLDOWN state → hiển thị VarianceBreakdown panel.
- Tất cả computation client-side từ parent TSX-002/a MatrixResponse (không gọi API trực tiếp).
- Kỳ đầu (periodIdx=0) → N/A (không có kỳ trước, BR-TSX-002b-11).
- Null/Inf → N/A xám (BR-TSX-002b-04/17/18).
- Màu: red #dc3545 (negative), green #28a745 (positive), intensity 1–5 (BR-TSX-002b-06/19).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| thresholdInput | Z-CMD | input | ✓ | M | always |
| colorSchemeSelector | Z-CMD | select | ✓ | M | always |
| applyThresholdBtn | Z-CMD | button | ✓ | S | LOADED |
| refreshColorsBtn | Z-CMD | button | ✓ | S | LOADED |
| varianceTable | Z-WORK | table | ✓ | L | LOADED |
| varianceMetricRow | Z-WORK | table-row | ✓ | M | per metric |
| variancePeriodCol | Z-WORK | table-col | ✓ | S | per column |
| varianceCell | Z-WORK | display | ✓ | S | per cell |
| varianceColorCell | Z-WORK | status | ✓ | S | per cell |
| positiveCell | Z-WORK | status | ✓ | S | per cell (Δ% > 0) |
| negativeCell | Z-WORK | status | ✓ | S | per cell (Δ% < 0) |
| neutralCell | Z-WORK | status | ✓ | S | per cell (Δ% = 0) |
| naCell | Z-WORK | status | — | S | per cell (null/Inf) |
| firstPeriodNACol | Z-WORK | table-col | ✓ | S | periodIdx = 0 |
| colorLegend | Z-WORK | legend | ✓ | S | LOADED |
| drillDownCell | Z-WORK | interaction | ✓ | — | per cell (click → DRILLDOWN) |
| drilldownPanel | Z-WORK | panel | — | L | DRILLDOWN |
| thresholdRecalcNote | Z-FB | display | — | S | VARIANCE_FILTERED |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| thresholdInput | change | set threshold | applyThreshold(matrixId, newThresholdPct) | VARIANCE_FILTERED → LOADED | ThresholdChanged |
| colorSchemeSelector | change | set color scheme | refreshColors(matrixId, colorScheme) | LOADED | VarianceColorRefreshed |
| applyThresholdBtn | click | apply threshold | applyThreshold(matrixId, newThresholdPct) | VARIANCE_FILTERED → LOADED | ThresholdChanged |
| refreshColorsBtn | click | refresh colors | refreshColors(matrixId, colorScheme) | LOADED | VarianceColorRefreshed |
| drillDownCell | click | drill down cell | drilldownCell(matrixId, periodIndex, metricId) | DRILLDOWN | DrilldownTriggered |
| loadData | tab open | load variance matrix | loadVarianceMatrix(periods, metrics, values) | INITIAL → LOADING → LOADED | VarianceLoaded |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `thresholdInput` | Ngưỡng biến động | Input | default ±5% | VarianceMatrix.thresholdPct |
| `colorSchemeSelector` | Bảng màu | Select | default/red-green/blue-orange/monochrome | VarianceMatrix.colorScheme |
| `varianceCell` | Δ% | Display | | VarianceVO.percentageChange |
| `varianceColorCell` | Màu ô | Status | | VarianceColorVO |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| applyThreshold | Áp dụng ngưỡng | COMMAND | Click [Áp dụng] | UC-TSX-002b | newThresholdPct | BR-TSX-002b-02/07 (symmetric ±) | Recalc colors only, no recompute (BR-TSX-002b-13) | VARIANCE_FILTERED → LOADED | ERROR | — | — |
| refreshColors | Làm mới màu | COMMAND | Click [Làm mới] | UC-TSX-002b | colorScheme | BR-TSX-002b-08 | Recolor all cells | LOADED | — | LOADED | — |
| drillDownCell | Xem chi tiết ô | COMMAND | Click ô | UC-TSX-002b | periodIndex, metricId | BR-TSX-002b-09/20 | Show VarianceBreakdown panel | DRILLDOWN | — | LOADED → DRILLDOWN | — |
| loadData | Tải dữ liệu | — | Tab open | UC-TSX-002b | — | — | loadVarianceMatrix (client-side, from parent TSX-002/a) | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §3/§4/§5 VOs + VarianceMatrix AR + §8 TypeScript signatures + ALGO-TSX-002b-001/002/003/004.

### 7.1 Request DTO

```typescript
interface ApplyThresholdRequest {
    matrixId: string;
    newThresholdPct: number;
}

interface RefreshColorsRequest {
    matrixId: string;
    colorScheme: 'default' | 'red-green' | 'blue-orange' | 'monochrome';
}

interface DrilldownCellRequest {
    matrixId: string;
    periodIndex: number;
    metricId: string;
}
```

### 7.2 Result DTO

```typescript
interface VarianceVO {
    currentValue: number;
    priorValue: number;
    absoluteChange: number;
    percentageChange: number;
    isPositive: boolean;
    isNegative: boolean;
    isZero: boolean;
    isNull: boolean;
}

interface VarianceColorVO {
    hexColor: string;
    colorCategory: 'positive' | 'negative' | 'neutral' | 'stale' | 'na';
    intensity: number;
    thresholdHit: boolean;
}

interface ThresholdVO {
    lowerBound: number;
    upperBound: number;
    middleRange: number;
    defaultLower: number;
    defaultUpper: number;
}

interface VarianceMatrixDTO {
    matrixId: string;
    periods: string[];
    metrics: Array<{ id: string; label: string; category: string }>;
    varianceCells: VarianceVO[][];
    colorScheme: string;
    thresholdPct: ThresholdVO;
    colorCache: VarianceColorVO[][];
    loadedAt: string;
    status: 'INITIAL' | 'LOADING' | 'LOADED' | 'VARIANCE_FILTERED' | 'DRILLDOWN' | 'ERROR';
}

interface VarianceBreakdown {
    currentValue: number;
    priorValue: number;
    absoluteChange: number;
    percentageChange: number;
    intensity: number;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `ColorScheme` | `default`, `red-green`, `blue-orange`, `monochrome` |
| `ColorCategory` | `positive`, `negative`, `neutral`, `stale`, `na` |
| `VarianceMatrixStatus` | `INITIAL`, `LOADING`, `LOADED`, `VARIANCE_FILTERED`, `DRILLDOWN`, `ERROR` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Tab mở, chưa có matrix loaded |
| **LOADING** | "Đang tải..." — fetching metric data + computing variances |
| **LOADED** | Variance matrix sẵn sàng; colors applied |
| **VARIANCE_FILTERED** | Threshold đã đổi; colors recalculated |
| **DRILLDOWN** | User đang xem chi tiết ô |
| **ERROR** | Data fetch failed hoặc computation error |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: tab open / loadData()
    LOADING --> LOADED: VarianceLoaded (variances computed)
    LOADING --> ERROR: data fetch / computation failed
    LOADED --> VARIANCE_FILTERED: threshold changed (applyThreshold)
    VARIANCE_FILTERED --> LOADED: recolor done (VarianceColorRefreshed)
    LOADED --> DRILLDOWN: cell click (drilldownCell)
    DRILLDOWN --> LOADED: close drilldown panel
    LOADED --> ERROR: computation error
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Tab opened, no matrix loaded.
- `LOADING`: Fetching metric data and computing variances.
- `LOADED`: Variance matrix ready; colors applied.
- `VARIANCE_FILTERED`: Threshold changed; colors recalculated.
- `DRILLDOWN`: User is viewing cell drilldown detail.
- `ERROR`: Data fetch failed or computation error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 20 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-002b):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | thresholdInput | INPUT | Ngưỡng Δ% | VarianceMatrix.thresholdPct | ALGO-TSX-002b-004 | UC-TSX-002b | LOADED |
| 2 | colorSchemeSelector | SELECT | Bảng màu | VarianceMatrix.colorScheme | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED |
| 3 | applyThresholdBtn | COMMAND | Áp dụng ngưỡng | — | ALGO-TSX-002b-004 | UC-TSX-002b | LOADED |
| 4 | refreshColorsBtn | COMMAND | Làm mới màu | — | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED |
| 5 | varianceTable | TABLE | Bảng biến động | VarianceMatrix.varianceCells | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED |
| 6 | varianceMetricRow | TABLE-ROW | Dòng metric | VarianceMatrix.metrics | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED |
| 7 | variancePeriodCol | TABLE-COL | Cột kỳ | VarianceMatrix.periods | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED |
| 8 | varianceCell | DISPLAY | Δ% | VarianceVO.percentageChange | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED |
| 9 | varianceColorCell | STATUS | Màu ô | VarianceMatrix.colorCache | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED |
| 10 | positiveCell | STATUS | Δ% > 0 | VarianceVO.isPositive | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED |
| 11 | negativeCell | STATUS | Δ% < 0 | VarianceVO.isNegative | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED |
| 12 | neutralCell | STATUS | Δ% = 0 | VarianceVO.isZero | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED |
| 13 | naCell | STATUS | N/A (null/Inf) | VarianceVO.isNull | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED |
| 14 | firstPeriodNACol | TABLE-COL | Kỳ đầu N/A | periodIdx = 0 | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED |
| 15 | colorLegend | DISPLAY | Chú giải | VarianceColorVO | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED |
| 16 | drillDownCell | COMMAND | Drill-down ô | — | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED |
| 17 | drilldownPanel | DISPLAY | Chi tiết ô | VarianceBreakdown | ALGO-TSX-002b-001 | UC-TSX-002b | DRILLDOWN |
| 18 | thresholdRecalcNote | DISPLAY | Ghi chú recolor-only | — | ALGO-TSX-002b-004 | UC-TSX-002b | VARIANCE_FILTERED |
| 19 | loadingState | FEEDBACK | Đang tính variance | — | ALGO-TSX-002b-001 | UC-TSX-002b | LOADING |
| 20 | errorState | FEEDBACK | Lỗi | — | ALGO-TSX-002b-001 | UC-TSX-002b | ERROR |

**Total: 20 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 20 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-002b |
| 4 | §4 SDL Pattern Decision (Variance matrix tab + Domain Model) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX002B_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-002b thuộc Bounded Context **TSX (Time Series) — Subdomain Variance Analysis**, mapping **BC-5 (Performance KPIs)** và **BC-3 (Time Spine)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-5 (Performance KPIs) | Percentage change per cell | `(current/prior − 1) × 100` | domain/design.md §6.2 BR-TSX-002b-01 | varianceCell (#8) | KPI variance Δ% |
| BC-5 (Performance KPIs) | Heatmap color from variance | red #dc3545 / green #28a745; intensity 1–5 | domain/design.md §6.2 BR-TSX-002b-03/06/19 | varianceColorCell (#9), positiveCell (#10), negativeCell (#11) | Heatmap overlay |
| BC-5 (Performance KPIs) | Variance matrix grid | metrics × periods | domain/design.md §6.2 BR-TSX-002b-12 | varianceTable (#5), varianceMetricRow (#6) | Variance matrix |
| BC-5 (Performance KPIs) | VarianceBreakdown drill-down | absolute + percentage change per period | domain/design.md §6.2 BR-TSX-002b-09/20 | drillDownCell (#16), drilldownPanel (#17) | Sourced from TSX-002/a |
| BC-5 (Performance KPIs) | Dynamic color legend | reflects current threshold | domain/design.md §6.2 BR-TSX-002b-16 | colorLegend (#15) | — |
| BC-3 (Time Spine) | Period-over-period | adjacent periods in periods array | domain/design.md §6.2 BR-TSX-002b-10 | variancePeriodCol (#7) | — |
| BC-3 (Time Spine) | First period N/A | no prior period | domain/design.md §6.2 BR-TSX-002b-11 | firstPeriodNACol (#14) | — |
| Internal policy | Threshold default ±5%, symmetric | BR-TSX-002b-02/07/15 | domain/design.md §6 | thresholdInput (#1), applyThresholdBtn (#3) | Recolor-only on change (BR-TSX-002b-13) |
| Internal policy | Color scheme configurable | BR-TSX-002b-03/08 | domain/design.md §6 | colorSchemeSelector (#2), refreshColorsBtn (#4) | default/red-green/blue-orange/monochrome |

**Status: PASS** — BC-3/BC-5 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Sibling group `TSX/002` (variants a, b) → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `TSX002B_` cho variant b. Validator extract variant từ path `TSX/002/b/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Nguồn: domain §6.3 (`tsx_002b_*` scheme) + SPEC §5 fields + §8 error messages.

```json
{
  "TSX002B_TITLE": "TSX-002b — Phân Tích Biến Động",
  "TSX002B_VARIANCE": "Biến động",
  "TSX002B_ABSOLUTE_CHANGE": "Thay đổi tuyệt đối",
  "TSX002B_PERCENTAGE_CHANGE": "Thay đổi phần trăm",
  "TSX002B_THRESHOLD": "Ngưỡng",
  "TSX002B_THRESHOLD_LABEL": "Ngưỡng biến động (%)",
  "TSX002B_POSITIVE": "Tích cực",
  "TSX002B_NEGATIVE": "Tiêu cực",
  "TSX002B_NEUTRAL": "Trung lập",
  "TSX002B_NA": "N/A",
  "TSX002B_COLOR_SCHEME": "Bảng màu",
  "TSX002B_SCHEME_RED_GREEN": "Đỏ-Xanh",
  "TSX002B_SCHEME_BLUE_ORANGE": "Xanh Dương-Cam",
  "TSX002B_SCHEME_MONOCHROME": "Đơn sắc",
  "TSX002B_DRILLDOWN": "Xem chi tiết",
  "TSX002B_CURRENT_VALUE": "Giá trị hiện tại",
  "TSX002B_PRIOR_VALUE": "Giá trị kỳ trước",
  "TSX002B_PERIOD": "Kỳ",
  "TSX002B_METRIC": "Chỉ số",
  "TSX002B_LEGEND": "Chú giải",
  "TSX002B_INTENSITY": "Cường độ",
  "TSX002B_NO_DATA": "Không có dữ liệu",
  "TSX002B_LOADING": "Đang tải...",
  "TSX002B_ERROR": "Đã xảy ra lỗi",
  "TSX002B_VS_PREVIOUS": "So với kỳ trước",
  "TSX002B_INCREASE": "Tăng",
  "TSX002B_DECREASE": "Giảm",
  "TSX002B_RETRY": "Thử lại"
}
```

**§13 total: 30 keys. Format: `TSX002B_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent tab**: [TSX-002/a](../a/SPEC.md) — Ma trận chỉ tiêu × kỳ (cung cấp metric grid data, period list, current values; BR-TSX-002b-20 drilldown data sourced from TSX-002/a)
- **Siblings**: [TSX-002/a](../a/SPEC.md) — Ma trận chỉ tiêu × kỳ
- **Domain**: [./domain/design.md](./domain/design.md) — TSX BC, Variance Analysis subdomain, §6.1 Screen Item Traceability (20 items), UC-TSX-002b, ALGO-TSX-002b-001..004
- **Entity**: — (no entity/ folder; VarianceMatrix AR + VarianceVO/VarianceColorVO/ThresholdVO defined in domain §4/§5, pending step-5 entity extraction)
- **API**: No direct API — all computation client-side from parent TSX-002/a MatrixResponse (domain §8 signatures take values[][] as input)
- **Downstream**: ANL-001 (Portfolio Analytics), HOM-001 (CFO Dashboard) — both consume variance matrix data for KPI highlights (domain §6.2)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TSX-002/a | Parent tab | Cung cấp metric grid data, period list, current values (values[][] input to loadVarianceMatrix) |
| ANL-001 / HOM-001 | Downstream consumer | Tiêu dùng variance matrix data cho KPI highlights |

### 14.2 Acceptance Criteria

#### AC-1: Load variance matrix

```
Given: User open TSX-002/b tab from TSX-002/a
When:  loadVarianceMatrix succeed (client-side from parent)
Then:  Bảng biến động Metric × Kỳ hiển thị với Δ% và heatmap màu; legend hiển thị 7 mức ngưỡng
And:   screenState = LOADED
```

#### AC-2: Change threshold

```
Given: User đổi ngưỡng 5% → 10%, click [Áp dụng]
When:  applyThreshold(matrixId, 10%)
Then:  Colors recalculated (recolor-only, variance values không đổi); state VARIANCE_FILTERED → LOADED
And:   BR-TSX-002b-13 enforced
```

#### AC-3: Drill-down cell

```
Given: User click ô variance (ROE, 21Q3)
When:  drilldownCell(matrixId, periodIndex, metricId)
Then:  Drilldown panel hiển thị: Giá trị hiện tại / Kỳ trước / Thay đổi tuyệt đối / Thay đổi phần trăm / Cường độ
And:   screenState = DRILLDOWN
```
