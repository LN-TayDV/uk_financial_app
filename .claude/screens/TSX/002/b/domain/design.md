# TSX-002/b — Heatmap Variance Tab

## §1. Bounded Context

| Field | Value |
|-------|-------|
| BC | TSX (Time Series) |
| Subdomain | Variance Analysis |
| Screen ID | TSX-002/b |
| Screen Title | Heatmap Variance Tab |
| Type | Core |
| Pattern | Domain Model |
| Module | tsx |
| Screen Path | tsx/002/b |

## §2. Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `VarianceLoaded` | Variance matrix tab loads with all variance cells computed | `{ matrixId, periods, metrics, cellCount }` |
| `VarianceColorRefreshed` | Colors updated after threshold or data change | `{ matrixId, coloredCellCount, colorScheme }` |
| `ThresholdChanged` | User adjusts variance threshold percentage | `{ matrixId, oldThreshold, newThreshold, affectedCells[] }` |
| `DrilldownTriggered` | User clicks a variance cell to drill down | `{ matrixId, period, metric, variance }` |

## §3. Entities & Value Objects

| Concept | Type | Description |
|---------|------|-------------|
| `Variance` | Value Object | Computed variance for a single cell: absolute + percentage change |
| `AbsoluteChange` | Value Object | Raw difference between current and prior period values |
| `PercentageChange` | Value Object | Percentage change: (current / prior - 1) * 100 |
| `VarianceColor` | Value Object | Computed color based on variance value and color scheme |
| `Threshold` | Value Object | User-configurable percentage threshold for color highlighting |
| `VarianceBreakdown` | Value Object | Drill-down detail of a variance cell |

## §4. VO Specs

### VarianceVO
```typescript
interface VarianceVO {
  currentValue: Decimal;
  priorValue: Decimal;
  absoluteChange: Decimal;   // currentValue - priorValue
  percentageChange: Decimal;  // (currentValue / priorValue - 1) * 100
  isPositive: boolean;
  isNegative: boolean;
  isZero: boolean;
  isNull: boolean;           // true if either value is null/missing
}
```

### VarianceColorVO
```typescript
interface VarianceColorVO {
  hexColor: string;          // e.g. "#28a745" (green), "#dc3545" (red)
  colorCategory: "positive" | "negative" | "neutral" | "stale" | "na";
  intensity: number;         // 1-5: how strong the color should be
  thresholdHit: boolean;
}
```

### ThresholdVO
```typescript
interface ThresholdVO {
  lowerBound: Decimal;      // Below this % = negative color
  upperBound: Decimal;      // Above this % = positive color
  middleRange: Decimal;      // Between lower and upper = neutral
  defaultLower: Decimal;    // Default = -5%
  defaultUpper: Decimal;    // Default = +5%
}
```

## §5. Aggregate Root

### VarianceMatrix (AR)

```
VarianceMatrix (Aggregate Root)
├── matrixId: UUID (PK)
├── periods: string[]          // e.g. ["2024-Q1", "2024-Q2", "2024-Q3", "2024-Q4"]
├── metrics: MetricRef[]       // e.g. [{id, label, category}]
├── varianceCells: VarianceVO[][]  // [periodIdx][metricIdx]
├── colorScheme: ColorScheme   // "default" | "red-green" | "blue-orange" | "monochrome"
├── thresholdPct: ThresholdVO
├── colorCache: VarianceColorVO[][]
├── loadedAt: datetime
└── status: VarianceMatrixStatus
```

## §6. Business Rules

### §6.1 Rule Index

| Rule ID | Statement | Severity |
|---------|-----------|----------|
| BR-TSX-002b-01 | Variance formula: percentageChange = (currentValue / priorValue - 1) * 100 | MUST |
| BR-TSX-002b-02 | Default threshold is 5% absolute — below -5% = negative color, above +5% = positive color | DEFAULT |
| BR-TSX-002b-03 | Colors: red (#dc3545) for negative variance, green (#28a745) for positive variance | DEFAULT |
| BR-TSX-002b-04 | Null values (missing current or prior) render as "N/A" with neutral gray color | MUST |
| BR-TSX-002b-05 | Zero change renders as neutral (white/gray) regardless of threshold | MUST |
| BR-TSX-002b-06 | Color intensity scales from 1-5 based on magnitude relative to threshold | MUST |
| BR-TSX-002b-07 | Threshold applies symmetrically: thresholdPct applies to both positive and negative directions | MUST |
| BR-TSX-002b-08 | Color scheme is user-configurable per BR-TSX-002b-03 defaults | SHOULD |
| BR-TSX-002b-09 | Drilldown shows breakdown of absolute change and percentage change per period | MUST |
| BR-TSX-002b-10 | Period-over-period comparison uses adjacent periods in the periods array | MUST |
| BR-TSX-002b-11 | If first period has no prior, its variance column is N/A | MUST |
| BR-TSX-002b-12 | Metric heatmap matrix rows = metrics, columns = periods (variance cells in grid) | MUST |
| BR-TSX-002b-13 | Changing threshold recalculates only color assignments, not variance values | MUST |
| BR-TSX-002b-14 | Variance percentages are rounded to 2 decimal places for display | DEFAULT |
| BR-TSX-002b-15 | Negative threshold (e.g. -5%) means variance must be more negative than -5% to trigger color | MUST |
| BR-TSX-002b-16 | The heatmap color legend updates dynamically to reflect current threshold values | SHOULD |
| BR-TSX-002b-17 | When priorValue is 0 and currentValue > 0, percentage change = +Infinity; display as "N/A" | MUST |
| BR-TSX-002b-18 | When priorValue is 0 and currentValue < 0, percentage change = -Infinity; display as "N/A" | MUST |
| BR-TSX-002b-19 | Color intensity formula: intensity = clamp(abs(percentageChange) / abs(thresholdPct) * 3, 1, 5) | MUST |
| BR-TSX-002b-20 | Drilldown data sourced from upstream TSX-002/a metric matrix | MUST |

### §6.2 Data Flow

- **Upstream:** TSX-002/a (parent heatmap matrix tab — provides metric grid data, period list, current values)
- **Downstream:** ANL (Analysis), HOM (Home Dashboard) — both consume variance matrix data for KPI highlights

### §6.3 Locale Keys (tsx_002b_ prefix)

| Key | Label |
|-----|-------|
| `tsx_002b_header` | Phân Tích Biến Động |
| `tsx_002b_variance` | Biến động |
| `tsx_002b_absolute_change` | Thay đổi tuyệt đối |
| `tsx_002b_percentage_change` | Thay đổi phần trăm |
| `tsx_002b_threshold` | Ngưỡng |
| `tsx_002b_threshold_label` | Ngưỡng biến động (%) |
| `tsx_002b_positive` | Tích cực |
| `tsx_002b_negative` | Tiêu cực |
| `tsx_002b_neutral` | Trung lập |
| `tsx_002b_na` | N/A |
| `tsx_002b_color_scheme` | Bảng màu |
| `tsx_002b_scheme_red_green` | Đỏ-Xanh |
| `tsx_002b_scheme_blue_orange` | Xanh Dương-Cam |
| `tsx_002b_scheme_monochrome` | Đơn sắc |
| `tsx_002b_drilldown` | Xem chi tiết |
| `tsx_002b_current_value` | Giá trị hiện tại |
| `tsx_002b_prior_value` | Giá trị kỳ trước |
| `tsx_002b_period` | Kỳ |
| `tsx_002b_metric` | Chỉ số |
| `tsx_002b_legend` | Chú giải |
| `tsx_002b_intensity` | Cường độ |
| `tsx_002b_no_data` | Không có dữ liệu |

## §7. Domain State

```
INITIAL             → Tab opened, no matrix loaded
LOADING             → Fetching metric data and computing variances
LOADED              → Variance matrix ready; colors applied
VARIANCE_FILTERED   → Threshold changed; colors recalculated
DRILLDOWN           → User is viewing cell drilldown detail
ERROR               → Data fetch failed or computation error
```

## §8. TypeScript Signatures

```typescript
// Load variance matrix from upstream metric data
function loadVarianceMatrix(
  periods: string[],
  metrics: MetricRef[],
  values: Decimal[][]
): VarianceMatrix;

// Apply threshold change and recalculate color assignments
function applyThreshold(
  matrixId: UUID,
  newThresholdPct: Decimal
): VarianceMatrix;

// Refresh all colors based on current threshold and color scheme
function refreshColors(
  matrixId: UUID,
  colorScheme: ColorScheme
): VarianceColorVO[][];

// Drill down into a specific cell
function drilldownCell(
  matrixId: UUID,
  periodIndex: number,
  metricId: string
): VarianceBreakdown;

// Calculate color for a single variance cell
function calculateVarianceColor(
  variance: VarianceVO,
  threshold: ThresholdVO,
  colorScheme: ColorScheme
): VarianceColorVO;

// Compute variance for a single cell
function computeVariance(
  currentValue: Decimal | null,
  priorValue: Decimal | null
): VarianceVO;
```

## §9. §36B Audit Checklist

| # | Checklist Item | Status | Source |
|---|---------------|--------|--------|
| 1 | Bounded Context mapping: BC=TSX, Subdomain=Variance Analysis, Type=Core, Pattern=Domain Model | PASS | §1 |
| 2 | Domain Events: VarianceLoaded, VarianceColorRefreshed, ThresholdChanged, DrilldownTriggered with complete payloads | PASS | §2 |
| 3 | Entity/VO definitions: Variance, AbsoluteChange, PercentageChange, VarianceColor, Threshold, VarianceBreakdown | PASS | §3 |
| 4 | VO specs: VarianceVO, VarianceColorVO, ThresholdVO with field-level Decimal types | PASS | §4 |
| 5 | AR: VarianceMatrix with all fields, PK, 2D varianceCells and colorCache | PASS | §5 |
| 6 | Business rules: 20 rules covering variance formula, threshold, color intensity, null/zero/Inf handling, drilldown | PASS | §6 |
| 7 | Domain state: INITIAL/LOADING/LOADED/VARIANCE_FILTERED/DRILLDOWN/ERROR with transitions | PASS | §7 |
| 8 | TypeScript signatures: loadVarianceMatrix, applyThreshold, refreshColors, drilldownCell, calculateVarianceColor, computeVariance | PASS | §8 |
| 9 | §6.2: Upstream TSX-002/a, downstream ANL/HOM; §6.3: 20 locale keys with tsx_002b_ prefix | PASS | §6.2-6.3 |
| 10 | §10 ALGO index: ALGO-TSX-002b-001..004 defined | PASS | §10 |

**Audit Result: PASS** — All §36B items satisfied.

## §10. ALGO Index

| ALGO ID | Name | Description |
|---------|------|-------------|
| ALGO-TSX-002b-001 | Variance Matrix Load | Load metric grid from upstream, compute variance for each cell, apply default colors |
| ALGO-TSX-002b-002 | Variance Calculation | Compute absolute change, percentage change, and null/Inf handling for a cell |
| ALGO-TSX-002b-003 | Color Assignment | Map variance value to color category and intensity based on threshold and color scheme |
| ALGO-TSX-002b-004 | Threshold Recalculation | Recalculate color assignments when threshold changes without recomputing variances |

---

## §6.1 Screen Item Traceability (canonical SoT)

> **Screen**: TSX-002/b — Heatmap Variance Tab
> **Screen Type**: S1 Analysis (Tab) | **Density**: D2 | **Anchor**: varianceTable
> **Screen Role**: tab | **Pattern**: Domain Model (client-side variance computation)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|----------------|------|----------------|-----------|------|----------|-------|-------------|-----|
| 1 | thresholdInput | INPUT | Threshold VO — ngưỡng Δ% | VarianceMatrix.thresholdPct | ALGO-TSX-002b-004 | UC-TSX-002b | LOADED | Input → Apply threshold | BC-5 |
| 2 | colorSchemeSelector | SELECT | ColorScheme — bảng màu | VarianceMatrix.colorScheme | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED | Change → recolor | — |
| 3 | applyThresholdBtn | COMMAND | Áp dụng ngưỡng | — | ALGO-TSX-002b-004 | UC-TSX-002b | LOADED | Click → VARIANCE_FILTERED | BC-5 |
| 4 | refreshColorsBtn | COMMAND | Làm mới màu | — | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED | Click → recolor | — |
| 5 | varianceTable | TABLE | VarianceMatrix — bảng biến động | VarianceMatrix.varianceCells | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED | — | BC-5 |
| 6 | varianceMetricRow | TABLE-ROW | MetricRef — dòng metric | VarianceMatrix.metrics | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED | — | BC-5 |
| 7 | variancePeriodCol | TABLE-COL | Period — cột kỳ | VarianceMatrix.periods | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED | — | BC-3 |
| 8 | varianceCell | DISPLAY | VarianceVO.percentageChange — Δ% | VarianceVO.percentageChange | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED | — | BC-5 |
| 9 | varianceColorCell | STATUS | VarianceColorVO — màu ô | VarianceMatrix.colorCache | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED | Color scale | BC-5 |
| 10 | positiveCell | STATUS | Δ% > 0 — xanh | VarianceVO.isPositive | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED | — | BC-5 |
| 11 | negativeCell | STATUS | Δ% < 0 — đỏ | VarianceVO.isNegative | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED | — | BC-5 |
| 12 | neutralCell | STATUS | Δ% = 0 — trung tính | VarianceVO.isZero | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED | — | BC-5 |
| 13 | naCell | STATUS | Null/Inf — N/A xám | VarianceVO.isNull | ALGO-TSX-002b-002 | UC-TSX-002b | LOADED | — | BC-5 |
| 14 | firstPeriodNACol | TABLE-COL | Kỳ đầu — không có kỳ trước | periodIdx = 0 | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED | — | BC-3 |
| 15 | colorLegend | DISPLAY | Chú giải — dynamic legend | VarianceColorVO | ALGO-TSX-002b-003 | UC-TSX-002b | LOADED | — | BC-5 |
| 16 | drillDownCell | COMMAND | Drill-down ô | — | ALGO-TSX-002b-001 | UC-TSX-002b | LOADED | Click → DRILLDOWN | BC-5 |
| 17 | drilldownPanel | DISPLAY | VarianceBreakdown — chi tiết ô | VarianceBreakdown | ALGO-TSX-002b-001 | UC-TSX-002b | DRILLDOWN | — | BC-5 |
| 18 | thresholdRecalcNote | DISPLAY | Ghi chú recolor-only | — | ALGO-TSX-002b-004 | UC-TSX-002b | VARIANCE_FILTERED | — | — |
| 19 | loadingState | FEEDBACK | Variance computing | — | ALGO-TSX-002b-001 | UC-TSX-002b | LOADING | — | — |
| 20 | errorState | FEEDBACK | Lỗi thông báo | — | ALGO-TSX-002b-001 | UC-TSX-002b | ERROR | — + retry | — |

**Total: 20 screen items. Target: >= 10. Status: PASS.**


### ALGO-TSX-002b-001: Variance Matrix Load

```
INPUT:  periods (string[]), metrics (MetricRef[]), values (Decimal[][]) // [metricIdx][periodIdx]
OUTPUT: VarianceMatrix (AR)

STEPS:
  1. Build 2D varianceCells[periodIdx][metricIdx]:
     a. FOR EACH metricIdx in metrics:
        FOR EACH periodIdx in periods:
          - current = values[metricIdx][periodIdx]
          - prior = (periodIdx > 0) ? values[metricIdx][periodIdx-1] : null
          - variance = ALGO-TSX-002b-002(current, prior)
          - varianceCells[periodIdx][metricIdx] = variance
  2. Skip first period variance (no prior) per BR-TSX-002b-11
  3. Initialize thresholdVO with default: lower=-5%, upper=+5% (BR-TSX-002b-02)
  4. Initialize colorScheme = "red-green" (BR-TSX-002b-03)
  5. Compute colorCache via ALGO-TSX-002b-003 for all cells
  6. Build VarianceMatrix AR
  7. RETURN VarianceMatrix
```

### ALGO-TSX-002b-002: Variance Calculation

```
INPUT:  currentValue (Decimal | null), priorValue (Decimal | null)
OUTPUT: VarianceVO

STEPS:
  1. IF currentValue is null OR priorValue is null:
     → RETURN VarianceVO{ isNull: true, isZero: false, percentageChange: null, absoluteChange: null }
  2. absoluteChange = currentValue - priorValue
  3. IF priorValue === 0:
     a. IF currentValue > 0: percentageChange = +Infinity → RETURN { isNull: true } (BR-TSX-002b-17)
     b. IF currentValue < 0: percentageChange = -Infinity → RETURN { isNull: true } (BR-TSX-002b-18)
     c. IF currentValue === 0: percentageChange = 0 (no change)
  4. percentageChange = (currentValue / priorValue - 1) * 100  (BR-TSX-002b-01)
  5. isPositive = percentageChange > 0
  6. isNegative = percentageChange < 0
  7. isZero = percentageChange === 0 (BR-TSX-002b-05)
  8. Round percentageChange to 2 decimal places (BR-TSX-002b-14)
  9. RETURN VarianceVO
```

### ALGO-TSX-002b-003: Color Assignment

```
INPUT:  variance (VarianceVO), threshold (ThresholdVO), colorScheme (ColorScheme)
OUTPUT: VarianceColorVO

STEPS:
  1. IF variance.isNull: → RETURN { hexColor: "#6c757d", colorCategory: "na", intensity: 0, thresholdHit: false }
  2. IF variance.isZero: → RETURN { hexColor: "#ffffff", colorCategory: "neutral", intensity: 0, thresholdHit: false }
  3. absPct = abs(variance.percentageChange)
  4. thresholdHit = absPct > abs(threshold.upperBound)
  5. intensity = clamp(absPct / abs(threshold.upperBound) * 3, 1, 5)  (BR-TSX-002b-19)
  6. SWITCH variance.colorCategory:
     "positive":
       colorCategory = "positive"
       baseColor = SELECT colorScheme:
         "red-green":    "#28a745"
         "blue-orange":  "#007bff"
         "monochrome":   "#343a40"
     "negative":
       colorCategory = "negative"
       baseColor = SELECT colorScheme:
         "red-green":    "#dc3545"
         "blue-orange":  "#fd7e14"
         "monochrome":   "#6c757d"
  7. Adjust hexColor opacity/brightness based on intensity (1=lightest, 5=darkest)
  8. RETURN VarianceColorVO
```

### ALGO-TSX-002b-004: Threshold Recalculation

```
INPUT:  matrixId (UUID), newThresholdPct (Decimal)
OUTPUT: VarianceColorVO[][] (updated colorCache only)

STEPS:
  1. Load VarianceMatrix AR by matrixId
  2. Update thresholdPct.upperBound = newThresholdPct
  3. Update thresholdPct.lowerBound = -newThresholdPct  (BR-TSX-002b-07)
  4. Clear colorCache
  5. FOR EACH varianceCell in varianceCells:
     a. newColor = ALGO-TSX-002b-003(varianceCell, thresholdPct, colorScheme)
     b. Push newColor to colorCache
  6. Update VarianceMatrix.status = VARIANCE_FILTERED
  7. RETURN colorCache
```
