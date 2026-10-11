# TSX-002 — Ma trận chỉ tiêu × kỳ (heatmap)

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Main                                                                 |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                      |
| **Parent hub**    | HOM-001 (Trung tâm Ra quyết định — menu Phân tích đa kỳ)             |
| **Menu**          | Phân tích đa kỳ → Ma trận chỉ tiêu                                   |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |
| **Screen Type**   | S1 Analysis                                                          |
| **Pattern**       | PATTERN-007 (List Table + Action Bar)                                |
| **Density**       | D1 · **Anchor**: heatmapMatrix                                       |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service)                    |
| **Damodaran BC**  | BC-5 (Performance KPIs) + BC-4 (Liquidity Cycles) + BC-3 (Time Spine) |

---

## 1. Mục đích (1–2 câu)

Bảng financial model: hàng = metric pack, cột = kỳ (12–60) — optional heatmap Δ% overlay.

## 2. User story

> Là **CFO**, tôi muốn **xem một lưới ROE, DSO, Z, OCF trên nhiều quý**, để **soát nhanh toàn bộ mô hình như spreadsheet**.

## 3. Điều kiện vào / Deep-link

| Từ               | Điều kiện      | Đến tiếp        |
|------------------|----------------|-----------------|
| TSX-001          | Chuyển ma trận | TSX-002 cùng dải  |
| TSX-101 preset   | Pack Sinh lời  | TSX-002 load hàng |
| Deep-link        | `?pack=sinh-loi&from=&to=` | Prefill |

> Legacy names mapped: "TS-01" → TSX-001; "SET-TS-01 preset" → TSX-101 (Bộ metric yêu thích & dải kỳ mặc định).

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: `PATTERN-007 (List Table + Action Bar)` per domain §6.1 header.

### 4.1 Pattern Decision

**PATTERN-007 — List Table + Action Bar** (metric × period matrix with action bar).
- S1 Analysis / D1 density / anchor heatmapMatrix (domain §6.1 header).
- Transaction Script: GET /analytics/matrix (pack-based) + GET /settings/ts/packs. Heatmap overlay is client-side rendering only (không thay đổi số gốc).
- Pattern matches domain §6.1 header — no mismatch.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Pack selector + grain + dải kỳ + heatmap toggle + export | presetPackSelector, grainSelector, periodRangeSelector, heatmapToggle, exportBtn |
| Z-WORK | BẢNG: Hàng metric × Cột kỳ (scroll ngang) + heatmap overlay + gradient legend | heatmapTable, heatmapMetricRow, heatmapMetricLabel, heatmapPeriodCol, heatmapCell, heatmapColorPositive, heatmapColorNegative, heatmapColorNeutral, heatmapGradientScale, drillDownRow, certifiedBadge |
| Z-FB | Loading / error feedback | loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Pack: [Sinh lời ▼]  Grain: [Quý]  Dải: [2021-Q1→2026-Q2]  ☑ Heatmap Δ%  [Xuất Excel] ─┐
├─ BẢNG: Hàng metric × Cột kỳ (scroll ngang, max 60 cột — TSX-102 horizon) ──────────┐
│            │ 21Q1 │ 21Q2 │ …        │ 26Q2 │ ✓CERT                              │
│ ROE        │ 15%  │ 16%  │            │ 18%  │ [gradient xanh/đỏ trên ô Δ%]     │
│ DSO        │ 42   │ 40   │            │ 38   │                                    │
│ CCC        │  —   │ 35   │            │ 30   │ (— nếu kỳ gap / DIO N/A thiếu inventory) │
├─ Legend: [đỏ = Δ% < 0] [vàng = 0–5%] [xanh = > 5%] (intensity ∝ \|Δ%\|) ────┤
└─ [Mở TS-01 chart (click row)] [Lưu preset → TSX-101] ───────────────────────────────┘
```

### 4.4 Slot Sheet (19 slots — matches domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | heatmapTitle | DISPLAY | Z-CMD |
| 2 | presetPackSelector | COMMAND | Z-CMD |
| 3 | grainSelector | COMMAND | Z-CMD |
| 4 | periodRangeSelector | COMMAND | Z-CMD |
| 5 | heatmapTable | TABLE | Z-WORK |
| 6 | heatmapMetricRow | TABLE-ROW | Z-WORK |
| 7 | heatmapMetricLabel | DISPLAY | Z-WORK |
| 8 | heatmapPeriodCol | TABLE-COL | Z-WORK |
| 9 | heatmapCell | DISPLAY | Z-WORK |
| 10 | heatmapColorPositive | STATUS | Z-WORK |
| 11 | heatmapColorNegative | STATUS | Z-WORK |
| 12 | heatmapColorNeutral | STATUS | Z-WORK |
| 13 | heatmapGradientScale | DISPLAY | Z-WORK |
| 14 | heatmapToggle | COMMAND | Z-CMD |
| 15 | drillDownRow | COMMAND | Z-WORK |
| 16 | certifiedBadge | BADGE | Z-WORK |
| 17 | exportBtn | COMMAND | Z-CMD |
| 18 | loadingState | FEEDBACK | Z-FB |
| 19 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| presetPackSelector | MatrixQuery.pack (presetPackId) | ↕ | PresetPackDTO[] GET /settings/ts/packs — TSX-101 — UC-TSX-021 |
| grainSelector | MatrixQuery.grain | ↕ | M/Q/Y — UC-TSX-020 |
| periodRangeSelector | MatrixQuery.fromPeriodId / toPeriodId | ↕ | Period spine (TSX-102) — UC-TSX-020 |
| heatmapToggle | MatrixQuery.showHeatmap | ↕ | Toggle → HeatmapToggled event — UC-TSX-022 |
| heatmapTable | MatrixResponse.rows | ← | GET /analytics/matrix?pack= — UC-TSX-020 |
| heatmapMetricRow | MatrixRow | ← | hàng metric |
| heatmapMetricLabel | MatrixRow.metricName | ← | e.g. "Tỷ suất lợi nhuận" |
| heatmapPeriodCol | MatrixResponse.periods | ← | PeriodInfo[] |
| heatmapCell | MatrixRow.cells[] | ← | giá trị từng kỳ — "—" nếu gap |
| heatmapColorPositive/Negative/Neutral | MatrixRow.deltaCells[] | ← | Δ% = (current − prev)/\|prev\| × 100 — BC-5 |
| heatmapGradientScale | HeatmapColor legend | ← | đỏ < 0 / vàng 0–5% / xanh > 5%, intensity ∝ \|Δ%\| |
| drillDownRow | MetricRow.metricId | → | Click row → TSX-001 prefill metric — UC-TSX-023 |
| certifiedBadge | MatrixResponse.certified | ← | GOV-001 KPI freeze |
| exportBtn | Client XLSX | → | MatrixExport — export full matrix |

### 4.6 Exceptions + ALGO Mapping

### 4.7 ALGO Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | heatmapCell #9 + heatmapColorPositive/Negative/Neutral #10-#12 | BC-5 Performance KPIs | Metric values + Δ% per cell = (current − prev)/\|prev\| × 100 — heatmap color from deltaCells |
| 2 | heatmapMetricLabel #7 + heatmapMetricRow #6 | BC-5 Performance KPIs | KPI rows from preset pack (ROE/DSO/Z/OCF…) |
| 3 | presetPackSelector #2 | BC-5 Performance KPIs + TSX-101 | Preset metric packs (Sinh lời/Thanh khoản/WC/Đòn bẩy/Distress/Dòng tiền) — PresetPackDTO[] |
| 4 | heatmapGradientScale #13 | BC-5 Performance KPIs | Color legend — đỏ < 0 / vàng 0–5% / xanh > 5%, intensity ∝ \|Δ%\| |
| 5 | heatmapToggle #14 | BC-5 Performance KPIs | Heatmap Δ% overlay — client-side render, không thay đổi số gốc (UC-TSX-022) |
| 6 | drillDownRow #15 | BC-5 Performance KPIs | Drill into single metric → TSX-001 chart (UC-TSX-023) |
| 7 | heatmapCell #9 (DIO/CCC) | BC-4 Liquidity Cycles | CCC/DIO = "—" khi inventory = 0 (liquidity cycle metrics need inventory input) |
| 8 | periodRangeSelector #4 + heatmapPeriodCol #8 | BC-4 Liquidity Cycles + BC-3 Time Spine | Period range trên liquidity cycle horizon (12–60 kỳ) |
| 9 | grainSelector #3 | BC-3 Time Spine | Grain resolution M/Q/Y trên time spine |
| 10 | certifiedBadge #16 | BC-3 Time Spine + GOV-001 | Period certified indicator — KPI freeze (GOV-001) |
| 11 | periodRangeSelector #4 | BC-3 Time Spine | Max 60 cột — TSX-102 horizon max (BC-3) |
| 12 | exportBtn #17 | Internal policy | MatrixExport — export full matrix ra Excel |
| 13 | heatmapTable #5 | Internal policy | Metric × period matrix — batch query (series_id batch) |
| 14 | heatmapTitle #1 + loadingState #18 + errorState #19 | Internal policy | Page chrome + feedback states |

### 4.7 ALGO Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | heatmapCell #9 + heatmapColorPositive/Negative/Neutral #10-#12 | BC-5 Performance KPIs | Metric values + Δ% per cell = (current − prev)/\|prev\| × 100 — heatmap color from deltaCells |
| 2 | heatmapMetricLabel #7 + heatmapMetricRow #6 | BC-5 Performance KPIs | KPI rows from preset pack (ROE/DSO/Z/OCF…) |
| 3 | presetPackSelector #2 | BC-5 Performance KPIs + TSX-101 | Preset metric packs (Sinh lời/Thanh khoản/WC/Đòn bẩy/Distress/Dòng tiền) — PresetPackDTO[] |
| 4 | heatmapGradientScale #13 | BC-5 Performance KPIs | Color legend — đỏ < 0 / vàng 0–5% / xanh > 5%, intensity ∝ \|Δ%\| |
| 5 | heatmapToggle #14 | BC-5 Performance KPIs | Heatmap Δ% overlay — client-side render, không thay đổi số gốc (UC-TSX-022) |
| 6 | drillDownRow #15 | BC-5 Performance KPIs | Drill into single metric → TSX-001 chart (UC-TSX-023) |
| 7 | heatmapCell #9 (DIO/CCC) | BC-4 Liquidity Cycles | CCC/DIO = "—" khi inventory = 0 (liquidity cycle metrics need inventory input) |
| 8 | periodRangeSelector #4 + heatmapPeriodCol #8 | BC-4 Liquidity Cycles + BC-3 Time Spine | Period range trên liquidity cycle horizon (12–60 kỳ) |
| 9 | grainSelector #3 | BC-3 Time Spine | Grain resolution M/Q/Y trên time spine |
| 10 | certifiedBadge #16 | BC-3 Time Spine + GOV-001 | Period certified indicator — KPI freeze (GOV-001) |
| 11 | periodRangeSelector #4 | BC-3 Time Spine | Max 60 cột — TSX-102 horizon max (BC-3) |
| 12 | exportBtn #17 | Internal policy | MatrixExport — export full matrix ra Excel |
| 13 | heatmapTable #5 | Internal policy | Metric × period matrix — batch query (series_id batch) |
| 14 | heatmapTitle #1 + loadingState #18 + errorState #19 | Internal policy | Page chrome + feedback states |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | TSX-002 | TSX-002 |
| screenName | TSX-002 — Ma trận chỉ tiêu × kỳ (heatmap) | TSX-002 |
| fields.PresetPack | Gói chỉ tiêu | Gói chỉ tiêu |
| fields.HeatmapDelta | Heatmap Δ% | Heatmap Δ% |
| fields.CellValue | Giá trị ô | Giá trị ô |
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
1. `en.json screenName` = "TSX-002" — untranslated (vi has full "TSX-002 — Ma trận chỉ tiêu × kỳ (heatmap)").
2. `en.json fields.*` values are **Vietnamese** (Gói chỉ tiêu, Heatmap Δ%, Giá trị ô) — 3 fields untranslated in en.json.
3. Legacy field keys `PresetPack`/`HeatmapDelta`/`CellValue` ≠ canonical §36A screen-item IDs (presetPackSelector/heatmapToggle/cellValue).
4. **Old SPEC §13 table (17 dev-shorthand keys TSX002A_1..17) did NOT match actual files** (21 keys, different structure) — actual files are SoT; old §13 table removed.
5. Missing keys for ~15 §36A items (grain labels M/Q/Y, period from/to labels, heatmap legend labels, certified badge, drill-down hint, 6 pack names, empty-pack error, retry) — 20 planned keys below.
6. 11/15 `messages.*` are dead boilerplate unused by this screen (save/cancel/delete/edit/add/refresh/search/filter/confirm/success/required/invalid — only loading/error/noData/export used).

**Planned keys (20, design SoT for step-5):** fields.grain (Độ mịn), fields.grainMonth (Tháng), fields.grainQuarter (Quý), fields.grainYear (Năm), fields.fromPeriod (Từ kỳ), fields.toPeriod (Đến kỳ), fields.heatmapLegend (Thang màu), fields.heatmapNegative (Δ% < 0 — giảm), fields.heatmapNeutral (Δ% 0–5% — ổn định), fields.heatmapPositive (Δ% > 5% — tăng mạnh), fields.certified (Đã chứng thực), fields.drillDownHint (Click row để mở chart TS-01), fields.packSinhLoi (Sinh lời), fields.packThanhKhoan (Thanh khoản), fields.packWC (Vốn lưu động), fields.packDeonBay (Đòn bẩy), fields.packDistress (Distress), fields.packDongTien (Dòng tiền), messages.noPackSelected (Chọn gói chỉ tiêu hoặc tùy chỉnh hàng.), messages.retry (Thử lại).

**§13 total: 21 actual keys + 20 planned = 41 keys.**

## 14. Liên kết

- **Parent hub**: [HOM-001](../HOM/001/a/SPEC.md) — Trung tâm Ra quyết định Tài chính (menu Phân tích đa kỳ)
- **Domain**: [./domain/design.md](./domain/design.md) — BC Time Series Analytics (Core — Analysis Service)
- **Entity**: [./entity/design.md](./entity/design.md) — MetricMatrix AR, MatrixRow, HeatmapCell VM, PresetPack VO, HeatmapColor enum
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Upstream**: [TSX-001](../TSX/001/a/SPEC.md) — Workspace Đa kỳ (drillDownRow #15 click row → TSX-001 chart prefill, UC-TSX-023; cùng dải kỳ) · [TSX-101](../TSX/101/a/SPEC.md) — Bộ metric yêu thích & dải kỳ mặc định (preset packs — domain legacy name "SET-TS-01"; Lưu preset action) · [TSX-102](../TSX/102/a/SPEC.md) — Period spine & horizon hệ thống (max 60 cột)
- **Downstream**: NONE (heatmap matrix là terminal view; export là terminal action)
- **Sibling**: [TSX-002/b Heatmap Variance Tab](./b/SPEC.md) — tab phân tích biến động Δ% với ngưỡng điều chỉnh + drill-down từng ô
- **Broken link removed**: old §3/§14 parent `../../09-phan-he-phan-tich-da-ky.md` (TS Hub) — **file does not exist** in `.claude/screens/` → LINK-PENDING for step-2
- **ALGO index note**: domain §10 lists ALGO-TSX002-001/002 but domain/service/ contains ALGO-001_get-realized-gains.md + ALGO-002_compute-cost-basis.md (portfolio/TAX ALGOs — mismatch) — ALGO files pending step-5
- **Stale usecase note**: domain/usecase/ contains only UC-TSX-003.md — that is TSX-001's export UC ID, stale for this screen; canonical UCs are UC-TSX-020..023 per domain Use Cases section — UC files for UC-TSX-020..023 missing, pending step-2 backfill
- **Domain inconsistency notes** (flagged for step-2, mirrored as SoT): (1) domain §6.1 Use Case column references UC-TSX-001/002/003 (TSX-001's UCs) instead of UC-TSX-020..023; (2) domain §6.1 #9 heatmapCell → MetricRow.values vs entity MatrixRow.cells — entity is DTO-level SoT; (3) domain §6.1 #16 certifiedBadge → MatrixResponse.certified — field added to SPEC §7.2 (old SPEC/entity lacked it); (4) domain Key Calculations describes continuous heatmap gradient (intensity ∝ |Δ%|) while entity HeatmapColor enum is discrete RED/YELLOW/GREEN — discrete classes with intensity shading used
- **Data source** (entity design.md): Metrics from BCTC (B01..B05) via formula_catalog; GOV-001 KPI freeze (isCertified)
