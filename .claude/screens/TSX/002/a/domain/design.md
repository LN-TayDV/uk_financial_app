# TSX-002 — Domain Design

**Screen:** TSX-002 — Ma trận chỉ tiêu × kỳ (heatmap)
**Bounded Context:** Time Series Analytics (Core — Analysis Service)
**Damodaran Refs:** BC-5 (Performance KPIs), BC-4 (Liquidity Cycles)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `PresetPack` | Gói chỉ tiêu định sẵn: Sinh lời, Thanh khoản, WC, Đòn bẩy, Distress, Dòng tiền |
| `MetricRows[]` | Danh sách metric hiển thị trên bảng (từ pack hoặc tùy chỉnh) |
| `HeatmapDelta` | Overlay màu nhiệt trên ô Δ% (xanh=↑, đỏ=↓) |
| `CellValue` | Giá trị ô bảng; `—` nếu kỳ gap |
| `MatrixExport` | Export full matrix ra Excel |

## Use Cases

### UC-TSX-020: View Metric Matrix
**Actor:** CFO, GD
**Trigger:** Open TS-02 from menu or link from TS-01
**Postconditions:** Bảng metric × kỳ (12–60 cột) hiển thị

#### Flow
1. Load preset pack từ SET-TS-01 (default: Sinh lời)
2. `GET /analytics/matrix?metrics=pack:SinhLoi&from=&to=`
3. Render bảng: hàng=metrics, cột=kỳ (scroll ngang)
4. Optional: toggle HeatmapDelta → overlay màu Δ%

### UC-TSX-021: Switch Preset Pack
**Trigger:** Change pack dropdown
**Flow:** Load metrics cho pack mới → re-render rows

### UC-TSX-022: Toggle Heatmap Overlay
**Trigger:** Toggle "Heatmap Δ%"
**Flow:** Add/remove heatmap layer trên ô Δ% (không thay đổi giá trị số)

### UC-TSX-023: Open Single Metric in Chart
**Trigger:** Click row metric
**Flow:** Navigate to TS-01 với metric đó prefill

## Key Calculations / Business Rules

| Rule | Formula | BC |
|------|---------|-----|
| Δ% per cell | `(current − prev) / |prev| × 100` | BC-5 |
| Heatmap color | Δ% > 0 → green shade; Δ% < 0 → red shade; intensity ∝ |Δ%| | — |
| CCC/DIO N/A | Nếu inventory = 0 → DIO = `—` | BC-4 |
| Max columns | 60 cột (TSX-102 horizon max) | BC-3 |

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `PackLoaded` | Load preset pack | — |
| `HeatmapToggled` | Toggle heatmap | — |

## API Contract

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/analytics/matrix` | `MatrixQuery` (pack:) → `MatrixResponse` |
| GET | `/settings/ts/packs` | `PresetPackDTO[]` |

---

## §6.1 Screen Item Traceability

> **Screen**: TSX-002/a — Metric x Period Heatmap Matrix
> **Screen Type**: S1 Analysis | **Density**: D1 | **Anchor**: heatmapMatrix
> **Screen Role**: main | **Pattern**: PATTERN-007 (List Table + Action Bar)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | heatmapTitle | DISPLAY | Page title - Ma tran chi tieu x ky | — | — | Static | — | BC-5 |
| 2 | presetPackSelector | COMMAND | PresetPackVO — goi chi tieu | MatrixQuery.pack | UC-TSX-002 | LOADED | Click → re-fetch | BC-5 |
| 3 | grainSelector | COMMAND | Grain enum (M/Q/Y) | MatrixQuery.grain | UC-TSX-001 | LOADED | Click → re-fetch | BC-3 |
| 4 | periodRangeSelector | COMMAND | From/To period | MatrixQuery.from, MatrixQuery.to | UC-TSX-001 | LOADED | Change → re-fetch | BC-3 |
| 5 | heatmapTable | TABLE | MetricRow[] — ma tran heatmap | MatrixResponse.rows | UC-TSX-001 | LOADED | — | BC-5 |
| 6 | heatmapMetricRow | TABLE-ROW | MetricRow — dong chi tieu | MetricRow.metricId | UC-TSX-001 | LOADED | — | BC-5 |
| 7 | heatmapMetricLabel | DISPLAY | MetricRow.metricName — ten chi tieu | MetricRow.metricName | UC-TSX-001 | LOADED | — | BC-5 |
| 8 | heatmapPeriodCol | TABLE-COL | PeriodId — cot ky | MatrixResponse.periods | UC-TSX-001 | LOADED | — | BC-3 |
| 9 | heatmapCell | DISPLAY | MetricRow.values[] — gia tri heatmap | MetricRow.values | UC-TSX-001 | LOADED | Color scale | BC-5 |
| 10 | heatmapColorPositive | STATUS | Cell value positive — gradient xanh | MetricRow.values > 0 | UC-TSX-001 | LOADED | — | BC-5 |
| 11 | heatmapColorNegative | STATUS | Cell value negative — gradient do | MetricRow.values < 0 | UC-TSX-001 | LOADED | — | BC-5 |
| 12 | heatmapColorNeutral | STATUS | Cell value zero/null | MetricRow.values = 0 | UC-TSX-001 | LOADED | — | BC-5 |
| 13 | heatmapGradientScale | DISPLAY | Color legend — thang mau | — | UC-TSX-001 | LOADED | — | BC-5 |
| 14 | heatmapToggle | COMMAND | Toggle heatmap mode | — | UC-TSX-002 | LOADED | Toggle → toggle | BC-5 |
| 15 | drillDownRow | COMMAND | Drill into metric row | MetricRow.metricId | UC-TSX-001 | LOADED | Click → TSX-001 | BC-5 |
| 16 | certifiedBadge | BADGE | Period certified indicator | MatrixResponse.certified | UC-TSX-001 | LOADED | — | BC-3 |
| 17 | exportBtn | COMMAND | Export matrix to XLSX | — | UC-TSX-003 | LOADED | Click → export | — |
| 18 | loadingState | FEEDBACK | Matrix loading | — | UC-TSX-001 | LOADING | — | — |
| 19 | errorState | FEEDBACK | Error message | — | UC-TSX-001 | ERROR | — + retry | — |

**Total: 19 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept        | Source Entity       | DTO                 | Screen Item(s)   |
|--------------------|-------------------|---------------------|------------------|
| Period spine         | DAT.Period         | MatrixQuery.from/to   | #4              |
| Preset metric packs  | SET-TS-01         | PresetPackDTO[]      | #2              |
| Heatmap matrix       | MatrixResponse     | MatrixResponse.rows   | #5-#13         |
| Metric labels        | MetricRow          | MetricRow.metricName  | #7              |
| Color scale          | MetricRow.values   | —                   | #10-#13        |
| Grain selector       | MatrixQuery        | MatrixQuery.grain    | #3              |

---

## §6.3 I18N Key Coverage

| Key                           | Screen Item           | Status |
|------------------------------|---------------------|--------|
| `TSX.heatmap.title`            | heatmapTitle        | OK     |
| `TSX.heatmap.pack`           | presetPackSelector  | OK     |
| `TSX.heatmap.grain`          | grainSelector       | OK     |
| `TSX.heatmap.periodRange`    | periodRangeSelector | OK     |
| `TSX.heatmap.export`         | exportBtn          | OK     |

---

## §10 Service Algorithm Index

| ALGO-ID        | Service Method        | Input       | Output          | File |
|---------------|--------------------|-------------|-----------------|------|
| ALGO-TSX002-001 | getMatrix           | MatrixQuery   | MatrixResponse   | domain/service/ALGO-TSX002-001_get-matrix.md |
| ALGO-TSX002-002 | getPresetPacks      | —            | PresetPackDTO[] | domain/service/ALGO-TSX002-002_get-preset-packs.md |
