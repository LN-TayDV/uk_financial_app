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
