# TSX-002/b — Heatmap Variance Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                  |
| **Parent**        | [TSX-002/a](./a/SPEC.md)                                         |
| **Menu**          | (Tab "Phân Tích Biến Động" trên TSX-002/a ma trận)                |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |
| **Bounded Context** | TSX (Time Series) — Subdomain: Variance Analysis, Type: Core, Pattern: Domain Model |
| **Damodaran BC**  | BC-5 (Performance KPIs — Δ%) + BC-3 (Time Spine — period-over-period) |

---

## 1. Mục đích (1–2 câu)

Tab phân tích biến động trên ma trận chỉ tiêu — hiển thị Δ% so với kỳ trước với heatmap màu, cho phép điều chỉnh ngưỡng và drill-down từng ô.

## 2. User story

> Là **CFO**, tôi muốn **xem biến động Δ% của ROE qua các quý** với màu sắc rõ ràng, để **nhanh chóng phát hiện bất thường trong mô hình tài chính**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện                    | Đến tiếp         |
|-----------|-------------------------------|-------------------|
| TSX-002/a | Click tab "Phân tích Biến động" | TSX-002/b (tab)  |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: variance matrix tab (client-side heatmap overlay).

### 4.1 Pattern Decision

**Variance matrix tab** (threshold control + legend + variance grid + drill-down panel).
- Tab-level view: 2 controls (thresholdInput, colorSchemeSelector) + variance table (Metric × Period Δ%) + color legend + drill-down commands.
- Domain Model (domain §1): VarianceMatrix AR with varianceCells + colorCache 2D arrays; all computation client-side (domain §8 signatures take values[][] as input — no API call).
- **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (§6.1 là Rule Index với 20 BR) — §36A below is DERIVED from SPEC §5 fields + §8 actions + domain §3/§4/§5/§7 concepts, no invented concepts. Pending step-2 backfill §6.1 vào domain/design.md.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Threshold + color scheme + apply/refresh | thresholdInput, colorSchemeSelector, applyThresholdBtn, refreshColorsBtn |
| Z-WORK | BẢNG BIẾN ĐỘNG (Metric × Period Δ%) + color legend + drill-down panel | varianceTable, varianceMetricRow, variancePeriodCol, varianceCell, varianceColorCell, positiveCell, negativeCell, neutralCell, naCell, firstPeriodNACol, colorLegend, drillDownCell, drilldownPanel |
| Z-FB | Threshold recalc note + loading + error | thresholdRecalcNote, loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Ngưỡng biến động: [5% ▼]   Bảng màu: [Đỏ-Xanh ▼]   [Áp dụng] [Làm mới] ─┐
│ Chú giải: ■ >+5% ■ +2~5% ■ +1~2% ■ 0% ■ -1~-2% ■ -2~-5% ■ <-5% (intensity 1–5) │
├─ BẢNG BIẾN ĐỘNG: Hàng = Metric, Cột = Kỳ (Δ% so với kỳ trước) ─────────┐
│            │ 21Q2    │ 21Q3    │ 21Q4   │ …     │ 26Q2   │                        │
│ ROE        │ +3.2%   │ -1.1%   │ +5.8%  │       │ -2.3%  │ (gradient đỏ→xanh)  │
│ DSO        │ -2.1%   │ +0.5%   │ -4.2%  │       │ +8.1%  │                        │
│ (21Q1 cột đầu = N/A — không có kỳ trước, BR-TSX-002b-11)                          │
├─ [Xem chi tiết (click ô)] → Drill-down panel: Giá trị hiện tại / Kỳ trước /     │
│   Thay đổi tuyệt đối / Thay đổi phần trăm / Cường độ                              │
└────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (20 slots — DOMAIN_GAP derived)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | thresholdInput | INPUT | Z-CMD |
| 2 | colorSchemeSelector | SELECT | Z-CMD |
| 3 | applyThresholdBtn | COMMAND | Z-CMD |
| 4 | refreshColorsBtn | COMMAND | Z-CMD |
| 5 | varianceTable | TABLE | Z-WORK |
| 6 | varianceMetricRow | TABLE-ROW | Z-WORK |
| 7 | variancePeriodCol | TABLE-COL | Z-WORK |
| 8 | varianceCell | DISPLAY | Z-WORK |
| 9 | varianceColorCell | STATUS | Z-WORK |
| 10 | positiveCell | STATUS | Z-WORK |
| 11 | negativeCell | STATUS | Z-WORK |
| 12 | neutralCell | STATUS | Z-WORK |
| 13 | naCell | STATUS | Z-WORK |
| 14 | firstPeriodNACol | TABLE-COL | Z-WORK |
| 15 | colorLegend | DISPLAY | Z-WORK |
| 16 | drillDownCell | COMMAND | Z-WORK |
| 17 | drilldownPanel | DISPLAY | Z-WORK |
| 18 | thresholdRecalcNote | DISPLAY | Z-FB |
| 19 | loadingState | FEEDBACK | Z-FB |
| 20 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| thresholdInput | VarianceMatrix.thresholdPct | ↕ | ThresholdVO (default ±5% — BR-TSX-002b-02), symmetric ±ngưỡng (BR-TSX-002b-07) |
| colorSchemeSelector | VarianceMatrix.colorScheme | ↕ | "default" \| "red-green" \| "blue-orange" \| "monochrome" (BR-TSX-002b-03/08) |
| applyThresholdBtn | applyThreshold(matrixId, newThresholdPct) | → | ThresholdChanged event — ALGO-TSX-002b-004 |
| refreshColorsBtn | refreshColors(matrixId, colorScheme) | → | VarianceColorRefreshed event |
| varianceTable | VarianceMatrix.varianceCells | ← | loadVarianceMatrix — client-side from parent TSX-002/a values[][] — ALGO-TSX-002b-001 |
| varianceMetricRow | MetricRef[] | ← | metrics từ parent |
| variancePeriodCol | periods[] | ← | periods từ parent |
| varianceCell | VarianceVO.percentageChange | ← | (current/prior − 1) × 100 — BR-TSX-002b-01, round 2dp (BR-TSX-002b-14) |
| varianceColorCell | VarianceColorVO | ← | calculateVarianceColor — ALGO-TSX-002b-003 |
| positiveCell | VarianceVO.isPositive | ← | Δ% > 0 — green shade |
| negativeCell | VarianceVO.isNegative | ← | Δ% < 0 — red shade |
| neutralCell | VarianceVO.isZero | ← | Δ% = 0 — white/gray (BR-TSX-002b-05) |
| naCell | VarianceVO.isNull | ← | null/missing → "N/A" gray (BR-TSX-002b-04); ±Infinity khi prior=0 (BR-TSX-002b-17/18) |
| firstPeriodNACol | periodIdx = 0 | ← | kỳ đầu không có kỳ trước → N/A (BR-TSX-002b-11) |
| colorLegend | VarianceColorVO legend | ← | dynamic legend reflects current threshold (BR-TSX-002b-16); intensity = clamp(\|Δ%\|/\|threshold\| × 3, 1, 5) (BR-TSX-002b-19) |
| drillDownCell | drilldownCell(matrixId, periodIndex, metricId) | → | DrilldownTriggered event → VarianceBreakdown — BR-TSX-002b-09/20 |
| drilldownPanel | VarianceBreakdown | ← | currentValue/priorValue/absoluteChange/percentageChange/intensity |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Null variance | current hoặc prior missing | Cell "N/A" xám trung tính | BR-TSX-002b-04 |
| Zero change | Δ% = 0 | Trung tính trắng/xám bất kể ngưỡng | BR-TSX-002b-05 |
| Infinity variance | priorValue = 0, current ≠ 0 | ±Infinity → hiển thị "N/A" | BR-TSX-002b-17/18 |
| First period | Cột kỳ đầu tiên | Variance = N/A (không có kỳ trước) | BR-TSX-002b-11 |
| Threshold change | User đổi ngưỡng | Chỉ tính lại màu, KHÔNG tính lại variance | BR-TSX-002b-13 |
| No data | Không có dữ liệu biến động | "Không có dữ liệu biến động" | — |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX-002b-001 | Variance Matrix Load — build 2D varianceCells from upstream values | loadVarianceMatrix |
| ALGO-TSX-002b-002 | Variance Calculation — absolute + percentage + null/Inf handling | computeVariance |
| ALGO-TSX-002b-003 | Color Assignment — variance → color category + intensity | calculateVarianceColor |
| ALGO-TSX-002b-004 | Threshold Recalculation — recolor only, no recompute | applyThreshold |

> **ALGO index**: ALGO-TSX-002b-001..004 defined INLINE in domain §10 with full pseudocode. No domain/service/ directory for TSX-002/b — ALGO files pending step-5.

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `thresholdInput` | Ngưỡng biến động (%) | Input (Decimal %) | ✓ | ThresholdVO — default ±5% (BR-TSX-002b-02), symmetric (BR-TSX-002b-07), negative threshold −5% (BR-TSX-002b-15) |
| `colorSchemeSelector` | Bảng màu | Dropdown | | ColorScheme — "default" \| "red-green" \| "blue-orange" \| "monochrome" (BR-TSX-002b-03/08) |
| `varianceTable` | Bảng biến động | Table (read-only) | ✓ | VarianceMatrix.varianceCells[periodIdx][metricIdx] (BR-TSX-002b-12) |
| `drillDownCell` | Drill-down ô | Click | | drilldownCell → VarianceBreakdown (BR-TSX-002b-09) |

> Legacy codes kept as canonical (SPEC §5 codes match domain concepts): thresholdInput→thresholdInput (ThresholdVO), colorSchemeSelector→colorSchemeSelector, varianceTable→varianceTable, drillDownCell→drillDownCell.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Áp dụng** | Apply threshold → ThresholdChanged (recolor only, BR-TSX-002b-13) | CFO | applyThreshold (domain §8) |
| **Làm mới** | Refresh colors → VarianceColorRefreshed | CFO | refreshColors (domain §8) |
| **Xem chi tiết** (click ô) | Drill-down → DrilldownTriggered → VarianceBreakdown | Xem | drilldownCell (domain §8) |

Domain events (domain §2): VarianceLoaded, VarianceColorRefreshed, ThresholdChanged, DrilldownTriggered.

> **UC gap**: domain §8 TypeScript signatures have NO UC IDs (no usecase/ folder for TSX-002/b) — pending step-2 UC backfill.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

> **No direct API** — variance matrix computed CLIENT-SIDE from parent TSX-002/a `MatrixResponse` (periods + rows[].cells). Domain §8 signatures take `values: Decimal[][]` as input — không gọi server.

| Source | Data | Consumer |
|---|---|---|
| Parent TSX-002/a | MatrixResponse.periods + MatrixResponse.rows[].cells | loadVarianceMatrix (client) |

### 7.1 Domain functions (domain §8 — client-side)

```typescript
// Load variance matrix from upstream metric data
function loadVarianceMatrix(
    periods: string[],
    metrics: MetricRef[],
    values: Decimal[][]        // [metricIdx][periodIdx] — từ parent TSX-002/a
): VarianceMatrix;

// Apply threshold change and recalculate color assignments (colors only — BR-TSX-002b-13)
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

### 7.2 VOs (domain §4 — SPEC old naming VarianceCellVO/VarianceMatrixVO realigned)

```typescript
// VarianceVO (domain §4 — old SPEC called it VarianceCellVO)
interface VarianceVO {
    currentValue: Decimal;
    priorValue: Decimal;
    absoluteChange: Decimal;   // currentValue - priorValue
    percentageChange: Decimal;  // (currentValue / priorValue - 1) * 100 — BR-TSX-002b-01
    isPositive: boolean;
    isNegative: boolean;
    isZero: boolean;
    isNull: boolean;           // true if either value is null/missing — BR-TSX-002b-04
}

// VarianceColorVO
interface VarianceColorVO {
    hexColor: string;          // e.g. "#28a745" (green), "#dc3545" (red)
    colorCategory: "positive" | "negative" | "neutral" | "stale" | "na";
    intensity: number;         // 1-5: how strong the color should be — BR-TSX-002b-19
    thresholdHit: boolean;
}

// ThresholdVO
interface ThresholdVO {
    lowerBound: Decimal;      // Below this % = negative color (default -5%)
    upperBound: Decimal;      // Above this % = positive color (default +5%)
    middleRange: Decimal;      // Between lower and upper = neutral
    defaultLower: Decimal;    // Default = -5%
    defaultUpper: Decimal;    // Default = +5%
}

// ColorScheme (domain §5 VarianceMatrix.colorScheme)
type ColorScheme = "default" | "red-green" | "blue-orange" | "monochrome";

// VarianceMatrix AR (domain §5)
interface VarianceMatrixDTO {
    matrixId: string;          // UUID PK
    periods: string[];         // e.g. ["2024-Q1", "2024-Q2"]
    metrics: MetricRef[];      // [{id, label, category}]
    varianceCells: VarianceVO[][];  // [periodIdx][metricIdx]
    colorScheme: ColorScheme;
    thresholdPct: ThresholdVO;      // object — old SPEC had thresholdPct: Decimal (misaligned)
    colorCache: VarianceColorVO[][];
    loadedAt: string;
    status: "INITIAL" | "LOADING" | "LOADED" | "VARIANCE_FILTERED" | "DRILLDOWN" | "ERROR";
}
```

> Old SPEC §7 `VarianceCellVO`/`VarianceMatrixVO` realigned to domain §4/§5 naming (VarianceVO/VarianceMatrix AR); `thresholdPct` realigned from `Decimal` to `ThresholdVO` object per domain SoT; colorScheme values expanded from 2 (Đỏ-Xanh/Xanh Dương-Cam) to domain's 4 ("default"/"red-green"/"blue-orange"/"monochrome").

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| No data | Không có dữ liệu biến động | "Không có dữ liệu biến động" | — |
| Null cell | current/prior missing | Cell "N/A" xám | BR-TSX-002b-04 |
| Infinity | prior = 0, current ≠ 0 | Cell "N/A" (±Infinity) | BR-TSX-002b-17/18 |
| First period | Cột kỳ đầu | N/A (không có kỳ trước) | BR-TSX-002b-11 |
| Loading | Đang compute variance | "Đang tải..." | — |
| Error | Computation error | "Đã xảy ra lỗi" + retry | — |

## 9. State Machine (domain §7 — 6 states)

| State | Description |
|---|---|
| INITIAL | Tab opened, no matrix loaded |
| LOADING | Fetching metric data and computing variances |
| LOADED | Variance matrix ready; colors applied |
| VARIANCE_FILTERED | Threshold changed; colors recalculated |
| DRILLDOWN | User is viewing cell drilldown detail |
| ERROR | Data fetch failed or computation error |

```
INITIAL ──tab open──▶ LOADING ──success──▶ LOADED ──threshold change──▶ VARIANCE_FILTERED ──recolor done──▶ LOADED
 (VarianceLoaded)     (ALGO-TSX-002b-001/002)   (VarianceColorRefreshed)      (ThresholdChanged, BR-TSX-002b-13:
                                                                                       recolor only, no recompute)
                          LOADED ──cell click──▶ DRILLDOWN (DrilldownTriggered → VarianceBreakdown, BR-TSX-002b-09)
                          LOADED ──refresh──▶ LOADING (VarianceColorRefreshed)
                                         failure│
                                              ▼
                                            ERROR ──retry──▶ LOADING
```

## 10. §36A — Domain Traceability (DOMAIN_GAP — derived, 20 items)

> **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (domain §6.1 là Rule Index với 20 BR-TSX-002b-01..20). 20 screen items dưới đây DERIVED từ SPEC §5 field table + §6 actions + §4.4 slot sheet + domain §3/§4/§5/§7 concepts — không invent concept mới. **Pending step-2 backfill §6.1 Screen Item Traceability vào domain/design.md.**

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | thresholdInput | INPUT | Threshold VO — ngưỡng Δ% | VarianceMatrix.thresholdPct | applyThreshold | LOADED | Input → Apply | BC-5 |
| 2 | colorSchemeSelector | SELECT | ColorScheme — bảng màu | VarianceMatrix.colorScheme | refreshColors | LOADED | Change → recolor | — |
| 3 | applyThresholdBtn | COMMAND | Apply threshold | — | applyThreshold | LOADED | Click → VARIANCE_FILTERED | BC-5 |
| 4 | refreshColorsBtn | COMMAND | Refresh colors | — | refreshColors | LOADED | Click → recolor | — |
| 5 | varianceTable | TABLE | VarianceMatrix — bảng biến động | VarianceMatrix.varianceCells | loadVarianceMatrix | LOADED | — | BC-5 |
| 6 | varianceMetricRow | TABLE-ROW | MetricRef — dòng metric | VarianceMatrix.metrics | loadVarianceMatrix | LOADED | — | BC-5 |
| 7 | variancePeriodCol | TABLE-COL | Period — cột kỳ | VarianceMatrix.periods | loadVarianceMatrix | LOADED | — | BC-3 |
| 8 | varianceCell | DISPLAY | VarianceVO.percentageChange — Δ% | VarianceVO.percentageChange | computeVariance | LOADED | — | BC-5 |
| 9 | varianceColorCell | STATUS | VarianceColorVO — màu ô | VarianceMatrix.colorCache | calculateVarianceColor | LOADED | Color scale | BC-5 |
| 10 | positiveCell | STATUS | Δ% > 0 — xanh | VarianceVO.isPositive | computeVariance | LOADED | — | BC-5 |
| 11 | negativeCell | STATUS | Δ% < 0 — đỏ | VarianceVO.isNegative | computeVariance | LOADED | — | BC-5 |
| 12 | neutralCell | STATUS | Δ% = 0 — trung tính | VarianceVO.isZero | computeVariance | LOADED | — | BC-5 |
| 13 | naCell | STATUS | Null/Inf — N/A xám | VarianceVO.isNull | computeVariance | LOADED | — | BC-5 |
| 14 | firstPeriodNACol | TABLE-COL | Kỳ đầu — không có kỳ trước | periodIdx = 0 | loadVarianceMatrix | LOADED | — | BC-3 |
| 15 | colorLegend | DISPLAY | Chú giải — dynamic legend | VarianceColorVO | refreshColors | LOADED | — | BC-5 |
| 16 | drillDownCell | COMMAND | Drill-down ô | — | drilldownCell | LOADED | Click → DRILLDOWN | BC-5 |
| 17 | drilldownPanel | DISPLAY | VarianceBreakdown — chi tiết ô | VarianceBreakdown | drilldownCell | DRILLDOWN | — | BC-5 |
| 18 | thresholdRecalcNote | DISPLAY | Recolor-only note | — | applyThreshold | VARIANCE_FILTERED | — | — |
| 19 | loadingState | FEEDBACK | Variance computing | — | loadVarianceMatrix | LOADING | — | — |
| 20 | errorState | FEEDBACK | Error message | — | loadVarianceMatrix | ERROR | — + retry | — |

**Total: 20 screen items (derived). Target: ≥ 10. Status: PASS (DOMAIN_GAP — pending step-2 backfill).**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (TSX-002/a tab) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-WORK/Z-FB, 20 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 4 fields → ThresholdVO + ColorScheme + VarianceMatrix |
| 5 | §6 Actions mapped to domain functions | PASS | 3 actions → domain §8 (UC IDs pending step-2) |
| 6 | §7 API + DTOs defined | PASS | No direct API (client-side from parent); 6 domain functions + VarianceVO/VarianceColorVO/ThresholdVO/ColorScheme/VarianceMatrixDTO |
| 7 | §8 Empty/Error states | PASS | 6 states |
| 8 | §9 State machine | PASS | 6 states (domain §7) + ASCII |
| 9 | §36A traceability ≥10 items | PASS | 20 items (DOMAIN_GAP derived — domain has no §6.1) |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-5 ×5 + BC-3 ×2 + internal policy ×7 |
| 12 | §13 I18N keys match files | PASS | 15 actual keys side-by-side + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parent TSX-002/a + downstream ANL-001/HOM-001 verified (domain §6.2) |
| 14 | Pattern consistency | PASS | Domain Model per domain §1 |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | varianceCell #8 | BC-5 Performance KPIs | Percentage change per cell = (current/prior − 1) × 100 — BR-TSX-002b-01; KPI variance Δ% |
| 2 | varianceColorCell #9 + positiveCell #10 + negativeCell #11 | BC-5 Performance KPIs | Heatmap color from variance magnitude — red #dc3545 / green #28a745 (BR-TSX-002b-03), intensity 1–5 (BR-TSX-002b-06/19) |
| 3 | varianceTable #5 + varianceMetricRow #6 | BC-5 Performance KPIs | Variance matrix grid — metrics × periods (BR-TSX-002b-12) |
| 4 | drillDownCell #16 + drilldownPanel #17 | BC-5 Performance KPIs | VarianceBreakdown drill-down — absolute + percentage change per period (BR-TSX-002b-09), sourced from TSX-002/a (BR-TSX-002b-20) |
| 5 | colorLegend #15 | BC-5 Performance KPIs | Dynamic legend reflects current threshold (BR-TSX-002b-16) |
| 6 | variancePeriodCol #7 + firstPeriodNACol #14 | BC-3 Time Spine | Period-over-period comparison uses adjacent periods in periods array (BR-TSX-002b-10); first period N/A (BR-TSX-002b-11) |
| 7 | thresholdInput #1 + applyThresholdBtn #3 | Internal policy | Threshold default ±5% (BR-TSX-002b-02), symmetric (BR-TSX-002b-07), negative threshold (BR-TSX-002b-15), recolor-only on change (BR-TSX-002b-13) |
| 8 | colorSchemeSelector #2 + refreshColorsBtn #4 | Internal policy | Color scheme configurable (BR-TSX-002b-08): default/red-green/blue-orange/monochrome |
| 9 | neutralCell #12 | Internal policy | Zero change neutral regardless of threshold (BR-TSX-002b-05) |
| 10 | naCell #13 | Internal policy | Null → N/A gray (BR-TSX-002b-04); ±Infinity when prior=0 → N/A (BR-TSX-002b-17/18) |
| 11 | thresholdRecalcNote #18 | Internal policy | Threshold change recalculates only color assignments, not variance values (BR-TSX-002b-13) |
| 12 | — (format row) | Internal policy | Variance percentages rounded to 2 decimal places for display (BR-TSX-002b-14) |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (15 keys per file)

| Key | vi | en |
|---|---|---|
| TSX002B_1 | Phân tích Biến động | Variance Analysis |
| TSX002B_2 | Ngưỡng biến động | Variance Threshold |
| TSX002B_3 | Bảng màu | Color Scheme |
| TSX002B_4 | Bảng biến động | Variance Table |
| TSX002B_5 | Drill-down ô | Cell Drill-down |
| TSX002B_6 | Làm mới | Refresh |
| TSX002B_7 | Áp dụng | Apply |
| TSX002B_8 | Xem chi tiết | View Detail |
| TSX002B_9 | Tùy chỉnh ngưỡng | Customize Threshold |
| TSX002B_10 | Không có dữ liệu biến động | No variance data |
| TSX002B_11 | Đang tải... | Loading... |
| TSX002B_12 | Đã xảy ra lỗi | An error occurred |
| TSX002B_13 | So với kỳ trước | vs. Previous Period |
| TSX002B_14 | Tăng | Increase |
| TSX002B_15 | Giảm | Decrease |

**vi/en key parity: OK** (both files 15 keys, identical structure, properly translated both directions).

**Defects flagged (pending step-5 correction):**
1. **Dev-shorthand keys** `TSX002B_1..15` violate §36D "no dev shorthand" — domain §6.3 defines canonical namespace `tsx_002b_*` (22 keys).
2. Domain §6.3 scheme (22 keys, tsx_002b_* namespace) vs actual files (15 keys, TSX002B_* dev-shorthand) — naming scheme + count mismatch (22 vs 15); concept coverage gaps vs domain §6.3: variance, absolute_change, percentage_change, positive, negative, neutral, na, scheme_monochrome, current_value, prior_value, period, metric, legend, intensity, no_data (actual covers header/threshold/color_scheme/table/drilldown/refresh/apply/view-detail/customize-threshold/loading/error/previous-period/increase/decrease).
3. Missing keys for §36A items: #9 varianceColorCell legend labels (7 threshold bands), #12 neutralCell "Trung lập", #13 naCell "N/A", #14 firstPeriodNACol, #17 drilldownPanel field labels (current_value/prior_value/absolute_change/percentage_change/intensity), color scheme labels (monochrome missing — Đơn sắc).

**Planned keys (15, design SoT aligned to domain §6.3 tsx_002b_* scheme for step-5):** tsx_002b_variance, tsx_002b_absolute_change, tsx_002b_percentage_change, tsx_002b_positive, tsx_002b_negative, tsx_002b_neutral, tsx_002b_na, tsx_002b_scheme_monochrome, tsx_002b_current_value, tsx_002b_prior_value, tsx_002b_period, tsx_002b_metric, tsx_002b_legend, tsx_002b_intensity, tsx_002b_no_data.

**§13 total: 15 actual keys + 15 planned = 30 keys (canonical namespace: tsx_002b_*).**

## 14. Liên kết

- **Parent tab**: [TSX-002/a Ma trận chỉ tiêu × kỳ](./a/SPEC.md) — provides metric grid data, period list, current values (domain §6.2 upstream; BR-TSX-002b-20 drilldown data sourced from TSX-002/a)
- **Domain**: [./domain/design.md](./domain/design.md) — BC TSX (Time Series), Subdomain Variance Analysis
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Downstream** (domain §6.2): [ANL-001 Portfolio Analytics](../ANL/001/a/SPEC.md) + [HOM-001 CFO Dashboard](../HOM/001/a/SPEC.md) — both consume variance matrix data for KPI highlights
- **Entity note**: no entity/ folder for TSX-002/b — VarianceMatrix AR + VarianceVO/VarianceColorVO/ThresholdVO defined in domain §4/§5 (pending step-5 entity extraction if needed)
- **ALGO index note**: ALGO-TSX-002b-001..004 defined INLINE in domain §10 with full pseudocode (Variance Matrix Load / Variance Calculation / Color Assignment / Threshold Recalculation); no domain/service/ directory — ALGO files pending step-5
- **UC gap note**: domain §8 TypeScript signatures (loadVarianceMatrix / applyThreshold / refreshColors / drilldownCell / calculateVarianceColor / computeVariance) have NO UC IDs; no usecase/ folder — pending step-2 UC backfill
- **DOMAIN_GAP note**: domain has NO §6.1 Screen Item Traceability (§6.1 = 20-BR Rule Index) — §36A above is derived from SPEC fields/actions + domain concepts; pending step-2 backfill
- **Client-side note**: no direct API — all computation client-side from parent TSX-002/a MatrixResponse (domain §8 signatures take values[][] as input)
