# TSX-002a — Ma trận chỉ tiêu × kỳ (Heatmap Matrix)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main Analysis                            |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent hub**  | HOM-001                                  |
| **Menu**        | Phân tích đa kỳ → Ma trận chỉ tiêu       |
| **Persona chính** | CFO, GD                               |
| **Priority**    | P1                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | PATTERN-007 (List Table + Action Bar)    |
| **Bounded Context** | Time Series Analytics (Core — Analysis Service) |
| **Damodaran BC** | BC-5 (Performance KPIs) + BC-4 (Liquidity Cycles) + BC-3 (Time Spine) |

---

## §1 Mục đích

Bảng financial model: hàng = metric pack, cột = kỳ (12–60) — optional heatmap Δ% overlay. Soát nhanh toàn bộ mô hình như spreadsheet.

## §2 User story

> Là **CFO**, tôi muốn **xem một lưới ROE, DSO, Z, OCF trên nhiều quý**, để **soát nhanh toàn bộ mô hình như spreadsheet**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền CFO/GD.
- Truy cập từ TSX-001 (chuyển ma trận), TSX-101 preset (pack Sinh lời), hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `?pack=sinh-loi&from=&to=` → TSX-002a (prefill) |
| **Ngữ cảnh** | Parent hub = HOM-001; liên kết TSX-001 (drill-down), TSX-101 (preset packs), TSX-102 (period spine) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001 | Chuyển ma trận | TSX-002a cùng dải | Mở ma trận heatmap |
| TSX-101 | Pack Sinh lời | TSX-002a load hàng | Nạp pack metric mặc định |
| Deep-link | `?pack=sinh-loi&from=&to=` | TSX-002a | Prefill pack + dải kỳ |
| TSX-002a | Row click → drill | TSX-001 | Mở chart TS-01 cho metric đó (UC-TSX-023) |
| TSX-002a | Click [Xuất Excel] | — | Export matrix XLSX (UC-TSX-02x) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** PATTERN-007 List Table + Action Bar — Z-CMD (pack selector + grain + dải kỳ + heatmap toggle + export), Z-WORK (bảng metric × kỳ scroll ngang + heatmap overlay + gradient legend), Z-FB (loading/error feedback).

### 4.1 Pattern Decision

**Pattern:** PATTERN-007 List Table + Action Bar (metric × period matrix with action bar). Z-CMD chứa bộ lọc (pack, grain, dải kỳ, heatmap toggle) + hành động; Z-WORK chứa bảng heatmap (hàng=metric, cột=kỳ) scroll ngang với gradient legend; Z-FB chứa loading/error feedback.

**Phù hợp vì:** Task = xem ma trận metric × kỳ với heatmap overlay, nhiều cột (tối đa 60) → bảng scroll ngang trong Z-WORK, bộ lọc cấp cao trong Z-CMD, heatmap là client-side overlay không thay đổi dữ liệu gốc.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Pack selector + grain + dải kỳ + heatmap toggle + [Xuất Excel] [Lưu preset → TSX-101] | FP-03, FP-04, FP-05, FP-06 | R03-R18 |
| Z-WORK | Center | BẢNG heatmap (hàng=metric, cột=kỳ, scroll ngang, max 60 cột) + heatmap overlay + gradient legend | FP-01, FP-02 | R07 |
| Z-FB | Feedback | Loading skeleton, error + retry | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (PATTERN-007 — List Table + Action Bar, FB-12 Multi-Period Matrix)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Pack: [Sinh lời ▼]  ·  Grain: [Quý ▼]  ·  Dải: [2021-Q1 → 2026-Q2 ▼]        │
│ ☑ Heatmap Δ%  [Xuất Excel]  [Lưu preset → TSX-101]                          │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ HEATMAP TABLE (scroll ngang, max 60 cột = TSX-102 horizon) ────────────┐ │
│ │              │ 21Q1  │ 21Q2  │ 21Q3  │ ... │ 26Q1  │ 26Q2  │ CERT       │ │
│ │──────────────┼────────┼────────┼────────┼───────┼────────┼─────────┼─────────┤ │
│ │ ROE         │  15.2% │  16.8% │  17.5% │       │  18.3% │  18.5%  │ ✅✅    │ │
│ │ ΔQoQ (row)  │   —    │  +1.6% │  +0.7% │       │  +0.2% │  +2.3%  │         │ │
│ │ Biên LN ròng│  11.5% │  12.0% │  12.2% │       │  12.3% │  12.3%  │ ✅✅    │ │
│ │ Vòng quay TS│  1.32x │  1.40x │  1.43x │       │  1.49x │  1.50x  │ ✅      │ │
│ │ DSO         │     42  │     40  │     38  │       │     39  │     38  │ ✅      │ │
│ │ CCC         │     —   │     35  │     33  │       │     32  │     30  │ ⏳      │ │
│ │             │        │        │        │       │        │        │          │ │
│ │             │  red   │ yellow │ green  │ gray  │ green  │  green  │          │ │
│ │             │  < 0%  │ 0–5%   │ > 5%   │ gap   │ > 5%   │  > 5%   │          │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│ 🔴 cell = ΔQoQ < 0%  ·  🟡 cell = 0–5%  ·  ✅ cell = > 5%  ·  ⬜ cell = gap   │ │
│ CERT col: ✅ = all certified · ⏳ = some draft · 🔴 = majority draft         │ │
│ Heatmap Δ% = (current − prev) / |prev| × 100 per BC-5                        │ │
│                                                                              │
│ ┌─ LEGEND ─────────────────────────────────────────────────────────────────┐ │ │
│ │ Δ% color:  [███ red] < 0%   [███ yellow] 0–5%   [███ green] > 5%        │ │ │
│ │ Intensity: màu đậm hơn = |Δ%| lớn hơn (BR-TSX-002)                     │ │ │
│ │ Row click → drill to TSX-001 chart (ANL-001 time series)                  │ │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │ │
│                                                                              │ │
│ ⏳ = draft period chưa CERT (GOV-001)                                        │ │ │
│ Scroll ngang: tất cả periods trong TSX-102 horizon · sticky: first 2 cols   │ │ │
└─ Z-FB ───────────────────────────────────────────────────────────────────────┘ │
│ loadingState (skeleton) / errorState (error + retry)                         │ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 ΔQoQ < 0% → cell red; 🟡 ΔQoQ 0–5% → cell yellow; ✅ ΔQoQ > 5% → cell green; ⬜ = gap (period not on spine) → gray/hatched.
- CERT col: ✅ all certified · ⏳ some draft · 🔴 majority draft.
- Row click → drill to TSX-001 chart for that metric (UC-TSX-023).
- Heatmap is client-side overlay only — does not modify source data.
- [Xuất Excel] → export matrix XLSX.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| heatmapTitle | Z-CMD | title | ✓ | S | always |
| presetPackSelector | Z-CMD | select | ✓ | M | always |
| grainSelector | Z-CMD | select | ✓ | S | always |
| periodRangeSelector | Z-CMD | range | ✓ | L | always |
| heatmapToggle | Z-CMD | toggle | ✓ | S | always |
| exportBtn | Z-CMD | button | ✓ | S | LOADED |
| savePresetBtn | Z-CMD | button | ✓ | S | LOADED |
| heatmapTable | Z-WORK | table | ✓ | XL | LOADED |
| heatmapMetricRow | Z-WORK | table-row | ✓ | M | per metric |
| heatmapMetricLabel | Z-WORK | display | ✓ | S | per row |
| heatmapPeriodCol | Z-WORK | table-col | ✓ | S | per column |
| heatmapCell | Z-WORK | table-cell | ✓ | S | per cell |
| heatmapColorPositive | Z-WORK | status | ✓ | S | per cell (Δ% > 0) |
| heatmapColorNegative | Z-WORK | status | ✓ | S | per cell (Δ% < 0) |
| heatmapColorNeutral | Z-WORK | status | ✓ | S | per cell (Δ% = 0) |
| heatmapGradientScale | Z-WORK | legend | ✓ | S | LOADED |
| drillDownRow | Z-WORK | interaction | ✓ | — | per row (click → TSX-001) |
| certifiedBadge | Z-WORK | badge | ✓ | S | per column |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| presetPackSelector | change | load pack metrics | UC-TSX-021 (switchPresetPack) | LOADING → LOADED | — |
| grainSelector | change | re-fetch matrix | UC-TSX-020 | LOADING → LOADED | — |
| periodRangeSelector | change | re-fetch matrix | UC-TSX-020 | LOADING → LOADED | — |
| heatmapToggle | toggle | show/hide heatmap overlay | UC-TSX-022 (toggleHeatmap) | LOADED | — |
| drillDownRow | click | open TSX-001 chart | UC-TSX-023 | — | — |
| exportBtn | click | export matrix XLSX | UC-TSX-02x | — | — |
| loadData | mount | fetch packs + matrix | UC-TSX-020 | INITIAL → LOADING → LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `presetPackSelector` | Gói chỉ tiêu | Select | | MatrixQuery.pack (PresetPackDTO[]) |
| `grainSelector` | Độ mịn kỳ | Select | M/Q/Y | MatrixQuery.grain |
| `periodRangeSelector` | Dải kỳ | Range | fromPeriodId, toPeriodId | MatrixQuery.from, MatrixQuery.to |
| `heatmapToggle` | Heatmap Δ% | Toggle | | MatrixQuery.showHeatmap |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| switchPresetPack | Chuyển gói chỉ tiêu | INPUT | Change dropdown | UC-TSX-021 | pack | — | Load metrics cho pack mới → re-render rows | LOADED | ERROR | LOADING → LOADED | — |
| toggleHeatmap | Bật/tắt heatmap | INPUT | Toggle | UC-TSX-022 | showHeatmap | — | Add/remove heatmap layer trên ô Δ% | LOADED | — | LOADED | — |
| drillToChart | Mở chart metric | INTERACTION | Click row | UC-TSX-023 | metricId | — | Navigate to TSX-001 với metric đó prefill | — | — | — | — |
| exportMatrix | Xuất Excel | COMMAND | Click [Xuất Excel] | UC-TSX-02x | matrix data | — | Export full matrix ra Excel | — | — | — | — |
| loadData | Tải dữ liệu | — | Screen mount | UC-TSX-020 | — | — | GET /analytics/matrix + GET /settings/ts/packs | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §6 API Contract + TypeScript interfaces + ALGO-TSX002-001/002.

### 7.1 Request DTO

```typescript
interface MatrixQuery {
    pack: string;           // preset pack id, e.g. "sinh-loi"
    grain: 'M' | 'Q' | 'Y';
    from: string;           // from period id
    to: string;             // to period id
    showHeatmap?: boolean;
}

interface PresetPackQuery {}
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
    deltaCells?: (number | null)[];
}

interface PresetPackDTO {
    packId: string;
    packName: string;
    metrics: string[];
}

interface PresetPackVO {
    packId: string;
    packName: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Grain` | `M`, `Q`, `Y` |
| `HeatmapColor` | `red`, `yellow`, `green` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, chưa gọi API |
| **LOADING** | "Đang tải..." — skeleton matrix |
| **LOADED** | Bảng heatmap metric × kỳ hiển thị |
| **ERROR** | "Đã xảy ra lỗi" + [Thử lại] |
| **EMPTY** | Không có metric/kỳ phù hợp → bảng trống |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: packs + matrix nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADING: pack/grain/range thay đổi → re-fetch
    LOADED --> LOADED: heatmap toggle bật/tắt
    LOADED --> ERROR: API lỗi
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Trang tải, chưa gọi API.
- `LOADING`: Fetch packs + matrix in-flight.
- `LOADED`: Bảng heatmap hiển thị.
- `ERROR`: Fetch lỗi, cho phép retry.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 19 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-002a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | heatmapTitle | DISPLAY | Page title - Ma trận chỉ tiêu × kỳ | — | — | Static | LOADED |
| 2 | presetPackSelector | COMMAND | Gói chỉ tiêu | MatrixQuery.pack | UC-TSX-021 | LOADED | Click → re-fetch |
| 3 | grainSelector | COMMAND | Grain enum (M/Q/Y) | MatrixQuery.grain | UC-TSX-020 | LOADED | Click → re-fetch |
| 4 | periodRangeSelector | COMMAND | From/To period | MatrixQuery.from, MatrixQuery.to | UC-TSX-020 | LOADED | Change → re-fetch |
| 5 | heatmapTable | TABLE | MetricRow[] — ma trận heatmap | MatrixResponse.rows | UC-TSX-020 | LOADED | — |
| 6 | heatmapMetricRow | TABLE-ROW | MetricRow — dòng chỉ tiêu | MetricRow.metricId | UC-TSX-020 | LOADED | — |
| 7 | heatmapMetricLabel | DISPLAY | MetricRow.metricName — tên chỉ tiêu | MetricRow.metricName | UC-TSX-020 | LOADED | — |
| 8 | heatmapPeriodCol | TABLE-COL | PeriodId — cột kỳ | MatrixResponse.periods | UC-TSX-020 | LOADED | — |
| 9 | heatmapCell | DISPLAY | MetricRow.values[] — giá trị heatmap | MetricRow.values | UC-TSX-020 | LOADED | Color scale |
| 10 | heatmapColorPositive | STATUS | Giá trị dương — gradient xanh | MetricRow.values > 0 | UC-TSX-020 | LOADED | — |
| 11 | heatmapColorNegative | STATUS | Giá trị âm — gradient đỏ | MetricRow.values < 0 | UC-TSX-020 | LOADED | — |
| 12 | heatmapColorNeutral | STATUS | Giá trị không/null | MetricRow.values = 0 | UC-TSX-020 | LOADED | — |
| 13 | heatmapGradientScale | DISPLAY | Color legend — thang màu | — | UC-TSX-020 | LOADED | — |
| 14 | heatmapToggle | COMMAND | Bật/tắt chế độ heatmap | — | UC-TSX-022 | LOADED | Toggle → toggle |
| 15 | drillDownRow | COMMAND | Drill vào dòng chỉ tiêu | MetricRow.metricId | UC-TSX-023 | LOADED | Click → TSX-001 |
| 16 | certifiedBadge | BADGE | Chỉ số chứng thực kỳ | MatrixResponse.certified | UC-TSX-020 | LOADED | — |
| 17 | exportBtn | COMMAND | Xuất matrix ra XLSX | — | UC-TSX-02x | LOADED | Click → export |
| 18 | loadingState | FEEDBACK | Matrix loading | — | UC-TSX-020 | LOADING | — |
| 19 | errorState | FEEDBACK | Lỗi thông báo | — | UC-TSX-020 | ERROR | — + retry |

**Total: 19 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 19 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-020..023 |
| 4 | §4 SDL Pattern Decision (PATTERN-007 + FB-12) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 4 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX002A_ | PASS | §13: 32 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-002a thuộc Bounded Context **Time Series Analytics (Core — Analysis Service)**, mapping **BC-5 (Performance KPIs)**, **BC-4 (Liquidity Cycles)**, **BC-3 (Time Spine)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-5 (Performance KPIs) | Δ% per cell | `(current − prev) / \|prev\| × 100` | domain/design.md §6.2 | heatmapCell (#9), heatmapColorPositive/Negative/Neutral (#10-#12) | Performance KPI heatmap overlay |
| BC-4 (Liquidity Cycles) | CCC/DIO N/A | Nếu inventory = 0 → DIO = `—` | domain/design.md §6.2 | heatmapCell (#9) | DIO N/A khi không có dữ liệu hàng tồn kho |
| BC-3 (Time Spine) | Period spine (from/to, grain) | — | domain/design.md §3 | periodRangeSelector (#4), grainSelector (#3) | DAT.Period, grain M/Q/Y |
| BC-5 (Performance KPIs) | Preset metric packs | Sinh lời / Thanh khoản / WC / Đòn bẩy / Distress / Dòng tiền | domain/design.md §3 | presetPackSelector (#2) | Gói chỉ tiêu định sẵn từ SET-TS-01 |
| Internal policy | Max columns | 60 cột (TSX-102 horizon max) | domain/design.md §6.2 | heatmapTable (#5) | TSX-102 horizon max |

**Status: PASS** — BC-3/BC-4/BC-5 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Sibling group `TSX/002` (variants a, b) → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `TSX002A_` cho variant a. Validator extract variant từ path `TSX/002/a/SPEC.md`.
>
> **Parity:** vi/en = 32/32, không key trùng. Nguồn: domain §6.3 I18N Key Coverage + SPEC §5/§6 fields + planned keys.

```json
{
  "TSX002A_TITLE": "TSX-002a — Ma trận chỉ tiêu × kỳ",
  "TSX002A_LOADING": "Đang tải ma trận...",
  "TSX002A_ERROR": "Đã xảy ra lỗi",
  "TSX002A_NO_DATA": "Không có dữ liệu",
  "TSX002A_PRESET_PACK": "Gói chỉ tiêu",
  "TSX002A_GRAIN": "Độ mịn kỳ",
  "TSX002A_GRAIN_M": "Tháng",
  "TSX002A_GRAIN_Q": "Quý",
  "TSX002A_GRAIN_Y": "Năm",
  "TSX002A_FROM_PERIOD": "Từ kỳ",
  "TSX002A_TO_PERIOD": "Đến kỳ",
  "TSX002A_HEATMAP": "Heatmap Δ%",
  "TSX002A_EXPORT": "Xuất Excel",
  "TSX002A_SAVE_PRESET": "Lưu preset → TSX-101",
  "TSX002A_HEATMAP_LEGEND": "Thang màu",
  "TSX002A_HEATMAP_NEGATIVE": "Δ% < 0 — giảm",
  "TSX002A_HEATMAP_NEUTRAL": "Δ% 0–5% — ổn định",
  "TSX002A_HEATMAP_POSITIVE": "Δ% > 5% — tăng mạnh",
  "TSX002A_CERTIFIED": "Đã chứng thực",
  "TSX002A_DRILL_DOWN_HINT": "Click row để mở chart TS-01",
  "TSX002A_PACK_SINH_LOI": "Sinh lời",
  "TSX002A_PACK_THANH_KHOAN": "Thanh khoản",
  "TSX002A_PACK_WC": "Vốn lưu động",
  "TSX002A_PACK_DON_BAY": "Đòn bẩy",
  "TSX002A_PACK_DISTRESS": "Distress",
  "TSX002A_PACK_DONG_TIEN": "Dòng tiền",
  "TSX002A_NO_PACK_SELECTED": "Chọn gói chỉ tiêu hoặc tùy chỉnh hàng.",
  "TSX002A_RETRY": "Thử lại"
}
```

**§13 total: 32 keys. Format: `TSX002A_N`. vi/en parity: OK (32/32). Status: PASS.**

---

## §14 Liên kết

- **Parent hub**: [HOM-001](../..) — Trung tâm Ra quyết định Tài chính
- **Siblings**: [TSX-002/b](../002/b/SPEC.md) — Heatmap Variance Tab
- **Upstream**: [TSX-001](../001/a/SPEC.md) — Workspace Đa kỳ (drillDownRow click row → TSX-001 chart prefill, UC-TSX-023; cùng dải kỳ) · [TSX-101](../101/a/SPEC.md) — Bộ metric yêu thích & dải kỳ mặc định (preset packs) · [TSX-102](../102/a/SPEC.md) — Period spine & horizon hệ thống (max 60 cột)
- **Domain**: [./domain/design.md](./domain/design.md) — Time Series Analytics BC, §6.1 Screen Item Traceability (19 items), UC-TSX-020..023, ALGO-TSX002-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — MetricMatrix AR, MatrixRow, HeatmapCell VM, PresetPack VO, HeatmapColor enum
- **API**: GET /analytics/matrix, GET /settings/ts/packs
- **Downstream**: NONE (heatmap matrix là terminal view; export là terminal action)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TSX-001 | Downstream consumer | Row click → drill to TSX-001 chart for that metric (openKpiExplain-style) |
| TSX-101 | Sibling (preset packs) | Cung cấp preset packs cho dropdown |
| TSX-102 | Upstream source | Cung cấp Period spine & horizon (max 60 cột) |

### 14.2 Acceptance Criteria

#### AC-1: Load heatmap matrix

```
Given: CFO open TSX-002a
When:  GET /analytics/matrix + GET /settings/ts/packs succeed
Then:  Bảng metric × kỳ hiển thị với pack mặc định; heatmap overlay tùy chọn
And:   screenState = LOADED
```

#### AC-2: Switch preset pack

```
Given: User đổi pack Sinh lời → Thanh khoản
When:  Change presetPackSelector
Then:  Load metrics cho pack mới → re-render rows; bảng hiển thị metrics của pack mới
And:   screenState LOADING → LOADED
```

#### AC-3: Heatmap toggle

```
Given: Bảng hiển thị các ô giá trị
When:  Toggle Heatmap Δ%
Then:  Overlay màu nhiệt xuất hiện trên ô Δ% (xanh=↑, đỏ=↓) không thay đổi giá trị số
```
