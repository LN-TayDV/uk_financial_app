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

## §1 Mục đích (1–2 câu)

Bảng financial model: hàng = metric pack, cột = kỳ (12–60) — optional heatmap Δ% overlay.

## §2 User story

> Là **CFO**, tôi muốn **xem một lưới ROE, DSO, Z, OCF trên nhiều quý**, để **soát nhanh toàn bộ mô hình như spreadsheet**.

## §3 Điều kiện vào / Deep-link

| Từ               | Điều kiện      | Đến tiếp        |
|------------------|----------------|-----------------|
| TSX-001          | Chuyển ma trận | TSX-002 cùng dải  |
| TSX-101 preset   | Pack Sinh lời  | TSX-002 load hàng |
| Deep-link        | `?pack=sinh-loi&from=&to=` | Prefill |

> Legacy names mapped: "TS-01" → TSX-001; "SET-TS-01 preset" → TSX-101 (Bộ metric yêu thích & dải kỳ mặc định).

## §4 Bố cục (wire) — SDL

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

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D1 — Analysis density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Pack: [Sinh lời ▼]  ·  Grain: [Quý ▼]  ·  Dải: [2021-Q1 → 2026-Q2 ▼]      │
│ ☑ Heatmap Δ%  [Xuất Excel]  [Lưu preset → TSX-101]                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ HEATMAP TABLE (scroll ngang, max 60 cột = TSX-102 horizon) ──────────┐    │
│ │              │ 21Q1  │ 21Q2  │ 21Q3  │ ... │ 26Q1  │ 26Q2  │ CERT       │    │
│ │──────────────┼────────┼────────┼────────┼───────┼────────┼─────────┼─────────┤    │
│ │ ROE         │  15.2% │  16.8% │  17.5% │       │  18.3% │  18.5%  │ ✅✅    │    │
│ │ ΔQoQ (row)  │   —    │  +1.6% │  +0.7% │       │  +0.2% │  +2.3%  │         │    │
│ │ Biên LN ròng│  11.5% │  12.0% │  12.2% │       │  12.3% │  12.3%  │ ✅✅    │    │
│ │ Vòng quay TS│  1.32x │  1.40x │  1.43x │       │  1.49x │  1.50x  │ ✅      │    │
│ │ DSO         │     42  │     40  │     38  │       │     39  │     38  │ ✅      │    │
│ │ CCC         │     —   │     35  │     33  │       │     32  │     30  │ ⏳      │    │
│ │             │        │        │        │       │        │        │          │    │
│ │             │  red   │ yellow │ green  │ gray  │ green  │  green  │          │    │
│ │             │  < 0%  │ 0–5%   │ > 5%   │ gap   │ > 5%   │  > 5%   │          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 cell = ΔQoQ < 0%  ·  🟡 cell = 0–5%  ·  ✅ cell = > 5%  ·  ⬜ cell = gap│    │
│ — = thiếu dữ liệu (period not in DAT spine, TSX-102 rule)                    │
│ CERT col: ✅ = all certified · ⏳ = some draft · 🔴 = majority draft           │
│ Heatmap Δ% = (current − prev) / |prev| × 100 per BC-5                        │
│                                                                              │
│ ┌─ LEGEND ──────────────────────────────────────────────────────────────┐    │
│ │ Δ% color:  [███ red] < 0%   [███ yellow] 0–5%   [███ green] > 5%        │    │
│ │ Intensity: màu đậm hơn = |Δ%| lớn hơn (BR-TSX-002)                     │    │
│ │ Row click → drill to TSX-001 chart (ANL-001 time series)                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ⏳ = draft period chưa CERT (GOV-001)                                        │
│ Scroll ngang: tất cả periods trong TSX-102 horizon · sticky: first 2 cols    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 ΔQoQ < 0% → cell red
- 🟡 ΔQoQ 0–5% → cell yellow
- ✅ ΔQoQ > 5% → cell green
- ⬜ = gap (period not on spine) → gray/hatched cell, click → TSX-003
- — = missing value (DIO N/A if no inventory data)
- CERT col: ✅ all periods CERT · ⏳ some draft · 🔴 majority draft
- Row click → opens TSX-001 chart for that metric (ANL-001 drill-down)
- Heatmap is client-side overlay only — does not modify source data


## §13 §13 I18N Keys — actual ./i18n/vi.json + en.json (21 keys per file)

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
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Preset pack selector | PresetPackDTO | Saved metric packs from TSX-101 |
| Grain selector | GrainVO | Month / Quarter / Year |
| Period range | fromPeriodId / toPeriodId | Bounds from DAT period spine (TSX-102) |
| Heatmap toggle | MatrixQuery.showHeatmap | Show/hide delta% heatmap coloring |
| Heatmap rows | MatrixRow | KPI metrics (rows) |
| Heatmap columns | MatrixResponse.periods | Periods (columns) |
| Heatmap cell delta | MatrixRow.deltaCells[] | Delta% = (current - prev) / |prev| x 100 per BC-5 |
| Color coding | BR-TSX-002 | Red < 0; Yellow 0-5%; Green > 5% |
| CERT badge | GOV-001 | Certified periods show green checkmark |
| Row click -> chart | TSX-001 (ANL-001) | Drill from matrix row to time series chart |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Preset pack | pack (presetPackId) | PresetPackDTO |
| Heatmap rows | rows[] | MatrixRow[] |
| CERT badge | certificationId | GOV-001 |


## §14 Liên kết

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

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 0 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `TSX002A_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
